import axios, { AxiosError } from 'axios';

import { appConfig } from '../config/app.config';
import { AUTH_TOKEN_STORAGE_KEY } from '../constants/auth.constant';
import type { ApiResponse } from '../types/expense.types';

export const axiosInstance = axios.create({
  baseURL: appConfig.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
});

export const setAuthToken = (token?: string): void => {
  if (token) {
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete axiosInstance.defaults.headers.common.Authorization;
};

const storedToken = window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);

if (storedToken) {
  setAuthToken(storedToken);
}

export const getApiErrorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    const response = error.response?.data as ApiResponse<unknown> | undefined;
    return response?.message ?? error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong';
};
