'use client';

import {useEffect} from 'react';

import {Provider} from 'react-redux';

import {restoreSession} from '@/features/auth/presentation/store/auth.thunks';
import {store} from '@/store/store';

export default function StoreProvider({children}: {children: React.ReactNode}) {
  useEffect(() => {
    // Redux Toolkit resolves dispatch with the fulfilled or rejected action.
    // eslint-disable-next-line @typescript-eslint/no-floating-promises -- The auth slice handles both outcomes.
    void store.dispatch(restoreSession());
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
