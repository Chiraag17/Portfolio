"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export function InkInteraction({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = host.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    element.style.setProperty("--ink-pointer-x", `${Math.round(x * 14)}px`);
    element.style.setProperty("--ink-pointer-y", `${Math.round(y * 10)}px`);
  }

  function settle() {
    host.current?.style.setProperty("--ink-pointer-x", "0px");
    host.current?.style.setProperty("--ink-pointer-y", "0px");
  }

  return <div ref={host} className="ink-interaction" onPointerMove={move} onPointerLeave={settle}>{children}</div>;
}
