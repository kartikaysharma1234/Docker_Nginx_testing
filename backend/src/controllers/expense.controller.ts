import type { NextFunction, Request, Response } from 'express';

import { RESPONSE_MESSAGES } from '../constants/response.constant';
import { HTTP_STATUS } from '../constants/status.constant';
import { sendSuccess } from '../helpers/api-response.helper';
import { expenseService } from '../services/expense.service';
import type { AuthUserContext } from '../types/auth.types';
import { ApiError } from '../utils/common';
import type {
  CreateExpenseInput,
  ExpenseIdParamInput,
  ListExpenseQueryInput,
  RecentExpenseQueryInput,
  SummaryQueryInput,
  UpdateExpenseInput
} from '../validations/expense.validation';

const getAuthUser = (req: Request): AuthUserContext => {
  if (!req.authUser) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.UNAUTHORIZED);
  }

  return req.authUser;
};

class ExpenseController {
  public createExpense = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const expense = await expenseService.createExpense(
        req.body as CreateExpenseInput,
        getAuthUser(req)
      );
      sendSuccess(res, HTTP_STATUS.CREATED, RESPONSE_MESSAGES.EXPENSE_CREATED, expense);
    } catch (error) {
      next(error);
    }
  };

  public updateExpense = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params as ExpenseIdParamInput;
      const expense = await expenseService.updateExpense(
        id,
        req.body as UpdateExpenseInput,
        getAuthUser(req)
      );
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.EXPENSE_UPDATED, expense);
    } catch (error) {
      next(error);
    }
  };

  public deleteExpense = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params as ExpenseIdParamInput;
      const expense = await expenseService.deleteExpense(id, getAuthUser(req));
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.EXPENSE_DELETED, expense);
    } catch (error) {
      next(error);
    }
  };

  public getExpenseById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params as ExpenseIdParamInput;
      const expense = await expenseService.getExpenseById(id, getAuthUser(req));
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.EXPENSE_FETCHED, expense);
    } catch (error) {
      next(error);
    }
  };

  public getExpenses = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await expenseService.getExpenses(
        req.query as unknown as ListExpenseQueryInput,
        getAuthUser(req)
      );
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.EXPENSES_FETCHED, result.expenses, {
        filters: result.filters,
        pagination: result.pagination,
        sort: result.sort
      });
    } catch (error) {
      next(error);
    }
  };

  public getMonthlySummary = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const summary = await expenseService.getMonthlySummary(
        req.query as unknown as SummaryQueryInput,
        getAuthUser(req)
      );
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.MONTHLY_SUMMARY_FETCHED, summary);
    } catch (error) {
      next(error);
    }
  };

  public getCategorySummary = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const summary = await expenseService.getCategorySummary(
        req.query as unknown as SummaryQueryInput,
        getAuthUser(req)
      );
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.CATEGORY_SUMMARY_FETCHED, summary);
    } catch (error) {
      next(error);
    }
  };

  public getTotalSummary = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const summary = await expenseService.getTotalSummary(
        req.query as unknown as SummaryQueryInput,
        getAuthUser(req)
      );
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.TOTAL_SUMMARY_FETCHED, summary);
    } catch (error) {
      next(error);
    }
  };

  public getRecentExpenses = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const expenses = await expenseService.getRecentExpenses(
        req.query as unknown as RecentExpenseQueryInput,
        getAuthUser(req)
      );
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.RECENT_EXPENSES_FETCHED, expenses);
    } catch (error) {
      next(error);
    }
  };
}

export const expenseController = new ExpenseController();
