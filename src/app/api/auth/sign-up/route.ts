import { NextResponse } from 'next/server';
import { createSession } from '@/lib/session';
import { signUpWithEmailPassword } from '@/lib/auth';
import { signUpSchema } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    const body = signUpSchema.parse(await request.json());
    const user = await signUpWithEmailPassword({
      name: body.name,
      email: body.email,
      password: body.password,
    });

    await createSession(user.id, user.email);

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'EMAIL_ALREADY_EXISTS') {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }

    console.error('SIGN-UP ERROR:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unable to create account.' },
      { status: 400 }
    );
  }
}
