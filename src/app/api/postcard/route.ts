// POST /api/postcard: the KHOJJ post office counter.
//
// Validates a postcard and delivers it. Delivery has two channels:
//
//  1. Local store (always tried). Each postcard is appended as one JSON line to
//     `data/postcards.jsonl` in the project root. The folder is git-ignored.
//     On read-only hosts (e.g. serverless) this fails quietly when email works.
//
//  2. Email via Resend (optional). Set these env vars to turn it on:
//       RESEND_API_KEY      your Resend API key (re_...)
//       CONTACT_TO_EMAIL    where postcards land; comma-separate for several
//       CONTACT_FROM_EMAIL  optional sender on a domain verified in Resend,
//                           e.g. "KHOJJ Post Office <post@khojj.in>".
//                           Defaults to Resend's test sender, which only
//                           delivers to the Resend account owner.
//     When the sender writes an email address as their reply-to, it is set as
//     the email's Reply-To, so you can answer straight from your inbox.
//
// To move to a different provider later, replace `sendEmail` below.
//
// Responses: 200 { ok, tracking, postedAt } · 400 { ok: false, errors } ·
// 413 too large · 429 slow down · 500 nothing could be delivered.

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import {
  PURPOSES,
  checkPostcard,
  replyKind,
  type Postcard,
} from "@/app/contact/data";

const STORE_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(STORE_DIR, "postcards.jsonl");
const MAX_BYTES = 16_000;

// A small per-instance rate limit: 6 postcards per 10 minutes per address.
const WINDOW_MS = 10 * 60 * 1000;
const PER_WINDOW = 6;
const hits = new Map<string, number[]>();

function limited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > PER_WINDOW;
}

// Tracking numbers read like a registered-post article number:
// KHJ-DDMM-XXXX, dated in India time, with no look-alike characters.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function trackingNumber(now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
  }).formatToParts(now);
  const dd = parts.find((p) => p.type === "day")?.value ?? "00";
  const mm = parts.find((p) => p.type === "month")?.value ?? "00";
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  const tail = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
  return `KHJ-${dd}${mm}-${tail}`;
}

type Record_ = Postcard & {
  tracking: string;
  postedAt: string;
  userAgent: string | null;
};

async function store(rec: Record_) {
  await mkdir(STORE_DIR, { recursive: true });
  await appendFile(STORE_FILE, JSON.stringify(rec) + "\n", "utf8");
}

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

async function sendEmail(rec: Record_): Promise<"sent" | "off"> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return "off";
  const from =
    process.env.CONTACT_FROM_EMAIL || "KHOJJ <onboarding@resend.dev>";
  const purposes = rec.purposes.map(
    (p) => PURPOSES.find((x) => x.id === p)?.label ?? p,
  );
  const replyIsEmail = replyKind(rec.reply) === "email";
  const replyLine = replyIsEmail
    ? rec.reply
    : `Instagram ${rec.reply.startsWith("@") ? rec.reply : "@" + rec.reply}`;
  const subject = `Enquiry ${rec.tracking} from ${rec.name}${purposes.length ? ` · ${purposes.join(", ")}` : ""}`;
  const text = [
    rec.message,
    "",
    `From: ${rec.name}`,
    `Reply to: ${replyLine}`,
    `Purpose: ${purposes.join(", ") || "not ticked"}`,
    `Tracking: ${rec.tracking} · ${rec.postedAt}`,
  ].join("\n");
  const html = `<div style="font-family:Georgia,serif;font-size:17px;line-height:1.5;color:#0d0d0f;max-width:560px">
<p style="font:12px/1.4 Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:#8a8780">KHOJJ · ENQUIRY ${esc(rec.tracking)}</p>
<p style="white-space:pre-wrap;font-style:italic;font-size:19px">${esc(rec.message)}</p>
<p>— ${esc(rec.name)}</p>
<table style="font:13px/1.6 Menlo,monospace;color:#0d0d0f;border-top:1px solid #ddd;margin-top:20px;padding-top:10px">
<tr><td style="color:#8a8780;padding-right:16px">Reply to</td><td>${esc(replyLine)}</td></tr>
<tr><td style="color:#8a8780;padding-right:16px">Purpose</td><td>${esc(purposes.join(", ") || "not ticked")}</td></tr>
<tr><td style="color:#8a8780;padding-right:16px">Posted</td><td>${esc(rec.postedAt)}</td></tr>
</table></div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: to
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      subject,
      text,
      html,
      ...(replyIsEmail ? { reply_to: rec.reply } : {}),
    }),
  });
  if (!res.ok)
    throw new Error(
      `Resend ${res.status}: ${(await res.text()).slice(0, 200)}`,
    );
  return "sent";
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production" &&
      (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL)) {
    return Response.json(
      { ok: false, error: "Please contact us on Instagram for now." },
      { status: 503 },
    );
  }
  const len = Number(request.headers.get("content-length") || 0);
  if (len > MAX_BYTES)
    return Response.json(
      { ok: false, error: "The message is too large." },
      { status: 413 },
    );

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return Response.json(
      { ok: false, error: "Couldn’t read the message." },
      { status: 400 },
    );
  }
  if (raw.length > MAX_BYTES)
    return Response.json(
      { ok: false, error: "The message is too large." },
      { status: 413 },
    );

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json(
      { ok: false, error: "Expected JSON." },
      { status: 400 },
    );
  }

  const checked = checkPostcard(body);
  if (!checked.ok)
    return Response.json(
      { ok: false, errors: checked.errors },
      { status: 400 },
    );

  const now = new Date();
  const tracking = trackingNumber(now);
  const postedAt = now.toISOString();

  // Honeypot: bots fill the hidden "website" field. Smile, wave, store nothing.
  const trap = (body as { website?: unknown }).website;
  if (typeof trap === "string" && trap.trim())
    return Response.json({ ok: true, tracking, postedAt });

  const ip =
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "local";
  if (limited(ip, now.getTime())) {
    return Response.json(
      {
        ok: false,
        error: "Please wait a few minutes before sending another enquiry.",
      },
      { status: 429 },
    );
  }

  const rec: Record_ = {
    ...checked.value,
    tracking,
    postedAt,
    userAgent: request.headers.get("user-agent"),
  };
  const [stored, emailed] = await Promise.allSettled([
    store(rec),
    sendEmail(rec),
  ]);
  const emailSent = emailed.status === "fulfilled" && emailed.value === "sent";

  if (stored.status === "rejected")
    console.error("[postcard] store failed:", stored.reason);
  if (emailed.status === "rejected")
    console.error("[postcard] email failed:", emailed.reason);

  if (stored.status === "rejected" && !emailSent) {
    return Response.json(
      {
        ok: false,
        error:
          "We couldn’t save your enquiry. Please try again or contact us on Instagram.",
      },
      { status: 500 },
    );
  }
  return Response.json({ ok: true, tracking, postedAt });
}
