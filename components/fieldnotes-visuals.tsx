import Image from "next/image";
import type { ProjectCaseStudy, ProjectSlug } from "@/lib/content";

export function HeroInstrument() {
  return (
    <div className="fn-instrument" aria-hidden="true">
      <div className="fn-instrument-orbit" />
      <div className="fn-instrument-center" />
      <div className="fn-instrument-axis" />
      <span className="fn-instrument-label fn-instrument-label-one">01 / OBSERVE</span>
      <span className="fn-instrument-label fn-instrument-label-two">A STUDY IN SIGNAL &amp; STRUCTURE</span>
    </div>
  );
}

function BlogFlowVisual() {
  return (
    <div className="fn-blog-art" aria-label="Illustrative diagram of the documented BlogFlow research, writing, quality, approval and publishing stages" role="img">
      <div className="fn-blog-stages" aria-hidden="true">
        <span>RESEARCH</span><span>WRITE</span><span>QUALITY</span><span>APPROVAL</span><span>PUBLISH</span>
      </div>
      <div className="fn-blog-sheet fn-blog-sheet-back" aria-hidden="true" />
      <div className="fn-blog-sheet fn-blog-sheet-front" aria-hidden="true">
        <span>WORKFLOW / CONCEPT DIAGRAM</span>
        <strong>Draft → review<br />→ release</strong>
        <div className="fn-blog-lines" />
        <small>HUMAN APPROVAL GATE</small>
      </div>
      <span className="fn-visual-caption">ILLUSTRATIVE DIAGRAM · NO APP SCREENSHOT</span>
    </div>
  );
}

function RentflixVisual() {
  return (
    <div className="fn-rent-art" aria-label="Conceptual map illustration for RENTFLIX rental discovery; this is not an application screenshot" role="img">
      <div className="fn-rent-streets" aria-hidden="true" />
      <div className="fn-rent-search" aria-hidden="true">⌕ <span>Explore a neighborhood</span></div>
      <div className="fn-rent-pin fn-rent-pin-one" aria-hidden="true" />
      <div className="fn-rent-pin fn-rent-pin-two" aria-hidden="true" />
      <div className="fn-rent-pin fn-rent-pin-three" aria-hidden="true" />
      <span className="fn-visual-caption">SPATIAL DISCOVERY STUDY · NOT AN APP SCREENSHOT</span>
    </div>
  );
}

function AuvVisual() {
  return (
    <div className="fn-auv-art" aria-label="Conceptual underwater signal field with three documented security layers; no research results are shown" role="img">
      <div className="fn-auv-depth fn-auv-depth-one" aria-hidden="true" />
      <div className="fn-auv-depth fn-auv-depth-two" aria-hidden="true" />
      <div className="fn-auv-depth fn-auv-depth-three" aria-hidden="true" />
      <div className="fn-auv-pulse" aria-hidden="true" />
      <div className="fn-auv-layers" aria-hidden="true"><span>ENCRYPTION</span><span>MONITORING</span><span>ANOMALY DETECTION</span></div>
      <span className="fn-visual-caption">CONCEPT DIAGRAM · RESEARCH RESULTS PENDING</span>
    </div>
  );
}

export function ProjectVisual({ project }: { project: ProjectCaseStudy }) {
  const screenshot = project.screenshots?.[0];
  if (screenshot) {
    return (
      <figure className="fn-project-screenshot">
        <Image src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} sizes="(max-width: 760px) 100vw, 60vw" />
        {screenshot.caption ? <figcaption>{screenshot.caption}</figcaption> : null}
      </figure>
    );
  }
  const visuals: Record<ProjectSlug, React.ReactNode> = {
    "blogflow-ai": <BlogFlowVisual />,
    rentflix: <RentflixVisual />,
    "auv-network-security": <AuvVisual />,
  };
  return visuals[project.slug];
}
