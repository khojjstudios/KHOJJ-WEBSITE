import test from "node:test";
import assert from "node:assert/strict";
import worker, { handlePostbox } from "./index.ts";

const visitor = { name: "A curious visitor", email: "visitor@example.com", message: "Hello Khojj, I would love to collaborate.", website: "", token: "test-proof" };
function request(fields = visitor, options = {}) {
  return new Request("https://fromkhojj.com/api/postbox", {
    method: "POST", headers: { origin: "https://fromkhojj.com", "content-type": "application/json", "cf-connecting-ip": "192.0.2.4", ...options.headers },
    body: typeof fields === "string" ? fields : JSON.stringify(fields),
  });
}
function environment(overrides = {}) {
  const sent = [];
  return { sent, env: {
    ASSETS: { fetch: async () => new Response("static asset") },
    POSTBOX_IP_LIMIT: { limit: async () => ({ success: true }) },
    POSTBOX_SITE_LIMIT: { limit: async () => ({ success: true }) },
    TURNSTILE_SECRET: "test-secret-only",
    POSTBOX_EMAIL: { send: async message => { sent.push(message); return { messageId: "accepted-test-message" }; } },
    ...overrides,
  } };
}
function verification(t, values = { success: true, hostname: "fromkhojj.com", action: "postbox" }) {
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
    assert.equal(new URLSearchParams(options.body).get("secret"), "test-secret-only");
    return Response.json(values);
  });
}

test("valid note goes only to Khojj, with a safe reply address and acceptance response", async t => {
  verification(t);
  const { env, sent } = environment();
  const result = await handlePostbox(request(), env);
  assert.equal(result.status, 202);
  assert.equal((await result.json()).ok, true);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "fromkhojj@gmail.com");
  assert.equal(sent[0].replyTo, "visitor@example.com");
  assert.equal(sent[0].from.email, "postbox@letters.fromkhojj.com");
  assert(sent[0].text.includes(visitor.message));
  assert.equal(sent[0].html, undefined);
  assert.equal(result.headers.get("cache-control"), "no-store");
});
test("anonymous notes work without inventing a reply address or trusting a supplied recipient", async t => {
  verification(t);
  const { env, sent } = environment();
  assert.equal((await handlePostbox(request({ ...visitor, name: "", email: "", to: "attacker@example.com" }), env)).status, 202);
  assert.equal(sent[0].replyTo, undefined);
  assert.equal(sent[0].to, "fromkhojj@gmail.com");
});
test("GET and cross-origin requests cannot send email", async () => {
  const { env, sent } = environment();
  assert.equal((await handlePostbox(new Request("https://fromkhojj.com/api/postbox"), env)).status, 405);
  assert.equal((await handlePostbox(request(visitor, { headers: { origin: "https://other.example" } }), env)).status, 403);
  assert.equal((await handlePostbox(request(visitor, { headers: { "sec-fetch-site": "cross-site" } }), env)).status, 403);
  assert.equal((await handlePostbox(request(visitor, { headers: { "content-type": "text/plain" } }), env)).status, 415);
  assert.equal(sent.length, 0);
});
test("oversized, malformed and injected input is rejected before email delivery", async () => {
  const { env, sent } = environment();
  const cases = [
    ["{not-json", 400],
    [{ ...visitor, name: "bad\r\nBcc: attacker@example.com" }, 400],
    [{ ...visitor, email: "visitor@example.com\r\nBcc: attacker@example.com" }, 400],
    [{ ...visitor, email: "visitor@example.com,other" }, 400],
    [{ ...visitor, email: "Visitor <visitor@example.com>" }, 400],
    [{ ...visitor, email: "first..last@example.com" }, 400],
    [{ ...visitor, email: "first@-example.com" }, 400],
    [{ ...visitor, message: "x".repeat(2001) }, 400],
    [{ ...visitor, message: "x".repeat(13000) }, 413],
    [{ ...visitor, message: "" }, 400],
    [{ ...visitor, website: "https://spam.example" }, 400],
    [{ ...visitor, token: "" }, 400],
    [{ ...visitor, message: { nested: "not a string" } }, 400],
  ];
  for (const [fields, status] of cases) assert.equal((await handlePostbox(request(fields), env)).status, status);
  assert.equal(sent.length, 0);
});
test("a streamed body is bounded even without an honest Content-Length", async () => {
  const { env, sent } = environment();
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode('{"message":"'));
      controller.enqueue(encoder.encode("x".repeat(12_001)));
      controller.close();
    },
  });
  const streamed = new Request("https://fromkhojj.com/api/postbox", {
    method: "POST", duplex: "half", body,
    headers: { origin: "https://fromkhojj.com", "content-type": "application/json", "cf-connecting-ip": "192.0.2.4", "content-length": "10" },
  });
  assert.equal((await handlePostbox(streamed, env)).status, 413);
  assert.equal(sent.length, 0);
});
test("Unicode notes stay plain text, and plus-addressed replies remain usable", async t => {
  verification(t);
  const { env, sent } = environment();
  const message = "നമസ്കാരം — खोज. <script>alert('hello')</script>";
  assert.equal((await handlePostbox(request({ ...visitor, name: "ആര്യ", email: "hello+collaboration@example.com", message }), env)).status, 202);
  assert(sent[0].text.includes(message));
  assert.equal(sent[0].html, undefined);
  assert.equal(sent[0].replyTo, "hello+collaboration@example.com");
});
test("rate limiting stops submissions without calling verification or email", async t => {
  const { env, sent } = environment({ POSTBOX_IP_LIMIT: { limit: async () => ({ success: false }) } });
  const fetchMock = t.mock.method(globalThis, "fetch", async () => { throw new Error("must not run"); });
  const result = await handlePostbox(request(), env);
  assert.equal(result.status, 429);
  assert.equal(result.headers.get("retry-after"), "60");
  assert.equal(fetchMock.mock.callCount(), 0);
  assert.equal(sent.length, 0);
});
test("the site-wide limiter and limiter outages also fail closed", async t => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => { throw new Error("must not run"); });
  for (const [limit, expected] of [[async () => ({ success: false }), 429], [async () => { throw new Error("unavailable"); }, 503]]) {
    const { env, sent } = environment({ POSTBOX_SITE_LIMIT: { limit } });
    assert.equal((await handlePostbox(request(), env)).status, expected);
    assert.equal(sent.length, 0);
  }
  assert.equal(fetchMock.mock.callCount(), 0);
});
test("failed, wrong-site and wrong-action challenge tokens cannot send", async t => {
  for (const result of [
    { success: false, hostname: "fromkhojj.com", action: "postbox" },
    { success: true, hostname: "attacker.example", action: "postbox" },
    { success: true, hostname: "fromkhojj.com", action: "other-form" },
  ]) {
    t.mock.method(globalThis, "fetch", async () => Response.json(result));
    const { env, sent } = environment();
    assert.equal((await handlePostbox(request(), env)).status, 403);
    assert.equal(sent.length, 0);
    t.mock.restoreAll();
  }
});
test("missing configuration, verification outages and email failures never claim success", async t => {
  for (const missing of ["TURNSTILE_SECRET", "POSTBOX_EMAIL", "POSTBOX_IP_LIMIT", "POSTBOX_SITE_LIMIT"]) {
    assert.equal((await handlePostbox(request(), environment({ [missing]: undefined }).env)).status, 503);
  }
  t.mock.method(globalThis, "fetch", async () => { throw new Error("network unavailable"); });
  const unavailable = environment();
  assert.equal((await handlePostbox(request(), unavailable.env)).status, 503);
  assert.equal(unavailable.sent.length, 0);
  t.mock.restoreAll();
  t.mock.method(globalThis, "fetch", async () => new Response("Service unavailable", { status: 503 }));
  assert.equal((await handlePostbox(request(), unavailable.env)).status, 503);
  assert.equal(unavailable.sent.length, 0);
  t.mock.restoreAll();
  verification(t);
  t.mock.method(console, "error", () => {});
  for (const send of [async () => { throw new Error("mail unavailable"); }, async () => ({})]) {
    const result = await handlePostbox(request(), environment({ POSTBOX_EMAIL: { send } }).env);
    assert.equal(result.status, 503);
    assert.equal((await result.json()).ok, false);
  }
});
test("static assets keep their own routing, and unknown APIs do not return the homepage", async () => {
  const { env } = environment();
  assert.equal(await (await worker.fetch(new Request("https://fromkhojj.com/about/"), env)).text(), "static asset");
  assert.equal((await worker.fetch(new Request("https://fromkhojj.com/api/other"), env)).status, 404);
});
