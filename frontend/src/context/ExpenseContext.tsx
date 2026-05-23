import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react';

import { getApiErrorMessage } from '../api/axios-instance';
import { appConfig } from '../config/app.config';
import { resetFilters, sanitizeFilters } from '../helpers/filter.helper';
import { expenseService } from '../services/expense.service';
import type {
  DashboardSummary,
  Expense,
  ExpenseFilters,
  ExpenseListMeta,
  PaginationMeta,
  ToastMessage
} from '../types/expense.types';
import { createId } from '../utils/common';
import type { ExpenseFormValues } from '../validations/expense.validation';

interface ExpenseContextValue {
  createExpense: (values: ExpenseFormValues) => Promise<Expense>;
  dashboard: DashboardSummary;
  dashboardError: string | null;
  dashboardLoading: boolean;
  deleteExpense: (id: string) => Promise<Expense>;
  expenses: Expense[];
  fetchExpenses: (filters?: ExpenseFilters) => Promise<void>;
  filters: ExpenseFilters;
  getExpense: (id: string) => Promise<Expense>;
  listError: string | null;
  listLoading: boolean;
  loadDashboard: () => Promise<void>;
  pagination: PaginationMeta;
  removeToast: (id: string) => void;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  toasts: ToastMessage[];
  updateExpense: (id: string, values: ExpenseFormValues) => Promise<Expense>;
}

const defaultPagination: PaginationMeta = {
  hasNextPage: false,
  hasPreviousPage: false,
  limit: appConfig.defaultPageSize,
  page: 1,
  total: 0,
  totalPages: 0
};

const defaultDashboard: DashboardSummary = {
  categorySummary: [],
  monthlySummary: [],
  recentExpenses: [],
  totalSummary: {
    averageExpense: 0,
    expenseCount: 0,
    totalAmount: 0
  }
};

export const ExpenseContext = createContext<ExpenseContextValue | undefined>(undefined);

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>(defaultPagination);
  const [filters, setFilters] = useState<ExpenseFilters>(resetFilters(appConfig.defaultPageSize));
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardSummary>(defaultDashboard);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'info') => {
      const id = createId();
      setToasts((current) => [...current, { id, message, type }]);
      window.setTimeout(() => removeToast(id), 4200);
    },
    [removeToast]
  );

  const fetchExpenses = useCallback(
    async (nextFilters: ExpenseFilters = {}) => {
      const activeFilters = sanitizeFilters({
        ...resetFilters(appConfig.defaultPageSize),
        ...nextFilters
      });

      setListLoading(true);
      setListError(null);

      try {
        const result = await expenseService.getExpenses(activeFilters);
        setExpenses(result.expenses);
        setFilters(activeFilters);
        setPagination((result.meta as ExpenseListMeta).pagination ?? defaultPagination);
      } catch (error) {
        const message = getApiErrorMessage(error);
        setListError(message);
        showToast(message, 'error');
      } finally {
        setListLoading(false);
      }
    },
    [showToast]
  );

  const loadDashboard = useCallback(async () => {
    setDashboardLoading(true);
    setDashboardError(null);

    try {
      const summary = await expenseService.getDashboard();
      setDashboard(summary);
    } catch (error) {
      const message = getApiErrorMessage(error);
      setDashboardError(message);
      showToast(message, 'error');
    } finally {
      setDashboardLoading(false);
    }
  }, [showToast]);

  const createExpense = useCallback(
    async (values: ExpenseFormValues) => {
      const expense = await expenseService.createExpense(values);
      showToast('Expense added successfully', 'success');
      return expense;
    },
    [showToast]
  );

  const updateExpense = useCallback(
    async (id: string, values: ExpenseFormValues) => {
      const expense = await expenseService.updateExpense(id, values);
      showToast('Expense updated successfully', 'success');
      return expense;
    },
    [showToast]
  );

  const deleteExpense = useCallback(
    async (id: string) => {
      const expense = await expenseService.deleteExpense(id);
      showToast('Expense deleted successfully', 'success');
      return expense;
    },
    [showToast]
  );

  const getExpense = useCallback((id: string) => expenseService.getExpense(id), []);

  const value = useMemo(
    () => ({
      createExpense,
      dashboard,
      dashboardError,
      dashboardLoading,
      deleteExpense,
      expenses,
      fetchExpenses,
      filters,
      getExpense,
      listError,
      listLoading,
      loadDashboard,
      pagination,
      removeToast,
      showToast,
      toasts,
      updateExpense
    }),
    [
      createExpense,
      dashboard,
      dashboardError,
      dashboardLoading,
      deleteExpense,
      expenses,
      fetchExpenses,
      filters,
      getExpense,
      listError,
      listLoading,
      loadDashboard,
      pagination,
      removeToast,
      showToast,
      toasts,
      updateExpense
    ]
  );

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
};

