export const RESPONSE_MESSAGES = {
  HEALTH_OK: 'Expense tracker service is healthy',
  EXPENSE_CREATED: 'Expense created successfully',
  EXPENSE_UPDATED: 'Expense updated successfully',
  EXPENSE_DELETED: 'Expense deleted successfully',
  EXPENSE_FETCHED: 'Expense fetched successfully',
  EXPENSES_FETCHED: 'Expenses fetched successfully',
  MONTHLY_SUMMARY_FETCHED: 'Monthly expense summary fetched successfully',
  CATEGORY_SUMMARY_FETCHED: 'Category-wise expense summary fetched successfully',
  TOTAL_SUMMARY_FETCHED: 'Total expense summary fetched successfully',
  RECENT_EXPENSES_FETCHED: 'Recent expenses fetched successfully',
  EXPENSE_NOT_FOUND: 'Expense not found',
  VALIDATION_FAILED: 'Validation failed',
  ROUTE_NOT_FOUND: 'Route not found',
  INTERNAL_SERVER_ERROR: 'Internal server error',
  UNAUTHORIZED: 'Unauthorized request'
} as const;

