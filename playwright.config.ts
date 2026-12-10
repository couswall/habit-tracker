import {defineConfig} from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  globalSetup: './tests/start-test-server.ts',
  use: {baseURL: 'http://127.0.0.1:31467'},
});
