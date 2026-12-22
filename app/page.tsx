import Image from "next/image";
import Link from "next/link";
import { Suspense, ViewTransition } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { projects, expertise, education, contact, siteMeta } from "@/lib/content";
import { getResumeStatus } from "@/lib/resume";
import { getPortraitStatus } from "@/lib/portrait";
import { BlogflowInkArtwork, InkHeroArtwork } from "@/components/ink-artwork";
import { ProjectArtwork } from "@/components/project-artwork";
import { CapabilityExplorer } from "@/components/capability-explorer";
import { GitHubRepos } from "@/components/github-repos";
import { SurfaceMeshAccent } from "@/components/studio-ribbon-fallback";
import { MaskHeading, MaskLine, Reveal, RouteMarker } from "@/components/motion-primitives";

export default function Home() {
  const resume = getResumeStatus();
  const portrait = getPortraitStatus();
  const [flagship, secondProject, thirdProject] = projects;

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

        {/* Hero: original ink gesture with cobalt linework. */}
        <section className="hero-studio hero-ink page-gutter" id="top" aria-labelledby="hero-title">

          <div className="hero-copy-col">
            <p className="hero-role">Software developer · intelligent systems</p>
            <h1 id="hero-title">Chiraag <span>Mutupuri</span></h1>
            <p className="hero-lead">
              Building intelligent systems, reliable web software, and computational interfaces.
            </p>
            <div className="hero-cta-row">
              <a className="btn-cobalt ink-primary-link link-arrow-e" href="#work">
                Explore work <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                className="btn-ghost-light ink-secondary-link link-arrow-ne"
                href={contact.email ? `mailto:${contact.email}` : siteMeta.githubProfileUrl}
                target={contact.email ? undefined : "_blank"}
                rel={contact.email ? undefined : "noreferrer"}
              >
                {contact.email ? "Get in touch" : "GitHub"}{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              {resume.available ? (
                <a
                  className="hero-resume-link link-arrow-s"
                  href={resume.href}
                  download="Chiraag-Mutupuri-Resume.pdf"
                >
                  Résumé <Download size={13} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <div
            className="hero-sculpture-col ink-art-col"
            role="img"
            aria-label="Expressive graphite ink monogram resolving into fine cobalt lines"
          >
            <InkHeroArtwork />
            <span className="ink-art-caption" aria-hidden="true">Ink study / CM</span>
          </div>
        </section>

        {/* SPATIAL PROJECT GALLERY — Porcelain canvas */}
        <section className="gallery-band ink-gallery page-gutter" id="work" aria-labelledby="work-heading">
          <div className="gallery-head">
            <h2 id="work-heading">Selected work</h2>
            <p className="band-intro">
              Three projects across autonomous AI workflows, rental discovery, and underwater
              communication security.
            </p>
          </div>

          {flagship ? (
            <div className="showcase-flagship-wrap">
              <article className="showcase-card showcase-flagship showcase-ink-blogflow">
                <Link
                  className="showcase-stage stage-blogflow"
                  href={`/projects/${flagship.slug}`}
                  transitionTypes={["nav-forward"]}
                  tabIndex={flagship.screenshots?.[0] ? undefined : -1}
                  aria-hidden={flagship.screenshots?.[0] ? undefined : "true"}
                >
                  {flagship.screenshots?.[0] ? (
                    <Image
                      className="showcase-real-shot"
                      src={flagship.screenshots[0].src}
                      alt={flagship.screenshots[0].alt}
                      width={flagship.screenshots[0].width}
                      height={flagship.screenshots[0].height}
                      sizes="(max-width: 960px) 100vw, 55vw"
                    />
                  ) : <BlogflowInkArtwork />}
                </Link>
                <div className="showcase-body">
                  <span className="showcase-category">{flagship.category}</span>
                  <h3>
                    <Link
                      className="showcase-title-link"
                      href={`/projects/${flagship.slug}`}
                      transitionTypes={["nav-forward"]}
                    >
                      {flagship.name}
                    </Link>
                  </h3>
                  <p className="showcase-summary">{flagship.summary}</p>
                  <ul className="showcase-stack" aria-label={`${flagship.name} technologies`}>
                    {flagship.homepageStack.slice(0, 5).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="showcase-actions">
                    <Link
                      className="btn-cobalt-sm ink-primary-link link-arrow-e"
                      href={`/projects/${flagship.slug}`}
                      transitionTypes={["nav-forward"]}
                    >
                      Open case study <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    {flagship.links?.demo ? (
                      <a
                        className="text-link-dark link-arrow-ne"
                        href={flagship.links.demo.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live site <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </div>
          ) : null}

          <div className="showcase-diptych">
            {secondProject ? (
              <Reveal delayMs={40}>
                <article className="showcase-card showcase-rentflix">
                  <Link
                    className="showcase-stage stage-rentflix"
                    href={`/projects/${secondProject.slug}`}
                    transitionTypes={["nav-forward"]}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <ProjectArtwork slug={secondProject.slug} />
                  </Link>
                  <div className="showcase-body">
                    <span className="showcase-category">{secondProject.category}</span>
                    <h3>
                      <Link
                        className="showcase-title-link"
                        href={`/projects/${secondProject.slug}`}
                        transitionTypes={["nav-forward"]}
                      >
                        {secondProject.name}
                      </Link>
                    </h3>
                    <p className="showcase-summary">{secondProject.summary}</p>
                    <ul className="showcase-stack" aria-label={`${secondProject.name} technologies`}>
                      {secondProject.homepageStack.slice(0, 4).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="showcase-actions">
                      <Link
                        className="text-link-dark link-arrow-e"
                        href={`/projects/${secondProject.slug}`}
                        transitionTypes={["nav-forward"]}
                      >
                        Open case study <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ) : null}

            {thirdProject ? (
              <Reveal className="showcase-offset" delayMs={100}>
                <article className="showcase-card showcase-auv">
                  <Link
                    className="showcase-stage stage-auv"
                    href={`/projects/${thirdProject.slug}`}
                    transitionTypes={["nav-forward"]}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <ProjectArtwork slug={thirdProject.slug} />
                  </Link>
                  <div className="showcase-body showcase-body-dark">
                    <span className="showcase-category">{thirdProject.category}</span>
                    <h3>
                      <Link
                        className="showcase-title-link"
                        href={`/projects/${thirdProject.slug}`}
                        transitionTypes={["nav-forward"]}
                      >
                        {thirdProject.name}
                      </Link>
                    </h3>
                    <p className="showcase-summary">{thirdProject.summary}</p>
                    <ul className="showcase-stack showcase-stack-dark" aria-label={`${thirdProject.name} technologies`}>
                      {thirdProject.homepageStack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="showcase-actions">
                      <Link
                        className="text-link-light link-arrow-e"
                        href={`/projects/${thirdProject.slug}`}
                        transitionTypes={["nav-forward"]}
                      >
                        Open case study <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ) : null}
          </div>
        </section>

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
