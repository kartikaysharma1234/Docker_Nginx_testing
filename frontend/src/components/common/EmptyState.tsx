import type { ReactNode } from 'react';

interface EmptyStateProps {
  action?: ReactNode;
  description?: string;
  icon?: ReactNode;
  title: string;
}

export const EmptyState = ({ action, description, icon, title }: EmptyStateProps) => (
  <div className="state state--empty">
    {icon && <div className="state__icon">{icon}</div>}
    <h3>{title}</h3>
    {description && <p>{description}</p>}
    {action && <div className="state__action">{action}</div>}
  </div>
);

