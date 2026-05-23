import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cx } from '../../utils/common';
import { Loader } from './Loader';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  size?: ButtonSize;
  variant?: ButtonVariant;
}

export const Button = ({
  children,
  className,
  disabled,
  isLoading = false,
  leftIcon,
  rightIcon,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) => (
  <button
    className={cx('btn', `btn--${variant}`, `btn--${size}`, className)}
    disabled={disabled || isLoading}
    type={type}
    {...props}
  >
    {isLoading ? <Loader size="sm" /> : leftIcon}
    <span>{children}</span>
    {!isLoading && rightIcon}
  </button>
);

