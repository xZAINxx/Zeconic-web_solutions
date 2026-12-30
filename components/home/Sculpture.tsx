// Trace the three separate strokes of the Zeconic mark in one coordinate system.
const outline =
  "M1 4 41 41 389 30 429 1 429 106 131 390 383 390 384 360 429 317 429 489 390 455 42 460 1 489 1 406 313 95 67 105 67 150 1 214Z M10 289 113 184 113 142 202 141 10 335Z M249 354 404 194 404 268 350 321 350 354Z";
const layers = 19;

export function Sculpture() {
  return (
    <div className="sculpture">
      {Array.from({ length: layers }, (_, i) => (
        <svg
          key={i}
          viewBox="-3 -3 436 496"
          fill="none"
          stroke="currentColor"
          strokeWidth={i === layers - 1 ? 2 : 1.05}
          style={{ transform: "translateZ(" + (i - 9) * 0.96 + "em)" }}
        >
          {i === 0 ? (
            <path id="mark-contour" d={outline} />
          ) : (
            <use href="#mark-contour" />
          )}
        </svg>
      ))}
    </div>
  );
}
