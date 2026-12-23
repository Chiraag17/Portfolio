import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RouteMarker } from "@/components/motion-primitives";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-studio page-gutter">
      <RouteMarker mode="other" />
      <span className="nf-code mono">404</span>
      <h1>Page not found</h1>
      <p>
        This address doesn’t exist on the portfolio. Return home to explore selected work and
        open-source repositories.
      </p>
      <Link className="btn-cobalt link-arrow-w" href="/" transitionTypes={["nav-back"]}>
        <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
      </Link>
    </main>
  );
}
