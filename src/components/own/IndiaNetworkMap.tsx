"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  INDIA_DOT_SPACING,
  INDIA_HQ,
  INDIA_STATE_ANCHORS,
  INDIA_STATE_DOTS,
  INDIA_VIEWBOX,
} from "./indiaDotMap.data";

/* ============================================================
   IndiaNetworkMap — dot-matrix map of India showing where we
   recruit from. Every sourcing state sends an animated arc into
   the Nakodar HQ pin, and one gold arc leaves HQ for overseas.
   Hovering a state on the map spotlights it.
   ============================================================ */

export interface NetworkState {
  /** Natural Earth name — must match a key in indiaDotMap.data.ts */
  name: string;
  /** Map label, if different from `name` */
  label?: string;
  /** Side of the marker the label sits on (default: right). Left-side states also bow their arc west. */
  side?: "left" | "right";
}

/** The head-office state: drawn in gold, no arc of its own. */
const HOME_STATE = "Punjab";

// TODO(confirm with office): which states we actually recruit from.
export const DEFAULT_NETWORK_STATES: NetworkState[] = [
  { name: "Punjab" },
  { name: "Jammu and Kashmir", label: "J&K" },
  { name: "Himachal Pradesh", label: "Himachal" },
  { name: "Haryana", side: "left" },
  { name: "Delhi" },
  { name: "Rajasthan", side: "left" },
  { name: "Uttar Pradesh" },
  { name: "Bihar" },
  { name: "West Bengal" },
  { name: "Odisha" },
  { name: "Maharashtra", side: "left" },
  { name: "Telangana" },
  { name: "Andhra Pradesh" },
  { name: "Karnataka", side: "left" },
  { name: "Tamil Nadu" },
  { name: "Kerala", side: "left" },
];

const COLORS = {
  land: "rgba(255, 255, 255, 0.11)",
  gold: "#facc15",
  blue: "#4d8ef8",
  label: "rgba(255, 255, 255, 0.6)",
  halo: "#00143f",
};

export interface IndiaNetworkMapProps {
  kicker?: string;
  title?: string;
  highlight?: string;
  intro?: string;
  states?: NetworkState[];
}

/** Quadratic arc from a state to HQ, bowed to one side like a flight path. */
function arcPath([x1, y1]: [number, number], [x2, y2]: [number, number], bow: number) {
  const cx = (x1 + x2) / 2 - (y2 - y1) * bow;
  const cy = (y1 + y2) / 2 + (x2 - x1) * bow;
  return `M${x1} ${y1}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function IndiaNetworkMap({
  states = DEFAULT_NETWORK_STATES,
  kicker = "Our Recruitment Network",
  title,
  highlight,
  intro = "From Kashmir to Kerala, every worker is checked, documented and sent abroad by our government-licensed office in Nakodar, Punjab.",
}: IndiaNetworkMapProps) {
  const [active, setActive] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  // Ignore any state name that doesn't exist in the map data
  const list = useMemo(() => states.filter((s) => INDIA_STATE_ANCHORS[s.name]), [states]);
  const listed = useMemo(() => new Set(list.map((s) => s.name)), [list]);
  const arcs = list.filter((s) => s.name !== HOME_STATE);

  const heading = title ?? `Workers from ${list.length} states. One licensed office.`;
  const accent = highlight ?? (title ? undefined : `${list.length} states.`);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [hx, hy] = INDIA_HQ;
  const outbound = `M${hx - 6} ${hy - 8}Q${hx - 50} ${hy - 78} 22 ${hy - 50}`;

  // One sentence per line; the accent phrase never splits across lines
  const renderHeading = () =>
    heading.split(/(?<=\.)\s+/).map((line, i) => {
      const parts = accent && line.includes(accent) ? line.split(accent) : null;
      return (
        <span key={i} style={{ display: "block" }}>
          {parts ? (
            <>
              {parts[0]}
              <span style={{ color: COLORS.gold, whiteSpace: "nowrap" }}>{accent}</span>
              {parts.slice(1).join(accent)}
            </>
          ) : (
            line
          )}
        </span>
      );
    });

  return (
    <section
      ref={rootRef}
      aria-labelledby="inm-title"
      className={`inm ${inView ? "inm-in" : ""}`}
      style={{ background: "radial-gradient(120% 90% at 78% 30%, #002a7a 0%, #001f5d 38%, #000c2f 100%)" }}
    >
      <style>{`
        .inm { padding: 96px 0; }
        .inm-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); column-gap: 64px; align-items: center; }
        .inm-label { font-size: 11px; }
        .inm-pill { transform-origin: 0 0; }
        .inm-dots { transition: opacity .35s ease; }
        .inm-arc { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.6s cubic-bezier(.16,1,.3,1); }
        .inm-in .inm-arc { stroke-dashoffset: 0; }
        .inm-flow { opacity: 0; transition: opacity .6s ease; animation: inm-flow 1.1s linear infinite; }
        .inm-in .inm-flow { opacity: 1; transition-delay: 1.4s; }
        .inm-pulse { transform-box: fill-box; transform-origin: center; animation: inm-pulse 2.4s ease-out infinite; }
        @keyframes inm-flow { from { stroke-dashoffset: 16; } to { stroke-dashoffset: 0; } }
        @keyframes inm-pulse { 0% { transform: scale(.45); opacity: .7; } 100% { transform: scale(1.9); opacity: 0; } }
        @media (max-width: 900px) {
          .inm { padding: 64px 0; }
          .inm-grid { grid-template-columns: minmax(0, 1fr); row-gap: 36px; }
          .inm-label { font-size: 15px; }
          .inm-pill { transform: scale(1.45); }
          .inm-hide-sm { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .inm-flow, .inm-pulse { animation: none; }
          .inm-arc, .inm-flow { transition: none; }
          .inm-arc { stroke-dashoffset: 0; }
        }
      `}</style>

      <div className="inm-grid" style={{ maxWidth: 1300, margin: "0 auto", padding: "0 clamp(20px, 4vw, 48px)" }}>
        {/* ---------- Heading ---------- */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <span style={{ display: "inline-block", width: 36, height: 3, backgroundColor: COLORS.gold, borderRadius: 2 }} />
            <span style={{ fontFamily: "var(--font-display)", fontSize: 12, fontWeight: 800, color: COLORS.gold, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {kicker}
            </span>
          </div>
          <h2
            id="inm-title"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 3.6vw, 2.6rem)", fontWeight: 800, color: "#fff", lineHeight: 1.08, letterSpacing: "-0.02em", margin: 0, marginBottom: 18 }}
          >
            {renderHeading()}
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 17, color: "rgba(255,255,255,0.68)", lineHeight: 1.65, margin: 0, maxWidth: 460 }}>{intro}</p>
        </div>

        {/* ---------- Map ---------- */}
        <div style={{ maxWidth: 640, width: "100%", justifySelf: "center" }}>
          <svg
            viewBox={`0 0 ${INDIA_VIEWBOX.width} ${INDIA_VIEWBOX.height}`}
            role="img"
            aria-labelledby="inm-svg-title"
            style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
            onMouseLeave={() => setActive(null)}
          >
            <title id="inm-svg-title">
              {`Map of India showing the states we recruit from: ${list.map((s) => s.name).join(", ")}, all connected to our head office in Nakodar, Punjab.`}
            </title>
            <defs>
              {arcs.map((s) => {
                const [ax, ay] = INDIA_STATE_ANCHORS[s.name];
                return (
                  <linearGradient key={s.name} id={`inm-g-${slug(s.name)}`} gradientUnits="userSpaceOnUse" x1={ax} y1={ay} x2={hx} y2={hy}>
                    <stop offset="0" stopColor={COLORS.blue} stopOpacity="0.15" />
                    <stop offset="1" stopColor={COLORS.gold} stopOpacity="0.95" />
                  </linearGradient>
                );
              })}
              <marker id="inm-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill={COLORS.gold} />
              </marker>
              <filter id="inm-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Dots — one path per state */}
            <g fill="none" strokeLinecap="round" strokeWidth={INDIA_DOT_SPACING * 0.56}>
              {Object.entries(INDIA_STATE_DOTS).map(([name, d]) => {
                const on = listed.has(name);
                const home = name === HOME_STATE;
                return (
                  <path
                    key={name}
                    d={d}
                    className="inm-dots"
                    stroke={!on ? COLORS.land : home ? COLORS.gold : COLORS.blue}
                    opacity={on ? (active && active !== name ? 0.22 : 0.92) : active ? 0.6 : 1}
                    filter={on && active === name ? "url(#inm-glow)" : undefined}
                    onMouseEnter={on ? () => setActive(name) : undefined}
                  />
                );
              })}
            </g>

            {/* Arcs into HQ */}
            <g fill="none" strokeLinecap="round" pointerEvents="none">
              {arcs.map((s, i) => {
                // Left-labelled states bow west, the rest bow east, so arcs fan out instead of bundling
                const d = arcPath(INDIA_STATE_ANCHORS[s.name], INDIA_HQ, s.side === "left" ? -0.2 : 0.2);
                const on = active === s.name;
                return (
                  <g key={s.name} opacity={active && !on ? 0.2 : 1} style={{ transition: "opacity .35s ease" }}>
                    <path
                      d={d}
                      pathLength={1}
                      className="inm-arc"
                      stroke={`url(#inm-g-${slug(s.name)})`}
                      strokeWidth={on ? 2.4 : 1.4}
                      style={{ transitionDelay: `${i * 70}ms` }}
                    />
                    <path d={d} className="inm-flow" stroke={COLORS.gold} strokeOpacity={on ? 0.95 : 0.55} strokeWidth={on ? 2 : 1.3} strokeDasharray="2 14" />
                  </g>
                );
              })}
            </g>

            {/* Outbound arc — HQ to overseas */}
            <g fill="none" pointerEvents="none" opacity={active ? 0.35 : 1} style={{ transition: "opacity .35s ease" }}>
              <path d={outbound} stroke={COLORS.gold} strokeOpacity="0.35" strokeWidth="1.4" markerEnd="url(#inm-arrow)" />
              <path d={outbound} className="inm-flow" stroke={COLORS.gold} strokeWidth="1.6" strokeDasharray="2 14" strokeLinecap="round" />
              <text x={14} y={hy - 80} className="inm-label" fill={COLORS.gold} style={{ fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "0.12em" }}>
                OVERSEAS
              </text>
              <text x={14} y={hy - 66} fill="rgba(255,255,255,0.6)" className="inm-hide-sm" style={{ fontFamily: "var(--font-body)", fontSize: 9.5, fontWeight: 500 }}>
                Gulf · Europe · USA
              </text>
            </g>

            {/* State markers + labels */}
            {arcs.map((s) => {
              const [x, y] = INDIA_STATE_ANCHORS[s.name];
              const on = active === s.name;
              const left = s.side === "left";
              return (
                <g key={s.name} opacity={active && !on ? 0.35 : 1} style={{ transition: "opacity .35s ease" }} onMouseEnter={() => setActive(s.name)}>
                  <circle cx={x} cy={y} r={9} fill="transparent" />
                  <circle cx={x} cy={y} r={on ? 3.6 : 2.8} fill={COLORS.blue} stroke="#fff" strokeWidth={0.8} />
                  <text
                    x={left ? x - 8 : x + 8}
                    y={y + 3.8}
                    textAnchor={left ? "end" : "start"}
                    className="inm-label"
                    fill={on ? "#fff" : COLORS.label}
                    stroke={COLORS.halo}
                    strokeWidth={3}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    style={{ fontFamily: "var(--font-display)", fontWeight: on ? 800 : 600 }}
                  >
                    {s.label ?? s.name}
                  </text>
                </g>
              );
            })}

            {/* HQ pin */}
            <g pointerEvents="none">
              <circle cx={hx} cy={hy} r={13} fill={COLORS.gold} className="inm-pulse" />
              <circle cx={hx} cy={hy} r={6.5} fill={COLORS.gold} stroke={COLORS.halo} strokeWidth={2} />
              <circle cx={hx} cy={hy} r={2.1} fill={COLORS.halo} />
              <g transform={`translate(${hx} ${hy})`}>
                <g className="inm-pill">
                  <rect x={-98} y={-9} width={84} height={18} rx={9} fill={COLORS.gold} />
                  <text x={-56} y={3.4} textAnchor="middle" fill="#000c2f" style={{ fontFamily: "var(--font-display)", fontSize: 9.5, fontWeight: 800, letterSpacing: "0.1em" }}>
                    NAKODAR HQ
                  </text>
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
