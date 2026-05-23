import { Plus, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ExpenseTable } from '../components/tables/ExpenseTable';
import { Button } from '../components/common/Button';
import { ErrorState } from '../components/common/ErrorState';
import { Input } from '../components/common/Input';
import { Modal } from '../components/common/Modal';
import { Select } from '../components/common/Select';
import { appConfig } from '../config/app.config';
import { CATEGORY_OPTIONS } from '../constants/category.constant';
import { PAYMENT_METHOD_OPTIONS } from '../constants/payment.constant';
import { routeBuilder, ROUTES } from '../constants/route.constant';
import { hasActiveFilters, resetFilters, sanitizeFilters } from '../helpers/filter.helper';
import { useDebounce } from '../hooks/useDebounce';
import { useExpense } from '../hooks/useExpense';
import type { Expense, ExpenseFilters, ExpenseSortField } from '../types/expense.types';

export const Expenses = () => {
  const {
    deleteExpense,
    expenses,
    fetchExpenses,
    filters,
    listError,
    listLoading,
    pagination
  } = useExpense();
  const navigate = useNavigate();
  const [search, setSearch] = useState(filters.search ?? '');
  const [query, setQuery] = useState<ExpenseFilters>(resetFilters(appConfig.defaultPageSize));
  const [deleteTarget, setDeleteTarget] = useState<Expense | null>(null);
  const [deleting, setDeleting] = useState(false);
  const debouncedSearch = useDebounce(search);

  const activeQuery = useMemo(
    () => sanitizeFilters({ ...query, search: debouncedSearch }),
    [debouncedSearch, query]
  );

  useEffect(() => {
    void fetchExpenses(activeQuery);
  }, [activeQuery, fetchExpenses]);

  const updateQuery = (patch: ExpenseFilters) => {
    setQuery((current) => ({
      ...current,
      ...patch,
      page: patch.page ?? 1
    }));
  };

  const handleSort = (field: ExpenseSortField) => {
    setQuery((current) => ({
      ...current,
      page: 1,
      sortBy: field,
      sortOrder: current.sortBy === field && current.sortOrder === 'asc' ? 'desc' : 'asc'
    }));
  };

  const clearFilters = () => {
    setSearch('');
    setQuery(resetFilters(appConfig.defaultPageSize));
  };

  const confirmDelete = async () => {
    if (!deleteTarget) {
      return;
    }

    setDeleting(true);
    await deleteExpense(deleteTarget.id);
    setDeleting(false);
    setDeleteTarget(null);
    await fetchExpenses(activeQuery);
  };

  return (
    <section className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Expense management</span>
          <h2>Expenses</h2>
        </div>
        <Button leftIcon={<Plus size={16} />} onClick={() => navigate(ROUTES.ADD_EXPENSE)}>
          Add expense
        </Button>
      </div>

      <section className="filter-panel">
        <div className="filter-panel__header">
          <SlidersHorizontal size={18} />
          <h3>Search and filters</h3>
        </div>
        <div className="filter-grid">
          <Input
            label="Search title"
            leftIcon={<Search size={16} />}
            onChange={(event) => {
              setSearch(event.target.value);
              updateQuery({ page: 1 });
            }}
            placeholder="Lunch, fuel, groceries"
            value={search}
          />
          <Select
            label="Category"
            onChange={(event) => updateQuery({ category: event.target.value })}
            options={CATEGORY_OPTIONS}
            placeholder="All categories"
            value={query.category ?? ''}
          />
          <Select
            label="Payment method"
            onChange={(event) => updateQuery({ paymentMethod: event.target.value as ExpenseFilters['paymentMethod'] })}
            options={PAYMENT_METHOD_OPTIONS}
            placeholder="All methods"
            value={query.paymentMethod ?? ''}
          />
          <Input
            label="From"
            onChange={(event) => updateQuery({ from: event.target.value })}
            type="date"
            value={query.from ?? ''}
          />
          <Input
            label="To"
            onChange={(event) => updateQuery({ to: event.target.value })}
            type="date"
            value={query.to ?? ''}
          />
          <Select
            label="Sort by"
            onChange={(event) => updateQuery({ sortBy: event.target.value as ExpenseSortField })}
            options={[
              { label: 'Expense date', value: 'expenseDate' },
              { label: 'Amount', value: 'amount' },
              { label: 'Title', value: 'title' },
              { label: 'Category', value: 'category' }
            ]}
            value={query.sortBy ?? 'expenseDate'}
          />
        </div>
        <div className="filter-panel__actions">
          <Button disabled={!hasActiveFilters(activeQuery)} leftIcon={<RotateCcw size={16} />} onClick={clearFilters} variant="secondary">
            Reset
          </Button>
        </div>
      </section>

      {listError ? (
        <ErrorState message={listError} onRetry={() => void fetchExpenses(activeQuery)} />
      ) : (
        <ExpenseTable
          expenses={expenses}
          loading={listLoading}
          onDelete={setDeleteTarget}
          onEdit={(expense) => navigate(routeBuilder.editExpense(expense.id))}
          onPageChange={(page) => updateQuery({ page })}
          onSort={handleSort}
          onView={(expense) => navigate(routeBuilder.expenseDetails(expense.id))}
          pagination={pagination}
          sortBy={query.sortBy ?? 'expenseDate'}
          sortOrder={query.sortOrder ?? 'desc'}
        />
      )}

      <Modal
        footer={
          <>
            <Button onClick={() => setDeleteTarget(null)} variant="secondary">
              Cancel
            </Button>
            <Button isLoading={deleting} onClick={() => void confirmDelete()} variant="danger">
              Delete
            </Button>
          </>
        }
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete expense"
      >
        <p>
          Delete <strong>{deleteTarget?.title}</strong>? This action cannot be undone.
        </p>
      </Modal>
    </section>
  );
};

