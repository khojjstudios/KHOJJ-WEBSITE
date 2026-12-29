import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { site } from "@/lib/content";
import s from "@/components/refined/pages.module.css";
import c from "./refined-contact.module.css";

export const metadata: Metadata = {
  title: "Get in touch",
  description:
    "Talk to Khojj about a project, collaboration, gathering, or press enquiry.",
};

export default function Contact() {
  const enquiriesReady = process.env.NODE_ENV === "development" ||
    Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
  return (
    <div className={s.page}>
      <header className={s.heading}>
        <p className={s.eyebrow}>GET IN TOUCH</p>
        <h1 data-editorial-reveal="rise">
          LET’S
          <br />
          <em>TALK.</em>
        </h1>
        <p>
          A project, a collaboration, or a question.
          <br />
          We’d like to hear what you’re thinking.
        </p>
      </header>
      <section className={c.layout} aria-label="Contact Khojj">
        <div className={c.details}>
          <p className={s.eyebrow}>KHOJJ / INDIA</p>
          <p>
            Independent cultural studio.
            <br />
            Working across mediums.
          </p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className={s.textLink}
          >
            Instagram <span>↗</span>
          </a>
        </div>
        {enquiriesReady ? <ContactForm /> : (
          <div className={c.details}>
            <p className={s.eyebrow}>PROJECTS & COLLABORATIONS</p>
            <p>Tell us what you have in mind.</p>
            <a href={site.instagram} target="_blank" rel="noreferrer" className={s.textLink}>
              Message Khojj <span>↗</span>
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
