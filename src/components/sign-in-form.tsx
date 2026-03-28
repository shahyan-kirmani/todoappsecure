'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    const response = await fetch('/api/auth/sign-in', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error || 'Unable to sign in.');
      setLoading(false);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="grid">
      <label>
        <div style={{ marginBottom: 8, fontSize: 14, opacity: 0.9 }}>Email</div>
        <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>

      <label>
        <div style={{ marginBottom: 8, fontSize: 14, opacity: 0.9 }}>Password</div>
        <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>

      {error ? <p style={{ margin: 0, color: '#ff9fb0' }}>{error}</p> : null}

      <button className="button" disabled={loading || !email.trim() || !password.trim()}>
        {loading ? 'Signing in...' : 'Sign in'}
      </button>

      <p style={{ margin: 0, opacity: 0.8, fontSize: 14 }}>
        Need an account? <Link href="/sign-up" style={{ textDecoration: 'underline' }}>Create one</Link>
      </p>
    </form>
  );
}
