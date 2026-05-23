import dotenv from 'dotenv';

import { getBooleanEnv, getEnv, getNumberEnv } from '../utils/env';

dotenv.config();

export const env = {
  NODE_ENV: getEnv('NODE_ENV', 'development'),
  PORT: getNumberEnv('PORT', 8000),
  API_VERSION: getEnv('API_VERSION', 'v1'),
  MONGO_URI: getEnv('MONGO_URI', 'mongodb://localhost:27017/mini-expense-tracker'),
  LOG_LEVEL: getEnv('LOG_LEVEL', 'info'),
  CORS_ORIGIN: getEnv('CORS_ORIGIN', '*'),
  AUTH_ENABLED: getBooleanEnv('AUTH_ENABLED', false),
  API_KEY: getEnv('API_KEY', ''),
  REQUEST_LOG_BODY: getBooleanEnv('REQUEST_LOG_BODY', false),
  JWT_SECRET: getEnv('JWT_SECRET', 'change-this-secret-before-production'),
  JWT_EXPIRES_IN: getEnv('JWT_EXPIRES_IN', '1d')
} as const;

export const isProduction = env.NODE_ENV === 'production';
export const isDevelopment = env.NODE_ENV === 'development';
