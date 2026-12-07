export type GitHubProfile = {
  login: string;
  name: string | null;
  avatarUrl: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
};

export type GitHubRepository = {
  id: number;
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
};

export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type GitHubDashboardData = {
  profile: GitHubProfile;
  repositories: GitHubRepository[];
  contributions: {
    year: number;
    total: number;
    days: ContributionDay[];
  } | null;
};
