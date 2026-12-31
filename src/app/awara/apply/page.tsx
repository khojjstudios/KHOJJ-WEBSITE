import type { Metadata } from "next";
import Link from "@/components/motion/TransitionLink";
import { PageSchema } from "@/components/Seo";
import { AwaraApplication } from "@/components/refined/AwaraApplication";
import { AwaraWordmark } from "@/components/refined/AwaraWordmark";
import { postboxSiteKey } from "@/lib/postbox-config";
import { awaraOpenCall, isAwaraCallOpen } from "@/lib/awara-application.mjs";
import { pageMetadata, seoPages } from "@/lib/seo";
import s from "@/components/refined/awara-application.module.css";

export const metadata: Metadata = pageMetadata(seoPages.awaraApply);

export default function AwaraApply() {
  const call = awaraOpenCall;
  const open = isAwaraCallOpen(call);
  return <div className={s.page}>
    <PageSchema page={seoPages.awaraApply} />
    <Link className={s.back} href="/awara/">← BACK TO YOUR JOURNEY</Link>
    <header className={s.intro}>
      <div><span className={s.eyebrow}>AN INVITATION TO BUILD WITH US.</span><h1 data-awara-focus tabIndex={-1}>BE AN<br /><AwaraWordmark className={s.introWordmark} /></h1></div>
      <div className={s.introCopy}><p>Awara comes together around things we want to make possible.</p><p>We open applications when a project or gathering needs people. Each call shares the brief, the roles, the time involved, and the arrangements for payment or expenses.</p><p>{open ? "For this call, tell us what you’ve tried, what you’ve learned, and what you’d bring. Small beginnings and unfinished work count." : "There isn’t an open call right now. When the next one is ready, you’ll find the details and application here."}</p><p className={s.timing}>{open ? "FOUR SHORT ANSWERS. PRIVATELY TO KHOJJ." : "OPEN CALLS FOLLOW THE WORK."}</p></div>
    </header>
    {open && call ? <>
      <section className={s.callBrief} aria-labelledby="awara-current-call"><span className={s.eyebrow}>THE CURRENT OPEN CALL</span><h2 id="awara-current-call">{call.title}</h2><p>{call.summary}</p><dl><div><dt>WHO WE’RE LOOKING FOR</dt><dd>{call.roles.join(" · ")}</dd></div><div><dt>WHEN / COMMITMENT</dt><dd>{call.when}</dd></div><div><dt>WHERE</dt><dd>{call.where}</dd></div><div><dt>PAYMENT / EXPENSES</dt><dd>{call.support}</dd></div><div><dt>APPLICATIONS CLOSE</dt><dd><time dateTime={call.closesAt}>{new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(call.closesAt))} IST</time></dd></div></dl><p className={s.callNote}>Applying is an expression of interest in this call. It doesn’t guarantee a place on the project or paid work.</p></section>
      <AwaraApplication call={call} siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? postboxSiteKey} />
    </> : <section className={s.closed} aria-labelledby="awara-calls-closed"><span className={s.eyebrow}>BETWEEN OPEN CALLS.</span><h2 id="awara-calls-closed">THE NEXT CALL<br />WILL LIVE HERE.</h2><p>We’re keeping the group close to the work. Applications will open for a specific project, with a clear place for people to contribute.</p><Link href="/awara/">BACK TO AWARA <span aria-hidden="true">↗</span></Link></section>}
  </div>;
}
