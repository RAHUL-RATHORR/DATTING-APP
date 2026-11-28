import { z } from 'zod';

const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Please provide a valid email address'));

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(80, 'Name cannot exceed 80 characters'),
  email: emailField,
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password cannot exceed 128 characters'),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      /^[a-z0-9._-]{2,40}$/,
      'Username may only contain letters, numbers, dots, underscores, and hyphens (2-40 characters)'
    )
    .optional(),
  bio: z.string().trim().max(500).optional(),
  relationshipGoal: z.string().trim().max(120).optional(),
  interests: z.array(z.string().trim().min(1).max(40)).max(20).optional(),
});

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Password is required'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
