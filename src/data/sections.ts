// ============================================================================
// Section Data — The Observatory Exhibition Index
// ============================================================================

import type { Section } from '@/types/scene';

/**
 * Master navigation & spatial stop definitions.
 * Every section maps deliberately to a physical region of the Observatory
 * and a primary camera keyframe in cameraKeyframes.ts.
 */
export const SECTIONS: Section[] = [
  {
    id: 'intro',
    label: 'INTRO',
    index: '01',
    title: 'Aperture Threshold',
    subtitle: 'Cinematic entrance through the primary collimator instrument.',
    scrollRange: [0.0, 0.18],
    cameraKeyframeId: 'intro-start',
  },
  {
    id: 'observatory',
    label: 'OBSERVATORY',
    index: '02',
    title: 'The Observatory',
    subtitle:
      'Chiraag Mutupuri — AI, ML & Systems Engineering. An interactive architecture for exploring software built with technical depth.',
    scrollRange: [0.18, 0.34],
    cameraKeyframeId: 'observatory-enter',
  },
  {
    id: 'build',
    label: 'BUILD',
    index: '03',
    title: 'Engineering Systems',
    subtitle:
      'Primary project pavilion — autonomous AI pipelines, full-stack platforms, and production software.',
    scrollRange: [0.34, 0.52],
    cameraKeyframeId: 'build-enter',
  },
  {
    id: 'think',
    label: 'THINK',
    index: '04',
    title: 'Systems & Architecture',
    subtitle:
      'Analytical pavilion — problem framing, system architecture, and first-principles engineering trade-offs.',
    scrollRange: [0.52, 0.68],
    cameraKeyframeId: 'think-enter',
  },
  {
    id: 'secure',
    label: 'SECURE',
    index: '05',
    title: 'Resilience & Depth',
    subtitle:
      'Perimeter bastion — infrastructure reliability, defensive boundaries, and deeper technical craft.',
    scrollRange: [0.68, 0.84],
    cameraKeyframeId: 'secure-enter',
  },
  {
    id: 'explore',
    label: 'EXPLORE',
    index: '06',
    title: 'Horizon & Contact',
    subtitle:
      'Overlook terrace — background, technical stack, engineering experience, and direct channels.',
    scrollRange: [0.84, 1.0],
    cameraKeyframeId: 'explore-enter',
  },
];

/**
 * Normalized scroll progress where the intro completes and the main
 * Observatory hall is revealed.
 */
export const INTRO_COMPLETE_PROGRESS = 0.18;

/**
 * Returns the section that contains the given scroll progress.
 */
export function getSectionAtProgress(progress: number): Section {
  const clamped = Math.max(0, Math.min(1, progress));
  for (const section of SECTIONS) {
    if (clamped >= section.scrollRange[0] && clamped < section.scrollRange[1]) {
      return section;
    }
  }
  return SECTIONS[SECTIONS.length - 1];
}
