import { GraphQLClient } from 'graphql-request';
import { API_URL } from '@/lib/api/todos';

export const graphqlClient = new GraphQLClient(`${API_URL}/graphql`);
