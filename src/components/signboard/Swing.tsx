"use client";
import { useRef } from "react";

// A sign on a nail: touch it and it swings like a pendulum, away from the side
// the pointer came in from, then settles. One swing runs to the end before the
// next can start, so it never snaps back mid-arc. Skipped under reduced motion.
export function Swing({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const push = (fromLeft: boolean) => {
    const el = ref.current;
    if (!el || el.dataset.swing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.setProperty("--amp", `${fromLeft ? -5.5 : 5.5}deg`);
    el.dataset.swing = "1";
  };
  return (
    <div
      ref={ref}
      className={className}
      style={style}
      onPointerEnter={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        push(e.clientX < r.left + r.width / 2);
      }}
      onFocus={() => push(true)}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) delete e.currentTarget.dataset.swing;
      }}
    >
      {children}
    </div>
  );
}
