import crypto from 'crypto';
import { and, desc, eq } from 'drizzle-orm';
import { db } from '@/db';
import { tasks } from '@/db/schema';
import { decryptText, encryptText } from '@/lib/crypto';

export type TaskDto = {
  id: string;
  name: string;
  description: string;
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
    name: decryptText({
      ciphertext: row.nameEncrypted,
      iv: row.nameIv,
      authTag: row.nameAuthTag,
    }),
    description: decryptText({
      ciphertext: row.descriptionEncrypted,
      iv: row.descriptionIv,
      authTag: row.descriptionAuthTag,
    }),
    completed: row.completed,
    createdAt: row.createdAt.getTime(),
    updatedAt: row.updatedAt.getTime(),
  }));
}

export function createTaskForUser(userId: string, name: string, description: string): TaskDto {
  const now = new Date();
  const id = crypto.randomUUID();

  const encryptedName = encryptText(name);
  const encryptedDescription = encryptText(description);

  db.insert(tasks)
    .values({
      id,
      userId,

      nameEncrypted: encryptedName.ciphertext,
      nameIv: encryptedName.iv,
      nameAuthTag: encryptedName.authTag,

      descriptionEncrypted: encryptedDescription.ciphertext,
      descriptionIv: encryptedDescription.iv,
      descriptionAuthTag: encryptedDescription.authTag,

      completed: false,
      createdAt: now,
      updatedAt: now,
    })
    .run();

  return {
    id,
    name,
    description,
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
    name: decryptText({
      ciphertext: row.nameEncrypted,
      iv: row.nameIv,
      authTag: row.nameAuthTag,
    }),
    description: decryptText({
      ciphertext: row.descriptionEncrypted,
      iv: row.descriptionIv,
      authTag: row.descriptionAuthTag,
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