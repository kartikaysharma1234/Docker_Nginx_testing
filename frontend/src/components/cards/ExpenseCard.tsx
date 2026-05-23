import { CalendarDays, CreditCard } from 'lucide-react';

import { PAYMENT_METHOD_LABELS } from '../../constants/payment.constant';
import type { Expense } from '../../types/expense.types';
import { formatCurrency } from '../../utils/format-currency';
import { formatDate } from '../../utils/format-date';

interface ExpenseCardProps {
  expense: Expense;
  onClick?: (expense: Expense) => void;
}

export const ExpenseCard = ({ expense, onClick }: ExpenseCardProps) => (
  <button className="expense-card" onClick={() => onClick?.(expense)} type="button">
    <span>
      <strong>{expense.title}</strong>
      <small>{expense.category}</small>
    </span>
    <span className="expense-card__meta">
      <span>
        <CalendarDays size={14} />
        {formatDate(expense.expenseDate)}
      </span>
      <span>
        <CreditCard size={14} />
        {PAYMENT_METHOD_LABELS[expense.paymentMethod]}
      </span>
    </span>
    <b>{formatCurrency(expense.amount)}</b>
  </button>
);

