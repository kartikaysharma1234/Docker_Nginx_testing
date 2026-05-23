import { CalendarDays, ChartPie, ReceiptText, TrendingUp } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { ExpenseCard } from '../components/cards/ExpenseCard';
import { SummaryCard } from '../components/cards/SummaryCard';
import { CategoryChart } from '../components/charts/CategoryChart';
import { MonthlyChart } from '../components/charts/MonthlyChart';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { Loader } from '../components/common/Loader';
import { routeBuilder, ROUTES } from '../constants/route.constant';
import { getAverageLabel, getCurrentMonthTotal, getTopCategory } from '../helpers/summary.helper';
import { useExpense } from '../hooks/useExpense';
import { formatCurrency } from '../utils/format-currency';

export const Dashboard = () => {
  const { dashboard, dashboardError, dashboardLoading, loadDashboard } = useExpense();
  const navigate = useNavigate();

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  if (dashboardLoading && !dashboard.totalSummary.expenseCount) {
    return (
      <div className="page-loader">
        <Loader />
      </div>
    );
  }

  if (dashboardError) {
    return <ErrorState message={dashboardError} onRetry={loadDashboard} />;
  }

  const currentMonthTotal = getCurrentMonthTotal(dashboard.monthlySummary);
  const topCategory = getTopCategory(dashboard.categorySummary);

  return (
    <section className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h2>Expense overview</h2>
        </div>
        <Button leftIcon={<ReceiptText size={16} />} onClick={() => navigate(ROUTES.EXPENSES)} variant="secondary">
          View expenses
        </Button>
      </div>

      <div className="summary-grid">
        <SummaryCard
          caption={getAverageLabel(dashboard.totalSummary)}
          icon={<TrendingUp size={20} />}
          title="Total expenses"
          tone="blue"
          value={formatCurrency(dashboard.totalSummary.totalAmount)}
        />
        <SummaryCard
          caption="Current calendar month"
          icon={<CalendarDays size={20} />}
          title="Monthly expense"
          tone="green"
          value={formatCurrency(currentMonthTotal)}
        />
        <SummaryCard
          caption={topCategory ? `${topCategory.expenseCount} entries` : 'No category yet'}
          icon={<ChartPie size={20} />}
          title="Top category"
          tone="amber"
          value={topCategory ? topCategory.category : 'N/A'}
        />
        <SummaryCard
          caption="Per recorded expense"
          icon={<ReceiptText size={20} />}
          title="Average spend"
          tone="red"
          value={formatCurrency(dashboard.totalSummary.averageExpense)}
        />
      </div>

      <div className="content-grid content-grid--wide">
        <section className="panel">
          <header className="panel__header">
            <h3>Monthly summary</h3>
          </header>
          <MonthlyChart data={dashboard.monthlySummary} />
        </section>
        <section className="panel">
          <header className="panel__header">
            <h3>Category-wise total</h3>
          </header>
          <CategoryChart data={dashboard.categorySummary} />
        </section>
      </div>

      <div className="content-grid">
        <section className="panel">
          <header className="panel__header">
            <h3>Recent expenses</h3>
          </header>
          <div className="recent-list">
            {dashboard.recentExpenses.length ? (
              dashboard.recentExpenses.map((expense) => (
                <ExpenseCard
                  expense={expense}
                  key={expense.id}
                  onClick={() => navigate(routeBuilder.expenseDetails(expense.id))}
                />
              ))
            ) : (
              <EmptyState
                action={
                  <Button onClick={() => navigate(ROUTES.ADD_EXPENSE)} variant="secondary">
                    Add expense
                  </Button>
                }
                title="No recent expenses"
              />
            )}
          </div>
        </section>

        <section className="panel">
          <header className="panel__header">
            <h3>Quick stats</h3>
          </header>
          <dl className="stats-list">
            <div>
              <dt>Expense count</dt>
              <dd>{dashboard.totalSummary.expenseCount}</dd>
            </div>
            <div>
              <dt>Tracked categories</dt>
              <dd>{dashboard.categorySummary.length}</dd>
            </div>
            <div>
              <dt>Recent entries</dt>
              <dd>{dashboard.recentExpenses.length}</dd>
            </div>
            <div>
              <dt>Top category total</dt>
              <dd>{formatCurrency(topCategory?.totalAmount ?? 0)}</dd>
            </div>
          </dl>
        </section>
      </div>
    </section>
  );
};

