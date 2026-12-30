// A ruled ribbon is drawn behind the three-dimensional mark. Its control
// points turn on separate phases, so the folds open when the camera moves.
export function createNetwork(canvas: HTMLCanvasElement, copy: HTMLElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const pointer = { x: 0, y: 0 };
  const aim = { x: 0, y: 0 };
  let width = 0,
    height = 0,
    mobile = false;
  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    mobile = width < 768;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio, 1.6);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const text = copy.getBoundingClientRect();
    const x = text.left - bounds.left + text.width / 2;
    const y = text.top - bounds.top + text.height / 2;
    canvas.style.maskImage =
      "radial-gradient(ellipse " +
      text.width * 0.76 +
      "px " +
      text.height * 0.79 +
      "px at " +
      x +
      "px " +
      y +
      "px, transparent 20%, #0001 60%, black 100%)";
  }
  function paint(time: number, travel: number) {
    if (!width || !height) return;
    pointer.x += (aim.x - pointer.x) * 0.08;
    pointer.y += (aim.y - pointer.y) * 0.08;
    ctx.clearRect(0, 0, width, height);
    const w = width,
      h = mobile ? Math.min(width * 1.14, height * 0.59) : height;
    const phase = time * 0.36;
    const left = mobile ? -w * 0.87 : -w * 0.05;
    const span = width - left;
    const ribbonY = height - h + pointer.y * 12 + travel * h * 0.12;
    const fold = Math.cos(phase) * 0.09 + 0.032 * pointer.x;
    const count = mobile ? 44 : 76;
    ctx.save();
    ctx.translate(left, ribbonY);
    ctx.lineWidth = 0.7;
    for (let i = 0; i < count; i++) {
      const r = i / (count - 1),
        s = r - 0.5;
      const ridge =
        h * (0.72 + fold + 0.2 * s + 0.056 * Math.sin(phase + 3.9 * r));
      const gap = h * (0.42 + 0.44 * s + 0.05 * Math.sin(phase * 0.7 + 5 * r));
      const turn = span * (0.69 + 0.15 * s + pointer.x * 0.01);
      const mid = span * (0.49 + 0.12 * s);
      ctx.beginPath();
      ctx.moveTo(-10, h * (0.63 + s * 0.39));
      ctx.bezierCurveTo(
        0.2 * span,
        h * (0.31 + s * 0.59 + fold),
        0.27 * span,
        h * (1.19 - 0.17 * s),
        mid,
        ridge,
      );
      ctx.bezierCurveTo(
        turn,
        h * (0.38 - 0.46 * s + fold),
        0.75 * span,
        h * (1.31 + 0.25 * s),
        1.035 * span,
        gap - h * 0.23,
      );
      ctx.strokeStyle =
        i % 6 === 0 ? "#93d3ff" : r > 0.67 ? "#7ea7dc" : "#4c84dc";
      ctx.globalAlpha =
        0.13 + 0.27 * Math.pow(Math.sin(r * 4 + 0.18 + phase * 0.43), 4);
      ctx.stroke();
      if (i % 9 === 3) {
        ctx.setLineDash([1.7, 8, 1, 380]);
        ctx.lineDashOffset = -time * (38 + 9 * r) - i * 67;
        ctx.lineWidth = 1.7;
        ctx.strokeStyle = "#c7e3ff";
        ctx.globalAlpha = 0.8;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineWidth = 0.7;
      }
    }
    ctx.restore();
    // A few triangles reference the original node network. Keep the
    // points deterministic so a resize or a motion preference never jumps.
    const points = mobile ? 24 : 54;
    const reach = Math.min(w * 0.24, 198);
    ctx.fillStyle = "#b3d4fc";
    ctx.strokeStyle = "#619af0";
    ctx.lineWidth = 0.65;
    const cloud = [];
    for (let i = 0; i < points; i++) {
      const k = i * 2.39996;
      const a = k + phase * 0.9;
      const x = width * ((i * 19.3781) % 1) + Math.cos(a) * 28 + pointer.x * 18;
      const y =
        height -
        h +
        h * ((i * 0.59023) % 1) +
        Math.sin(a) * 24 +
        pointer.y * 13 +
        travel * h * 0.27;
      for (const p of cloud) {
        const d = (x - p.x) ** 2 + (y - p.y) ** 2;
        if (d >= reach ** 2) continue;
        ctx.globalAlpha = 0.37 * (1 - d / reach ** 2);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 0.55 + 0.32 * Math.cos(k + phase * 2);
      ctx.beginPath();
      ctx.arc(x, y, 0.65 + 0.7 * (1 + Math.cos(k)), 0, Math.PI * 2);
      ctx.fill();
      cloud.push({ x, y });
    }
  }
  return { resize, paint, aim, pointer };
}
