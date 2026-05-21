import type { PipelineStage } from 'mongoose';

import type { PaymentMethod } from '../constants/payment.constant';
import { escapeRegExp } from '../utils/common';
import { toEndOfDay, toStartOfDay } from '../utils/format-date-db';

export interface ExpenseAggregationFilters {
  category?: string;
  from?: Date;
  paymentMethod?: PaymentMethod;
  search?: string;
  to?: Date;
}

export const buildExpenseMatch = (filters: ExpenseAggregationFilters): Record<string, unknown> => {
  const match: Record<string, unknown> = {};

  if (filters.search) {
    match.title = {
      $regex: escapeRegExp(filters.search),
      $options: 'i'
    };
  }

  if (filters.category) {
    match.category = {
      $regex: `^${escapeRegExp(filters.category)}$`,
      $options: 'i'
    };
  }

  if (filters.paymentMethod) {
    match.paymentMethod = filters.paymentMethod;
  }

  if (filters.from || filters.to) {
    const dateRange: Record<string, Date> = {};

    if (filters.from) {
      dateRange.$gte = toStartOfDay(filters.from);
    }

    if (filters.to) {
      dateRange.$lte = toEndOfDay(filters.to);
    }

    match.expenseDate = dateRange;
  }

  return match;
};

export const buildMonthlySummaryPipeline = (match: Record<string, unknown>): PipelineStage[] => [
  { $match: match },
  {
    $group: {
      _id: {
        year: { $year: '$expenseDate' },
        month: { $month: '$expenseDate' }
      },
      totalAmount: { $sum: '$amount' },
      expenseCount: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      year: '$_id.year',
      month: '$_id.month',
      totalAmount: { $round: ['$totalAmount', 2] },
      expenseCount: 1
    }
  },
  { $sort: { year: -1, month: -1 } }
];

export const buildCategorySummaryPipeline = (match: Record<string, unknown>): PipelineStage[] => [
  { $match: match },
  {
    $group: {
      _id: '$category',
      totalAmount: { $sum: '$amount' },
      expenseCount: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      category: '$_id',
      totalAmount: { $round: ['$totalAmount', 2] },
      expenseCount: 1
    }
  },
  { $sort: { totalAmount: -1, category: 1 } }
];

export const buildTotalSummaryPipeline = (match: Record<string, unknown>): PipelineStage[] => [
  { $match: match },
  {
    $group: {
      _id: null,
      totalAmount: { $sum: '$amount' },
      expenseCount: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      totalAmount: { $round: ['$totalAmount', 2] },
      expenseCount: 1,
      averageExpense: {
        $cond: [
          { $gt: ['$expenseCount', 0] },
          { $round: [{ $divide: ['$totalAmount', '$expenseCount'] }, 2] },
          0
        ]
      }
    }
  }
];

