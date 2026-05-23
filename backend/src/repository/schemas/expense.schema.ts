import { Schema, model, type HydratedDocument, type Types } from 'mongoose';

import { EXPENSE_COLLECTION } from '../../constants/expense.constant';
import { PAYMENT_METHODS, type PaymentMethod } from '../../constants/payment.constant';

export interface ExpenseBase {
  amount: number;
  category: string;
  createdBy: Types.ObjectId;
  expenseDate: Date;
  note?: string;
  paymentMethod: PaymentMethod;
  title: string;
}

export interface ExpenseRecord extends ExpenseBase {
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ExpenseLeanDocument extends ExpenseRecord {
  _id: Types.ObjectId;
}

export type ExpenseDocument = HydratedDocument<ExpenseRecord>;
export type CreateExpensePayload = ExpenseBase;
export type UpdateExpensePayload = Partial<ExpenseBase>;

const expenseSchema = new Schema<ExpenseRecord>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01
    },
    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    note: {
      type: String,
      trim: true,
      maxlength: 500
    },
    paymentMethod: {
      type: String,
      enum: [...PAYMENT_METHODS],
      required: true
    },
    expenseDate: {
      type: Date,
      required: true
    }
  },
  {
    collection: EXPENSE_COLLECTION,
    timestamps: true,
    versionKey: false
  }
);

expenseSchema.index({ title: 1 }, { name: 'idx_expense_title' });
expenseSchema.index({ category: 1 }, { name: 'idx_expense_category' });
expenseSchema.index({ expenseDate: -1 }, { name: 'idx_expense_date' });
expenseSchema.index({ paymentMethod: 1 }, { name: 'idx_expense_payment_method' });
expenseSchema.index({ createdBy: 1, expenseDate: -1 }, { name: 'idx_expense_owner_date' });

export const ExpenseModel = model<ExpenseRecord>('Expense', expenseSchema);
