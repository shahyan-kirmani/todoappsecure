'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function SignUpForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    const response = await fetch('/api/auth/sign-up', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, confirmPassword }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error || 'Unable to create account.');
      setLoading(false);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="grid">
      <label>
        <div style={{ marginBottom: 8, fontSize: 14, opacity: 0.9 }}>Full name</div>
        <input
          className="input"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label>
        <div style={{ marginBottom: 8, fontSize: 14, opacity: 0.9 }}>Email</div>
        <input
          className="input"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>

      <label>
        <div style={{ marginBottom: 8, fontSize: 14, opacity: 0.9 }}>Password</div>
        <input
          className="input"
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />
      </label>

      <label>
        <div style={{ marginBottom: 8, fontSize: 14, opacity: 0.9 }}>Confirm password</div>
        <input
          className="input"
          type="password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          minLength={8}
          required
        />
      </label>

      {error ? <p style={{ margin: 0, color: '#ff9fb0' }}>{error}</p> : null}

      <button className="button" disabled={loading || !email.trim() || !password.trim() || !confirmPassword.trim()}>
        {loading ? 'Creating account...' : 'Create account'}
      </button>

      <p style={{ margin: 0, opacity: 0.8, fontSize: 14 }}>
        Already have an account? <Link href="/sign-in" style={{ textDecoration: 'underline' }}>Sign in</Link>
      </p>
    </form>
  );
}
