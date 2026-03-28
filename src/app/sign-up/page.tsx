import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { SignUpForm } from '@/components/sign-up-form';

export default async function SignUpPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect('/dashboard');
  }

  return (
    <main className="container" style={{ display: 'grid', minHeight: '100vh', placeItems: 'center' }}>
      <section className="card" style={{ width: '100%', maxWidth: 520, padding: 32 }}>
        <div style={{ marginBottom: 24 }}>
          <p style={{ margin: 0, opacity: 0.7, letterSpacing: 1.2, textTransform: 'uppercase', fontSize: 12 }}>
            Secure Todo App
          </p>
          <h1 style={{ margin: '8px 0 10px', fontSize: 36 }}>Create account</h1>
          <p style={{ margin: 0, opacity: 0.8, lineHeight: 1.6 }}>
            Create a new account to keep your tasks private and encrypted at rest.
          </p>
        </div>

        <SignUpForm />
      </section>
    </main>
  );
}
