import {forwardRef, useId} from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  optional?: boolean;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {id, label, optional, error, className = '', 'aria-describedby': describedBy, ...props},
    ref
  ) => {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const errorId = `${fieldId}-error`;
    const description = [describedBy, error && errorId].filter(Boolean).join(' ');

    return (
      <div>
        <div className="flex justify-between gap-2">
          <label htmlFor={fieldId} className="form-label">
            {label}
          </label>
          {optional && <span className="text-xs text-text-secondary">Optional</span>}
        </div>
        <textarea
          {...props}
          id={fieldId}
          ref={ref}
          className={`form-control block resize-y ${className}`}
          aria-describedby={description || undefined}
          aria-invalid={error ? true : props['aria-invalid']}
        />
        {error && (
          <p id={errorId} className="form-error">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
export default Textarea;
