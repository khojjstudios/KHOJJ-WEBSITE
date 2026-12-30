# KHOJJ website

The website for Khojj, an independent cultural studio rooted in India.

This repository is the source of truth for the website, its web-ready media,
editing instructions and earlier design prototypes. The production application
is at the repository root. Historical prototypes in `archive/` are not deployed.

## Local preview

Use Node.js 22 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev --port 3100
```

Open http://localhost:3100. To preview the exact static publishing package:

```sh
pnpm build:site
pnpm start
```

Open http://localhost:3300. `pnpm lint` checks the current source.

## Publishing

The live website is on **Cloudflare**, using the existing `fromkhojj-live` Worker.
GitHub is the source of truth. The GitHub Actions workflow publishes `main` to
Cloudflare after its checks and build pass. No DNS or hosting migration is needed.

- Build command: `pnpm build:site`
- Deploy command: `pnpm deploy:cloudflare`
- Root directory: repository root

The static package in `dist` excludes internal review pages and prototypes while
retaining the eye/logo artwork and approved films. See [deployment status and
setup](DEPLOYMENT.md). `netlify.toml` remains legacy compatibility only; Netlify
is not the selected production host.

## Editing

- Project copy: `src/lib/content.ts`
- Approved photographs and films: `src/lib/approved-media.ts`
- Homepage: `src/components/refined/StudioNarrative.tsx`
- Eye intro: `src/components/refined/EyeEntrance.tsx`
- About Khojj: `src/app/about/page.tsx`
- Talk to us: `src/app/contact/page.tsx`
- Email and Instagram: `site` in `src/lib/content.ts`

Motion starts on. Visitors can turn it off or on; their explicit choice is
remembered. Project videos loop silently without playback controls.

Read [editing instructions](EDITING_AND_LAUNCH.md),
[remaining work](REMAINING_WORK.md), and [storage/media notes](STORAGE_AND_MEDIA.md).

## Included and excluded

Source, optimized photographs/videos, required fonts/logo assets, documentation,
and earlier created prototypes are included. Dependencies, generated builds,
credentials, private enquiry records and duplicate backup ZIPs are excluded.
Raw camera/video masters remain in the owner's separate local media archive;
the deployed website does not depend on those originals.

Contact includes a postcard-style postbox delivered to Gmail through Cloudflare,
alongside direct email and Instagram. There is no submissions database, account
system or payment flow. See [Postbox delivery and security](POSTBOX.md).

For account ownership, independent editing and what is backed up, read
[Your website without ChatGPT](OWNERSHIP_AND_BACKUPS.md).

For search metadata, AI discovery and the owner’s indexing setup, read
[Search and discovery](SEARCH_AND_DISCOVERY.md).
