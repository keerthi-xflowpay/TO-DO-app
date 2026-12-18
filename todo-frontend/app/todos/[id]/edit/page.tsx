'use client';

import { use, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useQuery } from '@tanstack/react-query';
import TodoForm from '@/components/TodoForm';
import {
  getTodoById,
  useUpdateTodo,
  type TodoFormValues,
} from '@/lib/api/todos';

export default function EditTodoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [successMessage, setSuccessMessage] = useState('');

  const { status } = useSession({
    required: true,
    onUnauthenticated() {
      router.replace('/auth/signin');
    },
  });

  const {
    data: todo,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['todo', id],
    queryFn: () => getTodoById(id),
    enabled: status === 'authenticated',
  });

  const updateTodoMutation = useUpdateTodo(id);

  const defaultValues = useMemo<TodoFormValues | undefined>(() => {
    if (!todo) return undefined;
    return {
      title: todo.title,
      description: todo.description ?? '',
      completed: todo.completed,
    };
  }, [todo]);

  const handleUpdate = (values: TodoFormValues) => {
    setSuccessMessage('');

    updateTodoMutation.mutate(
      {
        title: values.title.trim(),
        description: values.description?.trim() ?? '',
        completed: Boolean(values.completed),
      },
      {
        onSuccess: () => {
          setSuccessMessage('Todo updated successfully! Redirecting...');
          setTimeout(() => {
            router.push(`/todos/${id}`);
            router.refresh();
          }, 500);
        },
      },
    );
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="h-5 w-28 animate-pulse rounded bg-gray-200" />
        <div className="h-72 animate-pulse rounded-xl border border-gray-200 bg-white" />
      </div>
    );
  }

  if (isError || !todo) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
        <h2 className="text-lg font-semibold">Unable to load todo</h2>
        <p className="mt-1 text-sm">
          {error instanceof Error ? error.message : 'Todo not found'}
        </p>
        <Link
          href="/todos"
          className="mt-4 inline-block rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          &larr; Back to Todos
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        href={`/todos/${id}`}
        className="inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        &larr; Back to Todo
      </Link>

      <h1 className="text-2xl font-bold text-gray-900">Edit Todo</h1>

      <TodoForm
        defaultValues={defaultValues}
        submitLabel="Update Todo"
        pendingLabel="Updating..."
        cancelHref={`/todos/${id}`}
        isPending={updateTodoMutation.isPending}
        errorMessage={
          updateTodoMutation.isError
            ? updateTodoMutation.error.message
            : undefined
        }
        successMessage={successMessage || undefined}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
