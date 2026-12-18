import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { notFound, redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { API_URL, type Todo } from '@/lib/api/todos';

async function fetchTodoById(id: string, accessToken: string): Promise<Todo> {
  const response = await fetch(`${API_URL}/todos/${id}`, {
    cache: 'no-store',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (response.status === 401) {
    redirect('/auth/signin');
  }

  if (response.status === 404 || response.status === 400) {
    notFound();
  }

  if (!response.ok) {
    throw new Error('Failed to load todo');
  }

  return response.json();
}

export default async function ViewTodoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken) {
    redirect('/auth/signin');
  }

  const { id } = await params;
  const todo = await fetchTodoById(id, session.accessToken);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        href="/todos"
        className="inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        &larr; Back to Todos
      </Link>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">{todo.title}</h1>
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                todo.completed
                  ? 'bg-green-100 text-green-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {todo.completed ? 'Complete' : 'Pending'}
            </span>
          </div>

          <Link
            href={`/todos/${todo.id}/edit`}
            className="inline-flex min-h-[44px] items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Edit
          </Link>
        </div>

        <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-gray-700">
          {todo.description || 'No description provided.'}
        </p>

        <div className="mt-6 flex flex-wrap gap-6 border-t border-gray-100 pt-4 text-xs text-gray-500">
          <span>Created: {new Date(todo.createdAt).toLocaleString()}</span>
          <span>Updated: {new Date(todo.updatedAt).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
