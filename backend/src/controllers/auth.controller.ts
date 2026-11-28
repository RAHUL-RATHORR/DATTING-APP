import { Request, Response } from 'express';
import * as authService from '../services/auth.service';
import { AppError } from '../utils/AppError';
import { sendSuccess } from '../utils/apiResponse';
import { LoginInput, RegisterInput } from '../validators/auth.validator';

export async function register(req: Request, res: Response): Promise<void> {
  const input = req.body as RegisterInput;
  const result = await authService.registerUser(input);
  sendSuccess(res, 201, 'Account registered successfully', result);
}

export async function login(req: Request, res: Response): Promise<void> {
  const input = req.body as LoginInput;
  const result = await authService.loginUser(input);
  sendSuccess(res, 200, 'Logged in successfully', result);
}

export async function me(req: Request, res: Response): Promise<void> {
  const userId = req.auth?.userId;
  if (!userId) {
    throw new AppError('Authentication required', 401, 'UNAUTHORIZED');
  }

  const user = await authService.getCurrentUser(userId);
  sendSuccess(res, 200, 'Authenticated user fetched successfully', { user });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  sendSuccess(res, 200, 'Logged out successfully', { loggedOut: true });
}
