import type { Metadata } from "next";
import Link from "@/components/motion/TransitionLink";
import { HangingArtists } from "@/components/refined/HangingArtists";
import s from "@/components/refined/pages.module.css";
import c from "./collective.module.css";
export const metadata: Metadata = {
  title: "Collective",
  description:
    "Meet the artists in the Khojj collective and discover their work, practices, and collaborations.",
};
export default function Collective() {
  return (
    <div className={`${s.page} ${c.collective}`}>
      <header className={`${s.heading} ${c.heading}`}>
        <p className={s.eyebrow}>04 / THE COLLECTIVE</p>
        <h1 data-editorial-reveal="rise">
          THE <em>COLLECTIVE.</em>
        </h1>
        <p>
          Artists, ideas, and work across mediums.
          <br />
          Choose a card to meet the person behind the practice.
        </p>
      </header>
      <HangingArtists />
      <div className={s.pageCallout}>
        <h2>
          Bring a new
          <br />
          <em>perspective.</em>
        </h2>
        <div>
          <p>
            We’re interested in artists, makers, and curious people working
            across disciplines.
          </p>
          <Link href="/contact" className={s.textLink}>
            Join the conversation <span>↗</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
