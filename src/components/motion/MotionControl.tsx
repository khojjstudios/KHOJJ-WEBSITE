"use client";
import { setMotionMode, useMotionMode } from "./preferences";
export function MotionControl({ className }: { className?: string }) {
  const mode = useMotionMode();
  return (
    <button
      type="button"
      className={className}
      onClick={() => setMotionMode(mode === "full" ? "reduced" : "full")}
      aria-label={mode === "full" ? "Reduce motion" : "Enable full motion"}
    >
      {mode === "full" ? "REDUCE MOTION" : "ENABLE FULL MOTION"}
      <span aria-hidden="true"> {mode === "full" ? "−" : "+"}</span>
    </button>
  );
}
