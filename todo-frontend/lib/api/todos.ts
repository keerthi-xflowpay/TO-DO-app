import { getSession } from 'next-auth/react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface Todo {
  id: number;
  title: string;
  description?: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TodoFormValues {
  title: string;
  description?: string;
  completed: boolean;
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const session = await getSession();
  if (!session?.accessToken) {
    return {};
  }
  return {
    Authorization: `Bearer ${session.accessToken}`,
  };
}

export async function getTodoById(id: number | string): Promise<Todo> {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/todos/${id}`, {
    headers,
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Todo not found');
    }
    throw new Error('Failed to fetch todo');
  }

  return response.json();
}

export async function updateTodo(
  id: number | string,
  data: Partial<TodoFormValues>,
): Promise<Todo> {
  const authHeaders = await getAuthHeaders();
  const response = await fetch(`${API_URL}/todos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const message = Array.isArray(errorData?.message)
      ? errorData.message.join(', ')
      : errorData?.message || 'Failed to update todo';
    throw new Error(message);
  }

  return response.json();
}

export function useUpdateTodo(id: number | string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<TodoFormValues>) => updateTodo(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      queryClient.invalidateQueries({ queryKey: ['todo', String(id)] });
    },
  });
}
