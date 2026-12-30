import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "@/components/motion/TransitionLink";
import s from "@/components/refined/pages.module.css";
export const metadata: Metadata = pageMetadata(seoPages.collaborate);
export default function Collaborate() {
  return (
    <div className={s.page}>
      <PageSchema page={seoPages.collaborate} />
      <header className={s.heading}>
        <p className={s.eyebrow}>COLLABORATE</p>
        <h1 data-editorial-reveal="rise">
          WORK
          <br />
          <em>WITH US.</em>
        </h1>
        <p>
          For artists, collaborators, cultural partners,
          <br />
          and people with a question worth exploring.
        </p>
      </header>
      <div className={s.collaboration}>
        <p>
          Whether you’re developing a cultural project, looking to collaborate
          across mediums, or imagining a gathering, we’d like to hear from you.
        </p>
        <Link href="/contact" className={s.largeLink}>
          Get in touch <span>↗</span>
        </Link>
        <Link href="/chapters" className={s.textLink}>
          Explore the work<span>↗</span>
        </Link>
      </div>
    </div>
  );
}
