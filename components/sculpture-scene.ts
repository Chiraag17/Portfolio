import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const TARGET_SCALES = [0.94, 0.85, 0.92, 0.92] as const;
const TARGET_Z_TILTS = [-0.38, -0.18, -0.24, -0.08] as const;
const TARGET_X_TILTS = [0.36, 0.3, 0.28, 0.22] as const;

export function mount(host: HTMLElement) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;

  const scene = new T.Scene();
  const studio = new RoomEnvironment();
  const pmrem = new T.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, 0.035);
  studio.dispose();
  pmrem.dispose();
  scene.environment = environment.texture;

  const camera = new T.PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.z = 7.6;

  const metal = new T.MeshStandardMaterial({
    color: 0xd9dad5,
    metalness: 0.92,
    roughness: 0.25,
    envMapIntensity: 1.05,
  });

  // State 0 — Curiosity: sculptural torus knot
  const knot = new T.Mesh(new T.TorusKnotGeometry(0.99, 0.29, 144, 20), metal);
  const forms = [new T.Group(), new T.Group(), new T.Group(), new T.Group()];
  forms[0].add(knot);

  // State 1 — Creation: modular architectural blocks
  const block = new T.BoxGeometry(0.72, 0.72, 0.72);
  for (let i = 0; i < 9; i++) {
    const piece = new T.Mesh(block, metal);
    piece.position.set(((i % 3) - 1) * 0.78, (Math.floor(i / 3) - 1) * 0.78, Math.sin(i * 1.1) * 0.34);
    forms[1].add(piece);
  }

  // State 2 — Knowledge: connected icosahedral lattice
  const shell = new T.IcosahedronGeometry(1.52);
  const edges = new T.EdgesGeometry(shell);
  const lines = new T.LineBasicMaterial({ color: 0x5c6666 });
  forms[2].add(new T.LineSegments(edges, lines));
  const positions = edges.attributes.position;
  const bead = new T.SphereGeometry(0.105, 12, 10);
  const nodes = new Set<string>();
  for (let i = 0; i < positions.count; i++) {
    const point = new T.Vector3().fromBufferAttribute(positions, i);
    const key = point.toArray().join(",");
    if (nodes.has(key)) continue;
    nodes.add(key);
    const joint = new T.Mesh(bead, metal);
    joint.position.copy(point);
    forms[2].add(joint);
  }

  // State 3 — Growth: ascending tapered spiral
  const points = Array.from({ length: 97 }, (_, i) => {
    const t = i / 96;
    const angle = t * Math.PI * 5;
    return new T.Vector3(Math.cos(angle) * (1.18 - 0.55 * t), t * 2.7 - 1.35, Math.sin(angle) * (1.18 - 0.55 * t));
  });
  const spiral = new T.TubeGeometry(new T.CatmullRomCurve3(points), 100, 0.14, 12, false);
  forms[3].add(new T.Mesh(spiral, metal));

  const assembly = new T.Group();
  assembly.add(...forms);
  assembly.rotation.set(TARGET_X_TILTS[0], 0, TARGET_Z_TILTS[0]);
  scene.add(assembly);

  forms.forEach((form, index) => {
    form.scale.setScalar(index === 0 ? TARGET_SCALES[0] : 0.001);
    form.visible = index === 0;
  });

  let state = 0;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  host.append(canvas);

  function sizeToHost() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  sizeToHost();
  const resize = new ResizeObserver(sizeToHost);
  resize.observe(host);

  let x = 0;
  let y = 0;
  let age = 0;
  let last = 0;
  let active = false;

  function pointer(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    x = (event.clientX / innerWidth - 0.5) * 0.22;
    y = (event.clientY / innerHeight - 0.5) * 0.14;
  }

  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    age += dt;

    const targetX = TARGET_X_TILTS[state] ?? TARGET_X_TILTS[0];
    const targetZ = TARGET_Z_TILTS[state] ?? TARGET_Z_TILTS[0];

    assembly.rotation.x = T.MathUtils.damp(assembly.rotation.x, targetX + y, 3.8, dt);
    assembly.rotation.y = T.MathUtils.damp(assembly.rotation.y, age * 0.095 + x, 3.8, dt);
    assembly.rotation.z = T.MathUtils.damp(assembly.rotation.z, targetZ, 3.8, dt);

    // Asymmetric damping: outgoing state retreats crisply so incoming form enters cleanly
    forms.forEach((form, index) => {
      const isActive = index === state;
      const targetScale = isActive ? (TARGET_SCALES[index] ?? 0.92) : 0.001;
      const lambda = isActive ? 5.2 : 11;
      const scale = T.MathUtils.damp(form.scale.x, targetScale, lambda, dt);
      form.scale.setScalar(scale);
      form.visible = scale > 0.015;
    });

    renderer.render(scene, camera);
    host.dataset.ready = "";
  }

  function pause() {
    active = false;
    renderer.setAnimationLoop(null);
    window.removeEventListener("pointermove", pointer);
  }

  function lost() {
    pause();
    host.removeAttribute("data-ready");
  }

  canvas.addEventListener("webglcontextlost", lost);

  return {
    play(target: HTMLElement, index: number) {
      const clampedIndex = Math.max(0, Math.min(forms.length - 1, index));
      if (target !== host) {
        host.removeAttribute("data-ready");
        resize.unobserve(host);
        host = target;
        host.append(canvas);
        sizeToHost();
        resize.observe(host);
      }
      state = clampedIndex;
      if (active || renderer.getContext().isContextLost()) return;
      active = true;
      last = performance.now();
      window.addEventListener("pointermove", pointer, { passive: true });
      renderer.setAnimationLoop(frame);
    },
    pause,
    dispose() {
      pause();
      resize.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.remove();
      knot.geometry.dispose();
      [block, shell, edges, bead, spiral, lines, metal].forEach((resource) => resource.dispose());
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
