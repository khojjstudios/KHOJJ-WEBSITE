# GitHub to Cloudflare deployment

Repository: https://github.com/khojjstudios/KHOJJ-WEBSITE
Production branch: `main`
Existing Cloudflare Worker: `fromkhojj-live`
Live domain: https://fromkhojj.com

## Publishing workflow

`.github/workflows/deploy-cloudflare.yml` builds and publishes website changes
pushed to `main`. It can also be started manually under GitHub → Actions →
Deploy to Cloudflare → Run workflow. Documentation and archive-only commits do
not trigger a deployment.

The workflow uses Node.js 22, pinned pnpm 11.25.0, locked dependencies and
commit-pinned official GitHub actions. It runs `pnpm lint`, `pnpm build:site`,
then `pnpm deploy:cloudflare`. The static website package is in `dist`.
The deploy script uploads a version and publishes that exact version at 100%,
without synchronizing domain/DNS triggers. Only the deployment step receives the
publishing credential. Pull requests and untrusted branches cannot run it.

`CLOUDFLARE_API_TOKEN` is an encrypted GitHub Actions repository secret, not a
file or public environment variable. The approved one-year user token,
`Khojj GitHub publishing`, has Workers Edit access in the Khojj account. It can
update existing Workers; it cannot create/delete Workers, change DNS or billing,
or access unrelated storage services. Its expiration is December 29, 2027;
replace the encrypted secret with a renewed restricted key before that date.
Never commit token values, `.env` files, private enquiry records or sign-in state.

The Cloudflare dashboard's separate Git/Builds connection was left unconfigured:
its default credential requested unrelated permissions. GitHub Actions deploys
directly to the existing Cloudflare Worker with the restricted key instead.

## Domain and rollback

`fromkhojj.com` and `www.fromkhojj.com` already point to this Cloudflare Worker.
Registration remains at Squarespace; nameservers, DNS and active DNSSEC remain
at Cloudflare. No DNS migration or DNSSEC interruption is required.
Netlify is an earlier unused hosting copy, not the production deployment target.

Cloudflare's Deployments screen retains earlier versions. If a new version
fails, redeploy the previous working version without editing DNS.
`CLOUDFLARE_DEPLOYMENT.md` preserves historical launch notes; this guide
supersedes its earlier local-folder instructions.

## Verified initial repository deployment

- Source commit: `08643865332a9df9da93255a44779b68a6c391f3`
- Successful run: https://github.com/khojjstudios/KHOJJ-WEBSITE/actions/runs/52515332071
- Cloudflare version: `6b2f206e-eb19-4906-baff-835440692912`
- Published at 100% on December 29, 2026, 11:57 UTC.

The Cloudflare Deployments screen confirms the new version is Ready at 100%.
Browser checks passed on the custom domain: HTTPS, HTTP-to-HTTPS upgrade,
www-to-apex redirect, About Khojj, Gmail/Instagram links, internal navigation,
phone layout/navigation, multilingual strip and motion off/on. Broke Meals video
loaded and played muted on entering the viewport, looping without controls.
No browser console errors appeared during those interactions. The Netlify badge
and Skip Intro are absent. No DNS or DNSSEC changes were made.

Source, web-ready media, earlier prototypes and preview screenshots are saved on
`main`. The earlier full application is on `archive/full-next-app`.
The images in `docs/previews/` are local captures of the same website changes;
the successful run and Cloudflare version above identify the actual deployment.
Subsequent documentation-only commits do not change that deployed source version.

## Expanded About Khojj page

The expanded studio story is live at https://fromkhojj.com/about/.

- Source commit: `0311e6abb2fec1829ab606cfe683e8b49e69b5e7`
- Successful run: https://github.com/khojjstudios/KHOJJ-WEBSITE/actions/runs/52516711810
- Cloudflare version: `2e0657ab-a1e6-4478-8c4a-1be33f0c0098` at 100%.
- Published December 29, 2026, 12:05 UTC.

The page explains what Khojj does, why it explores culture, how research becomes
an experience, and its bootstrapped beginnings. The build and lint passed.
All four sections were verified on the HTTPS domain with no browser console
errors. Desktop and narrow-screen layouts were reviewed.
`docs/previews/about-desktop.jpg` is a full-page capture of this live version;
motion was temporarily paused for the capture and restored afterward.

## Pokkali fieldwork photography

- Source commit: `ccb8110eda9989a7f0d6d349d3b3ab863e47ac16`
- Successful run: https://github.com/khojjstudios/KHOJJ-WEBSITE/actions/runs/52623133594
- Cloudflare version: `d7b5c36b-d9e4-4a87-b5ef-2adfcac666b1`, deployed at 100% on December 29, 2026, 22:02 UTC.

Selected owner-supplied photographs now appear on the homepage, About Khojj,
the research index and the Pokkali inquiry. Nine selections are stored as
full-size and smaller phone WebP copies; source files and alternate edits remain
untouched in the owner's media folder. The source mapping is in
`docs/media/pokkali.json`. Images retain their fieldwork context and captions.

The static build and CI lint passed. Narrow-screen loading selected the smaller
image sources without horizontal overflow. The homepage image, inquiry card,
search filter, About insert and Pokkali essay were reviewed locally; the new
photographs were then confirmed on the HTTPS Pokkali and About pages without
browser console errors. Lazy-loaded images load as they approach the viewport.

`docs/previews/pokkali-fieldwork.jpg` captures the live About page photo insert.
Motion was paused for the still capture and restored afterward. No domain, DNS,
credential permissions or hosting providers were changed for this update.

## Postbox runtime

The existing Worker now handles `/api/postbox`; other pages and assets retain
static hosting through the ASSETS binding. The send-email binding is restricted
to fromkhojj@gmail.com. Native rate limits, server-verified Turnstile and bounded
JSON input protect submission. TURNSTILE_SECRET is encrypted in Cloudflare,
not in GitHub. The live form was tested through to Gmail delivery. See POSTBOX.md.
