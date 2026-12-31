import { awaraAvailability, awaraQuestions, awaraOpenCall, isAwaraCallOpen } from "../src/lib/awara-application.mjs";

type AwaraCall = NonNullable<typeof awaraOpenCall>;

type RateLimiter = { limit(input: { key: string }): Promise<{ success: boolean }> };
type OutgoingNote = {
  from: { email: string; name: string }; to: string; subject: string; text: string; replyTo?: string;
};
export type PostboxEnv = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  POSTBOX_EMAIL?: { send(message: OutgoingNote): Promise<{ messageId: string }> };
  POSTBOX_IP_LIMIT?: RateLimiter;
  POSTBOX_SITE_LIMIT?: RateLimiter;
  TURNSTILE_SECRET?: string;
};

const origin = "https://fromkhojj.com";
const recipient = "fromkhojj@gmail.com";
const maxBytes = 12_000;
// A single ordinary mailbox, never an address list or a display-name header.
const mailbox = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;
const validReplyAddress = (email: string) => {
  const local = email.slice(0, email.indexOf("@"));
  return email.length <= 254 && local.length <= 64 && !local.startsWith(".") && !local.endsWith(".") && !local.includes("..") && mailbox.test(email);
};
const responseHeaders = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-Robots-Tag": "noindex, nofollow",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
};
const reply = (status: number, message: string, ok = false, extra: Record<string, string> = {}) =>
  Response.json({ ok, message }, { status, headers: { ...responseHeaders, ...extra } });

async function readBoundedJson(request: Request, limit = maxBytes): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > limit) throw new RangeError("body");
  if (!request.body) throw new SyntaxError("body");
  const reader = request.body.getReader();
  const parts: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > limit) { await reader.cancel(); throw new RangeError("body"); }
      parts.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const part of parts) { bytes.set(part, offset); offset += part.length; }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

async function handleSubmission(request: Request, env: PostboxEnv, application: boolean, call: AwaraCall | null = null): Promise<Response> {
  if (request.method !== "POST") return reply(405, "Please use the form to send a message.", false, { Allow: "POST" });
  if (request.headers.get("origin") !== origin) return reply(403, "Please use the postbox on fromkhojj.com.");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return reply(403, "Please use the postbox on fromkhojj.com.");
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) return reply(415, "Please use the note form.");
  if (application && !isAwaraCallOpen(call)) return reply(410, "Awara applications open around specific projects. There isn’t an open call right now, so nothing has been sent.");
  if (!env.POSTBOX_EMAIL || !env.TURNSTILE_SECRET || !env.POSTBOX_IP_LIMIT || !env.POSTBOX_SITE_LIMIT) {
    return reply(503, "The postbox is resting. Please email fromkhojj@gmail.com for now.");
  }

  const ip = request.headers.get("cf-connecting-ip");
  if (!ip) return reply(503, "The postbox is temporarily unavailable. Please try again.");
  try {
    const [visitorLimit, siteLimit] = await Promise.all([
      env.POSTBOX_IP_LIMIT.limit({ key: ip }), env.POSTBOX_SITE_LIMIT.limit({ key: "postbox" }),
    ]);
    if (!visitorLimit.success || !siteLimit.success) return reply(429, "A few too many notes at once. Please try again in a minute.", false, { "Retry-After": "60" });
  } catch { return reply(503, "The postbox is temporarily unavailable. Please try again."); }

  let input: unknown;
  try { input = await readBoundedJson(request, application ? 20_000 : maxBytes); }
  catch (error) { return reply(error instanceof RangeError ? 413 : 400, application ? "Please keep to the answer limits and try again." : "Please keep your note under 2,000 characters and try again."); }
  if (!input || typeof input !== "object" || Array.isArray(input)) return reply(400, "Please check your note and try again.");
  const fields = input as Record<string, unknown>;
  const { name = "", email = "", message, website = "", token } = fields;
  if ([name, email, website, token, ...(!application ? [message] : [])].some(value => typeof value !== "string")) return reply(400, "Please check the form and try again.");
  const senderName = (name as string).trim();
  const senderEmail = (email as string).trim();
  let note = application ? "" : (message as string).trim();
  const proof = token as string;
  if ((website as string).trim()) return reply(400, "Please check your note and try again.");
  if (senderName.length > 100 || /[\u0000-\u001f\u007f]/.test(senderName)) return reply(400, "Please use a shorter name.");
  if (senderEmail && !validReplyAddress(senderEmail)) return reply(400, "Please check your email address.");
  const invalidText = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;
  if (application) {
    const allowed = new Set(["callId", "name", "email", "practice", "workLink", "availability", "consent", "website", "token", ...awaraQuestions.map(question => question.id)]);
    if (Object.keys(fields).some(key => !allowed.has(key))) return reply(400, "Please use the Awara application form.");
    if (!call || fields.callId !== call.id) return reply(409, "This application belongs to a different call. Please open the current Awara brief before applying.");
    if (!senderName || !senderEmail) return reply(400, "Please share your name and a reply email.");
    if (fields.consent !== true) return reply(400, "Please confirm that Khojj can read your application and write back.");
    const { practice, availability, workLink = "" } = fields;
    if (typeof practice !== "string" || practice.trim().length < 2 || practice.trim().length > 160 || /[\u0000-\u001f\u007f]/.test(practice)) return reply(400, "Tell us a little about your practice, in up to 160 characters.");
    if (typeof availability !== "string" || !awaraAvailability.includes(availability)) return reply(400, "Please choose the time you can realistically make room for.");
    if (typeof workLink !== "string" || workLink.length > 500 || /[\u0000-\u001f\u007f]/.test(workLink)) return reply(400, "Please check your work link.");
    if (workLink.trim()) {
      try {
        const url = new URL(workLink.trim());
        if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) throw new Error("link");
      } catch { return reply(400, "Use a full http or https link, or leave the optional link blank."); }
    }
    const answers: string[] = [];
    for (const question of awaraQuestions) {
      const answer = fields[question.id];
      if (typeof answer !== "string" || answer.trim().length < question.minLength || answer.trim().length > question.maxLength || invalidText.test(answer)) return reply(400, `Question ${question.number}: please write between ${question.minLength} and ${question.maxLength} characters.`);
      answers.push(`${question.number}. ${question.title}\n${answer.trim()}`);
    }
    note = `BE AN AWARA — PRIVATE APPLICATION\n\nOpen call: ${call.title}\nCall reference: ${call.id}\n\nName: ${senderName}\nReply email: ${senderEmail}\nPractice: ${practice.trim()}\nTime available: ${availability}\nWork link: ${workLink.trim() || "Not supplied"}\n\n${answers.join("\n\n")}\n\nPermission: The applicant agreed to Khojj reviewing this application and contacting them about Awara. This is not permission to publish a profile.\n\n—\nSubmitted privately at https://fromkhojj.com/awara/apply/.\nReply directly to this email to continue the conversation. Review manually; submission does not guarantee a place on the project or paid work.`;
  } else if (note.length < 2 || note.length > 2_000 || invalidText.test(note)) return reply(400, "Write a note between 2 and 2,000 characters.");
  if (!proof || proof.length > 2_048) return reply(400, "Please complete the security check and try again.");

  try {
    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: proof, remoteip: ip }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!verification.ok) throw new Error("verification unavailable");
    const result = await verification.json() as { success?: boolean; hostname?: string; action?: string };
    if (!result.success || result.hostname !== "fromkhojj.com" || result.action !== (application ? "awara-application" : "postbox")) return reply(403, "The security check expired. Please try again.");
  } catch { return reply(503, "The security check could not connect. Please try again."); }

  try {
    const result = await env.POSTBOX_EMAIL.send({
      from: { email: "postbox@letters.fromkhojj.com", name: application ? "Awara Applications" : "Khojj Postbox" },
      to: recipient, subject: application ? `Awara application — ${call!.title} [${crypto.randomUUID().slice(0, 8).toUpperCase()}]` : "A new note in the Khojj postbox",
      ...(senderEmail ? { replyTo: senderEmail } : {}),
      text: application ? note : `A note from fromkhojj.com\n\nFrom: ${senderName || "Someone curious"}\nReply email: ${senderEmail || "Not supplied — this note is anonymous"}\n\n${note}\n\n—\nSent through the Khojj postbox at https://fromkhojj.com/contact/.`,
    });
    if (!result.messageId) throw new Error("no receipt");
    return reply(202, application ? "Your application is on its way to Khojj for review. Thank you for sharing a little of yourself." : "Your note is on its way to Khojj. Thank you for writing.", true);
  } catch {
    // Never log visitor names, emails, message bodies or provider exceptions.
    console.error("Postbox: email service did not return an acceptance receipt.");
    return reply(503, application ? "Your application could not be sent. Your answers are still in the form. Please try again, or email fromkhojj@gmail.com." : "Your note could not be posted. Please try again, or email fromkhojj@gmail.com.");
  }
}

export const handlePostbox = (request: Request, env: PostboxEnv) => handleSubmission(request, env, false);
export const handleAwaraApplication = (request: Request, env: PostboxEnv, call: AwaraCall | null = awaraOpenCall) => handleSubmission(request, env, true, call);

const worker = {
  async fetch(request: Request, env: PostboxEnv) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/postbox") return handlePostbox(request, env);
    if (pathname === "/api/awara-apply") return handleAwaraApplication(request, env);
    if (pathname.startsWith("/api/")) return reply(404, "This postbox address does not exist.");
    return env.ASSETS.fetch(request);
  },
};

export default worker;
