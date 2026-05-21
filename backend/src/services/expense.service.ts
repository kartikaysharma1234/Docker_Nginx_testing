import type { ExpenseSortField, SortOrderValue } from '../constants/expense.constant';
import { EXPENSE_DEFAULTS } from '../constants/expense.constant';
import type { PaymentMethod } from '../constants/payment.constant';
import { RESPONSE_MESSAGES } from '../constants/response.constant';
import { HTTP_STATUS } from '../constants/status.constant';
import { getPaginationMeta, getPaginationOptions, type PaginationMeta } from '../helpers/pagination.helper';
import {
  expenseRepository,
  type CategorySummaryRecord,
  type ExpenseFilters,
  type ExpenseSortOptions,
  type MonthlySummaryRecord,
  type TotalSummaryRecord
} from '../repository/expense.repository';
import type {
  CreateExpensePayload,
  ExpenseDocument,
  ExpenseLeanDocument,
  UpdateExpensePayload
} from '../repository/schemas/expense.schema';
import { ApiError, isValidObjectId, normalizeString } from '../utils/common';
import { formatMonthLabel } from '../utils/format-date-db';

export interface ExpenseQueryOptions extends ExpenseFilters {
  limit?: number;
  page?: number;
  sortBy?: ExpenseSortField;
  sortOrder?: SortOrderValue;
}

export type SummaryQueryOptions = ExpenseFilters;

export interface RecentExpenseOptions {
  limit?: number;
}

export interface ExpenseResponse {
  amount: number;
  category: string;
  createdAt?: Date;
  expenseDate: Date;
  id: string;
  note?: string;
  paymentMethod: PaymentMethod;
  title: string;
  updatedAt?: Date;
}

export interface ExpenseListServiceResult {
  expenses: ExpenseResponse[];
  filters: ExpenseFilters;
  pagination: PaginationMeta;
  sort: ExpenseSortOptions;
}

export interface MonthlySummaryResponse extends MonthlySummaryRecord {
  monthLabel: string;
}

const toPlainExpense = (expense: ExpenseDocument | ExpenseLeanDocument): ExpenseLeanDocument => {
  if ('toObject' in expense) {
    return expense.toObject() as ExpenseLeanDocument;
  }

  return expense;
};

const toExpenseResponse = (expense: ExpenseDocument | ExpenseLeanDocument): ExpenseResponse => {
  const plain = toPlainExpense(expense);

  return {
    id: plain._id.toString(),
    title: plain.title,
    amount: plain.amount,
    category: plain.category,
    note: plain.note,
    paymentMethod: plain.paymentMethod,
    expenseDate: plain.expenseDate,
    createdAt: plain.createdAt,
    updatedAt: plain.updatedAt
  };
};

class ExpenseService {
  public async createExpense(payload: CreateExpensePayload): Promise<ExpenseResponse> {
    const expense = await expenseRepository.create(this.normalizeCreatePayload(payload));
    return toExpenseResponse(expense);
  }

  public async updateExpense(id: string, payload: UpdateExpensePayload): Promise<ExpenseResponse> {
    this.ensureValidExpenseId(id);

    const expense = await expenseRepository.updateById(id, this.normalizeUpdatePayload(payload));

    if (!expense) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, RESPONSE_MESSAGES.EXPENSE_NOT_FOUND);
    }

    return toExpenseResponse(expense);
  }

  public async deleteExpense(id: string): Promise<ExpenseResponse> {
    this.ensureValidExpenseId(id);

    const expense = await expenseRepository.deleteById(id);

    if (!expense) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, RESPONSE_MESSAGES.EXPENSE_NOT_FOUND);
    }

    return toExpenseResponse(expense);
  }

  public async getExpenseById(id: string): Promise<ExpenseResponse> {
    this.ensureValidExpenseId(id);

    const expense = await expenseRepository.findById(id);

    if (!expense) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, RESPONSE_MESSAGES.EXPENSE_NOT_FOUND);
    }

    return toExpenseResponse(expense);
  }

  public async getExpenses(query: ExpenseQueryOptions): Promise<ExpenseListServiceResult> {
    const filters = this.buildFilters(query);
    const pagination = getPaginationOptions(query.page, query.limit);
    const sort: ExpenseSortOptions = {
      sortBy: query.sortBy ?? 'expenseDate',
      sortOrder: query.sortOrder ?? 'desc'
    };

    const result = await expenseRepository.findAll(filters, pagination, sort);

    return {
      expenses: result.expenses.map(toExpenseResponse),
      filters,
      pagination: getPaginationMeta(result.total, pagination.page, pagination.limit),
      sort
    };
  }

  public async getMonthlySummary(query: SummaryQueryOptions): Promise<MonthlySummaryResponse[]> {
    const filters = this.buildFilters(query);
    const summaries = await expenseRepository.getMonthlySummary(filters);

    return summaries.map((summary) => ({
      ...summary,
      monthLabel: formatMonthLabel(summary.year, summary.month)
    }));
  }

  public async getCategorySummary(query: SummaryQueryOptions): Promise<CategorySummaryRecord[]> {
    return expenseRepository.getCategorySummary(this.buildFilters(query));
  }

  public async getTotalSummary(query: SummaryQueryOptions): Promise<TotalSummaryRecord> {
    const summary = await expenseRepository.getTotalSummary(this.buildFilters(query));

    return (
      summary ?? {
        totalAmount: 0,
        expenseCount: 0,
        averageExpense: 0
      }
    );
  }

  public async getRecentExpenses(query: RecentExpenseOptions): Promise<ExpenseResponse[]> {
    const limit = Math.min(
      query.limit ?? EXPENSE_DEFAULTS.RECENT_LIMIT,
      EXPENSE_DEFAULTS.MAX_RECENT_LIMIT
    );
    const expenses = await expenseRepository.getRecent(limit);

    return expenses.map(toExpenseResponse);
  }

  private buildFilters(query: ExpenseFilters): ExpenseFilters {
    const filters: ExpenseFilters = {};

    if (query.search) {
      filters.search = normalizeString(query.search);
    }

    if (query.category) {
      filters.category = normalizeString(query.category);
    }

    if (query.paymentMethod) {
      filters.paymentMethod = query.paymentMethod;
    }

    if (query.from) {
      filters.from = query.from;
    }

    if (query.to) {
      filters.to = query.to;
    }

    return filters;
  }

  private ensureValidExpenseId(id: string): void {
    if (!isValidObjectId(id)) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid expense id');
    }
  }

  private normalizeCreatePayload(payload: CreateExpensePayload): CreateExpensePayload {
    return {
      title: normalizeString(payload.title),
      amount: payload.amount,
      category: normalizeString(payload.category),
      note: payload.note === undefined ? undefined : normalizeString(payload.note),
      paymentMethod: payload.paymentMethod,
      expenseDate: new Date(payload.expenseDate)
    };
  }

  private normalizeUpdatePayload(payload: UpdateExpensePayload): UpdateExpensePayload {
    const updatePayload: UpdateExpensePayload = {};

    if (payload.title !== undefined) {
      updatePayload.title = normalizeString(payload.title);
    }

    if (payload.amount !== undefined) {
      updatePayload.amount = payload.amount;
    }

    if (payload.category !== undefined) {
      updatePayload.category = normalizeString(payload.category);
    }

    if (payload.note !== undefined) {
      updatePayload.note = normalizeString(payload.note);
    }

    if (payload.paymentMethod !== undefined) {
      updatePayload.paymentMethod = payload.paymentMethod;
    }

    if (payload.expenseDate !== undefined) {
      updatePayload.expenseDate = new Date(payload.expenseDate);
    }

    return updatePayload;
  }
}

export const expenseService = new ExpenseService();
