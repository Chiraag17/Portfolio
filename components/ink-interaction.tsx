"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

export function InkInteraction({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  function flush() {
    rafRef.current = null;
    const element = host.current;
    const next = pendingRef.current;
    if (!element || !next) return;
    element.style.setProperty("--ink-pointer-x", `${next.x.toFixed(1)}px`);
    element.style.setProperty("--ink-pointer-y", `${next.y.toFixed(1)}px`);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const element = host.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    pendingRef.current = { x: x * 20, y: y * 14 };

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(flush);
    }
  }

  function settle() {
    pendingRef.current = { x: 0, y: 0 };
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(flush);
    }
  }

  return (
    <div
      ref={host}
      className="ink-interaction"
      onPointerMove={move}
      onPointerLeave={settle}
    >
      {children}
    </div>
  );
}
