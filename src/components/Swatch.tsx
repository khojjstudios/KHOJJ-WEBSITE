"use client";
import { useState } from "react";

export function Swatch({ name, hex, note }: { name: string; hex: string; note?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="swatch"
      onClick={() => {
        navigator.clipboard?.writeText(hex);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
      aria-label={`Copy ${name} ${hex}`}
    >
      <span className="chip" style={{ background: hex }} />
      <span className="meta">
        <span>
          <span className="label" style={{ display: "block" }}>{name}</span>
          {note && <span className="label-s muted">{note}</span>}
        </span>
        <span className="label-s">{copied ? "COPIED" : hex.toUpperCase()}</span>
      </span>
    </button>
  );
}
