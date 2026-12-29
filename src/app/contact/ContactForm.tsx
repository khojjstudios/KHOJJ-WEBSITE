"use client";

import { useState, type FormEvent } from "react";
import { CARDS, STAMPS, LIMITS } from "./data";
import c from "./refined-contact.module.css";

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/postcard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          card: CARDS[0].id,
          stamp: STAMPS[0].id,
          name: data.get("name"),
          reply: data.get("email"),
          message: data.get("message"),
          purposes: [data.get("purpose")],
          website: data.get("website"),
        }),
      });
      if (!response.ok) {
        setError(
          response.status === 429
            ? "Please wait a few minutes before sending another message."
            : "Your message couldn’t be saved. Please try again or contact us on Instagram.",
        );
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setError(
        "We couldn’t connect. Please check your connection and try again.",
      );
      setStatus("error");
    }
  }

  return (
    <form className={c.form} onSubmit={submit}>
      <div className={c.fields}>
        <label htmlFor="contact-name">
          Your name
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            placeholder="Name"
          />
        </label>
        <label htmlFor="contact-email">
          Email address
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.reply}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label htmlFor="contact-purpose">
        What would you like to discuss?
        <select id="contact-purpose" name="purpose" defaultValue="collab">
          <option value="collab">A project or collaboration</option>
          <option value="artist">Joining the collective</option>
          <option value="seats">A gathering or event</option>
          <option value="press">A press enquiry</option>
          <option value="hi">A general enquiry</option>
        </select>
      </label>
      <label htmlFor="contact-message">
        Your message
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          minLength={2}
          maxLength={LIMITS.message}
          placeholder="Tell us a little about your idea."
        />
      </label>
      <div className={c.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">
          Leave this field empty
          <input
            id="contact-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <div className={c.submitRow}>
        <p>Your details will only be used to respond to this enquiry.</p>
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true" className={c.status}>
        {status === "success" && (
          <p>Thank you. Your enquiry has been received.</p>
        )}
        {status === "error" && <p role="alert">{error}</p>}
      </div>
    </form>
  );
}
