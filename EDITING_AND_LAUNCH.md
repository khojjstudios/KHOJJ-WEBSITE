# Editing and publishing Khojj

Canonical repository: https://github.com/khojjstudios/KHOJJ-WEBSITE

The production application is at the repository root. Edit that application;
`archive/` preserves earlier experiments and is not a second production site.

## Changes through this chat

Describe the page, change and any new photographs or films to use. Codex can
edit, preview, check and publish the change through this repository. Saving a
local edit does not publish it: the approved change must reach `main` and pass
the GitHub deployment checks.

## Files to edit

| Change | File |
| --- | --- |
| Project copy and public contact details | `src/lib/content.ts` |
| Approved images, covers and videos | `src/lib/approved-media.ts` |
| Pokkali photographs and mobile image sources | `src/lib/pokkali-media.ts` |
| Project compositions | `src/components/refined/ProjectEssay.tsx` |
| Homepage story | `src/components/refined/StudioNarrative.tsx` |
| Intro eye and timing | `src/components/refined/EyeEntrance.tsx` |
| About Khojj | `src/app/about/page.tsx` |
| Say hello / postbox | `src/app/contact/page.tsx` |
| Labs entries | `src/lib/inquiries.ts` |
| Artist works / portraits | `src/lib/artist-work.ts`, `src/lib/collective-portraits.ts` |

Add optimized photographs to `public/images/` and films to `public/videos/`.
Keep camera masters separately. The site currently uses direct links to
`fromkhojj@gmail.com` and Instagram; the postbox sends notes through the existing Cloudflare Worker. See POSTBOX.md.

## Preview and publish

1. Run `pnpm install --frozen-lockfile` after cloning or dependency changes.
2. Run `pnpm dev --port 3100` for local editing.
3. Run `pnpm lint` and `pnpm build:site` before publishing.
4. Preview affected pages on desktop and phone, including motion on/off and films.
5. Commit and push to `main`. The GitHub Actions workflow starts a
   build automatically. Check its result before announcing a change.

`pnpm start` previews `dist` at http://localhost:3300 after a build. Do not use
`next start` with this static export. Do not manually upload the source folder
as if it were the built website. Cloudflare serves the built assets from `dist`.

## Security and ownership

Keep credentials in the host's private settings, never in Git or `public/`.
The postbox uses Cloudflare Email Service and the encrypted TURNSTILE_SECRET on
the existing Worker. Its public site key is in src/lib/postbox-config.ts. Keep
private keys out of GitHub and follow POSTBOX.md when changing the connection.

Squarespace holds domain registration; Cloudflare hosts the website and holds DNS/DNSSEC.
Changing hosting does not require buying another domain or turning DNSSEC off.
See `DEPLOYMENT.md` for the verified host and domain state.

`REMAINING_WORK.md` lists unfinished content and deferred features. Earlier design
notes are archived and may describe superseded layouts; current user-approved
composition and concise copy take precedence.

## Awara

The artist community has its own visual world in `src/app/awara/`. Edit its
landing page wrapper in `page.tsx`, navigation/footer in `layout.tsx`, and shared
design in `awara.module.css`. The required-name doorway is in `AwaraDoorway.tsx`; the personal welcome, eye
search and what/why/join/people scenes are in `src/components/refined/AwaraJourney.tsx`,
`AwaraGuest.tsx`, and the matching stylesheets. Welcome names stay in visit memory; only an explicit note/application submission sends form data. The note page reuses the existing secure postbox. `/awara/apply/` uses `AwaraApplication.tsx`; questions and limits are in `src/lib/awara-application.mjs`. See `AWARA_APPLICATIONS.md`. Artist
facts remain in `src/lib/content.ts`, portraits in `src/lib/collective-portraits.ts`,
and approved work in `src/lib/artist-work.ts`. Old artist URLs redirect automatically.

The two paths are Come along (existing gatherings) and Make with us (real project
calls). Made together is the archive of all 17 owner-confirmed collaborators.
WhatsApp is deferred. Applications are currently closed: `awaraOpenCall` is
`null` in `src/lib/awara-application.mjs`. Opening requires a real brief, roles,
dates/commitment, location, payment/expenses, and a deadline; the API also enforces
closure. See `AWARA_MODEL.md` for the operating model and `AWARA_APPLICATIONS.md`
for the private Gmail delivery and call lifecycle.
