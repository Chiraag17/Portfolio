// ============================================================================
// Material System — Reusable material factory for the Observatory
// ============================================================================

import * as THREE from 'three';

// ─── Refined Architectural Palette ───
// Carefully tuned for high-contrast architectural visibility in Three.js physical lighting
export const PALETTE = {
  background: '#08080a',
  charcoal: '#222328',
  graphite: '#32343c',
  slate: '#444752',
  lightSlate: '#606472',
  darkSteel: '#2a2c34',
  warmWhite: '#f5f0eb',
  accent: '#ffd6a5',
  accentBright: '#ffe4c4',
  coolFill: '#8898aa',
} as const;

/**
 * Architectural matte material — the default surface of the Observatory.
 * Slate/graphite tones with clear visibility and clean specular response.
 */
export function createArchitecturalMaterial(params?: {
  color?: string;
  roughness?: number;
  metalness?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: params?.color ?? PALETTE.charcoal,
    roughness: params?.roughness ?? 0.75,
    metalness: params?.metalness ?? 0.15,
  });
}

/**
 * Metallic accent material — for structural highlights, rings, and edges.
 */
export function createMetallicMaterial(params?: {
  color?: string;
  roughness?: number;
  metalness?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: params?.color ?? PALETTE.darkSteel,
    roughness: params?.roughness ?? 0.28,
    metalness: params?.metalness ?? 0.75,
  });
}

/**
 * Emissive accent material — warm tungsten glow.
 */
export function createEmissiveMaterial(
  color?: string,
  intensity?: number,
): THREE.MeshStandardMaterial {
  const c = color ?? PALETTE.accent;
  return new THREE.MeshStandardMaterial({
    color: c,
    emissive: c,
    emissiveIntensity: intensity ?? 0.6,
    roughness: 0.3,
    metalness: 0.3,
  });
}

// ─── Pre-built shared materials ───

export const MATERIALS = {
  floor: createArchitecturalMaterial({
    color: '#1a1b20',
    roughness: 0.85,
    metalness: 0.1,
  }),
  pillar: createArchitecturalMaterial({
    color: '#343740',
    roughness: 0.7,
    metalness: 0.2,
  }),
  structure: createArchitecturalMaterial({
    color: '#282a32',
    roughness: 0.65,
    metalness: 0.25,
  }),
  structureInner: createMetallicMaterial({
    color: '#424654',
    roughness: 0.3,
    metalness: 0.7,
  }),
  accentRing: createEmissiveMaterial(PALETTE.accent, 0.7),
  darkMatte: createArchitecturalMaterial({
    color: '#18191e',
    roughness: 0.9,
    metalness: 0.05,
  }),
  lightMatte: createArchitecturalMaterial({
    color: PALETTE.slate,
    roughness: 0.6,
    metalness: 0.2,
  }),
} as const;
