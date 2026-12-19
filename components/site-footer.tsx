import Link from "next/link";
import { siteMeta } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer page-gutter">
      <Link className="brand" href="/#top" aria-label={`${siteMeta.monogram}. ${siteMeta.name}, back to top`}>
        {siteMeta.monogram}
        <span>.</span>
      </Link>
      <p>Designed with intention. Built to keep learning.</p>
      <span className="mono">© 2026 {siteMeta.name.toUpperCase()}</span>
    </footer>
  );
}
