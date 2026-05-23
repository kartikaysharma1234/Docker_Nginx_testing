import type { UserRole } from '../constants/auth.constant';

export interface AuthUser {
  createdAt?: string;
  email: string;
  id: string;
  name: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  email: string;
  name: string;
  password: string;
}

