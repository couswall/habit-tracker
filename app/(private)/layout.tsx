'use client';

import {useRouter} from 'next/navigation';
import {useEffect} from 'react';

import {ROUTES} from '@/shared/constants/routes';
import {useAppSelector} from '@/store/hooks';

export default function PrivateLayout({children}: {children: React.ReactNode}) {
  const router = useRouter();
  const {token, isRehydrating} = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!isRehydrating && !token) {
      router.replace(ROUTES.LOGIN);
    }
  }, [token, isRehydrating, router]);

  if (isRehydrating) return null;
  if (!token) return null;

  return <>{children}</>;
}
