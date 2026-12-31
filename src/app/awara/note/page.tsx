import type { Metadata } from "next";
import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import { Postbox } from "@/components/refined/Postbox";
import { AwaraWordmark } from "@/components/refined/AwaraWordmark";
import { postboxSiteKey } from "@/lib/postbox-config";
import { site } from "@/lib/content";
import s from "../awara.module.css";

export const metadata: Metadata = pageMetadata(seoPages.awaraNote);

export default function AwaraNote() {
  return <div className={s.notePage}>
    <PageSchema page={seoPages.awaraNote} />
    <header className={s.noteHeading}>
      <span className={`${s.smallLabel} ${s.noteBrand}`}><AwaraWordmark compact className={s.noteWordmark} /> / THE POSTBOX</span>
      <h1>COME ON IN.</h1>
      <p>An idea. A collaboration. Or just a hello.<br />We’d like to hear what you’re thinking.</p>
    </header>
    <Postbox edition="awara" siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? postboxSiteKey} />
    <p className={s.directNote}>Awara is part of Khojj. Your note reaches our shared inbox.<br />You can also write to <a href={`mailto:${site.email}`}>{site.email} ↗</a></p>
  </div>;
}
