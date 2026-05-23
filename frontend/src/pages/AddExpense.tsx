import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Save } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { getApiErrorMessage } from '../api/axios-instance';
import { CATEGORY_OPTIONS } from '../constants/category.constant';
import { PAYMENT_METHOD_OPTIONS } from '../constants/payment.constant';
import { ROUTES } from '../constants/route.constant';
import { getFieldError } from '../helpers/validation.helper';
import { useExpense } from '../hooks/useExpense';
import { toDateInputValue } from '../utils/common';
import { expenseFormSchema, type ExpenseFormValues } from '../validations/expense.validation';

export const AddExpense = () => {
  const navigate = useNavigate();
  const { createExpense, showToast } = useExpense();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register
  } = useForm<ExpenseFormValues>({
    defaultValues: {
      amount: 0,
      category: 'Food',
      expenseDate: toDateInputValue(new Date()),
      note: '',
      paymentMethod: 'cash',
      title: ''
    },
    resolver: zodResolver(expenseFormSchema)
  });

  const onSubmit = async (values: ExpenseFormValues) => {
    try {
      await createExpense(values);
      navigate(ROUTES.EXPENSES);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  };

  return (
    <section className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Expense management</span>
          <h2>Add expense</h2>
        </div>
        <Button leftIcon={<ArrowLeft size={16} />} onClick={() => navigate(ROUTES.EXPENSES)} variant="secondary">
          Back
        </Button>
      </div>

      <form className="form-panel" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-grid">
          <Input
            error={getFieldError(errors, 'title')}
            label="Title"
            placeholder="Lunch with team"
            {...register('title')}
          />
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
            <textarea className="textarea" id="note" placeholder="Optional note" rows={4} {...register('note')} />
            {getFieldError(errors, 'note') && <span className="field__error">{getFieldError(errors, 'note')}</span>}
          </label>
        </div>
        <div className="form-actions">
          <Button onClick={() => navigate(ROUTES.EXPENSES)} variant="secondary">
            Cancel
          </Button>
          <Button isLoading={isSubmitting} leftIcon={<Save size={16} />} type="submit">
            Save expense
          </Button>
        </div>
      </form>
    </section>
  );
};

