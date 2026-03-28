import { eq } from 'drizzle-orm';
import crypto from 'crypto';
import { db } from '@/db';
import { users } from '@/db/schema';
import { getSession } from '@/lib/session';

export function hashPassword(password: string) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

export async function ensureSeedUser() {
  const existingDemoUser = db.select().from(users).where(eq(users.email, 'demo@example.com')).get();
  if (existingDemoUser) return existingDemoUser;

  const now = new Date();
  const user = {
    id: crypto.randomUUID(),
    email: 'demo@example.com',
    name: 'Demo User',
    passwordHash: hashPassword('demo1234'),
    createdAt: now,
  };

  db.insert(users).values(user).run();
  return user;
}

export async function signInWithEmailPassword(email: string, password: string) {
  await ensureSeedUser();
  const normalizedEmail = email.trim().toLowerCase();
  const user = db.select().from(users).where(eq(users.email, normalizedEmail)).get();
  if (!user) return null;
  if (user.passwordHash !== hashPassword(password)) return null;
  return user;
}

export async function signUpWithEmailPassword(input: { email: string; password: string; name?: string }) {
  await ensureSeedUser();

  const normalizedEmail = input.email.trim().toLowerCase();
  const normalizedName = input.name?.trim() || null;

  const existingUser = db.select().from(users).where(eq(users.email, normalizedEmail)).get();
  if (existingUser) {
    throw new Error('EMAIL_ALREADY_EXISTS');
  }

  const user = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    name: normalizedName,
    passwordHash: hashPassword(input.password),
    createdAt: new Date(),
  };

  db.insert(users).values(user).run();
  return user;
}

export async function requireUser() {
  await ensureSeedUser();
  const session = await getSession();
  if (!session) {
    throw new Error('UNAUTHORIZED');
  }
  const user = db.select().from(users).where(eq(users.id, session.userId)).get();
  if (!user) {
    throw new Error('UNAUTHORIZED');
  }
  return user;
}

export async function getCurrentUser() {
  try {
    return await requireUser();
  } catch {
    return null;
  }
}
