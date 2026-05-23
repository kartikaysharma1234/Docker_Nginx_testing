import { zodResolver } from '@hookform/resolvers/zod';
import { UserPlus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { ROUTES } from '../constants/route.constant';
import { getFieldError } from '../helpers/validation.helper';
import { useAuth } from '../hooks/useAuth';
import { signupSchema, type SignupFormValues } from '../validations/auth.validation';

export const Signup = () => {
  const navigate = useNavigate();
  const { authError, signup } = useAuth();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register
  } = useForm<SignupFormValues>({
    defaultValues: {
      confirmPassword: '',
      email: '',
      name: '',
      password: ''
    },
    resolver: zodResolver(signupSchema)
  });

  const onSubmit = async (values: SignupFormValues) => {
    try {
      await signup(values);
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
            <UserPlus size={20} />
          </span>
          <span>
            <strong>Mini Expense</strong>
            <small>Tracker</small>
          </span>
        </div>
        <div>
          <span className="eyebrow">Start tracking</span>
          <h1>Sign up</h1>
        </div>
        {authError && <div className="auth-alert">{authError}</div>}
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
          <Input
            autoComplete="name"
            error={getFieldError(errors, 'name')}
            label="Name"
            placeholder="Your name"
            {...register('name')}
          />
          <Input
            autoComplete="email"
            error={getFieldError(errors, 'email')}
            label="Email"
            placeholder="you@example.com"
            type="email"
            {...register('email')}
          />
          <Input
            autoComplete="new-password"
            error={getFieldError(errors, 'password')}
            label="Password"
            placeholder="Minimum 8 characters"
            type="password"
            {...register('password')}
          />
          <Input
            autoComplete="new-password"
            error={getFieldError(errors, 'confirmPassword')}
            label="Confirm password"
            placeholder="Repeat password"
            type="password"
            {...register('confirmPassword')}
          />
          <Button isLoading={isSubmitting} leftIcon={<UserPlus size={16} />} type="submit">
            Create account
          </Button>
        </form>
        <p className="auth-switch">
          Already have an account? <Link to={ROUTES.LOGIN}>Login</Link>
        </p>
      </section>
    </main>
  );
};
