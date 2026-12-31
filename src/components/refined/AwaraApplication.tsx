"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "@/components/motion/TransitionLink";
import { awaraAvailability, awaraQuestions, awaraOpenCall, isAwaraCallOpen } from "@/lib/awara-application.mjs";
import { useAwaraGuest } from "./AwaraGuest";
import { ApplicationSecurity } from "./ApplicationSecurity";
import s from "./awara-application.module.css";

export function AwaraApplication({ siteKey, call }: { siteKey: string; call: NonNullable<typeof awaraOpenCall> }) {
  const { name, walkTo } = useAwaraGuest();
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [state, setState] = useState<"writing" | "sending" | "sent" | "error">("writing");
  const [status, setStatus] = useState("");
  const [securityStatus, setSecurityStatus] = useState("");
  const [closed, setClosed] = useState(false);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const posting = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const receipt = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (state === "sent") receipt.current?.focus(); }, [state]);
  useEffect(() => {
    const check = () => setClosed(!isAwaraCallOpen(call));
    check();
    const timer = setInterval(check, 15_000);
    return () => clearInterval(timer);
  }, [call]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (posting.current) return;
    if (!isAwaraCallOpen(call)) { setClosed(true); return; }
    if (!token) { setStatus("Please let the security check finish, then send your application."); return; }
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(["name", "email", "practice", "workLink", "availability", "website", ...awaraQuestions.map(question => question.id)].map(id => [id, data.get(id)]));
    posting.current = true;
    setState("sending"); setStatus("");
    try {
      const result = await fetch("/api/awara-apply", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, callId: call.id, consent: data.get("consent") === "on", token }),
        signal: AbortSignal.timeout(20_000),
      });
      const received = await result.json().catch(() => null) as { ok?: boolean; message?: string } | null;
      if (!result.ok || received?.ok !== true) throw new Error(received?.message || "We couldn’t confirm your application was sent. Your answers are still here; please try again.");
      form.current?.reset(); setCounts({}); setState("sent");
      setStatus(received.message || "Your application is on its way to Khojj for review.");
    } catch (error) {
      setState("error");
      setStatus(error instanceof Error && !["TimeoutError", "TypeError"].includes(error.name) ? error.message : "We couldn’t confirm your application was sent. Your answers are still here; please try again or email us.");
    } finally {
      posting.current = false;
      setToken(""); setResetKey(key => key + 1);
    }
  }

  if (state === "sent") return <section className={s.receipt} aria-labelledby="application-receipt">
    <span className={s.eyebrow}>A BEGINNING, PERHAPS.</span>
    <h2 id="application-receipt" ref={receipt} tabIndex={-1}>THANK YOU FOR<br />LETTING US IN.</h2>
    <p>{status}</p><p>We’ll review it for {call.title} and write to the email you shared if we’d like to continue the conversation. Applying doesn’t guarantee a place on the project or paid work.</p>
    <Link href="/awara/" onClick={() => walkTo("people")}>COME MEET THE PEOPLE <span aria-hidden="true">↗</span></Link>
  </section>;

  return <form ref={form} className={s.form} action="/api/awara-apply" method="post" onSubmit={submit} aria-label="Apply to Awara" aria-busy={state === "sending"}>
    <fieldset disabled={state === "sending"}>
      <legend className={s.sectionLabel}>01 / A LITTLE ABOUT YOU</legend>
      <div className={s.twoColumns}>
        <label htmlFor="awara-apply-name">What should we call you?<input id="awara-apply-name" name="name" defaultValue={name ?? ""} required maxLength={100} autoComplete="name" /></label>
        <label htmlFor="awara-apply-email">Where can we write back?<input id="awara-apply-email" name="email" type="email" required maxLength={254} autoComplete="email" aria-describedby="awara-email-hint" /><small id="awara-email-hint">Your email stays private.</small></label>
      </div>
      <label htmlFor="awara-apply-practice">What do you make, or want to spend more time making?<input id="awara-apply-practice" name="practice" required minLength={2} maxLength={160} aria-describedby="awara-practice-hint" /><small id="awara-practice-hint">A few words are enough. You don’t need a job title.</small></label>
      <label htmlFor="awara-apply-availability">What can you realistically make room for right now?<select id="awara-apply-availability" name="availability" required defaultValue=""><option value="" disabled>Choose what feels honest</option>{awaraAvailability.map(option => <option key={option}>{option}</option>)}</select><small>This helps us understand your pace. It isn’t a commitment to unpaid work.</small></label>
    </fieldset>
    <fieldset disabled={state === "sending"}>
      <legend className={s.sectionLabel}>02 / THE WAY YOU MAKE</legend>
      {awaraQuestions.slice(0, 2).map(question => <label key={question.id} htmlFor={`awara-apply-${question.id}`} className={s.question}>
        <span className={s.questionNumber}>QUESTION {question.number}</span>{question.title}
        <small id={`awara-${question.id}-hint`}>{question.hint}</small>
        <textarea id={`awara-apply-${question.id}`} name={question.id} data-lenis-prevent required minLength={question.minLength} maxLength={question.maxLength} rows={5} aria-describedby={`awara-${question.id}-hint awara-${question.id}-count`} onChange={event => setCounts(current => ({ ...current, [question.id]: event.target.value.length }))} />
        <small id={`awara-${question.id}-count`} className={s.count}>{counts[question.id] ?? 0} / {question.maxLength} characters · a few honest sentences</small>
      </label>)}
      <label htmlFor="awara-apply-work">One link to something you’ve made <span className={s.optional}>optional</span><input id="awara-apply-work" name="workLink" type="url" maxLength={500} placeholder="https://" aria-describedby="awara-work-hint" /><small id="awara-work-hint">A post, rough draft, film, or shared folder is welcome. No polished portfolio needed. Make sure we can view it.</small></label>
    </fieldset>
    <fieldset disabled={state === "sending"}>
      <legend className={s.sectionLabel}>03 / WHAT WE COULD MAKE TOGETHER</legend>
      {awaraQuestions.slice(2).map(question => <label key={question.id} htmlFor={`awara-apply-${question.id}`} className={s.question}>
        <span className={s.questionNumber}>QUESTION {question.number}</span>{question.title}
        <small id={`awara-${question.id}-hint`}>{question.hint}</small>
        <textarea id={`awara-apply-${question.id}`} name={question.id} data-lenis-prevent required minLength={question.minLength} maxLength={question.maxLength} rows={5} aria-describedby={`awara-${question.id}-hint awara-${question.id}-count`} onChange={event => setCounts(current => ({ ...current, [question.id]: event.target.value.length }))} />
        <small id={`awara-${question.id}-count`} className={s.count}>{counts[question.id] ?? 0} / {question.maxLength} characters · a few honest sentences</small>
      </label>)}
    </fieldset>
    <div className={s.privacy} id="awara-application-privacy"><span className={s.sectionLabel}>THIS STAYS BETWEEN US.</span><p>Your application goes to <a href="mailto:fromkhojj@gmail.com">fromkhojj@gmail.com</a> through Cloudflare for private review. Your answers stay in our inbox; they aren’t published on the website or used to create an artist profile. We’ll use your email to respond about Awara. To ask us to delete your application, write to the same address.</p></div>
    <label className={s.consent}><input type="checkbox" name="consent" required disabled={state === "sending"} aria-describedby="awara-application-privacy" /><span>I’m happy for Khojj to read this application and contact me about Awara. I understand this won’t be published as my artist profile.</span></label>
    <div className={s.honeypot} aria-hidden="true"><label>Leave this field blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <ApplicationSecurity siteKey={siteKey} resetKey={resetKey} onToken={setToken} onStatus={setSecurityStatus} />
    <div className={s.sendRow}><p>Reviewed for this project.<br />We’ll write if there’s a fit.</p><button type="submit" disabled={closed || state === "sending" || !token || !siteKey}>{closed ? "THIS CALL HAS CLOSED" : state === "sending" ? "SENDING…" : "SEND MY APPLICATION"}<span aria-hidden="true">↗</span></button></div>
    <p className={s.status} role="status" aria-live="polite">{closed ? "This call has closed. Your answers haven’t been sent; you can still copy them from the form." : status || securityStatus || (!siteKey ? "Applications are temporarily resting. Please email us instead." : "")}</p>
    <noscript><p className={s.status}>Please enable JavaScript to send this form, or write to fromkhojj@gmail.com.</p></noscript>
  </form>;
}
