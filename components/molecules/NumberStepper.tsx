import {type Ref, useId} from 'react';

import Button from '@/components/atoms/Button';

const NumberStepper = ({
  label,
  value,
  min,
  max,
  onChange,
  hint,
  error,
  inputRef,
  disabled = false,
}: {
  label: string;
  value: number | null;
  min: number;
  max: number;
  onChange: (value: number | null) => void;
  hint?: string;
  error?: string;
  inputRef?: Ref<HTMLInputElement>;
  disabled?: boolean;
}) => {
  const id = useId();
  const decrease = value === null ? null : Math.max(min, Math.min(max, Math.ceil(value) - 1));
  const increase = value === null ? min : Math.min(max, Math.max(min, Math.floor(value) + 1));
  const description = [hint && id + '-hint', error && id + '-error'].filter(Boolean).join(' ');

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs text-text-secondary">
          <label htmlFor={id} className="font-semibold">
            {label}
          </label>
          {hint && (
            <p id={id + '-hint'} className="mt-1">
              {hint}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1 rounded-xl border border-border-light bg-surface p-1">
          <Button
            type="button"
            variant="ghost"
            size="small-icon"
            aria-label={'Decrease ' + label.toLowerCase()}
            disabled={disabled || decrease === value}
            onClick={() => onChange(decrease)}
          >
            <span aria-hidden="true">&minus;</span>
          </Button>
          <input
            ref={inputRef}
            id={id}
            type="number"
            min={min}
            max={max}
            step={1}
            placeholder="?"
            value={value ?? ''}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={description || undefined}
            className="h-8 w-8 appearance-none rounded-lg bg-transparent text-center text-sm font-semibold focus-visible:outline-2 focus-visible:outline-secondary aria-invalid:outline aria-invalid:outline-danger disabled:opacity-50 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            onChange={(event) =>
              onChange(event.target.value === '' ? null : event.target.valueAsNumber)
            }
          />
          <Button
            type="button"
            variant="ghost"
            size="small-icon"
            aria-label={'Increase ' + label.toLowerCase()}
            disabled={disabled || increase === value}
            onClick={() => onChange(increase)}
          >
            <span aria-hidden="true">+</span>
          </Button>
        </div>
      </div>
      {error && (
        <p id={id + '-error'} className="form-error">
          {error}
        </p>
      )}
    </div>
  );
};

export default NumberStepper;
