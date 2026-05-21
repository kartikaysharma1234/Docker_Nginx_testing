import type { RequestHandler } from 'express';

import { env } from '../config';
import { RESPONSE_MESSAGES } from '../constants/response.constant';
import { HTTP_STATUS } from '../constants/status.constant';
import { ApiError } from '../utils/common';

export const authMiddleware: RequestHandler = (req, _res, next) => {
  try {
    if (!env.AUTH_ENABLED) {
      next();
      return;
    }

    const apiKey = req.header('x-api-key');

    if (!env.API_KEY || apiKey !== env.API_KEY) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.UNAUTHORIZED);
    }

    next();
  } catch (error) {
    next(error);
  }
};

