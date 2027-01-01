"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { portfolioSections, siteMeta } from "@/lib/content";
import type { RouteMode } from "@/components/motion-primitives";

export function SiteHeader() {
  const [routeMode, setRouteMode] = useState<RouteMode | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledSection, setScrolledSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isProjectRoute = routeMode === "project";

  useEffect(() => {
    const syncFromDom = (next?: RouteMode) => {
      if (next) {
        setRouteMode(next);
        return;
      }
      const attr = document.documentElement.dataset.routeMode;
      if (attr === "home" || attr === "project" || attr === "other") {
        setRouteMode(attr);
        return;
      }
      const path = window.location.pathname;
      if (path === "/") setRouteMode("home");
      else if (path.startsWith("/projects/")) setRouteMode("project");
      else setRouteMode("other");
    };

    const handleRouteEvent = (event: Event) => {
      const detail = (event as CustomEvent<RouteMode>).detail;
      syncFromDom(detail);
    };

    const handlePopState = () => syncFromDom();

    syncFromDom();
    window.addEventListener("portfolio:route", handleRouteEvent);
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("portfolio:route", handleRouteEvent);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header || routeMode !== "home") {
      header?.removeAttribute("data-surface");
      return;
    }
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".fn-home > section"));
    let frame = 0;
    const update = () => {
      frame = 0;
      // Read each section once, then write. A point within the viewport avoids
      // comparing intersection ratios of sections with very different heights.
      const bounds = sections.map(el => ({ el, rect: el.getBoundingClientRect() }));
      const readingLine = Math.min(innerHeight * .3, 240);
      const current = bounds.find(({ rect }) => rect.top <= readingLine && rect.bottom > readingLine);
      const surface = bounds.find(({ rect }) => rect.top <= header.offsetHeight && rect.bottom > header.offsetHeight);
      setScrolledSection(current?.el.id || null);
      header.dataset.surface = surface && ["work", "about"].includes(surface.el.id) ? "light" : "dark";
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resize = new ResizeObserver(schedule);
    sections.forEach(el => resize.observe(el));
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      header.removeAttribute("data-surface");
    };
  }, [routeMode]);

  const activeId = isProjectRoute ? "work" : routeMode === "home" ? scrolledSection : null;

  return (
    <header ref={headerRef} className="site-header page-gutter">
      <Link
        className="brand"
        href="/#top"
        aria-label={`${siteMeta.monogram}. ${siteMeta.name}, home`}
        transitionTypes={isProjectRoute ? ["nav-back"] : undefined}
        onClick={() => setMenuOpen(false)}
      >
        <span className="brand-monogram" aria-hidden="true">CM<span>.</span></span>
        <span className="brand-wordmark">{siteMeta.name}</span>
      </Link>
      <button
        ref={toggleRef}
        className="nav-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>
      <nav
        id="site-navigation"
        className={menuOpen ? "site-navigation is-open" : "site-navigation"}
        aria-label="Main navigation"
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== toggleRef.current) setMenuOpen(false); }}
      >
        <ul>
          {portfolioSections.map(({ label, id }) => {
            const isActive = activeId === id;
            return (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={isActive ? "is-active" : undefined}
                  transitionTypes={isProjectRoute ? ["nav-back"] : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <a
        className="header-github link-arrow-ne"
        href={siteMeta.githubProfileUrl}
        target="_blank"
        rel="noreferrer"
      >
        GitHub <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </header>
  );
}
