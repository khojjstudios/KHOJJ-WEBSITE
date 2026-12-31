import type { ReactNode } from "react";
import localFont from "next/font/local";
import Link from "@/components/motion/TransitionLink";
import { MotionControl } from "@/components/motion/MotionControl";
import { site } from "@/lib/content";
import { AwaraGuest } from "@/components/refined/AwaraGuest";
import { AwaraDoorway } from "@/components/refined/AwaraDoorway";
import { AwaraNavigation } from "@/components/refined/AwaraNavigation";
import { AwaraWordmark } from "@/components/refined/AwaraWordmark";
import s from "./awara.module.css";

const display = localFont({ src: "../fonts/Anton-Regular.ttf", weight: "400", display: "swap", variable: "--font-awara-display" });

export default function AwaraLayout({ children }: { children: ReactNode }) {
  return (
    <AwaraGuest><div className={`${s.world} ${display.variable}`} data-awara-world>
      <AwaraDoorway><AwaraNavigation />
      {children}
      <footer className={s.footer}>
        <Link href="/awara/" className={s.footerName} aria-label="Awara home"><AwaraWordmark compact /><span className={s.footerTagline}>NO FIXED ROUTE.</span></Link>
        <nav aria-label="Awara footer navigation">
          <Link href="/">Back to Khojj ↗</Link>
          <a href={site.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
          <Link href="/awara/note/">Say hello ↗</Link>
        </nav>
        <MotionControl className={s.motion} />
      </footer>
      </AwaraDoorway>
    </div></AwaraGuest>
  );
}
