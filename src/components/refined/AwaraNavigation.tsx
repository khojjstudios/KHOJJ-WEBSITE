"use client";

import Link from "@/components/motion/TransitionLink";
import { useAwaraGuest } from "./AwaraGuest";
import { AwaraWordmark } from "./AwaraWordmark";
import s from "@/app/awara/awara.module.css";

export function AwaraNavigation() {
  const { walkTo } = useAwaraGuest();
  return <header className={s.header}>
    <Link href="/awara/" className={s.identity} aria-label="Awara home" onClick={() => walkTo("welcome")}><span className={s.identitySymbol} aria-hidden="true">✳</span><AwaraWordmark compact /></Link>
    <nav aria-label="Awara navigation">
      <Link href="/awara/" onClick={() => walkTo("welcome")}>YOUR JOURNEY</Link>
      <Link href="/awara/apply/">BE AN AWARA ↗</Link>
      <Link href="/awara/note/">LEAVE A NOTE ↗</Link>
    </nav>
    <Link href="/" className={s.backToKhojj}>FROM KHOJJ ↗</Link>
  </header>;
}
