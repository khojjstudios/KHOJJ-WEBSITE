"use client";
import { useRef, useState, type PointerEvent } from "react";
import Link from "@/components/motion/TransitionLink";
import Image from "next/image";
import { projectPhotos, projectCovers, type ApprovedPhoto } from "@/lib/approved-media";
export type SelectionItem = {
  id: string; title: string; summary: string; category: string; href: string; status?: string; image?: ApprovedPhoto;
};
function IndexCard({ item, number }: { item: SelectionItem; number: number }) {
  const visual = useRef<HTMLDivElement>(null);
  const photo = item.image ?? projectCovers[item.id] ?? projectPhotos[item.id]?.[0];
  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (!visual.current || event.pointerType !== "mouse") return;
    const bounds = visual.current.getBoundingClientRect();
    visual.current.style.setProperty("--card-x", `${event.clientX - bounds.left}px`);
    visual.current.style.setProperty("--card-y", `${event.clientY - bounds.top}px`);
  };
  return (
    <Link href={item.href} className="ed-index-card" onPointerMove={move}>
      <div className="ed-index-visual" data-photographic={!!photo} ref={visual} aria-hidden="true">
        {photo && <picture>{photo.mobileSrc && <source media="(max-width: 700px)" srcSet={photo.mobileSrc} />}<Image src={photo.src} alt="" fill sizes="(max-width:700px) 90vw, 30vw" style={{objectFit:photo.fit??"cover",objectPosition:photo.position??"center",background:photo.fit==="contain"?"#080808":undefined}} /></picture>}
        <span className="ed-label">{String(number).padStart(3, "0")} / {item.category.toUpperCase()}</span>
        {!photo && <span className="ed-index-number">{String(number).padStart(2, "0")}</span>}
        <span className="ed-index-art"><i /><i /><i /><i /><i /></span>
        <span className="ed-index-eye" />
        <span className="ed-label ed-index-status">{item.status ?? "EXPLORE THE PROJECT"}</span>
      </div>
      <div className="ed-card-title"><h2>{item.title}</h2><span aria-hidden="true">↗</span></div>
      <p>{item.summary}</p>
      <span className="ed-card-open">OPEN {item.category.toUpperCase()} ↗</span>
    </Link>
  );
}
export function SelectionIndex({ items, label, searchable = true }: { items: SelectionItem[]; label: string; searchable?: boolean }) {
  const [query, setQuery] = useState("");
  const filtered = items.filter((item) => `${item.title} ${item.category} ${item.summary}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <section className="ed-selection" aria-label={label}>
      <div className="ed-selection-top"><span className="ed-label">{label.toUpperCase()} / {String(items.length).padStart(2, "0")}</span>{searchable && <label className="ed-index-search">Search the index<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="A subject, idea, or project" /></label>}</div>
      <div className="ed-selection-grid">{filtered.map((item) => <IndexCard key={item.id} item={item} number={items.findIndex((entry) => entry.id === item.id) + 1} />)}</div>
      {filtered.length === 0 && <div className="ed-index-empty" role="status"><span className="ed-small-eye" aria-hidden="true" /><p>No entries match that search.</p><button type="button" onClick={() => setQuery("")}>See the full index ↗</button></div>}
    </section>
  );
}
