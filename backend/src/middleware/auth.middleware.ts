import type { RequestHandler } from 'express';

import type { UserRole } from '../constants/auth.constant';
import { RESPONSE_MESSAGES } from '../constants/response.constant';
import { HTTP_STATUS } from '../constants/status.constant';
import { authService } from '../services/auth.service';
import { ApiError } from '../utils/common';

export const authMiddleware: RequestHandler = (req, _res, next) => {
  try {
    const authorization = req.header('authorization');
    const token = authorization?.startsWith('Bearer ') ? authorization.slice(7) : undefined;

    if (!token) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.UNAUTHORIZED);
    }

    req.authUser = authService.verifyToken(token);
    next();
  } catch (error) {
    next(error);
  }
};

export const authorizeRoles =
  (...roles: UserRole[]): RequestHandler =>
  (req, _res, next) => {
    try {
      if (!req.authUser) {
        throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.UNAUTHORIZED);
      }

      if (!roles.includes(req.authUser.role)) {
        throw new ApiError(HTTP_STATUS.FORBIDDEN, RESPONSE_MESSAGES.FORBIDDEN);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
