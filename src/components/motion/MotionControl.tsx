"use client";
import { setMotionMode, useMotionMode } from "./preferences";
export function MotionControl({ className }: { className?: string }) {
  const mode = useMotionMode();
  return (
    <button
      type="button"
      className={className}
      onClick={() => setMotionMode(mode === "full" ? "reduced" : "full")}
      aria-label={mode === "full" ? "Turn motion off" : "Turn motion on"}
    >
      {mode === "full" ? "TURN MOTION OFF" : "TURN MOTION ON"}
      <span aria-hidden="true"> {mode === "full" ? "−" : "+"}</span>
    </button>
  );
}
