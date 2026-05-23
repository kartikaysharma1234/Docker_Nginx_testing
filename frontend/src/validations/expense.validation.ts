import * as z from 'zod';

import { EXPENSE_CATEGORIES } from '../constants/category.constant';
import { PAYMENT_METHODS } from '../constants/payment.constant';

export const expenseFormSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(120, 'Title cannot exceed 120 characters'),
  amount: z.coerce.number().positive('Amount must be greater than 0'),
  category: z.enum(EXPENSE_CATEGORIES, {
    errorMap: () => ({ message: 'Select a valid category' })
  }),
  note: z.string().trim().max(500, 'Note cannot exceed 500 characters').optional(),
  paymentMethod: z.enum(PAYMENT_METHODS, {
    errorMap: () => ({ message: 'Select a valid payment method' })
  }),
  expenseDate: z
    .string()
    .min(1, 'Expense date is required')
    .refine((value) => !Number.isNaN(Date.parse(value)), 'Expense date must be valid')
});

export type ExpenseFormValues = z.infer<typeof expenseFormSchema>;
