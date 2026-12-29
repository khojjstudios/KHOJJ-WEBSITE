"use client";
import { useEffect, useRef, useState } from "react";
import { scrollToY } from "./MotionRoot";

export type RailCourse = { id: string; no: string; name: string; bg: string; fg: string; ac: string };

// The menu rail: a letterpress menu card pinned to the left edge (a compact bar
// on phones) that reads COURSE 03 / 08 · THE CITIES. It follows the course in the
// middle of the screen, works as navigation, and hands the plate colours to :root
// (--plate-bg / --plate-fg / --plate-ac), so the field, header, rail and cursor
// all recolour together. Courses are any element with [data-course] and data-bg /
// data-fg / data-ac. Without JS, or under reduced motion, each course simply
// paints its own plate.
export function MenuRail({ courses }: { courses: RailCourse[] }) {
  const [on, setOn] = useState(0);
  const [open, setOpen] = useState(false);
  const total = String(courses.length).padStart(2, "0");
  const els = useRef<HTMLElement[]>([]);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    // dev aid for screenshots (headless Chrome can't scroll): ?from=<course id>
    // hides the courses before it, so that course opens the page
    const q = new URLSearchParams(window.location.search);
    const from = courses.findIndex((c) => c.id === q.get("from"));
    if (from > 0) courses.slice(0, from).forEach((c) => { const el = document.getElementById(c.id); if (el) el.style.display = "none"; });
    const list = courses.map((c) => document.getElementById(c.id)).filter((el): el is HTMLElement => !!el);
    els.current = list;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || root.classList.contains("static");
    const paint = (i: number) => {
      const c = courses[i];
      if (!c) return;
      root.style.setProperty("--plate-bg", c.bg);
      root.style.setProperty("--plate-fg", c.fg);
      root.style.setProperty("--plate-ac", c.ac);
      root.dataset.plate = c.id;
      list.forEach((el, k) => el.toggleAttribute("data-on", k === i));
    };
    // the course whose plate covers the line 45% down the screen
    const pick = () => {
      const y = window.innerHeight * 0.45;
      let i = 0;
      list.forEach((el, k) => { if (el.getBoundingClientRect().top <= y) i = k; });
      return i;
    };
    // step aside once the menu is over (the footer is the bill)
    const away = () => {
      const last = list[list.length - 1];
      nav.current?.classList.toggle("away", !!last && last.getBoundingClientRect().bottom < window.innerHeight * 0.55);
    };
    let cur = pick();
    away();
    paint(cur);
    const first = requestAnimationFrame(() => { setOn(cur); if (!still) root.classList.add("tm-live"); });

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const i = pick();
        if (i !== cur) { cur = i; paint(i); setOn(i); }
        away();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // dev aid: ?at=<course id>&dy=<px> or ?y=<px> scrolls there on load
    const at = q.get("at"), y = q.get("y");
    if (at || y) {
      const go = () => {
        const el = at ? document.getElementById(at) : null;
        const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
        scrollToY(top + Number(q.get("dy") || 0) + (y ? Number(y) : 0), true);
        onScroll();
      };
      requestAnimationFrame(() => requestAnimationFrame(go));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(first);
      root.classList.remove("tm-live");
      root.style.removeProperty("--plate-bg");
      root.style.removeProperty("--plate-fg");
      root.style.removeProperty("--plate-ac");
      delete root.dataset.plate;
      list.forEach((el) => el.removeAttribute("data-on"));
    };
  }, [courses]);

  const go = (e: React.MouseEvent, i: number) => {
    const el = els.current[i];
    if (!el) return;
    e.preventDefault();
    e.stopPropagation(); // the smooth-scroller would add its own anchor offset
    setOpen(false);
    scrollToY(el.getBoundingClientRect().top + window.scrollY);
    history.replaceState(null, "", `#${courses[i].id}`);
  };

  const now = courses[on];
  return (
    <nav ref={nav} className={`rail${open ? " open" : ""}`} aria-label="The menu: eight courses">
      <button type="button" className="rail-bar" aria-expanded={open} aria-controls="rail-list" onClick={() => setOpen((o) => !o)}>
        <i className="rail-dot" aria-hidden />
        <span className="rail-now">
          <span>Course {now.no} / {total}</span>
          <span className="rail-sep" aria-hidden>·</span>
          <span className="rail-nm">{now.name}</span>
        </span>
        <span className="rail-ticks" aria-hidden>
          {courses.map((c, i) => <i key={c.id} className={i <= on ? "lit" : undefined} />)}
        </span>
      </button>
      <p className="rail-head" aria-hidden>Menu</p>
      <ol id="rail-list" className="rail-list">
        {courses.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`} onClick={(e) => go(e, i)} aria-current={i === on ? "step" : undefined} data-cursor={c.name.toLowerCase()}>
              <span className="rail-no">{c.no}</span>
              <span className="rail-name">{c.name}</span>
            </a>
          </li>
        ))}
      </ol>
      <p className="rail-v" aria-live="polite">
        <span>Course {now.no} / {total}</span> · <span>{now.name}</span>
      </p>
    </nav>
  );
}
