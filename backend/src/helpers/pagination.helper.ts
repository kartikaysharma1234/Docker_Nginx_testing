import { EXPENSE_DEFAULTS } from '../constants/expense.constant';

export interface PaginationOptions {
  limit: number;
  page: number;
  skip: number;
}

export interface PaginationMeta {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}

export const getPaginationOptions = (
  page: number = EXPENSE_DEFAULTS.DEFAULT_PAGE,
  limit: number = EXPENSE_DEFAULTS.DEFAULT_LIMIT
): PaginationOptions => {
  const safePage = Math.max(page, EXPENSE_DEFAULTS.DEFAULT_PAGE);
  const safeLimit = Math.min(Math.max(limit, 1), EXPENSE_DEFAULTS.MAX_LIMIT);

  return {
    page: safePage,
    limit: safeLimit,
    skip: (safePage - 1) * safeLimit
  };
};

export const getPaginationMeta = (total: number, page: number, limit: number): PaginationMeta => {
  const totalPages = Math.ceil(total / limit);

  return {
    total,
    page,
    limit,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1
  };
};
