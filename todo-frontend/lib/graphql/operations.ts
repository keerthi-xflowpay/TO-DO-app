import { gql } from 'graphql-request';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { graphqlClient } from './client';
import type { Todo, TodoFormValues } from '@/lib/api/todos';

export const LIST_TODOS = gql`
  query ListTodos {
    listTodos {
      id
      title
      description
      completed
      createdAt
      updatedAt
    }
  }
`;

export const CREATE_TODO = gql`
  mutation CreateTodo($input: CreateTodoInput!) {
    createTodo(input: $input) {
      id
      title
      description
      completed
      createdAt
      updatedAt
    }
  }
`;

export function useListTodos() {
  return useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const data = await graphqlClient.request<{ listTodos: Todo[] }>(
        LIST_TODOS,
      );
      return data.listTodos;
    },
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: TodoFormValues) => {
      const data = await graphqlClient.request<{ createTodo: Todo }>(
        CREATE_TODO,
        { input },
      );
      return data.createTodo;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
}
