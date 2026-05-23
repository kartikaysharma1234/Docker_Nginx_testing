import { authApi } from '../api/auth.api';
import type { LoginFormValues, SignupFormValues } from '../validations/auth.validation';

export const authService = {
  login(values: LoginFormValues) {
    return authApi.login({
      email: values.email.trim().toLowerCase(),
      password: values.password
    });
  },

  signup(values: SignupFormValues) {
    return authApi.signup({
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      password: values.password
    });
  },

  me: authApi.me
};

