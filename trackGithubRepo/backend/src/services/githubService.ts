import { Octokit } from '@octokit/rest';

export type GitHubRelease = {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string | null;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
};

export type GitHubRepository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  owner: {
    login: string;
  };
};

export class GitHubService {
  private readonly octokit: Octokit;

  constructor(token?: string) {
    this.octokit = new Octokit(
      token
        ? {
            auth: token,
          }
        : undefined,
    );
  }

  async fetchRepositoryWithReleases(owner: string, name: string) {
    try {
      const [repoResponse, releasesResponse] = await Promise.all([
        this.octokit.repos.get({
          owner,
          repo: name,
        }),
        this.octokit.repos.listReleases({
          owner,
          repo: name,
          per_page: 20,
        }),
      ]);

      const releases = releasesResponse.data as GitHubRelease[];
      console.log(
        `Fetched ${releases.length} releases for ${owner}/${name}`,
      );

      return {
        repository: repoResponse.data as GitHubRepository,
        releases,
      };
    } catch (error) {
      console.error(
        `Failed to fetch repository/releases for ${owner}/${name}:`,
        error,
      );
      throw error;
    }
  }
}



