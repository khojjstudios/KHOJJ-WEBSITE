"use client";

import { useSyncExternalStore } from "react";
export type MotionMode = "full" | "reduced";
const key = "khojj-motion";
const changed = "khojj-motion-change";

function snapshot(): MotionMode {
  try {
    const saved = localStorage.getItem(key);
    if (saved === "full" || saved === "reduced") return saved;
  } catch {}
  return matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "reduced"
    : "full";
}
function serverSnapshot(): MotionMode {
  return "full";
}
function subscribe(update: () => void) {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const storage = (event: StorageEvent) => {
    if (event.key === key) update();
  };
  media.addEventListener("change", update);
  window.addEventListener(changed, update);
  window.addEventListener("storage", storage);
  return () => {
    media.removeEventListener("change", update);
    window.removeEventListener(changed, update);
    window.removeEventListener("storage", storage);
  };
}
export function useMotionMode() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
export function setMotionMode(mode: MotionMode) {
  try {
    localStorage.setItem(key, mode);
  } catch {}
  window.dispatchEvent(new Event(changed));
}
