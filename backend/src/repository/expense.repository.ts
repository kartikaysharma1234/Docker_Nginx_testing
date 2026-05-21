import type { FilterQuery, SortOrder } from 'mongoose';

import type { ExpenseSortField, SortOrderValue } from '../constants/expense.constant';
import type { PaymentMethod } from '../constants/payment.constant';
import {
  buildCategorySummaryPipeline,
  buildExpenseMatch,
  buildMonthlySummaryPipeline,
  buildTotalSummaryPipeline
} from '../helpers/aggregation.helper';
import type { PaginationOptions } from '../helpers/pagination.helper';
import {
  type CreateExpensePayload,
  type ExpenseDocument,
  type ExpenseLeanDocument,
  ExpenseModel,
  type ExpenseRecord,
  type UpdateExpensePayload
} from './schemas/expense.schema';

export interface ExpenseFilters {
  category?: string;
  from?: Date;
  paymentMethod?: PaymentMethod;
  search?: string;
  to?: Date;
}

export interface ExpenseSortOptions {
  sortBy: ExpenseSortField;
  sortOrder: SortOrderValue;
}

export interface ExpenseListResult {
  expenses: ExpenseLeanDocument[];
  total: number;
}

export interface MonthlySummaryRecord {
  expenseCount: number;
  month: number;
  totalAmount: number;
  year: number;
}

export interface CategorySummaryRecord {
  category: string;
  expenseCount: number;
  totalAmount: number;
}

export interface TotalSummaryRecord {
  averageExpense: number;
  expenseCount: number;
  totalAmount: number;
}

class ExpenseRepository {
  public async create(payload: CreateExpensePayload): Promise<ExpenseDocument> {
    return ExpenseModel.create(payload);
  }

  public async findById(id: string): Promise<ExpenseLeanDocument | null> {
    return ExpenseModel.findById(id).lean<ExpenseLeanDocument>().exec();
  }

  public async updateById(
    id: string,
    payload: UpdateExpensePayload
  ): Promise<ExpenseLeanDocument | null> {
    return ExpenseModel.findByIdAndUpdate(id, payload, {
      context: 'query',
      new: true,
      runValidators: true
    })
      .lean<ExpenseLeanDocument>()
      .exec();
  }

  public async deleteById(id: string): Promise<ExpenseLeanDocument | null> {
    return ExpenseModel.findByIdAndDelete(id).lean<ExpenseLeanDocument>().exec();
  }

  public async findAll(
    filters: ExpenseFilters,
    pagination: PaginationOptions,
    sort: ExpenseSortOptions
  ): Promise<ExpenseListResult> {
    const match = buildExpenseMatch(filters) as FilterQuery<ExpenseRecord>;
    const sortQuery: Record<string, SortOrder> = {
      [sort.sortBy]: sort.sortOrder === 'asc' ? 1 : -1,
      _id: -1
    };

    const [expenses, total] = await Promise.all([
      ExpenseModel.find(match)
        .sort(sortQuery)
        .skip(pagination.skip)
        .limit(pagination.limit)
        .lean<ExpenseLeanDocument[]>()
        .exec(),
      ExpenseModel.countDocuments(match).exec()
    ]);

    return {
      expenses,
      total
    };
  }

  public async getMonthlySummary(filters: ExpenseFilters): Promise<MonthlySummaryRecord[]> {
    const match = buildExpenseMatch(filters);
    return ExpenseModel.aggregate<MonthlySummaryRecord>(buildMonthlySummaryPipeline(match)).exec();
  }

  public async getCategorySummary(filters: ExpenseFilters): Promise<CategorySummaryRecord[]> {
    const match = buildExpenseMatch(filters);
    return ExpenseModel.aggregate<CategorySummaryRecord>(buildCategorySummaryPipeline(match)).exec();
  }

  public async getTotalSummary(filters: ExpenseFilters): Promise<TotalSummaryRecord | null> {
    const match = buildExpenseMatch(filters);
    const [summary] = await ExpenseModel.aggregate<TotalSummaryRecord>(
      buildTotalSummaryPipeline(match)
    ).exec();

    return summary ?? null;
  }

  public async getRecent(limit: number): Promise<ExpenseLeanDocument[]> {
    return ExpenseModel.find()
      .sort({ expenseDate: -1, createdAt: -1, _id: -1 })
      .limit(limit)
      .lean<ExpenseLeanDocument[]>()
      .exec();
  }
}

export const expenseRepository = new ExpenseRepository();

