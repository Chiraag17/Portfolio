import { cacheLife, cacheTag } from "next/cache";
import {
  curatedGitHubRepos,
  excludedGitHubRepos,
  repoToProjectSlug,
  siteMeta,
  type ProjectSlug,
} from "@/lib/content";

export type GitHubRepository = {
  id: number;
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  homepage: string | null;
  updatedLabel: string;
  pushedAt: string;
  caseStudySlug: ProjectSlug | null;
};

export type GitHubReposResult = {
  status: "ok" | "rate-limited" | "unavailable";
  repositories: GitHubRepository[];
};

type RawGitHubRepo = {
  id?: unknown;
  name?: unknown;
  html_url?: unknown;
  description?: unknown;
  language?: unknown;
  homepage?: unknown;
  pushed_at?: unknown;
  fork?: unknown;
  archived?: unknown;
  private?: unknown;
};

const UTC_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function formatUtcMonthYear(iso: string): string {
  const match = /^(\d{4})-(\d{2})-/.exec(iso);
  if (!match) return "";
  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  const month = UTC_MONTHS[monthIndex];
  return month ? `${month} ${year}` : year;
}

function sanitizeHttpUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

function isValidRawRepo(item: unknown): item is RawGitHubRepo {
  return Boolean(item && typeof item === "object");
}

function selectRepositories(rawItems: RawGitHubRepo[]): GitHubRepository[] {
  const curatedRank = new Map<string, number>(
    curatedGitHubRepos.map((repoName, index) => [repoName.toLowerCase(), index]),
  );

  const eligible = rawItems.filter((repo) => {
    if (repo.fork === true || repo.archived === true || repo.private === true) {
      return false;
    }
    if (typeof repo.name !== "string" || typeof repo.html_url !== "string") {
      return false;
    }
    if (excludedGitHubRepos.has(repo.name)) {
      return false;
    }
    return true;
  });

  const sorted = [...eligible].sort((a, b) => {
    const nameA = String(a.name).toLowerCase();
    const nameB = String(b.name).toLowerCase();
    const rankA = curatedRank.get(nameA);
    const rankB = curatedRank.get(nameB);

    if (rankA !== undefined && rankB !== undefined) return rankA - rankB;
    if (rankA !== undefined) return -1;
    if (rankB !== undefined) return 1;

    const timeA = typeof a.pushed_at === "string" ? a.pushed_at : "";
    const timeB = typeof b.pushed_at === "string" ? b.pushed_at : "";
    return timeB.localeCompare(timeA);
  });

  return sorted.slice(0, 6).map((repo) => {
    const name = String(repo.name);
    const pushedAt = typeof repo.pushed_at === "string" ? repo.pushed_at : "";
    const description =
      typeof repo.description === "string" && repo.description.trim().length > 0
        ? repo.description.trim()
        : null;
    const language =
      typeof repo.language === "string" && repo.language.trim().length > 0
        ? repo.language.trim()
        : null;

    return {
      id: typeof repo.id === "number" ? repo.id : name.length,
      name,
      htmlUrl: sanitizeHttpUrl(repo.html_url) ?? siteMeta.githubProfileUrl,
      description,
      language,
      homepage: sanitizeHttpUrl(repo.homepage),
      updatedLabel: formatUtcMonthYear(pushedAt),
      pushedAt,
      caseStudySlug: repoToProjectSlug[name] ?? null,
    };
  });
}

export async function getGitHubRepositories(): Promise<GitHubReposResult> {
  "use cache";
  cacheTag("github-repos");

  const endpoint = `https://api.github.com/users/${encodeURIComponent(
    siteMeta.githubUsername,
  )}/repos?per_page=100&sort=updated`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "chiraag-portfolio",
      },
      signal: AbortSignal.timeout(6000),
    });

    if (response.status === 403 || response.status === 429) {
      cacheLife("minutes");
      return { status: "rate-limited", repositories: [] };
    }

    if (!response.ok) {
      cacheLife("minutes");
      return { status: "unavailable", repositories: [] };
    }

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      cacheLife("minutes");
      return { status: "unavailable", repositories: [] };
    }

    const repositories = selectRepositories(payload.filter(isValidRawRepo));
    cacheLife("hours");
    return { status: "ok", repositories };
  } catch {
    cacheLife("minutes");
    return { status: "unavailable", repositories: [] };
  }
}
