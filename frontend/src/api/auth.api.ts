import { axiosInstance } from './axios-instance';
import type { ApiResponse } from '../types/expense.types';
import type { AuthResponse, AuthUser, LoginPayload, SignupPayload } from '../types/auth.types';

const unwrapData = <T>(response: ApiResponse<T>): T => {
  if (response.data === undefined) {
    throw new Error(response.message);
  }

  return response.data;
};

export const authApi = {
  async signup(payload: SignupPayload): Promise<AuthResponse> {
    const response = await axiosInstance.post<ApiResponse<AuthResponse>>('/api/auth/signup', payload);
    return unwrapData(response.data);
  },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    const response = await axiosInstance.post<ApiResponse<AuthResponse>>('/api/auth/login', payload);
    return unwrapData(response.data);
  },

  async me(): Promise<AuthUser> {
    const response = await axiosInstance.get<ApiResponse<AuthUser>>('/api/auth/me');
    return unwrapData(response.data);
  }
};

