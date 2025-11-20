import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import {
  MARK_RELEASE_SEEN_MUTATION,
  REPOSITORIES_QUERY,
  REFRESH_REPOSITORIES_MUTATION,
  DELETE_REPOSITORY_MUTATION,
} from './graphql';
import type { Release, Repository } from './types';
import { AddRepositoryForm } from './components/AddRepositoryForm';
import { RepositoryList } from './components/RepositoryList';
import { ReleasePanel } from './components/ReleasePanel';

export function App() {
  const { data, loading, error } = useQuery<{ repositories: Repository[] }>(
    REPOSITORIES_QUERY,
  );
  const [markReleaseSeen] = useMutation(MARK_RELEASE_SEEN_MUTATION);
  const [refreshRepositories, { loading: refreshing }] = useMutation(
    REFRESH_REPOSITORIES_MUTATION,
    {
      refetchQueries: [REPOSITORIES_QUERY],
      awaitRefetchQueries: true,
    },
  );
  const [deleteRepository] = useMutation(DELETE_REPOSITORY_MUTATION, {
    refetchQueries: [REPOSITORIES_QUERY],
    awaitRefetchQueries: true,
  });

  const repositories = data?.repositories ?? [];
  const [activeRepositoryId, setActiveRepositoryId] = useState<string | null>(
    null,
  );
  const [activeRelease, setActiveRelease] = useState<Release | null>(null);

  const activeRepository = useMemo(() => {
    if (!activeRepositoryId) {
      return null;
    }
    return repositories.find((repo) => repo.id === activeRepositoryId) ?? null;
  }, [repositories, activeRepositoryId]);

  const handleSelectRepository = (repositoryId: string) => {
    setActiveRepositoryId((current) => {
      if (current === repositoryId) {
        setActiveRelease(null);
        return null;
      }
      const repo = repositories.find((item) => item.id === repositoryId);
      setActiveRelease(repo?.releases[0] ?? null);
      return repositoryId;
    });
  };

  const handleSelectRelease = (release: Release) => {
    setActiveRelease(release);
  };

  const handleMarkSeen = async (repositoryId: string, releaseId: string) => {
    try {
      await markReleaseSeen({
        variables: {
          repositoryId,
          releaseId,
        },
        optimisticResponse: {
          markReleaseSeen: {
            __typename: 'Release',
            id: releaseId,
            version:
              repositories
                .find((repo) => repo.id === repositoryId)
                ?.releases.find((release) => release.id === releaseId)?.version ??
              '',
            isSeen: true,
          },
        },
        update: (cache) => {
          cache.updateQuery(
            { query: REPOSITORIES_QUERY },
            (cachedData: { repositories: Repository[] } | null) => {
              if (!cachedData) {
                return cachedData;
              }

              return {
                repositories: cachedData.repositories.map((repo) =>
                  repo.id !== repositoryId
                    ? repo
                    : {
                        ...repo,
                        hasUnseenRelease: repo.releases.some(
                          (release) =>
                            release.id !== releaseId && !release.isSeen,
                        ),
                        releases: repo.releases.map((release) =>
                          release.id === releaseId
                            ? { ...release, isSeen: true }
                            : release,
                        ),
                      },
                ),
              };
            },
          );
        },
      });
    } catch (mutationError) {
      console.error('Failed to mark release as seen', mutationError);
    }
  };

  const handleAdded = (repository: Repository | null | undefined) => {
    if (repository) {
      setActiveRepositoryId(repository.id);
      setActiveRelease(repository.releases[0] ?? null);
    }
  };

  const handleRefresh = async () => {
    try {
      await refreshRepositories();
    } catch (mutationError) {
      console.error('Failed to refresh repositories', mutationError);
    }
  };

  const handleDelete = async (repositoryId: string) => {
    try {
      await deleteRepository({
        variables: { id: repositoryId },
      });
      setActiveRepositoryId(null);
      setActiveRelease(null);
    } catch (mutationError) {
      console.error('Failed to delete repository', mutationError);
    }
  };

  useEffect(() => {
    if (!activeRepository) {
      setActiveRelease(null);
      return;
    }

    setActiveRelease((current) => {
      if (!current) {
        return activeRepository.releases[0] ?? null;
      }

      const stillExists = activeRepository.releases.find(
        (release) => release.id === current.id,
      );

      return stillExists ?? activeRepository.releases[0] ?? null;
    });
  }, [activeRepository]);

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>GitHub Release Tracker</h1>
          <p>Track updates across your favorite open-source repositories.</p>
        </div>
        <div className="header-actions">
          <button type="button" onClick={handleRefresh} disabled={refreshing}>
            {refreshing ? 'Refreshing…' : 'Refresh now'}
          </button>
        </div>
      </header>

      <AddRepositoryForm onAdded={handleAdded} />

      {loading ? (
        <p>Loading repositories…</p>
      ) : error ? (
        <p className="error-state">Failed to load repositories: {error.message}</p>
      ) : (
        <div className="app-layout">
          <aside className="repository-column">
            <RepositoryList
              repositories={repositories}
              activeRepositoryId={activeRepositoryId}
              onSelectRepository={handleSelectRepository}
              onMarkSeen={handleMarkSeen}
            />
          </aside>
          <section className="release-column">
            {activeRepository ? (
              <ReleasePanel
                repository={activeRepository}
                activeRelease={activeRelease}
                onSelectRelease={handleSelectRelease}
                onDelete={handleDelete}
              />
            ) : (
              <div className="release-panel placeholder">
                <p>Select a repository to view release notes.</p>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}



