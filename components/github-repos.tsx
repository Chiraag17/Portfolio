import Link from "next/link";
import { Fragment } from "react";
import { ArrowUpRight } from "lucide-react";
import { getGitHubRepositories } from "@/lib/github";
import { siteMeta } from "@/lib/content";

export async function GitHubRepos() {
  const result = await getGitHubRepositories();
  if (result.status !== "ok" || result.repositories.length === 0) {
    return <div className="fn-repo-fallback"><p>{result.status === "rate-limited" ? "Live repository metadata is paused by GitHub rate limits." : "Live repository metadata is temporarily offline."}</p><a className="fn-underline-link" href={siteMeta.githubProfileUrl} target="_blank" rel="noreferrer">Browse GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></div>;
  }
  return <ol className="fn-repo-list" aria-label={`Selected public repositories from ${siteMeta.githubUsername}`}>
    {result.repositories.map((repo) => <li key={repo.id}><div className="fn-repo-main"><a href={repo.htmlUrl} target="_blank" rel="noreferrer"><span>{repo.name.split(/(?<=[_-])/).map((part, index) => <Fragment key={index}>{part}<wbr /></Fragment>)}</span> <ArrowUpRight size={17} aria-hidden="true" /></a>{repo.description && <p>{repo.description}</p>}</div><span className="fn-repo-language">{repo.language ?? "Repository"}{repo.updatedLabel && <small>Updated {repo.updatedLabel}</small>}</span><div className="fn-repo-extra">{repo.caseStudySlug && <Link href={`/projects/${repo.caseStudySlug}`}>Case study ↗</Link>}{repo.homepage && <a href={repo.homepage} target="_blank" rel="noreferrer">Live ↗</a>}</div></li>)}
  </ol>;
}
