// ============================================================================
// ObservatoryScene — Parent container for all Observatory 3D elements
// ============================================================================

'use client';

import { Floor } from './Floor';
import { Pillars, ArchFrames } from './Pillars';
import { CentralStructure } from './CentralStructure';
import { ZoneMarkers } from './ZoneMarkers';
import { DustParticles } from './DustParticles';
import { ObservatoryLighting } from './ObservatoryLighting';

/**
 * Top-level container that assembles all Observatory architecture.
 *
 * Hierarchy:
 * ObservatoryScene
 *   ├── ObservatoryLighting (cinematic three-point + zone accents)
 *   ├── Floor (monumental ground plane + concentric rings + grid)
 *   ├── Pillars (instanced columns)
 *   ├── ArchFrames (rectangular gateway frames)
 *   ├── CentralStructure (aperture/lens at origin)
 *   ├── ZoneMarkers (BUILD, THINK, SECURE, EXPLORE)
 *   └── DustParticles (atmospheric haze)
 */
export function ObservatoryScene() {
  return (
    <group>
      <ObservatoryLighting />
      <Floor />
      <Pillars />
      <ArchFrames />
      <CentralStructure />
      <ZoneMarkers />
      <DustParticles />
    </group>
  );
}
