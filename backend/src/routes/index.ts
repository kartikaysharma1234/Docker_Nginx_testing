import { Router } from 'express';

import { authRouter } from './auth.route';
import { expenseRouter } from './expense.route';

const apiRouter = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/expenses', expenseRouter);

export { apiRouter };
