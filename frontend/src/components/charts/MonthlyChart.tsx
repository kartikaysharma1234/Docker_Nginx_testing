import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

import type { MonthlySummary } from '../../types/expense.types';
import { formatCurrency } from '../../utils/format-currency';
import { formatMonth } from '../../utils/format-date';
import { EmptyState } from '../common/EmptyState';

interface MonthlyChartProps {
  data: MonthlySummary[];
}

export const MonthlyChart = ({ data }: MonthlyChartProps) => {
  if (!data.length) {
    return <EmptyState title="No monthly data" description="Monthly totals appear after expenses are added." />;
  }

  const chartData = data
    .slice()
    .reverse()
    .map((item) => ({
      ...item,
      label: formatMonth(item.monthLabel)
    }));

  return (
    <ResponsiveContainer height={280} width="100%">
      <BarChart data={chartData} margin={{ bottom: 8, left: 0, right: 10, top: 16 }}>
        <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
        <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 12 }} />
        <YAxis tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(value) => `INR ${value}`} />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
        <Bar dataKey="totalAmount" fill="#2563eb" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};
