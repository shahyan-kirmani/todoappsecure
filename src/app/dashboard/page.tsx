import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { listTasksForUser } from '@/lib/tasks';
import { DashboardClient } from '@/components/dashboard-client';

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/sign-in');
  }

  const tasks = listTasksForUser(user.id);

  return (
    <main className="container" style={{ paddingTop: 40, paddingBottom: 40 }}>
      <DashboardClient initialTasks={tasks} user={{ email: user.email, name: user.name ?? 'User' }} />
    </main>
  );
}
