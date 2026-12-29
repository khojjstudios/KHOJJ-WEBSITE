"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export type Entry = { title: string; kind: string; href: string; text: string; colour: string };

// Khoj = search, so search is the toy. A giant input over the whole archive:
// chapters, courses, artists, press, beliefs. Mono chips for quick looks, and
// "I'm feeling hungry" opens something at random.
export function KhojSearch({ entries, chips, question, hungry, children }: { entries: Entry[]; chips: string[]; question: string; hungry: string; children?: React.ReactNode }) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const words = t.split(/\s+/);
    return entries
      .map((e) => {
        const hay = `${e.title} ${e.kind} ${e.text}`.toLowerCase();
        const score = words.reduce((s, w) => s + (hay.includes(w) ? (e.title.toLowerCase().includes(w) ? 3 : 1) : -10), 0);
        return { e, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((r) => r.e);
  }, [q, entries]);

  const feelingHungry = () => {
    const pool = entries.filter((e) => e.href.startsWith("/"));
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) router.push(pick.href);
  };

  return (
    <div className="khoj">
      <form role="search" className="khoj-form" onSubmit={(e) => { e.preventDefault(); if (results[0]) { if (results[0].href.startsWith("/")) router.push(results[0].href); else window.open(results[0].href, "_blank", "noopener"); } }}>
        <label htmlFor="khoj-q" className="label">khoj · search the archive</label>
        <div className="khoj-row">
          {children}
          <input id="khoj-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={question} autoComplete="off" spellCheck={false} />
        </div>
      </form>
      <div className="khoj-chips">
        {chips.map((c) => (
          <button key={c} type="button" className="tag" aria-pressed={q === c} onClick={() => setQ(q === c ? "" : c)}>{c}</button>
        ))}
        <button type="button" className="btn hot" onClick={feelingHungry} data-magnetic>{hungry} <span className="arr">↯</span></button>
      </div>
      <div className="khoj-results" aria-live="polite">
        {q.trim() && !results.length && <p className="label khoj-none">nothing yet. try “rice”, “terrace” or “kochi”.</p>}
        {results.map((r) => {
          const inner = (
            <>
              <span className="label-s">{r.kind}</span>
              <span className="khoj-title">{r.title}</span>
              <span className="khoj-text">{r.text.length > 120 ? r.text.slice(0, 118) + "…" : r.text}</span>
              <span aria-hidden className="khoj-arr">{r.href.startsWith("/") ? "→" : "↗"}</span>
            </>
          );
          return r.href.startsWith("/") ? (
            <Link key={r.kind + r.title} href={r.href} className="khoj-hit" style={{ "--hc": r.colour } as React.CSSProperties}>{inner}</Link>
          ) : (
            <a key={r.kind + r.title} href={r.href} target="_blank" rel="noreferrer" className="khoj-hit" style={{ "--hc": r.colour } as React.CSSProperties}>{inner}</a>
          );
        })}
      </div>
    </div>
  );
}
