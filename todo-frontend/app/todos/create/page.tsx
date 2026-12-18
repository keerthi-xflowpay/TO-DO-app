'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import TodoForm from '@/components/TodoForm';
import { useCreateTodo } from '@/lib/graphql/operations';
import type { TodoFormValues } from '@/lib/api/todos';

export default function CreateTodoPage() {
  const router = useRouter();
  const { status } = useSession({
    required: true,
    onUnauthenticated() {
      router.replace('/auth/signin');
    },
  });

  const createTodoMutation = useCreateTodo();
  const [successMessage, setSuccessMessage] = useState('');

  if (status === 'loading') {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="h-6 w-32 animate-pulse rounded bg-gray-200" />
        <div className="h-72 animate-pulse rounded-xl border border-gray-200 bg-white" />
      </div>
    );
  }

  const handleCreate = (values: TodoFormValues) => {
    setSuccessMessage('');

    createTodoMutation.mutate(
      {
        title: values.title.trim(),
        description: values.description?.trim() || undefined,
        completed: Boolean(values.completed),
      },
      {
        onSuccess: () => {
          setSuccessMessage('Todo created successfully! Redirecting...');
          setTimeout(() => {
            router.push('/todos');
          }, 500);
        },
      },
    );
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        href="/todos"
        className="inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        &larr; Back to Todos
      </Link>

      <h1 className="text-2xl font-bold text-gray-900">Create New Todo</h1>

      <TodoForm
        submitLabel="Create Todo"
        pendingLabel="Creating..."
        cancelHref="/todos"
        isPending={createTodoMutation.isPending}
        errorMessage={
          createTodoMutation.isError
            ? createTodoMutation.error.message
            : undefined
        }
        successMessage={successMessage || undefined}
        onSubmit={handleCreate}
      />
    </div>
  );
}
