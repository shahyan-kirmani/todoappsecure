import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { createTaskSchema } from '@/lib/validators';
import { createTaskForUser, listTasksForUser } from '@/lib/tasks';

export async function GET() {
  try {
    const user = await requireUser();
    const items = listTasksForUser(user.id);
    return NextResponse.json({ tasks: items });
  } catch (error) {
    console.error('GET TASKS ERROR:', error);
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const body = createTaskSchema.parse(await request.json());

    const task = createTaskForUser(user.id, body.name, body.description);

    return NextResponse.json({ task }, { status: 201 });
  } catch (error) {
    console.error('CREATE TASK ERROR:', error);

    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unable to create task.',
      },
      { status: 500 }
    );
  }
}