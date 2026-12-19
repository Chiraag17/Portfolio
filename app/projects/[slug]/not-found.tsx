import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/lib/content";
import { RouteMarker } from "@/components/motion-primitives";

export default function ProjectNotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="not-found-page page-gutter">
      <RouteMarker mode="other" />
      <span className="mono not-found-kicker">404 / CASE STUDY NOT FOUND</span>
      <h1>That project isn’t here.</h1>
      <p>
        The requested case study slug doesn’t match a published project in this portfolio. Browse
        the available case studies below or return to the homepage.
      </p>
      <div className="not-found-links">
        <Link className="text-link" href="/#work" transitionTypes={["nav-back"]}>
          <ArrowLeft size={16} aria-hidden="true" /> Return to selected work
        </Link>
      </div>
      <ul className="not-found-list">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} transitionTypes={["nav-forward"]}>
              <span className="mono">{project.number}</span>
              <span>{project.name}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
