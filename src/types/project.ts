// ============================================================================
// Project Data Types — The Observatory
// ============================================================================

export interface Project {
  /** Unique slug */
  id: string;
  /** Display title */
  title: string;
  /** Short one-line tagline */
  tagline: string;
  /** Full description (2–3 sentences) */
  description: string;
  /** Observatory zone this project belongs to */
  zone: 'build' | 'think' | 'secure' | 'explore';
  /** Technologies used */
  tech: string[];
  /** Links (live site, GitHub, etc.) */
  links: ProjectLink[];
  /** Key metrics or highlights */
  highlights?: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'live' | 'demo' | 'paper' | 'other';
}
