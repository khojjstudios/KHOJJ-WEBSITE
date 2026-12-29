"use client";
import { useEffect, useId, useRef, type RefObject } from "react";
import s from "../artists.module.css";

// The KHOJJ eye, hung on the wall like a portrait whose eyes follow you.
// The lids stay put; the iris + pupil move as one eyeball, clipped by the
// almond. It looks at whichever work `lookRef` points to, then at the
// pointer, and when nobody's around it searches the room on its own.
const EYE = "/brand/logo/khojj-eye-white.svg";
const ALMOND = "M800 500 C1010 760 1170 1050 1158 1300 C1146 1600 960 1950 778 2230 C600 1960 485 1600 492 1300 C505 1000 640 740 800 500 Z";
const VB = "9.6 19.6 1592.8 2601.8";

type Props = { lookRef: RefObject<HTMLElement | null>; className?: string };

export function HouseEye({ lookRef, className = "" }: Props) {
  const id = `he${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const wrap = useRef<HTMLSpanElement>(null);
  const ball = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const g = ball.current;
    if (!el || !g) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, sc = 1, raf = 0, visible = true, px = -1, py = -1, last = 0;
    let seen: HTMLElement | null = null;
    const MX = 170, MY = 210;
    const onMove = (e: PointerEvent) => { if (e.pointerType !== "touch") { px = e.clientX; py = e.clientY; last = performance.now(); } };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(tick); }, { rootMargin: "120px" });
    io.observe(el);
    const t0 = performance.now();
    const blink = () => { el.classList.remove(s.blink); void el.offsetWidth; el.classList.add(s.blink); };
    function tick(now: number) {
      raf = 0;
      if (!visible) return;
      const r = el!.getBoundingClientRect();
      const cx = r.left + r.width * 0.5, cy = r.top + r.height * 0.5;
      const target = lookRef.current;
      let tx: number, ty: number, ts = 1;
      if (target !== seen) { if (target) blink(); seen = target; }
      if (target) {
        const t = target.getBoundingClientRect();
        const dx = t.left + t.width / 2 - cx, dy = t.top + t.height / 2 - cy;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 260);
        tx = (dx / d) * MX * k; ty = (dy / d) * MY * k; ts = 1.18;
      } else if (px >= 0 && now - last < 2400) {
        const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 420);
        tx = (dx / d) * MX * k; ty = (dy / d) * MY * k;
      } else {
        const t = (now - t0) / 1000;
        tx = Math.sin(t * 0.8) * MX * 0.85 + Math.sin(t * 2.1) * 12;
        ty = Math.sin(t * 0.5 + 1) * MY * 0.4;
      }
      x += (tx - x) * 0.09; y += (ty - y) * 0.09; sc += (ts - sc) * 0.12;
      g!.setAttribute("transform", `translate(${(x + 990).toFixed(1)} ${(y + 1250).toFixed(1)}) scale(${sc.toFixed(3)}) translate(-990 -1250)`);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    let bt: ReturnType<typeof setTimeout>;
    const idle = () => { blink(); bt = setTimeout(idle, 3200 + ((performance.now() * 7) % 3600)); };
    bt = setTimeout(idle, 2200);
    return () => { cancelAnimationFrame(raf); io.disconnect(); clearTimeout(bt); window.removeEventListener("pointermove", onMove); };
  }, [lookRef]);

  return (
    <span ref={wrap} className={`${s.eye} ${className}`} aria-hidden>
      <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id={`${id}a`}><path d={ALMOND} /></clipPath>
          <mask id={`${id}l`} maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="2640">
            <image href={EYE} x="9.6" y="19.6" width="1592.8" height="2601.8" />
            <path d={ALMOND} fill="#000" />
          </mask>
          <mask id={`${id}b`} maskUnits="userSpaceOnUse" x="-400" y="-400" width="2400" height="3440">
            <image href={EYE} x="9.6" y="19.6" width="1592.8" height="2601.8" clipPath={`url(#${id}a)`} />
          </mask>
        </defs>
        <rect width="1610" height="2640" fill="currentColor" mask={`url(#${id}l)`} />
        <g clipPath={`url(#${id}a)`}>
          <g ref={ball}>
            <rect x="-400" y="-400" width="2400" height="3440" fill="currentColor" mask={`url(#${id}b)`} />
          </g>
        </g>
      </svg>
    </span>
  );
}
