"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { DRIVERS } from "@/lib/content";

/**
 * The shared "synthetic human" visual. One progress value (0..1) drives all
 * five assembly layers, so the pinned desktop sequence, the stepped mobile
 * version, and the reduced-motion fallback all render from the same SVG.
 *
 * Progress windows:
 *   0.00–0.20 signals (particles + silhouette)
 *   0.20–0.40 driver nodes
 *   0.40–0.60 causal edges + weights
 *   0.60–0.80 population
 *   0.80–1.00 decision card
 */

const NODES = [
  { id: "anchoring", label: "ANCHORING", x: 252, y: 142, labelX: 64, labelY: 118, anchor: "start" },
  { id: "loss-aversion", label: "LOSS AVERSION", x: 352, y: 168, labelX: 536, labelY: 144, anchor: "end" },
  { id: "identity", label: "IDENTITY", x: 268, y: 228, labelX: 64, labelY: 272, anchor: "start" },
  { id: "wtp", label: "WILLINGNESS TO PAY", x: 338, y: 252, labelX: 536, labelY: 296, anchor: "end" },
] as const;

// dx/dy nudge each weight label off the graph's crossing edges so none collide.
const EDGES = [
  { from: 0, to: 1, w: "0.31", dx: 0, dy: -10 },
  { from: 1, to: 2, w: "0.42", dx: 22, dy: 4 },
  { from: 2, to: 3, w: "0.17", dx: 4, dy: 18 },
  { from: 0, to: 3, w: "0.24", dx: -38, dy: 0 },
] as const;

// Deterministic LCG so server and client render identical particles.
function seededPositions(count: number, seed: number) {
  let s = seed;
  const next = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: 50 + next() * 500,
    y: 40 + next() * 560,
    r: 1.2 + next() * 2.2,
    dx: (next() - 0.5) * 14,
    dy: (next() - 0.5) * 14,
  }));
}

const PARTICLES = seededPositions(42, 7);

const POPULATION = (() => {
  const out: { x: number; y: number }[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      out.push({ x: 56 + col * 70, y: 70 + row * 130 });
    }
  }
  return out;
})();

function PersonGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="var(--color-muted)" strokeWidth="1.4" fill="none">
      <circle cx="0" cy="0" r="7" />
      <path d="M -11 26 C -9 13 -5 10 0 10 C 5 10 9 13 11 26" />
    </g>
  );
}

export default function AssemblyCanvas({
  progress,
  className = "",
  showCard = true,
}: {
  progress: MotionValue<number>;
  className?: string;
  showCard?: boolean;
}) {
  const particleOpacity = useTransform(progress, [0, 0.06, 0.36, 0.5], [0.35, 1, 1, 0.18]);
  const silhouetteOpacity = useTransform(progress, [0.02, 0.16], [0.25, 1]);
  const labelsOpacity = useTransform(progress, [0.3, 0.38], [0, 1]);
  const weightsOpacity = useTransform(progress, [0.52, 0.58], [0, 1]);
  const populationOpacity = useTransform(progress, [0.62, 0.74], [0, 0.55]);
  const mainScale = useTransform(progress, [0.58, 0.74], [1, 0.64]);
  const ringOpacity = useTransform(progress, [0.7, 0.76], [0, 1]);
  const cardOpacity = useTransform(progress, [0.78, 0.88], [0, 1]);
  const cardY = useTransform(progress, [0.78, 0.88], [24, 0]);
  // Glow builds from signals, peaks as the model connects, eases as focus shifts to the card.
  const coreGlow = useTransform(progress, [0.05, 0.4, 0.6, 0.85], [0, 0.7, 1, 0.35]);

  const nodeOpacities = [
    useTransform(progress, [0.2, 0.26], [0, 1]),
    useTransform(progress, [0.23, 0.29], [0, 1]),
    useTransform(progress, [0.26, 0.32], [0, 1]),
    useTransform(progress, [0.29, 0.35], [0, 1]),
  ];
  const edgeLengths = [
    useTransform(progress, [0.4, 0.5], [0, 1]),
    useTransform(progress, [0.43, 0.53], [0, 1]),
    useTransform(progress, [0.46, 0.56], [0, 1]),
    useTransform(progress, [0.49, 0.59], [0, 1]),
  ];
  const edgeOpacities = [
    useTransform(progress, [0.4, 0.44], [0, 1]),
    useTransform(progress, [0.43, 0.47], [0, 1]),
    useTransform(progress, [0.46, 0.5], [0, 1]),
    useTransform(progress, [0.49, 0.53], [0, 1]),
  ];

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 600 660"
        className="h-auto w-full"
        role="img"
        aria-label="Diagram of a synthetic human assembling: raw signals form behavioral drivers, drivers connect into a weighted causal model, the model multiplies into a synthetic population, and one decision is traced back to its drivers."
      >
        <defs>
          <filter id="node-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="core-glow">
            <stop offset="0%" stopColor="var(--color-violet)" stopOpacity="0.55" />
            <stop offset="55%" stopColor="var(--color-violet)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--color-violet)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient core glow that intensifies as the model comes together */}
        <motion.circle cx="300" cy="240" r="240" fill="url(#core-glow)" style={{ opacity: coreGlow }} />

        {/* Layer 4: synthetic population, behind the main figure */}
        <motion.g style={{ opacity: populationOpacity }}>
          {POPULATION.map((p, i) => (
            <PersonGlyph key={i} x={p.x} y={p.y} />
          ))}
        </motion.g>

        {/* Layers 0–3: the main figure, which shrinks as the population appears */}
        <motion.g style={{ scale: mainScale, transformBox: "view-box", transformOrigin: "50% 50%" }}>
          {/* Layer 0: signal particles */}
          <motion.g style={{ opacity: particleOpacity }} fill="var(--color-violet)">
            {PARTICLES.map((p, i) => (
              <circle
                key={i}
                className="signal-particle"
                style={
                  {
                    "--drift-x": `${p.dx}px`,
                    "--drift-y": `${p.dy}px`,
                    animationDelay: `${(i % 7) * -1.1}s`,
                  } as React.CSSProperties
                }
                cx={p.x}
                cy={p.y}
                r={p.r}
                opacity={0.7}
              />
            ))}
          </motion.g>

          {/* Layer 0b: silhouette */}
          <motion.g
            style={{ opacity: silhouetteOpacity }}
            stroke="var(--color-paper)"
            strokeWidth="2"
            fill="none"
          >
            <circle cx="300" cy="185" r="92" />
            <path d="M 146 580 C 168 442 236 388 300 388 C 364 388 432 442 454 580" />
          </motion.g>

          {/* Highlight ring: "one individual among thousands" */}
          <motion.circle
            style={{ opacity: ringOpacity }}
            cx="300"
            cy="330"
            r="216"
            fill="none"
            stroke="var(--color-violet)"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />

          {/* Layer 2: causal edges with weights */}
          <g>
            {EDGES.map((e, i) => {
              const a = NODES[e.from];
              const b = NODES[e.to];
              return (
                <g key={i}>
                  <motion.line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="var(--color-violet)"
                    strokeWidth="1.8"
                    style={{ pathLength: edgeLengths[i], opacity: edgeOpacities[i] }}
                  />
                  {/* Current flowing along the edge once it's drawn */}
                  <motion.line
                    className="edge-flow"
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="var(--color-violet-bright)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    style={{ opacity: weightsOpacity, animationDelay: `${i * -0.3}s` }}
                  />
                  <motion.text
                    x={(a.x + b.x) / 2 + e.dx}
                    y={(a.y + b.y) / 2 + e.dy}
                    fill="var(--color-amber)"
                    fontSize="12"
                    fontFamily="var(--font-mono)"
                    style={{ opacity: weightsOpacity }}
                  >
                    {e.w}
                  </motion.text>
                </g>
              );
            })}
          </g>

          {/* Layer 1: driver nodes + labels */}
          {NODES.map((n, i) => (
            <g key={n.id}>
              <motion.g style={{ opacity: nodeOpacities[i] }}>
                <circle cx={n.x} cy={n.y} r="9" fill="var(--color-violet)" filter="url(#node-glow)" />
                <circle cx={n.x} cy={n.y} r="3.5" fill="var(--color-ink)" />
              </motion.g>
              <motion.g style={{ opacity: labelsOpacity }}>
                <line
                  x1={n.x}
                  y1={n.y}
                  x2={n.anchor === "start" ? n.labelX + 6 : n.labelX - 6}
                  y2={n.labelY - 4}
                  stroke="var(--color-line)"
                  strokeWidth="1"
                />
                <text
                  x={n.labelX}
                  y={n.labelY + 12}
                  textAnchor={n.anchor}
                  fill="var(--color-paper)"
                  fontSize="13"
                  fontFamily="var(--font-mono)"
                  letterSpacing="0.08em"
                >
                  {n.label}
                </text>
              </motion.g>
            </g>
          ))}
        </motion.g>
      </svg>

      {/* Layer 5: the explainable decision, as product-like UI */}
      {showCard && (
      <motion.div
        style={{ opacity: cardOpacity, y: cardY }}
        className="absolute right-0 bottom-0 w-[86%] max-w-[16rem] rounded-lg border border-line bg-ink-2 p-3.5 shadow-2xl sm:bottom-6 sm:right-2 sm:p-4"
        aria-hidden="true"
      >
        <p className="font-mono text-[11px] tracking-wider text-muted">SYNTHETIC BUYER #1,204</p>
        <p className="mt-1 font-display text-sm font-semibold text-paper">
          Won&apos;t upgrade at $49. Anchored to current plan.
        </p>
        <ul className="mt-3 list-none space-y-2">
          {DRIVERS.map((d) => (
            <li key={d.id}>
              <div className="flex justify-between font-mono text-[11px] text-muted">
                <span>{d.label}</span>
                <span className="text-amber">{d.weight.toFixed(2)}</span>
              </div>
              <div className="mt-1 h-1 rounded bg-ink-3">
                <div
                  className="h-1 rounded bg-violet"
                  style={{ width: `${Math.round(d.weight * 100)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </motion.div>
      )}
    </div>
  );
}
