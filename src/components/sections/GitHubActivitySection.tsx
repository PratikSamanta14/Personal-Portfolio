import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  GitPullRequest,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import {
  GitHubRepository,
  GitHubTelemetryResponse,
  PublicEventActivity,
} from "@/types/github";
import { SectionHeader } from "@/components/ui/SectionHeader";

type SortMode = "updated" | "stars";

const CACHE_TTL_MS = 15 * 60 * 1000;

const CONTRIBUTION_LEVEL_CLASS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-white/[0.05]",
  1: "bg-emerald-950/90 border border-emerald-500/25",
  2: "bg-emerald-700/70",
  3: "bg-lime-500/75",
  4: "bg-[#39ff14]",
};

function getCacheKey(username: string): string {
  return `ps_github_telemetry_${username.toLowerCase()}`;
}

function readCachedTelemetry(username: string): GitHubTelemetryResponse | null {
  try {
    const raw = sessionStorage.getItem(getCacheKey(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GitHubTelemetryResponse;
    if (!parsed.fetchedAt || !parsed.profile) return null;
    const age = Date.now() - new Date(parsed.fetchedAt).getTime();
    if (age > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedTelemetry(username: string, data: GitHubTelemetryResponse): void {
  try {
    sessionStorage.setItem(getCacheKey(username), JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

function formatRelativeDate(isoDate: string): string {
  const time = new Date(isoDate).getTime();
  if (Number.isNaN(time)) return "";
  const diffSec = Math.floor((Date.now() - time) / 1000);
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay}d ago`;
  const diffMo = Math.floor(diffDay / 30);
  if (diffMo < 12) return `${diffMo}mo ago`;
  return `${Math.floor(diffMo / 12)}y ago`;
}

function summarizePublicEvent(event: {
  type: string;
  repo?: { name?: string };
  payload?: { action?: string; ref_type?: string; commits?: unknown[] };
}): string {
  const repo = event.repo?.name ?? "repository";
  switch (event.type) {
    case "PushEvent": {
      const count = event.payload?.commits?.length ?? 0;
      return count > 0
        ? `Pushed ${count} commit${count === 1 ? "" : "s"} to ${repo}`
        : `Pushed updates to ${repo}`;
    }
    case "PullRequestEvent":
      return `${event.payload?.action ?? "Updated"} pull request in ${repo}`;
    case "IssuesEvent":
      return `${event.payload?.action ?? "Updated"} issue in ${repo}`;
    case "CreateEvent":
      return `Created ${event.payload?.ref_type ?? "branch"} in ${repo}`;
    case "WatchEvent":
      return `Starred ${repo}`;
    case "ForkEvent":
      return `Forked ${repo}`;
    default:
      return `${event.type.replace(/Event$/, "")} on ${repo}`;
  }
}

async function fetchDirectPublicGitHub(
  username: string
): Promise<GitHubTelemetryResponse> {
  const headers = { Accept: "application/vnd.github+json" };
  const [userRes, reposRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers,
    }),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(
        username
      )}/repos?per_page=30&sort=updated`,
      { headers }
    ),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(
        username
      )}/events/public?per_page=15`,
      { headers }
    ),
  ]);

  if (!userRes.ok) {
    throw new Error(`GitHub API returned status ${userRes.status}`);
  }

  const user = (await userRes.json()) as {
    login: string;
    name: string | null;
    avatar_url: string;
    bio: string | null;
    location: string | null;
    company: string | null;
    followers: number;
    following: number;
    public_repos: number;
    html_url: string;
  };

  const reposRaw = reposRes.ok
    ? ((await reposRes.json()) as {
        id: number;
        name: string;
        description: string | null;
        html_url: string;
        language: string | null;
        stargazers_count: number;
        forks_count: number;
        updated_at: string;
        fork: boolean;
      }[])
    : [];

  const eventsRaw = eventsRes.ok
    ? ((await eventsRes.json()) as {
        id: string;
        type: string;
        repo?: { name?: string };
        created_at: string;
        payload?: { action?: string; ref_type?: string; commits?: unknown[] };
      }[])
    : [];

  const repositories: GitHubRepository[] = reposRaw.map((repo) => ({
    id: String(repo.id),
    name: repo.name,
    description: repo.description,
    htmlUrl: repo.html_url,
    language: repo.language,
    languageColor: null,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updatedAt: repo.updated_at,
    isFork: repo.fork,
  }));

  const recentEvents: PublicEventActivity[] = eventsRaw
    .slice(0, 8)
    .map((event) => ({
      id: event.id,
      type: event.type,
      repoName: event.repo?.name ?? "",
      createdAt: event.created_at,
      summary: summarizePublicEvent(event),
    }));

  return {
    source: "rest",
    fetchedAt: new Date().toISOString(),
    profile: {
      login: user.login,
      name: user.name,
      avatarUrl: user.avatar_url,
      bio: user.bio,
      location: user.location,
      company: user.company,
      followers: user.followers,
      following: user.following,
      publicRepos: user.public_repos,
      htmlUrl: user.html_url,
    },
    repositories,
    contributionCalendar: null,
    recentEvents,
  };
}

const LANGUAGE_FALLBACK_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "Jupyter Notebook": "#DA5B0B",
  "C++": "#f34b7d",
  C: "#8b949e",
  Java: "#b07219",
  Shell: "#89e051",
  Go: "#00ADD8",
  Rust: "#dea584",
};

export function GitHubActivitySection() {
  const { githubUsername, githubUrl } = portfolioConfig.social;

  const [data, setData] = useState<GitHubTelemetryResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("updated");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All");

  const loadTelemetry = useCallback(
    async (forceRefresh = false) => {
      if (!githubUsername) {
        setLoading(false);
        return;
      }

      if (!forceRefresh) {
        const cached = readCachedTelemetry(githubUsername);
        if (cached) {
          setData(cached);
          setLoading(false);
          setError(null);
          return;
        }
      }

      if (forceRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        let payload: GitHubTelemetryResponse | null = null;
        const apiRes = await fetch(
          `/api/github?username=${encodeURIComponent(githubUsername)}${
            forceRefresh ? "&refresh=1" : ""
          }`
        );

        const contentType = apiRes.headers.get("content-type") ?? "";
        if (apiRes.ok && contentType.includes("application/json")) {
          payload = (await apiRes.json()) as GitHubTelemetryResponse;
        } else if (apiRes.status === 404 || !contentType.includes("application/json")) {
          payload = await fetchDirectPublicGitHub(githubUsername);
        } else {
          const errBody = await apiRes.json().catch(() => null);
          throw new Error(
            (errBody as { error?: string } | null)?.error ??
              `GitHub telemetry request failed (${apiRes.status})`
          );
        }

        if (payload) {
          setData(payload);
          writeCachedTelemetry(githubUsername, payload);
        }
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to reach GitHub right now.";
        setError(message);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [githubUsername]
  );

  useEffect(() => {
    void loadTelemetry(false);
  }, [loadTelemetry]);

  const languageBreakdown = useMemo(() => {
    if (!data) return [];
    const counts = new Map<string, { count: number; color: string }>();
    for (const repo of data.repositories) {
      if (!repo.language) continue;
      const existing = counts.get(repo.language);
      const color =
        repo.languageColor ??
        LANGUAGE_FALLBACK_COLORS[repo.language] ??
        "#39ff14";
      counts.set(repo.language, {
        count: (existing?.count ?? 0) + 1,
        color,
      });
    }
    const total = Array.from(counts.values()).reduce(
      (sum, entry) => sum + entry.count,
      0
    );
    if (total === 0) return [];
    return Array.from(counts.entries())
      .map(([name, info]) => ({
        name,
        count: info.count,
        color: info.color,
        percent: Math.round((info.count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [data]);

  const availableLanguages = useMemo(() => {
    return ["All", ...languageBreakdown.map((item) => item.name)];
  }, [languageBreakdown]);

  const visibleRepos = useMemo(() => {
    if (!data) return [];
    const filtered =
      selectedLanguage === "All"
        ? data.repositories
        : data.repositories.filter((r) => r.language === selectedLanguage);
    return [...filtered]
      .sort((a, b) => {
        if (sortMode === "stars") {
          return b.stars - a.stars || b.updatedAt.localeCompare(a.updatedAt);
        }
        return b.updatedAt.localeCompare(a.updatedAt);
      })
      .slice(0, 6);
  }, [data, selectedLanguage, sortMode]);

  const totalStars = useMemo(() => {
    if (!data) return 0;
    return data.repositories.reduce((sum, repo) => sum + repo.stars, 0);
  }, [data]);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="relative py-24 sm:py-28 border-t border-white/[0.06] bg-section-grid"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div id="github-heading">
            <SectionHeader
              eyebrow="OPEN SOURCE"
              title="GitHub Activity."
              subtitle="Live public repositories and engineering telemetry directly from GitHub."
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:mb-10">
            <button
              type="button"
              onClick={() => void loadTelemetry(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 bg-white/[0.03] text-xs font-mono text-zinc-200 hover:border-lime-400/40 hover:text-lime-300 transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              {refreshing ? "Syncing..." : "Refresh"}
            </button>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-lime-400/35 bg-lime-400/10 text-xs font-mono text-lime-200 hover:bg-lime-400/20 transition-colors"
            >
              @{githubUsername}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <p className="font-mono text-xs sm:text-sm tracking-[0.14em] text-zinc-300 mb-8">
          OPEN SOURCE IS WHERE IDEAS MEET COLLABORATION.
        </p>

        {error && data && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
          >
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-300" />
            <span>
              Could not refresh live GitHub data ({error}). Showing cached
              snapshot from {formatRelativeDate(data.fetchedAt)}.
            </span>
          </div>
        )}

        {loading && !data ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="h-52 rounded-2xl border border-white/[0.08] bg-white/[0.02] animate-pulse" />
            <div className="lg:col-span-2 h-52 rounded-2xl border border-white/[0.08] bg-white/[0.02] animate-pulse" />
          </div>
        ) : error && !data ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#0a0f0d] p-8 text-center">
            <AlertTriangle className="w-6 h-6 text-amber-300 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white">
              Live GitHub telemetry is temporarily unavailable
            </h3>
            <p className="mt-2 text-sm text-zinc-400 max-w-md mx-auto">
              {error} You can still explore repositories directly on GitHub or
              try syncing again.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => void loadTelemetry(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 bg-white/[0.04] text-sm text-zinc-100 hover:border-lime-400/40 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Retry Sync
              </button>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#39ff14] text-[#050807] font-semibold text-sm hover:bg-lime-300 transition-colors"
              >
                Visit GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ) : data ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Profile card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-4 rounded-2xl border border-white/[0.08] bg-[#0a0f0d] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src={data.profile.avatarUrl}
                      alt={`${data.profile.name ?? data.profile.login} GitHub avatar`}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-2xl border border-white/10 object-cover bg-black"
                    />
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-white truncate">
                        {data.profile.name ?? data.profile.login}
                      </h3>
                      <p className="font-mono text-xs text-lime-300/90 truncate">
                        @{data.profile.login}
                      </p>
                      {data.profile.location && (
                        <p className="text-xs text-zinc-400 mt-1 truncate">
                          {data.profile.location}
                        </p>
                      )}
                    </div>
                  </div>
                  {data.profile.bio && (
                    <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                      {data.profile.bio}
                    </p>
                  )}
                </div>

                <dl className="mt-6 pt-5 border-t border-white/[0.07] grid grid-cols-3 gap-3 font-mono tabular-nums">
                  <div>
                    <dt className="text-[11px] text-zinc-400 flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      Repos
                    </dt>
                    <dd className="text-lg font-semibold text-white mt-0.5">
                      {data.profile.publicRepos}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-zinc-400 flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      Followers
                    </dt>
                    <dd className="text-lg font-semibold text-white mt-0.5">
                      {data.profile.followers}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-zinc-400 flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      Stars
                    </dt>
                    <dd className="text-lg font-semibold text-white mt-0.5">
                      {totalStars}
                    </dd>
                  </div>
                </dl>
              </motion.div>

              {/* Contribution calendar OR public REST activity */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: 0.06 }}
                className="lg:col-span-8 rounded-2xl border border-white/[0.08] bg-[#0a0f0d] p-6"
              >
                {data.contributionCalendar ? (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          Yearly Contribution Heatmap
                        </h3>
                        <p className="text-xs font-mono text-zinc-400 mt-0.5 tabular-nums">
                          {data.contributionCalendar.totalContributions} total
                          contributions ·{" "}
                          {data.contributionCalendar.totalCommits} commits ·{" "}
                          {data.contributionCalendar.totalPullRequests} PRs
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-lime-300/90">
                        GraphQL Verified
                      </span>
                    </div>

                    <div className="overflow-x-auto pb-2">
                      <div className="inline-flex gap-1 min-w-max">
                        {data.contributionCalendar.weeks.map((week, wIdx) => (
                          <div key={wIdx} className="flex flex-col gap-1">
                            {week.days.map((day) => (
                              <span
                                key={day.date}
                                title={`${day.date}: ${day.count} contribution${
                                  day.count === 1 ? "" : "s"
                                }`}
                                className={`w-3 h-3 rounded-[3px] ${
                                  CONTRIBUTION_LEVEL_CLASS[day.level]
                                }`}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          Recent Public Activity
                        </h3>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Live events fetched from the public GitHub REST API.
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-zinc-400">
                        Updated {formatRelativeDate(data.fetchedAt)}
                      </span>
                    </div>

                    {data.recentEvents.length > 0 ? (
                      <ul className="divide-y divide-white/[0.06]">
                        {data.recentEvents.slice(0, 5).map((event) => (
                          <li
                            key={event.id}
                            className="py-2.5 flex items-start justify-between gap-4 text-sm"
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              {event.type === "PullRequestEvent" ? (
                                <GitPullRequest className="w-4 h-4 mt-0.5 shrink-0 text-lime-300/80" />
                              ) : event.type === "PushEvent" ? (
                                <GitCommitHorizontal className="w-4 h-4 mt-0.5 shrink-0 text-emerald-300/80" />
                              ) : (
                                <GitBranch className="w-4 h-4 mt-0.5 shrink-0 text-zinc-400" />
                              )}
                              <span className="text-zinc-200 truncate">
                                {event.summary}
                              </span>
                            </div>
                            <span className="font-mono text-xs text-zinc-400 shrink-0 tabular-nums">
                              {formatRelativeDate(event.createdAt)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-zinc-400 py-4">
                        No recent public events were returned by GitHub for this
                        window.
                      </p>
                    )}

                    <p className="mt-4 pt-3 border-t border-white/[0.06] text-xs text-zinc-400">
                      To display the full 52-week contribution heatmap without
                      fabricating counts, add a{" "}
                      <code className="font-mono text-zinc-200">
                        GITHUB_TOKEN
                      </code>{" "}
                      secret on the server.
                    </p>
                  </div>
                )}

                {languageBreakdown.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-white/[0.07]">
                    <div className="flex items-center justify-between text-xs mb-2.5">
                      <span className="font-mono text-zinc-400">
                        Language distribution across fetched repositories
                      </span>
                      <span className="font-mono text-zinc-400 tabular-nums">
                        {data.repositories.length} repos analyzed
                      </span>
                    </div>
                    <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      {languageBreakdown.map((lang) => (
                        <div
                          key={lang.name}
                          title={`${lang.name}: ${lang.percent}%`}
                          className="h-full"
                          style={{
                            width: `${lang.percent}%`,
                            backgroundColor: lang.color,
                          }}
                        />
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-300">
                      {languageBreakdown.map((lang) => (
                        <span
                          key={lang.name}
                          className="inline-flex items-center gap-1.5 font-mono tabular-nums"
                        >
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: lang.color }}
                          />
                          {lang.name}{" "}
                          <span className="text-zinc-400">{lang.percent}%</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Repositories controls */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
              <div
                role="tablist"
                aria-label="Filter repositories by language"
                className="flex flex-wrap items-center gap-1.5"
              >
                {availableLanguages.map((lang) => {
                  const active = selectedLanguage === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedLanguage(lang)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                        active
                          ? "bg-lime-400/15 text-lime-200 border border-lime-400/40"
                          : "text-zinc-400 border border-transparent hover:text-zinc-200 hover:bg-white/[0.04]"
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-zinc-400">Sort:</span>
                <button
                  type="button"
                  onClick={() => setSortMode("updated")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    sortMode === "updated"
                      ? "bg-white/[0.09] text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  Recently Updated
                </button>
                <button
                  type="button"
                  onClick={() => setSortMode("stars")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    sortMode === "stars"
                      ? "bg-white/[0.09] text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  Most Starred
                </button>
              </div>
            </div>

            {/* Repo grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/[0.08] bg-[#0a0f0d] p-5 flex flex-col justify-between hover:border-lime-400/35 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-semibold text-white group-hover:text-lime-200 transition-colors truncate">
                        {repo.name}
                      </h4>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-zinc-500 group-hover:text-lime-300 transition-colors" />
                    </div>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed line-clamp-2 min-h-[2.75rem]">
                      {repo.description ?? "No repository description provided."}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400 tabular-nums">
                    <span className="truncate">
                      {repo.language ?? "Source"}
                      {repo.isFork ? " · Fork" : ""}
                    </span>
                    <span className="inline-flex items-center gap-3 shrink-0">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3.5 h-3.5" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5" />
                        {repo.forks}
                      </span>
                      <span>{formatRelativeDate(repo.updatedAt)}</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
