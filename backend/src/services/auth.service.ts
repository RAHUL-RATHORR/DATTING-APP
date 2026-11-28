import crypto from 'crypto';
import { Types } from 'mongoose';
import { PublicUser, UserModel, toPublicUser } from '../models/User';
import { AppError } from '../utils/AppError';
import { signAccessToken } from '../utils/jwt';
import { comparePassword, hashPassword } from '../utils/password';
import { LoginInput, RegisterInput } from '../validators/auth.validator';

export interface AuthResult {
  user: PublicUser;
  token: string;
}

async function generateUniqueUsername(name: string): Promise<string> {
  const baseSlug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 24);

  const prefix = baseSlug.length >= 2 ? baseSlug : 'companion_user';

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const suffix = crypto.randomBytes(2).toString('hex');
    const candidate = `${prefix}_${suffix}`;
    const existing = await UserModel.exists({ username: candidate });
    if (!existing) {
      return candidate;
    }
  }

  return `${prefix}_${Date.now().toString(36)}`;
}

export async function registerUser(input: RegisterInput): Promise<AuthResult> {
  const normalizedEmail = input.email.trim().toLowerCase();

  const existingByEmail = await UserModel.exists({ email: normalizedEmail });
  if (existingByEmail) {
    throw new AppError(
      'An account with this email already exists',
      409,
      'EMAIL_ALREADY_EXISTS'
    );
  }

  let resolvedUsername: string;
  if (input.username) {
    resolvedUsername = input.username.trim().toLowerCase();
    const existingByUsername = await UserModel.exists({
      username: resolvedUsername,
    });
    if (existingByUsername) {
      throw new AppError(
        'This username is already taken',
        409,
        'USERNAME_ALREADY_EXISTS'
      );
    }
  } else {
    resolvedUsername = await generateUniqueUsername(input.name);
  }

  const passwordHash = await hashPassword(input.password);

  try {
    const user = await UserModel.create({
      name: input.name.trim(),
      username: resolvedUsername,
      email: normalizedEmail,
      passwordHash,
      bio: input.bio ?? '',
      relationshipGoal: input.relationshipGoal ?? 'Meaningful Connection',
      interests: input.interests ?? [],
    });

    const token = signAccessToken({
      sub: user._id.toString(),
      email: user.email,
    });

    return {
      user: toPublicUser(user),
      token,
    };
  } catch (error) {
    const mongoErr = error as {
      code?: number;
      keyPattern?: Record<string, unknown>;
    };
    if (mongoErr?.code === 11000) {
      if (mongoErr.keyPattern?.email) {
        throw new AppError(
          'An account with this email already exists',
          409,
          'EMAIL_ALREADY_EXISTS'
        );
      }
      if (mongoErr.keyPattern?.username) {
        throw new AppError(
          'This username is already taken',
          409,
          'USERNAME_ALREADY_EXISTS'
        );
      }
    }
    throw error;
  }
}

export async function loginUser(input: LoginInput): Promise<AuthResult> {
  const normalizedEmail = input.email.trim().toLowerCase();

  const user = await UserModel.findOne({ email: normalizedEmail }).select(
    '+passwordHash'
  );
  if (!user) {
    throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  const isPasswordValid = await comparePassword(
    input.password,
    user.passwordHash
  );
  if (!isPasswordValid) {
    throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  const token = signAccessToken({
    sub: user._id.toString(),
    email: user.email,
  });

  return {
    user: toPublicUser(user),
    token,
  };
}

export async function getCurrentUser(userId: string): Promise<PublicUser> {
  if (!Types.ObjectId.isValid(userId)) {
    throw new AppError('Invalid authentication token', 401, 'INVALID_TOKEN');
  }

  const user = await UserModel.findById(userId);
  if (!user) {
    throw new AppError('Authenticated user not found', 401, 'USER_NOT_FOUND');
  }

  return toPublicUser(user);
}
