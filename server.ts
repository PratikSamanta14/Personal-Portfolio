import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

const GITHUB_LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "C++": "#f34b7d",
  C: "#555555",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "Jupyter Notebook": "#DA5B0B",
  Circom: "#a78bfa",
  Solidity: "#AA6746",
  Shell: "#89e051",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
};

const GRAPHQL_QUERY = `
  query($username: String!) {
    user(login: $username) {
      login
      name
      avatarUrl
      bio
      location
      company
      url
      followers { totalCount }
      following { totalCount }
      repositories(
        first: 30
        privacy: PUBLIC
        ownerAffiliations: OWNER
        orderBy: { field: UPDATED_AT, direction: DESC }
      ) {
        totalCount
        nodes {
          id
          name
          description
          url
          isFork
          stargazerCount
          forkCount
          updatedAt
          primaryLanguage {
            name
            color
          }
        }
      }
      contributionsCollection {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

function mapGraphQLLevel(level: string): 0 | 1 | 2 | 3 | 4 {
  switch (level) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

function summarizeRestEvent(event: {
  type?: string;
  payload?: { size?: number; action?: string; ref_type?: string };
}): string {
  switch (event.type) {
    case "PushEvent": {
      const commits = event.payload?.size;
      return commits
        ? `Pushed ${commits} commit${commits > 1 ? "s" : ""}`
        : "Pushed commits";
    }
    case "PullRequestEvent":
      return `${event.payload?.action ?? "Updated"} pull request`;
    case "IssuesEvent":
      return `${event.payload?.action ?? "Updated"} issue`;
    case "CreateEvent":
      return `Created ${event.payload?.ref_type ?? "branch or repo"}`;
    case "WatchEvent":
      return "Starred repository";
    case "ForkEvent":
      return "Forked repository";
    default:
      return (event.type || "Activity").replace(/Event$/, "");
  }
}

interface CacheEntry {
  timestamp: number;
  data: unknown;
}

const githubCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 30 * 60 * 1000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  // GitHub telemetry endpoint with 30-minute in-memory cache
  app.get("/api/github", async (req, res) => {
    const rawUsername =
      typeof req.query.username === "string" ? req.query.username.trim() : "";
    const username = /^[a-zA-Z0-9-]{1,39}$/.test(rawUsername)
      ? rawUsername
      : "PratikSamanta14";
    const bypassCache = req.query.refresh === "1";

    if (!bypassCache) {
      const cached = githubCache.get(username.toLowerCase());
      if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
        res.setHeader(
          "Cache-Control",
          "public, max-age=300, s-maxage=1800, stale-while-revalidate=3600"
        );
        return res.json(cached.data);
      }
    }

    const token = process.env.GITHUB_TOKEN;

    try {
      // 1. Authenticated GraphQL path for full 52-week contribution heatmap
      if (token) {
        const gqlRes = await fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "User-Agent": "PratikSamanta-Portfolio",
          },
          body: JSON.stringify({
            query: GRAPHQL_QUERY,
            variables: { username },
          }),
        });

        if (gqlRes.ok) {
          const json = (await gqlRes.json()) as {
            data?: {
              user?: {
                login: string;
                name: string | null;
                avatarUrl: string;
                bio: string | null;
                location: string | null;
                company: string | null;
                url: string;
                followers?: { totalCount: number };
                following?: { totalCount: number };
                repositories?: {
                  totalCount: number;
                  nodes?: Array<{
                    id: string;
                    name: string;
                    description: string | null;
                    url: string;
                    isFork: boolean;
                    stargazerCount: number;
                    forkCount: number;
                    updatedAt: string;
                    primaryLanguage: { name: string; color: string | null } | null;
                  }>;
                };
                contributionsCollection?: {
                  totalCommitContributions?: number;
                  totalPullRequestContributions?: number;
                  totalIssueContributions?: number;
                  contributionCalendar?: {
                    totalContributions: number;
                    weeks?: Array<{
                      contributionDays: Array<{
                        date: string;
                        contributionCount: number;
                        contributionLevel: string;
                      }>;
                    }>;
                  };
                };
              };
            };
          };

          const user = json?.data?.user;
          if (user) {
            const repositories = (user.repositories?.nodes ?? []).map((repo) => ({
              id: repo.id,
              name: repo.name,
              description: repo.description,
              htmlUrl: repo.url,
              language: repo.primaryLanguage?.name ?? null,
              languageColor:
                repo.primaryLanguage?.color ??
                (repo.primaryLanguage?.name
                  ? GITHUB_LANGUAGE_COLORS[repo.primaryLanguage.name] ?? "#a3e635"
                  : null),
              stars: repo.stargazerCount,
              forks: repo.forkCount,
              updatedAt: repo.updatedAt,
              isFork: repo.isFork,
            }));

            const cal = user.contributionsCollection?.contributionCalendar;
            const payload = {
              source: "graphql",
              fetchedAt: new Date().toISOString(),
              profile: {
                login: user.login,
                name: user.name,
                avatarUrl: user.avatarUrl,
                bio: user.bio,
                location: user.location,
                company: user.company,
                followers: user.followers?.totalCount ?? 0,
                following: user.following?.totalCount ?? 0,
                publicRepos: user.repositories?.totalCount ?? repositories.length,
                htmlUrl: user.url,
              },
              repositories,
              contributionCalendar: cal
                ? {
                    totalContributions: cal.totalContributions,
                    totalCommits:
                      user.contributionsCollection?.totalCommitContributions ?? 0,
                    totalPullRequests:
                      user.contributionsCollection
                        ?.totalPullRequestContributions ?? 0,
                    totalIssues:
                      user.contributionsCollection?.totalIssueContributions ?? 0,
                    weeks: (cal.weeks ?? []).map((week) => ({
                      days: week.contributionDays.map((d) => ({
                        date: d.date,
                        count: d.contributionCount,
                        level: mapGraphQLLevel(d.contributionLevel),
                      })),
                    })),
                  }
                : null,
              recentEvents: [],
            };

            githubCache.set(username.toLowerCase(), {
              timestamp: Date.now(),
              data: payload,
            });

            res.setHeader(
              "Cache-Control",
              "public, max-age=300, s-maxage=1800, stale-while-revalidate=3600"
            );
            return res.json(payload);
          }
        }
      }

      // 2. Public GitHub REST API path (no token required)
      const restHeaders: Record<string, string> = {
        Accept: "application/vnd.github+json",
        "User-Agent": "PratikSamanta-Portfolio",
      };

      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
          headers: restHeaders,
        }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(
            username
          )}/repos?sort=updated&per_page=30&type=owner`,
          { headers: restHeaders }
        ),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(
            username
          )}/events/public?per_page=15`,
          { headers: restHeaders }
        ),
      ]);

      if (!userRes.ok) {
        const rateRemaining = userRes.headers.get("x-ratelimit-remaining");
        const message =
          rateRemaining === "0"
            ? "GitHub public API rate limit reached. Try again shortly or configure GITHUB_TOKEN."
            : `Unable to load GitHub profile for ${username} (HTTP ${userRes.status}).`;
        return res.status(userRes.status).json({ error: message });
      }

      const userJson = (await userRes.json()) as Record<string, unknown>;
      const reposJson = reposRes.ok ? ((await reposRes.json()) as unknown[]) : [];
      const eventsJson = eventsRes.ok ? ((await eventsRes.json()) as unknown[]) : [];

      const repositories = Array.isArray(reposJson)
        ? reposJson.map((r) => {
            const repo = r as Record<string, unknown>;
            const language =
              typeof repo.language === "string" ? repo.language : null;
            return {
              id: String(repo.id),
              name: String(repo.name ?? ""),
              description:
                typeof repo.description === "string" ? repo.description : null,
              htmlUrl: String(repo.html_url ?? ""),
              language,
              languageColor: language
                ? GITHUB_LANGUAGE_COLORS[language] ?? "#a3e635"
                : null,
              stars: Number(repo.stargazers_count ?? 0),
              forks: Number(repo.forks_count ?? 0),
              updatedAt: String(repo.updated_at ?? new Date().toISOString()),
              isFork: Boolean(repo.fork),
            };
          })
        : [];

      const recentEvents = Array.isArray(eventsJson)
        ? eventsJson.slice(0, 8).map((e) => {
            const ev = e as {
              id?: string | number;
              type?: string;
              repo?: { name?: string };
              created_at?: string;
              payload?: { size?: number; action?: string; ref_type?: string };
            };
            return {
              id: String(ev.id ?? Math.random()),
              type: String(ev.type ?? "Activity"),
              repoName: String(ev.repo?.name ?? ""),
              createdAt: String(ev.created_at ?? new Date().toISOString()),
              summary: summarizeRestEvent(ev),
            };
          })
        : [];

      const payload = {
        source: "rest",
        fetchedAt: new Date().toISOString(),
        profile: {
          login: String(userJson.login ?? username),
          name: typeof userJson.name === "string" ? userJson.name : null,
          avatarUrl: String(userJson.avatar_url ?? ""),
          bio: typeof userJson.bio === "string" ? userJson.bio : null,
          location:
            typeof userJson.location === "string" ? userJson.location : null,
          company:
            typeof userJson.company === "string" ? userJson.company : null,
          followers: Number(userJson.followers ?? 0),
          following: Number(userJson.following ?? 0),
          publicRepos: Number(userJson.public_repos ?? repositories.length),
          htmlUrl: String(
            userJson.html_url ?? `https://github.com/${username}`
          ),
        },
        repositories,
        contributionCalendar: null,
        recentEvents,
      };

      githubCache.set(username.toLowerCase(), {
        timestamp: Date.now(),
        data: payload,
      });

      res.setHeader(
        "Cache-Control",
        "public, max-age=300, s-maxage=1800, stale-while-revalidate=3600"
      );
      return res.json(payload);
    } catch {
      return res
        .status(500)
        .json({ error: "Failed to fetch GitHub telemetry." });
    }
  });

  // Real contact delivery endpoint (no fake success submissions)
  app.post("/api/contact", async (req, res) => {
    try {
      const body = (req.body ?? {}) as {
        name?: string;
        email?: string;
        subject?: string;
        message?: string;
        website?: string;
      };

      // Silent honeypot drop for bots
      if (typeof body.website === "string" && body.website.trim().length > 0) {
        return res.status(200).json({ ok: true });
      }

      const name = typeof body.name === "string" ? body.name.trim() : "";
      const email = typeof body.email === "string" ? body.email.trim() : "";
      const subject =
        typeof body.subject === "string" ? body.subject.trim() : "";
      const message =
        typeof body.message === "string" ? body.message.trim() : "";

      if (name.length < 2 || name.length > 100) {
        return res
          .status(400)
          .json({ error: "Please enter your name (2–100 characters)." });
      }
      if (!EMAIL_REGEX.test(email) || email.length > 160) {
        return res
          .status(400)
          .json({ error: "Please enter a valid email address." });
      }
      if (subject.length < 2 || subject.length > 160) {
        return res
          .status(400)
          .json({ error: "Please provide a clear subject (2–160 characters)." });
      }
      if (message.length < 10 || message.length > 5000) {
        return res
          .status(400)
          .json({ error: "Message must be between 10 and 5000 characters." });
      }

      const resendApiKey = process.env.RESEND_API_KEY;
      const contactToEmail = process.env.CONTACT_TO_EMAIL;
      const contactFromEmail =
        process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

      if (resendApiKey && contactToEmail) {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: contactFromEmail,
            to: [contactToEmail],
            reply_to: email,
            subject: `[Portfolio] ${subject}`,
            text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
          }),
        });

        if (!resendRes.ok) {
          console.error(
            `[contact] Resend rejected the message (HTTP ${resendRes.status}):`,
            await resendRes.text().catch(() => "")
          );
          return res
            .status(502)
            .json({ error: `Email delivery failed (HTTP ${resendRes.status}).` });
        }

        return res.status(200).json({
          ok: true,
          provider: "resend",
          deliveredAt: new Date().toISOString(),
        });
      }

      const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
      if (webhookUrl) {
        const hookRes = await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, subject, message }),
        });

        if (!hookRes.ok) {
          return res.status(502).json({
            error: `Upstream form service returned HTTP ${hookRes.status}.`,
          });
        }

        return res.status(200).json({
          ok: true,
          provider: "webhook",
          deliveredAt: new Date().toISOString(),
        });
      }

      console.error(
        "[contact] Not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL, or CONTACT_WEBHOOK_URL."
      );
      return res.status(503).json({
        code: "SERVICE_UNCONFIGURED",
        error:
          "Form delivery backend is not configured yet. Add RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL to your environment secrets.",
      });
    } catch {
      return res.status(400).json({ error: "Invalid request payload." });
    }
  });

  // Frontend middleware (Vite in dev, static dist in prod)
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(import.meta.dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.resolve(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
