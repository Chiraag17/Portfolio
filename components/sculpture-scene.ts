import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Evaluates a point on the sculptural closed folded ribbon surface.
 * Combines a twisted Mobius-inspired loop with a calm harmonic wave so the
 * silhouette reads cleanly from every pointer angle inside the hero stage.
 */
function evalRibbonPoint(u: number, v: number, target: T.Vector3): T.Vector3 {
  const halfTwist = u * 0.5;
  const radius = 1.46 + 0.28 * Math.cos(u * 2);
  const width = 0.54 * (0.82 + 0.18 * Math.sin(u * 2 + 0.5));
  const radialOffset = v * width * Math.cos(halfTwist);
  const x = (radius + radialOffset) * Math.cos(u);
  const z = (radius + radialOffset) * Math.sin(u) * 0.86;
  const y = v * width * Math.sin(halfTwist) + 0.44 * Math.sin(u * 2) - 0.1 * Math.cos(u * 3);
  return target.set(x, y, z);
}

function buildRibbonGeometry(uSegs: number, vSegs: number): T.BufferGeometry {
  const vertCount = (uSegs + 1) * (vSegs + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices: number[] = [];
  const p = new T.Vector3();

  let ptr = 0;
  let uvPtr = 0;
  for (let i = 0; i <= uSegs; i++) {
    const uNorm = i / uSegs;
    const u = uNorm * Math.PI * 2;
    for (let j = 0; j <= vSegs; j++) {
      const vNorm = j / vSegs;
      const v = vNorm * 2 - 1;
      evalRibbonPoint(u, v, p);
      positions[ptr++] = p.x;
      positions[ptr++] = p.y;
      positions[ptr++] = p.z;
      uvs[uvPtr++] = uNorm;
      uvs[uvPtr++] = vNorm;
    }
  }

  const row = vSegs + 1;
  for (let i = 0; i < uSegs; i++) {
    for (let j = 0; j < vSegs; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      const c = (i + 1) * row + (j + 1);
      const d = i * row + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new T.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function buildEdgeRail(vSide: number, samples: number, tubeRadius: number): T.TubeGeometry {
  const pts: T.Vector3[] = [];
  for (let i = 0; i < samples; i++) {
    const u = (i / samples) * Math.PI * 2;
    pts.push(evalRibbonPoint(u, vSide, new T.Vector3()));
  }
  // Because of the half-twist, closing the rail requires a 4pi cycle so edge +1 meets -1 seamlessly
  for (let i = 0; i < samples; i++) {
    const u = Math.PI * 2 + (i / samples) * Math.PI * 2;
    pts.push(evalRibbonPoint(u, vSide, new T.Vector3()));
  }
  const curve = new T.CatmullRomCurve3(pts, true, "centripetal");
  return new T.TubeGeometry(curve, samples * 2, tubeRadius, 10, true);
}

function buildInnerContourCurves(lines: number, samples: number): T.BufferGeometry {
  const vertices: number[] = [];
  const p = new T.Vector3();
  const vValues = Array.from({ length: lines }, (_, idx) => -0.78 + (idx / Math.max(1, lines - 1)) * 1.56);

  for (const v of vValues) {
    for (let i = 0; i < samples; i++) {
      const u0 = (i / samples) * Math.PI * 2;
      const u1 = ((i + 1) / samples) * Math.PI * 2;
      evalRibbonPoint(u0, v, p);
      vertices.push(p.x, p.y, p.z);
      evalRibbonPoint(u1, v, p);
      vertices.push(p.x, p.y, p.z);
    }
  }

  // Sparse transverse ribs echoing a mathematical mesh
  const ribCount = 32;
  for (let i = 0; i < ribCount; i++) {
    const u = (i / ribCount) * Math.PI * 2;
    evalRibbonPoint(u, -0.96, p);
    vertices.push(p.x, p.y, p.z);
    evalRibbonPoint(u, 0.96, p);
    vertices.push(p.x, p.y, p.z);
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  return geo;
}

export function mount(host: HTMLElement) {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new T.Scene();
  const studio = new RoomEnvironment();
  const pmrem = new T.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, 0.04);
  studio.dispose();
  pmrem.dispose();
  scene.environment = environment.texture;

  const camera = new T.PerspectiveCamera(33, 1, 0.1, 40);
  camera.position.set(0.05, 0.12, 8.4);

  // Studio three-point lighting tuned for satin cobalt + silver edges on Graphite
  const keyLight = new T.DirectionalLight(0xeef2ff, 2.0);
  keyLight.position.set(4.5, 5.2, 5.8);
  const rimLight = new T.DirectionalLight(0xdce2ff, 1.35);
  rimLight.position.set(-5.2, 2.0, -3.6);
  const cobaltFill = new T.DirectionalLight(0x2348f5, 1.8);
  cobaltFill.position.set(0.4, -4.5, 3.0);
  const ambient = new T.AmbientLight(0x1f2d68, 0.28);
  scene.add(keyLight, rimLight, cobaltFill, ambient);

  // Primary satin cobalt sculptural ribbon
  const ribbonGeo = buildRibbonGeometry(180, 18);
  const cobaltMaterial = new T.MeshPhysicalMaterial({
    color: 0x1b42ff,
    metalness: 0.2,
    roughness: 0.28,
    clearcoat: 0.72,
    clearcoatRoughness: 0.2,
    sheen: 0.8,
    sheenRoughness: 0.38,
    sheenColor: new T.Color(0xcbd6ff),
    envMapIntensity: 0.68,
    side: T.DoubleSide,
  });
  const ribbonMesh = new T.Mesh(ribbonGeo, cobaltMaterial);

  // Satin silver metallic edge rail hugging the folded surface seamlessly
  const edgeRailGeo = buildEdgeRail(1, 160, 0.026);
  const silverMaterial = new T.MeshStandardMaterial({
    color: 0xc5c9d5,
    metalness: 0.94,
    roughness: 0.2,
    envMapIntensity: 1.25,
  });
  const edgeRailMesh = new T.Mesh(edgeRailGeo, silverMaterial);

  // Fine mathematical contour lines resting subtly over the ribbon
  const contourGeo = buildInnerContourCurves(5, 128);
  const contourMat = new T.LineBasicMaterial({
    color: 0xdce2ff,
    transparent: true,
    opacity: 0.22,
  });
  const contourMesh = new T.LineSegments(contourGeo, contourMat);

  // Secondary layered translucent silver echo surface for studio depth
  const echoGeo = buildRibbonGeometry(110, 6);
  const echoMat = new T.MeshBasicMaterial({
    color: 0xc5c9d5,
    wireframe: true,
    transparent: true,
    opacity: 0.075,
  });
  const echoMesh = new T.Mesh(echoGeo, echoMat);
  echoMesh.scale.setScalar(1.14);
  echoMesh.rotation.set(0.32, 0.5, -0.28);

  const sculptureGroup = new T.Group();
  sculptureGroup.add(ribbonMesh, edgeRailMesh, contourMesh);
  const assembly = new T.Group();
  assembly.add(sculptureGroup, echoMesh);
  assembly.rotation.set(0.46, -0.35, -0.22);
  scene.add(assembly);

  const canvas = renderer.domElement;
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

  let pointerX = 0;
  let pointerY = 0;
  let age = 0;
  let last = 0;
  let active = false;

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    pointerX = (event.clientX / innerWidth - 0.5) * 0.42;
    pointerY = (event.clientY / innerHeight - 0.5) * 0.28;
  }

  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    age += dt;

    // Restrained continuous drift + smooth damped pointer response
    const targetRotX = 0.46 + Math.sin(age * 0.24) * 0.07 + pointerY;
    const targetRotY = -0.35 + age * 0.14 + pointerX;
    const targetRotZ = -0.22 + Math.cos(age * 0.19) * 0.04;

    assembly.rotation.x = T.MathUtils.damp(assembly.rotation.x, targetRotX, 3.2, dt);
    assembly.rotation.y = T.MathUtils.damp(assembly.rotation.y, targetRotY, 3.2, dt);
    assembly.rotation.z = T.MathUtils.damp(assembly.rotation.z, targetRotZ, 3.2, dt);

    assembly.position.x = T.MathUtils.damp(assembly.position.x, pointerX * 0.28, 2.8, dt);
    assembly.position.y = T.MathUtils.damp(assembly.position.y, Math.sin(age * 0.45) * 0.09 - pointerY * 0.16, 2.8, dt);

    echoMesh.rotation.y = 0.5 - age * 0.06;

    renderer.render(scene, camera);
    host.dataset.ready = "";
  }

  function pause() {
    active = false;
    renderer.setAnimationLoop(null);
    window.removeEventListener("pointermove", onPointerMove);
  }

  function onContextLost() {
    pause();
    host.removeAttribute("data-ready");
  }

  canvas.addEventListener("webglcontextlost", onContextLost);

  return {
    play() {
      if (active || renderer.getContext().isContextLost()) return;
      active = true;
      last = performance.now();
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      renderer.setAnimationLoop(frame);
    },
    pause,
    dispose() {
      pause();
      resize.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.remove();
      [ribbonGeo, edgeRailGeo, contourGeo, echoGeo].forEach((geo) => geo.dispose());
      [cobaltMaterial, silverMaterial, contourMat, echoMat].forEach((mat) => mat.dispose());
      environment.dispose();
      renderer.dispose();
    },
  };
}
