// ============================================================================
// Material System — Reusable material factory for the Observatory
// ============================================================================

import * as THREE from 'three';

// ─── Palette ───
export const PALETTE = {
  background: '#0a0a0a',
  charcoal: '#1a1a1a',
  graphite: '#2a2a2a',
  slate: '#3a3a3a',
  darkSteel: '#252525',
  warmWhite: '#f5f0eb',
  accent: '#ffd6a5',
  coolFill: '#b0c4de',
} as const;

/**
 * Architectural matte material — the default surface of the Observatory.
 * Charcoal/graphite tones, low metalness, high roughness.
 */
export function createArchitecturalMaterial(params?: {
  color?: string;
  roughness?: number;
  metalness?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: params?.color ?? PALETTE.charcoal,
    roughness: params?.roughness ?? 0.88,
    metalness: params?.metalness ?? 0.08,
  });
}

/**
 * Metallic accent material — for structural highlights and edges.
 */
export function createMetallicMaterial(params?: {
  color?: string;
  roughness?: number;
  metalness?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: params?.color ?? PALETTE.darkSteel,
    roughness: params?.roughness ?? 0.35,
    metalness: params?.metalness ?? 0.65,
  });
}

/**
 * Emissive accent material — low-intensity warm glow for visual accents.
 * Used sparingly to draw the eye.
 */
export function createEmissiveMaterial(
  color?: string,
  intensity?: number,
): THREE.MeshStandardMaterial {
  const c = color ?? PALETTE.accent;
  return new THREE.MeshStandardMaterial({
    color: c,
    emissive: c,
    emissiveIntensity: intensity ?? 0.4,
    roughness: 0.5,
    metalness: 0.2,
  });
}

// ─── Pre-built shared materials (avoid re-creating per instance) ───

export const MATERIALS = {
  floor: createArchitecturalMaterial({
    color: '#141414',
    roughness: 0.92,
    metalness: 0.05,
  }),
  pillar: createArchitecturalMaterial({
    color: PALETTE.graphite,
    roughness: 0.82,
    metalness: 0.12,
  }),
  structure: createArchitecturalMaterial({
    color: '#1e1e1e',
    roughness: 0.78,
    metalness: 0.15,
  }),
  structureInner: createMetallicMaterial({
    color: '#2d2d2d',
    roughness: 0.4,
    metalness: 0.55,
  }),
  accentRing: createEmissiveMaterial(PALETTE.accent, 0.3),
  darkMatte: createArchitecturalMaterial({
    color: '#151515',
    roughness: 0.95,
    metalness: 0.03,
  }),
  lightMatte: createArchitecturalMaterial({
    color: PALETTE.slate,
    roughness: 0.85,
    metalness: 0.1,
  }),
} as const;
