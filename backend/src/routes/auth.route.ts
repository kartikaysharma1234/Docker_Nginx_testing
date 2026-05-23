import { Router } from 'express';

import { authController } from '../controllers/auth.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { loginBodySchema, signupBodySchema } from '../validations/auth.validation';

const authRouter = Router();

authRouter.post('/signup', validate({ body: signupBodySchema }), authController.signup);
authRouter.post('/login', validate({ body: loginBodySchema }), authController.login);
authRouter.get('/me', authMiddleware, authController.me);

export { authRouter };

