// ============================================================================
// Scene Canvas — R3F Canvas wrapper (client component)
// ============================================================================

'use client';

import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { SceneManager } from '@/components/canvas/SceneManager';
import { QualityProvider, useQuality } from '@/systems/performance/QualityProvider';
import { useStore } from '@/store/useStore';

/**
 * Inner canvas content that reads quality settings.
 */
function CanvasContent() {
  const setSceneReady = useStore((s) => s.setSceneReady);
  const setLoadingProgress = useStore((s) => s.setLoadingProgress);

  // Mark scene as ready after first render frame
  useEffect(() => {
    // Simulate progressive loading
    const steps = [0.3, 0.6, 0.85, 1.0];
    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setLoadingProgress(steps[i]);
        i++;
      } else {
        clearInterval(interval);
        // Small delay after reaching 100% for the loader exit animation
        setTimeout(() => setSceneReady(true), 300);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [setSceneReady, setLoadingProgress]);

  return (
    <>
      <SceneManager />
      <Preload all />
    </>
  );
}

/**
 * The main Three.js Canvas, wrapped in quality provider.
 * Fixed behind all DOM content.
 */
export function SceneCanvas() {
  return (
    <QualityProvider>
      <CanvasInner />
    </QualityProvider>
  );
}

function CanvasInner() {
  const quality = useQuality();

  return (
    <div className="canvas-container">
      <Canvas
        camera={{
          position: [0, 0, 40],
          fov: 35,
          near: 0.1,
          far: 250,
        }}
        dpr={quality.dpr}
        shadows={quality.shadows}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
        }}
      >
        <Suspense fallback={null}>
          <CanvasContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
