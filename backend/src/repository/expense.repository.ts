import { Types, type FilterQuery, type SortOrder } from 'mongoose';

import type { UserRole } from '../constants/auth.constant';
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

export interface ExpenseAccessScope {
  role: UserRole;
  userId: string;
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

  public async findById(
    id: string,
    scope: ExpenseAccessScope
  ): Promise<ExpenseLeanDocument | null> {
    return ExpenseModel.findOne(this.withAccessScope({ _id: id }, scope))
      .lean<ExpenseLeanDocument>()
      .exec();
  }

  public async updateById(
    id: string,
    payload: UpdateExpensePayload,
    scope: ExpenseAccessScope
  ): Promise<ExpenseLeanDocument | null> {
    return ExpenseModel.findOneAndUpdate(this.withAccessScope({ _id: id }, scope), payload, {
      context: 'query',
      new: true,
      runValidators: true
    })
      .lean<ExpenseLeanDocument>()
      .exec();
  }

  public async deleteById(
    id: string,
    scope: ExpenseAccessScope
  ): Promise<ExpenseLeanDocument | null> {
    return ExpenseModel.findOneAndDelete(this.withAccessScope({ _id: id }, scope))
      .lean<ExpenseLeanDocument>()
      .exec();
  }

  public async findAll(
    filters: ExpenseFilters,
    pagination: PaginationOptions,
    sort: ExpenseSortOptions,
    scope: ExpenseAccessScope
  ): Promise<ExpenseListResult> {
    const match = this.withAccessScope(
      buildExpenseMatch(filters) as FilterQuery<ExpenseRecord>,
      scope
    );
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

  public async getMonthlySummary(
    filters: ExpenseFilters,
    scope: ExpenseAccessScope
  ): Promise<MonthlySummaryRecord[]> {
    const match = this.withAccessScope(buildExpenseMatch(filters), scope);
    return ExpenseModel.aggregate<MonthlySummaryRecord>(buildMonthlySummaryPipeline(match)).exec();
  }

  public async getCategorySummary(
    filters: ExpenseFilters,
    scope: ExpenseAccessScope
  ): Promise<CategorySummaryRecord[]> {
    const match = this.withAccessScope(buildExpenseMatch(filters), scope);
    return ExpenseModel.aggregate<CategorySummaryRecord>(buildCategorySummaryPipeline(match)).exec();
  }

  public async getTotalSummary(
    filters: ExpenseFilters,
    scope: ExpenseAccessScope
  ): Promise<TotalSummaryRecord | null> {
    const match = this.withAccessScope(buildExpenseMatch(filters), scope);
    const [summary] = await ExpenseModel.aggregate<TotalSummaryRecord>(
      buildTotalSummaryPipeline(match)
    ).exec();

    return summary ?? null;
  }

  public async getRecent(limit: number, scope: ExpenseAccessScope): Promise<ExpenseLeanDocument[]> {
    return ExpenseModel.find(this.withAccessScope({}, scope))
      .sort({ expenseDate: -1, createdAt: -1, _id: -1 })
      .limit(limit)
      .lean<ExpenseLeanDocument[]>()
      .exec();
  }

  private withAccessScope<T extends Record<string, unknown>>(
    match: T,
    scope: ExpenseAccessScope
  ): T & { createdBy?: Types.ObjectId } {
    if (scope.role === 'admin') {
      return match;
    }

    return {
      ...match,
      createdBy: new Types.ObjectId(scope.userId)
    };
  }
}

export const expenseRepository = new ExpenseRepository();
