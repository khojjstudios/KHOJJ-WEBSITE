# Cloudflare repository deployment

Repository: https://github.com/khojjstudios/KHOJJ-WEBSITE
Production branch: `main`
Existing Cloudflare Worker: `fromkhojj-live`
Live domain: https://fromkhojj.com

## Connect the existing Worker

In Cloudflare, open Workers & Pages → `fromkhojj-live` → Settings → Builds.
Connect GitHub as `khojjstudios` and restrict the Cloudflare GitHub app to
`KHOJJ-WEBSITE`. Use the existing Worker rather than creating another website.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | repository root |
| Build command | `pnpm build:site` |
| Deploy command | `pnpm deploy:cloudflare` |
| Preview command, if requested | `pnpm exec wrangler versions upload --keep-vars` |
| Node.js | 22 |
| pnpm | 11.25.0 (`packageManager` in package.json) |

Cloudflare installs dependencies from `pnpm-lock.yaml`. The website is a static
Next.js export, packaged in `dist`. No email key, database or server adapter is
required. The pinned Wrangler tool publishes a new version and then deploys
that exact version at 100%; it does not synchronize domain/DNS triggers.
Publishing uses a one-year token limited to editing existing Workers in the
Khojj account, without permission to create/delete Workers or change DNS. Never
commit account tokens, `.env` files or local sign-in state.

## Preserve the working domain

`fromkhojj.com` and `www.fromkhojj.com` already point to this Cloudflare Worker.
Registration remains at Squarespace; nameservers, DNS and active DNSSEC remain
at Cloudflare. Do not change nameservers or turn off DNSSEC to connect GitHub.
Netlify is an earlier unused hosting copy, not the production deployment target.

## Current status

Source, web-ready media, earlier prototypes and preview screenshots are saved on
`main`. The earlier full application is preserved on `archive/full-next-app`.
Latest contact/about/multilingual-intro changes passed local build, lint and
built-site interaction checks. They are not live yet.

The browser is waiting for GitHub sign-in to authorize **Cloudflare Workers and
Pages**. No new GitHub app grant has been accepted. After the owner signs in,
finish the connection, trigger a build, and verify the exact commit in Cloudflare.

## Verify and roll back

After a successful build, check HTTPS on apex and www, navigation, contact links,
mobile layout, default-on motion and its switch, the eye alignment, and silent
looping project films. Preview captures in `docs/previews/` show the local build
and are not evidence of a live deployment.

Cloudflare's Deployments screen retains earlier versions. If a newly published
version fails, redeploy the previously working version without editing DNS.
`CLOUDFLARE_DEPLOYMENT.md` preserves historical launch details; this guide
supersedes its earlier local-folder publishing instructions.
