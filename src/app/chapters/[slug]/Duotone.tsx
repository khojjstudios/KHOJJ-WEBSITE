import Image from "next/image";

// Duotone photographs: each photo is mapped from its shadows to its highlights
// through two of the chapter's inks with an SVG filter (exact, unlike blend modes).

const hex = (h: string) => {
  const v = h.replace("#", "");
  const n = parseInt(v.length === 3 ? v.split("").map((x) => x + x).join("") : v, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((x) => x / 255);
};
export const duoId = ([a, b]: [string, string]) => `duo-${a.replace("#", "")}-${b.replace("#", "")}`.toLowerCase();

/** Put once per page: one filter per ink pair. */
export function DuoDefs({ pairs }: { pairs: [string, string][] }) {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      {pairs.map((p) => {
        const [d, l] = [hex(p[0]), hex(p[1])];
        // a gentle S-curve so the prints keep their punch
        const tv = (i: number) => [0, 0.08, 0.32, 0.62, 0.88, 1].map((t) => (d[i] + (l[i] - d[i]) * t).toFixed(3)).join(" ");
        return (
          <filter key={duoId(p)} id={duoId(p)} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues={tv(0)} />
              <feFuncG type="table" tableValues={tv(1)} />
              <feFuncB type="table" tableValues={tv(2)} />
            </feComponentTransfer>
          </filter>
        );
      })}
    </svg>
  );
}

export function Duotone({ src, alt, pair, sizes, priority, className = "", style, position }: {
  src: string; alt: string; pair: [string, string]; sizes: string; priority?: boolean; className?: string; style?: React.CSSProperties; position?: string;
}) {
  return (
    <span className={className} style={{ position: "relative", display: "block", overflow: "hidden", background: pair[0], ...style }}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: position, filter: `url(#${duoId(pair)})` }} />
    </span>
  );
}
