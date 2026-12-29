import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

// Hand-drawn illustrations live in /public/illustrations (drawn with currentColor).
// They're painted as a CSS mask so they take whatever colour the parent sets.
// Missing files render nothing, so pages never depend on a drawing existing.
const dir = path.join(process.cwd(), "public", "illustrations");
const cache = new Map<string, number | null>();

export function illoRatio(name: string): number | null {
  if (cache.has(name)) return cache.get(name)!;
  const file = path.join(dir, `${name}.svg`);
  let ratio: number | null = null;
  if (existsSync(file)) {
    const head = readFileSync(file, "utf8").slice(0, 2000);
    const vb = head.match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
    ratio = vb ? +vb[1] / +vb[2] : 1;
  }
  if (process.env.NODE_ENV === "production") cache.set(name, ratio);
  return ratio;
}

export function hasIllo(name: string) {
  return illoRatio(name) !== null;
}

/** first n names from the list that exist */
export function pickIllos(names: string[], n = names.length) {
  return names.filter(hasIllo).slice(0, n);
}

type Props = {
  /** a name, or a list of names to try in order */
  name: string | string[];
  className?: string;
  style?: React.CSSProperties;
  /** width; height follows the drawing's own ratio */
  w?: number | string;
  speed?: number;
  reveal?: "pop" | "up" | "left";
  delay?: number;
  label?: string;
};

export function Illo({ name: names, className = "", style, w, speed, reveal, delay, label }: Props) {
  const name = (Array.isArray(names) ? names : [names]).find(hasIllo);
  if (!name) return null;
  const ratio = illoRatio(name)!;
  return (
    <span
      className={`illo ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-speed={speed}
      data-reveal={reveal === "up" ? "" : reveal}
      style={{
        "--src": `url(/illustrations/${name}.svg)`,
        aspectRatio: String(ratio),
        width: w,
        ...(delay ? { "--d": `${delay}s` } : {}),
        ...style,
      } as React.CSSProperties}
    />
  );
}

/** A loose spray of drawings positioned around a section. */
export function Scatter({ items, className = "" }: { items: { name: string | string[]; x: string; y: string; w: string; r?: number; speed?: number; color?: string; o?: number }[]; className?: string }) {
  const live = items.filter((i) => (Array.isArray(i.name) ? i.name : [i.name]).some(hasIllo));
  if (!live.length) return null;
  return (
    <div className={`scatter ${className}`} aria-hidden>
      {live.map((i, k) => (
        <Illo
          key={String(i.name) + k}
          name={i.name}
          className="bob"
          speed={i.speed}
          style={{ left: i.x, top: i.y, width: i.w, "--r": `${i.r ?? 0}deg`, rotate: `${i.r ?? 0}deg`, color: i.color, opacity: i.o } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
