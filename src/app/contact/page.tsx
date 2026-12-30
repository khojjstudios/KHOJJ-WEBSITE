import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import type { Metadata } from "next";
import { site } from "@/lib/content";
import { postboxSiteKey } from "@/lib/postbox-config";
import { Postbox } from "@/components/refined/Postbox";
import s from "@/components/refined/pages.module.css";
import c from "./refined-contact.module.css";

export const metadata: Metadata = pageMetadata(seoPages.contact);

export default function Contact() {
  return (
    <div className={s.page}>
      <PageSchema page={seoPages.contact} />
      <header className={s.heading}>
        <p className={s.eyebrow}>KHOJJ / SAY HELLO</p>
        <h1 data-editorial-reveal="rise">COME SAY<br /><em>HELLO.</em></h1>
        <p>A project, a collaboration, or a question.<br />We’d love to hear what’s on your mind.</p>
      </header>
      <Postbox siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? postboxSiteKey} />
      <section className={c.layout} aria-label="Contact Khojj">
        <div className={c.details}>
          <p className={s.eyebrow}>KHOJJ / INDIA</p>
          <p>Independent cultural studio.<br />Working across mediums.</p>
        </div>
        <div className={c.channels}>
          <a href={`mailto:${site.email}`} className={c.channel}>
            <span className={s.eyebrow}>EMAIL</span>
            <span>{site.email}</span><span aria-hidden="true">↗</span>
          </a>
          <a href={site.instagram} target="_blank" rel="noreferrer" className={c.channel}>
            <span className={s.eyebrow}>INSTAGRAM</span>
            <span>@fromkhojj</span><span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}
