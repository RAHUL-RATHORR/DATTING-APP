import { Response } from 'express';

export interface SuccessEnvelope<T = unknown> {
  success: true;
  message: string;
  data: T;
}

export interface ErrorEnvelope {
  success: false;
  message: string;
  error: {
    code: string;
    details?: unknown;
  };
}

export function sendSuccess<T>(
  res: Response,
  statusCode: number,
  message: string,
  data: T
): Response<SuccessEnvelope<T>> {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

export function sendError(
  res: Response,
  statusCode: number,
  message: string,
  code: string,
  details?: unknown
): Response<ErrorEnvelope> {
  return res.status(statusCode).json({
    success: false,
    message,
    error: details !== undefined ? { code, details } : { code },
  });
}
