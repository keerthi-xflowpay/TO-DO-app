'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import TodoForm from '@/components/TodoForm';
import { useCreateTodo } from '@/lib/graphql/operations';
import type { TodoFormValues } from '@/lib/api/todos';

export default function CreateTodoPage() {
  const router = useRouter();
  const createTodoMutation = useCreateTodo();
  const [successMessage, setSuccessMessage] = useState('');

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
