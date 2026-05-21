import type { NextFunction, Request, Response } from 'express';

import { RESPONSE_MESSAGES } from '../constants/response.constant';
import { HTTP_STATUS } from '../constants/status.constant';
import { sendSuccess } from '../helpers/api-response.helper';
import { expenseService } from '../services/expense.service';
import type {
  CreateExpenseInput,
  ExpenseIdParamInput,
  ListExpenseQueryInput,
  RecentExpenseQueryInput,
  SummaryQueryInput,
  UpdateExpenseInput
} from '../validations/expense.validation';

class ExpenseController {
  public createExpense = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const expense = await expenseService.createExpense(req.body as CreateExpenseInput);
      sendSuccess(res, HTTP_STATUS.CREATED, RESPONSE_MESSAGES.EXPENSE_CREATED, expense);
    } catch (error) {
      next(error);
    }
  };

  public updateExpense = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params as ExpenseIdParamInput;
      const expense = await expenseService.updateExpense(id, req.body as UpdateExpenseInput);
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.EXPENSE_UPDATED, expense);
    } catch (error) {
      next(error);
    }
  };

  public deleteExpense = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params as ExpenseIdParamInput;
      const expense = await expenseService.deleteExpense(id);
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
      const expense = await expenseService.getExpenseById(id);
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.EXPENSE_FETCHED, expense);
    } catch (error) {
      next(error);
    }
  };

  public getExpenses = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await expenseService.getExpenses(req.query as unknown as ListExpenseQueryInput);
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
        req.query as unknown as SummaryQueryInput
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
        req.query as unknown as SummaryQueryInput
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
      const summary = await expenseService.getTotalSummary(req.query as unknown as SummaryQueryInput);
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
        req.query as unknown as RecentExpenseQueryInput
      );
      sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.RECENT_EXPENSES_FETCHED, expenses);
    } catch (error) {
      next(error);
    }
  };
}

export const expenseController = new ExpenseController();

