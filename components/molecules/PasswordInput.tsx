'use client';

import {forwardRef, useState} from 'react';

import EyeIcon from '@/components/atoms/icons/EyeIcon';
import EyeOffIcon from '@/components/atoms/icons/EyeOffIcon';
import Input from '@/components/atoms/Input';

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>((props, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggle = (
    <button
      type="button"
      onClick={() => setShowPassword((prev) => !prev)}
      className="text-text-muted hover:text-text-secondary transition-colors"
      aria-label={showPassword ? 'Hide password' : 'Show password'}
    >
      {showPassword ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
    </button>
  );

  return (
    <Input {...props} ref={ref} type={showPassword ? 'text' : 'password'} endAdornment={toggle} />
  );
});

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;
