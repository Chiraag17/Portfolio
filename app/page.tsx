import Image from "next/image";
import Link from "next/link";
import { Suspense, ViewTransition } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { atelierIntroduction, projectExhibition, contact, education, expertise, projects, siteMeta, type ProjectCaseStudy } from "@/lib/content";
import { getPortraitStatus } from "@/lib/portrait";
import { getResumeStatus } from "@/lib/resume";
import { GitHubRepos } from "@/components/github-repos";

import { AtelierMotion } from "@/components/atelier-motion";

import { RouteMarker } from "@/components/motion-primitives";

function CaseLink({ project }: { project: ProjectCaseStudy }) {
  return <Link className="fn-underline-link" href={`/projects/${project.slug}`} transitionTypes={["nav-forward"]}>Explore case study <ArrowUpRight size={16} aria-hidden="true" /></Link>;
}

export default function Home() {
  const portrait = getPortraitStatus();
  const resume = getResumeStatus();
  const [blogflow, rentflix, auv] = projects;
  return <ViewTransition enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} default="none">
    <main id="main-content" className="fn-home">
      <RouteMarker mode="home" /><AtelierMotion />
      <section id="top" className="fn-hero" aria-labelledby="fn-hero-title">
        <div className="fn-hero-intro-line"><span>Chiraag / Digital atelier</span><span>Software · AI · Creative practice</span></div>
        <div className="atelier-title"><p>Between logic<br /><em>and imagination.</em></p><h1 id="fn-hero-title"><span className="atelier-name-mask"><span>Chiraag</span></span><span className="atelier-name-mask"><span>Mutupuri<span className="fn-period">.</span></span></span></h1></div>
        <div className="fn-hero-subline"><a className="atelier-scroll" href="#work" aria-label="Scroll to selected work">↓</a><div><p>{atelierIntroduction}</p><div className="fn-hero-actions"><a className="fn-primary-link" href="#work">Explore Work <ArrowRight size={17} aria-hidden="true" /></a><a className="fn-underline-link" href={siteMeta.githubProfileUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></div></div></div>
      </section>

      <section id="work" className="fn-work fn-section" aria-labelledby="fn-work-title">
        <div className="fn-work-heading" data-atelier-motion="text"><span className="fn-section-label">Selected work / 01—03</span><h2 id="fn-work-title">Selected work.<br /><em>Ideas made tangible.</em></h2><p>Software, intelligence, and the ideas that connect them.</p></div>
        {blogflow && <article className="atelier-project atelier-blog"><figure className="atelier-cover" data-atelier-motion="image"><Link className="atelier-art-link" href={`/projects/${blogflow.slug}`} aria-label={`Explore ${blogflow.name} case study`} transitionTypes={["nav-forward"]}><span className="atelier-image-depth"><Image src="/images/projects/blogflow/atelier-cover.webp" alt="Conceptual editorial artwork: suspended paper, research fragments, and a copper review mark" fill sizes="(max-width: 760px) 100vw, 90vw" /></span><span className="atelier-art-arrow" aria-hidden="true"><ArrowUpRight size={23} /></span></Link><figcaption>Original conceptual artwork / Editorial intelligence</figcaption></figure><div className="atelier-project-copy"><span className="atelier-number">01</span><div><span className="fn-section-label">{projectExhibition["blogflow-ai"].domain}</span><h3>{blogflow.name}</h3><p>{projectExhibition["blogflow-ai"].description}</p><div className="fn-project-actions"><CaseLink project={blogflow} />{blogflow.links?.repo && <a className="fn-underline-link" href={blogflow.links.repo.href} target="_blank" rel="noreferrer">Repository ↗</a>}{blogflow.links?.demo && <a className="fn-underline-link" href={blogflow.links.demo.href} target="_blank" rel="noreferrer">Live site ↗</a>}</div></div></div></article>}
        <div className="atelier-pair">
          {rentflix && <article className="atelier-project atelier-rent"><figure className="atelier-cover" data-atelier-motion="image"><Link className="atelier-art-link" href={`/projects/${rentflix.slug}`} aria-label={`Explore ${rentflix.name} case study`} transitionTypes={["nav-forward"]}><span className="atelier-image-depth"><Image src="/images/projects/rentflix/atelier-cover.webp" alt="Conceptual architectural miniature with jade terraces, ivory buildings, and a copper location marker" fill sizes="(max-width: 760px) 100vw, 40vw" /></span><span className="atelier-art-arrow" aria-hidden="true"><ArrowUpRight size={23} /></span></Link><figcaption>Original conceptual artwork / Spatial discovery</figcaption></figure><div className="atelier-project-copy"><span className="atelier-number">02</span><div><span className="fn-section-label">{projectExhibition["rentflix"].domain}</span><h3>{rentflix.name}</h3><p>{projectExhibition["rentflix"].description}</p><div className="fn-project-actions"><CaseLink project={rentflix} />{rentflix.links?.repo && <a className="fn-underline-link" href={rentflix.links.repo.href} target="_blank" rel="noreferrer">Repository ↗</a>}</div></div></div></article>}
          {auv && <article className="atelier-project atelier-auv"><figure className="atelier-cover" data-atelier-motion="image"><Link className="atelier-art-link" href={`/projects/${auv.slug}`} aria-label={`Explore ${auv.name} case study`} transitionTypes={["nav-forward"]}><span className="atelier-image-depth"><Image src="/images/projects/auv/underwater-study.webp" alt="Conceptual underwater vehicle in deep blue light, representing communication security research" fill sizes="(max-width: 760px) 100vw, 48vw" /></span><span className="atelier-art-arrow" aria-hidden="true"><ArrowUpRight size={23} /></span></Link><figcaption>Conceptual artwork / No measured research results</figcaption></figure><div className="atelier-project-copy"><span className="atelier-number">03</span><div><span className="fn-section-label">{projectExhibition["auv-network-security"].domain}</span><h3>{auv.name}</h3><p>{projectExhibition["auv-network-security"].description}</p><CaseLink project={auv} /></div></div></article>}
        </div>
      </section>
      <section className="atelier-interlude" aria-label="Personal design perspective"><p><span data-atelier-motion="line">Not just how it works.</span><em data-atelier-motion="line" data-motion-delay="130">But how it feels.</em></p><span>Engineering with intention.</span></section>

      <section id="about" className="fn-about fn-section" aria-labelledby="fn-about-title">
        <div className="fn-about-heading" data-atelier-motion="text"><span className="fn-section-label">About me</span><h2 id="fn-about-title">Curiosity is<br /><em>the starting point.</em></h2></div>
        <div className="fn-about-body">{portrait.available && <div className="fn-about-portrait"><Image src={portrait.src} alt={siteMeta.name} width={640} height={800} sizes="(max-width: 760px) 100vw, 35vw" /></div>}<div className="fn-about-copy" data-atelier-motion="text"><p className="fn-about-lead">I’m Chiraag, a computer science undergraduate focused on artificial intelligence and machine learning.</p><p>I’m drawn to the engineering behind useful experiences: dependable backend logic, intelligent workflows, clear interfaces, and the choices that make a system understandable. That curiosity moves between <Link href="/projects/blogflow-ai">publishing workflows</Link>, <Link href="/projects/rentflix">spatial products</Link>, and <Link href="/projects/auv-network-security">anomaly detection</Link>.</p><div className="fn-about-study"><span>Currently studying</span><strong>{education.program}</strong><small>{education.status}{education.institution && ` · ${education.institution}`}{education.duration && ` · ${education.duration}`}</small></div>{resume.available && <a className="fn-underline-link" href={resume.href}>View résumé <ArrowUpRight size={16} aria-hidden="true" /></a>}</div></div>
        <div className="fn-about-expertise"><h3>What I work with</h3><div>{expertise.slice(0, 3).map((group) => <div className="fn-expertise-row" key={group.title}><strong>{group.title}</strong><p>{group.application}</p><span>{group.items.slice(0, 4).map((item) => item.name).join(" · ")}</span></div>)}</div></div>
      </section>

      <section id="github" className="fn-open fn-section" aria-labelledby="fn-open-title"><div className="fn-open-head" data-atelier-motion="line"><div><span className="fn-section-label">Open source</span><h2 id="fn-open-title">The Archive.</h2></div><div><p>Selected repositories, directly from GitHub.</p><a className="fn-underline-link" href={siteMeta.githubProfileUrl} target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={16} aria-hidden="true" /></a></div></div><Suspense fallback={<p>Loading repositories…</p>}><GitHubRepos /></Suspense></section>

      <section id="contact" className="fn-close fn-section" aria-labelledby="fn-close-title"><span className="fn-section-label">Contact / Chiraag Mutupuri</span><h2 id="fn-close-title" data-atelier-motion="line">Good things begin<br /><em>with a conversation.</em></h2><p>Interested in software engineering, AI systems, or a thoughtful collaboration? Explore the work and connect through the verified channels below.</p><div className="fn-close-actions">{contact.email && <a className="fn-primary-link" href={`mailto:${contact.email}`}>Email Chiraag <ArrowUpRight size={17} aria-hidden="true" /></a>}<a className="fn-primary-link" href={siteMeta.githubProfileUrl} target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>{resume.available && <a className="fn-underline-link" href={resume.href}>Résumé <ArrowUpRight size={16} aria-hidden="true" /></a>}</div><div className="fn-close-signature"><span>Chiraag Mutupuri</span><a href="#top">Back to top ↑</a></div></section>
    </main>
  </ViewTransition>;
}
