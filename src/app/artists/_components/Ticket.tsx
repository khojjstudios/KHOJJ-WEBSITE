"use client";
import Link from "next/link";
import { useRef, useState, type PointerEvent as RPointerEvent } from "react";
import s from "../artists.module.css";

// The Artist Access Pass: a ticket you can tear. Drag the stub off along the
// perforation, or press "Tear here".
type Props = { price?: string; tickets?: string; seats?: string };

export function Ticket({ price, tickets, seats }: Props) {
  const [torn, setTorn] = useState(false);
  const stub = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  const tear = () => {
    if (torn) return;
    const el = stub.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el && !still) {
      const cur = getComputedStyle(el).translate;
      const a = el.animate(
        [
          { translate: cur === "none" ? "0 0" : cur, rotate: "0deg", opacity: 1 },
          { translate: "40px 30px", rotate: "9deg", opacity: 1, offset: 0.35 },
          { translate: "90px 420px", rotate: "38deg", opacity: 0 },
        ],
        { duration: 1100, easing: "cubic-bezier(0.5, 0, 0.75, 0)", fill: "forwards" },
      );
      a.onfinish = () => setTorn(true);
    } else setTorn(true);
  };

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (torn || e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = Math.max(0, e.clientX - d.x), dy = e.clientY - d.y;
    e.currentTarget.style.translate = `${dx * 0.6}px ${dy * 0.2}px`;
    e.currentTarget.style.rotate = `${Math.min(14, dx * 0.06)}deg`;
    if (dx > 110) { drag.current = null; tear(); }
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    drag.current = null;
    e.currentTarget.style.translate = "";
    e.currentTarget.style.rotate = "";
  };

  return (
    <div className={s.ticketWrap}>
      <div className={s.ticket} data-torn={torn ? "" : undefined}>
        <span className={s.ticketStamp} aria-hidden>30%<small>off</small></span>
        <div className={s.ticketMain}>
          <div className={s.ticketTop}>
            <span>KHOJJ · BROKE MEALS</span>
            <span>ADMIT TWO</span>
          </div>
          <p className={s.ticketTitle}>Artist Access</p>
          <p className={s.ticketLine}>Every edition holds two seats at 30% off, for students, young creators and anyone building something of their own.</p>
          <dl className={s.ticketFacts}>
            {seats && <div><dt>Seats</dt><dd>{seats}</dd></div>}
            <div><dt>Access</dt><dd>2 seats · 30% off</dd></div>
            {price && <div><dt>Full price</dt><dd>{price}</dd></div>}
            {tickets && <div><dt>Tickets</dt><dd>{tickets}</dd></div>}
          </dl>
        </div>
        {!torn ? (
          <div key="stub" ref={stub} className={s.ticketStub} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <span className={s.stubNo} aria-hidden>№ 00?</span>
            <span className={s.stubText} aria-hidden>ARTIST ACCESS · KEEP THIS HALF</span>
            <button type="button" className={s.tearBtn} onClick={tear}>Tear here ✂</button>
          </div>
        ) : (
          <div key="kept" className={s.ticketKept} role="status">
            <span>Kept.</span>
            <Link href="/chapters/broke-meals">See Broke Meals →</Link>
          </div>
        )}
      </div>
    </div>
  );
}
