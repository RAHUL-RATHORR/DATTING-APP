import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { authenticateMiddleware } from '../middleware/auth.middleware';
import { validateBody } from '../middleware/validate.middleware';
import { loginSchema, registerSchema } from '../validators/auth.validator';

const authRouter = Router();

authRouter.post(
  '/register',
  validateBody(registerSchema),
  authController.register
);
authRouter.post('/login', validateBody(loginSchema), authController.login);
authRouter.get('/me', authenticateMiddleware, authController.me);
authRouter.post('/logout', authController.logout);

export default authRouter;
