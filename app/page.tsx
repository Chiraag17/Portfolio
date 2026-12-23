import Image from "next/image";
import { Suspense, ViewTransition } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { projects, expertise, education, contact, siteMeta } from "@/lib/content";
import { getResumeStatus } from "@/lib/resume";
import { getPortraitStatus } from "@/lib/portrait";
import { InkHeroArtwork } from "@/components/ink-artwork";
import { InkInteraction } from "@/components/ink-interaction";
import { ProjectScrollGallery } from "@/components/project-scroll-gallery";
import { CapabilityExplorer } from "@/components/capability-explorer";
import { GitHubRepos } from "@/components/github-repos";
import { SurfaceMeshAccent } from "@/components/studio-ribbon-fallback";
import { MaskHeading, MaskLine, Reveal, RouteMarker } from "@/components/motion-primitives";

export default function Home() {
  const resume = getResumeStatus();
  const portrait = getPortraitStatus();

  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      <main className="studio-main">
        <RouteMarker mode="home" />

        {/* Hero: Interactive Creative Canvas — original expressive calligraphy */}
        <section className="hero-canvas page-gutter" id="top" aria-labelledby="hero-title">
          <div className="hero-canvas-copy">
            <p className="hero-canvas-role">Computer Science · AI &amp; Machine Learning</p>
            <h1 id="hero-title">
              Chiraag <span>Mutupuri</span>
            </h1>
            <p className="hero-canvas-lead">
              Building intelligent systems, resilient web software, and expressive interfaces where
              engineering meets visual craft.
            </p>
            <div className="hero-canvas-actions">
              <a className="canvas-btn-primary link-arrow-e" href="#work">
                Explore work <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                className="canvas-btn-secondary link-arrow-ne"
                href={contact.email ? `mailto:${contact.email}` : siteMeta.githubProfileUrl}
                target={contact.email ? undefined : "_blank"}
                rel={contact.email ? undefined : "noreferrer"}
              >
                {contact.email ? "Get in touch" : "GitHub"}{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              {resume.available ? (
                <a
                  className="canvas-resume-link link-arrow-s"
                  href={resume.href}
                  download="Chiraag-Mutupuri-Resume.pdf"
                >
                  Résumé <Download size={13} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <div
            className="hero-canvas-art"
            role="img"
            aria-label="Expressive sweeping ink calligraphy strokes with delicate dry-brush texture and fine cobalt threads"
          >
            <InkInteraction>
              <InkHeroArtwork />
            </InkInteraction>
          </div>

          <div className="hero-scroll-cue" aria-hidden="true">
            <span className="hero-scroll-thread" />
            <span className="hero-scroll-label mono">Scroll</span>
          </div>
        </section>

        {/* Scroll-linked spatial project gallery (desktop sticky stage, stacked mobile) */}
        <ProjectScrollGallery projects={projects} />

        {/* INTERACTIVE CAPABILITY EXPLORER — Periwinkle canvas */}
        <section className="capabilities-band page-gutter" id="expertise" aria-label="Capabilities">
          <CapabilityExplorer groups={expertise} />
        </section>

        {/* ABOUT — Porcelain canvas with optional portrait slot */}
        <section className="about-band page-gutter" id="about" aria-labelledby="about-heading">
          <div className="about-grid">
            <Reveal className="about-visual-col" variant="scale">
              {portrait.available ? (
                <div className="about-portrait-frame">
                  <Image
                    src={portrait.src}
                    alt={`${siteMeta.name}`}
                    width={640}
                    height={800}
                    sizes="(max-width: 760px) 100vw, 420px"
                  />
                </div>
              ) : (
                <div className="about-monogram-plate" aria-hidden="true">
                  <SurfaceMeshAccent className="plate-mesh" />
                  <span className="plate-monogram">{siteMeta.monogram}</span>
                  <span className="plate-caption mono">AI / SOFTWARE</span>
                </div>
              )}
            </Reveal>

            <div className="about-copy-col">
              <MaskHeading as="h2" id="about-heading">
                <MaskLine>About</MaskLine>
              </MaskHeading>
              <p className="about-lead">
                I’m Chiraag Mutupuri, a computer science undergraduate focused on artificial
                intelligence and machine learning.
              </p>
              <p className="about-body">
                I enjoy working across the full stack where applied intelligence meets clear
                interfaces—from stateful LangGraph workflows and database-backed web apps to
                exploratory anomaly detection in constrained network environments.
              </p>

              <dl className="about-facts">
                <div>
                  <dt>Focus</dt>
                  <dd>{education.program}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{education.status}</dd>
                </div>
                {education.institution ? (
                  <div>
                    <dt>Institution</dt>
                    <dd>{education.institution}</dd>
                  </div>
                ) : null}
                {education.duration ? (
                  <div>
                    <dt>Duration</dt>
                    <dd>{education.duration}</dd>
                  </div>
                ) : null}
              </dl>

              {resume.available ? (
                <div className="about-actions">
                  <a
                    className="btn-cobalt-sm link-arrow-ne"
                    href={resume.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View résumé <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    className="text-link-dark link-arrow-s"
                    href={resume.href}
                    download="Chiraag-Mutupuri-Resume.pdf"
                  >
                    Download PDF <Download size={13} aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* OPEN SOURCE & CLOSING — Graphite canvas */}
        <section className="opensource-band page-gutter" id="github" aria-labelledby="github-heading">
          <div className="opensource-head">
            <div>
              <MaskHeading as="h2" id="github-heading">
                <MaskLine>Open source</MaskLine>
              </MaskHeading>
              <p className="opensource-intro">
                Selected public repositories from GitHub (@{siteMeta.githubUsername}).
              </p>
            </div>
            <a
              className="btn-ghost-light link-arrow-ne"
              href={siteMeta.githubProfileUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <Suspense
            fallback={<p className="github-loading mono">Loading repositories…</p>}
          >
            <GitHubRepos />
          </Suspense>
        </section>

        <section className="closing-band page-gutter" id="contact" aria-labelledby="closing-heading">
          <SurfaceMeshAccent className="closing-mesh" />
          <div className="closing-content">
            <MaskHeading as="h2" id="closing-heading">
              <MaskLine>Built to keep</MaskLine>
              <MaskLine delayMs={80}>learning.</MaskLine>
            </MaskHeading>
            <p>
              {contact.email
                ? "Reach out directly or browse recent experiments on GitHub."
                : "Follow new builds, repositories, and technical experiments on GitHub."}
            </p>
            <div className="hero-cta-row">
              {contact.email ? (
                <a className="btn-cobalt link-arrow-ne" href={`mailto:${contact.email}`}>
                  {contact.email} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <a
                  className="btn-cobalt link-arrow-ne"
                  href={siteMeta.githubProfileUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore GitHub <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              <a className="btn-ghost-light link-arrow-e" href="#work">
                Revisit work <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </ViewTransition>
  );
}
