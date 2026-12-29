# Editing and publishing Khojj

> Production hosting has moved to Cloudflare. Use the current production source
> in `/Users/armaan/Documents/KhojjWebsite-preview/KhojjWebsite-static-fallback`
> on branch `deployment/static-fallback`, and its `EDITING_AND_LAUNCH.md`.
> This folder preserves the earlier Next.js / Netlify application. Publishing
> this folder to Netlify will not update the Cloudflare site.

The current site is in:
`/Users/armaan/Documents/KhojjWebsite-preview/KhojjWebsite-main`

The older Vite site in `Documents/khojj website` is a separate project.

## Making changes

You can keep asking Codex to change the website in this chat. Describe the page,
the change, and any image/video files to use. Preview at http://localhost:3100.
Local changes are not live until a deployment is published.

For direct edits:

| Change | File |
| --- | --- |
| Project names, descriptions, story text | `src/lib/content.ts` |
| Approved project photographs, covers and videos | `src/lib/approved-media.ts` |
| Project page composition | `src/components/refined/ProjectEssay.tsx` |
| Project composition styles | `src/components/refined/project-essay.module.css` |
| Research entries | `src/lib/inquiries.ts` |
| Artist work | `src/lib/artist-work.ts` |
| Artist portraits | `src/lib/collective-portraits.ts` |
| Homepage narrative | `src/components/refined/StudioNarrative.tsx` |
| Shared editorial styles | `src/app/editorial.css` |

Put optimized photographs in `public/images/` and videos in `public/videos/`.
Use paths beginning `/images/` or `/videos/` in the media data. Keep originals
outside the project. Video web copies currently loop silently and respect the
site's Reduce motion preference. There is no browser-based content editor yet.

## Before publishing an update

1. Preview the affected page on desktop and phone.
2. Run `pnpm lint` and `pnpm build`.
3. Commit the approved changes.
4. Deploy through the connected hosting project, then check the public URL.

Once GitHub is connected to hosting, pushing the production branch can trigger
deployment automatically. Until then, use the hosting CLI from this project.

The selected host is Netlify Free. Its build configuration is `netlify.toml`.

- Published site: https://fromkhojj.netlify.app
- Custom domain: https://fromkhojj.com (DNS connected; HTTPS pending verification)
- Hosting dashboard: https://app.netlify.com/projects/fromkhojj
- This local folder is linked to the `fromkhojj` Netlify project. GitHub is not connected yet.
To publish after the local folder is linked and your Netlify account is signed in:

```sh
pnpm --package=netlify-cli dlx netlify deploy --prod
```

This builds and uploads the full Next.js app, including its server functions.
Use this complete build-and-deploy command; a standalone `--no-build` deploy
did not include the adapter’s static media correctly during launch testing.
Batch edits before publishing: production deploys consume Free plan credits.
Do not drag the source folder into a static-site uploader.

## Domain and contact

The intended public domain is `fromkhojj.com`, registered through Squarespace.
Keep the registration at Squarespace; only website DNS records need changing.
Do not replace mail-related DNS records when connecting hosting.

Website DNS is now `@ A 75.2.60.5` and `www CNAME fromkhojj.netlify.app`,
both with a 30-minute TTL. Squarespace DNSSEC stays enabled. The prior
Squarespace Defaults preset was removed; Domain Connect, Google verification,
and Email Security presets were preserved.

Production shows an Instagram enquiry link until email delivery is configured.
The local development form still works with its local store. To enable the form
on hosting, add these private environment variables and redeploy:

- `RESEND_API_KEY`: a key from your Resend account.
- `CONTACT_TO_EMAIL`: the receiving inbox.
- `CONTACT_FROM_EMAIL`: a sender using a domain verified in Resend.

Never place these secrets in `src/`, `public/`, or Git commits.

## Launch security baseline

- Netlify handles HTTPS certificates after DNS is connected; verify the public
  domain before calling the launch complete.
- Browser headers restrict embedding, external scripts/media, MIME sniffing,
  referrers, and camera/microphone/location permissions.
- The CSP currently permits inline scripts/styles required by this Next.js
  setup. It is a baseline policy, not a nonce-based strict CSP.
- The production enquiry endpoint returns 503 until email is configured.
  Once enabled, its current rate limiter is per-instance, not a distributed
  anti-abuse service. Strengthen that before promoting the form widely.
- The production dependency audit reported zero known advisories at launch
  preparation. Repeat after dependency changes; this is not a penetration test.
- Keep Netlify and Squarespace protected with strong authentication and 2FA.

## Continue later

- Netlify HTTPS support request #1278517 is submitted and confirmed by email.
  Diagnostic details are in `HTTPS_SUPPORT_REQUEST.md`. Both independent
  HTTP-01 checks pass, but Netlify reports bad DNS and locks domain changes
  while provisioning. Await its certificate-job reset before declaring HTTPS ready.
- GitHub account `khojjstudios` is connected. A private source repository can
  be created there; no new GitHub account is needed. It has not been created yet.
- Verified source/media backup and Git history bundle are in
  `/Users/armaan/Documents/KhojjWebsite-preview/backups/`.

- Recheck Netlify certificate issuance and enforce HTTPS when ready. Domain DNS
  passed verification, but a valid custom-domain certificate was not yet served
  during the launch check. Use the secure netlify.app address until then.
- Investigate a recoverable React hydration warning seen on hosted project
  pages. Images, page content, and navigation load; the local development
  check did not reproduce it.

- Connect and test enquiry email delivery.
- Artist portraits and real work submissions as material arrives.
- Ticketing and Artist Access when ready; discounts/pricing stay unpublished.
- Decide whether to add a content editor for changes without editing code.
- Continue the unfinished research content and other project documentation.

The latest user directions and media choices are recorded in
`COLLECTIVE_CONTENT.md`. Preserve the approved Tideline composition and concise
copy. Credits/reference blocks are hidden. Next-project links stay in Originals.
