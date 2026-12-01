// ============================================================================
// Zone Definitions — The Observatory
// ============================================================================

export interface Zone {
  /** Unique zone identifier */
  id: string;
  /** Display name */
  name: string;
  /** Short description of the zone's focus */
  description: string;
  /** World position [x, y, z] of the zone center */
  position: [number, number, number];
  /** Camera position when viewing this zone */
  cameraPosition: [number, number, number];
  /** Camera lookAt target for this zone */
  cameraTarget: [number, number, number];
  /** Visual identity hint for the zone */
  personality: 'modular' | 'flowing' | 'networked' | 'experimental';
  /** Associated accent color (all currently share the main accent) */
  accentColor: string;
}

export const ZONES: Zone[] = [
  {
    id: 'build',
    name: 'BUILD',
    description: 'Engineering systems — autonomous AI pipelines and full-stack platforms',
    position: [-20, 0, -30],
    cameraPosition: [-8.5, 4.2, -26.5],
    cameraTarget: [-20, 2.8, -30],
    personality: 'modular',
    accentColor: '#ffd6a5',
  },
  {
    id: 'think',
    name: 'THINK',
    description: 'Systems & architecture — first-principles engineering thinking',
    position: [20, 0, -30],
    cameraPosition: [8.5, 4.2, -26.5],
    cameraTarget: [20, 2.8, -30],
    personality: 'flowing',
    accentColor: '#ffd6a5',
  },
  {
    id: 'secure',
    name: 'SECURE',
    description: 'Resilience & depth — reliability, infrastructure, and system integrity',
    position: [0, 0, -50],
    cameraPosition: [0, 4.2, -37.5],
    cameraTarget: [0, 2.6, -50],
    personality: 'networked',
    accentColor: '#ffd6a5',
  },
  {
    id: 'explore',
    name: 'EXPLORE',
    description: 'Horizon & contact — background, experience, skills, and direct contact',
    position: [0, 0, -65],
    cameraPosition: [-3.2, 4.3, -55.5],
    cameraTarget: [0, 2.3, -65],
    personality: 'experimental',
    accentColor: '#ffd6a5',
  },
];

/**
 * Returns a zone by its ID.
 */
export function getZoneById(id: string): Zone | undefined {
  return ZONES.find((z) => z.id === id);
}
