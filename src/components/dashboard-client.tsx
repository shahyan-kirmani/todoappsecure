'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { TaskDto } from '@/lib/tasks';

type Props = {
  initialTasks: TaskDto[];
  user: {
    email: string;
    name: string;
  };
};

export function DashboardClient({ initialTasks, user }: Props) {
  const router = useRouter();
  const [tasks, setTasks] = useState(initialTasks);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const remainingCount = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks]
  );

  const createTask = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCreating(true);
    setError('');

    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error || 'Unable to create task.');
      setCreating(false);
      return;
    }

    setTasks((current) => [data.task, ...current]);
    setName('');
    setDescription('');
    setCreating(false);
  };

  const toggleTask = async (id: string, completed: boolean) => {
    setBusyId(id);

    const response = await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed }),
    });

    const data = await response.json();

    if (response.ok) {
      setTasks((current) =>
        current.map((task) => (task.id === id ? data.task : task))
      );
    }

    setBusyId(null);
  };

  const deleteTask = async (id: string) => {
    setBusyId(id);

    const response = await fetch(`/api/tasks/${id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      setTasks((current) => current.filter((task) => task.id !== id));
    }

    setBusyId(null);
  };

  const signOut = async () => {
    await fetch('/api/auth/sign-out', { method: 'POST' });
    router.push('/sign-in');
    router.refresh();
  };

  return (
    <section className="grid" style={{ gap: 24 }}>
      <header className="card" style={{ padding: 28 }}>
        <div
          style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <p
              style={{
                margin: 0,
                opacity: 0.7,
                textTransform: 'uppercase',
                letterSpacing: 1.1,
                fontSize: 12,
              }}
            >
              Welcome back
            </p>
            <h1 style={{ margin: '6px 0 8px', fontSize: 34 }}>{user.name}</h1>
            <p style={{ margin: 0, opacity: 0.82 }}>{user.email}</p>
          </div>
          <button className="button secondary" onClick={signOut}>
            Sign out
          </button>
        </div>
      </header>

      <section
        className="grid"
        style={{ gridTemplateColumns: '1.4fr 1fr', alignItems: 'start' }}
      >
        <div className="card" style={{ padding: 28 }}>
          <div style={{ marginBottom: 16 }}>
            <h2 style={{ margin: 0, fontSize: 26 }}>Your tasks</h2>
            <p style={{ margin: '8px 0 0', opacity: 0.8 }}>
              {remainingCount} remaining
            </p>
          </div>

          <form
            onSubmit={createTask}
            className="grid"
            style={{ gap: 12, marginBottom: 20 }}
          >
            <input
              className="input"
              placeholder="Task name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <textarea
              className="input"
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              style={{ resize: 'vertical' }}
            />

            <button
              className="button"
              disabled={creating || !name.trim() || !description.trim()}
            >
              {creating ? 'Adding...' : 'Add task'}
            </button>

            {error ? (
              <p style={{ margin: 0, color: '#ff9fb0' }}>{error}</p>
            ) : null}
          </form>

          <div className="grid">
            {tasks.length === 0 ? (
              <div className="card" style={{ padding: 18, borderRadius: 18 }}>
                <p style={{ margin: 0, opacity: 0.8 }}>
                  No tasks yet. Add your first encrypted task.
                </p>
              </div>
            ) : (
              tasks.map((task) => (
                <article
                  key={task.id}
                  className="card"
                  style={{
                    padding: 18,
                    borderRadius: 18,
                    display: 'grid',
                    gap: 12,
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 600,
                        textDecoration: task.completed ? 'line-through' : 'none',
                        opacity: task.completed ? 0.65 : 1,
                      }}
                    >
                      {task.name}
                    </div>

                    <div
                      style={{
                        marginTop: 8,
                        fontSize: 14,
                        opacity: task.completed ? 0.7 : 0.9,
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {task.description}
                    </div>

                    <div style={{ marginTop: 8, fontSize: 12, opacity: 0.62 }}>
                      {new Date(task.createdAt).toISOString().replace('T', ' ').slice(0, 19)}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button
                      className="button secondary"
                      disabled={busyId === task.id}
                      onClick={() => toggleTask(task.id, !task.completed)}
                    >
                      {task.completed ? 'Mark pending' : 'Complete'}
                    </button>

                    <button
                      className="button danger"
                      disabled={busyId === task.id}
                      onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        <aside className="card" style={{ padding: 28 }}>
          <h2 style={{ marginTop: 0, fontSize: 24 }}>Security notes</h2>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8, opacity: 0.88 }}>
            <li>Task name is encrypted with AES-256-GCM before reaching SQLite.</li>
            <li>Task description is also encrypted before storage.</li>
            <li>The encryption key never leaves the server.</li>
            <li>Only authenticated users can access their own tasks.</li>
            <li>Sessions use signed httpOnly cookies.</li>
          </ul>
        </aside>
      </section>
    </section>
  );
}