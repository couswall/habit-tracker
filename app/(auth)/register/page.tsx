'use client';

import {register} from '@/features/auth/api/auth.api';
import RegisterScreen from '@/features/auth/components/RegisterScreen/RegisterScreen';

export default function RegisterPage() {
  return <RegisterScreen onRegister={register} />;
}
