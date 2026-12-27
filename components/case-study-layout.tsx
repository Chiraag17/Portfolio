import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy, ProjectSlug } from "@/lib/content";
import { ProjectVisual } from "@/components/fieldnotes-visuals";
import { FieldnotesCaseStory } from "@/components/fieldnotes-case-story";
import { ArchitectureDiagramView } from "@/components/architecture-diagram";
import { FieldnotesLab } from "@/components/fieldnotes-lab";
import { RouteMarker } from "@/components/motion-primitives";

type Props = { project: ProjectCaseStudy; previous: ProjectCaseStudy | null; next: ProjectCaseStudy | null };

export function CaseStudyLayout({ project, previous, next }: Props) {
  const headings: Record<ProjectSlug, { overview: string; architecture: string; features: string; implementation: string }> = {
    "blogflow-ai": { overview: "From prompt to publication", architecture: "The workflow in detail", features: "Orchestration in practice", implementation: "Guardrails in the build" },
    rentflix: { overview: "Finding a place to land", architecture: "Application boundaries", features: "The discovery toolkit", implementation: "A static app, connected" },
    "auv-network-security": { overview: "Security beneath the surface", architecture: "The layered model", features: "A defense in layers", implementation: "Two perspectives on anomalies" },
  };
  const sectionTitles = headings[project.slug];
  const detailScreenshots = project.screenshots?.filter((shot) => shot.role === "detail") ?? [];
  return <ViewTransition enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} default="none">
    <main id="main-content" className={`fn-case fn-case-${project.slug}`}>
      <RouteMarker mode="project" />
      <header className="fn-case-hero fn-section"><div className="fn-case-top"><Link className="fn-underline-link" href="/#work" transitionTypes={["nav-back"]}><ArrowLeft size={16} aria-hidden="true" /> Selected work</Link><span className="fn-kicker">{project.category}</span></div><div className="fn-case-hero-grid"><div><span className="fn-kicker">PROJECT RECORD / {project.number}</span><h1>{project.name}</h1><p className="fn-case-summary">{project.summary}</p><div className="fn-case-actions">{project.links?.demo && <a className="fn-underline-link" href={project.links.demo.href} target="_blank" rel="noreferrer">{project.links.demo.label} <ArrowUpRight size={16} aria-hidden="true" /></a>}{project.links?.repo && <a className="fn-underline-link" href={project.links.repo.href} target="_blank" rel="noreferrer">{project.links.repo.label} <ArrowUpRight size={16} aria-hidden="true" /></a>}</div></div><dl className="fn-case-metadata">{project.metadata.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></div><div className="fn-case-hero-visual"><ProjectVisual project={project} /></div></header>

      <section id="overview" className="fn-case-overview fn-section" aria-labelledby="fn-case-overview-title"><div className="fn-case-section-heading"><span className="fn-kicker">01 / THE QUESTION</span><h2 id="fn-case-overview-title">{sectionTitles.overview}</h2></div><div className="fn-case-overview-content">{project.contextNote && <p className="fn-context-note">{project.contextNote}</p>}<div className="fn-case-overview-prose">{project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="fn-case-problem"><div><span className="fn-kicker">THE PROBLEM</span><p>{project.problem}</p></div><div><span className="fn-kicker">THE APPROACH</span><p>{project.solution}</p></div></div></div></section>

      <FieldnotesCaseStory project={project} />

      <section id="architecture" className="fn-case-architecture fn-section" aria-labelledby="fn-case-architecture-title"><div className="fn-case-section-heading"><span className="fn-kicker">02 / THE SYSTEM</span><h2 id="fn-case-architecture-title">{sectionTitles.architecture}</h2></div><ArchitectureDiagramView diagram={project.diagram} /></section>

      {project.slug === "blogflow-ai" && <section id="lab" className="fn-case-lab fn-section" aria-labelledby="fn-case-lab-title"><div className="fn-case-lab-heading"><span className="fn-section-label">Explore the workflow</span><h2 id="fn-case-lab-title">The approval decision, up close.</h2><p>Choose a stage or review decision to see how the documented workflow routes a draft. This is an illustrative explanation, not a live application run.</p></div><details className="fn-case-lab-details"><summary>Open the workflow explorer <ArrowRight size={18} aria-hidden="true" /></summary><FieldnotesLab diagram={project.diagram} /></details></section>}

      <div className="fn-case-reading fn-section">
        {project.features.length > 0 && <section id="features" className="fn-case-chapter"><div className="fn-case-section-heading"><span className="fn-kicker">03 / CAPABILITIES</span><h2>{sectionTitles.features}</h2></div><div className="fn-feature-list">{project.features.map((feature, index) => <article key={feature.title}><span className="fn-kicker">{String(index + 1).padStart(2, "0")}</span><h3>{feature.title}</h3><p>{feature.description}</p></article>)}</div></section>}
        {project.implementation.length > 0 && <section id="implementation" className="fn-case-chapter"><div className="fn-case-section-heading"><span className="fn-kicker">04 / IMPLEMENTATION</span><h2>{sectionTitles.implementation}</h2></div><div className="fn-implementation-list">{project.implementation.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>}
        {project.stackGroups.length > 0 && <section id="stack" className="fn-case-chapter fn-stack-chapter"><div className="fn-case-section-heading"><span className="fn-kicker">05 / TOOLING</span><h2>Technology in context</h2></div><div className="fn-stack-groups">{project.stackGroups.map((group) => <div key={group.category}><h3>{group.category}</h3><dl>{group.items.map((tech) => <div key={tech.name}><dt>{tech.name}</dt><dd>{tech.role}</dd></div>)}</dl></div>)}</div></section>}
        {project.contribution && project.contribution.length > 0 && <section id="contribution" className="fn-case-chapter"><div className="fn-case-section-heading"><span className="fn-kicker">CONTRIBUTION</span><h2>Individual contribution</h2></div><ul className="fn-plain-list">{project.contribution.map((item) => <li key={item}>{item}</li>)}</ul></section>}
        {project.decisions.length > 0 && <section id="decisions" className="fn-case-chapter"><div className="fn-case-section-heading"><span className="fn-kicker">06 / DECISIONS</span><h2>Constraints &amp; choices</h2></div><div className="fn-decision-list">{project.decisions.map((item, index) => <article key={item.decision}><span className="fn-kicker">{String(index + 1).padStart(2, "0")}</span><div><h3>{item.challenge}</h3><p>{item.decision}</p></div><p>{item.rationale}</p></article>)}</div></section>}
        {project.outcomes?.items.length ? <section id="outcomes" className="fn-case-chapter"><div className="fn-case-section-heading"><span className="fn-kicker">07 / EVIDENCE</span><h2>{project.outcomes.heading}</h2></div><ul className="fn-plain-list">{project.outcomes.items.map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
        {detailScreenshots.length > 0 ? <section id="screenshots" className="fn-case-chapter"><div className="fn-case-section-heading"><span className="fn-kicker">VISUAL EVIDENCE</span><h2>Application captures</h2></div><div className="fn-case-shots">{detailScreenshots.map((shot) => <figure key={shot.src}><Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 760px) 100vw, 80vw" />{shot.caption && <figcaption>{shot.caption}</figcaption>}</figure>)}</div></section> : null}
      </div>
      <nav className="fn-case-pagination fn-section" aria-label="Project navigation"><div>{previous && <Link href={`/projects/${previous.slug}`} transitionTypes={["nav-back"]}><span><ArrowLeft size={14} aria-hidden="true" /> Previous</span><strong>{previous.name}</strong></Link>}</div><Link className="fn-case-all" href="/#work" transitionTypes={["nav-back"]}>All work</Link><div>{next && <Link href={`/projects/${next.slug}`} transitionTypes={["nav-forward"]}><span>Next <ArrowRight size={14} aria-hidden="true" /></span><strong>{next.name}</strong></Link>}</div></nav>
    </main>
  </ViewTransition>;
}
