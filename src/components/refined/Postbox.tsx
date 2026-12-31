"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
import s from "./postbox.module.css";

type Turnstile = {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
};
const challenge = () => (window as Window & { turnstile?: Turnstile }).turnstile;

export function Postbox({ siteKey, edition = "khojj" }: { siteKey: string; edition?: "khojj" | "awara" }) {
  const addressee = edition === "awara" ? "Awara" : "Khojj";
  const [loaded, setLoaded] = useState(false);
  const [token, setToken] = useState("");
  const [state, setState] = useState<"writing" | "posting" | "sent" | "error">("writing");
  const [status, setStatus] = useState("");
  const [securityStatus, setSecurityStatus] = useState("");
  const [count, setCount] = useState(0);
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const posting = useRef(false);
  const sent = state === "sent";

  useEffect(() => {
    const api = challenge();
    const container = widget.current;
    if (!loaded || !container || !siteKey || !api || sent) return;
    let size: "compact" | "flexible" | undefined;
    let id: string | null = null;
    const render = () => {
      // Flexible Turnstile has a 300px minimum. A narrow letter uses the
      // supported compact widget, including when the viewport is resized.
      const nextSize = container.getBoundingClientRect().width < 300 ? "compact" : "flexible";
      if (nextSize === size) return;
      if (id !== null) { api.remove(id); setToken(""); }
      size = nextSize;
      id = api.render(container, {
        sitekey: siteKey, action: "postbox", theme: "light", size,
        // Keep verification running; show its UI only if interaction is needed.
        appearance: "interaction-only",
        callback: (value: string) => { setToken(value); setSecurityStatus(""); },
        "expired-callback": () => setToken(""),
        "error-callback": () => { setToken(""); setSecurityStatus("The security check couldn’t load. Please try again, or use our email below."); },
      });
      widgetId.current = id;
    };
    render();
    const observer = new ResizeObserver(render);
    observer.observe(container);
    return () => {
      observer.disconnect();
      if (id !== null) api.remove(id);
      widgetId.current = null;
    };
  }, [loaded, siteKey, sent]);

  useEffect(() => { if (state === "sent") successHeading.current?.focus(); }, [state]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // The ref guards rapid activations before React commits the disabled state.
    if (posting.current) return;
    if (!token) { setStatus("Please let the security check finish, then drop your note."); return; }
    const data = new FormData(event.currentTarget);
    posting.current = true;
    setState("posting"); setStatus("");
    try {
      const result = await fetch("/api/postbox", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), message: data.get("message"), website: data.get("website"), token }),
        signal: AbortSignal.timeout(20_000),
      });
      const receipt = await result.json().catch(() => null) as { ok?: boolean; message?: string } | null;
      if (!receipt) throw new Error("Your note couldn’t be confirmed. Please try again, or use our email below.");
      if (!result.ok || receipt.ok !== true) throw new Error(receipt.message || "Your note couldn’t be posted. Please try again, or use our email below.");
      form.current?.reset(); setCount(0); setState("sent");
      setStatus(receipt.message || "Your note is on its way to Khojj. Thank you for writing.");
    } catch (error) {
      setState("error");
      setStatus(error instanceof Error && error.name !== "TimeoutError" && error.name !== "TypeError" ? error.message : "We couldn’t confirm your note was posted. Please try again, or use our email below.");
    } finally {
      posting.current = false;
      setToken("");
      if (widgetId.current !== null) challenge()?.reset(widgetId.current);
    }
  }

  return (
    <section className={`${s.postbox}${edition === "awara" ? ` ${s.club}` : ""}`} aria-labelledby="postbox-title" data-state={state}>
      {siteKey && <Script id="khojj-postbox-check" src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setLoaded(true)} onError={() => setSecurityStatus("The security check couldn’t load. Please use our email below.")} />}
      <div className={s.introduction}>
        <p className={s.eyebrow}>NO INBOX REQUIRED</p>
        <h2 id="postbox-title">Leave us<br />a little note.</h2>
        <p>An idea, a question, a very good thought.<br />Or just a hello.</p>
        <div className={s.boxArt} aria-hidden="true">
          <span className={s.flyingNote}>hello, {addressee.toLowerCase()} ↗</span>
          <div className={s.mailbox}>
            <div className={s.boxCap} />
            <span className={s.boxNumber}>{edition === "awara" ? "A" : "K"} / 001</span>
            <div className={s.slot} />
            <div className={s.boxLabel}><span>{addressee.toUpperCase()}</span><span>POST</span></div>
            <svg viewBox="0 0 60 42" fill="none"><path d="M3 3h54v36H3zM3 4l27 22L57 4M3 39l18-17m36 17L39 22" stroke="currentColor" strokeWidth="1.6" /></svg>
            <span className={s.collection}>{state === "sent" ? "ONE MORE CONNECTION MADE" : "ALWAYS OPEN. ALWAYS CURIOUS."}</span>
          </div>
          <span className={s.boxFoot} />
        </div>
      </div>
      <div className={s.letter}>
        <div className={s.letterTop}><span>TO: {addressee.toUpperCase()}<br />{edition === "awara" ? "NO FIXED ROUTE." : "SOMEWHERE, ALWAYS IN SEARCH."}</span><span className={s.stamp} aria-hidden="true">A SMALL<br />HELLO<br />↗</span></div>
        {state === "sent" ? (
          <div className={s.receipt}>
            <span className={s.receiptMark} aria-hidden="true">↗</span>
            <h3 ref={successHeading} tabIndex={-1}>Note posted.</h3>
            <p>{status}</p>
            <button type="button" onClick={() => { setState("writing"); setStatus(""); requestAnimationFrame(() => messageField.current?.focus()); }}>WRITE ANOTHER NOTE <span aria-hidden="true">↗</span></button>
          </div>
        ) : (
          <form ref={form} onSubmit={submit} className={s.form} aria-label={`Write a note to ${addressee}`} aria-busy={state === "posting"}>
            <div className={s.fields}>
              <label htmlFor="postbox-name">YOUR NAME <small>if you like</small><input id="postbox-name" name="name" autoComplete="name" maxLength={100} placeholder="Someone curious" disabled={state === "posting"} /></label>
              <label htmlFor="postbox-email">YOUR EMAIL <small>for a reply</small><input id="postbox-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="Only if you’d like a reply" disabled={state === "posting"} /></label>
            </div>
            <label htmlFor="postbox-message">DEAR {addressee.toUpperCase()},<textarea ref={messageField} id="postbox-message" name="message" required minLength={2} maxLength={2000} rows={6} placeholder="I’ve been thinking…" aria-describedby="postbox-note-hint postbox-count" disabled={state === "posting"} onChange={event => setCount(event.target.value.length)} /></label>
            <div className={s.noteDetails}><span id="postbox-note-hint">Leave your email if you’d like us to write back.</span><span id="postbox-count">{count} / 2000</span></div>
            <div className={s.honeypot} aria-hidden="true"><label>Leave this field blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <div ref={widget} className={s.challenge} />
            <div className={s.sendRow}><p>Your note goes to Khojj’s Gmail inbox,<br />so we can read it and reply.</p><button type="submit" disabled={state === "posting" || !token}>{state === "posting" ? "POSTING…" : "DROP YOUR NOTE"}<span aria-hidden="true">↘</span></button></div>
            <p className={s.status} role="status" aria-live="polite">{status || securityStatus}</p>
            {!siteKey && <p className={s.status}>The postbox is resting. You can reach us by email below.</p>}
          </form>
        )}
      </div>
    </section>
  );
}
