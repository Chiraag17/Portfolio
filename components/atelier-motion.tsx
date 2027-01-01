"use client";

import { useEffect } from "react";

/** Optional motion only: server-rendered content is never hidden awaiting JS. */
export function AtelierMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".fn-home");
    if (!root || !("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const animations = new Map<Element, Animation>();
    const seen = new WeakSet<Element>();
    const elements = root.querySelectorAll<HTMLElement>("[data-atelier-motion]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          animations.get(entry.target)?.finish();
          continue;
        }
        if (seen.has(entry.target) || reduced.matches) continue;
        seen.add(entry.target);
        const el = entry.target as HTMLElement;
        const kind = el.dataset.atelierMotion;
        const image = kind === "image";
        const line = kind === "line";
        const frames: Keyframe[] = image
          ? [{ clipPath: !fine.matches ? "inset(4% 0 0 0)" : el.closest(".atelier-blog") ? "inset(0 12% 0 0)" : el.closest(".atelier-rent") ? "inset(12% 0 0 0)" : "inset(3% 0 3% 0)", opacity: .65 }, { clipPath: "inset(0% 0 0% 0)", opacity: 1 }]
          : line
            ? [{ opacity: .55, transform: "translateX(-12px)" }, { opacity: 1, transform: "none" }]
            : [{ opacity: .65, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }];
        // Focused content is always immediately usable, even during a reveal.
        if (el.contains(document.activeElement)) continue;
        const animation = el.animate(frames, {
          duration: image ? (el.closest(".atelier-auv") ? 1000 : 800) : 650,
          delay: line ? Number(el.dataset.motionDelay ?? 0) : 0,
          easing: "cubic-bezier(.22,1,.36,1)",
        });
        animations.set(el, animation);
        animation.onfinish = () => { animations.delete(el); observer.unobserve(el); };
      }
    }, { threshold: .08, rootMargin: "0px 0px -24px 0px" });
    const observe = () => {
      if (reduced.matches) {
        observer.disconnect();
        animations.forEach(animation => animation.cancel());
        animations.clear();
      } else elements.forEach(el => { if (!seen.has(el)) observer.observe(el); });
    };
    const focus = (event: FocusEvent) => {
      animations.forEach((animation, el) => {
        if (el.contains(event.target as Node)) animation.finish();
      });
    };
    const hero = root.querySelector<HTMLElement>(".fn-hero");
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      hero?.style.removeProperty("--light-x");
      hero?.style.removeProperty("--light-y");
    };
    const pointer = (event: PointerEvent) => {
      if (reduced.matches || !fine.matches || event.pointerType !== "mouse") return;
      x = (event.clientX / innerWidth - .5) * 36;
      y = (event.clientY / innerHeight - .5) * 24;
      if (!frame) frame = requestAnimationFrame(() => {
        hero?.style.setProperty("--light-x", `${x}px`);
        hero?.style.setProperty("--light-y", `${y}px`);
        frame = 0;
      });
    };
    const preference = () => { reset(); observe(); };
    const visibility = () => {
      if (document.hidden) { reset(); animations.forEach(animation => animation.finish()); }
    };
    observe();
    reduced.addEventListener("change", preference);
    fine.addEventListener("change", reset);
    root.addEventListener("focusin", focus);
    hero?.addEventListener("pointermove", pointer, { passive: true });
    hero?.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      reduced.removeEventListener("change", preference);
      fine.removeEventListener("change", reset);
      root.removeEventListener("focusin", focus);
      hero?.removeEventListener("pointermove", pointer);
      hero?.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", visibility);
      reset();
    };
  }, []);
  return null;
}
