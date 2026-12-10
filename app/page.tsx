'use client';

import {useRouter} from 'next/navigation';
import {useEffect} from 'react';

import {ROUTES} from '@/shared/constants/routes';
import {useAppSelector} from '@/store/hooks';

export default function Home() {
  const router = useRouter();
  const {token, isRehydrating} = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isRehydrating) return;
    router.replace(token ? ROUTES.DASHBOARD : ROUTES.LOGIN);
  }, [token, isRehydrating, router]);

  return null;
}
