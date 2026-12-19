"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type ObserverCallback = () => void;

const callbacks = new WeakMap<Element, ObserverCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
            const cb = callbacks.get(entry.target);
            if (cb) {
              cb();
              callbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );
  }
  return sharedObserver;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useScrollReveal(ref: React.RefObject<HTMLElement | null>, immediate: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (immediate || prefersReducedMotion()) {
      el.setAttribute("data-reveal", "visible");
      return;
    }

    const rect = el.getBoundingClientRect();
    // Keep above-the-fold and already-passed elements immediately visible (progressive enhancement)
    if (rect.top < window.innerHeight * 0.96) {
      el.setAttribute("data-reveal", "visible");
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      el.setAttribute("data-reveal", "visible");
      return;
    }

    el.setAttribute("data-reveal", "pending");
    callbacks.set(el, () => {
      el.setAttribute("data-reveal", "visible");
    });
    observer.observe(el);

    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, [ref, immediate]);
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  immediate?: boolean;
  variant?: "rise" | "fade" | "rule" | "scale";
};

export function Reveal({
  children,
  className,
  delayMs = 0,
  immediate = false,
  variant = "rise",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, immediate);

  const style: CSSProperties | undefined =
    delayMs > 0 ? ({ "--reveal-delay": `${delayMs}ms` } as CSSProperties) : undefined;

  return (
    <div
      ref={ref}
      className={className ? `motion-reveal ${className}` : "motion-reveal"}
      data-reveal-variant={variant}
      style={style}
    >
      {children}
    </div>
  );
}

type MaskHeadingProps = {
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  immediate?: boolean;
  children: ReactNode;
};

export function MaskHeading({
  as = "h2",
  id,
  className,
  immediate = false,
  children,
}: MaskHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  useScrollReveal(ref, immediate);

  const Tag = as;
  const classes = ["mask-heading", immediate ? "mask-heading-immediate" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} id={id} className={classes}>
      {children}
    </Tag>
  );
}

type MaskLineProps = {
  children: ReactNode;
  delayMs?: number;
  className?: string;
};

export function MaskLine({ children, delayMs = 0, className }: MaskLineProps) {
  const style: CSSProperties | undefined =
    delayMs > 0 ? ({ "--mask-delay": `${delayMs}ms` } as CSSProperties) : undefined;

  return (
    <span className={className ? `mask-line ${className}` : "mask-line"} style={style}>
      <span className="mask-line-inner">{children}</span>
    </span>
  );
}

export function TimelineRule({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, false);

  return (
    <div
      ref={ref}
      className={className ? `timeline-rule ${className}` : "timeline-rule"}
      aria-hidden="true"
    />
  );
}

export type RouteMode = "home" | "project" | "other";

export function RouteMarker({ mode }: { mode: RouteMode }) {
  useEffect(() => {
    document.documentElement.dataset.routeMode = mode;
    window.dispatchEvent(new CustomEvent<RouteMode>("portfolio:route", { detail: mode }));
  }, [mode]);

  return null;
}
