import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/lib/content";
import { RouteMarker } from "@/components/motion-primitives";

export default function ProjectNotFound() {
  return (
    <main id="main-content" className="not-found-studio page-gutter">
      <RouteMarker mode="other" />
      <span className="nf-code mono">404</span>
      <h1>Project not found</h1>
      <p>
        That case study doesn’t match a published project. Browse the available work below or
        return to the homepage.
      </p>
      <Link className="btn-cobalt link-arrow-w" href="/#work" transitionTypes={["nav-back"]}>
        <ArrowLeft size={16} aria-hidden="true" /> Selected work
      </Link>
      <ul className="nf-list">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="link-arrow-e"
              transitionTypes={["nav-forward"]}
            >
              <span>{project.name}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
