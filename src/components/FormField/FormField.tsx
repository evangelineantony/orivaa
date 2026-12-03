import { type InputHTMLAttributes, type ReactNode, useState } from 'react';
import './FormField.css';

export interface FormFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id: string;
  label: string;
  error?: string;
  endAdornment?: ReactNode;
}

export function FormField({
  id,
  label,
  error,
  endAdornment,
  className = '',
  onFocus,
  onBlur,
  disabled,
  ...inputProps
}: FormFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const errorId = `${id}-error`;

  const stateClasses = [
    'vanta-field',
    isFocused ? 'vanta-field--focused' : '',
    error ? 'vanta-field--error' : '',
    disabled ? 'vanta-field--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={stateClasses}>
      <label className="vanta-field__label" htmlFor={id}>
        <span>{label}</span>
        {isFocused && !error && (
          <span className="vanta-field__active-dot" aria-hidden="true" />
        )}
      </label>

      <div className="vanta-field__control">
        <input
          id={id}
          className="vanta-field__input"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          {...inputProps}
        />
        {endAdornment && (
          <div className="vanta-field__adornment">{endAdornment}</div>
        )}
      </div>

      {error && (
        <p id={errorId} className="vanta-field__error" role="alert">
          <span className="vanta-field__error-badge" aria-hidden="true">!</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
