// ============================================================================
// ObservatoryScene — Parent container for all Observatory 3D elements
// ============================================================================

'use client';

import { Floor } from './Floor';
import { Pillars, ArchFrames } from './Pillars';
import { CentralStructure } from './CentralStructure';
import { ZoneMarkers } from './ZoneMarkers';
import { ObservatoryFacility } from './ObservatoryFacility';
import { DustParticles } from './DustParticles';
import { ObservatoryLighting } from './ObservatoryLighting';

/**
 * Top-level container that assembles all Observatory architecture.
 *
 * Hierarchy:
 * ObservatoryScene
 *   ├── ObservatoryLighting (architectural directional + soft fill + rim)
 *   ├── ObservatoryFacility (distant boundary walls & overhead roof trusses)
 *   ├── Floor (monumental graphite slabs + calibration markings + transit rails)
 *   ├── Pillars (instanced column colonnade)
 *   ├── ArchFrames (open portal gateway frames)
 *   ├── CentralStructure (collimator barrel instrument & stepped dais)
 *   ├── ZoneMarkers (BUILD, THINK, SECURE, EXPLORE architectural pavilions)
 *   └── DustParticles (sparse indoor environmental dust motes)
 */
export function ObservatoryScene() {
  return (
    <group>
      <ObservatoryLighting />
      <ObservatoryFacility />
      <Floor />
      <Pillars />
      <ArchFrames />
      <CentralStructure />
      <ZoneMarkers />
      <DustParticles />
    </group>
  );
}
