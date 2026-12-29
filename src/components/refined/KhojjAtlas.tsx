"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import Link from "@/components/motion/TransitionLink";
import { useMotionMode } from "@/components/motion/preferences";
import { practiceAreas, type PracticeId } from "@/lib/practice";
import { studioIntroduction } from "@/lib/studio";
import { AtlasDrawing } from "./AtlasDrawing";
import s from "./atlas.module.css";

const discoveryQuery = "(hover: hover) and (pointer: fine) and (min-width: 551px)";
function subscribeToPointer(update: () => void) {
  const media = window.matchMedia(discoveryQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}
const pointerSnapshot = () => window.matchMedia(discoveryQuery).matches;
const serverPointerSnapshot = () => false;

export function KhojjAtlas() {
  const root = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [view, setView] = useState<"map" | "index">("map");
  const [found, setFound] = useState<PracticeId[]>([]);
  const hasPointer = useSyncExternalStore(subscribeToPointer, pointerSnapshot, serverPointerSnapshot);
  const mode = useMotionMode();
  const discovery = hasPointer && mode === "full" && view === "map";
  const selected = practiceAreas.find((area) => area.id === active);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reset = () => {
      pointer.current = null;
      element.dataset.cursorVisible = "false";
      element.style.setProperty("--map-x", "0px");
      element.style.setProperty("--map-y", "0px");
    };
    const keyboard = () => {
      reset();
      element.dataset.input = "keyboard";
    };
    let frame = 0;
    const scroll = () => {
      if (frame || !pointer.current) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const position = pointer.current;
        if (!position || !cursor.current) return;
        const rect = element.getBoundingClientRect();
        if (position.y < rect.top || position.y > rect.bottom) {
          reset();
          return;
        }
        const x = position.x - rect.left;
        const y = position.y - rect.top;
        element.style.setProperty("--look-x", `${x}px`);
        element.style.setProperty("--look-y", `${y}px`);
        cursor.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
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

  const move = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || mode === "reduced" || !hasPointer) return;
    const element = root.current;
    if (!element || !cursor.current) return;
    pointer.current = { x: event.clientX, y: event.clientY };
    const rect = element.getBoundingClientRect();
    // Read all geometry before painting. Discoveries stay legible as the eye moves on.
    const nearby: PracticeId[] = [];
    if (discovery) {
      element.querySelectorAll<HTMLElement>("[data-atlas-destination]").forEach((node) => {
        const bounds = node.getBoundingClientRect();
        const distance = Math.hypot(
          event.clientX - (bounds.left + bounds.width / 2),
          event.clientY - (bounds.top + bounds.height / 2),
        );
        const id = node.dataset.atlasDestination as PracticeId;
        if (distance < 155 && !found.includes(id)) nearby.push(id);
      });
    }
    if (nearby.length) setFound((current) => [...new Set([...current, ...nearby])]);
    element.style.setProperty("--look-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--look-y", `${event.clientY - rect.top}px`);
    cursor.current.style.transform = `translate3d(${event.clientX - rect.left}px, ${event.clientY - rect.top}px, 0)`;
    element.style.setProperty("--map-x", `${((event.clientX - rect.left) / rect.width - 0.5) * 12}px`);
    element.style.setProperty("--map-y", `${((event.clientY - rect.top) / rect.height - 0.5) * 12}px`);
    element.dataset.cursorVisible = "true";
    element.dataset.input = "pointer";
  };

  return (
    <section ref={root} id="studio-start" data-khojj-atlas data-active={active || "overview"} data-view={view} data-motion={mode} data-discovery={discovery} className={s.atlas} aria-labelledby="home-title"
      onPointerMove={move}
      onPointerLeave={() => {
        pointer.current = null;
        if (root.current) {
          root.current.dataset.cursorVisible = "false";
          root.current.style.setProperty("--map-x", "0px");
          root.current.style.setProperty("--map-y", "0px");
        }
        setActive(null);
      }}>
      <div className={s.mapLayer}><AtlasDrawing /></div>
      <div className={s.searchLens} aria-hidden="true" />
      <div className={s.mapTop}>
        <span>AN INDEPENDENT CULTURAL STUDIO</span>
        <div className={s.viewControl} role="group" aria-label="Explore Khojj as a map or an index">
          <button type="button" aria-pressed={view === "map"} onClick={() => { setView("map"); setActive(null); }}>MAP <span aria-hidden="true">↗</span></button>
          <button type="button" aria-pressed={view === "index"} onClick={() => { setView("index"); setActive(null); }}>INDEX <span aria-hidden="true">≡</span></button>
        </div>
      </div>
      <div className={s.introduction}>
        <span className={s.eyebrow}>INDIA / WORKING ACROSS MEDIUMS</span>
        <h1 id="home-title" tabIndex={-1}>KHOJJ</h1>
        <h2>A cultural studio.<br /><em>Always in search.</em></h2>
        <p>{studioIntroduction}</p>
        <Link href="/about" className={s.studioLink}>GET TO KNOW THE STUDIO <span aria-hidden="true">↗</span></Link>
      </div>
      <div className={s.hub} aria-hidden="true"><span /></div>
      <nav className={s.destinations} aria-label="Explore Khojj">
        {practiceAreas.map((area) => (
          <Link key={area.id} href={area.href} className={`${s.destination} ${s[area.id]}`} data-atlas-destination={area.id} data-found={found.includes(area.id)} aria-describedby={`atlas-description-${area.id}`}
            onPointerEnter={() => setActive(area.id)} onPointerLeave={() => setActive(null)} onFocus={() => {
              setActive(area.id);
              setFound((current) => current.includes(area.id) ? current : [...current, area.id]);
            }} onBlur={() => setActive(null)}>
            <span className={s.point} aria-hidden="true" />
            <span className={s.destinationNumber}>{area.number} / EXPLORE</span>
            <span className={s.destinationTitle}>{area.name}<span aria-hidden="true">↗</span></span>
            <span className={s.destinationDefinition} id={`atlas-description-${area.id}`}>{area.definition}</span>
          </Link>
        ))}
      </nav>
      <div className={s.mapBottom}>
        <div className={s.explorationNote}><span className={s.statusDot} aria-hidden="true" /><span>{discovery ? "MOVE THE EYE TO DISCOVER." : "NO SINGLE WAY IN."}<br />{discovery ? `${String(found.length).padStart(2, "0")} / 04 DIRECTIONS FOUND` : "FOLLOW YOUR CURIOSITY."}</span></div>
        <div className={s.detail} data-selected={!!selected}>
          <span>{selected ? `${selected.number} / ${selected.name.toUpperCase()}` : discovery ? "A PRACTICE TO DISCOVER" : "A MAP OF OUR PRACTICE"}</span>
          <p>{selected ? selected.description : discovery ? "Move the eye towards a point to uncover a direction. Each one opens a different part of Khojj. Use Index for the full view." : "Independent projects. Cultural collaborations. Choose a direction to discover the practice behind them."}</p>
        </div>
        <span className={s.compass} aria-hidden="true">↗<small>LOOK CLOSER</small></span>
      </div>
      <div ref={cursor} className={s.eyeCursor} data-over-link={!!selected} aria-hidden="true"><span /><small>{selected ? "OPEN" : "LOOK"}</small></div>
    </section>
  );
}
