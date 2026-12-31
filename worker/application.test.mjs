import test from "node:test";
import assert from "node:assert/strict";
import worker, { handleAwaraApplication as handleApplication } from "./index.ts";
import { awaraAvailability, awaraQuestions, awaraOpenCall, isAwaraCallOpen } from "../src/lib/awara-application.mjs";

const testCall = { id: "synthetic-call-only", title: "Synthetic project brief", summary: "Synthetic test brief, not a public opportunity.", roles: ["Test collaborator"], when: "Synthetic test dates", where: "Synthetic location", support: "Synthetic terms for tests only", closesAt: "2099-12-31T23:59:00Z" };
const handleAwaraApplication = (request, env) => handleApplication(request, env, testCall);

const applicant = {
  callId: testCall.id,
  name: "Example Applicant", email: "applicant@example.com", practice: "Photography and small publications",
  workLink: "https://example.com/work", availability: awaraAvailability[0], consent: true,
  made: "I made a small publication with a friend. I photographed the market, edited the sequence, and printed ten copies.",
  process: "Our first print was too dark. I made a smaller proof with the printer and changed the images after listening to their feedback.",
  exchange: "I would bring photography and help document shared projects. I would like feedback on sequencing and a chance to work with other practices.",
  possibility: "I would try a small neighbourhood photo walk with a writer. I could start by mapping a route and inviting a few people to test it.",
  website: "", token: "synthetic-test-proof",
};
function request(fields = applicant, headers = {}) {
  return new Request("https://fromkhojj.com/api/awara-apply", {
    method: "POST", headers: { origin: "https://fromkhojj.com", "content-type": "application/json", "cf-connecting-ip": "192.0.2.8", ...headers },
    body: typeof fields === "string" ? fields : JSON.stringify(fields),
  });
}
function environment(overrides = {}) {
  const sent = [];
  return { sent, env: {
    ASSETS: { fetch: async () => new Response("static asset") },
    POSTBOX_IP_LIMIT: { limit: async () => ({ success: true }) },
    POSTBOX_SITE_LIMIT: { limit: async () => ({ success: true }) },
    TURNSTILE_SECRET: "application-test-secret",
    POSTBOX_EMAIL: { send: async message => { sent.push(message); return { messageId: "synthetic-acceptance-receipt" }; } },
    ...overrides,
  } };
}
function verification(t, value = { success: true, hostname: "fromkhojj.com", action: "awara-application" }) {
  return t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
    assert.equal(new URLSearchParams(options.body).get("secret"), "application-test-secret");
    return Response.json(value);
  });
}

test("applications are delivered privately to the fixed Gmail with all questions and a safe reply address", async t => {
  const fetch = verification(t);
  const { env, sent } = environment();
  const response = await handleAwaraApplication(request(), env);
  assert.equal(response.status, 202);
  const receipt = await response.json();
  assert.equal(receipt.ok, true);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "fromkhojj@gmail.com");
  assert.equal(sent[0].replyTo, applicant.email);
  assert.equal(sent[0].from.email, "postbox@letters.fromkhojj.com");
  assert.match(sent[0].subject, /^Awara application — Synthetic project brief \[[0-9A-F]{8}\]$/);
  assert(sent[0].text.includes(`Open call: ${testCall.title}`));
  assert(sent[0].text.includes(`Call reference: ${testCall.id}`));
  for (const question of awaraQuestions) {
    assert(sent[0].text.includes(question.title));
    assert(sent[0].text.includes(applicant[question.id]));
  }
  assert(sent[0].text.includes("not permission to publish"));
  assert.equal(sent[0].html, undefined);
  assert.equal(fetch.mock.callCount(), 1, "a supplied work URL must never be fetched");
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow");
  assert(!JSON.stringify(receipt).includes(applicant.email));
  assert(!JSON.stringify(receipt).includes(applicant.made));
});

test("a portfolio is optional and multilingual answers remain plain text", async t => {
  verification(t);
  const { env, sent } = environment();
  const made = "ഞാൻ ഒരു ചെറിയ പുസ്തകം തയ്യാറാക്കി. <script>alert('example')</script> I edited the images and printed a test copy.";
  assert.equal((await handleAwaraApplication(request({ ...applicant, workLink: "", made }), env)).status, 202);
  assert(sent[0].text.includes(made));
  assert(sent[0].text.includes("Work link: Not supplied"));
  assert.equal(sent[0].html, undefined);
});

test("every answer, contact detail, permission and availability choice is checked before verification or sending", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async () => { throw new Error("must not verify invalid input"); });
  const { env, sent } = environment();
  const invalid = [
    { name: " " }, { email: "" }, { email: "not-an-email" },
    { name: "Applicant\r\nBcc: other@example.com" }, { email: "x@example.com\r\nBcc: other@example.com" },
    { practice: " " }, { practice: "x".repeat(161) }, { practice: ["not text"] },
    { consent: false }, { consent: "true" }, { availability: "invented option" },
    { workLink: "javascript:alert(1)" }, { workLink: "https://name:password@example.com" },
    { workLink: "https://example.com/\r\nInjected" }, { workLink: "x".repeat(501) },
    { website: "https://spam.example" }, { token: "" }, { to: "other@example.com" }, { html: "<p>do not send</p>" },
  ];
  for (const question of awaraQuestions) {
    invalid.push({ [question.id]: undefined }, { [question.id]: " ".repeat(80) }, { [question.id]: "too short" }, { [question.id]: "x".repeat(question.maxLength + 1) }, { [question.id]: { nested: "not text" } });
  }
  for (const changes of invalid) assert.equal((await handleAwaraApplication(request({ ...applicant, ...changes }), env)).status, 400, JSON.stringify(changes));
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(sent.length, 0);
});

test("GET, foreign origins and wrong content types cannot deliver an application", async () => {
  const { env, sent } = environment();
  const get = await worker.fetch(new Request("https://fromkhojj.com/api/awara-apply"), env);
  assert.equal(get.status, 405);
  assert.equal(get.headers.get("cache-control"), "no-store");
  assert.equal((await handleAwaraApplication(request(applicant, { origin: "https://other.example" }), env)).status, 403);
  assert.equal((await handleAwaraApplication(request(applicant, { "sec-fetch-site": "cross-site" }), env)).status, 403);
  assert.equal((await handleAwaraApplication(request(applicant, { "content-type": "text/plain" }), env)).status, 415);
  assert.equal((await handleAwaraApplication(request("{invalid"), env)).status, 400);
  assert.equal(sent.length, 0);
});

test("application bodies are bounded while streaming and maximum-length multilingual answers fit", async t => {
  verification(t);
  const { env, sent } = environment();
  const full = { ...applicant, ...Object.fromEntries(awaraQuestions.map(question => [question.id, "ക".repeat(question.maxLength)])) };
  assert.equal((await handleAwaraApplication(request(full), env)).status, 202);
  const stream = new ReadableStream({ start(controller) { controller.enqueue(new TextEncoder().encode("x".repeat(20_001))); controller.close(); } });
  const huge = new Request("https://fromkhojj.com/api/awara-apply", { method: "POST", duplex: "half", body: stream, headers: { origin: "https://fromkhojj.com", "content-type": "application/json", "cf-connecting-ip": "192.0.2.8", "content-length": "10" } });
  assert.equal((await handleAwaraApplication(huge, env)).status, 413);
  assert.equal(sent.length, 1);
});

test("an existing postbox token cannot be replayed as an application token", async t => {
  for (const result of [
    { success: true, hostname: "fromkhojj.com", action: "postbox" },
    { success: true, hostname: "other.example", action: "awara-application" },
    { success: false, hostname: "fromkhojj.com", action: "awara-application" },
  ]) {
    verification(t, result);
    const { env, sent } = environment();
    assert.equal((await handleAwaraApplication(request(), env)).status, 403);
    assert.equal(sent.length, 0);
    t.mock.restoreAll();
  }
});

test("applications share the existing rate limits and fail closed during outages", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async () => { throw new Error("must not verify"); });
  for (const binding of ["POSTBOX_IP_LIMIT", "POSTBOX_SITE_LIMIT"]) {
    const { env, sent } = environment({ [binding]: { limit: async () => ({ success: false }) } });
    assert.equal((await handleAwaraApplication(request(), env)).status, 429);
    assert.equal(sent.length, 0);
  }
  for (const binding of ["TURNSTILE_SECRET", "POSTBOX_EMAIL", "POSTBOX_IP_LIMIT", "POSTBOX_SITE_LIMIT"]) {
    assert.equal((await handleAwaraApplication(request(), environment({ [binding]: undefined }).env)).status, 503);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("mail failures never claim delivery or log the applicant’s information", async t => {
  verification(t);
  const logs = t.mock.method(console, "error", () => {});
  const { env } = environment({ POSTBOX_EMAIL: { send: async () => { throw new Error(`provider error containing ${applicant.email}`); } } });
  const response = await handleAwaraApplication(request(), env);
  assert.equal(response.status, 503);
  assert.equal((await response.json()).ok, false);
  const logged = JSON.stringify(logs.mock.calls);
  assert(!logged.includes(applicant.email));
  assert(!logged.includes(applicant.name));
  assert(!logged.includes(applicant.made));
});

test("no active project means the deployed application endpoint refuses submissions before processing answers", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async () => { throw new Error("closed calls must not verify"); });
  const { env, sent } = environment();
  const response = await handleApplication(request(), env, null);
  assert.equal(response.status, 410);
  assert.equal((await response.json()).ok, false);
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(sent.length, 0);
  const stale = await worker.fetch(request({ ...applicant, callId: `${awaraOpenCall?.id ?? "none"}--stale-test` }), env);
  assert.equal(stale.status, isAwaraCallOpen(awaraOpenCall) ? 409 : 410);
});

test("closed, expired or incomplete briefs fail closed; stale form IDs cannot apply to a different project", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async () => { throw new Error("must not verify a closed or stale call"); });
  const { env, sent } = environment();
  for (const call of [null, { ...testCall, closesAt: "2000-01-01T00:00:00Z" }, { ...testCall, roles: [] }, { ...testCall, support: "" }, { ...testCall, closesAt: "2099-12-31T23:59:00" }]) {
    assert.equal((await handleApplication(request(), env, call)).status, 410);
  }
  assert.equal(isAwaraCallOpen(testCall, Date.parse(testCall.closesAt)), false);
  assert.equal((await handleApplication(request({ ...applicant, callId: "old-call" }), env, testCall)).status, 409);
  assert.equal((await handleApplication(request({ ...applicant, callId: undefined }), env, testCall)).status, 409);
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(sent.length, 0);
});

test("separate applications get distinct email subjects to prevent mixing applicants into one thread", async t => {
  verification(t);
  const { env, sent } = environment();
  assert.equal((await handleAwaraApplication(request(), env)).status, 202);
  assert.equal((await handleAwaraApplication(request(), env)).status, 202);
  assert.notEqual(sent[0].subject, sent[1].subject);
});
