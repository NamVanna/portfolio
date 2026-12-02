/**
 * Decorative hero visual: a request travelling through a full-stack system.
 * Uses lightweight SVG SMIL animation; packets are hidden for reduced-motion users.
 */
const CYCLE = "4.2s";

type Node = { x: number; y: number; label: string; sub: string; accent?: boolean; hit: number };

const nodes: Node[] = [
  { x: 20, y: 40, label: "Next.js UI", sub: "client", hit: 0.02 },
  { x: 182, y: 40, label: "API Gateway", sub: "edge", hit: 0.18 },
  { x: 344, y: 40, label: "Spring Boot", sub: "service", accent: true, hit: 0.36 },
  { x: 20, y: 214, label: "Spring AI", sub: "ai", hit: 0.78 },
  { x: 182, y: 214, label: "Redis", sub: "cache", hit: 0.68 },
  { x: 344, y: 214, label: "MySQL", sub: "database", hit: 0.62 },
];

const W = 116;
const H = 46;

/** Each path animates during [start, end] of the shared cycle (0–1). */
const routes = [
  { d: "M136 63 H182", start: 0.02, end: 0.18 },
  { d: "M298 63 H344", start: 0.2, end: 0.36 },
  { d: "M402 86 V214", start: 0.4, end: 0.62 },
  { d: "M402 150 H240 V214", start: 0.4, end: 0.68 },
  { d: "M402 150 H78 V214", start: 0.4, end: 0.78 },
];

export function SystemDiagram() {
  return (
    <svg
      viewBox="0 0 480 290"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram of a request flowing from a Next.js interface through an API gateway to a Spring Boot service, which talks to MySQL, Redis and Spring AI."
    >
      <defs>
        <linearGradient id="sd-line" x1="0" x2="1">
          <stop offset="0" style={{ stopColor: "var(--color-accent)" }} stopOpacity="0.15" />
          <stop offset="1" style={{ stopColor: "var(--color-accent)" }} stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id="sd-glow">
          <stop offset="0" style={{ stopColor: "var(--color-accent)" }} stopOpacity="0.9" />
          <stop offset="1" style={{ stopColor: "var(--color-accent)" }} stopOpacity="0" />
        </radialGradient>
      </defs>

      {routes.map((r) => (
        <path
          key={r.d}
          d={r.d}
          fill="none"
          stroke="url(#sd-line)"
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />
      ))}

      {nodes.map((n) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y={n.y}
            width={W}
            height={H}
            rx="10"
            style={{
              fill: n.accent
                ? "rgb(var(--accent-rgb) / 0.07)"
                : "color-mix(in srgb, var(--color-tint) 2.5%, transparent)",
              stroke: n.accent ? "rgb(var(--accent-rgb) / 0.45)" : "var(--color-line-strong)",
            }}
          />
          {/* Lights up when a request packet arrives at this node. */}
          <rect
            className="motion-packet"
            x={n.x}
            y={n.y}
            width={W}
            height={H}
            rx="10"
            style={{ fill: "rgb(var(--accent-rgb) / 0.10)", stroke: "var(--color-accent)" }}
            strokeWidth="1.25"
            opacity="0"
          >
            <animate
              attributeName="opacity"
              dur={CYCLE}
              repeatCount="indefinite"
              values="0;0;1;0;0"
              keyTimes={`0;${Math.max(n.hit - 0.01, 0.001)};${n.hit};${Math.min(n.hit + 0.14, 0.99)};1`}
            />
          </rect>
          <text
            x={n.x + 14}
            y={n.y + 20}
            fontSize="12.5"
            fontWeight="500"
            style={{ fontFamily: "var(--font-geist-sans)", fill: "var(--color-fg)" }}
          >
            {n.label}
          </text>
          <text
            x={n.x + 14}
            y={n.y + 35}
            fontSize="9.5"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fill: n.accent ? "var(--color-accent)" : "var(--color-subtle)",
            }}
          >
            {n.sub}
          </text>
          <circle cx={n.x + W - 14} cy={n.y + 14} r="2.5" style={{ fill: n.accent ? "var(--color-accent)" : "var(--color-line-strong)" }} />
        </g>
      ))}

      {routes.map((r) => (
        <g key={`p-${r.d}`} className="motion-packet">
          <circle r="9" fill="url(#sd-glow)" opacity="0">
            <animateMotion
              dur={CYCLE}
              repeatCount="indefinite"
              path={r.d}
              keyPoints="0;0;1;1"
              keyTimes={`0;${r.start};${r.end};1`}
              calcMode="linear"
            />
            <animate
              attributeName="opacity"
              dur={CYCLE}
              repeatCount="indefinite"
              values="0;0.9;0"
              keyTimes={`0;${r.start};${r.end}`}
              calcMode="discrete"
            />
          </circle>
          <circle r="2.6" style={{ fill: "var(--packet)" }} opacity="0">
            <animateMotion
              dur={CYCLE}
              repeatCount="indefinite"
              path={r.d}
              keyPoints="0;0;1;1"
              keyTimes={`0;${r.start};${r.end};1`}
              calcMode="linear"
            />
            <animate
              attributeName="opacity"
              dur={CYCLE}
              repeatCount="indefinite"
              values="0;1;0"
              keyTimes={`0;${r.start};${r.end}`}
              calcMode="discrete"
            />
          </circle>
        </g>
      ))}
    </svg>
  );
}
