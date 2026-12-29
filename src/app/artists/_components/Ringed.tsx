"use client";
import { useEffect, useRef, type ReactNode } from "react";
import s from "../artists.module.css";

// A loose hand-drawn outline that draws itself around a phrase once it
// scrolls into view. Without JS (or with reduced motion) it's simply drawn.
export function Ringed({ children, tone = "ink" }: { children: ReactNode; tone?: "ink" | "tomato" }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const n = el.current;
    if (!n || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    n.dataset.armed = "";
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { n.dataset.in = ""; io.disconnect(); } }, { rootMargin: "0px 0px -20% 0px" });
    io.observe(n);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={el} className={`${s.ringed} ${tone === "tomato" ? s.ringedTomato : ""}`}>
      {children}
      <svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden>
        <path pathLength={1} d="M214 14 C 120 6, 30 18, 12 56 C -2 92, 90 112, 206 108 C 318 104, 394 88, 390 54 C 386 22, 300 6, 196 10 C 150 12, 110 18, 84 26" />
      </svg>
    </span>
  );
}
