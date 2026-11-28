// ============================================================================
// useReveal — Scroll-triggered DOM element reveals
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '@/store/useStore';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface RevealOptions {
  /** Direction the element slides from */
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  /** Delay in seconds */
  delay?: number;
  /** Duration in seconds */
  duration?: number;
  /** Distance in pixels to travel */
  distance?: number;
}

/**
 * Returns a ref to attach to a DOM element.
 * When the element enters the viewport, it reveals with a subtle animation.
 * Respects prefers-reduced-motion.
 */
export function useReveal<T extends HTMLElement>({
  direction = 'up',
  delay = 0,
  duration = 0.8,
  distance = 40,
}: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const reducedMotion = useStore((s) => s.reducedMotion);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Set initial state
    if (reducedMotion) {
      // No animation — just handle opacity
      gsap.set(el, { opacity: 0 });
    } else {
      const translateMap = {
        up: { y: distance, x: 0 },
        down: { y: -distance, x: 0 },
        left: { x: distance, y: 0 },
        right: { x: -distance, y: 0 },
        none: { x: 0, y: 0 },
      };
      const { x, y } = translateMap[direction];
      gsap.set(el, { opacity: 0, x, y });
    }

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        if (reducedMotion) {
          gsap.to(el, { opacity: 1, duration: 0.3, delay });
        } else {
          gsap.to(el, {
            opacity: 1,
            x: 0,
            y: 0,
            duration,
            delay,
            ease: 'power2.out',
          });
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [direction, delay, duration, distance, reducedMotion]);

  return ref;
}
