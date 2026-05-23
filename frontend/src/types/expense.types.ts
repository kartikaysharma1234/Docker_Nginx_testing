import type { ExpenseCategory } from '../constants/category.constant';
import type { PaymentMethod } from '../constants/payment.constant';

export type ExpenseSortField =
  | 'title'
  | 'amount'
  | 'category'
  | 'paymentMethod'
  | 'expenseDate'
  | 'createdAt'
  | 'updatedAt';

export type SortOrder = 'asc' | 'desc';

export interface Expense {
  amount: number;
  category: ExpenseCategory | string;
  createdAt?: string;
  expenseDate: string;
  id: string;
  note?: string;
  paymentMethod: PaymentMethod;
  title: string;
  updatedAt?: string;
}

export interface ExpensePayload {
  amount: number;
  category: ExpenseCategory;
  expenseDate: string;
  note?: string;
  paymentMethod: PaymentMethod;
  title: string;
}

export interface ExpenseFilters {
  category?: string;
  from?: string;
  limit?: number;
  page?: number;
  paymentMethod?: PaymentMethod;
  search?: string;
  sortBy?: ExpenseSortField;
  sortOrder?: SortOrder;
  to?: string;
}

export interface PaginationMeta {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}

export interface ExpenseListMeta {
  filters?: ExpenseFilters;
  pagination: PaginationMeta;
  sort?: {
    sortBy: ExpenseSortField;
    sortOrder: SortOrder;
  };
}

export interface ExpenseListResult {
  expenses: Expense[];
  meta: ExpenseListMeta;
}

export interface MonthlySummary {
  expenseCount: number;
  month: number;
  monthLabel: string;
  totalAmount: number;
  year: number;
}

export interface CategorySummary {
  category: string;
  expenseCount: number;
  totalAmount: number;
}

export interface TotalSummary {
  averageExpense: number;
  expenseCount: number;
  totalAmount: number;
}

export interface ApiResponse<T> {
  data?: T;
  errors?: unknown;
  message: string;
  meta?: unknown;
  success: boolean;
  timestamp: string;
}

export interface HealthResponse {
  mongoConnectionState: number;
  timestamp: string;
  uptime: number;
}

export interface DashboardSummary {
  categorySummary: CategorySummary[];
  monthlySummary: MonthlySummary[];
  recentExpenses: Expense[];
  totalSummary: TotalSummary;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

