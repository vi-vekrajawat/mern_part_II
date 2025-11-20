import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_GRAPHQL_URL ?? 'http://localhost:4000/graphql',
});

export const apolloClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache({
    typePolicies: {
      Repository: {
        keyFields: ['id'],
        fields: {
          releases: {
            merge: false,
          },
        },
      },
      Release: {
        keyFields: ['id'],
      },
      Query: {
        fields: {
          repositories: {
            merge: false,
          },
        },
      },
    },
  }),
});




