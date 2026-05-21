import type { Response } from 'express';

export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data?: T;
  meta?: unknown;
  timestamp: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: unknown;
  stack?: string;
  timestamp: string;
}

export const buildSuccessResponse = <T>(
  message: string,
  data?: T,
  meta?: unknown
): ApiSuccessResponse<T> => {
  const response: ApiSuccessResponse<T> = {
    success: true,
    message,
    timestamp: new Date().toISOString()
  };

  if (data !== undefined) {
    response.data = data;
  }

  if (meta !== undefined) {
    response.meta = meta;
  }

  return response;
};

export const buildErrorResponse = (
  message: string,
  errors?: unknown,
  stack?: string
): ApiErrorResponse => {
  const response: ApiErrorResponse = {
    success: false,
    message,
    timestamp: new Date().toISOString()
  };

  if (errors !== undefined) {
    response.errors = errors;
  }

  if (stack) {
    response.stack = stack;
  }

  return response;
};

export const sendSuccess = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T,
  meta?: unknown
): void => {
  res.status(statusCode).json(buildSuccessResponse(message, data, meta));
};

