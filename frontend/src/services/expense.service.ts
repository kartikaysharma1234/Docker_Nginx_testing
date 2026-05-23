import { expenseApi } from '../api/expense.api';
import type { ExpenseFilters, ExpensePayload } from '../types/expense.types';
import type { ExpenseFormValues } from '../validations/expense.validation';

const toExpensePayload = (values: ExpenseFormValues): ExpensePayload => ({
  title: values.title.trim(),
  amount: Number(values.amount),
  category: values.category,
  note: values.note?.trim() || undefined,
  paymentMethod: values.paymentMethod,
  expenseDate: new Date(values.expenseDate).toISOString()
});

export const expenseService = {
  healthCheck: expenseApi.healthCheck,
  getExpense: expenseApi.getExpense,
  deleteExpense: expenseApi.deleteExpense,
  getExpenses: expenseApi.getExpenses,
  getMonthlySummary: expenseApi.getMonthlySummary,
  getCategorySummary: expenseApi.getCategorySummary,
  getTotalSummary: expenseApi.getTotalSummary,
  getRecentExpenses: expenseApi.getRecentExpenses,

  createExpense(values: ExpenseFormValues) {
    return expenseApi.createExpense(toExpensePayload(values));
  },

  updateExpense(id: string, values: ExpenseFormValues) {
    return expenseApi.updateExpense(id, toExpensePayload(values));
  },

  getDashboard(filters: ExpenseFilters = {}) {
    return Promise.all([
      expenseApi.getTotalSummary(filters),
      expenseApi.getMonthlySummary(filters),
      expenseApi.getCategorySummary(filters),
      expenseApi.getRecentExpenses(5)
    ]).then(([totalSummary, monthlySummary, categorySummary, recentExpenses]) => ({
      totalSummary,
      monthlySummary,
      categorySummary,
      recentExpenses
    }));
  }
};

