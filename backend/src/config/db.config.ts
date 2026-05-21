import type { ConnectOptions } from 'mongoose';

import { isDevelopment } from './env.config';

export const mongoOptions: ConnectOptions = {
  autoIndex: isDevelopment,
  serverSelectionTimeoutMS: 10000
};

