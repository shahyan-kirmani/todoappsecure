import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { createTaskSchema } from '@/lib/validators';
import { createTaskForUser, listTasksForUser } from '@/lib/tasks';

export async function GET() {
  try {
    const user = await requireUser();
    const items = listTasksForUser(user.id);
    return NextResponse.json({ tasks: items });
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const body = createTaskSchema.parse(await request.json());
    const task = createTaskForUser(user.id, body.title);
    return NextResponse.json({ task }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Invalid task input.' }, { status: 400 });
  }
}
