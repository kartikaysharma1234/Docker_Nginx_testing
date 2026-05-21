import mongoose from 'mongoose';

import { env, mongoOptions } from '../config';
import { logger } from './logger';

export const connectMongo = async (): Promise<typeof mongoose> => {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  mongoose.set('strictQuery', true);

  const connection = await mongoose.connect(env.MONGO_URI, mongoOptions);
  logger.info('MongoDB connection established', {
    host: connection.connection.host,
    database: connection.connection.name
  });

  return connection;
};

export const disconnectMongo = async (): Promise<void> => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    logger.info('MongoDB connection closed');
  }
};

export const getMongoConnectionState = (): number => mongoose.connection.readyState;

