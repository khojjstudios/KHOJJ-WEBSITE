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

async function readBoundedJson(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > maxBytes) throw new RangeError("body");
  if (!request.body) throw new SyntaxError("body");
  const reader = request.body.getReader();
  const parts: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) { await reader.cancel(); throw new RangeError("body"); }
      parts.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const part of parts) { bytes.set(part, offset); offset += part.length; }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

export async function handlePostbox(request: Request, env: PostboxEnv): Promise<Response> {
  if (request.method !== "POST") return reply(405, "Use the note form to post a message.", false, { Allow: "POST" });
  if (request.headers.get("origin") !== origin) return reply(403, "Please use the postbox on fromkhojj.com.");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return reply(403, "Please use the postbox on fromkhojj.com.");
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) return reply(415, "Please use the note form.");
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
  try { input = await readBoundedJson(request); }
  catch (error) { return reply(error instanceof RangeError ? 413 : 400, "Please keep your note under 2,000 characters and try again."); }
  if (!input || typeof input !== "object" || Array.isArray(input)) return reply(400, "Please check your note and try again.");
  const fields = input as Record<string, unknown>;
  const { name = "", email = "", message, website = "", token } = fields;
  if ([name, email, message, website, token].some(value => typeof value !== "string")) return reply(400, "Please check your note and try again.");
  const senderName = (name as string).trim();
  const senderEmail = (email as string).trim();
  const note = (message as string).trim();
  const proof = token as string;
  if ((website as string).trim()) return reply(400, "Please check your note and try again.");
  if (senderName.length > 100 || /[\u0000-\u001f\u007f]/.test(senderName)) return reply(400, "Please use a shorter name.");
  if (senderEmail && !validReplyAddress(senderEmail)) return reply(400, "Please check your email address.");
  if (note.length < 2 || note.length > 2_000 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(note)) return reply(400, "Write a note between 2 and 2,000 characters.");
  if (!proof || proof.length > 2_048) return reply(400, "Please complete the security check and try again.");

  try {
    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: proof, remoteip: ip }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!verification.ok) throw new Error("verification unavailable");
    const result = await verification.json() as { success?: boolean; hostname?: string; action?: string };
    if (!result.success || result.hostname !== "fromkhojj.com" || result.action !== "postbox") return reply(403, "The security check expired. Please try again.");
  } catch { return reply(503, "The security check could not connect. Please try again."); }

  try {
    const result = await env.POSTBOX_EMAIL.send({
      from: { email: "postbox@letters.fromkhojj.com", name: "Khojj Postbox" },
      to: recipient, subject: "A new note in the Khojj postbox",
      ...(senderEmail ? { replyTo: senderEmail } : {}),
      text: `A note from fromkhojj.com\n\nFrom: ${senderName || "Someone curious"}\nReply email: ${senderEmail || "Not supplied — this note is anonymous"}\n\n${note}\n\n—\nSent through the Khojj postbox at https://fromkhojj.com/contact/.`,
    });
    if (!result.messageId) throw new Error("no receipt");
    return reply(202, "Your note is on its way to Khojj. Thank you for writing.", true);
  } catch {
    // Never log visitor names, emails, message bodies or provider exceptions.
    console.error("Postbox: email service did not return an acceptance receipt.");
    return reply(503, "Your note could not be posted. Please try again, or email fromkhojj@gmail.com.");
  }
}

const worker = {
  async fetch(request: Request, env: PostboxEnv) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/postbox") return handlePostbox(request, env);
    if (pathname.startsWith("/api/")) return reply(404, "This postbox address does not exist.");
    return env.ASSETS.fetch(request);
  },
};

export default worker;
