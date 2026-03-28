import { z } from 'zod';

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const signUpSchema = z
  .object({
    name: z.string().min(2).max(100),
    email: z.string().email(),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const createTaskSchema = z.object({
  name: z.string().trim().min(1, 'Task name is required.').max(150, 'Task name is too long.'),
  description: z
    .string()
    .trim()
    .min(1, 'Task description is required.')
    .max(2000, 'Task description is too long.'),
});

export const updateTaskSchema = z.object({
  completed: z.boolean(),
});