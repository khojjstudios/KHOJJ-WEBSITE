"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "@/components/motion/TransitionLink";
import { MotionControl } from "@/components/motion/MotionControl";
import { useMotionMode } from "@/components/motion/preferences";
import { scrollToY } from "@/components/MotionRoot";
import { useAwaraGuest } from "./AwaraGuest";
import { AwaraWordmark } from "./AwaraWordmark";
import s from "./awara-doorway.module.css";

export function AwaraDoorway({ children }: { children: ReactNode }) {
  const { name, introduce } = useAwaraGuest();
  const [draft, setDraft] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const mode = useMotionMode();
  const locked = !name;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.trim()) { field.current?.focus(); return; }
    introduce(draft);
  };
  useEffect(() => {
    if (!name) return;
    scrollToY(0, true);
    const frame = requestAnimationFrame(() => shell.current?.querySelector<HTMLElement>("[data-awara-focus], h1")?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [name]);
  return <div className={s.doorway} data-awara-gate data-entered={!locked} data-motion={mode}>
    <section className={s.entry} data-lenis-prevent aria-labelledby="awara-entry-title" aria-hidden={!locked} inert={!locked}>
      <div className={s.entryTop}><AwaraWordmark compact className={s.entryWordmark} /><Link href="/">← KHOJJ</Link></div>
      <div className={s.invitation}>
        <span className={s.eye} aria-hidden="true" />
        <p className={s.kicker}>A LITTLE HELLO, FIRST.</p>
        <h1 id="awara-entry-title">BEFORE<br />WE BEGIN.</h1>
        <form onSubmit={submit}>
          <label htmlFor="awara-first-name">What should we call you?</label>
          <input ref={field} id="awara-first-name" type="text" autoComplete="given-name" required pattern=".*\S.*" maxLength={40} placeholder="Your name" value={draft} onChange={event => setDraft(event.target.value)} aria-describedby="awara-name-note" />
          <button type="submit" disabled={!draft.trim()}>COME IN <span aria-hidden="true">↗</span></button>
          <p id="awara-name-note" className={s.privacy}>Your welcome name stays in this browser visit. Nothing is sent unless you choose to write or apply.</p>
        </form>
        <noscript><p className={s.privacy}>Please enable JavaScript for this personal journey.</p></noscript>
      </div>
      <div className={s.entryBottom}><span>COME AS YOU ARE.</span><MotionControl /></div>
    </section>
    <div ref={shell} className={s.inside} hidden={locked} inert={locked} aria-hidden={locked}>{children}</div>
  </div>;
}
