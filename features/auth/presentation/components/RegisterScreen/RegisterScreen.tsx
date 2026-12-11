import {useRouter} from 'next/navigation';
import {useState} from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm, useWatch} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import CheckIcon from '@/components/atoms/icons/CheckIcon';
import Input from '@/components/atoms/Input';
import Spinner from '@/components/atoms/Spinner';
import PasswordInput from '@/components/molecules/PasswordInput';
import type {RegisterData} from '@/features/auth/domain/auth.entity';
import AuthLayout from '@/features/auth/presentation/components/AuthLayout';
import PasswordStrength from '@/features/auth/presentation/components/RegisterScreen/PasswordStrength';
import SocialLogin from '@/features/auth/presentation/components/SocialLogin';
import {
  type RegisterFormValues,
  registerSchema,
} from '@/features/auth/presentation/validation/register.schema';
import {ROUTES} from '@/shared/constants/routes';

export default function RegisterScreen({
  onRegister,
}: {
  onRegister: (data: RegisterData) => Promise<void>;
}) {
  const [generalError, setGeneralError] = useState<string>();

  const {
    register,
    handleSubmit,
    control,
    formState: {errors, isSubmitting, isValid},
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
  });

  const passwordValue = useWatch({
    control,
    name: 'password',
    defaultValue: '',
  });

  const router = useRouter();

  const onSubmit = async (data: RegisterFormValues) => {
    setGeneralError(undefined);

    try {
      await onRegister({
        firstName: data.name,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
      });

      router.push(ROUTES.LOGIN);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setGeneralError(error.message);
      } else {
        setGeneralError('Something went wrong. Please try again.');
      }
    }
  };

  return (
    <AuthLayout
      title="Habitly"
      subtitle="Start building better habits today."
      footerText="Already have an account?"
      footerLinkText="Log in"
      footerLinkHref={ROUTES.LOGIN}
      generalError={generalError}
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-2 gap-4">
          <Input
            id="name"
            type="text"
            label="First Name"
            placeholder="John"
            autoComplete="given-name"
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            id="lastName"
            type="text"
            label="Last Name"
            placeholder="Doe"
            autoComplete="family-name"
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>

        <Input
          id="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <div>
          <PasswordInput
            id="password"
            label="Password"
            placeholder="••••••••"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register('password')}
          />
          <PasswordStrength password={passwordValue} />
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-3 group cursor-pointer relative">
            <div className="mt-0.5 relative flex items-center justify-center">
              <input type="checkbox" className="peer sr-only" {...register('terms')} />
              <div className="w-5 h-5 rounded border-2 border-border-light bg-background/50 peer-checked:bg-primary peer-checked:border-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/50 peer-checked:[&>svg]:opacity-100 transition-all flex items-center justify-center">
                <CheckIcon
                  className="w-3.5 h-3.5 text-white opacity-0 transition-opacity"
                  strokeWidth={3}
                />
              </div>
            </div>
            <div className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors leading-relaxed">
              {/* Plain text until the Terms and Privacy Policy pages exist. */}I agree to the{' '}
              <span className="text-text-primary">Terms</span> and{' '}
              <span className="text-text-primary">Privacy Policy</span>
            </div>
          </label>
          {errors.terms && (
            <p className="mt-1.5 ml-8 text-xs text-red-400">{errors.terms.message}</p>
          )}
        </div>

        <div className="pt-2">
          <Button type="submit" disabled={!isValid || isSubmitting}>
            {isSubmitting ? (
              <>
                <Spinner />
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </Button>
        </div>
      </form>

      <SocialLogin label="Sign up with Google" />
    </AuthLayout>
  );
}
