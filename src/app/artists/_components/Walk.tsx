"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { exhibits } from "../_data";
import { Art } from "./art";
import { IndexCard } from "./IndexCard";
import s from "../artists.module.css";

// The gallery walk: a giant index of names that sticks (the one you're
// standing at in black, the rest grey) while the works pass beside it on
// light-grey specimen tiles. On phones the index docks to the bottom.
type Props = { editions: number[]; onOpen: (i: number, from: HTMLElement) => void };

export function Walk({ editions, onOpen }: Props) {
  const [active, setActive] = useState(0);
  const works = useRef<(HTMLElement | null)[]>([]);
  const strip = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) setActive(Number((en.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    works.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // keep the active name in view in the docked phone strip
  useEffect(() => {
    const ol = strip.current;
    const li = ol?.children[active] as HTMLElement | undefined;
    if (!ol || !li || ol.scrollWidth <= ol.clientWidth) return;
    ol.scrollTo({ left: li.offsetLeft - ol.clientWidth / 2 + li.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const go = (i: number) => {
    const el = works.current[i];
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.18;
    window.scrollTo({ top: y, behavior: still ? "auto" : "smooth" });
    el.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
  };

  return (
    <section className={s.walk} aria-labelledby="walk-h">
      <header className={s.roomHead}>
        <p className={s.note}><span>02</span></p>
        <div>
          <h2 id="walk-h" className={s.roomTitle}>The walk</h2>
          <p className={s.roomSub}>One work at a time, with its label. Every work opens into a room.</p>
        </div>
      </header>

      <div className={s.walkGrid}>
        <nav className={s.index} aria-label="Artists in this exhibition">
          <ol ref={strip}>
            {exhibits.map((e, i) => (
              <li key={e.slug}>
                <button type="button" onClick={() => go(i)} aria-current={active === i ? "true" : undefined} className={s.indexName}>
                  <sup>{e.room}</sup>
                  {e.name}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className={s.works}>
          {exhibits.map((e, i) => (
            <article
              key={e.slug}
              id={`work-${e.slug}`}
              data-i={i}
              ref={(el) => { works.current[i] = el; }}
              className={s.work}
              aria-labelledby={`card-${e.slug}`}
              style={{ "--ar": `${e.vw} / ${e.vh}` } as CSSProperties}
            >
              <button type="button" className={`${s.tile} ${e.vw / e.vh > 1.6 ? s.tileWide : ""}`} onClick={(ev) => onOpen(i, ev.currentTarget)} aria-label={`${e.work}, a portrait of ${e.name}. Enter room ${e.room}.`} data-cursor="enter the room">
                <span className={s.tileTL}>Plate {e.plate}</span>
                <span className={s.tileTR}>Room {e.room} ↗</span>
                <span className={s.print}>
                  <Art e={e} edition={editions[i]} id={`k-${e.slug}`} className={s.art} />
                </span>
              </button>
              <IndexCard e={e} edition={editions[i]} id={`card-${e.slug}`} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
