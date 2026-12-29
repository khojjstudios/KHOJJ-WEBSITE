import Image from "next/image";
import { Fragment } from "react";

/** Ticker tape. Content is doubled so the loop is seamless. */
export function Tape({ items, tilt = 0, bg, fg, dur = 38, rev, thin, eye = false, className = "", style }: {
  items: string[]; tilt?: number; bg?: string; fg?: string; dur?: number; rev?: boolean; thin?: boolean; eye?: boolean; className?: string; style?: React.CSSProperties;
}) {
  const row = (k: number) => (
    <span key={k} aria-hidden={k > 0}>
      {items.map((t, i) => (
        <Fragment key={i}>
          {t.startsWith("~") ? <em>{t.slice(1)}</em> : t}
          <i className={`sep${eye && i % 2 === 0 ? " eye-sep" : ""}`} />
        </Fragment>
      ))}
    </span>
  );
  return (
    <div
      className={`tape${rev ? " rev" : ""}${thin ? " thin" : ""} ${className}`}
      style={{ "--tilt": `${tilt}deg`, "--tape-bg": bg, "--tape-fg": fg, "--dur": `${dur}s`, ...style } as React.CSSProperties}
    >
      <span className="sr-only">{items.map((t) => t.replace(/^~/, "")).join(" · ")}</span>
      <div className="tape-track" aria-hidden>{[0, 1, 2, 3].map(row)}</div>
    </div>
  );
}

/** Rotating stamp: text running round a circle, with something in the middle. */
export function Stamp({ text, size = 160, color, fill, children, className = "", style, speed }: {
  text: string; size?: number | string; color?: string; fill?: string; children?: React.ReactNode; className?: string; style?: React.CSSProperties; speed?: number;
}) {
  const id = "s" + text.replace(/[^a-z]/gi, "").slice(0, 12) + String(text.length);
  return (
    <div
      className={`stamp${fill ? " filled" : ""} ${className}`}
      data-speed={speed}
      style={{ "--s": typeof size === "number" ? `${size}px` : size, "--c": color, "--fill": fill, ...style } as React.CSSProperties}
      aria-hidden
    >
      <svg className="ring" viewBox="0 0 200 200">
        <defs><path id={id} d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" /></defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 5" />
        <text><textPath href={`#${id}`} textLength="486" lengthAdjust="spacing">{text}</textPath></text>
      </svg>
      <div className="core">{children}</div>
    </div>
  );
}

const SCRIBBLES = {
  under: { vb: "0 0 300 30", d: "M4 18 C 60 8, 120 26, 180 14 S 270 10, 296 16 M 30 25 C 90 20, 170 28, 250 22" },
  ring: { vb: "0 0 300 120", d: "M150 8 C 60 6, 8 30, 10 62 C 12 98, 90 114, 170 110 C 250 106, 296 84, 290 52 C 284 20, 200 4, 120 12 C 80 16, 52 24, 40 30" },
  strike: { vb: "0 0 300 24", d: "M4 14 C 80 6, 200 20, 296 8" },
};

/** Wrap a word to give it a hand-drawn underline / ring that draws itself in. */
export function Scrib({ children, kind = "under", color, width, delay }: { children: React.ReactNode; kind?: keyof typeof SCRIBBLES; color?: string; width?: number; delay?: number }) {
  const s = SCRIBBLES[kind];
  return (
    <span className={`scrib ${kind}`} style={{ "--scrib": color, "--sw": width, "--d": delay !== undefined ? `${delay}s` : undefined } as React.CSSProperties}>
      {children}
      <svg viewBox={s.vb} preserveAspectRatio="none" aria-hidden><path d={s.d} pathLength={1} /></svg>
    </span>
  );
}

/** A hand-drawn brush outline that wraps a phrase, drawn by scroll (--p). */
export function Outline({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="outline" data-scrub="" style={{ "--ol": color } as React.CSSProperties}>
      {children}
      <svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden>
        <defs>
          <filter id="brushy" x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
        </defs>
        <path pathLength={1} d="M214 10 C 120 4, 22 14, 12 52 C 4 92, 110 114, 216 112 C 318 110, 396 92, 390 56 C 384 18, 300 4, 196 12 C 150 16, 104 24, 80 32" />
        <path pathLength={1} d="M30 40 C 20 70, 90 104, 210 106 C 330 106, 386 84, 380 56" />
      </svg>
    </span>
  );
}

/** Split a headline into lines that slide up when revealed. */
export function Lines({ lines, className = "", as: Tag = "h2", delay, style }: { lines: React.ReactNode[]; className?: string; as?: "h1" | "h2" | "h3" | "p" | "div"; delay?: number; style?: React.CSSProperties }) {
  return (
    <Tag className={`lines ${className}`} data-lines style={{ "--d": delay ? `${delay}s` : undefined, ...style } as React.CSSProperties}>
      {lines.map((l, i) => (
        <span key={i} style={{ "--l": i } as React.CSSProperties}><span>{l}</span></span>
      ))}
    </Tag>
  );
}

/** A taped polaroid. */
export function Polaroid({ src, alt, caption, r = 0, tape = "", ratio = "45", sizes = "(max-width: 760px) 90vw, 33vw", priority, position, className = "", style, speed, reveal = true, print = false }: {
  src: string; alt: string; caption?: string; r?: number; tape?: "" | "blue" | "red" | "none"; ratio?: "45" | "169" | "11" | "34"; sizes?: string; priority?: boolean; position?: string; className?: string; style?: React.CSSProperties; speed?: number; reveal?: boolean; print?: boolean;
}) {
  return (
    <figure className={`polaroid${print ? " print" : ""} ${className}`} style={{ "--r": `${r}deg`, ...style } as React.CSSProperties} data-speed={speed} data-reveal={reveal && !speed ? "pop" : undefined}>
      {tape !== "none" && <span className={`tape-strip ${tape}`} style={{ "--tr": `${-r * 2}deg` } as React.CSSProperties} aria-hidden />}
      <div className={`frame ratio-${ratio}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectPosition: position }} />
      </div>
      <figcaption>{caption ?? alt}</figcaption>
    </figure>
  );
}

/** Starburst sticker. */
export function Burst({ children, size = 150, bg = "var(--tomato)", fg = "var(--cream)", r = -10, className = "", style, speed }: {
  children: React.ReactNode; size?: number; bg?: string; fg?: string; r?: number; className?: string; style?: React.CSSProperties; speed?: number;
}) {
  return (
    <span className={`sticker burst ${className}`} data-speed={speed} style={{ "--s": `${size}px`, "--r": `${r}deg`, background: bg, color: fg, ...style } as React.CSSProperties}>
      <span>{children}</span>
    </span>
  );
}

export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
