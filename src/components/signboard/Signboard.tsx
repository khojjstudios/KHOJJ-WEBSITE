import Link from "next/link";
import { Illo, pickIllos } from "@/components/Illo";
import { Swing } from "./Swing";
import type { SignSkin } from "./skins";
import s from "./Signboard.module.css";

export type { SignSkin } from "./skins";
export { signSkins, fallbackSkin } from "./skins";

type Props = {
  skin: SignSkin;
  /** chapter number, painted small in Plex Mono */
  number: string;
  /** painted lettering, one entry per line */
  title: string[];
  /** a word in italic serif after the lettering */
  script?: string;
  /** a line of Instrument Serif italic under the lettering */
  tag?: string;
  /** small top-right label */
  meta?: string;
  /** mono footer line */
  foot?: string;
  href?: string;
  shape?: "wide" | "tall" | "square" | "banner";
  /** resting angle on the nail, degrees */
  tilt?: number;
  /** length of the hanging string, px */
  drop?: number;
  /** seconds of offset for the idle sway */
  sway?: number;
  /** override the painted drawing (null hides it) */
  illo?: string | null;
  /** extra paint inside the board (e.g. the live eye) */
  children?: React.ReactNode;
  cursor?: string;
  className?: string;
  style?: React.CSSProperties;
};

/** Put once on any page that hangs signboards: the brush wobble for painted borders. */
export function SignPaint() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <filter id="sign-paint" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

/** A hand-painted Indian enamel signboard hanging from a nail. Swings on hover. */
export function Signboard({
  skin, number, title, script, tag, meta, foot, href, shape = "wide", tilt = 0, drop = 64, sway = 0, illo, children, cursor = "enter", className = "", style,
}: Props) {
  const art = illo === null ? undefined : illo ?? pickIllos(skin.illos, 1)[0];
  const longest = Math.max(...title.map((l) => l.length), script ? script.length * 0.7 : 0);
  // painted lettering fills the board: sized by the longest line, capped by how many lines there are
  const k = shape === "tall" ? 118 : shape === "banner" ? 128 : 112;
  const cap = shape === "tall" ? 20 : title.length > 1 ? 12.5 : 15;
  const fs = Math.min(cap, k / Math.max(4, longest));
  const vars = {
    "--board": skin.board, "--ink": skin.ink, "--shade": skin.shade, "--border": skin.border, "--illo": skin.illo,
    "--tilt-d": `${tilt}deg`, "--drop": `${drop}px`, "--sway-d": `${sway}s`, "--fs": `${fs.toFixed(2)}cqw`,
    ...style,
  } as React.CSSProperties;

  const face = (
    <>
      <span className={s.border} aria-hidden />
      <span className={s.screws} aria-hidden><i /><i /><i /><i /></span>
      {art && <Illo name={art} className={s.art} />}
      {children}
      <span className={s.top}>
        <span>{number}</span>
        {meta && <span>{meta}</span>}
      </span>
      <span className={s.title}>
        {title.map((l, i) => <span key={i}>{l}</span>)}
        {script && <em>{script}</em>}
      </span>
      {tag && <span className={s.tag}>{tag}</span>}
      {foot && <span className={s.foot}>{foot}</span>}
      <span className={s.sheen} aria-hidden />
    </>
  );

  return (
    <div className={`${s.sway} ${className}`} style={vars} data-shape={shape}>
      <Swing className={s.swing}>
        <svg className={s.strings} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <path d="M50 1 L19 100 M50 1 L81 100" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className={s.nail} aria-hidden />
        {href ? (
          <Link href={href} className={s.board} data-cursor={cursor} aria-label={`${[...title, script].filter(Boolean).join(" ")}: ${number}`}>
            {face}
          </Link>
        ) : (
          <div className={s.board}>{face}</div>
        )}
      </Swing>
    </div>
  );
}
