import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/AppError';
import { sendError } from '../utils/apiResponse';

interface MongoServerErrorLike extends Error {
  code?: number;
  keyValue?: Record<string, unknown>;
}

interface MongooseValidationErrorLike extends Error {
  errors?: Record<string, { path?: string; message?: string }>;
}

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    sendError(res, err.statusCode, err.message, err.code, err.details);
    return;
  }

  if (err instanceof ZodError) {
    const details = err.issues.map((issue) => ({
      field: issue.path.join('.') || 'body',
      message: issue.message,
    }));
    sendError(res, 400, 'Validation failed', 'VALIDATION_ERROR', details);
    return;
  }

  if (
    err instanceof SyntaxError &&
    'status' in err &&
    (err as { status?: number }).status === 400
  ) {
    sendError(res, 400, 'Malformed JSON request body', 'INVALID_JSON');
    return;
  }

  const mongoErr = err as MongoServerErrorLike | undefined;
  if (mongoErr && mongoErr.code === 11000) {
    const duplicateFields = mongoErr.keyValue
      ? Object.keys(mongoErr.keyValue)
      : [];
    const fieldLabel = duplicateFields[0] ?? 'field';
    sendError(
      res,
      409,
      `A record with this ${fieldLabel} already exists`,
      'DUPLICATE_KEY',
      duplicateFields.length > 0 ? { fields: duplicateFields } : undefined
    );
    return;
  }

  if (err instanceof Error && err.name === 'ValidationError') {
    const mongooseErr = err as MongooseValidationErrorLike;
    const details = Object.values(mongooseErr.errors ?? {}).map((item) => ({
      field: item.path ?? 'field',
      message: item.message ?? 'Invalid value',
    }));
    sendError(
      res,
      400,
      'Database validation failed',
      'VALIDATION_ERROR',
      details
    );
    return;
  }

  if (err instanceof Error && err.name === 'CastError') {
    sendError(res, 400, 'Invalid resource identifier', 'INVALID_ID');
    return;
  }

  const message =
    err instanceof Error ? err.message : 'An unexpected error occurred';
  if (process.env.NODE_ENV !== 'test') {
    console.error('[error] Unhandled error:', err);
  }

  sendError(
    res,
    500,
    process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : message,
    'INTERNAL_ERROR'
  );
}
