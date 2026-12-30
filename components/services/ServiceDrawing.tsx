import type { Service } from "@/lib/services";

// Each service has its own line study, using the same slices as the hero mark.
export function ServiceDrawing({ type }: { type: Service["projectType"] }) {
  const slices = Array.from({ length: 17 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 144 96"
      aria-hidden="true"
      className="service-drawing"
      fill="none"
      stroke="currentColor"
      strokeWidth=".95"
      strokeLinejoin="round"
    >
      {type === "website" &&
        slices.map((i) => (
          <path
            key={i}
            transform={"translate(0 " + i * 2.5 + ")"}
            d="M11 31 79 4 133 25 65 52Z"
          />
        ))}
      {type === "ai-chatbot" &&
        slices.map((i) => (
          <path
            key={i}
            d={
              "M2 48 Q16 " +
              i * 5 +
              " 27 48 T51 48 C70 " +
              (-65 + i * 11) +
              " 78 " +
              (156 - i * 10) +
              " 98 48 S124 " +
              i * 6 +
              " 142 48"
            }
          />
        ))}
      {type === "social-media" &&
        slices.map((i) => (
          <ellipse
            key={i}
            cx={40 + i * 4}
            cy="48"
            rx="27"
            ry="43"
            transform={"rotate(" + (i * 5 - 40) + " " + (40 + i * 4) + " 48)"}
          />
        ))}
    </svg>
  );
}
