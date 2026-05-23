export const EXPENSE_CATEGORIES = [
  'Food',
  'Travel',
  'Bills',
  'Shopping',
  'Health',
  'Entertainment',
  'Education',
  'Other'
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export const CATEGORY_OPTIONS = EXPENSE_CATEGORIES.map((category) => ({
  label: category,
  value: category
}));

