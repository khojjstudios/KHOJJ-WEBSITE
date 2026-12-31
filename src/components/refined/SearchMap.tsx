"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import Link from "@/components/motion/TransitionLink";
import { useMotionMode } from "@/components/motion/preferences";
import { practiceAreas } from "@/lib/practice";
import { AtlasDrawing } from "./AtlasDrawing";
import { AwaraWordmark } from "./AwaraWordmark";
import w from "./awara-wordmark.module.css";

const query = "(hover: hover) and (pointer: fine) and (min-width: 551px)";
function subscribe(update: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}
export function SearchMap() {
  const field = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const mode = useMotionMode();
  const fine = useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
  const searching = fine && mode === "full";
  const selected = practiceAreas.find((area) => area.id === active);
  useEffect(() => {
    const element = field.current;
    if (!element) return;
    let frame = 0;
    const reset = () => { element.dataset.pointer = "false"; pointer.current = null; };
    const keyboard = () => { element.dataset.input = "keyboard"; reset(); };
    const scroll = () => {
      if (frame || !pointer.current) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const position = pointer.current;
        if (!position) return;
        const bounds = element.getBoundingClientRect();
        if (position.y < bounds.top || position.y > bounds.bottom) { reset(); return; }
        element.style.setProperty("--look-x", `${position.x - bounds.left}px`);
        element.style.setProperty("--look-y", `${position.y - bounds.top}px`);
      });
    };
    window.addEventListener("keydown", keyboard);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", keyboard);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!searching || event.pointerType !== "mouse" || !field.current) return;
    const element = field.current;
    const bounds = element.getBoundingClientRect();
    pointer.current = { x: event.clientX, y: event.clientY };
    element.style.setProperty("--look-x", `${event.clientX - bounds.left}px`);
    element.style.setProperty("--look-y", `${event.clientY - bounds.top}px`);
    element.dataset.pointer = "true";
    element.dataset.input = "pointer";
  };
  return (
    <section className="ed-explore" id="explore" data-khojj-atlas aria-labelledby="explore-title">
      <div className="ed-explore-intro">
        <span className="ed-label">04 / FOLLOW YOUR CURIOSITY</span>
        <h2 id="explore-title">ALWAYS<br />IN SEARCH.</h2><span className="ed-search-emblem" aria-hidden="true" />
        <p>{searching ? "Move the eye through the open space. Each glimpse reveals a different part of Khojj." : "Choose a direction to explore the practice."}</p>
        <p className="ed-map-preview">{selected?.description ?? "Labs. Original ideas. Shared experiences. Different ways into the same practice."}</p>
      </div>
      <div ref={field} className="ed-search-field" data-view="search" data-searching={searching} data-pointer="false" aria-label="Explore the Khojj map" onPointerMove={move} onPointerLeave={() => {
        pointer.current = null;
        if (field.current) field.current.dataset.pointer = "false";
        setActive(null);
      }}>
        <div className="ed-search-world">
          <AtlasDrawing />
          {practiceAreas.map((area) => (
            <Link key={area.id} href={area.href} className={`ed-map-node ed-${area.id}`} onPointerEnter={() => setActive(area.id)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(area.id)} onBlur={() => setActive(null)}>
              <span className="ed-label">{area.number} / {area.detail.split(" / ")[0]}</span>
              <strong className={area.id === "collective" ? w.mapTitle : undefined}>
                {area.id === "collective" ? <><AwaraWordmark compact /><span aria-hidden="true">↗</span></> : <>{area.name.toUpperCase()} ↗</>}
              </strong>
              <span>{area.definition}</span>
            </Link>
          ))}
        </div>
        <span className="ed-resting-eye" aria-hidden="true" />
        <div className="ed-search-ring" aria-hidden="true" />
        <div className="ed-eye-pointer" aria-hidden="true"><span /><small>SEARCH</small></div>
        <span className="ed-search-coordinates" aria-hidden="true">A PRACTICE IN CONSTANT EXPLORATION.</span>
      </div>
    </section>
  );
}
