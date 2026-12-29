"use client";
import { useEffect, useRef } from "react";

// One object leaves the specimen strip and travels down the page with you,
// then settles into its slot further down (#obj-dst).
export function Traveller({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const host = el?.offsetParent as HTMLElement | null;
    if (!el || !host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let src = { x: 0, y: 0, w: 0, h: 0 }, dst = { x: 0, y: 0, w: 0, h: 0 }, raf = 0;
    const measure = () => {
      const hr = host.getBoundingClientRect();
      const s = document.getElementById("obj-src")?.getBoundingClientRect();
      const d = document.getElementById("obj-dst")?.getBoundingClientRect();
      if (!s || !d) return;
      src = { x: s.left - hr.left, y: s.top - hr.top, w: s.width, h: s.height };
      dst = { x: d.left - hr.left, y: d.top - hr.top, w: d.width, h: d.height };
      document.getElementById("obj-src")?.closest(".obj")?.classList.add("away");
      el.style.width = `${src.w}px`;
      el.style.height = `${src.h}px`;
      el.style.visibility = "visible";
      place();
    };
    const place = () => {
      raf = 0;
      const sy = window.scrollY;
      const span = Math.max(1, dst.y - src.y);
      const y = Math.min(src.y + sy * 0.98, dst.y);
      const p = Math.min(1, Math.max(0, (y - src.y) / span));
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; // ease in-out
      const x = src.x + (dst.x - src.x) * e;
      const sc = 1 + ((dst.w / Math.max(1, src.w)) - 1) * e;
      const rot = Math.sin(p * Math.PI) * -14;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      el.style.transformOrigin = "0 0";
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(place); };
    const t = setTimeout(measure, 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", measure); window.removeEventListener("load", measure); };
  }, []);
  return <div ref={ref} className="traveller" aria-hidden style={{ visibility: "hidden" }} data-traveller>{children}</div>;
}
