import {type ButtonHTMLAttributes} from 'react';

const textLayout = 'inline-flex items-center justify-center gap-2';

const sizes = {
  default: `${textLayout} mt-2 w-full rounded-xl py-4 font-bold`,
  compact: `${textLayout} min-h-11 rounded-xl px-5 text-sm font-semibold`,
  pill: `${textLayout} min-h-11 rounded-full px-5 text-sm font-semibold sm:min-h-10`,
  'small-icon': 'grid size-8 shrink-0 place-items-center rounded-lg text-lg',
  'small-round-icon': 'grid size-8 shrink-0 place-items-center rounded-full text-lg',
  icon: 'grid size-11 shrink-0 place-items-center rounded-xl text-xl',
  'round-icon': 'grid size-11 shrink-0 place-items-center rounded-full text-xl',
};

const variants = {
  primary: 'bg-primary text-primary-button-text shadow-lg shadow-primary/30 hover:bg-primary/90',
  secondary: 'bg-secondary text-background shadow-lg shadow-secondary/30 hover:bg-secondary/90',
  outline: 'border border-border-light bg-transparent text-text-primary hover:bg-surface',
  ghost: 'bg-transparent text-text-secondary hover:bg-white/5 hover:text-text-primary',
  'ghost-danger': 'bg-transparent text-text-secondary hover:bg-danger/10 hover:text-danger',
  danger: 'bg-danger text-background hover:bg-danger/90',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

const Button = ({
  children,
  className = '',
  variant = 'primary',
  size = 'default',
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`cursor-pointer transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:active:scale-100 ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
