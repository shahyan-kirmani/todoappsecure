import crypto from 'crypto';
import { and, desc, eq } from 'drizzle-orm';
import { db } from '@/db';
import { tasks } from '@/db/schema';
import { decryptText, encryptText } from '@/lib/crypto';

export type TaskDto = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
};

export function listTasksForUser(userId: string): TaskDto[] {
  const rows = db
    .select()
    .from(tasks)
    .where(eq(tasks.userId, userId))
    .orderBy(desc(tasks.createdAt))
    .all();

  return rows.map((row) => ({
    id: row.id,
    title: decryptText({
      ciphertext: row.titleEncrypted,
      iv: row.iv,
      authTag: row.authTag,
    }),
    completed: row.completed,
    createdAt: row.createdAt.getTime(),
    updatedAt: row.updatedAt.getTime(),
  }));
}

export function createTaskForUser(userId: string, title: string): TaskDto {
  const now = new Date();
  const encrypted = encryptText(title);
  const id = crypto.randomUUID();

  db.insert(tasks)
    .values({
      id,
      userId,
      titleEncrypted: encrypted.ciphertext,
      iv: encrypted.iv,
      authTag: encrypted.authTag,
      completed: false,
      createdAt: now,
      updatedAt: now,
    })
    .run();

  return {
    id,
    title,
    completed: false,
    createdAt: now.getTime(),
    updatedAt: now.getTime(),
  };
}

export function updateTaskCompletionForUser(
  userId: string,
  taskId: string,
  completed: boolean
) {
  const row = db
    .select()
    .from(tasks)
    .where(and(eq(tasks.id, taskId), eq(tasks.userId, userId)))
    .get();

  if (!row) return null;

  const now = new Date();

  db.update(tasks)
    .set({ completed, updatedAt: now })
    .where(and(eq(tasks.id, taskId), eq(tasks.userId, userId)))
    .run();

  return {
    id: row.id,
    title: decryptText({
      ciphertext: row.titleEncrypted,
      iv: row.iv,
      authTag: row.authTag,
    }),
    completed,
    createdAt: row.createdAt.getTime(),
    updatedAt: now.getTime(),
  };
}

export function deleteTaskForUser(userId: string, taskId: string) {
  const result = db
    .delete(tasks)
    .where(and(eq(tasks.id, taskId), eq(tasks.userId, userId)))
    .run();

  return result.changes > 0;
}