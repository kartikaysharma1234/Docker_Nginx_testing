import compression from 'compression';
import cors, { type CorsOptions } from 'cors';
import express from 'express';
import type { Server } from 'http';
import helmet from 'helmet';

import { configurePassport } from './config/auth/passportConfig';
import { env } from './config';
import { RESPONSE_MESSAGES } from './constants/response.constant';
import { HTTP_STATUS } from './constants/status.constant';
import { sendSuccess } from './helpers/api-response.helper';
import { connectMongo, disconnectMongo, getMongoConnectionState } from './libs/mongo.lib';
import { logger } from './libs/logger';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';
import { requestLogger } from './middleware/request-logger.middleware';
import { apiRouter } from './routes';

const corsOptions: CorsOptions = {
  origin:
    env.CORS_ORIGIN === '*'
      ? '*'
      : env.CORS_ORIGIN.split(',').map((origin) => origin.trim())
};

export const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors(corsOptions));
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

configurePassport();

app.get('/health', (_req, res) => {
  sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.HEALTH_OK, {
    uptime: process.uptime(),
    mongoConnectionState: getMongoConnectionState(),
    timestamp: new Date().toISOString()
  });
});

app.use('/api', apiRouter);
app.use(notFoundHandler);
app.use(errorHandler);

let server: Server | undefined;

const gracefulShutdown = async (signal: string): Promise<void> => {
  logger.info(`Received ${signal}, shutting down`);

  if (server) {
    server.close(async () => {
      await disconnectMongo();
      process.exit(0);
    });
    return;
  }

  await disconnectMongo();
  process.exit(0);
};

export const startServer = async (): Promise<void> => {
  try {
    await connectMongo();

    server = app.listen(env.PORT, () => {
      logger.info(`Expense tracker backend running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start server', error);
    process.exit(1);
  }
};

process.on('SIGTERM', () => {
  void gracefulShutdown('SIGTERM');
});

process.on('SIGINT', () => {
  void gracefulShutdown('SIGINT');
});

if (require.main === module) {
  void startServer();
}

