import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/lib/content";
import { ProjectArtwork } from "@/components/project-artwork";
import { ArchitectureDiagramView } from "@/components/architecture-diagram";
import { MaskHeading, MaskLine, Reveal, RouteMarker, TimelineRule } from "@/components/motion-primitives";

type CaseStudyLayoutProps = {
  project: ProjectCaseStudy;
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
  totalProjects: number;
};

function CaseSectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="case-section-header">
      <div className="section-label section-label-bare">
        <span>{number}</span>
        <span>{children}</span>
      </div>
      <TimelineRule />
    </div>
  );
}

export function CaseStudyLayout({
  project,
  previous,
  next,
  totalProjects,
}: CaseStudyLayoutProps) {
  const sections: { id: string; label: string; content: React.ReactNode }[] = [
    {
      id: "overview",
      label: "OVERVIEW",
      content: (
        <div className="case-two-col">
          <div className="case-lead">
            <MaskHeading as="h2">
              <MaskLine>Project context.</MaskLine>
            </MaskHeading>
            <Reveal delayMs={70}>
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
          <Reveal className="case-problem-solution" delayMs={120}>
            <div className="case-ps-block">
              <span className="mono">Problem</span>
              <p>{project.problem}</p>
            </div>
            <div className="case-ps-block">
              <span className="mono">Approach</span>
              <p>{project.solution}</p>
            </div>
          </Reveal>
        </div>
      ),
    },
    {
      id: "architecture",
      label: "ARCHITECTURE & WORKFLOW",
      content: (
        <Reveal className="case-block" variant="fade">
          <ArchitectureDiagramView diagram={project.diagram} />
        </Reveal>
      ),
    },
  ];

  if (project.features.length > 0) {
    sections.push({
      id: "features",
      label: "CORE CAPABILITIES",
      content: (
        <div className="case-feature-grid">
          {project.features.map((feature, index) => (
            <Reveal
              className="case-feature-item"
              delayMs={(index % 3) * 55}
              key={feature.title}
            >
              <span className="mono">0{index + 1}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </Reveal>
          ))}
        </div>
      ),
    });
  }

  if (project.implementation.length > 0) {
    sections.push({
      id: "implementation",
      label: "IMPLEMENTATION APPROACH",
      content: (
        <div className="case-ledger">
          {project.implementation.map((item, index) => (
            <Reveal
              className="case-ledger-row"
              delayMs={index * 45}
              key={item.title}
            >
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </Reveal>
          ))}
        </div>
      ),
    });
  }

  if (project.stackGroups.length > 0) {
    sections.push({
      id: "stack",
      label: "TECHNOLOGIES USED",
      content: (
        <div className="case-stack-groups">
          {project.stackGroups.map((group, index) => (
            <Reveal
              className="case-stack-group"
              delayMs={index * 55}
              key={group.category}
            >
              <h3 className="mono">{group.category}</h3>
              <dl className="case-stack-list">
                {group.items.map((tech) => (
                  <div key={tech.name}>
                    <dt>{tech.name}</dt>
                    <dd>{tech.role}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      ),
    });
  }

  if (project.contribution && project.contribution.length > 0) {
    sections.push({
      id: "contribution",
      label: "INDIVIDUAL CONTRIBUTION",
      content: (
        <Reveal>
          <ul className="case-plain-list">
            {project.contribution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      ),
    });
  }

  if (project.decisions.length > 0) {
    sections.push({
      id: "decisions",
      label: "CHALLENGES & DECISIONS",
      content: (
        <div className="case-decisions">
          {project.decisions.map((item, index) => (
            <Reveal
              className="case-decision-row"
              delayMs={index * 45}
              key={item.decision}
            >
              <div>
                <span className="mono case-decision-label">Challenge</span>
                <p>{item.challenge}</p>
              </div>
              <div>
                <span className="mono case-decision-label">Decision</span>
                <h3>{item.decision}</h3>
                <p>{item.rationale}</p>
              </div>
            </Reveal>
          ))}
        </div>
      ),
    });
  }

  if (project.outcomes && project.outcomes.items.length > 0) {
    sections.push({
      id: "outcomes",
      label: "VERIFICATION & LEARNINGS",
      content: (
        <div className="case-outcomes">
          <MaskHeading as="h2">
            <MaskLine>{project.outcomes.heading}</MaskLine>
          </MaskHeading>
          <Reveal delayMs={70}>
            <ul className="case-plain-list">
              {project.outcomes.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      ),
    });
  }

  if (project.screenshots && project.screenshots.length > 0) {
    sections.push({
      id: "screenshots",
      label: "SCREENSHOTS",
      content: (
        <div className="case-screenshot-grid">
          {project.screenshots.map((shot) => (
            <Reveal key={shot.src}>
              <figure className="case-screenshot">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(max-width: 680px) 100vw, (max-width: 1200px) 90vw, 1200px"
                />
                {shot.caption ? <figcaption className="mono">{shot.caption}</figcaption> : null}
              </figure>
            </Reveal>
          ))}
        </div>
      ),
    });
  }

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
      <main id="main-content" tabIndex={-1} className="case-study">
        <RouteMarker mode="project" />
        <section className="case-hero page-gutter" aria-labelledby="case-study-title">
          <div className="case-breadcrumb">
            <Link
              className="case-back-link link-arrow-w"
              href="/#work"
              transitionTypes={["nav-back"]}
            >
              <ArrowLeft size={15} aria-hidden="true" /> Back to selected work
            </Link>
            <span className="mono case-index">
              {project.number} / {String(totalProjects).padStart(2, "0")} · {project.category}
            </span>
          </div>

          <div className="case-hero-copy">
            <MaskHeading as="h1" id="case-study-title" immediate>
              <MaskLine delayMs={30}>{project.name}</MaskLine>
            </MaskHeading>
            <p className="case-summary">{project.summary}</p>
            {project.links?.demo || project.links?.repo ? (
              <div className="case-hero-actions">
                {project.links.demo ? (
                  <a
                    className="text-link link-arrow-ne"
                    href={project.links.demo.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.links.demo.label} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : null}
                {project.links.repo ? (
                  <a
                    className="text-link link-arrow-ne"
                    href={project.links.repo.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.links.repo.label} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <dl className="case-meta-grid">
            {project.metadata.map((item) => (
              <div className="case-meta-field" key={item.label}>
                <dt className="mono">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <figure
            className={`case-hero-visual ${project.themeClass}`}

            aria-label={project.artworkAlt}
          >
            <div className="case-hero-visual-inner">
              <ProjectArtwork slug={project.slug} />
            </div>
            <figcaption className="mono case-visual-caption">
              <span>ABSTRACT VISUAL STUDY</span>
              <span>{project.category}</span>
            </figcaption>
          </figure>

          {project.contextNote ? (
            <p className="case-context-note">{project.contextNote}</p>
          ) : null}
        </section>

        {sections.map((section, index) => (
          <section className="case-section page-gutter" id={section.id} key={section.id}>
            <CaseSectionLabel number={String(index + 1).padStart(2, "0")}>
              {section.label}
            </CaseSectionLabel>
            {section.content}
          </section>
        ))}

        <nav className="case-pagination page-gutter" aria-label="Project navigation">
          {previous ? (
            <Link
              className="case-page-link link-arrow-w"
              href={`/projects/${previous.slug}`}
              transitionTypes={["nav-back"]}
            >
              <span className="mono">
                <ArrowLeft size={13} aria-hidden="true" /> Previous project
              </span>
              <strong>{previous.name}</strong>
            </Link>
          ) : (
            <div />
          )}

          <Link
            className="case-page-home mono"
            href="/#work"
            transitionTypes={["nav-back"]}
          >
            All selected work
          </Link>

          {next ? (
            <Link
              className="case-page-link case-page-link-next link-arrow-e"
              href={`/projects/${next.slug}`}
              transitionTypes={["nav-forward"]}
            >
              <span className="mono">
                Next project <ArrowRight size={13} aria-hidden="true" />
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
