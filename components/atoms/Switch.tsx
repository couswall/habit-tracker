import type {ComponentProps} from 'react';

interface SwitchProps extends Omit<
  ComponentProps<'button'>,
  'onChange' | 'onClick' | 'role' | 'type'
> {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

// The button keeps a 44px touch target around the smaller visible track.
const Switch = ({checked, onChange, className = '', ...rest}: SwitchProps) => (
  <button
    {...rest}
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`flex min-h-11 min-w-11 shrink-0 items-center justify-end rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
  >
    <span
      aria-hidden="true"
      className={`inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${checked ? 'bg-primary' : 'bg-surface'}`}
    >
      <span
        className={`size-4 rounded-full bg-text-primary transition-transform duration-200 ${checked ? 'translate-x-6' : 'translate-x-1'}`}
      />
    </span>
  </button>
);

export default Switch;
