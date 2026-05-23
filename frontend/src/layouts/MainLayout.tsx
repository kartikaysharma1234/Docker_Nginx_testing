import { BarChart3, LayoutDashboard, LogOut, Plus, ReceiptText } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

import { Button } from '../components/common/Button';
import { ROUTES } from '../constants/route.constant';
import { useAuth } from '../hooks/useAuth';
import { useExpense } from '../hooks/useExpense';

const navigation = [
  { icon: <LayoutDashboard size={18} />, label: 'Dashboard', to: ROUTES.DASHBOARD },
  { icon: <ReceiptText size={18} />, label: 'Expenses', to: ROUTES.EXPENSES }
];

export const MainLayout = () => {
  const { removeToast, toasts } = useExpense();
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand__mark">
            <BarChart3 size={20} />
          </span>
          <span>
            <strong>Mini Expense</strong>
            <small>Tracker</small>
          </span>
        </div>
        <nav className="nav">
          {navigation.map((item) => (
            <NavLink className={({ isActive }) => (isActive ? 'nav__link is-active' : 'nav__link')} key={item.to} to={item.to}>
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div>
            <span className="eyebrow">Workspace</span>
            <h1>Expense operations</h1>
          </div>
          <div className="topbar__actions">
            <div className="user-chip">
              <span>{user?.name}</span>
              <small>{user?.role}</small>
            </div>
            <Button leftIcon={<Plus size={16} />} variant="primary" onClick={() => navigate(ROUTES.ADD_EXPENSE)}>
              Add expense
            </Button>
            <Button leftIcon={<LogOut size={16} />} onClick={handleLogout} variant="secondary">
              Logout
            </Button>
          </div>
        </header>
        <main className="main-content">
          <Outlet />
        </main>
      </div>

      <div className="toast-stack" role="status">
        {toasts.map((toast) => (
          <button className={`toast toast--${toast.type}`} key={toast.id} onClick={() => removeToast(toast.id)} type="button">
            {toast.message}
          </button>
        ))}
      </div>
    </div>
  );
};
