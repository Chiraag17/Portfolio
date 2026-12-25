import Image from "next/image";
import type { ProjectCaseStudy, ProjectScreenshot } from "@/lib/content";

export function HeroWorkbench() {
  return (
    <div className="fn-hero-workbench" aria-hidden="true">
      <div className="fn-hero-workbench-light" />
      <div className="fn-hero-leaf fn-hero-leaf-water">
        <span>03 / SECURITY</span>
        <div className="fn-hero-water-lines" />
        <strong>Observe the signal.</strong>
      </div>
      <div className="fn-hero-leaf fn-hero-leaf-map">
        <span>02 / SPATIAL</span>
        <div className="fn-hero-map-grid" />
        <strong>Give location context.</strong>
      </div>
      <div className="fn-hero-leaf fn-hero-leaf-workflow">
        <span>FIELD NOTE / 01</span>
        <strong>Ideas become systems.</strong>
        <div className="fn-hero-workflow-line">
          <i>RESEARCH</i><i>DRAFT</i><i>REVIEW</i><i>RELEASE</i>
        </div>
        <small>AI WORKFLOWS · WEB APPLICATIONS · ML EXPLORATION</small>
      </div>
      <div className="fn-hero-workbench-edge">CHIRAAG MUTUPURI / ENGINEERING PRACTICE</div>
    </div>
  );
}

function PrimaryScreenshot({ screenshot }: { screenshot: ProjectScreenshot }) {
  return (
    <figure className="fn-project-screenshot">
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        width={screenshot.width}
        height={screenshot.height}
        sizes="(max-width: 760px) 100vw, 62vw"
      />
      {screenshot.caption && <figcaption>{screenshot.caption}</figcaption>}
    </figure>
  );
}

function BlogFlowVisual({ screenshot }: { screenshot?: ProjectScreenshot }) {
  return (
    <div className="fn-blog-visual">
      <div className="fn-blog-capture">
        <div className="fn-capture-top" aria-hidden="true"><span>PUBLIC DEPLOYMENT</span><span>BLOGFLOW AI / LANDING PAGE</span></div>
        {screenshot ? (
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            sizes="(max-width: 760px) 100vw, 62vw"
          />
        ) : <div className="fn-capture-missing">Public application capture pending</div>}
        <span className="fn-blog-source">01 / CAPTURED PUBLIC PAGE</span>
      </div>
      <div className="fn-blog-system">
        <div className="fn-blog-system-head"><span>01 / STATEFUL PIPELINE</span><strong>From source<br />to sign-off.</strong></div>
        <ol>
          <li><span>01</span><strong>Context &amp; research</strong><small>Website context · Tavily</small></li>
          <li><span>02</span><strong>Draft &amp; audit</strong><small>Gemini · quality checks</small></li>
          <li className="fn-blog-gate"><span>03</span><strong>Human approval</strong><small>Persistent checkpoint</small></li>
          <li><span>04</span><strong>Publish</strong><small>WordPress REST API</small></li>
        </ol>
        <p>Workflow illustration · the capture shows the public landing page, not the authenticated editor.</p>
      </div>
    </div>
  );
}

function RentflixVisual() {
  return (
    <div className="fn-rent-visual" role="img" aria-label="Conceptual spatial integration study connecting the verified React interface, Mapbox GL map layer, Supabase backend, and Stripe payment link. No application screenshot is shown.">
      <div className="fn-rent-map" aria-hidden="true">
        <div className="fn-rent-map-grain" />
        <svg viewBox="0 0 800 550" preserveAspectRatio="xMidYMid slice">
          <path className="fn-rent-street" d="M-30 130 L850 330 M-30 360 L850 115 M140 -20 L370 590 M480 -20 L650 590" />
          <path className="fn-rent-lane" d="M-30 142 L850 342 M-30 372 L850 127 M152 -20 L382 590 M492 -20 L662 590" />
          <path className="fn-rent-block" d="M30 36 166 68 207 169 73 139Z M241 89 392 124 420 193 266 159Z M530 35 683 72 716 174 565 139Z M81 251 235 285 261 354 108 319Z M430 322 599 360 625 432 458 392Z M667 282 782 308 811 405 691 376Z" />
          <path className="fn-rent-route" d="M112 427 C230 390 262 246 382 254 S553 295 699 185" />
          <circle className="fn-rent-location" cx="382" cy="254" r="8" />
          <circle className="fn-rent-location" cx="699" cy="185" r="8" />
        </svg>
        <span className="fn-rent-map-note fn-rent-map-note-one">MAP LAYER</span>
        <span className="fn-rent-map-note fn-rent-map-note-two">SPATIAL CONTEXT</span>
      </div>
      <div className="fn-rent-index" aria-hidden="true">
        <span>02 / INTEGRATION STUDY</span>
        <strong>Where interface<br />meets place.</strong>
        <dl>
          <div><dt>01</dt><dd>React + Vite</dd></div>
          <div><dt>02</dt><dd>Mapbox GL</dd></div>
          <div><dt>03</dt><dd>Supabase</dd></div>
        </dl>
        <small>Conceptual map · no application capture available</small>
      </div>
    </div>
  );
}

function AuvVisual() {
  return (
    <div className="fn-auv-visual" role="img" aria-label="Original conceptual underwater image of an autonomous vehicle with a diagram of the documented communication protection, traffic monitoring, and anomaly detection layers. No measured results are shown.">
      <Image src="/images/projects/auv/underwater-study.webp" alt="" fill sizes="(max-width: 760px) 100vw, 58vw" />
      <div className="fn-auv-visual-shade" aria-hidden="true" />
      <div className="fn-auv-technical" aria-hidden="true">
        <span>03 / LAYERED DEFENSE MODEL</span>
        <div className="fn-auv-technical-list">
          <div><small>01 / LINK</small><strong>Protect messages</strong></div>
          <div><small>02 / TRAFFIC</small><strong>Observe behavior</strong></div>
          <div><small>03 / MODEL</small><strong>Score anomalies</strong></div>
        </div>
      </div>
      <span className="fn-auv-visual-caption">Original conceptual image · no evaluation results</span>
    </div>
  );
}

export function ProjectVisual({ project }: { project: ProjectCaseStudy }) {
  const screenshot = project.screenshots?.find((item) => item.role === "primary");
  switch (project.slug) {
    case "blogflow-ai":
      return <BlogFlowVisual screenshot={screenshot} />;
    case "rentflix":
      return screenshot ? <PrimaryScreenshot screenshot={screenshot} /> : <RentflixVisual />;
    case "auv-network-security":
      return screenshot ? <PrimaryScreenshot screenshot={screenshot} /> : <AuvVisual />;
  }
}
