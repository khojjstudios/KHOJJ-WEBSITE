"use client";
import { useState } from "react";
import { flushSync } from "react-dom";

// One archive, two ways to look at it: [ POSTERS ] [ LIST ].
// Uses the View Transitions API where the browser has it.
export function ArchiveViews({ posters, list }: { posters: React.ReactNode; list: React.ReactNode }) {
  const [view, setView] = useState<"posters" | "list">("posters");
  const go = (v: "posters" | "list") => {
    if (v === view) return;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doc.startViewTransition(() => flushSync(() => setView(v)));
    } else setView(v);
  };
  return (
    <div>
      <div className="views label" role="group" aria-label="Archive view">
        {(["posters", "list"] as const).map((v) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => go(v)}>[ {v} ]</button>
        ))}
      </div>
      <div className="view-body">{view === "posters" ? posters : list}</div>
    </div>
  );
}
