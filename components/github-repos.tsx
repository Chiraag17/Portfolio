import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getGitHubRepositories } from "@/lib/github";
import { siteMeta } from "@/lib/content";

export async function GitHubRepos() {
  const result = await getGitHubRepositories();

  if (result.status !== "ok" || result.repositories.length === 0) {
    return (
      <p className="github-fallback mono">
        {result.status === "rate-limited"
          ? "GitHub API rate limit reached — browse public repositories directly on GitHub."
          : "Live repository metadata is currently unavailable — browse public repositories directly on GitHub."}
      </p>
    );
  }

  return (
    <ul className="github-repo-list" aria-label={`Selected public repositories from ${siteMeta.githubUsername}`}>
      {result.repositories.map((repo) => (
        <li className="github-repo-row" key={repo.id}>
          <div className="github-repo-main">
            <a
              className="github-repo-name link-arrow-ne"
              href={repo.htmlUrl}
              target="_blank"
              rel="noreferrer"
            >
              {repo.name}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            {repo.description ? (
              <p className="github-repo-description">{repo.description}</p>
            ) : null}
          </div>
          <div className="github-repo-meta mono">
            {repo.language ? <span>{repo.language}</span> : null}
            {repo.updatedLabel ? <span>Updated {repo.updatedLabel}</span> : null}
          </div>
          <div className="github-repo-links">
            {repo.caseStudySlug ? (
              <Link
                className="repo-inline-link link-arrow-e"
                href={`/projects/${repo.caseStudySlug}`}
                transitionTypes={["nav-forward"]}
              >
                Case study <ArrowRight size={13} aria-hidden="true" />
              </Link>
            ) : null}
            {repo.homepage ? (
              <a
                className="repo-inline-link link-arrow-ne"
                href={repo.homepage}
                target="_blank"
                rel="noreferrer"
              >
                Live <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
