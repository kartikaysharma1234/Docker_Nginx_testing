import { randomUUID } from 'crypto';

import type { RequestHandler } from 'express';

import { env } from '../config';
import { logger } from '../libs/logger';

export const requestLogger: RequestHandler = (req, res, next) => {
  const requestId = randomUUID();
  const startedAt = process.hrtime.bigint();

  res.setHeader('x-request-id', requestId);

  res.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
    const logPayload: Record<string, unknown> = {
      requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Number(durationMs.toFixed(2)),
      ip: req.ip,
      userAgent: req.get('user-agent')
    };

    if (env.REQUEST_LOG_BODY) {
      logPayload.body = req.body;
    }

    logger.info('HTTP request completed', logPayload);
  });

  next();
};

