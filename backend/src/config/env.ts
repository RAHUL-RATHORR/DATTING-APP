import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const expiresInPattern = /^\d+(ms|s|m|h|d|w|y)?$/i;

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  MONGODB_URI: z.string().trim().min(1, 'MONGODB_URI is required'),
  JWT_SECRET: z
    .string()
    .min(16, 'JWT_SECRET must be at least 16 characters long'),
  JWT_EXPIRES_IN: z
    .string()
    .trim()
    .regex(
      expiresInPattern,
      'JWT_EXPIRES_IN must be a valid duration such as "7d", "24h", or seconds'
    )
    .default('7d'),
  CLIENT_ORIGIN: z.string().trim().default('http://localhost:8081'),
});

const jwtEnvSchema = envSchema.pick({
  JWT_SECRET: true,
  JWT_EXPIRES_IN: true,
});

const serverEnvSchema = envSchema.pick({
  NODE_ENV: true,
  PORT: true,
  CLIENT_ORIGIN: true,
});

export type AppEnv = z.infer<typeof envSchema>;

function formatEnvIssues(issues: z.core.$ZodIssue[]): string {
  return issues
    .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
    .join('; ');
}

export function validateEnv(): AppEnv {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    throw new Error(
      `Invalid environment configuration: ${formatEnvIssues(result.error.issues)}`
    );
  }
  return result.data;
}

export function getJwtEnv(): { JWT_SECRET: string; JWT_EXPIRES_IN: string } {
  const result = jwtEnvSchema.safeParse(process.env);
  if (!result.success) {
    throw new Error(
      `Invalid JWT configuration: ${formatEnvIssues(result.error.issues)}`
    );
  }
  return result.data;
}

export function getServerEnv(): {
  NODE_ENV: 'development' | 'test' | 'production';
  PORT: number;
  CLIENT_ORIGIN: string;
} {
  const result = serverEnvSchema.safeParse(process.env);
  if (!result.success) {
    throw new Error(
      `Invalid server configuration: ${formatEnvIssues(result.error.issues)}`
    );
  }
  return result.data;
}

export function getAllowedOrigins(): string[] {
  const { CLIENT_ORIGIN } = getServerEnv();
  return CLIENT_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}
