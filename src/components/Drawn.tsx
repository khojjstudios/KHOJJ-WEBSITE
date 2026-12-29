import { illoRatio } from "./Illo";

// An illustration (or brand drawing) that draws itself as you scroll.
// The drawing is a CSS mask; inside it, a solid fill is revealed through an SVG
// mask whose stroke runs with --p (set by MotionRoot's data-scrub):
//   hatch  row by row, like a pen hatching left to right, right to left
//   up     grows from the bottom (rice, plants)
//   right  wipes left to right (runners, lines)
//   sweep  sweeps round like a clock hand (rings, scribbled circles)
// Without --p (reduced motion, ?static=1, no JS) it is simply drawn.
export type DrawMode = "hatch" | "up" | "right" | "sweep";

const paths = (mode: DrawMode, rows: number) => {
  if (mode === "up") return { d: "M50 103 V-3", sw: 106 };
  if (mode === "right") return { d: "M-3 50 H103", sw: 106 };
  if (mode === "sweep") return { d: "M50 -2 A52 52 0 1 1 49.9 -2", sw: 106 };
  const h = 100 / rows;
  let d = "";
  for (let i = 0; i < rows; i++) {
    const y = (h * (i + 0.5)).toFixed(2);
    d += i === 0 ? `M-3 ${y} H103` : ` V${y} H${i % 2 ? -3 : 103}`;
  }
  return { d, sw: h * 1.35 };
};

export function Drawn({ id, name, src, ratio, mode = "hatch", rows = 9, k = 1.6, className = "", style, label, speed, inherit }: {
  /** unique on the page: the reveal mask is referenced by id */
  id: string;
  /** an illustration from /public/illustrations … */
  name?: string;
  /** … or any single-colour SVG (with its width / height ratio) */
  src?: string; ratio?: number;
  mode?: DrawMode; rows?: number;
  /** how fast it draws: 1 = over the whole scroll-through, 2 = by halfway */
  k?: number;
  className?: string; style?: React.CSSProperties; label?: string; speed?: number;
  /** take --p from a scrubbed ancestor (e.g. a pinned stage) instead of measuring itself */
  inherit?: boolean;
}) {
  const r = name ? illoRatio(name) : ratio ?? 1;
  if (r === null) return null;
  const url = name ? `/illustrations/${name}.svg` : src;
  const { d, sw } = paths(mode, rows);
  const mid = `dr-${id}`;
  return (
    <span
      className={`drawn ${className}`}
      data-scrub={inherit ? undefined : ""}
      data-speed={speed}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ "--src": `url(${url})`, aspectRatio: String(r), "--k": k, ...style } as React.CSSProperties}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden focusable="false">
        <defs>
          <mask id={mid} maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120">
            <path d={d} pathLength={1} style={{ strokeWidth: sw }} />
          </mask>
        </defs>
        <rect x="-1" y="-1" width="102" height="102" fill="currentColor" mask={`url(#${mid})`} />
      </svg>
    </span>
  );
}
