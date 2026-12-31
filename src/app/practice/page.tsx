import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import { practiceAreas } from "@/lib/practice";
import type { Metadata } from "next";
import Link from "@/components/motion/TransitionLink";
import s from "@/components/refined/pages.module.css";
import { AwaraWordmark } from "@/components/refined/AwaraWordmark";
export const metadata: Metadata = pageMetadata(seoPages.practice);
export default function Practice() {
  return (
    <div className={s.page}>
      <PageSchema page={seoPages.practice} />
      <header className={s.heading}>
        <p className={s.eyebrow}>OUR PRACTICE</p>
        <h1 data-editorial-reveal="rise">
          THE
          <br />
          <em>PRACTICE.</em>
        </h1>
        <p>
          Labs. Originals. Gatherings. Awara.
          <br />
          The question determines the form.
        </p>
      </header>
      <section className={s.practiceList}>
        {practiceAreas.map((item, index) => (
          <article key={item.name}>
            <span className={s.listNumber}>0{index + 1}</span>
            <h2>{item.id === "collective" ? <AwaraWordmark compact /> : item.name}</h2>
            <div>
              <p>{item.description}</p>
              <Link href={item.href} className={s.textLink}>
                {item.link}
                <span>↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
