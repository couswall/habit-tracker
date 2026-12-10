'use client';

import {RegisterUseCase} from '@/features/auth/application/use-cases/register.use-case';
import {authRepository} from '@/features/auth/infrastructure/repositories';
import RegisterScreen from '@/features/auth/presentation/components/RegisterScreen/RegisterScreen';

const register = new RegisterUseCase(authRepository);

export default function RegisterPage() {
  return <RegisterScreen onRegister={(data) => register.execute(data)} />;
}
