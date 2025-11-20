import 'dotenv/config';
import cors from 'cors';
import bodyParser from 'body-parser';
import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';
import {
  DEFAULT_USER_ID,
  repositoryService,
} from './services/repositoryService';
import type { GraphQLContext } from './context';

async function startServer() {
  const app = express();
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(cors());
  app.use(bodyParser.json());
  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: async (): Promise<GraphQLContext> => ({
        userId: DEFAULT_USER_ID,
        repositoryService,
      }),
    }),
  );

  const port = Number(process.env.PORT ?? 4000);
  const syncIntervalMs = Number(process.env.SYNC_INTERVAL_MS ?? 600_000);

  app.listen(port, () => {
    console.log(`🚀 GraphQL server ready at http://localhost:${port}/graphql`);
  });

  if (Number.isFinite(syncIntervalMs) && syncIntervalMs > 0) {
    setInterval(() => {
      repositoryService
        .refreshAllRepositories(DEFAULT_USER_ID)
        .catch((error) => {
          console.error('Periodic refresh failed', error);
        });
    }, syncIntervalMs).unref?.();
  }
}

startServer().catch((error) => {
  console.error('Failed to start backend server:', error);
  process.exit(1);
});
