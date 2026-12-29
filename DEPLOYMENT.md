# Repository-based deployment

Repository: https://github.com/khojjstudios/KHOJJ-WEBSITE
Production branch: `main`

## Netlify configuration

Connect the existing `fromkhojj` Netlify project to this repository. Keeping the
existing project preserves its domain configuration and confirmed badge-off
setting. Do not create a duplicate project without a concrete need.

- Build command: `pnpm build:site`
- Publish directory: `dist`
- Node.js: 22
- pnpm: 11.25.0
- `NETLIFY_NEXT_PLUGIN_SKIP=true`

The site is a Next.js static export. It has no server functions or live enquiry
endpoint. The explicit Next.js Netlify adapter is removed. `_headers` and
`_redirects` are copied into `dist` with the public assets.

No secret environment variables are needed. Netlify needs access only to this
GitHub repository for continuous deployment. Check deploy results and the exact
Git commit before changing domain routing.

## Domain and rollback

Registration remains at Squarespace. Cloudflare DNS currently routes the public
domain to `fromkhojj-live`, and DNSSEC is active. Keep that working deployment
while the Netlify repository build is verified. When switching, replace only
the two website-routing records; preserve TXT/verification records and DNSSEC.

The existing Netlify deployment is at https://fromkhojj.netlify.app.
The Cloudflare deployment is retained as a temporary rollback until the final
repo deployment and real-domain HTTPS pass checks. Historical provider notes
are in `CLOUDFLARE_DEPLOYMENT.md`; their earlier source-folder instructions have
been superseded by this repository.

## Migration status

Repository upload and GitHub linking are in progress. This document will be
updated with the verified deployment URL and commit when completed.
