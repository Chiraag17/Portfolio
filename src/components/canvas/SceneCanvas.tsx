// ============================================================================
// Scene Canvas — R3F Canvas wrapper with real WebGL/Scene readiness tracking
// ============================================================================

'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Preload, useProgress } from '@react-three/drei';
import { SceneManager } from '@/components/canvas/SceneManager';
import { QualityProvider, useQuality } from '@/systems/performance/QualityProvider';
import { isSoftwareWebGL } from '@/systems/performance/isSoftwareWebGL';
import { INITIAL_CAMERA } from '@/systems/camera/cameraKeyframes';
import { useStore } from '@/store/useStore';

/**
 * Tracks actual Three.js / R3F scene readiness rather than a fake timer:
 * 1. WebGL context initialized (0.30)
 * 2. Scene graph mounted & shaders compiled (0.65)
 * 3. External asset loader idle via Drei useProgress + first live frames rendered (1.00 -> sceneReady)
 */
function SceneReadinessTracker({ softGl }: { softGl: boolean }) {
  const { gl, scene, camera } = useThree();
  const { active, progress, total } = useProgress();
  const setLoadingProgress = useStore((s) => s.setLoadingProgress);
  const setSceneReady = useStore((s) => s.setSceneReady);

  const compiledRef = useRef(false);
  const frameCountRef = useRef(0);
  const readyTriggeredRef = useRef(false);

  // Stage 2: Pre-warm GPU shaders once scene graph mounts (skipped on software WebGL to avoid CPU stall)
  useEffect(() => {
    if (!compiledRef.current) {
      if (!softGl) {
        try {
          gl.compile(scene, camera);
        } catch {
          // Safe fallback if a shader compiles lazily on first draw
        }
      }
      compiledRef.current = true;
      setLoadingProgress(0.65);
    }
  }, [gl, scene, camera, softGl, setLoadingProgress]);

  // Reflect real Drei asset loading progress if external assets are queued
  useEffect(() => {
    if (total > 0) {
      const mapped = 0.3 + (progress / 100) * 0.6;
      setLoadingProgress(Math.min(0.95, mapped));
    }
  }, [progress, total, setLoadingProgress]);

  // Stage 3: Mark ready only after actual WebGL frames have rendered and asset queue is idle
  useFrame(() => {
    if (readyTriggeredRef.current || active) return;

    frameCountRef.current += 1;
    if (frameCountRef.current === 1) {
      setLoadingProgress(0.88);
    } else if (frameCountRef.current >= 2) {
      readyTriggeredRef.current = true;
      setLoadingProgress(1.0);
      // Brief frame settle so the 100% progress state resolves cleanly before fade-out
      window.setTimeout(() => {
        setSceneReady(true);
      }, 160);
    }
  });

  return null;
}

/**
 * Paces R3F rendering on CPU/software WebGL (SwiftShader, llvmpipe, WARP)
 * using WebGL2 fenceSync + 80ms cooldown so the browser compositor and main
 * thread never starve. Never mounted on hardware GPU devices.
 */
function SoftwareWebGLPacer() {
  const { gl, invalidate } = useThree();

  useEffect(() => {
    let cancelled = false;
    let timerId = 0;

    const scheduleNext = () => {
      if (cancelled) return;
      const ctx = gl.getContext();
      if (typeof WebGL2RenderingContext !== 'undefined' && ctx instanceof WebGL2RenderingContext) {
        const sync = ctx.fenceSync(ctx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        ctx.flush();
        const poll = () => {
          if (cancelled) {
            if (sync) ctx.deleteSync(sync);
            return;
          }
          const status = sync ? ctx.getSyncParameter(sync, ctx.SYNC_STATUS) : ctx.SIGNALED;
          if (status === ctx.UNSIGNALED) {
            timerId = window.setTimeout(poll, 10);
          } else {
            if (sync) ctx.deleteSync(sync);
            timerId = window.setTimeout(() => {
              if (!cancelled) {
                invalidate();
                scheduleNext();
              }
            }, 80);
          }
        };
        timerId = window.setTimeout(poll, 10);
      } else {
        timerId = window.setTimeout(() => {
          if (!cancelled) {
            invalidate();
            scheduleNext();
          }
        }, 120);
      }
    };

    invalidate();
    scheduleNext();

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [gl, invalidate]);

  return null;
}

function CanvasContent({ softGl }: { softGl: boolean }) {
  return (
    <>
      <SceneManager />
      <SceneReadinessTracker softGl={softGl} />
      {softGl && <SoftwareWebGLPacer />}
      <Preload all />
    </>
  );
}

/**
 * The main Three.js Canvas, wrapped in QualityProvider.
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
  const setLoadingProgress = useStore((s) => s.setLoadingProgress);
  const [softGl] = useState(() => isSoftwareWebGL());
  const [contextLost, setContextLost] = useState(false);
  const cleanupContextRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupContextRef.current?.();
      cleanupContextRef.current = null;
    };
  }, []);

  return (
    <div className="canvas-container" data-testid="observatory-canvas">
      <Canvas
        frameloop={softGl ? 'demand' : 'always'}
        camera={{
          position: INITIAL_CAMERA.position,
          fov: INITIAL_CAMERA.fov ?? 38,
          near: 0.1,
          far: 250,
        }}
        dpr={softGl ? 1 : quality.dpr}
        shadows={softGl ? false : quality.shadows}
        gl={{
          antialias: !softGl,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        onCreated={({ gl }) => {
          setLoadingProgress(0.3);

          const canvasEl = gl.domElement;
          const handleContextLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          const handleContextRestored = () => {
            setContextLost(false);
          };

          canvasEl.addEventListener('webglcontextlost', handleContextLost, false);
          canvasEl.addEventListener('webglcontextrestored', handleContextRestored, false);

          cleanupContextRef.current = () => {
            canvasEl.removeEventListener('webglcontextlost', handleContextLost, false);
            canvasEl.removeEventListener('webglcontextrestored', handleContextRestored, false);
          };
        }}
      >
        <Suspense fallback={null}>
          <CanvasContent softGl={softGl} />
        </Suspense>
      </Canvas>

      {contextLost && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#07080a] text-center px-6"
          role="status"
        >
          <p className="text-[11px] font-light tracking-[0.25em] uppercase text-[#ece7e1]/60">
            Restoring Observatory Viewport
          </p>
        </div>
      )}
    </div>
  );
}
