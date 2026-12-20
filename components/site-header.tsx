"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { portfolioSections, siteMeta } from "@/lib/content";
import type { RouteMode } from "@/components/motion-primitives";
import { SignatureMark } from "@/components/ink-artwork";

export function SiteHeader() {
  const [routeMode, setRouteMode] = useState<RouteMode | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledSection, setScrolledSection] = useState<string | null>(null);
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
    if (routeMode !== "home" || typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const sectionElements = portfolioSections
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const updateActive = () => {
      if (window.scrollY < 180) {
        setScrolledSection(null);
        return;
      }

      let bestId: string | null = null;
      let bestScore = 0;

      for (const el of sectionElements) {
        const ratio = visibleRatios.get(el.id) ?? 0;
        if (ratio > bestScore) {
          bestScore = ratio;
          bestId = el.id;
        }
      }

      if (bestId) {
        setScrolledSection(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.intersectionRatio);
        }
        updateActive();
      },
      {
        rootMargin: "-18% 0px -48% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));

    const heroEl = document.getElementById("top");
    let heroObserver: IntersectionObserver | null = null;
    if (heroEl) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.intersectionRatio > 0.65) {
              setScrolledSection(null);
            }
          }
        },
        { threshold: [0.65] },
      );
      heroObserver.observe(heroEl);
    }

    return () => {
      observer.disconnect();
      heroObserver?.disconnect();
    };
  }, [routeMode]);

  const activeId = isProjectRoute ? "work" : routeMode === "home" ? scrolledSection : null;

  return (
    <header className="site-header page-gutter">
      <Link
        className="brand"
        href="/#top"
        aria-label={`${siteMeta.name}, home`}
        transitionTypes={isProjectRoute ? ["nav-back"] : undefined}
        onClick={() => setMenuOpen(false)}
      >
        <SignatureMark className="brand-signature" />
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
