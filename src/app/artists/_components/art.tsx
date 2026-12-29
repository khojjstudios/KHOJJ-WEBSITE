// Generative portraits for the /artists wall. Pure functions: the same
// artist + edition always draws the same picture (on the server and in the
// browser), so nothing here is random at render time.
import type { ReactElement } from "react";
import type { Exhibit } from "../_data";

const C = {
  ink: "#0D0D0F",
  charcoal: "#1C1C1C",
  paper: "#F3F0EA",
  cream: "#FBF6E9",
  marigold: "#F2B632",
  tomato: "#E0362C",
  oxblood: "#5A1A12",
  sea: "#2E6F78",
  deep: "#123C46",
  paddy: "#9AA845",
  wetland: "#3F5E2A",
};

// mulberry32
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// one decimal keeps the markup small and identical everywhere
const f = (n: number) => Math.round(n * 10) / 10;
const between = (r: () => number, a: number, b: number) => a + r() * (b - a);

type Props = { e: Exhibit; edition?: number; id: string; slice?: boolean; className?: string };

export function Art({ e, edition = 1, id, slice, className }: Props) {
  const seed = (e.seed + Math.imul(edition - 1, 2654435761)) >>> 0;
  const draw = { tide, riso, glyph, aperture, film }[e.art];
  return (
    <svg
      className={className}
      viewBox={`0 0 ${e.vw} ${e.vh}`}
      preserveAspectRatio={slice ? "xMidYMid slice" : "xMidYMid meet"}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      focusable="false"
      data-art={e.art}
    >
      {draw(seed, e, `${id}-${edition}`)}
    </svg>
  );
}

/* ── 001 · Tideline: tide marks drawn as ink lines on paper ───────────── */
function tide(seed: number, e: Exhibit, id: string): ReactElement {
  const r = rng(seed);
  const W = e.vw, H = e.vh;
  const n = 34;
  const f1 = between(r, 0.012, 0.022), f2 = between(r, 0.03, 0.05), f3 = between(r, 0.004, 0.008);
  const p1 = r() * 6.28, p2 = r() * 6.28, p3 = r() * 6.28;
  const shore = Math.floor(between(r, 15, 22)); // the line where the tide stopped
  const moonX = between(r, W * 0.6, W * 0.84), moonY = between(r, 40, 70), moonR = between(r, 22, 32);
  const paths: ReactElement[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const y0 = 92 + t * (H - 110);
    const amp = 1.2 + t * t * 9 + (i === shore ? 4 : 0);
    const drift = Math.sin(i * 0.7 + p3) * 3;
    let d = "";
    for (let x = -4; x <= W + 4; x += 6) {
      const y = y0 + drift + amp * (Math.sin(x * f1 + p1 + i * 0.22) * 0.7 + Math.sin(x * f2 + p2 - i * 0.4) * 0.3) + Math.sin(x * f3 + p3) * 6 * t;
      d += `${d ? "L" : "M"}${f(x)} ${f(y)}`;
    }
    const dashed = r() < 0.28 && i !== shore;
    const w = i === shore ? 3.2 : between(r, 0.5, 1.5) * (0.6 + t * 0.7);
    paths.push(
      <path
        key={i}
        d={d}
        fill="none"
        stroke={i === shore ? C.deep : r() < 0.55 ? C.sea : C.deep}
        strokeWidth={f(w)}
        strokeLinecap="round"
        strokeDasharray={dashed ? `${f(between(r, 10, 40))} ${f(between(r, 3, 12))}` : undefined}
        opacity={f(0.45 + t * 0.55)}
      />,
    );
  }
  // hatching for wet sand under the shore line
  const hatch: string[] = [];
  for (let k = 0; k < 70; k++) {
    const x = between(r, 0, W), y = between(r, 92 + (shore / (n - 1)) * (H - 110) + 8, H - 8), l = between(r, 4, 10);
    hatch.push(`M${f(x)} ${f(y)}l${f(l)} ${f(-l * 0.6)}`);
  }
  return (
    <>
      <rect width={W} height={H} fill={C.paper} />
      <defs>
        <clipPath id={`${id}-m`}><circle cx={f(moonX)} cy={f(moonY)} r={f(moonR)} /></clipPath>
      </defs>
      <circle cx={f(moonX)} cy={f(moonY)} r={f(moonR)} fill="none" stroke={C.deep} strokeWidth="0.8" />
      <g clipPath={`url(#${id}-m)`} stroke={C.sea} strokeWidth="0.7">
        {Array.from({ length: 16 }, (_, k) => (
          <line key={k} x1={f(moonX - moonR + k * 4 - 10)} y1={f(moonY + moonR)} x2={f(moonX - moonR + k * 4 + 20)} y2={f(moonY - moonR)} />
        ))}
      </g>
      {paths}
      <path d={hatch.join("")} stroke={C.deep} strokeWidth="0.6" opacity="0.5" strokeLinecap="round" />
    </>
  );
}

/* ── 002 · two-ink riso halftone on black stock ───────────────────────── */
function riso(seed: number, e: Exhibit): ReactElement {
  const r = rng(seed);
  const W = e.vw, H = e.vh;
  const blobs = (k: number) =>
    Array.from({ length: k }, () => ({ x: between(r, 20, W - 20), y: between(r, 30, H - 30), s: between(r, 50, 120), w: between(r, 0.7, 1.15) }));
  const A = blobs(3), B = blobs(3);
  // a hard band, like a sticker strip
  const bandY = between(r, H * 0.25, H * 0.75), bandA = between(r, -0.5, 0.5);
  const field = (bl: typeof A, x: number, y: number) => {
    let v = 0;
    for (const b of bl) { const dx = x - b.x, dy = y - b.y; v += b.w * Math.exp(-(dx * dx + dy * dy) / (b.s * b.s)); }
    return Math.min(1, v);
  };
  const layer = (bl: typeof A, angle: number, step: number, ox: number, oy: number, band: boolean) => {
    const c = Math.cos(angle), s = Math.sin(angle);
    let d = "";
    const R = Math.hypot(W, H) / 2 + step;
    for (let u = -R; u <= R; u += step) {
      for (let v = -R; v <= R; v += step) {
        const x = W / 2 + u * c - v * s, y = H / 2 + u * s + v * c;
        if (x < 10 || x > W - 10 || y < 10 || y > H - 10) continue;
        let val = field(bl, x, y);
        if (band) { const dist = Math.abs((y - bandY) - (x - W / 2) * bandA); if (dist < 16) val = Math.max(val, 0.78); }
        const rad = (step / 2) * 1.05 * Math.sqrt(val);
        if (rad < 0.45) continue;
        const px = f(x + ox), py = f(y + oy), rr = f(rad);
        d += `M${f(px - rr)} ${py}a${rr} ${rr} 0 1 0 ${f(rr * 2)} 0a${rr} ${rr} 0 1 0 ${f(-rr * 2)} 0`;
      }
    }
    return d;
  };
  const step = 8.5;
  return (
    <>
      <rect width={W} height={H} fill={C.ink} />
      <g style={{ mixBlendMode: "screen" }}>
        <path d={layer(A, 0.26, step, 0, 0, false)} fill={C.marigold} />
        <path d={layer(B, 1.31, step, 1.8, -1.2, true)} fill={C.tomato} opacity="0.92" />
      </g>
      <rect x="10" y="10" width={W - 20} height={H - 20} fill="none" stroke={C.marigold} strokeOpacity="0.35" strokeWidth="0.6" />
    </>
  );
}

/* ── 003 · a signal drawn in monospace glyphs ─────────────────────────── */
function glyph(seed: number, e: Exhibit): ReactElement {
  const r = rng(seed);
  const W = e.vw, H = e.vh;
  const cols = 30, rows = 33;
  const cw = (W - 24) / cols, chh = (H - 36) / rows;
  const ramp = " ·.:-=+*×#%@";
  const s1 = { x: between(r, 0, cols), y: between(r, 0, rows) }, s2 = { x: between(r, 0, cols), y: between(r, 0, rows) };
  const k1 = between(r, 0.35, 0.6), k2 = between(r, 0.3, 0.55), ph = r() * 6.28;
  const band0 = Math.floor(between(r, 4, rows - 10)), bandH = Math.floor(between(r, 3, 6));
  const name = e.name.toUpperCase().replace(/[^A-Z]/g, "");
  const nameRow = Math.floor(between(r, 3, rows - 4)), nameCol = Math.floor(between(r, 2, cols - name.length - 2));
  const gold: string[] = [], red: string[] = [];
  for (let y = 0; y < rows; y++) {
    let g = "", t = "";
    for (let x = 0; x < cols; x++) {
      const d1 = Math.hypot(x - s1.x, (y - s1.y) * 1.1), d2 = Math.hypot(x - s2.x, (y - s2.y) * 1.1);
      const v = (Math.sin(d1 * k1 + ph) + Math.sin(d2 * k2)) / 4 + 0.5;
      let ch = ramp[Math.min(ramp.length - 1, Math.floor(v * v * ramp.length * 1.1))];
      const inName = y === nameRow && x >= nameCol && x < nameCol + name.length;
      if (inName) ch = name[x - nameCol];
      const isRed = inName || (y >= band0 && y < band0 + bandH && v > 0.45);
      g += isRed ? " " : ch;
      t += isRed ? ch : " ";
    }
    gold.push(g);
    red.push(t);
  }
  const row = (s: string, y: number, fill: string, key: string) =>
    s.trim() ? (
      <text key={key} x="12" y={f(24 + y * chh)} textLength={f(cw * cols)} lengthAdjust="spacingAndGlyphs" fill={fill} style={{ whiteSpace: "pre" }}>
        {s}
      </text>
    ) : null;
  return (
    <>
      <rect width={W} height={H} fill={C.ink} />
      <g fontFamily="var(--font-mono), 'IBM Plex Mono', monospace" fontSize={f(chh * 0.98)}>
        {gold.map((s, y) => row(s, y, C.marigold, `g${y}`))}
        {red.map((s, y) => row(s, y, C.tomato, `r${y}`))}
      </g>
      <g fontFamily="var(--font-mono), 'IBM Plex Mono', monospace" fontSize="7" fill={C.cream} opacity="0.7" letterSpacing="0.8">
        <circle cx="16" cy={H - 11} r="2.6" fill={C.tomato} />
        <text x="23" y={H - 8.6}>{`REC ${e.number.replace(/\D/g, "") || "000"}`}</text>
        <text x={W - 12} y={H - 8.6} textAnchor="end">{`${cols}×${rows}`}</text>
      </g>
    </>
  );
}

/* ── EID · an aperture onto the wetland ───────────────────────────────── */
function aperture(seed: number, e: Exhibit, id: string): ReactElement {
  const r = rng(seed);
  const W = e.vw, H = e.vh, cx = W / 2, cy = H / 2;
  const R = 168;
  const open = between(r, 108, 138);
  const blades = 7;
  const rot = r() * Math.PI;
  const horizon = between(r, cy - 8, cy + 26);
  const hole: [number, number][] = Array.from({ length: blades }, (_, k) => {
    const a = rot + (k / blades) * Math.PI * 2;
    return [cx + Math.cos(a) * open, cy + Math.sin(a) * open];
  });
  const holeD = "M" + hole.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "Z";
  // blade seams: from each vertex, along the next edge, out to the barrel
  const seams = hole.map(([x, y], k) => {
    const [nx, ny] = hole[(k + 1) % blades];
    const dx = nx - x, dy = ny - y, l = Math.hypot(dx, dy);
    return `M${f(x)} ${f(y)}l${f((-dx / l) * 140)} ${f((-dy / l) * 140)}`;
  }).join("");
  // water: broken reflection lines under the horizon
  const water: string[] = [];
  for (let i = 0; i < 26; i++) {
    const y = horizon + 4 + i * i * 0.34 + i * 2;
    if (y > H) break;
    let x = between(r, cx - 150, cx - 100);
    while (x < cx + 150) {
      const l = between(r, 8, 46) * (1 + i * 0.05);
      water.push(`M${f(x)} ${f(y)}h${f(l)}`);
      x += l + between(r, 4, 18);
    }
  }
  // pokkali stalks, heavy heads drooping
  const stalks: ReactElement[] = [];
  const nS = Math.floor(between(r, 6, 10));
  for (let i = 0; i < nS; i++) {
    const bx = between(r, cx - 120, cx + 120), top = between(r, horizon - 110, horizon - 30), lean = between(r, -38, 38);
    const tx = bx + lean, ty = top;
    const dir = lean >= 0 ? 1 : -1;
    const head = `M${f(tx)} ${f(ty)}q${f(dir * 18)} ${f(-6)} ${f(dir * 26)} ${f(22)}`;
    const grains: ReactElement[] = [];
    for (let g = 0; g < 9; g++) {
      const t = g / 8;
      const gx = tx + dir * (26 * t - 4 * t * t * 2), gy = ty - 6 * Math.sin(t * 3) + 22 * t * t;
      grains.push(<ellipse key={g} cx={f(gx + dir * 3)} cy={f(gy + 2)} rx="1.6" ry="3.4" transform={`rotate(${f(dir * (30 + t * 40))} ${f(gx + dir * 3)} ${f(gy + 2)})`} />);
    }
    stalks.push(
      <g key={i}>
        <path d={`M${f(bx)} ${f(H)}Q${f(bx + lean * 0.2)} ${f((H + ty) / 2)} ${f(tx)} ${f(ty)}`} fill="none" stroke={C.paddy} strokeWidth="1.1" />
        <path d={head} fill="none" stroke={C.paddy} strokeWidth="0.9" />
        <g fill={C.cream} opacity="0.85">{grains}</g>
      </g>,
    );
  }
  return (
    <>
      <defs>
        <radialGradient id={`${id}-sky`} cx="50%" cy="30%" r="70%">
          <stop offset="0" stopColor="#8A2C1C" />
          <stop offset="0.45" stopColor={C.oxblood} />
          <stop offset="1" stopColor={C.ink} />
        </radialGradient>
        <clipPath id={`${id}-lens`}><circle cx={cx} cy={cy} r={R} /></clipPath>
        <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed % 997} />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <rect width={W} height={H} fill={C.ink} />
      <g clipPath={`url(#${id}-lens)`}>
        <rect width={W} height={H} fill={`url(#${id}-sky)`} />
        <circle cx={f(cx + between(r, -50, 50))} cy={f(horizon - between(r, 20, 60))} r={f(between(r, 10, 18))} fill={C.cream} opacity="0.9" />
        <rect y={f(horizon)} width={W} height={f(H - horizon)} fill="#0B1408" />
        <path d={water.join("")} stroke={C.paddy} strokeWidth="1" strokeLinecap="round" opacity="0.75" />
        {stalks}
        <path d={holeD + `M${cx - R - 4} ${cy}a${R + 4} ${R + 4} 0 1 0 ${(R + 4) * 2} 0a${R + 4} ${R + 4} 0 1 0 ${-(R + 4) * 2} 0Z`} fill={C.charcoal} fillRule="evenodd" />
        <path d={seams} stroke={C.cream} strokeOpacity="0.28" strokeWidth="0.8" />
        <path d={holeD} fill="none" stroke={C.cream} strokeOpacity="0.4" strokeWidth="0.8" />
      </g>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.cream} strokeOpacity="0.5" strokeWidth="0.8" />
      <circle cx={cx} cy={cy} r={R + 10} fill="none" stroke={C.cream} strokeOpacity="0.2" strokeWidth="0.6" strokeDasharray="1 5" />
      <rect width={W} height={H} fill={C.ink} filter={`url(#${id}-grain)`} opacity="0.2" style={{ mixBlendMode: "screen" }} />
    </>
  );
}

/* ── Abel · twenty-four frames of land, a strip that runs ─────────────── */
function film(seed: number, e: Exhibit, id: string): ReactElement {
  const r = rng(seed);
  const W = e.vw, H = e.vh;
  const fw = 112, fh = 150, gap = 8, top = 45;
  const total = 12; // two passes of six, so the loop is seamless
  const ph = r() * 6.28, sway = between(r, 6, 14), sunY0 = between(r, 30, 60);
  const frames: ReactElement[] = [];
  for (let i = 0; i < total; i++) {
    const k = i % 6; // time within the loop
    const x = 10 + i * (fw + gap);
    const hz = top + 92 + Math.sin(k * 0.9 + ph) * sway * 0.5;
    const sunX = 18 + (k / 5) * (fw - 36);
    const sunY = top + sunY0 + Math.sin((k / 5) * Math.PI) * -18;
    let land = `M${x} ${f(hz)}`;
    for (let s = 0; s <= 8; s++) land += `L${f(x + (s / 8) * fw)} ${f(hz - 6 - Math.abs(Math.sin(s * 1.3 + ph + k * 0.4)) * 10)}`;
    land += `L${x + fw} ${f(hz)}Z`;
    let lines = "";
    for (let l = 0; l < 7; l++) {
      const yy = hz + 6 + l * l * 1.3 + l * 3;
      const off = ((k * 9 + l * 13) % 30) - 10;
      lines += `M${f(x + 8 + off)} ${f(yy)}h${f(22 + l * 4)}M${f(x + 52 + off)} ${f(yy)}h${f(16 + l * 3)}`;
    }
    frames.push(
      <g key={i}>
        <clipPath id={`${id}-f${i}`}><rect x={x} y={top} width={fw} height={fh} rx="3" /></clipPath>
        <g clipPath={`url(#${id}-f${i})`}>
          <rect x={x} y={top} width={fw} height={fh} fill={C.oxblood} />
          <rect x={x} y={f(hz)} width={fw} height={fh} fill={C.ink} />
          <circle cx={f(x + sunX)} cy={f(sunY)} r="9" fill={C.cream} opacity="0.92" />
          <path d={land} fill={C.wetland} />
          <path d={lines} stroke={C.paddy} strokeWidth="1.1" strokeLinecap="round" opacity="0.85" />
        </g>
        <text x={x + 2} y={top + fh + 16} fill={C.marigold} opacity="0.75" fontSize="8" fontFamily="var(--font-mono), monospace" letterSpacing="1">{`${String(k * 4 + 1).padStart(2, "0")}A ▸`}</text>
      </g>,
    );
  }
  const holes = (y: number) => Array.from({ length: Math.ceil((W * 2) / 20) }, (_, i) => <rect key={i} x={i * 20 + 5} y={y} width="10" height="13" rx="2.5" />);
  return (
    <>
      <rect width={W} height={H} fill={C.ink} />
      <g className="filmRun" data-run="">
        <g fill={C.paper} opacity="0.9">{holes(12)}{holes(H - 25)}</g>
        {frames}
      </g>
      <text x={W - 14} y={top - 8} textAnchor="end" fill={C.paper} opacity="0.55" fontSize="8" fontFamily="var(--font-mono), monospace" letterSpacing="1.5">
        WHAT THE LAND KNOWS //001 · 24 FPS
      </text>
    </>
  );
}
