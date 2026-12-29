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

## Launch status

Source, web-ready media, earlier prototypes and preview screenshots are saved on
`main`. The earlier full application is on `archive/full-next-app`.
The contact/about/multilingual-intro changes passed local static build, lint
and built-site interaction checks. The first GitHub production run is pending.

After that run, verify its exact commit and version, HTTPS on apex and www,
navigation, contact links, mobile layout, default-on motion and its switch,
the eye alignment and silent looping project films. Captures in `docs/previews/`
show the local build until a verified live deployment is recorded here.
