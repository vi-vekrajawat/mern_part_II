import { GraphQLScalarType, Kind } from 'graphql';
import type { GraphQLContext } from './context';

type Release = {
  id: string;
  version: string;
  publishedAt: string | null;
  notes?: string | null;
  isSeen: boolean;
};

type Repository = {
  id: string;
  owner: string;
  name: string;
  description?: string | null;
  url: string;
  releases: Release[];
};

const DateTimeScalar = new GraphQLScalarType({
  name: 'DateTime',
  description: 'ISO-8601 compliant DateTime scalar',
  serialize(value) {
    if (value instanceof Date) {
      return value.toISOString();
    }
    if (typeof value === 'string') {
      return value;
    }
    throw new TypeError(`DateTime cannot serialize value: ${value}`);
  },
  parseValue(value) {
    if (typeof value === 'string') {
      return new Date(value);
    }
    throw new TypeError(`DateTime cannot parse value: ${value}`);
  },
  parseLiteral(ast) {
    if (ast.kind === Kind.STRING) {
      return new Date(ast.value);
    }
    return null;
  },
});

export const resolvers = {
  DateTime: DateTimeScalar,
  Repository: {
    latestRelease: (repository: Repository) =>
      [...repository.releases].sort((a, b) => {
        const dateA = a.publishedAt ? Date.parse(a.publishedAt) : 0;
        const dateB = b.publishedAt ? Date.parse(b.publishedAt) : 0;
        return dateB - dateA;
      })[0] ?? null,
    hasUnseenRelease: (repository: Repository) =>
      repository.releases.some((release) => !release.isSeen),
  },
  Query: {
    repositories: (_: unknown, _args: unknown, context: GraphQLContext) =>
      context.repositoryService.listRepositories(context.userId),
    repository: (
      _: unknown,
      args: { owner: string; name: string },
      context: GraphQLContext,
    ) =>
      context.repositoryService.findRepositoryByOwnerAndName(
        args.owner,
        args.name,
        context.userId,
      ),
    repositoryById: (_: unknown, args: { id: string }, context: GraphQLContext) =>
      context.repositoryService.findRepositoryById(args.id, context.userId),
  },
  Mutation: {
    addRepository: (_: unknown, args: { url: string }, context: GraphQLContext) =>
      context.repositoryService.addRepositoryByUrl(args.url, context.userId),
    markReleaseSeen: (
      _: unknown,
      args: { repositoryId: string; releaseId: string },
      context: GraphQLContext,
    ) =>
      context.repositoryService.markReleaseSeen(
        args.repositoryId,
        args.releaseId,
        context.userId,
      ),
    refreshRepository: (
      _: unknown,
      args: { id: string },
      context: GraphQLContext,
    ) =>
      context.repositoryService.refreshRepository(args.id, context.userId),
    refreshRepositories: (_: unknown, _args: unknown, context: GraphQLContext) =>
      context.repositoryService.refreshAllRepositories(context.userId),
    deleteRepository: (
      _: unknown,
      args: { id: string },
      context: GraphQLContext,
    ) => context.repositoryService.deleteRepository(args.id),
  },
};

