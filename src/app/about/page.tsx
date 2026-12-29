import type { Metadata } from "next";
import Link from "@/components/motion/TransitionLink";
import s from "@/components/refined/pages.module.css";
import { studioIntroduction, studioPurpose } from "@/lib/studio";
export const metadata: Metadata = {
  title: "About Khojj",
  description:
    "Khojj is an independent cultural studio connecting research, original projects, gatherings, and an artist collective.",
};
export default function Studio() {
  return (
    <div className={s.page}>
      <header className={s.heading}>
        <p className={s.eyebrow}>KHOJJ / ABOUT US</p>
        <h1 data-editorial-reveal="rise">
          WHAT IS
          <br />
          <em>KHOJJ?</em>
        </h1>
        <p>
          Independent. Nomadic. Born in India.
          <br />
          No fixed medium.
        </p>
      </header>
      <section className={s.studioOverview}>
        <p className={s.eyebrow}>IN SEARCH OF</p>
        <div>
          <h2 data-editorial-reveal="rise">
            Led by
            <br />
            <em>curiosity.</em>
          </h2>
          <p>{studioIntroduction}</p>
          <p>
            We look at India through its food, histories, communities, landscapes,
            and everyday practices, while questioning the ideas and conventions
            that shape the way we live.
          </p>
          <p>
            Culture is as much experienced as understood. Working with food, art,
            space, and storytelling, we develop independent and collaborative
            formats. The form is never fixed; it evolves with what we seek to explore.
          </p>
          <p>
            We build independent projects and work with brands and partners on
            cultural experiences, including brand dinners. Research, curation,
            creative direction, and production connect the idea to its audience.
          </p>
          <Link href="/practice" className={s.textLink}>
            Explore the practice<span>↗</span>
          </Link>
          <Link href="/artists" className={s.textLink}>
            Meet the collective<span>↗</span>
          </Link>
          <Link href="/gatherings" className={s.textLink}>
            Gather with Khojj<span>↗</span>
          </Link>
        </div>
      </section>
      <section className={s.studioPosition}>
        <span className={s.eyebrow}>RESEARCH. MAKE. GATHER.</span>
        <p>{studioPurpose}</p>
      </section>
    </div>
  );
}
