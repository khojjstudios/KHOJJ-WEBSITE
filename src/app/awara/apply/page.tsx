import type { Metadata } from "next";
import Link from "@/components/motion/TransitionLink";
import { PageSchema } from "@/components/Seo";
import { AwaraApplication } from "@/components/refined/AwaraApplication";
import { AwaraWordmark } from "@/components/refined/AwaraWordmark";
import { postboxSiteKey } from "@/lib/postbox-config";
import { pageMetadata, seoPages } from "@/lib/seo";
import s from "@/components/refined/awara-application.module.css";

export const metadata: Metadata = pageMetadata(seoPages.awaraApply);

export default function AwaraApply() {
  return <div className={s.page}>
    <PageSchema page={seoPages.awaraApply} />
    <Link className={s.back} href="/awara/">← BACK TO YOUR JOURNEY</Link>
    <header className={s.intro}>
      <div><span className={s.eyebrow}>AN INVITATION TO BUILD WITH US.</span><h1 data-awara-focus tabIndex={-1}>BE AN<br /><AwaraWordmark className={s.introWordmark} /></h1></div>
      <div className={s.introCopy}><p>We’re building a collective around the way we make, the care we bring, and what we could make possible together.</p><p>You don’t have to arrive established. Small beginnings, unfinished work, and a practice you’re still finding all belong in this conversation.</p><p>Four short answers. Use your own words and real examples. We’re interested in what you’ve tried, what you’ve learned, and what you’d bring.</p><p className={s.timing}>TAKE ABOUT 10 MINUTES. THIS GOES PRIVATELY TO KHOJJ.</p></div>
    </header>
    <AwaraApplication siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? postboxSiteKey} />
  </div>;
}
