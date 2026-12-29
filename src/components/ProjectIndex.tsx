"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export type IndexItem = { slug: string; name: string; href: string; num: string };

// Chapter panels scroll on the left; a sticky index on the right keeps
// track of where you are (active name in ink, the rest in grey).
export function ProjectIndex({ items, children }: { items: IndexItem[]; children: React.ReactNode }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.slug);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.panel);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    el.querySelectorAll("[data-panel]").forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);
  return (
    <div className="proj" ref={host}>
      <div className="proj-panels">{children}</div>
      <ol className="proj-index" aria-label="Chapters">
        {items.map((it) => (
          <li key={it.slug} className={active === it.slug ? "on" : undefined}>
            <Link href={it.href}><span className="num">{it.num}</span><span>{it.name}</span></Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
