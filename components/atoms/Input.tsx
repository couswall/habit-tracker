import {forwardRef, useId} from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  // Content inside the field's border, at its end, such as a show-password toggle.
  endAdornment?: React.ReactNode;
  // A control placed before the field, outside its border, such as an icon button.
  startAddon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      endAdornment,
      startAddon,
      id,
      className,
      'aria-describedby': describedBy,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const errorId = `${fieldId}-error`;
    const description = [describedBy, error && errorId].filter(Boolean).join(' ');

    return (
      <div>
        {label && (
          <label htmlFor={fieldId} className="form-label">
            {label}
            {rest.required && (
              <span aria-hidden="true" className="ml-1 text-primary">
                *
              </span>
            )}
          </label>
        )}
        <div className="flex items-center gap-3">
          {startAddon}
          <div className="relative min-w-0 flex-1">
            <input
              {...rest}
              id={fieldId}
              ref={ref}
              className={`form-control ${endAdornment ? 'pr-12' : ''} ${className ?? ''}`}
              aria-describedby={description || undefined}
              aria-invalid={error ? true : rest['aria-invalid']}
            />
            {endAdornment && (
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2">{endAdornment}</div>
            )}
          </div>
        </div>
        {error && (
          <p id={errorId} className="form-error">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
