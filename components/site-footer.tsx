import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteMeta } from "@/lib/content";
import { SignatureMark } from "@/components/ink-artwork";

export function SiteFooter() {
  return (
    <footer className="site-footer page-gutter">
      <Link className="brand" href="/#top" aria-label={`${siteMeta.name}, back to top`}>
        <SignatureMark className="brand-signature" />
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
