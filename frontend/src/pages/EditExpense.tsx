import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { getApiErrorMessage } from '../api/axios-instance';
import { Button } from '../components/common/Button';
import { ErrorState } from '../components/common/ErrorState';
import { Input } from '../components/common/Input';
import { Loader } from '../components/common/Loader';
import { Select } from '../components/common/Select';
import { CATEGORY_OPTIONS, EXPENSE_CATEGORIES } from '../constants/category.constant';
import { PAYMENT_METHOD_OPTIONS } from '../constants/payment.constant';
import { routeBuilder, ROUTES } from '../constants/route.constant';
import { getFieldError } from '../helpers/validation.helper';
import { useExpense } from '../hooks/useExpense';
import type { Expense } from '../types/expense.types';
import { toDateInputValue } from '../utils/common';
import { expenseFormSchema, type ExpenseFormValues } from '../validations/expense.validation';

const resolveCategory = (category: string): ExpenseFormValues['category'] => {
  if ((EXPENSE_CATEGORIES as readonly string[]).includes(category)) {
    return category as ExpenseFormValues['category'];
  }

  return 'Other';
};

export const EditExpense = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getExpense, showToast, updateExpense } = useExpense();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseFormSchema)
  });

  useEffect(() => {
    if (!id) {
      setError('Expense id is missing');
      setLoading(false);
      return;
    }

    const loadExpense = async () => {
      try {
        const result = await getExpense(id);
        setExpense(result);
        reset({
          amount: result.amount,
          category: resolveCategory(result.category),
          expenseDate: toDateInputValue(result.expenseDate),
          note: result.note ?? '',
          paymentMethod: result.paymentMethod,
          title: result.title
        });
      } catch (loadError) {
        setError(getApiErrorMessage(loadError));
      } finally {
        setLoading(false);
      }
    };

    void loadExpense();
  }, [getExpense, id, reset]);

  const onSubmit = async (values: ExpenseFormValues) => {
    if (!id) {
      return;
    }

    try {
      await updateExpense(id, values);
      navigate(routeBuilder.expenseDetails(id));
    } catch (submitError) {
      showToast(getApiErrorMessage(submitError), 'error');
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
    return <ErrorState message={error ?? 'Expense not found'} onRetry={() => navigate(ROUTES.EXPENSES)} />;
  }

  return (
    <section className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Expense management</span>
          <h2>Edit expense</h2>
        </div>
        <Button leftIcon={<ArrowLeft size={16} />} onClick={() => navigate(routeBuilder.expenseDetails(expense.id))} variant="secondary">
          Back
        </Button>
      </div>

      <form className="form-panel" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-grid">
          <Input error={getFieldError(errors, 'title')} label="Title" {...register('title')} />
          <Input
            error={getFieldError(errors, 'amount')}
            label="Amount"
            min="0"
            step="0.01"
            type="number"
            {...register('amount', { valueAsNumber: true })}
          />
          <Select
            error={getFieldError(errors, 'category')}
            label="Category"
            options={CATEGORY_OPTIONS}
            {...register('category')}
          />
          <Select
            error={getFieldError(errors, 'paymentMethod')}
            label="Payment method"
            options={PAYMENT_METHOD_OPTIONS}
            {...register('paymentMethod')}
          />
          <Input
            error={getFieldError(errors, 'expenseDate')}
            label="Expense date"
            type="date"
            {...register('expenseDate')}
          />
          <label className="field field--wide" htmlFor="note">
            <span className="field__label">Note</span>
            <textarea className="textarea" id="note" rows={4} {...register('note')} />
            {getFieldError(errors, 'note') && <span className="field__error">{getFieldError(errors, 'note')}</span>}
          </label>
        </div>
        <div className="form-actions">
          <Button onClick={() => navigate(routeBuilder.expenseDetails(expense.id))} variant="secondary">
            Cancel
          </Button>
          <Button isLoading={isSubmitting} leftIcon={<Save size={16} />} type="submit">
            Update expense
          </Button>
        </div>
      </form>
    </section>
  );
};

