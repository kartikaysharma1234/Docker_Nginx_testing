import type { ErrorRequestHandler, RequestHandler } from 'express';

import { RESPONSE_MESSAGES } from '../constants/response.constant';
import { HTTP_STATUS } from '../constants/status.constant';
import { buildErrorResponse } from '../helpers/api-response.helper';
import { logger } from '../libs/logger';
import { isProduction } from '../config';
import { ApiError } from '../utils/common';

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(new ApiError(HTTP_STATUS.NOT_FOUND, `${RESPONSE_MESSAGES.ROUTE_NOT_FOUND}: ${req.originalUrl}`));
};

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  const isKnownError = error instanceof ApiError;
  const statusCode = isKnownError ? error.statusCode : HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = isKnownError ? error.message : RESPONSE_MESSAGES.INTERNAL_SERVER_ERROR;
  const details = isKnownError ? error.details : undefined;

  logger.error('Request failed', {
    statusCode,
    method: req.method,
    path: req.originalUrl,
    message: error.message,
    details,
    stack: error.stack
  });

  res
    .status(statusCode)
    .json(buildErrorResponse(message, details, isProduction ? undefined : error.stack));
};

