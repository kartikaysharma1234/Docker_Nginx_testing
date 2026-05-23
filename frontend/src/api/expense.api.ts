import type { AxiosResponse } from 'axios';

import { axiosInstance } from './axios-instance';
import type {
  ApiResponse,
  CategorySummary,
  Expense,
  ExpenseFilters,
  ExpenseListMeta,
  ExpenseListResult,
  ExpensePayload,
  HealthResponse,
  MonthlySummary,
  TotalSummary
} from '../types/expense.types';

const unwrapData = <T>(response: AxiosResponse<ApiResponse<T>>): T => {
  if (response.data.data === undefined) {
    throw new Error(response.data.message);
  }

  return response.data.data;
};

export const expenseApi = {
  async healthCheck(): Promise<HealthResponse> {
    const response = await axiosInstance.get<ApiResponse<HealthResponse>>('/health');
    return unwrapData(response);
  },

  async createExpense(payload: ExpensePayload): Promise<Expense> {
    const response = await axiosInstance.post<ApiResponse<Expense>>('/api/expenses', payload);
    return unwrapData(response);
  },

  async updateExpense(id: string, payload: Partial<ExpensePayload>): Promise<Expense> {
    const response = await axiosInstance.put<ApiResponse<Expense>>(`/api/expenses/${id}`, payload);
    return unwrapData(response);
  },

  async deleteExpense(id: string): Promise<Expense> {
    const response = await axiosInstance.delete<ApiResponse<Expense>>(`/api/expenses/${id}`);
    return unwrapData(response);
  },

  async getExpense(id: string): Promise<Expense> {
    const response = await axiosInstance.get<ApiResponse<Expense>>(`/api/expenses/${id}`);
    return unwrapData(response);
  },

  async getExpenses(filters: ExpenseFilters): Promise<ExpenseListResult> {
    const response = await axiosInstance.get<ApiResponse<Expense[]>>('/api/expenses', {
      params: filters
    });

    return {
      expenses: response.data.data ?? [],
      meta: response.data.meta as ExpenseListMeta
    };
  },

  async getMonthlySummary(filters: ExpenseFilters = {}): Promise<MonthlySummary[]> {
    const response = await axiosInstance.get<ApiResponse<MonthlySummary[]>>(
      '/api/expenses/summary/monthly',
      { params: filters }
    );
    return response.data.data ?? [];
  },

  async getCategorySummary(filters: ExpenseFilters = {}): Promise<CategorySummary[]> {
    const response = await axiosInstance.get<ApiResponse<CategorySummary[]>>(
      '/api/expenses/summary/category',
      { params: filters }
    );
    return response.data.data ?? [];
  },

  async getTotalSummary(filters: ExpenseFilters = {}): Promise<TotalSummary> {
    const response = await axiosInstance.get<ApiResponse<TotalSummary>>(
      '/api/expenses/summary/total',
      { params: filters }
    );
    return unwrapData(response);
  },

  async getRecentExpenses(limit = 5): Promise<Expense[]> {
    const response = await axiosInstance.get<ApiResponse<Expense[]>>('/api/expenses/recent', {
      params: { limit }
    });
    return response.data.data ?? [];
  }
};

