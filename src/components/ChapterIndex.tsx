"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type IndexRow = {
  slug: string; href: string; number: string; name: string; city: string; kind: string; when: string;
  skin: string; skinInk: string; accent: string; image?: string; art?: React.ReactNode;
};

// The archive as huge rows. Hovering a row floods it with the chapter's colour
// and a little poster of the chapter follows the cursor.
export function ChapterIndex({ rows }: { rows: IndexRow[] }) {
  const card = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = card.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); };
    const loop = () => {
      x += (tx - x) * 0.16; y += (ty - y) * 0.16;
      el.style.transform = `translate3d(${x + 28}px, ${y - 160}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  const a = active !== null ? rows[active] : null;
  return (
    <div className="cindex" onPointerLeave={() => setActive(null)}>
      {rows.map((r, i) => (
        <Link
          key={r.slug}
          href={r.href}
          className="crow"
          data-cursor="open"
          data-reveal=""
          style={{ "--skin": r.skin, "--skin-ink": r.skinInk, "--d": `${i * 0.05}s` } as React.CSSProperties}
          onPointerEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onBlur={() => setActive(null)}
        >
          <span className="label"><span className="dot" />{r.number}</span>
          <span className="cname">{r.name}<em>{r.city}</em></span>
          <span className="cmeta label-s">{r.kind} · {r.when} <span aria-hidden>→</span></span>
        </Link>
      ))}
      <div
        ref={card}
        className={`cfollow${a ? " on" : ""}`}
        style={a ? ({ "--skin": a.skin, "--skin-ink": a.skinInk, color: a.accent } as React.CSSProperties) : undefined}
        aria-hidden
      >
        {a?.image ? <img src={a.image} alt="" /> : a?.art ?? <span className="fallback">{a?.name}</span>}
      </div>
    </div>
  );
}
