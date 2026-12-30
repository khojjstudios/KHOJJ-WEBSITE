# Khojj postbox

The note form on `/contact/` lets visitors write directly on the website. Name and reply email are optional. Each accepted note is sent to **fromkhojj@gmail.com** using Cloudflare Email Service, with **Khojj Postbox <postbox@letters.fromkhojj.com>** as the sender. A supplied visitor email becomes the reply address so Khojj can use Gmail's Reply button.

The form does not subscribe visitors to marketing, send them an automatic email, accept attachments or create a user account. Anonymous notes have no reply address.

## Where the pieces live

- `src/components/refined/Postbox.tsx` — form, status messages, Turnstile widget and the posted-note receipt.
- `src/components/refined/postbox.module.css` — postbox, letter and responsive layout.
- `src/lib/postbox-config.ts` — public Turnstile site key. A site key is intended to appear in the browser; it is not the private secret.
- `worker/index.ts` — the `/api/postbox` handler. All other pages and assets continue to use the existing static Cloudflare hosting.
- `wrangler.jsonc` — existing website Worker, fixed-recipient email binding and rate-limit bindings.
- `worker/postbox.test.mjs` — delivery and abuse-control checks, using a fake email binding and fake verification responses. These tests never send an email.

## Verified production status

The sender subdomain and Gmail destination are verified, the public widget is configured, and TURNSTILE_SECRET is encrypted in the production Worker. A real note submitted through the live contact page on December 30, 2026 was accepted by the provider and confirmed in the destination Gmail inbox. The release passed all 11 delivery/security tests and the 20-page SEO package checks.

Live preview: [posted-note receipt](docs/previews/postbox-desktop.jpg).

## Required production connection

Before calling the form live, confirm these in the owner's Cloudflare account:

1. `letters.fromkhojj.com` is onboarded for **Email Sending**, with its provided SPF, DKIM, bounce and DMARC records configured. This outbound subdomain keeps the website sender separate from any existing mailbox setup on the main domain. Inbound Email Routing on the main domain is not required for this integration.
2. **fromkhojj@gmail.com** appears as a **verified destination address**. The Gmail owner must complete the Cloudflare email verification. The Workers Free plan supports sends to verified destination addresses; no paid plan is required for this fixed-inbox use.
3. The **Khojj Postbox** Turnstile widget allows `fromkhojj.com`. The frontend uses action `postbox`; the server independently verifies success, hostname and action on every send.
4. The widget's private key is saved as the existing website Worker's encrypted secret **`TURNSTILE_SECRET`**. It must never appear in GitHub, source code, browser JavaScript or documentation. Keep the ordinary Cloudflare publishing key separate from this verification secret.
5. The public site key in `src/lib/postbox-config.ts` matches that widget. `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is an optional local-preview override; do not publish the official dummy testing key as the production key.
6. Publish the tested code and test an actual note through the production page. Confirm the resulting email in the Gmail inbox and, if needed, Cloudflare's Email Sending activity log. A local passing test or a successful website deploy alone does not prove inbox delivery.

Routine verification runs in the background using Turnstile's supported `interaction-only` appearance. Its visible interface appears only if visitor interaction is required. Verification and server-side validation remain mandatory for every send; no iframe is hidden with CSS and no token check is bypassed.

When an interactive check is needed, the widget automatically uses its supported compact size if the letter's available width is below 300px. Resizing or revisiting the page refreshes the widget rather than stretching its verification interface.

## Delivery and failure behavior

The page shows **“Note posted”** only after the server receives an acceptance receipt from Cloudflare Email Service. “On its way” means the provider accepted the note; it does not claim that Gmail has placed it in the inbox. Delivery may still be affected by provider delays, spam filtering or later rejection.

If verification or sending fails, the note stays in the form, the visitor gets a clear message, and they can retry or use the visible email link. A timeout is reported as an unconfirmed send, because the provider may have accepted an email before the response was interrupted. A retry after that outcome could produce a duplicate; there is no exactly-once delivery guarantee.

Gmail is the message record. The website does not create a separate submissions database or write notes into the repository. Cloudflare processes requests and email delivery; Gmail stores the delivered messages according to the owner's account settings. The application does not log visitor names, reply addresses or message contents.

## Abuse controls

- Destination and sender are fixed on the server. A submitted `to`, `from` or subject cannot turn the endpoint into an open mail relay.
- Only same-origin JSON `POST` requests from `https://fromkhojj.com` are accepted. The endpoint does not advertise cross-origin access.
- Turnstile verification is server-side and fails closed when unavailable or misconfigured. A browser-only check is insufficient.
- Native Cloudflare limits allow 3 attempts per visitor IP per minute and 30 attempts per site key per minute. These are approximate, per Cloudflare location, not a strict worldwide quota. They supplement Turnstile and the hidden honeypot.
- The server bounds the streamed request body to 12,000 bytes, independently of `Content-Length`. Notes are limited to 2,000 JavaScript characters; names to 100; reply addresses to one ordinary validated mailbox.
- Email is plain text. Visitor markup is not inserted into an HTML email. Mail addresses cannot contain address lists or injected header lines.
- API responses are non-cacheable, non-indexable and do not expose the verification key or provider message receipt.

Never resolve a setup failure by turning off these checks or adding a public endpoint that accepts arbitrary recipients. If the recipient or sender changes, update the binding restriction, handler, visitor notice and tests together, then verify the new address/domain in Cloudflare.

## Checks and editing

Run `pnpm test:postbox` for the isolated delivery/security checks. Run `pnpm lint` and `pnpm build:site` before publishing. The publishing workflow runs the postbox tests before the build.

Copy and illustration changes are in the component and CSS. Keep the status language honest: an error must never play a success animation, and receipt text must not claim final inbox delivery before it is confirmed.

The secret remains in Cloudflare across routine deployments. If it is rotated, update it in the Worker, confirm that the public key is still paired correctly, and test a production note again. Do not replace secrets with plain text configuration variables.
