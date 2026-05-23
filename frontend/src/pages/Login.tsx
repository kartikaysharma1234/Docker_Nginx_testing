import { zodResolver } from '@hookform/resolvers/zod';
import { LogIn } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { ROUTES } from '../constants/route.constant';
import { getFieldError } from '../helpers/validation.helper';
import { useAuth } from '../hooks/useAuth';
import { loginSchema, type LoginFormValues } from '../validations/auth.validation';

export const Login = () => {
  const navigate = useNavigate();
  const { authError, login } = useAuth();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: ''
    },
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await login(values);
      navigate(ROUTES.DASHBOARD);
    } catch {
      return undefined;
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div className="brand auth-card__brand">
          <span className="brand__mark">
            <LogIn size={20} />
          </span>
          <span>
            <strong>Mini Expense</strong>
            <small>Tracker</small>
          </span>
        </div>
        <div>
          <span className="eyebrow">Welcome back</span>
          <h1>Login</h1>
        </div>
        {authError && <div className="auth-alert">{authError}</div>}
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
          <Input
            autoComplete="email"
            error={getFieldError(errors, 'email')}
            label="Email"
            placeholder="you@example.com"
            type="email"
            {...register('email')}
          />
          <Input
            autoComplete="current-password"
            error={getFieldError(errors, 'password')}
            label="Password"
            placeholder="Enter password"
            type="password"
            {...register('password')}
          />
          <Button isLoading={isSubmitting} leftIcon={<LogIn size={16} />} type="submit">
            Login
          </Button>
        </form>
        <p className="auth-switch">
          New here? <Link to={ROUTES.SIGNUP}>Create an account</Link>
        </p>
      </section>
    </main>
  );
};
