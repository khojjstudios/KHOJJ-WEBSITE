"use client";
import { useEffect, useRef } from "react";

// "The eye opens": once per session, ≤1.4s, skippable, never blocks the page.
// The hero is already server-rendered underneath; this is only an overlay.
// The head script adds html.seen on repeat visits, which hides it in CSS.
export function Loader({ total }: { total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || document.documentElement.classList.contains("seen")) return;
    let n = 0;
    const t = setInterval(() => {
      n = Math.min(total, n + 1);
      if (count.current) count.current.textContent = String(n).padStart(3, "0");
      if (n >= total) clearInterval(t);
    }, 220);
    const done = setTimeout(() => el.classList.add("gone"), 2600);
    return () => { clearInterval(t); clearTimeout(done); };
  }, [total]);
  return (
    <div ref={ref} className="loader" role="presentation">
      <div className="loader-top label">
        <span>KHOJJ · khoj = search</span>
        <button type="button" className="label" onClick={() => ref.current?.classList.add("gone")}>[ skip ]</button>
      </div>
      <span className="eye-mask" aria-hidden />
      <div className="lt label" aria-hidden>
        <span>searching… <span ref={count}>000</span> / {String(total).padStart(3, "0")}</span>
        <span>a nomadic food &amp; culture studio</span>
      </div>
    </div>
  );
}
