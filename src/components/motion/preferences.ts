"use client";

import { useSyncExternalStore } from "react";
export type MotionMode = "full" | "reduced";
const key = "khojj-motion";
const changed = "khojj-motion-change";
let sessionMode: MotionMode | null = null;

function snapshot(): MotionMode {
  if (sessionMode) return sessionMode;
  try {
    const saved = localStorage.getItem(key);
    if (saved === "full" || saved === "reduced") return saved;
  } catch {}
  return "full";
}
function serverSnapshot(): MotionMode {
  return "full";
}
function subscribe(update: () => void) {
  const storage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) {
      sessionMode = null;
      update();
    }
  };
  window.addEventListener(changed, update);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener(changed, update);
    window.removeEventListener("storage", storage);
  };
}
export function useMotionMode() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
export function setMotionMode(mode: MotionMode) {
  sessionMode = mode;
  try {
    localStorage.setItem(key, mode);
  } catch {}
  window.dispatchEvent(new Event(changed));
}
