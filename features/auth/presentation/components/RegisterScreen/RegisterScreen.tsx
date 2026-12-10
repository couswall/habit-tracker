import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useState} from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm, useWatch} from 'react-hook-form';

import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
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
    mode: 'onChange', // Validate on change so button disables/enables properly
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
      {/* Form */}
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-2 gap-4">
          {/* First Name (Now correctly mapped to "name" in schema) */}
          <Input
            id="name"
            type="text"
            label="First Name"
            placeholder="John"
            autoComplete="given-name"
            error={errors.name?.message}
            {...register('name')}
          />

          {/* Last Name */}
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

        {/* Email */}
        <Input
          id="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        {/* Password */}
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

        {/* Terms and Conditions */}
        <div className="pt-1">
          <label className="flex items-start gap-3 group cursor-pointer relative">
            <div className="mt-0.5 relative flex items-center justify-center">
              <input type="checkbox" className="peer sr-only" {...register('terms')} />
              <div className="w-5 h-5 rounded border-2 border-border-light bg-background/50 peer-checked:bg-primary peer-checked:border-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/50 peer-checked:[&>svg]:opacity-100 transition-all flex items-center justify-center">
                <svg
                  className="w-3.5 h-3.5 text-white opacity-0 transition-opacity"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors leading-relaxed">
              I agree to the{' '}
              <Link
                href="#"
                className="text-primary hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                Terms
              </Link>{' '}
              and{' '}
              <Link
                href="#"
                className="text-primary hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                Privacy Policy
              </Link>
            </div>
          </label>
          {errors.terms && (
            <p className="mt-1.5 ml-8 text-xs text-red-400">{errors.terms.message}</p>
          )}
        </div>

        {/* Submit */}
        <div className="pt-2">
          <Button type="submit" disabled={!isValid || isSubmitting}>
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Creating Account...
              </div>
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
