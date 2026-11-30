// ============================================================================
// Material System — Architectural Observatory Palette & Factory
// ============================================================================

import * as THREE from 'three';

// ─── Architectural Palette ───
// Inspired by monolithic concrete, dark structural steel, gunmetal, and champagne trim.
// Strictly non-sci-fi: no neon, no radioactive colors, no chrome-everywhere.
export const PALETTE = {
  background: '#07080a',      // Deep interior facility ambient
  charcoal: '#18191e',        // Dense architectural concrete
  graphite: '#252730',        // Structural graphite members
  slate: '#363944',           // Mid-tone architectural panels
  lightSlate: '#4e5262',      // Highlight edges / lintels
  darkSteel: '#1e2026',       // Heavy industrial framing / pylons
  gunmetal: '#30343f',        // Machined instrument barrels
  bronzeTrim: '#443f38',      // Muted dark bronze mechanical joints
  warmWhite: '#eae5de',       // Editorial signage & calibration gauge marks
  accent: '#d8c4a6',          // Subdued warm champagne / ivory instrument accent
  accentMuted: '#9e8c74',     // Matte bronze-gold accent for mechanical joints
  coolFill: '#505663',        // Soft environmental ambient fill
} as const;

/**
 * Architectural matte material — the foundational surface of the Observatory.
 * High roughness, subtle metalness, natural light diffusion.
 */
export function createArchitecturalMaterial(params?: {
  color?: string;
  roughness?: number;
  metalness?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: params?.color ?? PALETTE.charcoal,
    roughness: params?.roughness ?? 0.82,
    metalness: params?.metalness ?? 0.12,
  });
}

/**
 * Precision machined metal — for structural pylons, collars, and mechanical assemblies.
 * Controlled semi-matte specular response without looking like mirror chrome.
 */
export function createMetallicMaterial(params?: {
  color?: string;
  roughness?: number;
  metalness?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: params?.color ?? PALETTE.darkSteel,
    roughness: params?.roughness ?? 0.45,
    metalness: params?.metalness ?? 0.65,
  });
}

/**
 * Restrained instrument trim material — muted champagne metal.
 * NOT neon; uses low emissive intensity solely for micro-contrast under shadows.
 */
export function createAccentMaterial(params?: {
  intensity?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: PALETTE.accent,
    emissive: PALETTE.accent,
    emissiveIntensity: params?.intensity ?? 0.12, // Subdued, non-neon
    roughness: 0.38,
    metalness: 0.72,
  });
}

// ─── Pre-built shared materials ───

export const MATERIALS = {
  // Massive architectural floor slabs
  floor: createArchitecturalMaterial({
    color: '#141519',
    roughness: 0.72,
    metalness: 0.18,
  }),
  // Architectural slab seams & calibration lines
  floorSeam: new THREE.MeshBasicMaterial({
    color: PALETTE.slate,
    transparent: true,
    opacity: 0.25,
  }),
  // Calibration concentric arcs
  floorGauge: new THREE.MeshBasicMaterial({
    color: PALETTE.warmWhite,
    transparent: true,
    opacity: 0.12,
  }),
  // Flanking monumental columns & porticos
  pillar: createArchitecturalMaterial({
    color: '#282a33',
    roughness: 0.85,
    metalness: 0.1,
  }),
  // Primary structural instrument framing
  structure: createArchitecturalMaterial({
    color: '#20222a',
    roughness: 0.68,
    metalness: 0.32,
  }),
  // Precision machined inner aperture barrels & rings
  structureInner: createMetallicMaterial({
    color: '#343844',
    roughness: 0.38,
    metalness: 0.68,
  }),
  // Gunmetal mechanical collars & brackets
  machinedSteel: createMetallicMaterial({
    color: '#242730',
    roughness: 0.48,
    metalness: 0.58,
  }),
  // Subtle warm champagne instrument collar (low emissive, no neon)
  instrumentTrim: createAccentMaterial({ intensity: 0.15 }),
  // Matte dark plinth / podium stone
  plinthMatte: createArchitecturalMaterial({
    color: '#131418',
    roughness: 0.92,
    metalness: 0.06,
  }),
  // Perimeter facility concrete walls (rougher than structure for contrast)
  facilityWall: createArchitecturalMaterial({
    color: '#16171c',
    roughness: 0.94,
    metalness: 0.06,
  }),
  // Structural overhead truss steel
  trussSteel: createArchitecturalMaterial({
    color: '#1f2128',
    roughness: 0.75,
    metalness: 0.4,
  }),
  // Central runway — slightly more polished than surrounding floor
  runwaySurface: createArchitecturalMaterial({
    color: '#131418',
    roughness: 0.62,
    metalness: 0.22,
  }),
  // Recessed curb strip illumination along the runway edges
  curbGlow: new THREE.MeshBasicMaterial({
    color: '#d8c4a6',
    transparent: true,
    opacity: 0.08,
  }),
  // Near-invisible calibration arcs (reduced from 0.12)
  floorGaugeSubtle: new THREE.MeshBasicMaterial({
    color: '#eae5de',
    transparent: true,
    opacity: 0.06,
  }),
} as const;
