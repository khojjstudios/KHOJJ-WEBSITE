import type { Metadata } from "next";
import { site } from "@/lib/content";
import s from "@/components/refined/pages.module.css";
import c from "./refined-contact.module.css";

export const metadata: Metadata = {
  title: "Talk to us",
  description: "Talk to Khojj about a project, collaboration, gathering, or a question. Email fromkhojj@gmail.com or find us on Instagram.",
};

export default function Contact() {
  return (
    <div className={s.page}>
      <header className={s.heading}>
        <p className={s.eyebrow}>KHOJJ / TALK TO US</p>
        <h1 data-editorial-reveal="rise">LET’S<br /><em>TALK.</em></h1>
        <p>A project, a collaboration, or a question.<br />We’d like to hear what you’re thinking.</p>
      </header>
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
