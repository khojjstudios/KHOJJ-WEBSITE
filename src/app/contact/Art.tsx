// Drawn objects for the KHOJJ post office: commemorative stamps, the
// postmark, the pillar box, the collage hand and the rubber stamper.
// All inline SVG so they can use the page's fonts and scale crisply.
import { useId, type Ref } from "react";
import type { StampDef } from "./data";

const uid = (raw: string) => "po" + raw.replace(/[^a-zA-Z0-9]/g, "");
const MONO = "var(--mono)";
const SERIF = "var(--serif)";

/* ── stamps ─────────────────────────────────────────────── */

/** Paper outline with perforation bites (semicircles cut into every edge). */
function perforated(w: number, h: number, r: number, pitch: number) {
  const nx = Math.round(w / pitch), ny = Math.round(h / pitch);
  const sx = w / nx, sy = h / ny;
  const f = (n: number) => +n.toFixed(2);
  let d = "M0 0";
  for (let i = 0; i < nx; i++) { const c = sx * (i + 0.5); d += ` L${f(c - r)} 0 A${r} ${r} 0 0 0 ${f(c + r)} 0`; }
  d += ` L${w} 0`;
  for (let i = 0; i < ny; i++) { const c = sy * (i + 0.5); d += ` L${w} ${f(c - r)} A${r} ${r} 0 0 0 ${w} ${f(c + r)}`; }
  d += ` L${w} ${h}`;
  for (let i = nx - 1; i >= 0; i--) { const c = sx * (i + 0.5); d += ` L${f(c + r)} ${h} A${r} ${r} 0 0 0 ${f(c - r)} ${h}`; }
  d += ` L0 ${h}`;
  for (let i = ny - 1; i >= 0; i--) { const c = sy * (i + 0.5); d += ` L0 ${f(c + r)} A${r} ${r} 0 0 0 0 ${f(c - r)}`; }
  return d + " Z";
}

/** Guilloche rosette, the engraved security pattern behind the picture. */
function rosette() {
  let d = "";
  for (let k = 0; k < 8; k++) {
    const ph = (k / 8) * (Math.PI * 2 / 11);
    for (let i = 0; i <= 360; i++) {
      const t = (i / 360) * Math.PI * 2;
      const r = 58 + 15 * Math.cos(11 * t + ph * 11) + 5 * Math.cos(33 * t - ph * 7);
      d += `${i ? "L" : "M"}${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
    }
    d += "Z";
  }
  return d;
}

const SW = 200, SH = 250;
const PERF = perforated(SW, SH, 4.4, 13.5);
const ROSETTE = rosette();
const WIN = { x: 22, y: 38, w: 156, h: 158 };

export function StampArt({ s, className }: { s: StampDef; className?: string }) {
  const id = uid(useId());
  const pad = 14;
  const bw = (WIN.w - pad * 2) * s.scale, bh = (WIN.h - pad * 2) * s.scale;
  let aw = bw, ah = bw / s.aspect;
  if (ah > bh) { ah = bh; aw = bh * s.aspect; }
  const cx = WIN.x + WIN.w / 2 + (s.dx ?? 0), cy = WIN.y + WIN.h / 2 + (s.dy ?? 0);
  return (
    <svg viewBox={`0 0 ${SW} ${SH}`} className={className} aria-hidden focusable="false">
      <defs>
        <clipPath id={`${id}w`}><rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} /></clipPath>
        <mask id={`${id}a`} maskUnits="userSpaceOnUse" x="0" y="0" width={SW} height={SH} style={{ maskType: "alpha" }}>
          <image
            href={s.src} x={cx - aw / 2} y={cy - ah / 2} width={aw} height={ah} preserveAspectRatio="xMidYMid meet"
            transform={s.rotate ? `rotate(${s.rotate} ${cx} ${cy})` : undefined}
          />
        </mask>
        <pattern id={`${id}l`} width="2.2" height="2.2" patternUnits="userSpaceOnUse">
          <rect width="2.2" height="0.55" fill={s.art} />
        </pattern>
        <radialGradient id={`${id}v`} cx="50%" cy="46%" r="62%">
          <stop offset="0.55" stopColor={s.art} stopOpacity="0" />
          <stop offset="1" stopColor={s.art} stopOpacity="0.16" />
        </radialGradient>
      </defs>
      <path d={PERF} fill="#FDFBF6" />
      <path d={PERF} fill="none" stroke="#000" strokeOpacity="0.07" strokeWidth="0.8" />
      <rect x="11" y="11" width="178" height="228" fill={s.frame} />
      <rect x="14.5" y="14.5" width="171" height="221" fill="none" stroke={s.letter} strokeOpacity="0.5" strokeWidth="0.6" />
      <g clipPath={`url(#${id}w)`}>
        <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill={s.window} />
        <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill={`url(#${id}l)`} opacity="0.1" />
        <path d={ROSETTE} transform={`translate(${WIN.x + WIN.w / 2} ${WIN.y + WIN.h / 2})`} fill="none" stroke={s.art} strokeWidth="0.4" opacity="0.26" />
        <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill={`url(#${id}v)`} />
        <rect x="0" y="0" width={SW} height={SH} fill={s.art} mask={`url(#${id}a)`} />
        {s.id === "broke" && (
          <g fill={s.letter} style={{ fontFamily: MONO, fontWeight: 500, letterSpacing: "0.08em" }} textAnchor="middle">
            <text x={cx} y={cy - 3} fontSize="15">BROKE</text>
            <text x={cx} y={cy + 14} fontSize="15">MEALS</text>
          </g>
        )}
        <text x={WIN.x + 5} y={WIN.y + WIN.h - 6} fill={s.art} opacity="0.75" style={{ fontFamily: MONO, letterSpacing: "0.1em" }} fontSize="6.5">2026</text>
      </g>
      <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="none" stroke={s.art} strokeOpacity="0.7" strokeWidth="0.7" />
      <text x="22" y="30" fill={s.letter} style={{ fontFamily: MONO, fontWeight: 500, letterSpacing: "0.16em" }} fontSize="10.5">INDIA</text>
      <text x="178" y="31" fill={s.letter} textAnchor="end" style={{ fontFamily: SERIF }} fontSize="13" lang="hi">भारत</text>
      <text x="22" y="213" fill={s.letter} style={{ fontFamily: MONO, letterSpacing: "0.08em" }} fontSize="6.8">{s.caption}</text>
      <text x="22" y="229" fill={s.letter} style={{ fontFamily: SERIF, fontStyle: "italic" }} fontSize="11.5">
        {s.name}<tspan dx="5" fontStyle="normal" fontSize="10" opacity="0.85" lang="hi">{s.id === "broke" ? "" : s.hi}</tspan>
      </text>
      <text x="179" y="231" fill={s.letter} textAnchor="end" style={{ fontFamily: SERIF, fontWeight: 500, letterSpacing: "-0.02em" }} fontSize={s.value.length > 2 ? 25 : 29}>{s.value}</text>
    </svg>
  );
}

/* ── postmark ───────────────────────────────────────────── */

export type PostmarkText = { day: string; year: string; time: string };

const WAVES = [44, 62, 80, 98, 116].map((y) => {
  let d = `M150 ${y} q 11 -6.5 22 0`;
  for (let i = 0; i < 10; i++) d += " t 22 0";
  return d;
});

export function Postmark({ t, city, pin, name, className }: { t: PostmarkText; city: string; pin: string; name: string; className?: string }) {
  const id = uid(useId());
  return (
    <svg viewBox="0 0 380 160" className={className} aria-hidden focusable="false">
      <defs>
        <path id={`${id}t`} d="M30 80 A50 50 0 1 1 130 80" />
        <path id={`${id}b`} d="M22 80 A58 58 0 0 0 138 80" />
        <filter id={`${id}f`} x="-4%" y="-6%" width="108%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 1.75" result="a" />
          <feComposite in="SourceGraphic" in2="a" operator="in" result="c" />
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="w" />
          <feDisplacementMap in="c" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#${id}f)`} fill="currentColor" stroke="currentColor">
        <circle cx="80" cy="80" r="66" fill="none" strokeWidth="2.6" />
        <circle cx="80" cy="80" r="41" fill="none" strokeWidth="1.3" />
        <g stroke="none" style={{ fontFamily: MONO, fontWeight: 500, letterSpacing: "0.22em" }} fontSize="12">
          <text><textPath href={`#${id}t`} startOffset="50%" textAnchor="middle">{name}</textPath></text>
          <text fontSize="10.5"><textPath href={`#${id}b`} startOffset="50%" textAnchor="middle">{`${city} · ${pin}`}</textPath></text>
          <text x="19" y="84" fontSize="10">✱</text>
          <text x="133" y="84" fontSize="10">✱</text>
          <text x="80" y="76" textAnchor="middle" fontSize="13" style={{ letterSpacing: "0.08em" }}>{t.day}</text>
          <text x="80" y="94" textAnchor="middle" fontSize="11" style={{ letterSpacing: "0.12em" }}>{t.year}</text>
          <text x="80" y="108" textAnchor="middle" fontSize="7.5" style={{ letterSpacing: "0.1em" }}>{t.time}</text>
        </g>
        <path d="M50 81 H110" strokeWidth="1" />
        {WAVES.map((d) => <path key={d} d={d} fill="none" strokeWidth="2.4" strokeLinecap="round" />)}
      </g>
    </svg>
  );
}

/* ── pillar post box ───────────────────────────────────── */

export const BOX = { w: 260, h: 560, slot: { x: 92, y: 202, w: 76, h: 9 } };

export function PostBox({ emblemRef, className }: { emblemRef?: Ref<SVGGElement>; className?: string }) {
  const id = uid(useId());
  const cyl = `url(#${id}c)`;
  return (
    <svg viewBox={`0 0 ${BOX.w} ${BOX.h}`} className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}c`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#4f0f0d" />
          <stop offset="0.12" stopColor="#86201d" />
          <stop offset="0.33" stopColor="#c93a33" />
          <stop offset="0.42" stopColor="#d6473d" />
          <stop offset="0.6" stopColor="#b2302b" />
          <stop offset="0.86" stopColor="#761a18" />
          <stop offset="1" stopColor="#470d0b" />
        </linearGradient>
        <linearGradient id={`${id}d`} x1="0" x2="1">
          <stop offset="0" stopColor="#3c0a09" />
          <stop offset="0.38" stopColor="#8e221f" />
          <stop offset="1" stopColor="#350908" />
        </linearGradient>
        <radialGradient id={`${id}h`} cx="0.38" cy="0.3" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}b`}><feGaussianBlur stdDeviation="3" /></filter>
        <filter id={`${id}s`} x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="6" /></filter>
        <mask id={`${id}e`} maskUnits="userSpaceOnUse" x="0" y="0" width={BOX.w} height={BOX.h} style={{ maskType: "alpha" }}>
          <image href="/brand/logo/khojj-eye-current.svg" x="116" y="290" width="28" height="46" preserveAspectRatio="xMidYMid meet" />
        </mask>
      </defs>
      {/* ground shadow */}
      <ellipse cx="130" cy="546" rx="112" ry="9" fill="#000" opacity="0.22" filter={`url(#${id}s)`} />
      {/* plinth */}
      <rect x="50" y="500" width="160" height="44" rx="3" fill={`url(#${id}d)`} />
      <rect x="50" y="500" width="160" height="5" fill="#fff" opacity="0.08" />
      <rect x="57" y="484" width="146" height="18" rx="2" fill={cyl} />
      <path d="M57 484 H203" stroke="#000" strokeOpacity="0.3" />
      {/* body */}
      <rect x="64" y="166" width="132" height="320" fill={cyl} />
      <path d="M64 232 Q130 240 196 232" stroke="#000" strokeOpacity="0.28" fill="none" />
      <path d="M64 234 Q130 242 196 234" stroke="#fff" strokeOpacity="0.12" fill="none" />
      <path d="M64 470 Q130 478 196 470" stroke="#000" strokeOpacity="0.3" fill="none" />
      {/* highlight */}
      <rect x="100" y="170" width="9" height="310" fill="#fff" opacity="0.2" filter={`url(#${id}b)`} />
      {/* door */}
      <rect x="84" y="408" width="92" height="56" rx="3" fill="none" stroke="#000" strokeOpacity="0.3" />
      <rect x="85" y="409" width="92" height="56" rx="3" fill="none" stroke="#fff" strokeOpacity="0.09" />
      <circle cx="166" cy="436" r="3" fill="#2a0706" />
      <rect x="165" y="436" width="2" height="6" fill="#2a0706" />
      {/* enamel plate */}
      <rect x="88" y="246" width="84" height="34" rx="3" fill="#F6F0E2" />
      <rect x="91" y="249" width="78" height="28" rx="2" fill="none" stroke="#8f201c" strokeWidth="0.6" />
      <text x="130" y="261" textAnchor="middle" fill="#8f201c" style={{ fontFamily: SERIF }} fontSize="9.5" lang="hi">पत्र पेटी</text>
      <text x="130" y="272" textAnchor="middle" fill="#8f201c" style={{ fontFamily: MONO, fontWeight: 500, letterSpacing: "0.18em" }} fontSize="6.4">LETTER BOX</text>
      {/* the postmaster: KHOJJ eye emblem */}
      <circle cx="130" cy="313" r="21" fill="none" stroke="#F6F0E2" strokeOpacity="0.7" strokeWidth="1" />
      <circle cx="130" cy="313" r="17.5" fill="none" stroke="#F6F0E2" strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="1.5 2" />
      <g ref={emblemRef} style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}>
        <rect x="110" y="286" width="40" height="54" fill="#F6F0E2" mask={`url(#${id}e)`} />
      </g>
      {/* clearance plate */}
      <rect x="98" y="350" width="64" height="40" rx="2" fill="#F6F0E2" />
      <text x="130" y="361" textAnchor="middle" fill="#3b0b09" style={{ fontFamily: MONO, letterSpacing: "0.16em" }} fontSize="5.4">CLEARANCE</text>
      <text x="130" y="374" textAnchor="middle" fill="#0d0d0f" style={{ fontFamily: SERIF, fontStyle: "italic" }} fontSize="10">daily, 7 pm</text>
      <text x="130" y="384" textAnchor="middle" fill="#3b0b09" style={{ fontFamily: MONO, letterSpacing: "0.12em" }} fontSize="4.6">KHOJJ P.O. · 560038</text>
      {/* collar + mouth */}
      <rect x="58" y="150" width="144" height="20" rx="2" fill={cyl} />
      <path d="M58 170 H202" stroke="#000" strokeOpacity="0.35" />
      <rect x={BOX.slot.x - 6} y="188" width={BOX.slot.w + 12} height="14" rx="2" fill={cyl} />
      <path d={`M${BOX.slot.x - 6} 188.5 H${BOX.slot.x + BOX.slot.w + 6}`} stroke="#fff" strokeOpacity="0.3" />
      <rect x={BOX.slot.x} y={BOX.slot.y} width={BOX.slot.w} height={BOX.slot.h} rx="1.5" fill="#160403" />
      <path d={`M${BOX.slot.x} ${BOX.slot.y + BOX.slot.h + 1} H${BOX.slot.x + BOX.slot.w}`} stroke="#fff" strokeOpacity="0.14" />
      {/* dome cap */}
      <rect x="46" y="142" width="168" height="11" rx="5" fill={`url(#${id}d)`} />
      <path d="M52 143 C52 92 88 64 130 64 C172 64 208 92 208 143 Z" fill={cyl} />
      <path d="M52 143 C52 92 88 64 130 64 C172 64 208 92 208 143 Z" fill={`url(#${id}h)`} />
      <path d="M66 112 Q130 100 194 112" stroke="#000" strokeOpacity="0.22" fill="none" />
      <path d="M66 114 Q130 102 194 114" stroke="#fff" strokeOpacity="0.1" fill="none" />
      <rect x="121" y="48" width="18" height="18" rx="2" fill={cyl} />
      <circle cx="130" cy="42" r="9" fill={cyl} />
      <circle cx="127" cy="39" r="3" fill="#fff" opacity="0.3" />
    </svg>
  );
}

/* ── collage hand (paper cutout) ───────────────────────── */

const HAND =
  "M58 118 C54 140 48 160 50 180 C51 194 56 204 64 210 C66 216 72 220 78 220 C80 228 87 232 92 232 C94 244 96 254 100 262 C102 267 108 267 110 262 C114 252 120 236 126 220 C132 204 138 184 136 164 C134 148 126 134 120 118 Z";

export function Hand({ className, pinchRef }: { className?: string; pinchRef?: Ref<HTMLSpanElement> }) {
  const id = uid(useId());
  return (
    <span className={className} aria-hidden>
      <svg viewBox="0 44 180 236" focusable="false">
        <defs>
          <pattern id={`${id}d`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <circle cx="2" cy="2" r="0.9" fill="#0d0d0f" />
          </pattern>
          <linearGradient id={`${id}g`} x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0.08" />
            <stop offset="0.8" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.7" />
          </linearGradient>
          <mask id={`${id}m`}>
            <path d={HAND} fill={`url(#${id}g)`} />
          </mask>
          <filter id={`${id}s`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.22" />
          </filter>
        </defs>
        <g filter={`url(#${id}s)`}>
          {/* white cut-paper border */}
          <path d={HAND} fill="#fff" stroke="#fff" strokeWidth="9" strokeLinejoin="round" />
          <path d="M50 48 L128 46 L130 124 L52 126 Z" fill="#fff" stroke="#fff" strokeWidth="9" strokeLinejoin="round" />
          {/* skin: photocopy grey with a halftone screen */}
          <path d={HAND} fill="#d9d4cb" />
          <rect x="0" y="100" width="180" height="180" fill={`url(#${id}d)`} mask={`url(#${id}m)`} />
          <g fill="none" stroke="#0d0d0f" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round">
            <path d="M64 210 C64 200 66 192 70 186" />
            <path d="M78 220 C78 210 80 200 84 194" />
            <path d="M92 232 C92 222 93 212 96 204" />
            <path d="M110 262 C108 250 110 240 114 232" />
            <path d="M126 220 C120 212 118 200 120 188" />
            <path d="M62 150 C74 156 90 158 104 156" strokeOpacity="0.25" />
          </g>
          {/* sleeve: a scrap of indigo kurta, pinstriped */}
          <path d="M50 48 L128 46 L130 124 L52 126 Z" fill="#16181f" />
          <g stroke="#f6f0e2" strokeOpacity="0.22" strokeWidth="0.8">
            {[60, 70, 80, 90, 100, 110, 120].map((x) => <path key={x} d={`M${x} 47 L${x + 1} 125`} />)}
          </g>
          <path d="M52 108 L130 106 L130 124 L52 126 Z" fill="#0d0d0f" />
          <path d="M52 108 L130 106" stroke="#f6f0e2" strokeOpacity="0.45" strokeWidth="0.8" />
        </g>
      </svg>
      <span ref={pinchRef} data-pinch="" />
    </span>
  );
}

/* ── wooden rubber stamper ─────────────────────────────── */

export function Stamper({ className }: { className?: string }) {
  const id = uid(useId());
  return (
    <svg viewBox="0 0 120 190" className={className} aria-hidden focusable="false">
      <defs>
        <radialGradient id={`${id}k`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#a8714a" />
          <stop offset="0.55" stopColor="#6b3f22" />
          <stop offset="1" stopColor="#3a200f" />
        </radialGradient>
        <linearGradient id={`${id}w`} x1="0" x2="1">
          <stop offset="0" stopColor="#3f2311" />
          <stop offset="0.35" stopColor="#8d5a35" />
          <stop offset="0.6" stopColor="#6e4224" />
          <stop offset="1" stopColor="#331b0c" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" x2="1">
          <stop offset="0" stopColor="#7a5a1c" />
          <stop offset="0.4" stopColor="#e9c46a" />
          <stop offset="1" stopColor="#6b4c14" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="30" rx="27" ry="25" fill={`url(#${id}k)`} />
      <path d="M50 50 C50 70 46 86 40 100 H80 C74 86 70 70 70 50 Z" fill={`url(#${id}w)`} />
      <rect x="14" y="100" width="92" height="44" rx="3" fill={`url(#${id}w)`} />
      <rect x="14" y="138" width="92" height="7" fill={`url(#${id}b)`} />
      <rect x="17" y="145" width="86" height="11" rx="1.5" fill="#1d1d22" />
      <path d="M22 106 H98" stroke="#fff" strokeOpacity="0.14" />
    </svg>
  );
}

/* ── barcode for the receipt ───────────────────────────── */

export function Barcode({ code, className }: { code: string; className?: string }) {
  const bars: { x: number; w: number }[] = [{ x: 0, w: 2 }, { x: 3, w: 1 }];
  let x = 6;
  for (const ch of code) {
    const v = ch.charCodeAt(0) * 7 + 3;
    for (let b = 0; b < 4; b++) {
      const w = 1 + ((v >> b) & 1) * 1.4 + ((v >> (b + 3)) & 1) * 0.8;
      bars.push({ x, w });
      x += w + 1 + ((v >> (b + 1)) & 1) * 1.2;
    }
  }
  bars.push({ x: x + 1, w: 1 }, { x: x + 3, w: 2 });
  const W = x + 5;
  return (
    <svg viewBox={`0 0 ${W.toFixed(1)} 30`} preserveAspectRatio="none" className={className} aria-hidden focusable="false">
      {bars.map((b, i) => <rect key={i} x={b.x.toFixed(2)} y="0" width={b.w.toFixed(2)} height="30" fill="currentColor" />)}
    </svg>
  );
}

/* ── hand-drawn ring around a word ─────────────────────── */

export function Ring({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 160" preserveAspectRatio="none" className={className} aria-hidden focusable="false">
      <path
        pathLength={1}
        d="M196 14 C120 4 32 22 14 70 C-2 116 72 152 160 148 C240 144 296 116 290 72 C284 30 214 10 140 16 C104 19 76 28 58 38"
        fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
