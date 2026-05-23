import type { CategorySummary, MonthlySummary, TotalSummary } from '../types/expense.types';

export const getCurrentMonthTotal = (monthlySummary: MonthlySummary[]): number => {
  const now = new Date();
  const monthLabel = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  return monthlySummary.find((summary) => summary.monthLabel === monthLabel)?.totalAmount ?? 0;
};

export const getTopCategory = (categorySummary: CategorySummary[]): CategorySummary | null => {
  return categorySummary[0] ?? null;
};

export const getAverageLabel = (totalSummary: TotalSummary): string => {
  if (!totalSummary.expenseCount) {
    return 'No spend recorded';
  }

  return `${totalSummary.expenseCount} expense${totalSummary.expenseCount === 1 ? '' : 's'}`;
};

