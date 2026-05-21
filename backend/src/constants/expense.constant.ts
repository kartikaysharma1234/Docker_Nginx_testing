export const EXPENSE_COLLECTION = 'expenses';

export const EXPENSE_DEFAULTS = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  RECENT_LIMIT: 5,
  MAX_RECENT_LIMIT: 25
} as const;

export const EXPENSE_SORT_FIELDS = [
  'title',
  'amount',
  'category',
  'paymentMethod',
  'expenseDate',
  'createdAt',
  'updatedAt'
] as const;

export type ExpenseSortField = (typeof EXPENSE_SORT_FIELDS)[number];

export const EXPENSE_SORT_ORDERS = ['asc', 'desc'] as const;

export type SortOrderValue = (typeof EXPENSE_SORT_ORDERS)[number];

