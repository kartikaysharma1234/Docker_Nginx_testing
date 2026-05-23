import type { ReactNode } from 'react';

import { cx } from '../../utils/common';

interface SummaryCardProps {
  caption?: string;
  icon: ReactNode;
  title: string;
  tone?: 'blue' | 'green' | 'amber' | 'red';
  value: string;
}

export const SummaryCard = ({ caption, icon, title, tone = 'blue', value }: SummaryCardProps) => (
  <article className={cx('summary-card', `summary-card--${tone}`)}>
    <div className="summary-card__icon">{icon}</div>
    <div>
      <p>{title}</p>
      <strong>{value}</strong>
      {caption && <span>{caption}</span>}
    </div>
  </article>
);

