import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ZodIssue, ZodTypeAny } from 'zod';

import { RESPONSE_MESSAGES } from '../constants/response.constant';
import { HTTP_STATUS } from '../constants/status.constant';
import { ApiError } from '../utils/common';

type RequestPart = 'body' | 'params' | 'query';

export type ValidationSchema = Partial<Record<RequestPart, ZodTypeAny>>;

const formatIssues = (source: RequestPart, issues: ZodIssue[]): Array<Record<string, string>> =>
  issues.map((issue) => ({
    source,
    field: issue.path.join('.') || source,
    message: issue.message
  }));

const parseRequestPart = (source: RequestPart, value: unknown, schema: ZodTypeAny): unknown => {
  const result = schema.safeParse(value);

  if (!result.success) {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      RESPONSE_MESSAGES.VALIDATION_FAILED,
      formatIssues(source, result.error.issues)
    );
  }

  return result.data;
};

export const validate =
  (schema: ValidationSchema): RequestHandler =>
  (req: Request, _res: Response, next: NextFunction): void => {
    try {
      if (schema.params) {
        req.params = parseRequestPart('params', req.params, schema.params) as Request['params'];
      }

      if (schema.query) {
        req.query = parseRequestPart('query', req.query, schema.query) as Request['query'];
      }

      if (schema.body) {
        req.body = parseRequestPart('body', req.body, schema.body);
      }

      next();
    } catch (error) {
      next(error);
    }
  };

