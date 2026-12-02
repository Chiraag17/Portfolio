# The Observatory

An interactive 3D architectural portfolio for **Chiraag Mutupuri** (AI / ML & Systems Engineering), built as an immersive spatial facility rather than a conventional scroll page.

**Live Deployment:** [chiraagportfolio.vercel.app](https://chiraagportfolio.vercel.app)

---

## Concept & Spatial Journey

The portfolio is designed as a dark, monolithic architectural observatory where visitors traverse six continuous camera stops mapped 1:1 to native scroll landmarks (`TOTAL_TRAVEL_VH = 1300` + final viewport):

| Index | Section | Title | Purpose |
| :--- | :--- | :--- | :--- |
| `01` | **INTRO** | Aperture Threshold | Cinematic entrance and passage through the central collimator instrument |
| `02` | **OBSERVATORY** | The Observatory | Main hall reveal and practitioner overview |
| `03` | **BUILD** | Engineering Systems | Autonomous AI pipelines, full-stack platforms, and production software |
| `04` | **THINK** | Systems & Architecture | Problem framing, system architecture, and engineering trade-offs |
| `05` | **SECURE** | Resilience & Depth | Infrastructure reliability, defensive boundaries, and technical depth |
| `06` | **EXPLORE** | Horizon & Contact | Background, technical stack, experience, and direct channels |

---

## Architecture Highlights

### 1. Procedural 3D Observatory (`src/components/canvas/`)
- **Single Persistent Canvas (`SceneCanvas.tsx`):** Fixed behind all DOM content with `webglcontextlost` / `webglcontextrestored` recovery and zero runtime external `.glb`/texture dependencies.
- **Architectural Geometry (`observatory/`):**
  - `CentralStructure.tsx` — Cylindrical collimator barrel with internal baffles, rotating precision diaphragm, pylons, housing alcove walls, and stepped plinth.
  - `ObservatoryFacility.tsx` — Distant boundary wall (`z = -95`), flanking colonnades, overhead transverse trusses with web stiffeners, longitudinal spine beams, and observation gantry.
  - `Floor.tsx` — Graphite slab floor with expansion joint seams, differentiated central runway, recessed curb strips, and subtle calibration markings.
  - `Pillars.tsx` — Instanced column colonnade (`InstancedMesh`) and open portal gateway frames (`ArchFrames`).
  - `ZoneMarkers.tsx` — Grounded architectural pavilions for `BUILD`, `THINK`, `SECURE`, and `EXPLORE`.
  - `ObservatoryLighting.tsx` & `Atmosphere.tsx` — Controlled directional, hemisphere, rim, floor-bounce, and instrument lighting paired with `FogExp2` depth separation.
  - `DustParticles.tsx` — Sparse deterministic indoor dust motes scaled to GPU tier.
- **Post-Processing (`PostEffects.tsx`):** Restrained `Vignette`, high-threshold micro-`Bloom`, and subtle `Noise` grain (automatically bypassed on software WebGL renderers).

### 2. Zero-Re-Render Camera & Scroll Pipeline (`src/systems/camera/`)
- **`scrollBridge.ts`:** Mutable 60fps scroll progress channel decoupling continuous Three.js `useFrame` updates from React/Zustand re-renders.
- **`useScrollTimeline.ts`:** Bridges GSAP `ScrollTrigger` across `.scroll-container` to `scrollBridge` and discrete section state (`activeSection`, `introComplete`).
- **`CameraRig.tsx`:** Reads `scrollBridge` directly inside `useFrame`, interpolates bracketing `CAMERA_KEYFRAMES` with keyframe-specific easing curves (`applyKeyframeEasing`), applies frame-rate-independent exponential damping, and layers subtle pointer parallax.
- **`useCameraTransition.ts`:** Coordinates intro approach (`playIntroApproach`), skip/navigation flights (`enterObservatory`, `skipIntro`, `transitionTo`), and instant keyframe jumps (`jumpToKeyframe`). Passive user scroll/wheel/touch/keyboard input immediately cancels automated tweens.

### 3. Real Readiness & Performance Adaptation
- **Honest Readiness Lifecycle (`SceneReadinessTracker` + `Loader.tsx`):** Tracks actual WebGL context creation (`0.30`), shader compilation via `gl.compile` (`0.65`), optional `useProgress` loading, and first two rendered frames (`0.88` → `1.00`) before revealing the scene. *(Note: non-JS crawlers reading raw SSR HTML before client WebGL initialization see the initial `"Preparing Observatory"` / `"0"` loader markup.)*
- **GPU Tiering (`useDeviceTier.ts` + `QualityProvider.tsx`):** Uses `detect-gpu` to adapt DPR, shadow map resolution, particle count (`350` / `150` / `40`), and post-processing across `high`, `medium`, and `low` tiers.
- **Software WebGL Pacer (`isSoftwareWebGL.ts` + `SoftwareWebGLPacer`):** Detects CPU renderers (`SwiftShader`, `llvmpipe`, `softpipe`, `Basic Render`) to switch to `frameloop="demand"`, lower rendering cost, and pace frames using `WebGL2` `fenceSync`.
- **Accessibility & Shortcuts:** Honors `prefers-reduced-motion: reduce` (skips intro drift, disables particle/diaphragm motion and camera damping, opens directly on `02 OBSERVATORY`) and supports `?autostart=1` to bypass the opening threshold.

---

## Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, Cache Components) & React `19.3.0`
- **Language:** TypeScript `^5`
- **3D & Shaders:** Three.js `^0.187.0`, `@react-three/fiber` `^9.8.2`, `@react-three/drei` `^10.7.9`, `@react-three/postprocessing` `^3.2.2`
- **Animation:** GSAP `^3.15.1` (`ScrollTrigger`), Framer Motion `^14.14.0`
- **State & Performance:** Zustand `^5.1.0`, `detect-gpu` `^5.0.70`
- **Styling & Typography:** Tailwind CSS `4.3.3` (`@tailwindcss/postcss`), `geist` `^1.9.2` (`GeistSans` / `GeistMono`)

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ObservatoryShell.tsx
│   ├── canvas/
│   │   ├── Atmosphere.tsx
│   │   ├── CameraRig.tsx
│   │   ├── PostEffects.tsx
│   │   ├── SceneCanvas.tsx
│   │   ├── SceneManager.tsx
│   │   └── observatory/
│   │       ├── CentralStructure.tsx
│   │       ├── DustParticles.tsx
│   │       ├── Floor.tsx
│   │       ├── ObservatoryFacility.tsx
│   │       ├── ObservatoryLighting.tsx
│   │       ├── ObservatoryScene.tsx
│   │       ├── Pillars.tsx
│   │       └── ZoneMarkers.tsx
│   └── dom/
│       ├── IntroOverlay.tsx
│       ├── Loader.tsx
│       ├── Navigation.tsx
│       ├── ProgressIndicator.tsx
│       └── SectionOverlay.tsx
├── data/
│   ├── personal.ts
│   ├── projects.ts
│   ├── sections.ts
│   ├── skills.ts
│   └── zones.ts
├── lib/three/
│   └── materials.ts
├── store/
│   └── useStore.ts
├── systems/
│   ├── animation/
│   ├── camera/
│   └── performance/
└── types/
    ├── project.ts
    ├── scene.ts
    └── store.ts
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start the production server
npm run start

# Run ESLint
npm run lint
```

### Verification & Lint

```bash
npx tsc --noEmit
npm run lint
```

Camera and section invariants are defined in [cameraArchitecture.test.ts](src/systems/camera/cameraArchitecture.test.ts).

---

## Project Roadmap

- **Phase 0:** Project scaffolding, Next.js + R3F architecture, state & quality systems
- **Phase 1:** Procedural 3D Observatory environment & architectural lighting refinement
- **Phase 2:** Cinematic aperture threshold opening, `scrollBridge` camera timeline, and spatial section overlays
- **Phase 3 (Upcoming):** Interactive project worlds (`BlogFlow AI`, `RentFlix`, `Network Anomaly Detection`), full engineering content, and contact integration
