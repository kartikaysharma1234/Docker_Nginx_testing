import { Navigate, Route, Routes } from 'react-router-dom';

import { Loader } from '../components/common/Loader';
import { ROUTES } from '../constants/route.constant';
import { useAuth } from '../hooks/useAuth';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { MainLayout } from '../layouts/MainLayout';
import { AddExpense } from '../pages/AddExpense';
import { Dashboard } from '../pages/Dashboard';
import { EditExpense } from '../pages/EditExpense';
import { ExpenseDetails } from '../pages/ExpenseDetails';
import { Expenses } from '../pages/Expenses';
import { Login } from '../pages/Login';
import { Signup } from '../pages/Signup';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="page-loader">
        <Loader />
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate replace to={ROUTES.LOGIN} />;
};

const PublicRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="page-loader">
        <Loader />
      </div>
    );
  }

  return isAuthenticated ? <Navigate replace to={ROUTES.DASHBOARD} /> : children;
};

export const AppRoutes = () => (
  <Routes>
    <Route
      element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      }
      path="login"
    />
    <Route
      element={
        <PublicRoute>
          <Signup />
        </PublicRoute>
      }
      path="signup"
    />
    <Route
      element={
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      }
    >
      <Route element={<DashboardLayout />}>
        <Route element={<Dashboard />} index />
      </Route>
      <Route element={<Expenses />} path="expenses" />
      <Route element={<AddExpense />} path="expenses/new" />
      <Route element={<ExpenseDetails />} path="expenses/:id" />
      <Route element={<EditExpense />} path="expenses/:id/edit" />
      <Route element={<Navigate replace to={ROUTES.DASHBOARD} />} path="*" />
    </Route>
  </Routes>
);
