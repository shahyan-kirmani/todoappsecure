import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { SignInForm } from '@/components/sign-in-form';

export default async function SignInPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect('/dashboard');
  }

  return (
    <main className="container" style={{ display: 'grid', minHeight: '100vh', placeItems: 'center' }}>
      <section className="card" style={{ width: '100%', maxWidth: 480, padding: 32 }}>
        <div style={{ marginBottom: 24 }}>
          <p style={{ margin: 0, opacity: 0.7, letterSpacing: 1.2, textTransform: 'uppercase', fontSize: 12 }}>
            Secure Todo App
          </p>
          <h1 style={{ margin: '8px 0 10px', fontSize: 36 }}>Sign in</h1>
          <p style={{ margin: 0, opacity: 0.8, lineHeight: 1.6 }}>
            Sign in with your account, or use the seeded demo account for quick testing.
          </p>
        </div>

        <div className="card" style={{ padding: 16, marginBottom: 20, borderRadius: 18 }}>
          <div style={{ fontSize: 14, lineHeight: 1.7 }}>
            <strong>Email:</strong> demo@example.com
            <br />
            <strong>Password:</strong> demo1234
          </div>
        </div>

        <SignInForm />
      </section>
    </main>
  );
}
