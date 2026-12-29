"use client";
import { useLayoutEffect, useRef } from "react";

// Route change = the eye blinks, then the iris opens onto the new page from
// wherever you clicked. The first page load gets the eye loader instead.
const FIELDS = ["#0D0D0F", "#2F5BE0", "#E0362C", "#F2B632"];
let firstPath: string | null = null;
let moved = false;
let navs = 0;
let lastX = 50, lastY = 50;
if (typeof window !== "undefined") {
  window.addEventListener("pointerdown", (e) => { lastX = (e.clientX / window.innerWidth) * 100; lastY = (e.clientY / window.innerHeight) * 100; }, { passive: true });
}

export function Curtain() {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const here = window.location.pathname;
    if (firstPath === null) firstPath = here;
    if (!moved && here === firstPath) return; // first load (and strict-mode re-runs)
    moved = true;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    navs += 1;
    const bg = FIELDS[navs % FIELDS.length];
    el.style.setProperty("--cb", bg);
    el.style.setProperty("--cx", `${lastX}%`);
    el.style.setProperty("--cy", `${lastY}%`);
    el.style.color = bg === "#F2B632" ? "#0D0D0F" : bg === "#0D0D0F" ? "#F2B632" : "#FBF6E9";
    el.hidden = false;
    const done = (e?: AnimationEvent) => { if (!e || e.target === el) el.hidden = true; };
    el.addEventListener("animationend", done);
    const t = setTimeout(done, 1200);
    return () => { clearTimeout(t); el.removeEventListener("animationend", done); };
  }, []);
  return (
    <div ref={ref} className="curtain" hidden aria-hidden>
      <span className="eye-mask" />
    </div>
  );
}
