import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { env } from '@/lib/env';

const sqlite = new Database(env.databaseUrl);
sqlite.pragma('journal_mode = WAL');

export const db = drizzle(sqlite);
