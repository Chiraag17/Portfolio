import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function mount(host: HTMLElement) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene();
  const studio = new RoomEnvironment();
  const pmrem = new T.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, 0.035);
  studio.dispose();
  pmrem.dispose();
  scene.environment = environment.texture;
  const camera = new T.PerspectiveCamera(32, 1, .1, 30);
  camera.position.z = 7.6;
  const metal = new T.MeshStandardMaterial({ color: 0xd7d8d3, metalness: .94, roughness: .27 });
  const knot = new T.Mesh(new T.TorusKnotGeometry(.99, .29, 144, 20), metal);
  const forms = [new T.Group(), new T.Group(), new T.Group(), new T.Group()];
  forms[0].add(knot);
  const block = new T.BoxGeometry(.72, .72, .72);
  for (let i = 0; i < 9; i++) {
    const piece = new T.Mesh(block, metal);
    piece.position.set((i % 3 - 1) * .76, (Math.floor(i / 3) - 1) * .76, Math.sin(i) * .35);
    forms[1].add(piece);
  }
  const shell = new T.IcosahedronGeometry(1.55);
  const edges = new T.EdgesGeometry(shell);
  const lines = new T.LineBasicMaterial({ color: 0x666f70 });
  forms[2].add(new T.LineSegments(edges, lines));
  const positions = edges.attributes.position;
  const bead = new T.SphereGeometry(.11, 12, 10);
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
  const points = Array.from({ length: 97 }, (_, i) => {
    const t = i / 96, angle = t * Math.PI * 5;
    return new T.Vector3(Math.cos(angle) * (1.2 - .55*t), t*2.8-1.4, Math.sin(angle)*(1.2-.55*t));
  });
  const spiral = new T.TubeGeometry(new T.CatmullRomCurve3(points), 100, .14, 12, false);
  forms[3].add(new T.Mesh(spiral, metal));
  const assembly = new T.Group();
  assembly.add(...forms);
  scene.add(assembly);
  forms.forEach((form, index) => form.scale.setScalar(index ? .001 : .92));
  let state = 0;
  const canvas = renderer.domElement;
  host.append(canvas);
  const resize = new ResizeObserver(() => {
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    camera.aspect = host.clientWidth / Math.max(1, host.clientHeight);
    camera.updateProjectionMatrix();
  });
  resize.observe(host);
  let x = 0, y = 0, age = 0, last = 0, active = false;
  function pointer(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    x = (event.clientX / innerWidth - .5) * .24;
    y = (event.clientY / innerHeight - .5) * .16;
  }
  function frame(now: number) {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    age += dt;
    assembly.rotation.x = T.MathUtils.damp(assembly.rotation.x, .37 + y, 4, dt);
    assembly.rotation.y = T.MathUtils.damp(assembly.rotation.y, age * .095 + x, 4, dt);
    assembly.rotation.z = -.4;
        forms.forEach((form, index) => {
      const scale = T.MathUtils.damp(form.scale.x, index === state ? 1 : .001, 6, dt);
      form.scale.setScalar(scale);
      form.visible = scale > .008;
    });
    renderer.render(scene, camera);
    host.dataset.ready = "";
  }
  function pause() {
    active = false;
    renderer.setAnimationLoop(null);
    window.removeEventListener("pointermove", pointer);
  }
  function lost() { pause(); host.removeAttribute("data-ready"); }
  canvas.addEventListener("webglcontextlost", lost);
  return {
    play(target: HTMLElement, index: number) {
      if (target !== host) {
        host.removeAttribute("data-ready");
        resize.unobserve(host);
        host = target;
        host.append(canvas);
        resize.observe(host);
      }
      state = index;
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
      [block, shell, edges, bead, spiral, lines, metal].forEach(resource => resource.dispose());
      environment.dispose();
      renderer.dispose();
    },
  };
}
