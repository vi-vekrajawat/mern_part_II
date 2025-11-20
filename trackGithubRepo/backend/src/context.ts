import type { RepositoryService } from './services/repositoryService';

export type GraphQLContext = {
  userId: string;
  repositoryService: RepositoryService;
};




