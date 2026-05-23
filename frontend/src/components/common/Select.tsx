import { forwardRef, type SelectHTMLAttributes } from 'react';

import { cx } from '../../utils/common';

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  wrapperClassName?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, id, label, options, placeholder, wrapperClassName, ...props }, ref) => {
    const selectId = id ?? props.name;

    return (
      <label className={cx('field', wrapperClassName)} htmlFor={selectId}>
        {label && <span className="field__label">{label}</span>}
        <span className={cx('select-shell', error && 'select-shell--error')}>
          <select className={cx('select', className)} id={selectId} ref={ref} {...props}>
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </span>
        {error && <span className="field__error">{error}</span>}
      </label>
    );
  }
);

Select.displayName = 'Select';

