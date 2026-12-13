import Link from "next/link";
import { portfolioSections } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="site-header page-gutter">
      <Link className="brand" href="#top" aria-label="Chiraag Mutupuri, home">CM<span>.</span></Link>
      <nav aria-label="Main navigation"><ul>{portfolioSections.map((label) => <li key={label}><Link href={`#${label.toLowerCase()}`}>{label}</Link></li>)}</ul></nav>
      <a className="availability" href="mailto:hello@chiraagmutupuri.com"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</a>
    </header>
  );
}
