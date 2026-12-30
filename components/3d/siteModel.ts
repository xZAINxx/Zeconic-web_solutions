import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Paint = (ctx: CanvasRenderingContext2D) => void;

// Draw the browser chrome and prototype once. Scrubbing moves meshes, not pixels.
function texture(width: number, height: number, paint: Paint) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  paint(ctx);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function rect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  color: string | CanvasGradient,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function windowFrame(ctx: CanvasRenderingContext2D) {
  const tint = ctx.createLinearGradient(0, 0, 1200, 760);
  tint.addColorStop(0, "#263b60");
  tint.addColorStop(1, "#100e25");
  rect(ctx, 0, 0, 1200, 760, 30, tint);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#9fbdffad";
  ctx.stroke();
  ["#86dcff", "#849aff", "#d6adff"].forEach((color, i) =>
    rect(ctx, 36 + i * 32, 35, 17, 17, 9, color),
  );
  rect(ctx, 315, 19, 570, 49, 25, "#070f2088");
  ctx.textAlign = "center";
  ctx.fillStyle = "#d6e4ff";
  ctx.font = "24px monospace";
  ctx.fillText("atifsolutionsca.com", 600, 52);
}

function blueprint(ctx: CanvasRenderingContext2D) {
  rect(ctx, 0, 0, 1160, 644, 14, "#091527");
  for (let x = 20; x < 1160; x += 32)
    for (let y = 20; y < 644; y += 32) rect(ctx, x, y, 2, 2, 1, "#476694");
  rect(ctx, 46, 36, 81, 27, 5, "#78ceff");
  for (let i = 0; i < 4; i++)
    rect(ctx, 656 + i * 120, 40, 85, 15, 7, "#567299");
  rect(ctx, 0, 100, 1160, 2, 0, "#3a5781");
  [402, 258, 348, 184].forEach((width, i) =>
    rect(ctx, 55, 180 + i * 59, width, 37, 6, "#8aaddb"),
  );
  for (let i = 0; i < 3; i++)
    rect(ctx, 55, 441 + i * 26, 362 - i * 28, 10, 5, "#486589");
  rect(ctx, 55, 550, 156, 47, 24, "#618cff");
  rect(ctx, 242, 550, 156, 47, 24, "#273f63");
  rect(ctx, 600, 160, 496, 400, 15, "#152b48");
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#628ec4";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(602, 558);
  ctx.lineTo(766, 342);
  ctx.lineTo(868, 444);
  ctx.lineTo(955, 322);
  ctx.lineTo(1094, 558);
  ctx.stroke();
  rect(ctx, 862, 225, 68, 68, 34, "#7ca5d7");
}

function palette(ctx: CanvasRenderingContext2D) {
  rect(ctx, 0, 0, 540, 215, 28, "#162443");
  ctx.font = "bold 72px sans-serif";
  ctx.fillStyle = "white";
  ctx.fillText("Aa", 38, 87);
  ctx.font = "30px sans-serif";
  ctx.fillStyle = "#c7deff";
  ctx.fillText("Atif Solutions", 198, 78);
  ["#162e57", "#399ed8", "#81d7fd", "#d7edff", "#ffffff"].forEach((color, i) =>
    rect(ctx, 38 + 95 * i, 125, 80, 52, 10, color),
  );
}

function code(ctx: CanvasRenderingContext2D) {
  rect(ctx, 0, 0, 590, 270, 22, "#091326");
  ctx.font = "32px monospace";
  [
    "<main>",
    "  <Navigation />",
    "  <Hero />",
    "  <Services />",
    "</main>",
  ].forEach((line, i) => {
    ctx.fillStyle = i === 0 || i === 4 ? "#b999ff" : "#80ddff";
    ctx.fillText(line, 40, 55 + i * 44);
  });
}

export function createSiteModel(
  canvas: HTMLCanvasElement,
  screenshot: HTMLImageElement,
) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  const scene = new THREE.Scene();
  const assembly = new THREE.Group();
  scene.add(assembly);
  const key = new THREE.DirectionalLight(0xd3e9ff, 3);
  key.position.set(-4, 6, 5);
  const rim = new THREE.DirectionalLight(0x8560ff, 4);
  rim.position.set(5, -2, 1);
  scene.add(key, rim, new THREE.AmbientLight(0x99caff, 1.3));

  const resources: { dispose(): void }[] = [];
  function panel(map: THREE.Texture, w: number, h: number, depth: number) {
    const group = new THREE.Group();
    const body = new RoundedBoxGeometry(w, h, depth, 3, depth / 2);
    const edge = new THREE.MeshStandardMaterial({
      color: 0x6685c9,
      metalness: 0.48,
      roughness: 0.35,
      transparent: true,
    });
    group.add(new THREE.Mesh(body, edge));
    const plane = new THREE.PlaneGeometry(w, h);
    const face = new THREE.MeshBasicMaterial({ map, transparent: true });
    const surface = new THREE.Mesh(plane, face);
    surface.position.z = depth / 2 + 0.004;
    group.add(surface);
    assembly.add(group);
    resources.push(map, body, plane, edge, face);
    return (x: number, y: number, z: number, opacity = 1) => {
      group.position.set(x, y, z);
      group.visible = opacity > 0.001;
      edge.opacity = face.opacity = opacity;
    };
  }
  const frame = panel(texture(1200, 760, windowFrame), 4.8, 3.04, 0.15);
  const wire = panel(texture(1160, 644, blueprint), 4.64, 2.576, 0.04);
  const site = panel(
    texture(1392, 773, (ctx) => ctx.drawImage(screenshot, 0, 0, 1392, 773)),
    4.64,
    2.576,
    0.035,
  );
  const swatches = panel(texture(540, 215, palette), 1.94, 0.77, 0.07);
  const editor = panel(texture(590, 270, code), 2.27, 1.04, 0.08);
  const ease = (a: number, b: number, t: number) =>
    THREE.MathUtils.smoothstep(t, a, b);
  let current = 0;
  function render(progress: number) {
    current = progress;
    const design = ease(0.06, 0.34, progress);
    const build = ease(0.36, 0.64, progress);
    const launch = ease(0.67, 0.96, progress);
    const exploded = build - launch;
    const angle = -0.42 + 0.62 * design + 0.36 * build - 0.56 * launch;
    const radius = 8.05 + 0.85 * exploded - 0.85 * launch;
    camera.position.set(
      Math.sin(angle) * radius,
      1.9 + exploded - 1.9 * launch,
      Math.cos(angle) * radius,
    );
    camera.lookAt(0, 0, 0);
    assembly.rotation.z = 0.065 - 0.14 * design + 0.075 * launch;
    frame(0, 0, -0.12 - 0.94 * exploded);
    wire(0, -0.14, -0.18 * exploded, 1 - launch);
    site(0, -0.14, 0.08 + 0.82 * exploded, design);
    swatches(1.2, 1.08 + build, 0.69, design - build);
    editor(-1.05, -0.78 - launch, 1.38, exploded);
    renderer.render(scene, camera);
  }
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render(current);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    render,
    dispose() {
      observer.disconnect();
      resources.forEach((resource) => resource.dispose());
      renderer.dispose();
    },
  };
}
