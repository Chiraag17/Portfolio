// ============================================================================
// Material System — Architectural Observatory Palette & Factory
// ============================================================================

import * as THREE from 'three';

// ─── Architectural Palette ───
// Monolithic concrete, dark structural steel, gunmetal, and restrained champagne trim.
// Dark but readable tonal separation: strictly non-sci-fi, matte-forward, zero neon.
export const PALETTE = {
  background: '#090a0e',      // Deep interior facility ambient
  charcoal: '#1c1e25',        // Dense architectural concrete walls
  graphite: '#2c303b',        // Primary structural members
  slate: '#3d4250',           // Mid-tone machined inner panels
  lightSlate: '#5a6072',      // Architectural joints / reveal seams
  darkSteel: '#262933',       // Overhead truss steel
  gunmetal: '#363b48',        // Machined instrument barrels & brackets
  bronzeTrim: '#4d463e',      // Muted dark bronze mechanical joints
  warmWhite: '#eae5de',       // Editorial signage & calibration gauge marks
  accent: '#d8c4a6',          // Subdued warm champagne / ivory instrument accent
  accentMuted: '#9e8c74',     // Matte bronze-gold accent for mechanical joints
  coolFill: '#5d677a',        // Soft environmental ambient fill
} as const;

/**
 * Architectural matte material — the foundational surface of the Observatory.
 * High roughness, restrained metalness, natural light diffusion.
 */
export function createArchitecturalMaterial(params?: {
  color?: string;
  roughness?: number;
  metalness?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: params?.color ?? PALETTE.charcoal,
    roughness: params?.roughness ?? 0.82,
    metalness: params?.metalness ?? 0.1,
  });
}

/**
 * Precision machined metal — for structural pylons, collars, and mechanical assemblies.
 * Controlled satin-matte specular response without looking like mirror chrome.
 */
export function createMetallicMaterial(params?: {
  color?: string;
  roughness?: number;
  metalness?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: params?.color ?? PALETTE.gunmetal,
    roughness: params?.roughness ?? 0.48,
    metalness: params?.metalness ?? 0.46,
  });
}

/**
 * Restrained instrument trim material — muted satin champagne metal.
 * Non-neon; uses low emissive solely for micro-contrast along bevels.
 */
export function createAccentMaterial(params?: {
  intensity?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: PALETTE.accent,
    emissive: PALETTE.accent,
    emissiveIntensity: params?.intensity ?? 0.16,
    roughness: 0.42,
    metalness: 0.62,
  });
}

// ─── Pre-built shared materials with deliberate tonal separation ───

export const MATERIALS = {
  // Massive architectural floor slabs (distinct dark graphite)
  floor: createArchitecturalMaterial({
    color: '#1a1c22',
    roughness: 0.76,
    metalness: 0.12,
  }),
  // Architectural slab seams & calibration lines
  floorSeam: new THREE.MeshBasicMaterial({
    color: PALETTE.lightSlate,
    transparent: true,
    opacity: 0.3,
  }),
  // Calibration concentric arcs
  floorGauge: new THREE.MeshBasicMaterial({
    color: PALETTE.warmWhite,
    transparent: true,
    opacity: 0.14,
  }),
  // Flanking monumental columns & porticos (readable against darker perimeter walls)
  pillar: createArchitecturalMaterial({
    color: '#343844',
    roughness: 0.82,
    metalness: 0.08,
  }),
  // Primary structural instrument & pavilion volumes
  structure: createArchitecturalMaterial({
    color: '#2c303b',
    roughness: 0.68,
    metalness: 0.22,
  }),
  // Precision machined inner aperture rings & stepped pavilion surfaces
  structureInner: createMetallicMaterial({
    color: '#3d4250',
    roughness: 0.44,
    metalness: 0.48,
  }),
  // Gunmetal mechanical collars, cores & brackets
  machinedSteel: createMetallicMaterial({
    color: '#363b48',
    roughness: 0.5,
    metalness: 0.46,
  }),
  // Subtle warm champagne instrument trim (restrained, non-neon)
  instrumentTrim: createAccentMaterial({ intensity: 0.18 }),
  // Matte plinth / podium stone (lifts pavilions cleanly off the floor slabs)
  plinthMatte: createArchitecturalMaterial({
    color: '#21242d',
    roughness: 0.9,
    metalness: 0.06,
  }),
  // Perimeter facility concrete walls (darker, rougher enclosure grounding silhouettes)
  facilityWall: createArchitecturalMaterial({
    color: '#191b22',
    roughness: 0.94,
    metalness: 0.04,
  }),
  // Structural overhead truss steel
  trussSteel: createArchitecturalMaterial({
    color: '#262933',
    roughness: 0.74,
    metalness: 0.3,
  }),
  // Central runway — subtly darker & smoother polished stone than outer floor slabs
  runwaySurface: createArchitecturalMaterial({
    color: '#15171d',
    roughness: 0.58,
    metalness: 0.18,
  }),
  // Recessed curb strip illumination along the runway edges
  curbGlow: new THREE.MeshBasicMaterial({
    color: '#d8c4a6',
    transparent: true,
    opacity: 0.12,
  }),
  // Subtle etched calibration arcs
  floorGaugeSubtle: new THREE.MeshBasicMaterial({
    color: '#eae5de',
    transparent: true,
    opacity: 0.09,
  }),
} as const;
