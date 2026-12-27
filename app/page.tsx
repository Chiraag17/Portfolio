import Image from "next/image";
import Link from "next/link";
import { Suspense, ViewTransition } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { contact, education, expertise, projects, siteMeta, type ProjectCaseStudy } from "@/lib/content";
import { getPortraitStatus } from "@/lib/portrait";
import { getResumeStatus } from "@/lib/resume";
import { GitHubRepos } from "@/components/github-repos";
import { ProjectVisual } from "@/components/fieldnotes-visuals";
import { RouteMarker } from "@/components/motion-primitives";

function CaseLink({ project }: { project: ProjectCaseStudy }) {
  return <Link className="fn-underline-link" href={`/projects/${project.slug}`} transitionTypes={["nav-forward"]}>Explore case study <ArrowUpRight size={16} aria-hidden="true" /></Link>;
}

function HeroComposition({ blogflow }: { blogflow: ProjectCaseStudy }) {
  const capture = blogflow.screenshots?.find((shot) => shot.role === "primary");
  return <div className="fn-hero-composition" aria-label="Visual references to the three featured projects">
    <div className="fn-hero-artifact fn-hero-artifact-blog">
      {capture && <Image src={capture.src} alt="BlogFlow AI public landing page" width={capture.width} height={capture.height} sizes="(max-width: 760px) 85vw, 47vw" priority />}
      <span>BlogFlow AI <small>Public landing page</small></span>
    </div>
    <div className="fn-hero-artifact fn-hero-artifact-map"><div aria-hidden="true" className="fn-hero-map-lines" /><span>RENTFLIX <small>Conceptual spatial study</small></span></div>
    <div className="fn-hero-artifact fn-hero-artifact-auv"><Image src="/images/projects/auv/underwater-study.webp" alt="Conceptual underwater research image" fill sizes="(max-width: 760px) 75vw, 34vw" priority /><span>AUV Security <small>Conceptual image</small></span></div>
  </div>;
}

export default function Home() {
  const portrait = getPortraitStatus();
  const resume = getResumeStatus();
  const [blogflow, rentflix, auv] = projects;
  return <ViewTransition enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} default="none">
    <main id="main-content" className="fn-home">
      <RouteMarker mode="home" />
      <section id="top" className="fn-hero" aria-labelledby="fn-hero-title">
        <div className="fn-hero-intro-line"><span>Software developer · AI &amp; machine learning</span><span>Portfolio / selected work</span></div>
        <h1 id="fn-hero-title"><span>Chiraag</span><span>Mutupuri<span className="fn-period">.</span></span></h1>
        <div className="fn-hero-subline"><p>Driven by curiosity.</p><div><p>I build intelligent systems, web software, and thoughtful digital experiences, then document the decisions behind them.</p><div className="fn-hero-actions"><a className="fn-primary-link" href="#work">Explore my work <ArrowRight size={17} aria-hidden="true" /></a><a className="fn-underline-link" href={siteMeta.githubProfileUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>{resume.available && <a className="fn-underline-link" href={resume.href}>Résumé <ArrowUpRight size={16} aria-hidden="true" /></a>}</div></div></div>
        {blogflow && <HeroComposition blogflow={blogflow} />}
        <div className="fn-hero-transition"><span>AI workflows</span><span>Spatial software</span><span>Security research</span><a href="#work">Selected work <ArrowRight size={16} aria-hidden="true" /></a></div>
      </section>

      <section id="work" className="fn-work fn-section" aria-labelledby="fn-work-title">
        <div className="fn-work-heading"><div><span className="fn-section-label">Selected work</span><h2 id="fn-work-title">Systems with<br />a point of view.</h2></div><p>Three directions, one practice: making complex technology useful, legible, and human.</p></div>
        {blogflow && <article className="fn-work-blog"><div className="fn-blog-feature"><div className="fn-blog-feature-head"><span>Featured / 01</span><span>AI workflow + publishing</span></div><div className="fn-blog-feature-image">{blogflow.screenshots?.[0] && <Image src={blogflow.screenshots[0].src} alt={blogflow.screenshots[0].alt} width={blogflow.screenshots[0].width} height={blogflow.screenshots[0].height} sizes="(max-width: 760px) 100vw, 75vw" />}</div><div className="fn-blog-feature-path" aria-label="BlogFlow workflow: research, draft, review, publish"><span>Research</span><span>Draft</span><strong>Human review</strong><span>Publish</span></div></div><div className="fn-work-project-info"><div><span className="fn-section-label">Stateful AI / Human oversight</span><h3>{blogflow.name}</h3></div><div className="fn-work-project-side"><p>Research, drafting, quality checks, and mandatory approval in one durable publishing workflow.</p><p className="fn-work-stack">Next.js · LangGraph · PostgreSQL</p><div className="fn-project-actions"><CaseLink project={blogflow} />{blogflow.links?.repo && <a className="fn-underline-link" href={blogflow.links.repo.href} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={16} aria-hidden="true" /></a>}{blogflow.links?.demo && <a className="fn-underline-link" href={blogflow.links.demo.href} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={16} aria-hidden="true" /></a>}</div></div></div></article>}
        <div className="fn-work-pair">
          {rentflix && <article className="fn-work-rent"><div className="fn-work-art"><ProjectVisual project={rentflix} /></div><span className="fn-work-art-caption">Conceptual spatial illustration · no application screenshot available</span><div className="fn-work-pair-copy"><span className="fn-section-label">02 / Spatial software</span><h3>{rentflix.name}</h3><p>A rental discovery project connecting a typed React interface with mapping, managed data, and hosted payments.</p><p className="fn-work-stack">React · Mapbox GL · Supabase</p><div className="fn-project-actions"><CaseLink project={rentflix} />{rentflix.links?.repo && <a className="fn-underline-link" href={rentflix.links.repo.href} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={16} aria-hidden="true" /></a>}</div></div></article>}
          {auv && <article className="fn-work-auv"><div className="fn-work-art"><ProjectVisual project={auv} /></div><div className="fn-work-pair-copy"><span className="fn-section-label">03 / Machine learning + security</span><h3>{auv.name}</h3><p>Exploring how layered communication protection and two unsupervised models can reveal unusual network behavior.</p><p className="fn-work-stack">Python · Autoencoders · Isolation Forest</p><CaseLink project={auv} /></div></article>}
        </div>
      </section>

      <section id="about" className="fn-about fn-section" aria-labelledby="fn-about-title">
        <div className="fn-about-heading"><span className="fn-section-label">About me</span><h2 id="fn-about-title">I like the space between<br /><em>how it works</em> and how it feels.</h2></div>
        <div className="fn-about-body">{portrait.available && <div className="fn-about-portrait"><Image src={portrait.src} alt={siteMeta.name} width={640} height={800} sizes="(max-width: 760px) 100vw, 35vw" /></div>}<div className="fn-about-copy"><p className="fn-about-lead">I’m Chiraag, a computer science undergraduate focused on artificial intelligence and machine learning.</p><p>I’m drawn to the engineering behind useful experiences: dependable backend logic, intelligent workflows, clear interfaces, and the choices that make a system understandable. That curiosity moves between <Link href="/projects/blogflow-ai">publishing workflows</Link>, <Link href="/projects/rentflix">spatial products</Link>, and <Link href="/projects/auv-network-security">anomaly detection</Link>.</p><div className="fn-about-study"><span>Currently studying</span><strong>{education.program}</strong><small>{education.status}{education.institution && ` · ${education.institution}`}{education.duration && ` · ${education.duration}`}</small></div>{resume.available && <a className="fn-underline-link" href={resume.href}>View résumé <ArrowUpRight size={16} aria-hidden="true" /></a>}</div></div>
        <div className="fn-about-expertise"><h3>What I work with</h3><div>{expertise.slice(0, 3).map((group) => <div className="fn-expertise-row" key={group.title}><strong>{group.title}</strong><p>{group.application}</p><span>{group.items.slice(0, 4).map((item) => item.name).join(" · ")}</span></div>)}</div></div>
      </section>

      <section id="github" className="fn-open fn-section" aria-labelledby="fn-open-title"><div className="fn-open-head"><div><span className="fn-section-label">Open source</span><h2 id="fn-open-title">The public record.</h2></div><div><p>Selected repositories, directly from GitHub.</p><a className="fn-underline-link" href={siteMeta.githubProfileUrl} target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={16} aria-hidden="true" /></a></div></div><Suspense fallback={<p>Loading repositories…</p>}><GitHubRepos /></Suspense></section>

      <section id="contact" className="fn-close fn-section" aria-labelledby="fn-close-title"><span className="fn-section-label">Contact / Chiraag Mutupuri</span><h2 id="fn-close-title">Let’s build something<br />meaningful.</h2><p>Interested in software engineering, AI systems, or a thoughtful collaboration? Explore the work and connect through the verified channels below.</p><div className="fn-close-actions">{contact.email && <a className="fn-primary-link" href={`mailto:${contact.email}`}>Email Chiraag <ArrowUpRight size={17} aria-hidden="true" /></a>}<a className="fn-primary-link" href={siteMeta.githubProfileUrl} target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>{resume.available && <a className="fn-underline-link" href={resume.href}>Résumé <ArrowUpRight size={16} aria-hidden="true" /></a>}</div><div className="fn-close-signature"><span>Chiraag Mutupuri</span><a href="#top">Back to top ↑</a></div></section>
    </main>
  </ViewTransition>;
}
