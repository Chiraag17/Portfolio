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
    description: 'Full-stack engineering — systems that ship',
    position: [-20, 0, -30],
    cameraPosition: [-8, 3, -25],
    cameraTarget: [-12, 1, -32],
    personality: 'modular',
    accentColor: '#ffd6a5',
  },
  {
    id: 'think',
    name: 'THINK',
    description: 'AI & ML — intelligence by design',
    position: [20, 0, -30],
    cameraPosition: [8, 3, -32],
    cameraTarget: [12, 1, -38],
    personality: 'flowing',
    accentColor: '#ffd6a5',
  },
  {
    id: 'secure',
    name: 'SECURE',
    description: 'Cybersecurity — defense in depth',
    position: [0, 0, -50],
    cameraPosition: [0, 4, -40],
    cameraTarget: [0, 2, -48],
    personality: 'networked',
    accentColor: '#ffd6a5',
  },
  {
    id: 'explore',
    name: 'EXPLORE',
    description: 'Experiments & open-source — curiosity-driven work',
    position: [0, 0, -65],
    cameraPosition: [0, 3, -58],
    cameraTarget: [0, 1.5, -65],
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
