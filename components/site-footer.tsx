import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteMeta } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer page-gutter">
      <Link className="brand" href="/#top" aria-label={`${siteMeta.monogram}. ${siteMeta.name}, back to top`}>
        <span className="brand-monogram" aria-hidden="true">CM<span>.</span></span>
        <span className="brand-wordmark">{siteMeta.name}</span>
      </Link>
      <a
        className="footer-link link-arrow-ne"
        href={siteMeta.githubProfileUrl}
        target="_blank"
        rel="noreferrer"
      >
        github.com/{siteMeta.githubUsername} <ArrowUpRight size={13} aria-hidden="true" />
      </a>
      <span className="footer-copy">© 2026 {siteMeta.name}</span>
    </footer>
  );
}
