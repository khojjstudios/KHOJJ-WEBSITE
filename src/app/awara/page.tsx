import type { Metadata } from "next";
import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import { artists } from "@/lib/content";
import Link from "@/components/motion/TransitionLink";
import { BrokeMealsRoom } from "@/components/refined/BrokeMealsRoom";
import { HangingArtists } from "@/components/refined/HangingArtists";
import s from "./awara.module.css";

export const metadata: Metadata = pageMetadata(seoPages.awara);

export default function Awara() {
  return (
    <>
      <PageSchema page={seoPages.awara} items={artists.map(artist => ({ path: `/awara/people/${artist.handle}/`, title: artist.name }))} />
      <BrokeMealsRoom people={artists.map(({ name, handle, role, bio }) => ({ name, handle, role, bio }))} />
      <section id="people" className={s.people} aria-labelledby="people-title">
        <div className={s.sectionLine}><span>01 / THE PEOPLE</span><span>FOLLOW A PRACTICE. FIND A PERSON.</span></div>
        <div className={s.peopleHeading}>
          <h2 id="people-title">WHO’S<br /><span>AROUND.</span></h2>
          <p>Meet the artists, explore their practices, and follow the things they make.</p>
        </div>
        <HangingArtists club />
      </section>
      <section className={s.invitation} aria-labelledby="invitation-title">
        <span className={s.smallLabel}>THERE’S ROOM FOR ANOTHER POINT OF VIEW.</span>
        <div>
          <h2 id="invitation-title">GOT AN IDEA?<br />COME THROUGH.</h2>
          <Link href="/awara/note/" className={s.inviteArrow} aria-label="Leave Khojj a note about Awara">↗</Link>
        </div>
        <p>A project, an unfinished thought, or a practice you’d like us to see. Leave us a note.</p>
      </section>
    </>
  );
}
