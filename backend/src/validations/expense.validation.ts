import { z } from 'zod';

import {
  EXPENSE_DEFAULTS,
  EXPENSE_SORT_FIELDS,
  EXPENSE_SORT_ORDERS
} from '../constants/expense.constant';
import { PAYMENT_METHODS } from '../constants/payment.constant';

const objectIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId');

const trimmedString = (field: string, maxLength: number) =>
  z
    .string({ required_error: `${field} is required` })
    .trim()
    .min(1, `${field} is required`)
    .max(maxLength, `${field} cannot exceed ${maxLength} characters`);

const optionalTrimmedString = (maxLength: number) =>
  z.preprocess(
    (value) => {
      if (value === undefined || value === null) {
        return undefined;
      }

      return typeof value === 'string' ? value.trim() : value;
    },
    z.string().max(maxLength, `Value cannot exceed ${maxLength} characters`).optional()
  );

const optionalDateQuery = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.coerce.date().optional()
);

const dateRangeShape = {
  from: optionalDateQuery,
  to: optionalDateQuery
};

const isValidDateRange = (value: { from?: Date; to?: Date }): boolean =>
  !value.from || !value.to || value.from <= value.to;

export const expenseIdParamSchema = z.object({
  id: objectIdSchema
});

export const createExpenseBodySchema = z.object({
  title: trimmedString('title', 120),
  amount: z.coerce
    .number({ required_error: 'amount is required' })
    .finite('amount must be a finite number')
    .positive('amount must be greater than 0'),
  category: trimmedString('category', 50),
  note: optionalTrimmedString(500),
  paymentMethod: z.enum(PAYMENT_METHODS, {
    required_error: 'paymentMethod is required'
  }),
  expenseDate: z.coerce.date({
    required_error: 'expenseDate is required',
    invalid_type_error: 'expenseDate must be a valid date'
  })
});

export const updateExpenseBodySchema = createExpenseBodySchema.partial().refine(
  (value) => Object.values(value).some((item) => item !== undefined),
  {
    message: 'At least one expense field is required'
  }
);

export const listExpenseQuerySchema = z
  .object({
    ...dateRangeShape,
    search: optionalTrimmedString(120),
    category: optionalTrimmedString(50),
    paymentMethod: z.enum(PAYMENT_METHODS).optional(),
    page: z.coerce.number().int().min(1).default(EXPENSE_DEFAULTS.DEFAULT_PAGE),
    limit: z.coerce
      .number()
      .int()
      .min(1)
      .max(EXPENSE_DEFAULTS.MAX_LIMIT)
      .default(EXPENSE_DEFAULTS.DEFAULT_LIMIT),
    sortBy: z.enum(EXPENSE_SORT_FIELDS).default('expenseDate'),
    sortOrder: z.enum(EXPENSE_SORT_ORDERS).default('desc')
  })
  .refine(isValidDateRange, {
    message: 'from date must be before or equal to to date',
    path: ['to']
  });

export const summaryQuerySchema = z
  .object({
    ...dateRangeShape,
    category: optionalTrimmedString(50),
    paymentMethod: z.enum(PAYMENT_METHODS).optional()
  })
  .refine(isValidDateRange, {
    message: 'from date must be before or equal to to date',
    path: ['to']
  });

export const recentExpenseQuerySchema = z.object({
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(EXPENSE_DEFAULTS.MAX_RECENT_LIMIT)
    .default(EXPENSE_DEFAULTS.RECENT_LIMIT)
});

export type CreateExpenseInput = z.infer<typeof createExpenseBodySchema>;
export type UpdateExpenseInput = z.infer<typeof updateExpenseBodySchema>;
export type ExpenseIdParamInput = z.infer<typeof expenseIdParamSchema>;
export type ListExpenseQueryInput = z.infer<typeof listExpenseQuerySchema>;
export type SummaryQueryInput = z.infer<typeof summaryQuerySchema>;
export type RecentExpenseQueryInput = z.infer<typeof recentExpenseQuerySchema>;
