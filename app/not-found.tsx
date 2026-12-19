import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RouteMarker } from "@/components/motion-primitives";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="not-found-page page-gutter">
      <RouteMarker mode="other" />
      <span className="mono not-found-kicker">404 / PAGE NOT FOUND</span>
      <h1>Page not found.</h1>
      <p>
        This address doesn’t exist on the portfolio. Return home to explore selected work,
        expertise, and open-source repositories.
      </p>
      <div className="not-found-links">
        <Link className="text-link" href="/" transitionTypes={["nav-back"]}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
        </Link>
      </div>
    </main>
  );
}
