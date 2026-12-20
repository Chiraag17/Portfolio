"use client";

import { useEffect, useRef } from "react";
import { HeroRibbonFallback } from "@/components/studio-ribbon-fallback";

export function Sculpture() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const media = matchMedia("(min-width:681px) and (prefers-reduced-motion:no-preference)");
    let visible = false;
    let disposed = false;
    let pending = false;
    let failed = false;
    let scene: ReturnType<typeof import("./sculpture-scene").mount> | undefined;

    async function sync() {
      if (!media.matches || !visible || document.hidden || disposed) {
        scene?.pause();
        if (!media.matches) el?.removeAttribute("data-ready");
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
        scene?.play();
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio > 0);
        void sync();
      },
      { threshold: [0, 0.1, 0.25] },
    );

    observer.observe(el);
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
      <div className="sculpture-fallback" aria-hidden="true">
        <HeroRibbonFallback />
      </div>
    </div>
  );
}
