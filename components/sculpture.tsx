"use client";

import { useEffect, useRef } from "react";

export function Sculpture() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const media = matchMedia("(min-width:681px) and (prefers-reduced-motion:no-preference)");
    const slots = [el, ...document.querySelectorAll<HTMLElement>(".section-study")];
    let target: HTMLElement = el;
    let visible = false;
    let disposed = false;
    let pending = false;
    let failed = false;
    let scene: ReturnType<typeof import("./sculpture-scene").mount> | undefined;

    async function sync() {
      if (!media.matches || !visible || document.hidden || disposed) {
        scene?.pause();
        if (!media.matches) target.removeAttribute("data-ready");
        return;
      }
      if (!scene && !pending && !failed) {
        pending = true;
        try {
          const { mount } = await import("./sculpture-scene");
          if (!disposed && media.matches && visible && !document.hidden) scene = mount(el!);
        } catch {
          failed = true;
        } finally {
          pending = false;
        }
      }
      if (!disposed && visible && media.matches && !document.hidden) {
        scene?.play(target, Math.max(0, slots.indexOf(target)));
      }
    }

    const intersections = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          intersections.set(entry.target, entry.intersectionRatio);
        }
        const next = slots
          .filter((slot) => (intersections.get(slot) ?? 0) > 0)
          .sort((a, b) => (intersections.get(b) ?? 0) - (intersections.get(a) ?? 0))[0];
        visible = Boolean(next);
        if (next) target = next;
        void sync();
      },
      { threshold: [0, 0.15, 0.35, 0.55, 0.75, 1] },
    );

    slots.forEach((slot) => observer.observe(slot));
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      disposed = true;
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={host} className="sculpture-stage">
      <div className="sculpture">
        <span className="sculpture-inner" />
      </div>
    </div>
  );
}
