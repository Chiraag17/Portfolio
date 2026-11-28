// ============================================================================
// useCameraTransition — Imperative camera moves for nav clicks
// ============================================================================

'use client';

import { useCallback, useRef } from 'react';
import gsap from 'gsap';
import { useStore } from '@/store/useStore';
import { CAMERA_KEYFRAMES } from './cameraKeyframes';

/**
 * Provides an imperative function to animate the camera to a specific
 * section when the user clicks a navigation item.
 * 
 * This works by:
 * 1. Calculating the target scroll position from the section's keyframe
 * 2. Smoothly animating window.scrollTo to that position
 * 3. ScrollTrigger automatically updates the camera via the scroll bridge
 * 
 * This avoids fighting with the scroll-driven camera system.
 */
export function useCameraTransition() {
  const setIsTransitioning = useStore((s) => s.setIsTransitioning);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const transitionTo = useCallback((keyframeId: string) => {
    // Find the target keyframe
    const keyframe = CAMERA_KEYFRAMES.find((k) => k.id === keyframeId);
    if (!keyframe) return;

    // Kill any existing transition
    if (tweenRef.current) {
      tweenRef.current.kill();
    }

    setIsTransitioning(true);

    // Calculate the target scroll position in pixels
    const scrollContainer = document.querySelector('.scroll-container');
    if (!scrollContainer) return;

    const totalHeight = scrollContainer.scrollHeight - window.innerHeight;
    const targetScrollY = keyframe.scrollProgress * totalHeight;

    // Animate the scroll position — ScrollTrigger will handle camera updates
    const scrollObj = { y: window.scrollY };
    tweenRef.current = gsap.to(scrollObj, {
      y: targetScrollY,
      duration: 2,
      ease: 'power2.inOut',
      onUpdate: () => {
        window.scrollTo(0, scrollObj.y);
      },
      onComplete: () => {
        setIsTransitioning(false);
        tweenRef.current = null;
      },
    });
  }, [setIsTransitioning]);

  return { transitionTo };
}
