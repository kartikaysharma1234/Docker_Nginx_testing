import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import type { CategorySummary } from '../../types/expense.types';
import { formatCurrency } from '../../utils/format-currency';
import { EmptyState } from '../common/EmptyState';

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#0891b2', '#7c3aed', '#475569'];

interface CategoryChartProps {
  data: CategorySummary[];
}

export const CategoryChart = ({ data }: CategoryChartProps) => {
  if (!data.length) {
    return <EmptyState title="No category data" description="Category totals appear after expenses are added." />;
  }

  return (
    <ResponsiveContainer height={280} width="100%">
      <PieChart>
        <Pie
          cx="50%"
          cy="50%"
          data={data}
          dataKey="totalAmount"
          innerRadius={58}
          nameKey="category"
          outerRadius={92}
          paddingAngle={2}
        >
          {data.map((item, index) => (
            <Cell fill={COLORS[index % COLORS.length]} key={item.category} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
        <Legend iconType="circle" />
      </PieChart>
    </ResponsiveContainer>
  );
};

