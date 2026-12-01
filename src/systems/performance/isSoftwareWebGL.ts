// ============================================================================
// Software WebGL Detection — Rendering Cost Guard Only
// ============================================================================

'use client';

let cachedResult: boolean | null = null;

/**
 * Detects CPU/software WebGL renderers (SwiftShader, llvmpipe, WARP) via the
 * WebGL renderer string so rendering cost (DPR, shadows, multi-pass post-FX)
 * can degrade cleanly without altering scene content, layout, or UX logic.
 */
export function isSoftwareWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedResult !== null) return cachedResult;

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      cachedResult = true;
      return true;
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererString = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    cachedResult = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      rendererString
    );
    return cachedResult;
  } catch {
    cachedResult = false;
    return false;
  }
}
