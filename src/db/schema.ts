import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
});

export const tasks = sqliteTable('tasks', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),

  nameEncrypted: text('name_encrypted').notNull(),
  nameIv: text('name_iv').notNull(),
  nameAuthTag: text('name_auth_tag').notNull(),

  descriptionEncrypted: text('description_encrypted').notNull(),
  descriptionIv: text('description_iv').notNull(),
  descriptionAuthTag: text('description_auth_tag').notNull(),

  completed: integer('completed', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
});