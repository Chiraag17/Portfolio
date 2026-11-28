// ============================================================================
// Section Data — The Observatory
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
    label: 'WORK',
    index: '02',
    scrollRange: [0.18, 0.35],
    cameraKeyframeId: 'observatory-enter',
  },
  {
    id: 'projects',
    label: 'SYSTEMS',
    index: '03',
    scrollRange: [0.35, 0.68],
    cameraKeyframeId: 'projects-build',
  },
  {
    id: 'experience',
    label: 'EXPERIENCE',
    index: '04',
    scrollRange: [0.68, 0.78],
    cameraKeyframeId: 'experience-enter',
  },
  {
    id: 'about',
    label: 'ABOUT',
    index: '05',
    scrollRange: [0.78, 0.88],
    cameraKeyframeId: 'about-enter',
  },
  {
    id: 'contact',
    label: 'CONTACT',
    index: '06',
    scrollRange: [0.88, 1.0],
    cameraKeyframeId: 'contact-enter',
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
  // Fallback to last section
  return SECTIONS[SECTIONS.length - 1];
}
