import { z } from 'zod';

export const signupBodySchema = z.object({
  name: z
    .string({ required_error: 'name is required' })
    .trim()
    .min(2, 'name must be at least 2 characters')
    .max(80, 'name cannot exceed 80 characters'),
  email: z
    .string({ required_error: 'email is required' })
    .trim()
    .email('email must be valid')
    .max(120, 'email cannot exceed 120 characters'),
  password: z
    .string({ required_error: 'password is required' })
    .min(8, 'password must be at least 8 characters')
    .max(72, 'password cannot exceed 72 characters')
});

export const loginBodySchema = z.object({
  email: z
    .string({ required_error: 'email is required' })
    .trim()
    .email('email must be valid')
    .max(120, 'email cannot exceed 120 characters'),
  password: z.string({ required_error: 'password is required' }).min(1, 'password is required')
});

export type SignupInput = z.infer<typeof signupBodySchema>;
export type LoginInput = z.infer<typeof loginBodySchema>;

