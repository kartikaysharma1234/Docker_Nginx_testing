export const ROUTES = {
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/',
  EXPENSES: '/expenses',
  ADD_EXPENSE: '/expenses/new',
  EXPENSE_DETAILS: '/expenses/:id',
  EDIT_EXPENSE: '/expenses/:id/edit'
} as const;

export const routeBuilder = {
  expenseDetails: (id: string): string => `/expenses/${id}`,
  editExpense: (id: string): string => `/expenses/${id}/edit`
};
