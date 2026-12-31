"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Awara has its own entrance and navigation; studio pages retain their shell. */
export function StudioChrome({ children }: { children: ReactNode }) {
  const path = usePathname();
  const awara = path === "/awara" || path.startsWith("/awara/") || path === "/artists" || path.startsWith("/artists/");
  return awara ? null : children;
}
