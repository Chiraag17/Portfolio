import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getGitHubRepositories } from "@/lib/github";
import { siteMeta } from "@/lib/content";

export async function GitHubRepos() {
  const result = await getGitHubRepositories();

  if (result.status !== "ok" || result.repositories.length === 0) {
    return (
      <div className="github-fallback-card">
        <p>
          {result.status === "rate-limited"
            ? "Live repository metadata is paused by GitHub rate limits."
            : "Live repository metadata is temporarily offline."}
        </p>
        <a
          className="text-link-light link-arrow-ne"
          href={siteMeta.githubProfileUrl}
          target="_blank"
          rel="noreferrer"
        >
          Browse @{siteMeta.githubUsername} on GitHub <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <ul
      className="github-grid"
      aria-label={`Selected public repositories from ${siteMeta.githubUsername}`}
    >
      {result.repositories.map((repo) => (
        <li className="github-card" key={repo.id}>
          <div className="github-card-head">
            <a
              className="github-repo-name link-arrow-ne"
              href={repo.htmlUrl}
              target="_blank"
              rel="noreferrer"
            >
              {repo.name}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            {repo.language ? (
              <span className="github-lang mono">
                <span className="github-lang-dot" aria-hidden="true" />
                {repo.language}
              </span>
            ) : null}
          </div>

          {repo.description ? (
            <p className="github-repo-description">{repo.description}</p>
          ) : null}

          <div className="github-card-foot">
            {repo.updatedLabel ? (
              <span className="github-updated mono">Updated {repo.updatedLabel}</span>
            ) : (
              <span />
            )}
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
          </div>
        </li>
      ))}
    </ul>
  );
}
