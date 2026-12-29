import Link from "next/link";
import type { Chapter } from "@/lib/content";
import { Illo, pickIllos } from "./Illo";
import { chapterHref } from "./Poster";

// A hand-painted enamel signboard for a chapter, hung from a nail on a string.
// It swings when you hover it (and once, when it's first seen). Colours come
// from the chapter skin: field (board), fieldInk (letters), illo (pinstripe +
// drawing), accent (the sign-painter's drop shadow under the name).
export function Signboard({ c, tilt = 0, from = 7, h, fs, illoW, delay = 0, className = "", style }: {
  c: Chapter;
  /** resting angle, degrees */
  tilt?: number;
  /** how far it swings in from on reveal, degrees */
  from?: number;
  /** min height of the board, any CSS length */
  h?: string;
  /** name size, in container units (e.g. "14cqi") */
  fs?: string;
  illoW?: string;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const art = pickIllos(c.illos, 1)[0];
  const bg = c.field ?? c.skin;
  const ink = c.fieldInk ?? c.skinInk;
  return (
    <Link
      href={chapterHref(c.slug)}
      className={`signboard ${className}`}
      data-reveal=""
      data-cursor="step in"
      style={{
        "--tilt": `${tilt}deg`, "--from": `${from}deg`, "--d": `${delay}s`,
        "--sb-bg": bg, "--sb-ink": ink, "--sb-pin": c.illo, "--sb-shadow": c.accent === bg ? "rgba(0,0,0,.4)" : c.accent,
        "--sb-h": h, "--sb-fs": fs, "--sb-iw": illoW, ...style,
      } as React.CSSProperties}
    >
      <span className="sb-string" aria-hidden>
        <svg viewBox="0 0 100 36" preserveAspectRatio="none">
          <path d="M0 36 L50 4 L100 36" />
          <circle cx="50" cy="4" r="3.2" />
        </svg>
      </span>
      <span className="sb-board">
        <span className="sb-top"><span>{c.number}</span><span>{c.city}</span></span>
        <span aria-hidden />
        <span className="sb-name">{c.name}</span>
        <span className="sb-q">{c.question}</span>
        <span className="sb-foot"><span>{c.kind} · {c.when}</span><span className="arr" aria-hidden>→</span></span>
        {art && <Illo name={art} className="sb-illo" />}
      </span>
    </Link>
  );
}
