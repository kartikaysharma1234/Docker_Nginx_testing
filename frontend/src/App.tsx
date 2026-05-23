import { BrowserRouter } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import { ExpenseProvider } from './context/ExpenseContext';
import { AppRoutes } from './routes/AppRoutes';

export const App = () => (
  <AuthProvider>
    <ExpenseProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ExpenseProvider>
  </AuthProvider>
);
