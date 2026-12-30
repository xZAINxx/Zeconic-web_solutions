// One network point per grid cell keeps the composition stable while the
// links form and dissolve. Work stays bounded on large and high-DPI displays.
export function createNetwork(canvas: HTMLCanvasElement, copy: HTMLElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const pointer = { x: 0, y: 0 };
  const sculpture =
    canvas.parentElement?.querySelector<HTMLElement>(".sculpture");
  const aim = { x: 0, y: 0 };
  let width = 0,
    height = 0,
    spacing = 0;
  let nodes: {
    x: number;
    y: number;
    homeX: number;
    homeY: number;
    phase: number;
  }[] = [];

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const text = copy.getBoundingClientRect();
    const x = text.left - bounds.left + text.width / 2;
    const y = text.top - bounds.top + text.height / 2;
    // Fade the mesh under the actual reading area, including wrapped lines.
    canvas.style.maskImage = `radial-gradient(ellipse ${text.width * 0.74}px ${text.height * 0.76}px at ${x}px ${y}px, transparent 15%, #0001 62%, black 100%)`;

    spacing = Math.max(
      width < 768 ? 82 : 107,
      Math.sqrt((width * height) / 120),
    );
    const cols = Math.ceil(width / spacing) + 2;
    const rows = Math.ceil(height / spacing) + 2;
    nodes = Array.from({ length: rows * cols }, (_, i) => ({
      x: 0,
      y: 0,
      phase: i * 2.39996,
      homeX: ((i % cols) - 0.5 + 0.3 * Math.cos(i * 47.31)) * spacing,
      homeY: (Math.floor(i / cols) - 0.5 + 0.3 * Math.sin(i * 37.15)) * spacing,
    }));
  }

  function paint(time: number) {
    if (!width || !height) return;
    pointer.x += (aim.x - pointer.x) * 0.08;
    pointer.y += (aim.y - pointer.y) * 0.08;
    if (sculpture) {
      const yaw = -28 + Math.sin(time * 0.55) * 11 + pointer.x * 17;
      const pitch = 12 + Math.cos(time * 0.48) * 6 - pointer.y * 13;
      sculpture.style.transform =
        "rotateX(" + pitch + "deg) rotateY(" + yaw + "deg) rotateZ(-3deg)";
    }
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = "#76b9ed";
    ctx.fillStyle = "#abdfff";
    for (const p of nodes) {
      const depth = Math.cos(p.phase * 0.73);
      p.x =
        p.homeX +
        spacing * 0.38 * Math.sin(time * 0.55 + p.phase) +
        pointer.x * depth * 26;
      p.y =
        p.homeY +
        spacing * 0.37 * Math.cos(time * 0.6 - p.phase) +
        pointer.y * depth * 20;
    }
    const reach = spacing * 1.7;
    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j];
        const dx = q.x - p.x,
          dy = q.y - p.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > reach * reach) continue;
        ctx.globalAlpha = 0.62 * (1 - Math.sqrt(d2) / reach);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
      const pulse = (1 + Math.sin(p.phase + time * 1.7)) / 2;
      ctx.globalAlpha = 0.42 + 0.48 * pulse;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.1 + pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return { resize, paint, aim };
}
