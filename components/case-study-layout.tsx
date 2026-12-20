import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/lib/content";
import { ProjectArtwork } from "@/components/project-artwork";
import { ArchitectureDiagramView } from "@/components/architecture-diagram";
import { MaskHeading, MaskLine, Reveal, RouteMarker } from "@/components/motion-primitives";

type CaseStudyLayoutProps = {
  project: ProjectCaseStudy;
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
};

export function CaseStudyLayout({
  project,
  previous,
  next,
}: CaseStudyLayoutProps) {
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
      <main className="case-study-studio">
        <RouteMarker mode="project" />

        {/* Case study dark hero */}
        <section className="cs-hero page-gutter" aria-labelledby="case-study-title">
          <div className="cs-topbar">
            <Link
              className="cs-back link-arrow-w"
              href="/#work"
              transitionTypes={["nav-back"]}
            >
              <ArrowLeft size={15} aria-hidden="true" /> Selected work
            </Link>
            <span className="cs-meta-tag mono">{project.category}</span>
          </div>

          <div className="cs-hero-grid">
            <div className="cs-hero-copy">
              <MaskHeading as="h1" id="case-study-title" immediate>
                <MaskLine delayMs={30}>{project.name}</MaskLine>
              </MaskHeading>
              <p className="cs-summary">{project.summary}</p>
              {project.links?.demo || project.links?.repo ? (
                <div className="cs-hero-actions">
                  {project.links.demo ? (
                    <a
                      className="btn-cobalt link-arrow-ne"
                      href={project.links.demo.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.links.demo.label} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.links.repo ? (
                    <a
                      className="btn-ghost-light link-arrow-ne"
                      href={project.links.repo.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.links.repo.label} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>

            <dl className="cs-metadata">
              {project.metadata.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure
            className={`cs-visual ${project.themeClass}`}
            role="img"
            aria-label={project.artworkAlt}
          >
            <div className="cs-visual-inner">
              <ProjectArtwork slug={project.slug} />
            </div>
            <figcaption className="cs-visual-caption mono">
              <span>Abstract study</span>
              <span>{project.category}</span>
            </figcaption>
          </figure>
        </section>

        {/* Overview on Porcelain */}
        <section className="cs-band cs-band-porcelain page-gutter" id="overview">
          {project.contextNote ? (
            <p className="cs-context-note">{project.contextNote}</p>
          ) : null}
          <div className="cs-overview-grid">
            <div className="cs-prose">
              <h2>Overview</h2>
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="cs-ps-cards">
              <div className="cs-ps-card">
                <span className="cs-ps-label">Problem</span>
                <p>{project.problem}</p>
              </div>
              <div className="cs-ps-card cs-ps-card-accent">
                <span className="cs-ps-label">Approach</span>
                <p>{project.solution}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive architecture on Periwinkle */}
        <section className="cs-band cs-band-periwinkle page-gutter" id="architecture">
          <div className="cs-section-head">
            <h2>Architecture &amp; workflow</h2>
          </div>
          <ArchitectureDiagramView diagram={project.diagram} />
        </section>

        {/* Capabilities, implementation, stack, decisions on Porcelain */}
        <div className="cs-band cs-band-porcelain page-gutter">
          {project.features.length > 0 ? (
            <section className="cs-subsection" id="features">
              <h2 className="cs-subhead">Core capabilities</h2>
              <div className="cs-feature-grid">
                {project.features.map((feature, index) => (
                  <Reveal
                    className="cs-feature-card"
                    delayMs={(index % 3) * 45}
                    key={feature.title}
                  >
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </Reveal>
                ))}
              </div>
            </section>
          ) : null}

          {project.implementation.length > 0 ? (
            <section className="cs-subsection" id="implementation">
              <h2 className="cs-subhead">Implementation approach</h2>
              <div className="cs-ledger">
                {project.implementation.map((item) => (
                  <div className="cs-ledger-row" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {project.stackGroups.length > 0 ? (
            <section className="cs-subsection" id="stack">
              <h2 className="cs-subhead">Technologies used</h2>
              <div className="cs-stack-grid">
                {project.stackGroups.map((group) => (
                  <div className="cs-stack-card" key={group.category}>
                    <h3>{group.category}</h3>
                    <dl>
                      {group.items.map((tech) => (
                        <div key={tech.name}>
                          <dt>{tech.name}</dt>
                          <dd>{tech.role}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {project.contribution && project.contribution.length > 0 ? (
            <section className="cs-subsection" id="contribution">
              <h2 className="cs-subhead">Individual contribution</h2>
              <ul className="cs-plain-list">
                {project.contribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.decisions.length > 0 ? (
            <section className="cs-subsection" id="decisions">
              <h2 className="cs-subhead">Challenges &amp; decisions</h2>
              <div className="cs-decisions">
                {project.decisions.map((item) => (
                  <article className="cs-decision-row" key={item.decision}>
                    <div>
                      <span className="cs-ps-label">Challenge</span>
                      <p>{item.challenge}</p>
                    </div>
                    <div>
                      <span className="cs-ps-label">Decision</span>
                      <h3>{item.decision}</h3>
                      <p>{item.rationale}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {project.outcomes && project.outcomes.items.length > 0 ? (
            <section className="cs-subsection" id="outcomes">
              <h2 className="cs-subhead">{project.outcomes.heading}</h2>
              <ul className="cs-plain-list">
                {project.outcomes.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.screenshots && project.screenshots.length > 0 ? (
            <section className="cs-subsection" id="screenshots">
              <h2 className="cs-subhead">Screenshots</h2>
              <div className="cs-screenshot-grid">
                {project.screenshots.map((shot) => (
                  <figure className="cs-screenshot" key={shot.src}>
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes="(max-width: 680px) 100vw, (max-width: 1200px) 90vw, 1200px"
                    />
                    {shot.caption ? <figcaption>{shot.caption}</figcaption> : null}
                  </figure>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        {/* Graphite prev/next pagination */}
        <nav className="cs-pagination page-gutter" aria-label="Project navigation">
          {previous ? (
            <Link
              className="cs-page-link link-arrow-w"
              href={`/projects/${previous.slug}`}
              transitionTypes={["nav-back"]}
            >
              <span>
                <ArrowLeft size={13} aria-hidden="true" /> Previous
              </span>
              <strong>{previous.name}</strong>
            </Link>
          ) : (
            <div />
          )}

          <Link className="cs-page-home" href="/#work" transitionTypes={["nav-back"]}>
            All work
          </Link>

          {next ? (
            <Link
              className="cs-page-link cs-page-link-next link-arrow-e"
              href={`/projects/${next.slug}`}
              transitionTypes={["nav-forward"]}
            >
              <span>
                Next <ArrowRight size={13} aria-hidden="true" />
              </span>
              <strong>{next.name}</strong>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>
    </ViewTransition>
  );
}
