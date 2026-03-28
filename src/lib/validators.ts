import { z } from 'zod';

export const signInSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(64),
});

export const signUpSchema = z.object({
  name: z.string().trim().min(2).max(60).optional().or(z.literal('')),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(64),
  confirmPassword: z.string().min(8).max(64),
}).superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['confirmPassword'],
      message: 'Passwords do not match.',
    });
  }
});

export const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(200),
});

export const updateTaskSchema = z.object({
  completed: z.boolean(),
});
