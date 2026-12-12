import {type ButtonHTMLAttributes} from 'react';

const textLayout = 'inline-flex items-center justify-center gap-2';

const textControl = `${textLayout} min-h-11 px-5 text-sm font-semibold`;
const iconLayout = 'grid shrink-0 place-items-center';

// Dimensions, plus the corner radius used when the shape is 'rounded'.
// Text sizes are 44px tall on phones; medium and small get shorter from sm: up.
const sizes = {
  default: {box: `${textLayout} mt-2 w-full py-4 font-bold`, radius: 'rounded-xl'},
  compact: {box: textControl, radius: 'rounded-xl'},
  medium: {box: `${textControl} sm:min-h-10`, radius: 'rounded-xl'},
  small: {box: `${textControl} sm:min-h-8 sm:px-3.5 sm:text-xs`, radius: 'rounded-xl'},
  icon: {box: `${iconLayout} size-11 text-xl`, radius: 'rounded-xl'},
  'small-icon': {box: `${iconLayout} size-8 text-lg`, radius: 'rounded-lg'},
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
  shape?: 'rounded' | 'round';
}

const Button = ({
  children,
  className = '',
  variant = 'primary',
  size = 'default',
  shape = 'rounded',
  ...props
}: ButtonProps) => {
  const {box, radius} = sizes[size];

  return (
    <button
      className={`cursor-pointer transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:active:scale-100 ${box} ${shape === 'round' ? 'rounded-full' : radius} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
