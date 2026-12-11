'use client';

import {useRouter} from 'next/navigation';
import {useState} from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Spinner from '@/components/atoms/Spinner';
import PasswordInput from '@/components/molecules/PasswordInput';
import AuthLayout from '@/features/auth/presentation/components/AuthLayout';
import SocialLogin from '@/features/auth/presentation/components/SocialLogin';
import {login} from '@/features/auth/presentation/store/auth.thunks';
import {
  type LoginFormValues,
  loginSchema,
} from '@/features/auth/presentation/validation/login.schema';
import {ROUTES} from '@/shared/constants/routes';
import {useAppDispatch} from '@/store/hooks';

export default function LoginScreen() {
  const [generalError, setGeneralError] = useState<string>();

  const {
    register,
    handleSubmit,
    formState: {errors, isSubmitting, isValid},
  } = useForm<LoginFormValues>({resolver: zodResolver(loginSchema)});

  const dispatch = useAppDispatch();
  const router = useRouter();

  const onSubmit = async (data: LoginFormValues) => {
    setGeneralError(undefined);

    const result = await dispatch(login({email: data.email, password: data.password}));

    if (login.fulfilled.match(result)) {
      router.push(ROUTES.DASHBOARD);
    } else {
      setGeneralError(result.payload ?? 'Invalid credentials');
    }
  };

  return (
    <AuthLayout
      title="Habitly"
      subtitle="Build consistency. Track progress."
      footerText="Don't have an account?"
      footerLinkText="Sign up"
      footerLinkHref={ROUTES.REGISTER}
      generalError={generalError}
    >
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <Input
          id="email"
          type="email"
          label="Email"
          placeholder="hello@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <PasswordInput
          id="password"
          label="Password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex justify-end">
          {/* Password reset is not available yet. */}
          <button
            type="button"
            disabled
            className="text-xs font-medium text-text-secondary disabled:cursor-not-allowed disabled:opacity-60"
          >
            Forgot your password?
          </button>
        </div>

        <div className="pt-2">
          <Button type="submit" disabled={!isValid || isSubmitting}>
            {isSubmitting ? (
              <>
                <Spinner />
                Logging In...
              </>
            ) : (
              'Log In'
            )}
          </Button>
        </div>
      </form>

      <SocialLogin label="Continue with Google" />
    </AuthLayout>
  );
}
