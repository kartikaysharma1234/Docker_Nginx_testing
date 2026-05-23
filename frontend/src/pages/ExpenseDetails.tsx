import { ArrowLeft, CalendarDays, CreditCard, Pencil, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { getApiErrorMessage } from '../api/axios-instance';
import { Button } from '../components/common/Button';
import { ErrorState } from '../components/common/ErrorState';
import { Loader } from '../components/common/Loader';
import { Modal } from '../components/common/Modal';
import { PAYMENT_METHOD_LABELS } from '../constants/payment.constant';
import { routeBuilder, ROUTES } from '../constants/route.constant';
import { useExpense } from '../hooks/useExpense';
import type { Expense } from '../types/expense.types';
import { formatCurrency } from '../utils/format-currency';
import { formatDate } from '../utils/format-date';

export const ExpenseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { deleteExpense, getExpense } = useExpense();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadExpense = useCallback(async () => {
    if (!id) {
      setError('Expense id is missing');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await getExpense(id);
      setExpense(result);
    } catch (loadError) {
      setError(getApiErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }, [getExpense, id]);

  useEffect(() => {
    void loadExpense();
  }, [loadExpense]);

  const confirmDelete = async () => {
    if (!expense) {
      return;
    }

    setDeleting(true);
    try {
      await deleteExpense(expense.id);
      navigate(ROUTES.EXPENSES);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="page-loader">
        <Loader />
      </div>
    );
  }

  if (error || !expense) {
    return <ErrorState message={error ?? 'Expense not found'} onRetry={loadExpense} />;
  }

  return (
    <section className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Expense details</span>
          <h2>{expense.title}</h2>
        </div>
        <div className="button-row">
          <Button leftIcon={<ArrowLeft size={16} />} onClick={() => navigate(ROUTES.EXPENSES)} variant="secondary">
            Back
          </Button>
          <Button leftIcon={<Pencil size={16} />} onClick={() => navigate(routeBuilder.editExpense(expense.id))} variant="secondary">
            Edit
          </Button>
          <Button leftIcon={<Trash2 size={16} />} onClick={() => setDeleteOpen(true)} variant="danger">
            Delete
          </Button>
        </div>
      </div>

      <section className="details-panel">
        <div className="details-panel__amount">
          <span>Amount</span>
          <strong>{formatCurrency(expense.amount)}</strong>
        </div>
        <dl className="details-grid">
          <div>
            <dt>Category</dt>
            <dd>{expense.category}</dd>
          </div>
          <div>
            <dt>Payment method</dt>
            <dd>
              <CreditCard size={16} />
              {PAYMENT_METHOD_LABELS[expense.paymentMethod]}
            </dd>
          </div>
          <div>
            <dt>Expense date</dt>
            <dd>
              <CalendarDays size={16} />
              {formatDate(expense.expenseDate)}
            </dd>
          </div>
          <div>
            <dt>Created at</dt>
            <dd>{formatDate(expense.createdAt)}</dd>
          </div>
          <div className="details-grid__wide">
            <dt>Note</dt>
            <dd>{expense.note || 'No note added'}</dd>
          </div>
        </dl>
      </section>

      <Modal
        footer={
          <>
            <Button onClick={() => setDeleteOpen(false)} variant="secondary">
              Cancel
            </Button>
            <Button isLoading={deleting} onClick={() => void confirmDelete()} variant="danger">
              Delete
            </Button>
          </>
        }
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Delete expense"
      >
        <p>
          Delete <strong>{expense.title}</strong>? This action cannot be undone.
        </p>
      </Modal>
    </section>
  );
};

