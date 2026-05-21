import fs from 'fs';
import path from 'path';
import winston from 'winston';

import { env, isProduction } from '../config';
import { LOG_PATH } from '../utils/folder-path';

if (!fs.existsSync(LOG_PATH)) {
  fs.mkdirSync(LOG_PATH, { recursive: true });
}

const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.json()
);

export const logger = winston.createLogger({
  defaultMeta: {
    service: 'mini-expense-tracker-backend'
  },
  format: logFormat,
  level: env.LOG_LEVEL,
  transports: [
    new winston.transports.File({
      filename: path.join(LOG_PATH, 'error.log'),
      level: 'error'
    }),
    new winston.transports.File({
      filename: path.join(LOG_PATH, 'combined.log')
    })
  ]
});

if (!isProduction) {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(winston.format.colorize(), winston.format.simple())
    })
  );
}

export const httpLoggerStream = {
  write: (message: string): void => {
    logger.http(message.trim());
  }
};

