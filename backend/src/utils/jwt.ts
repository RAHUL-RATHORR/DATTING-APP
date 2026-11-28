import jwt, {
  JsonWebTokenError,
  SignOptions,
  TokenExpiredError,
} from 'jsonwebtoken';
import { getJwtEnv } from '../config/env';
import { AppError } from './AppError';

export interface AccessTokenPayload {
  sub: string;
  email: string;
}

function parseExpiresIn(value: string): SignOptions['expiresIn'] {
  if (/^\d+$/.test(value)) {
    return Number(value);
  }
  return value as SignOptions['expiresIn'];
}

export function signAccessToken(payload: AccessTokenPayload): string {
  const { JWT_SECRET, JWT_EXPIRES_IN } = getJwtEnv();

  return jwt.sign(
    {
      sub: payload.sub,
      email: payload.email,
    },
    JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: parseExpiresIn(JWT_EXPIRES_IN),
    }
  );
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const { JWT_SECRET } = getJwtEnv();

  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      algorithms: ['HS256'],
    });

    if (
      typeof decoded !== 'object' ||
      decoded === null ||
      typeof decoded.sub !== 'string' ||
      typeof decoded.email !== 'string'
    ) {
      throw new AppError(
        'Invalid authentication token payload',
        401,
        'INVALID_TOKEN'
      );
    }

    return {
      sub: decoded.sub,
      email: decoded.email,
    };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    if (error instanceof TokenExpiredError) {
      throw new AppError(
        'Authentication token has expired',
        401,
        'TOKEN_EXPIRED'
      );
    }
    if (error instanceof JsonWebTokenError) {
      throw new AppError('Invalid authentication token', 401, 'INVALID_TOKEN');
    }
    throw new AppError('Authentication failed', 401, 'UNAUTHORIZED');
  }
}
