import { Router } from 'express';

import { expenseController } from '../controllers/expense.controller';
import { authMiddleware, authorizeRoles } from '../middleware/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createExpenseBodySchema,
  expenseIdParamSchema,
  listExpenseQuerySchema,
  recentExpenseQuerySchema,
  summaryQuerySchema,
  updateExpenseBodySchema
} from '../validations/expense.validation';

const expenseRouter = Router();

expenseRouter.use(authMiddleware);
expenseRouter.use(authorizeRoles('user', 'admin'));

expenseRouter.get(
  '/summary/monthly',
  validate({ query: summaryQuerySchema }),
  expenseController.getMonthlySummary
);
expenseRouter.get(
  '/summary/category',
  validate({ query: summaryQuerySchema }),
  expenseController.getCategorySummary
);
expenseRouter.get(
  '/summary/total',
  validate({ query: summaryQuerySchema }),
  expenseController.getTotalSummary
);
expenseRouter.get(
  '/recent',
  validate({ query: recentExpenseQuerySchema }),
  expenseController.getRecentExpenses
);

expenseRouter.post('/', validate({ body: createExpenseBodySchema }), expenseController.createExpense);
expenseRouter.get('/', validate({ query: listExpenseQuerySchema }), expenseController.getExpenses);
expenseRouter.get(
  '/:id',
  validate({ params: expenseIdParamSchema }),
  expenseController.getExpenseById
);
expenseRouter.put(
  '/:id',
  validate({ params: expenseIdParamSchema, body: updateExpenseBodySchema }),
  expenseController.updateExpense
);
expenseRouter.delete(
  '/:id',
  validate({ params: expenseIdParamSchema }),
  expenseController.deleteExpense
);

export { expenseRouter };
