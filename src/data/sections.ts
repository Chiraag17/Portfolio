// ============================================================================
// Section Data — The Observatory Exhibition Index
// ============================================================================

import type { Section } from '@/types/scene';

export const SECTIONS: Section[] = [
  {
    id: 'intro',
    label: 'INTRO',
    index: '01',
    scrollRange: [0, 0.18],
    cameraKeyframeId: 'intro-darkness',
  },
  {
    id: 'observatory',
    label: 'OBSERVATORY',
    index: '02',
    scrollRange: [0.18, 0.35],
    cameraKeyframeId: 'observatory-enter',
  },
  {
    id: 'build',
    label: 'BUILD',
    index: '03',
    scrollRange: [0.35, 0.50],
    cameraKeyframeId: 'projects-build',
  },
  {
    id: 'think',
    label: 'THINK',
    index: '04',
    scrollRange: [0.50, 0.65],
    cameraKeyframeId: 'projects-think',
  },
  {
    id: 'secure',
    label: 'SECURE',
    index: '05',
    scrollRange: [0.65, 0.80],
    cameraKeyframeId: 'projects-secure',
  },
  {
    id: 'explore',
    label: 'EXPLORE',
    index: '06',
    scrollRange: [0.80, 1.0],
    cameraKeyframeId: 'about-enter',
  },
];

/**
 * Returns the section that contains the given scroll progress.
 */
export function getSectionAtProgress(progress: number): Section {
  for (const section of SECTIONS) {
    if (progress >= section.scrollRange[0] && progress < section.scrollRange[1]) {
      return section;
    }
  }
  return SECTIONS[SECTIONS.length - 1];
}
