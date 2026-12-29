"use client";
import { useState } from "react";
import { flushSync } from "react-dom";
import s from "./chapters.module.css";

// The street, two ways: walk past the signboards, or read the rate board.
// Uses the View Transitions API where the browser has it.
export function StreetViews({ street, board }: { street: React.ReactNode; board: React.ReactNode }) {
  const [view, setView] = useState<"street" | "board">("street");
  const go = (v: "street" | "board") => {
    if (v === view) return;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doc.startViewTransition(() => flushSync(() => setView(v)));
    } else setView(v);
  };
  return (
    <>
      <div className={s.views} role="group" aria-label="How to see the chapters">
        {([["street", "Signboards"], ["board", "Rate board"]] as const).map(([v, l]) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => go(v)}>{l}</button>
        ))}
      </div>
      <div className={s.viewBody}>{view === "street" ? street : board}</div>
    </>
  );
}
