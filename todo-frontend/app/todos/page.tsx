'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useListTodos } from '@/lib/graphql/operations';

export default function TodosPage() {
  const router = useRouter();
  const { status } = useSession({
    required: true,
    onUnauthenticated() {
      router.replace('/auth/signin');
    },
  });

  const {
    data: todos,
    isLoading,
    isError,
    error,
  } = useListTodos(status === 'authenticated');

  if (status === 'loading' || isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="h-8 w-36 animate-pulse rounded bg-gray-200" />
          <div className="h-10 w-28 animate-pulse rounded-lg bg-gray-200" />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-40 animate-pulse rounded-xl border border-gray-200 bg-white p-5"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
        <h2 className="text-lg font-semibold">Failed to load todos</h2>
        <p className="mt-1 text-sm">
          {error instanceof Error ? error.message : 'Something went wrong.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">My Todos</h1>
        <Link
          href="/todos/create"
          className="inline-flex min-h-[44px] items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + New Todo
        </Link>
      </div>

      {!todos || todos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <p className="text-lg font-semibold text-gray-900">No todos yet</p>
          <p className="mt-1 text-sm text-gray-500">
            Create your first todo to get started
          </p>
          <Link
            href="/todos/create"
            className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            + Create Todo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`flex flex-col justify-between rounded-xl border p-5 shadow-sm transition hover:shadow-md ${
                todo.completed
                  ? 'border-green-200 bg-green-50/40'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <div>
                <h2
                  className={`text-base font-semibold ${
                    todo.completed
                      ? 'text-gray-500 line-through'
                      : 'text-gray-900'
                  }`}
                >
                  {todo.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                  {todo.description || 'No description'}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    todo.completed
                      ? 'bg-green-100 text-green-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {todo.completed ? 'Complete' : 'Pending'}
                </span>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/todos/${todo.id}`}
                    className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                  >
                    View
                  </Link>
                  <Link
                    href={`/todos/${todo.id}/edit`}
                    className="rounded-md border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
