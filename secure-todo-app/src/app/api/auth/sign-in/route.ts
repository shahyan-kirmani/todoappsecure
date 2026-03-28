import { NextResponse } from 'next/server';
import { createSession } from '@/lib/session';
import { signInWithEmailPassword } from '@/lib/auth';
import { signInSchema } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    const body = signInSchema.parse(await request.json());
    const user = await signInWithEmailPassword(body.email, body.password);

    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    await createSession(user.id, user.email);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: 'Unable to sign in.' }, { status: 400 });
  }
}
