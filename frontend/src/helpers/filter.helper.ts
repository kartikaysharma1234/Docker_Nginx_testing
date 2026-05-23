import type { ExpenseFilters } from '../types/expense.types';

export const sanitizeFilters = (filters: ExpenseFilters): ExpenseFilters => {
  const entries = Object.entries(filters).filter(([, value]) => value !== '' && value !== undefined);
  return Object.fromEntries(entries) as ExpenseFilters;
};

export const resetFilters = (limit: number): ExpenseFilters => ({
  limit,
  page: 1,
  sortBy: 'expenseDate',
  sortOrder: 'desc'
});

export const hasActiveFilters = (filters: ExpenseFilters): boolean =>
  Boolean(filters.search || filters.category || filters.paymentMethod || filters.from || filters.to);

