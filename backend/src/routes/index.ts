import { Router } from 'express';

import { expenseRouter } from './expense.route';

const apiRouter = Router();

apiRouter.use('/expenses', expenseRouter);

export { apiRouter };

