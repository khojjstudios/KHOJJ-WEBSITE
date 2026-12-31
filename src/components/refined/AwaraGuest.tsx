"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type AwaraScene = "welcome" | "what" | "why" | "join" | "people";
type Guest = { name: string | null; scene: AwaraScene; walkTo: (scene: AwaraScene) => void; introduce: (name: string) => void; startAgain: () => void };
const Context = createContext<Guest | null>(null);

/** Visit-only welcome memory. Only explicit note/application submissions send form data. */
export function AwaraGuest({ children }: { children: ReactNode }) {
  const [name, setName] = useState<string | null>(null);
  const [scene, walkTo] = useState<AwaraScene>("welcome");
  const introduce = (value: string) => {
    const clean = Array.from(value.trim().replace(/\s+/g, " ")).slice(0, 40).join("");
    if (!clean) return;
    walkTo("welcome");
    setName(clean);
  };
  return <Context.Provider value={{ name, scene, walkTo, introduce, startAgain: () => { setName(null); walkTo("welcome"); } }}>{children}</Context.Provider>;
}

export function useAwaraGuest() {
  const guest = useContext(Context);
  if (!guest) throw new Error("Awara guest context is missing");
  return guest;
}
