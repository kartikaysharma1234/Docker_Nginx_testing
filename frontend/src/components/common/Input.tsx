import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

import { cx } from '../../utils/common';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  hint?: string;
  label?: string;
  leftIcon?: ReactNode;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, hint, id, label, leftIcon, wrapperClassName, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <label className={cx('field', wrapperClassName)} htmlFor={inputId}>
        {label && <span className="field__label">{label}</span>}
        <span className={cx('input-shell', error && 'input-shell--error')}>
          {leftIcon && <span className="input-shell__icon">{leftIcon}</span>}
          <input className={cx('input', className)} id={inputId} ref={ref} {...props} />
        </span>
        {error && <span className="field__error">{error}</span>}
        {!error && hint && <span className="field__hint">{hint}</span>}
      </label>
    );
  }
);

Input.displayName = 'Input';

