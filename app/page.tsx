import Link from "next/link";
import { Suspense, ViewTransition } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { projects, expertise, education, contact, siteMeta } from "@/lib/content";
import { getResumeStatus } from "@/lib/resume";
import { Sculpture } from "@/components/sculpture";
import { ProjectArtwork } from "@/components/project-artwork";
import { GitHubRepos } from "@/components/github-repos";
import { MaskHeading, MaskLine, Reveal, RouteMarker, TimelineRule } from "@/components/motion-primitives";

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  const resume = getResumeStatus();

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
      <main id="main-content" tabIndex={-1}>
        <RouteMarker mode="home" />
        <section className="hero page-gutter" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> COMPUTER SCIENCE · AI &amp; MACHINE LEARNING
            </p>
            <MaskHeading as="h1" id="hero-title" immediate>
              <MaskLine delayMs={40}>FORM</MaskLine>
              <MaskLine delayMs={130}>
                <span className="hero-amp">&amp;</span> FUNCTION<span className="period">.</span>
              </MaskLine>
            </MaskHeading>
            <div className="hero-bottom">
              <p className="hero-intro">
                I’m Chiraag Mutupuri, a computer science undergraduate building thoughtful software
                at the intersection of intelligence and interaction.
              </p>
              <div className="hero-actions">
                <a className="text-link link-arrow-se" href="#work">
                  Explore selected work <ArrowDownRight size={17} aria-hidden="true" />
                </a>
                {resume.available ? (
                  <div className="resume-actions">
                    <a
                      className="quiet-link link-arrow-ne mono"
                      href={resume.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View résumé <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <a
                      className="quiet-link link-arrow-s mono"
                      href={resume.href}
                      download="Chiraag-Mutupuri-Resume.pdf"
                    >
                      Download <Download size={12} aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <span className="quiet-note mono">RÉSUMÉ UNAVAILABLE</span>
                )}
              </div>
            </div>
          </div>
          <div className="hero-art" aria-label="Sculptural study in brushed metal tones" role="img">
            <div className="art-index mono">
              STUDY 01
              <br />
              FORM / 2026
            </div>
            <Sculpture />
            <div className="art-caption mono">
              <span>OBJECT 001</span>
              <span>METAL STUDY</span>
            </div>
          </div>
          <div className="hero-meta mono">
            <span>PORTFOLIO / 2026</span>
            <a className="link-arrow-se" href="#about">
              SCROLL TO EXPLORE <ArrowDownRight size={14} aria-hidden="true" />
            </a>
            <span>LOCATION UNAVAILABLE</span>
          </div>
        </section>

        <section className="intro-strip page-gutter" id="about">
          <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
          <div className="intro-content">
            <MaskHeading as="h2">
              <MaskLine delayMs={0}>Curious by nature.</MaskLine>
              <MaskLine delayMs={80}>
                <em>Intentional</em> by design.
              </MaskLine>
            </MaskHeading>
            <Reveal className="intro-detail" delayMs={110}>
              <p>
                I’m drawn to the space where rigorous engineering meets clear, human-centered
                design. I study computer science with a focus on AI and machine learning, and enjoy
                turning complex ideas into useful, well-crafted products.
              </p>
              <a className="text-link link-arrow-ne" href="#contact">
                Contact status <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
          <Reveal delayMs={80} variant="fade">
            <dl className="education-note">
              <div className="education-field education-institution">
                <dt className="mono">INSTITUTION</dt>
                <dd>{education.institution}</dd>
              </div>
              <div className="education-field education-program">
                <dt className="mono">PROGRAM</dt>
                <dd>{education.program}</dd>
              </div>
              <div className="education-field education-duration">
                <dt className="mono">DURATION</dt>
                <dd>{education.duration}</dd>
              </div>
              <div className="education-field education-status">
                <dt className="mono">STATUS</dt>
                <dd>{education.status}</dd>
              </div>
            </dl>
          </Reveal>
        </section>

        <section className="work-section page-gutter" id="work">
          <SectionLabel number="02">SELECTED WORK</SectionLabel>
          <div className="section-heading">
            <MaskHeading as="h2">
              <MaskLine>
                Built with <em>purpose.</em>
              </MaskLine>
            </MaskHeading>
            <div className="section-study sculpture-stage" aria-hidden="true" />
            <Reveal delayMs={80} variant="fade">
              <p>
                Three selected projects across AI workflows, product engineering, and security
                research. Open each case study for architecture and verified notes.
              </p>
            </Reveal>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-row project-${index + 1}`} key={project.slug}>
                <Link
                  className="project-visual"
                  href={`/projects/${project.slug}`}
                  transitionTypes={["nav-forward"]}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Reveal className="project-visual-reveal" variant="scale">
                    <ProjectArtwork slug={project.slug} />
                  </Reveal>
                  <span className="mono visual-label">{project.category}</span>
                </Link>
                <div className="project-info">
                  <div className="project-number mono">
                    {project.number} / FEATURED PROJECT
                  </div>
                  <MaskHeading as="h3">
                    <MaskLine delayMs={50}>
                      <Link
                        className="project-title-link"
                        href={`/projects/${project.slug}`}
                        transitionTypes={["nav-forward"]}
                      >
                        {project.name}
                      </Link>
                    </MaskLine>
                  </MaskHeading>
                  <Reveal delayMs={90}>
                    <p>{project.summary}</p>
                    <ul className="tag-list">
                      {project.homepageStack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <Link
                      className="text-link link-arrow-e project-case-link"
                      href={`/projects/${project.slug}`}
                      transitionTypes={["nav-forward"]}
                    >
                      Read case study <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="expertise-section page-gutter" id="expertise">
          <SectionLabel number="03">PRACTICE &amp; TOOLS</SectionLabel>
          <div className="section-heading">
            <MaskHeading as="h2">
              <MaskLine>
                Tools in <em>practice.</em>
              </MaskLine>
            </MaskHeading>
            <div className="section-study sculpture-stage" aria-hidden="true" />
            <Reveal delayMs={80} variant="fade">
              <p>
                Technologies grouped by how they are applied in project work, linked to corresponding
                case studies where verified.
              </p>
            </Reveal>
          </div>
          <div className="expertise-grid">
            {expertise.map((group, groupIndex) => (
              <Reveal
                className="expertise-item"
                delayMs={groupIndex * 55}
                key={group.title}
              >
                <span className="mono">{group.number}</span>
                <h3>{group.title}</h3>
                <p className="expertise-application">{group.application}</p>
                <ul className="expertise-list">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <span className="expertise-tech">{item.name}</span>
                      {item.projects && item.projects.length > 0 ? (
                        <span className="expertise-projects mono">
                          {item.projects.map((proj, idx) => (
                            <span key={`${item.name}-${proj.slug}`}>
                              {idx > 0 ? " / " : ""}
                              <Link
                                href={`/projects/${proj.slug}`}
                                transitionTypes={["nav-forward"]}
                              >
                                {proj.label}
                              </Link>
                            </span>
                          ))}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="path-section page-gutter" id="path">
          <SectionLabel number="04">EDUCATION &amp; EXPERIENCE</SectionLabel>
          <div className="section-heading">
            <MaskHeading as="h2">
              <MaskLine>
                A path of <em>learning.</em>
              </MaskLine>
            </MaskHeading>
            <div className="section-study sculpture-stage" aria-hidden="true" />
            <Reveal delayMs={80} variant="fade">
              <p>Experience details will be added as they are confirmed.</p>
            </Reveal>
          </div>
          <div className="path-timeline">
            <TimelineRule />
            <Reveal className="path-entry" delayMs={80}>
              <span className="mono">{education.status}</span>
              <div>
                <h3>{education.institution}</h3>
                <p>{education.program}</p>
              </div>
              <span className="mono">CURRENT</span>
            </Reveal>
            <TimelineRule />
          </div>
        </section>

        <section className="recognition-section page-gutter" id="recognition">
          <SectionLabel number="05">RECOGNITION</SectionLabel>
          <div className="section-heading">
            <MaskHeading as="h2">
              <MaskLine>
                Milestones &amp; <em>recognition.</em>
              </MaskLine>
            </MaskHeading>
            <Reveal delayMs={80} variant="fade">
              <p>Achievements and certifications will appear here once details are provided.</p>
            </Reveal>
          </div>
          <div className="empty-note mono">NO ITEMS ADDED YET</div>
        </section>

        <section className="github-section page-gutter" id="github">
          <SectionLabel number="06">OPEN SOURCE</SectionLabel>
          <div className="github-callout">
            <span className="github-mark mono" aria-hidden="true">
              GH
            </span>
            <div>
              <h2>Code in the open.</h2>
              <p>Selected public repositories from GitHub (@{siteMeta.githubUsername}).</p>
            </div>
            <a
              className="text-link link-arrow-ne"
              href={siteMeta.githubProfileUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <Suspense
            fallback={
              <p className="github-fallback mono">Loading public repository metadata…</p>
            }
          >
            <GitHubRepos />
          </Suspense>
        </section>

        <section className="contact-section page-gutter" id="contact">
          <SectionLabel number="07">GET IN TOUCH</SectionLabel>
          <p className="mono contact-kicker">HAVE A GOOD QUESTION OR A GOOD PROJECT?</p>
          <MaskHeading as="h2">
            <MaskLine delayMs={0}>Let’s make</MaskLine>
            <MaskLine delayMs={90}>
              <em>something matter.</em>
            </MaskLine>
          </MaskHeading>
          <p className="contact-unavailable">{contact.status}</p>
        </section>
      </main>
    </ViewTransition>
  );
}
