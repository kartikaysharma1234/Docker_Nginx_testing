import type { NextFunction, Request, Response } from 'express';

import { RESPONSE_MESSAGES } from '../constants/response.constant';
import { HTTP_STATUS } from '../constants/status.constant';
import { sendSuccess } from '../helpers/api-response.helper';
import { authService } from '../services/auth.service';
import { ApiError } from '../utils/common';
import type { LoginInput, SignupInput } from '../validations/auth.validation';

class AuthController {
  public signup = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await authService.signup(req.body as SignupInput);
      sendSuccess(res, HTTP_STATUS.CREATED, RESPONSE_MESSAGES.SIGNUP_SUCCESS, result);
    } catch (error) {
      next(error);
    }
  };

  public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await authService.login(req.body as LoginInput);
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.LOGIN_SUCCESS, result);
    } catch (error) {
      next(error);
    }
  };

  public me = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.authUser) {
        throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.UNAUTHORIZED);
      }

      const profile = await authService.getProfile(req.authUser.userId);
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.PROFILE_FETCHED, profile);
    } catch (error) {
      next(error);
    }
  };
}

export const authController = new AuthController();

