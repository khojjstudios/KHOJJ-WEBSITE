import type { ReactNode } from "react";
import localFont from "next/font/local";
import Link from "@/components/motion/TransitionLink";
import { MotionControl } from "@/components/motion/MotionControl";
import { site } from "@/lib/content";
import { AwaraGuest } from "@/components/refined/AwaraGuest";
import s from "./awara.module.css";

const display = localFont({ src: "../fonts/Anton-Regular.ttf", weight: "400", display: "swap", variable: "--font-awara-display" });

export default function AwaraLayout({ children }: { children: ReactNode }) {
  return (
    <AwaraGuest><div className={`${s.world} ${display.variable}`} data-awara-world>
      <header className={s.header}>
        <Link href="/awara/" className={s.identity} aria-label="Awara home">
          <span aria-hidden="true">✳</span> AWARA
        </Link>
        <nav aria-label="Awara navigation">
          <Link href="/awara/#welcome">THE STORY</Link>
          <Link href="/awara/note/">LEAVE A NOTE ↗</Link>
        </nav>
        <Link href="/" className={s.backToKhojj}>FROM KHOJJ ↗</Link>
      </header>
      {children}
      <footer className={s.footer}>
        <Link href="/awara/" className={s.footerName}>AWARA<span>NO FIXED ROUTE.</span></Link>
        <nav aria-label="Awara footer navigation">
          <Link href="/">Back to Khojj ↗</Link>
          <a href={site.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
          <Link href="/awara/note/">Say hello ↗</Link>
        </nav>
        <MotionControl className={s.motion} />
      </footer>
    </div></AwaraGuest>
  );
}
