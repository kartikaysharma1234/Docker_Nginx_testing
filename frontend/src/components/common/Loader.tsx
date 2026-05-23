import { cx } from '../../utils/common';

interface LoaderProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Loader = ({ label = 'Loading', size = 'md' }: LoaderProps) => (
  <span className={cx('loader', `loader--${size}`)} role="status">
    <span className="loader__spinner" />
    <span className="sr-only">{label}</span>
  </span>
);

