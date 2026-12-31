"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Guest = { name: string | null; introduce: (name: string) => void; startAgain: () => void };
const Context = createContext<Guest | null>(null);

/** Visit-only memory. Names never enter storage, URLs, analytics, or an API. */
export function AwaraGuest({ children }: { children: ReactNode }) {
  const [name, setName] = useState<string | null>(null);
  return <Context.Provider value={{ name, introduce: value => setName(Array.from(value.trim().replace(/\s+/g, " ")).slice(0, 40).join("")), startAgain: () => setName(null) }}>{children}</Context.Provider>;
}

export function useAwaraGuest() {
  const guest = useContext(Context);
  if (!guest) throw new Error("Awara guest context is missing");
  return guest;
}
