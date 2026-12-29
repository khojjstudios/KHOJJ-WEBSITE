"use client";
import { useEffect, useRef, type ReactNode } from "react";
import s from "../press.module.css";

// The receipt prints as you scroll: lines are let through once they pass the
// print line (a little below the middle of the screen) and come out one at a
// time, so even a fast scroll reads as printing. The paper follows the last
// printed line. Nothing is hidden without JS or under reduced motion.
export function Printer({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const paper = el?.querySelector<HTMLElement>("[data-paper]");
    if (!el || !paper || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lines = Array.from(paper.querySelectorAll<HTMLElement>("[data-ln]"));
    let tops: number[] = [];
    let bottoms: number[] = [];
    const measure = () => {
      const p = paper.getBoundingClientRect().top;
      tops = lines.map((l) => l.getBoundingClientRect().top - p);
      bottoms = lines.map((l) => l.getBoundingClientRect().bottom - p);
    };
    el.dataset.armed = "";
    measure();
    let next = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let raf = 0;
    const allowed = () => window.innerHeight * 0.72 - paper.getBoundingClientRect().top;
    const feed = (to: number) => paper.style.setProperty("--printed", `${Math.ceil(to)}px`);
    feed(0);
    const step = () => {
      timer = undefined;
      if (next >= lines.length) { feed(paper.scrollHeight + 40); return; }
      if (tops[next] > allowed()) return;
      lines[next].dataset.on = "";
      feed(bottoms[next] + 18);
      next++;
      timer = setTimeout(step, next < 4 ? 140 : 85);
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; if (!timer) step(); });
    };
    const onResize = () => { measure(); onScroll(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(paper);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      delete el.dataset.armed;
      lines.forEach((l) => delete l.dataset.on);
      paper.style.removeProperty("--printed");
    };
  }, []);

  return <div ref={root} className={s.printer}>{children}</div>;
}
