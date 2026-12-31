"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/motion/TransitionLink";
import { useMotionMode } from "@/components/motion/preferences";
import type { RoomScene } from "./broke-meals-scene";
import s from "./broke-meals-room.module.css";

type Person = { name: string; role: string; handle: string; bio: string };

export function BrokeMealsRoom({ people }: { people: Person[] }) {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<RoomScene | null>(null);
  const seatRef = useRef<number | null>(null);
  const modeRef = useRef(true);
  const [seat, setSeat] = useState<number | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "fallback">("loading");
  const mode = useMotionMode();
  useEffect(() => { modeRef.current = mode === "full"; controller.current?.motion(modeRef.current); controller.current?.sit(seatRef.current, !modeRef.current); }, [mode]);
  useEffect(() => { seatRef.current = seat; controller.current?.sit(seat, !modeRef.current); }, [seat]);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    const fail = () => { if (!cancelled) { controller.current?.dispose(); controller.current = null; setState("fallback"); } };
    import("./broke-meals-scene").then(({ createBrokeMealsScene }) => {
      if (cancelled) return;
      try {
        const scene = createBrokeMealsScene(element, people, setSeat, () => setState("ready"), fail);
        controller.current = scene;
        scene.motion(modeRef.current);
        scene.sit(seatRef.current, true);
      } catch { fail(); }
    }).catch(fail);
    return () => { cancelled = true; controller.current?.dispose(); controller.current = null; };
  }, [people]);
  const person = seat !== null && seat < people.length ? people[seat] : null;
  return <section className={s.room} aria-labelledby="room-title" data-state={state} data-seated={seat !== null}>
    <div className={s.topline}><span>AWARA / A PLACE AT THE TABLE</span><span>BROKE MEALS ROOM STUDY</span></div>
    <div className={s.stage}>
      <Image className={s.reference} src="/images/broke-meals/terrace.webp" alt="The Broke Meals terrace, with a long wooden table, warm lamps and hand-painted paper lanterns" fill sizes="100vw" priority />
      <div ref={host} className={s.canvas} aria-hidden="true" />
      <div className={s.vignette} aria-hidden="true" />
      <div className={s.caption}>
        <span className={s.small}>COME AS YOU ARE.</span>
        <h1 id="room-title">THERE’S A SEAT<br />FOR YOU.</h1>
        <p>A room to wander into.<br />A table to gather around.</p>
      </div>
      <div className={s.controls}>
        {seat === null ? <button type="button" className={s.enter} onClick={() => setSeat(5)}>TAKE A SEAT <span aria-hidden="true">↗</span></button> : <button type="button" className={s.stand} onClick={() => setSeat(null)}>← BACK TO THE ROOM</button>}
        <span className={s.hint}>{state === "loading" ? "OPENING THE TERRACE…" : seat === null ? "TAKE A SEAT, OR CHOOSE SOMEONE BELOW." : "CHOOSE A PLACE CARD. MEET SOMEONE NEW."}</span>
      </div>
      {seat !== null && <div className={s.place} aria-live="polite">
        <span className={s.small}>{person ? "AT THE TABLE" : "YOU’RE AT THE TABLE."}</span>
        {person ? <><h2>{person.name}</h2><p>{person.role}</p><Link href={`/awara/people/${person.handle}/`}>MEET {person.name.split(" ")[0].toUpperCase()} <span aria-hidden="true">↗</span></Link></> : <p>Pick a name below or a card on the table to meet the person behind the practice.</p>}
      </div>}
    </div>
    <div className={s.people} aria-label="Choose a place at the table">
      <span>AROUND<br />THE TABLE</span>
      {people.map((person, index) => <button type="button" key={person.handle} aria-pressed={seat === index} onClick={() => setSeat(index)}><span>0{index + 1}</span>{person.name}<span aria-hidden="true">↗</span></button>)}
    </div>
    <p className={s.footnote}>A recreation of the Broke Meals set. Choose a place above, or explore the artists below.</p>
  </section>;
}
