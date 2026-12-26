export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  location: string | null;
  company: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  htmlUrl: string;
}

export interface GitHubRepository {
  id: string;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  languageColor: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  isFork: boolean;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  days: ContributionDay[];
}

export interface ContributionCalendarData {
  totalContributions: number;
  totalCommits: number;
  totalPullRequests: number;
  totalIssues: number;
  weeks: ContributionWeek[];
}

export interface PublicEventActivity {
  id: string;
  type: string;
  repoName: string;
  createdAt: string;
  summary: string;
}

export interface GitHubTelemetryResponse {
  source: "graphql" | "rest";
  fetchedAt: string;
  profile: GitHubProfile;
  repositories: GitHubRepository[];
  contributionCalendar: ContributionCalendarData | null;
  recentEvents: PublicEventActivity[];
}
