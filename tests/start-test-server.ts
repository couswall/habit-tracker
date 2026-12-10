import type {FullConfig} from '@playwright/test';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {resolve} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';

const isResponding = async (url: string) => {
  try {
    await fetch(url, {method: 'HEAD', signal: AbortSignal.timeout(1000)});
    return true;
  } catch {
    return false;
  }
};

export default async function startTestServer(config: FullConfig) {
  const baseURL = config.projects[0]?.use.baseURL;
  if (!baseURL) throw new Error('Expected a Playwright base URL.');
  if (await isResponding(baseURL)) throw new Error(`Test server URL is already in use: ${baseURL}`);

  const {hostname, port} = new URL(baseURL);
  const server = spawn(
    process.execPath,
    [resolve('node_modules/next/dist/bin/next'), 'start', '--hostname', hostname, '--port', port],
    {stdio: 'inherit'}
  );

  const stopped = once(server, 'close').then(() => undefined);
  const stop = async () => {
    if (server.exitCode === null && server.signalCode === null) server.kill();
    await stopped;
  };

  const waitUntilReady = async (signal: AbortSignal) => {
    while (!signal.aborted) {
      if (await isResponding(baseURL)) return;
      await delay(100, undefined, {signal});
    }
  };

  const startup = new AbortController();
  try {
    await Promise.race([
      waitUntilReady(startup.signal),
      stopped.then(() => {
        throw new Error('Next.js exited before the test server was ready.');
      }),
      delay(30_000, undefined, {signal: startup.signal}).then(() => {
        throw new Error('Timed out waiting for the test server.');
      }),
    ]);
    return stop;
  } catch (error) {
    await stop().catch(() => undefined);
    throw error;
  } finally {
    startup.abort();
  }
}
