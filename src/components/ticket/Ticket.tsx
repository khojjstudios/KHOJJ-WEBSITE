"use client";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import s from "./ticket.module.css";

// A big perforated ticket with a stub you can tear off: drag the stub away
// along the perforation, or press "Tear here". Once it's gone, what's left
// says "kept" and points on. Used by /sit-with-us (one per way in).
// Lays itself out horizontally, and vertically (stub at the foot) when its
// container is narrow.
export type TicketTone = {
  /** the paper */
  paper: string;
  /** the print */
  ink: string;
  /** the stamp / highlight */
  accent?: string;
};

type Props = {
  id: string;
  /** "№ 001" */
  no: string;
  /** small line top-left, e.g. "KHOJJ · TABLES" */
  kicker: string;
  /** small line top-right, e.g. "ADMIT ONE" */
  admit: string;
  title: ReactNode;
  lede: ReactNode;
  facts?: [string, string][];
  href: string;
  cta: string;
  /** what the stub says (it's also the half you keep) */
  stub: { label: string; big: string };
  /** a round rubber stamp on the face */
  stamp?: { big: string; small?: string };
  /** after tearing */
  kept?: { text: string; href: string; cta: string };
  tone: TicketTone;
  tilt?: number;
  className?: string;
  style?: CSSProperties;
};

export function Ticket({ id, no, kicker, admit, title, lede, facts, href, cta, stub, stamp, kept, tone, tilt = 0, className = "", style }: Props) {
  const [torn, setTorn] = useState(false);
  const stubEl = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; vertical: boolean } | null>(null);

  const isVertical = () => {
    const el = stubEl.current;
    const main = el?.previousElementSibling as HTMLElement | null;
    return !!(el && main && el.offsetTop > main.offsetTop + 20);
  };

  const tear = () => {
    if (torn) return;
    const el = stubEl.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el && !still) {
      const v = isVertical();
      const cur = getComputedStyle(el).translate;
      const from = cur === "none" ? "0px 0px" : cur;
      const a = el.animate(
        v
          ? [
              { translate: from, rotate: "0deg", opacity: 1 },
              { translate: "20px 36px", rotate: "-5deg", opacity: 1, offset: 0.3 },
              { translate: "60px 360px", rotate: "-24deg", opacity: 0 },
            ]
          : [
              { translate: from, rotate: "0deg", opacity: 1 },
              { translate: "44px 26px", rotate: "8deg", opacity: 1, offset: 0.3 },
              { translate: "120px 520px", rotate: "36deg", opacity: 0 },
            ],
        { duration: 1150, easing: "cubic-bezier(0.5, 0, 0.75, 0)", fill: "forwards" },
      );
      a.onfinish = () => setTorn(true);
    } else setTorn(true);
  };

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (torn || e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, vertical: isVertical() };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const el = e.currentTarget;
    // always pulled sideways (so the page can still scroll vertically under a finger)
    const dx = Math.max(0, e.clientX - d.x), dy = e.clientY - d.y;
    el.style.translate = `${dx * 0.6}px ${dy * 0.2}px`;
    el.style.rotate = `${Math.min(d.vertical ? 6 : 14, dx * (d.vertical ? 0.03 : 0.06))}deg`;
    if (dx > 110) { drag.current = null; tear(); }
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    drag.current = null;
    e.currentTarget.style.translate = "";
    e.currentTarget.style.rotate = "";
  };

  return (
    <div className={`${s.wrap} ${className}`} style={style}>
      <article
        className={s.ticket}
        aria-labelledby={`${id}-t`}
        data-torn={torn ? "" : undefined}
        style={{ "--t-paper": tone.paper, "--t-ink": tone.ink, "--t-accent": tone.accent ?? tone.ink, "--tilt": `${tilt}deg` } as CSSProperties}
      >
        <div className={s.main}>
          <div className={s.top}>
            <span>{kicker}</span>
            <span>{admit}</span>
          </div>
          <h2 className={s.title} id={`${id}-t`}>{title}</h2>
          <div className={s.body}>
            <p className={s.lede}>{lede}</p>
            {facts && facts.length > 0 && (
              <dl className={s.facts}>
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className={s.foot}>
            <Link href={href} className={s.cta} data-cursor="write to us">
              {cta} <span aria-hidden>↗</span>
            </Link>
            <span className={s.serial} aria-hidden>{no} · KHOJJ</span>
          </div>
          {stamp && (
            <span className={s.stamp} aria-hidden>
              {stamp.big}
              {stamp.small && <small>{stamp.small}</small>}
            </span>
          )}
        </div>
        {!torn ? (
          <div key="stub" ref={stubEl} className={s.stub} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <span className={s.stubNo} aria-hidden>{no}</span>
            <span className={s.stubBig} aria-hidden>{stub.big}</span>
            <span className={s.stubLabel} aria-hidden>{stub.label}</span>
            <button type="button" className={s.tear} onClick={tear} aria-label={`Tear off the ${stub.label.toLowerCase()} stub`}>
              Tear here <span aria-hidden>✂</span>
            </button>
          </div>
        ) : (
          <div key="kept" className={s.kept} role="status">
            <span>{kept?.text ?? "Kept."}</span>
            <Link href={kept?.href ?? href}>{kept?.cta ?? cta} →</Link>
          </div>
        )}
      </article>
    </div>
  );
}
