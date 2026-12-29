"use client";
import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { palettes, type PaletteId } from "@/lib/palettes";
import s from "./palette-preview.module.css";
const eventName = "khojj-palette-preview";
function getSnapshot() {
  return document.documentElement.dataset.palette ?? "";
}
function getServerSnapshot() {
  return "";
}
function subscribe(update: () => void) {
  window.addEventListener(eventName, update);
  return () => window.removeEventListener(eventName, update);
}
function choose(id: PaletteId | null) {
  if (id) document.documentElement.dataset.palette = id;
  else delete document.documentElement.dataset.palette;
  try {
    if (id) sessionStorage.setItem("khojj-palette-preview", id);
    else sessionStorage.removeItem("khojj-palette-preview");
  } catch {}
  const url = new URL(location.href);
  if (id) url.searchParams.set("palette", id);
  else url.searchParams.delete("palette");
  history.replaceState(null, "", url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(eventName));
}
export function PalettePreview() {
  const path = usePathname();
  const active = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  useEffect(() => {
    const requested = new URLSearchParams(location.search).get("palette");
    if (
      palettes.some((palette) => palette.id === requested) &&
      requested !== document.documentElement.dataset.palette
    )
      choose(requested as PaletteId);
  }, [path]);
  if (!active || path === "/colour-study") return null;
  return (
    <aside className={s.bar} aria-label="Preview Khojj colour directions">
      <span>COLOUR PREVIEW</span>
      <div>
        {palettes.map((palette) => (
          <button
            type="button"
            key={palette.id}
            aria-pressed={active === palette.id}
            onClick={() => choose(palette.id)}
          >
            <i style={{ background: palette.primary }} aria-hidden="true" />
            {palette.name}
          </button>
        ))}
      </div>
      <a href="/colour-study">Compare ↗</a>
      <button
        type="button"
        className={s.close}
        onClick={() => choose(null)}
        aria-label="Exit colour preview"
      >
        ×
      </button>
    </aside>
  );
}
