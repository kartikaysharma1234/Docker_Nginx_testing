import { ArrowDownAZ, ArrowUpDown, Eye, Pencil, Trash2 } from 'lucide-react';

import type { Expense, ExpenseSortField, PaginationMeta, SortOrder } from '../../types/expense.types';
import { usePagination } from '../../hooks/usePagination';
import { formatCurrency } from '../../utils/format-currency';
import { formatDate } from '../../utils/format-date';
import { Button } from '../common/Button';
import { EmptyState } from '../common/EmptyState';
import { Loader } from '../common/Loader';

interface ExpenseTableProps {
  expenses: Expense[];
  loading?: boolean;
  onDelete: (expense: Expense) => void;
  onEdit: (expense: Expense) => void;
  onPageChange: (page: number) => void;
  onSort: (field: ExpenseSortField) => void;
  onView: (expense: Expense) => void;
  pagination: PaginationMeta;
  sortBy: ExpenseSortField;
  sortOrder: SortOrder;
}

const sortableColumns: Array<{ field: ExpenseSortField; label: string }> = [
  { field: 'title', label: 'Title' },
  { field: 'amount', label: 'Amount' },
  { field: 'category', label: 'Category' },
  { field: 'paymentMethod', label: 'Payment' },
  { field: 'expenseDate', label: 'Date' }
];

export const ExpenseTable = ({
  expenses,
  loading = false,
  onDelete,
  onEdit,
  onPageChange,
  onSort,
  onView,
  pagination,
  sortBy,
  sortOrder
}: ExpenseTableProps) => {
  const { canGoNext, canGoPrevious, nextPage, previousPage } = usePagination({
    onPageChange,
    page: pagination.page,
    totalPages: pagination.totalPages
  });

  if (loading) {
    return (
      <div className="table-state">
        <Loader />
      </div>
    );
  }

  if (!expenses.length) {
    return <EmptyState title="No expenses found" description="Try a different filter or add a new expense." />;
  }

  return (
    <div className="table-panel">
      <div className="table-scroll">
        <table className="expense-table">
          <thead>
            <tr>
              {sortableColumns.map((column) => (
                <th key={column.field}>
                  <button className="table-sort" onClick={() => onSort(column.field)} type="button">
                    {column.label}
                    {sortBy === column.field ? <ArrowDownAZ size={14} /> : <ArrowUpDown size={14} />}
                  </button>
                </th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>
                  <strong>{expense.title}</strong>
                  {expense.note && <small>{expense.note}</small>}
                </td>
                <td>{formatCurrency(expense.amount)}</td>
                <td>{expense.category}</td>
                <td>{expense.paymentMethod.toUpperCase()}</td>
                <td>{formatDate(expense.expenseDate)}</td>
                <td>
                  <div className="row-actions">
                    <Button aria-label="View expense" onClick={() => onView(expense)} size="sm" variant="ghost">
                      <Eye size={16} />
                    </Button>
                    <Button aria-label="Edit expense" onClick={() => onEdit(expense)} size="sm" variant="ghost">
                      <Pencil size={16} />
                    </Button>
                    <Button aria-label="Delete expense" onClick={() => onDelete(expense)} size="sm" variant="ghost">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="pagination">
        <span>
          Page {pagination.page} of {Math.max(pagination.totalPages, 1)} - {pagination.total} total
        </span>
        <div>
          <Button
            disabled={!canGoPrevious}
            onClick={previousPage}
            size="sm"
            variant="secondary"
          >
            Previous
          </Button>
          <Button
            disabled={!canGoNext}
            onClick={nextPage}
            size="sm"
            variant="secondary"
          >
            Next
          </Button>
        </div>
      </footer>
      <span className="sr-only">Sorted {sortOrder}</span>
    </div>
  );
};
