import { GraphQLClient } from 'graphql-request';
import { getSession } from 'next-auth/react';
import { API_URL } from '@/lib/api/todos';

export const graphqlClient = new GraphQLClient(`${API_URL}/graphql`);

export async function getGraphQLHeaders(): Promise<Record<string, string>> {
  const session = await getSession();
  if (!session?.accessToken) {
    return {};
  }
  return {
    Authorization: `Bearer ${session.accessToken}`,
  };
}
