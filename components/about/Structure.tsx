"use client";

import { Layers, PanelsTopLeft } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

type Point = [number, number, number];
const point = ([x, y, z]: Point) =>
  [330 + 0.98 * (x - y), 405 + 0.435 * (x + y) - z].map(Math.round).join(" ");
function path(...points: Point[]) {
  return "M" + points.map(point).join("L");
}
function deck(x: number, y: number, z: number, w: number, d: number) {
  return path([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]) + "Z";
}

function Block({
  x,
  y,
  z,
  w,
  d,
  h,
  cap = "#243958",
  face = "#101e34",
  side = "#182a43",
}: {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  cap?: string;
  face?: string;
  side?: string;
}) {
  return (
    <>
      <path
        fill={face}
        d={
          path(
            [x, y + d, z],
            [x + w, y + d, z],
            [x + w, y + d, z + h],
            [x, y + d, z + h],
          ) + "Z"
        }
      />
      <path
        fill={side}
        d={
          path(
            [x + w, y, z],
            [x + w, y + d, z],
            [x + w, y + d, z + h],
            [x + w, y, z + h],
          ) + "Z"
        }
      />
      <path fill={cap} d={deck(x, y, z + h, w, d)} />
    </>
  );
}
const gridX = [-155, -93, -31, 31, 93, 155];
const gridY = [-96, -32, 32, 96];

function Story({ floor }: { floor: number }) {
  const z = 62 * floor;
  return (
    <g>
      <Block x={-170} y={-113} z={z} w={340} d={226} h={6} cap="#1b304b" />
      <path
        d={
          gridX.map((x) => path([x, -107, z + 6], [x, 107, z + 6])).join("") +
          gridY.map((y) => path([-164, y, z + 6], [164, y, z + 6])).join("")
        }
        stroke="#93bbe3"
        strokeWidth=".55"
      />
      {gridY.map((y) =>
        gridX.map((x) => (
          <use
            key={x + "-" + y}
            href="#post"
            transform={"translate(" + point([x, y, z + 6]) + ")"}
          />
        )),
      )}
      <Block x={-90} y={-60} z={z + 6} w={95} d={82} h={56} />
      <path
        d={[0, 1, 2]
          .map((i) => deck(-160, 100, z + 57 - i * 2, 320, 5))
          .join("")}
      />
      <path
        className="glazing"
        fill="#254974"
        fillOpacity=".64"
        d={
          path(
            [-159, 101, z + 6],
            [159, 101, z + 6],
            [159, 101, z + 61],
            [-159, 101, z + 61],
          ) + "Z"
        }
      />
      <path
        className="glazing"
        fill="#315c8b"
        fillOpacity=".7"
        d={
          path(
            [159, 101, z + 6],
            [159, -101, z + 6],
            [159, -101, z + 61],
            [159, 101, z + 61],
          ) + "Z"
        }
      />
      <path
        className="glazing"
        strokeWidth=".85"
        d={
          Array.from({ length: 21 }, (_, i) =>
            path([-159 + 15.9 * i, 101, z + 6], [-159 + 15.9 * i, 101, z + 61]),
          ).join("") +
          Array.from({ length: 14 }, (_, i) =>
            path([159, 101 - 15.5 * i, z + 6], [159, 101 - 15.5 * i, z + 61]),
          ).join("")
        }
      />
      <path
        className="glazing"
        strokeWidth=".65"
        d={[13, 44, 47]
          .map((h) =>
            path([-159, 101, z + h], [159, 101, z + h], [159, -101, z + h]),
          )
          .join("")}
      />
      <path
        d={path([-170, 113, z], [170, 113, z], [170, -113, z])}
        stroke="#d8ecff"
        strokeWidth="1.6"
      />
    </g>
  );
}

export function Structure() {
  const container = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(false);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 22%", "end 0%"],
  });

  const lift = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const shift = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const base = useTransform(scrollYProgress, [0, 1], [0, 14]);
  return (
    <div className="structure" ref={container} data-frame={frame}>
      <svg
        viewBox="0 0 660 580"
        aria-hidden
        fill="none"
        stroke="#a7c9ee"
        strokeWidth="1"
        strokeLinejoin="round"
      >
        <defs>
          <g id="post" transform="translate(-330 -405)" strokeWidth=".78">
            <Block
              x={-2}
              y={-2}
              z={0}
              w={4}
              d={4}
              h={56}
              cap="#d6edff"
              face="#5e87ae"
              side="#2d4663"
            />
          </g>
          <pattern
            id="drawing-grid"
            width="26"
            height="26"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0H26M0 0V26"
              stroke="#5380b6"
              opacity=".28"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="plot-fade">
            <stop offset="42%" stopColor="#fff" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="plot">
            <rect
              width="660"
              height="580"
              stroke="none"
              fill="url(#plot-fade)"
            />
          </mask>
        </defs>
        <rect
          width="660"
          height="580"
          stroke="none"
          fill="url(#drawing-grid)"
          mask="url(#plot)"
        />
        <motion.g className="motion-reduce:!transform-none" style={{ y: base }}>
          <path
            stroke="#50759f"
            strokeDasharray="5 4"
            d={
              gridX.map((x) => path([x, -205, -8], [x, 211, -8])).join("") +
              gridY.map((y) => path([-240, y, -8], [224, y, -8])).join("")
            }
          />
          <path
            stroke="#96b6da"
            strokeWidth=".85"
            d={deck(-194, -139, -5, 388, 278) + deck(-185, -130, -5, 370, 260)}
          />
          <path
            strokeWidth=".8"
            d={
              path([-155, 172, 0], [155, 172, 0], [155, 154, 0]) +
              gridX
                .map(
                  (x) =>
                    path([x, 130, 0], [x, 183, 0]) +
                    path([x - 4, 164, 0], [x + 4, 180, 0]),
                )
                .join("")
            }
          />
          <path
            stroke="#5375a2"
            strokeWidth=".8"
            d={
              gridY.map((y) => path([190, y, -32], [190, y, 265])).join("") +
              gridX.map((x) => path([x, -138, -10], [x, -138, 245])).join("")
            }
          />
          <Story floor={0} />
          {Array.from({ length: 4 }, (_, i) => (
            <Block
              key={i}
              x={-105}
              y={116 + 6 * i}
              z={-4}
              w={82}
              d={6}
              h={11 - i * 3}
            />
          ))}
        </motion.g>
        <motion.g
          className="motion-reduce:!transform-none"
          style={{ y: shift }}
        >
          <Story floor={1} />
          <Story floor={2} />
          <Block
            x={-170}
            y={-113}
            z={186}
            w={340}
            d={226}
            h={7}
            cap="#233c5e"
          />
          <path
            strokeWidth=".7"
            d={
              Array.from({ length: 17 }, (_, i) =>
                path([-160 + i * 20, -108, 193], [-160 + i * 20, 108, 193]),
              ).join("") +
              gridY.map((y) => path([-160, y, 193], [160, y, 193])).join("")
            }
          />
        </motion.g>
        <motion.g className="motion-reduce:!transform-none" style={{ y: lift }}>
          <Block x={-125} y={-88} z={193} w={198} d={124} h={42} />
          <path
            className="glazing"
            d={Array.from({ length: 18 }, (_, i) =>
              path([-120 + i * 11, 36, 198], [-120 + i * 11, 36, 230]),
            ).join("")}
          />
          <Block x={-137} y={-98} z={235} w={222} d={146} h={4} cap="#40618b" />
          <path
            strokeWidth=".7"
            d={Array.from({ length: 13 }, (_, i) =>
              path([-130 + i * 17, -89, 239], [-130 + i * 17, 41, 239]),
            ).join("")}
          />
          {[-98, -43, 12].map((x) => (
            <g key={x}>
              <Block x={x} y={-43} z={239} w={40} d={48} h={17} cap="#243f5b" />
              <ellipse
                cx={Number(point([x + 20, -19, 256]).split(" ")[0])}
                cy={Number(point([x + 20, -19, 256]).split(" ")[1])}
                rx="15"
                ry="7"
              />
              <path
                strokeWidth=".6"
                d={Array.from({ length: 4 }, (_, i) =>
                  path([x, 5, 242 + i * 3], [x + 40, 5, 242 + i * 3]),
                ).join("")}
              />
            </g>
          ))}
        </motion.g>
        <path
          stroke="#8db3da"
          strokeWidth=".8"
          d={
            path([-198, 118, -5], [-198, 118, 246]) +
            [0, 62, 124, 186, 239]
              .map(
                (z) =>
                  path([-212, 118, z], [-162, 118, z]) +
                  path([-204, 118, z + 3], [-192, 118, z - 3]),
              )
              .join("")
          }
        />
      </svg>
      <button
        type="button"
        className="studio-button button-secondary button-md"
        aria-pressed={frame}
        onClick={() => setFrame(!frame)}
      >
        {frame ? (
          <PanelsTopLeft aria-hidden size={18} />
        ) : (
          <Layers aria-hidden size={18} />
        )}
        {frame ? "Show facade" : "Show framing"}
      </button>
    </div>
  );
}
