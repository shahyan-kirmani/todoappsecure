import { z } from 'zod';

export const signInSchema = z.object({
  email: z.string().email().trim(),
  password: z.string().min(8).max(64),
});

export const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(200),
});

export const updateTaskSchema = z.object({
  completed: z.boolean(),
});
