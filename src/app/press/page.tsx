import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "@/components/motion/TransitionLink";
import { press } from "@/lib/content";
import s from "@/components/refined/pages.module.css";
export const metadata: Metadata = pageMetadata(seoPages.press);
export default function Press() {
  return (
    <div className={s.page}>
      <PageSchema page={seoPages.press} />
      <header className={s.heading}>
        <p className={s.eyebrow}>PRESS & CONVERSATIONS</p>
        <h1 data-editorial-reveal="rise">
          IN THE
          <br />
          <em>PRESS.</em>
        </h1>
        <p>
          Selected coverage of Khojj, the work,
          <br />
          and the ideas behind it.
        </p>
      </header>
      <section className={s.pressList} aria-label="Press coverage">
        {press.map((entry, index) => (
          <a
            href={entry.href}
            key={entry.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className={s.listNumber}>0{index + 1}</span>
            <span className={s.pressOutlet}>
              {entry.outlet}
              <small>{entry.date}</small>
            </span>
            <h2>{entry.title}</h2>
            <span className={s.rowArrow}>↗</span>
          </a>
        ))}
      </section>
      <div className={s.simpleCallout}>
        <span>For press enquiries and conversations.</span>
        <Link href="/contact" className={s.textLink}>
          Get in touch <span>↗</span>
        </Link>
      </div>
    </div>
  );
}
