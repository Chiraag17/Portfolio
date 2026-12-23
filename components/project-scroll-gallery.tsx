"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/lib/content";
import { BlogflowInkArtwork } from "@/components/ink-artwork";
import { ProjectArtwork } from "@/components/project-artwork";

type ProjectScrollGalleryProps = {
  projects: ProjectCaseStudy[];
};

function ProjectVisualMedia({ project }: { project: ProjectCaseStudy }) {
  const primary = project.screenshots?.[0];
  const secondary = project.screenshots?.[1];

  if (primary) {
    return (
      <div className="canvas-shot-layout" data-has-detail={secondary ? "true" : "false"}>
        <div className="canvas-shot-primary">
          <Image
            src={primary.src}
            alt={primary.alt}
            width={primary.width}
            height={primary.height}
            sizes="(max-width: 960px) 100vw, 54vw"
          />
        </div>
        {secondary ? (
          <div className="canvas-shot-detail">
            <Image
              src={secondary.src}
              alt={secondary.alt}
              width={secondary.width}
              height={secondary.height}
              sizes="(max-width: 960px) 60vw, 24vw"
            />
          </div>
        ) : null}
      </div>
    );
  }

  if (project.slug === "blogflow-ai") {
    return <BlogflowInkArtwork />;
  }

  return <ProjectArtwork slug={project.slug} />;
}

export function ProjectScrollGallery({ projects }: ProjectScrollGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const beatRefs = useRef<(HTMLElement | null)[]>([]);
  const activeProject = projects[activeIndex] ?? projects[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const desktopMedia = window.matchMedia("(min-width: 961px)");
    const reducedMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateProgress = () => {
      if (!desktopMedia.matches || reducedMedia.matches) {
        section.style.setProperty("--work-progress", "1");
        return;
      }
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.72);
      const raw = (window.innerHeight * 0.35 - rect.top) / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      section.style.setProperty("--work-progress", clamped.toFixed(4));
    };

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        updateProgress();
      });
    };

    const ratios = new Map<number, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        if (!desktopMedia.matches) return;
        for (const entry of entries) {
          const indexAttr = (entry.target as HTMLElement).dataset.projectIndex;
          if (indexAttr === undefined) continue;
          const idx = Number(indexAttr);
          ratios.set(idx, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestIdx = -1;
        let bestRatio = 0;
        for (const [idx, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIdx = idx;
          }
        }
        if (bestIdx >= 0) {
          setActiveIndex(bestIdx);
        }
      },
      {
        rootMargin: "-26% 0px -30% 0px",
        threshold: [0.1, 0.25, 0.45, 0.65, 0.85],
      },
    );

    beatRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    desktopMedia.addEventListener("change", updateProgress);
    reducedMedia.addEventListener("change", updateProgress);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktopMedia.removeEventListener("change", updateProgress);
      reducedMedia.removeEventListener("change", updateProgress);
    };
  }, []);

  function jumpToProject(index: number) {
    setActiveIndex(index);
    const el = beatRefs.current[index];
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "center",
      });
    }
  }

  return (
    <section
      ref={sectionRef}
      id="work"
      className="canvas-work page-gutter"
      data-active={activeProject?.slug ?? "blogflow-ai"}
      aria-labelledby="work-heading"
    >
      {/* Vertical cobalt bridge continuing the hero ink thread into Selected Work */}
      <div className="canvas-bridge-thread" aria-hidden="true">
        <span className="canvas-bridge-line" />
      </div>

      <div className="canvas-work-head">
        <div>
          <h2 id="work-heading">Selected work</h2>
          <p className="canvas-work-intro">
            Scroll through three projects spanning autonomous AI workflows, rental discovery, and
            underwater communication security.
          </p>
        </div>

        <nav className="canvas-project-tabs" aria-label="Featured projects">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                className={isActive ? "canvas-project-tab is-active" : "canvas-project-tab"}
                aria-current={isActive ? "true" : undefined}
                onClick={() => jumpToProject(index)}
              >
                <span className="canvas-tab-dot" aria-hidden="true" />
                <span>{project.shortName}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="canvas-work-grid">
        {/* Left column: semantic scrolling project chapters (always accessible in DOM) */}
        <div className="canvas-work-beats">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            const externalLink =
              project.links?.demo ?? (project.slug === "rentflix" ? project.links?.repo : undefined);

            return (
              <article
                key={project.slug}
                ref={(el) => {
                  beatRefs.current[index] = el;
                }}
                data-project-index={index}
                data-project-slug={project.slug}
                className={[
                  "canvas-beat",
                  `canvas-beat-${project.slug}`,
                  isActive ? "is-active" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {/* Mobile & tablet inline visual stage (hidden on desktop where sticky stage renders) */}
                <Link
                  className={`canvas-inline-stage canvas-stage-${project.slug}`}
                  href={`/projects/${project.slug}`}
                  transitionTypes={["nav-forward"]}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <ProjectVisualMedia project={project} />
                </Link>

                <div className="canvas-beat-copy">
                  <span className="canvas-beat-category mono">{project.category}</span>
                  <h3>
                    <Link
                      className="canvas-beat-title"
                      href={`/projects/${project.slug}`}
                      transitionTypes={["nav-forward"]}
                      onFocus={() => setActiveIndex(index)}
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="canvas-beat-summary">{project.summary}</p>
                  <ul className="canvas-beat-stack" aria-label={`${project.name} technologies`}>
                    {project.homepageStack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <div className="canvas-beat-actions">
                    <Link
                      className="canvas-beat-cta link-arrow-e"
                      href={`/projects/${project.slug}`}
                      transitionTypes={["nav-forward"]}
                      onFocus={() => setActiveIndex(index)}
                    >
                      Open case study <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    {externalLink ? (
                      <a
                        className="canvas-beat-ext link-arrow-ne"
                        href={externalLink.href}
                        target="_blank"
                        rel="noreferrer"
                        onFocus={() => setActiveIndex(index)}
                      >
                        {project.links?.demo ? "Live site" : "Repository"}{" "}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Right column: desktop sticky visual stage */}
        <div className="canvas-sticky-column">
          <div className="canvas-sticky-stage">
            <div className="canvas-stage-viewport">
              {projects.map((project, index) => {
                const isActive = index === activeIndex;
                const hasRealShot = Boolean(project.screenshots?.[0]);
                return (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    transitionTypes={["nav-forward"]}
                    tabIndex={-1}
                    aria-hidden={!hasRealShot || !isActive ? "true" : undefined}
                    className={[
                      "canvas-stage-slide",
                      `canvas-stage-${project.slug}`,
                      isActive ? "is-active" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={{ "--slide-index": index } as CSSProperties}
                  >
                    <div className="canvas-stage-media">
                      <ProjectVisualMedia project={project} />
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="canvas-stage-footer">
              <span className="canvas-stage-caption">
                {activeProject?.screenshots?.[0]
                  ? activeProject.screenshots[0].caption ?? activeProject.name
                  : "Abstract study · screenshots pending"}
              </span>
              <div className="canvas-progress-track" aria-hidden="true">
                <span className="canvas-progress-fill" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
