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

The complete repository upload is verified: 459 source/media/archive files on
`main`, commit `4a736202cbe2708921a03d974c3bccf61d9cd221`. The earlier full
application/API is preserved on branch `archive/full-next-app`.

The existing Netlify project is ready at its Link repository flow. The browser
must sign in to GitHub as `khojjstudios` before Netlify can be connected. No
Netlify GitHub permission grant has been accepted yet. If prompted, restrict
Netlify access to `KHOJJ-WEBSITE` rather than every repository.

Latest contact/about/multilingual-intro changes have passed the local build,
lint and built-site interaction checks. They are saved in GitHub and previewable
locally; they are not yet deployed to Netlify. The public domain remains on the
previous working Cloudflare deployment until the repository deployment passes.

Preview captures are in `docs/previews/`. Before final launch, verify the exact
Netlify build commit, HTTPS, motion switch, internal navigation and silent films,
then update this status with the final deployment URL/commit.
