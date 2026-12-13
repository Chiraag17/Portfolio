import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { projects, expertise, education } from "@/lib/content";
import { SiteHeader } from "@/components/site-header";

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero page-gutter" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE · AI &amp; MACHINE LEARNING</p>
            <h1 id="hero-title">FORM<br /><span className="hero-amp">&amp;</span> FUNCTION<span className="period">.</span></h1>
            <div className="hero-bottom">
              <p className="hero-intro">I’m Chiraag Mutupuri, a computer science undergraduate building thoughtful software at the intersection of intelligence and interaction.</p>
              <div className="hero-actions">
                <a className="text-link" href="#work">Explore selected work <ArrowDownRight size={17} aria-hidden="true" /></a>
                <a className="text-link quiet-link" href="mailto:hello@chiraagmutupuri.com?subject=Resume%20request">Résumé on request <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div className="hero-art" aria-label="Static sculptural study in brushed metal tones" role="img">
            <div className="art-index mono">STUDY 01<br />FORM / 2026</div>
            <div className="sculpture"><span className="sculpture-inner" /></div>
            <div className="art-caption mono"><span>OBJECT 001</span><span>METAL STUDY</span></div>
          </div>
          <div className="hero-meta mono"><span>PORTFOLIO / 2026</span><a href="#about">SCROLL TO EXPLORE <ArrowDownRight size={14} aria-hidden="true" /></a><span>LOCATION TO BE CONFIRMED</span></div>
        </section>

        <section className="intro-strip page-gutter" id="about">
          <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
          <div className="intro-content"><h2>Curious by nature.<br /><em>Intentional</em> by design.</h2><div className="intro-detail"><p>I’m drawn to the space where rigorous engineering meets clear, human-centered design. I study computer science with a focus on AI and machine learning, and enjoy turning complex ideas into useful, well-crafted products.</p><a className="text-link" href="#contact">More about me <ArrowUpRight size={16} aria-hidden="true" /></a></div></div>
          <div className="education-note"><span className="mono">EDUCATION</span><span>{education.institution}</span><span>{education.program}</span><span className="mono">{education.status}</span></div>
        </section>

        <section className="work-section page-gutter" id="work">
          <SectionLabel number="02">SELECTED WORK</SectionLabel>
          <div className="section-heading"><h2>Built with <em>purpose.</em></h2><p>A selection of projects exploring intelligent systems, useful tools and considered interfaces.</p></div>
          <div className="project-list">{projects.map((project, index) => <article className={`project-row project-${index + 1}`} key={project.name}>
            <div className="project-visual" aria-hidden="true"><span className="project-visual-mark">{project.mark}</span><span className="mono visual-label">{project.category}</span></div>
            <div className="project-info"><div className="project-number mono">0{index + 1} / FEATURED PROJECT</div><h3>{project.name}</h3><p>{project.description}</p><ul className="tag-list">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul><span className="mono case-note">CASE STUDY DETAILS TO FOLLOW</span></div>
          </article>)}</div>
        </section>

        <section className="expertise-section page-gutter" id="expertise">
          <SectionLabel number="03">PRACTICE &amp; TOOLS</SectionLabel><div className="section-heading"><h2>Tools in <em>practice.</em></h2><p>Capabilities developed through coursework and project work, organized around how I use them.</p></div>
          <div className="expertise-grid">{expertise.map((group) => <article className="expertise-item" key={group.title}><span className="mono">{group.number}</span><h3>{group.title}</h3><p>{group.items.join(" · ")}</p></article>)}</div>
        </section>

        <section className="path-section page-gutter" id="path"><SectionLabel number="04">EDUCATION &amp; EXPERIENCE</SectionLabel><div className="section-heading"><h2>A path of <em>learning.</em></h2><p>Experience details will be added as they are confirmed.</p></div><div className="path-entry"><span className="mono">{education.status}</span><div><h3>{education.institution}</h3><p>{education.program}</p></div><span className="mono">CURRENT</span></div></section>

        <section className="recognition-section page-gutter" id="recognition"><SectionLabel number="05">RECOGNITION</SectionLabel><div className="section-heading"><h2>Milestones &amp; <em>recognition.</em></h2><p>Achievements and certifications will appear here once details are provided.</p></div><div className="empty-note mono">NO ITEMS ADDED YET</div></section>

        <section className="github-section page-gutter" id="github"><SectionLabel number="06">OPEN SOURCE</SectionLabel><div className="github-callout"><span className="github-mark mono" aria-hidden="true">GH</span><div><h2>Code in the open.</h2><p>Explore my public repositories and current work on GitHub.</p></div><a className="text-link" href="https://github.com/Chiraag17" target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></div></section>

        <section className="contact-section page-gutter" id="contact"><SectionLabel number="07">GET IN TOUCH</SectionLabel><p className="mono contact-kicker">HAVE A GOOD QUESTION OR A GOOD PROJECT?</p><h2>Let’s make<br /><em>something matter.</em></h2><a className="contact-link" href="mailto:hello@chiraagmutupuri.com">Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></a><p className="contact-placeholder mono">EMAIL ADDRESS PLACEHOLDER — UPDATE BEFORE LAUNCH</p></section>
      </main>
      <footer className="site-footer page-gutter"><a className="brand" href="#top">CM<span>.</span></a><p>Designed with intention. Built to keep learning.</p><a href="mailto:hello@chiraagmutupuri.com" aria-label="Email Chiraag"><Mail size={17} /></a><span className="mono">© 2026 CHIRAAG MUTUPURI</span></footer>
    </>
  );
}
