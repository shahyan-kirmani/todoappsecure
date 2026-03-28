import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { deleteTaskForUser, updateTaskCompletionForUser } from '@/lib/tasks';
import { updateTaskSchema } from '@/lib/validators';

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const body = updateTaskSchema.parse(await request.json());
    const { id } = await context.params;
    const task = updateTaskCompletionForUser(user.id, id, body.completed);

    if (!task) {
      return NextResponse.json({ error: 'Task not found.' }, { status: 404 });
    }

    return NextResponse.json({ task });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const ok = deleteTaskForUser(user.id, id);

    if (!ok) {
      return NextResponse.json({ error: 'Task not found.' }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}
