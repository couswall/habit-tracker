import {forwardRef, useId} from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  rightAdornment?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {label, error, rightAdornment, id, className, 'aria-describedby': describedBy, ...rest},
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
        <div className="relative">
          <input
            {...rest}
            id={fieldId}
            ref={ref}
            className={`form-control ${rightAdornment ? 'pr-12' : ''} ${className ?? ''}`}
            aria-describedby={description || undefined}
            aria-invalid={error ? true : rest['aria-invalid']}
          />
          {rightAdornment && (
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2">{rightAdornment}</div>
          )}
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
