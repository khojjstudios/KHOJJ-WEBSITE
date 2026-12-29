# KHOJJ website (Next.js)

Current editing and launch instructions: [EDITING_AND_LAUNCH.md](EDITING_AND_LAUNCH.md).
The notes below include earlier design iterations; use `COLLECTIVE_CONTENT.md`
for the approved editorial direction and current media choices.

The Khojj site: chapters, research, artists, press, about, and the full brand guide at `/brand`. It's built on Next.js 16 (App Router, Cache Components). Every page is static.

## Run it
```bash
npm install          # first time only
npm run dev -- --port 3100
```
Open http://localhost:3100. From the Khojj folder, the launch config `khojj-site` starts the same server.

```bash
npm run build && npm start   # production build
```

## Design system: "the field notebook" (Nov 2026 redesign)
A gallery base (paper `#F7F5F0` / white, black type) with hairline ruled lines as the structure, one giant condensed display face, and colour arriving in contained chapter blocks, one at a time. The KHOJJ eye is the star: it follows the cursor, blinks, searches on its own, opens as the loader and as the iris on every route change. The brush k only ever fades in and signs things off bottom-left. Direction from `website/design/awwwards-study.md` plus the founder's notes (classy first, fun second; Dirty Hands-style gallery restraint).

**Fonts** (`src/app/fonts/`, loaded in `layout.tsx` with `next/font/local`)
- EB Garamond (body, italics, poems) and IBM Plex Mono (labels, numbering): the brand core.
- **Instrument Serif** Regular + Italic (new, SIL OFL 1.1, licence in `fonts/InstrumentSerif-OFL.txt`, from `google/fonts/ofl/instrumentserif`): the one giant display face for the KHOJJ wordmark, section titles and chapter names. CSS var `--display` (font var `--font-display`).

**Library added:** `lenis` (smooth scroll). Everything else is hand-written CSS + small client components; no GSAP/Three.

**Global CSS tokens** (`src/app/globals.css`): colours `--ink --paper --cream --white --cobalt --marigold --tomato --oxblood --brick --wetland --backwater --deepsea --paddy`, surfaces `--base` (page), `--tile` (specimen tiles), `--grey` (inactive index), hairlines `--line` / `--line-strong` (derived from `currentColor`), notebook line height `--rl`, fonts `--serif --mono --display`, layout `--m` (side margin) `--gap` `--max`, easing `--ease` (expo out) and `--ease-q` (quart in-out).

**Type classes:** `.mega` (edge-to-edge, ~22vw), `.big`, `.h-xl`, `.h-l`, `.h-m` (all Instrument Serif caps; `<em>` inside turns italic lowercase), `.poem` (Garamond lowercase), `.lede`, `.small`, `.hb` (short hand-broken lines), `.label`, `.label-s`, `.num` (Plex Mono).

**Motifs:** `.ruled` (notebook lines; `.ruled.margin` adds the red margin line), `.notes-list` / `.bnotes` (numbered notes on the lines), `.index-card` (ruled card), `.obj` specimen tiles, `.tape` ticker (`thin` = mono hairline), `.stamp` (slow rotating ring), `.btn` (hairline pill with a wipe; `.solid`, `.gold`, `.hot`), `.tag`, `.ticket` (perforated stub for facts), `.menu-card`, `.polaroid` (`.print` = taped zine print).

**Motion attributes** (wired once by `components/MotionRoot.tsx`, all off under `prefers-reduced-motion`): `data-reveal` (`""`, `"pop"`, `"left"`, `"clip"`), `data-lines` (via `<Lines>`), `.scrib` draw-in, `data-speed="0.1"` parallax, `data-scrub` / `data-scrub="pin"` (sets `--p` 0→1 with scroll), `data-magnetic`, `data-cursor="label"` (eye-cursor label), `[data-shift]` colour handoff.

**Components** (`src/components/`): `Eye` (the following, blinking eye), `Wordmark` (KH-eye-JJ with the brush k overprint), `Illo` / `Scatter` (illustrations from `public/illustrations/` as CSS masks; missing files render nothing), `Bits` (`Tape`, `Stamp`, `Scrib`, `Outline`, `Lines`, `Polaroid`, `InlineScript`), `Roller` (slot-machine list), `KhojSearch` (search-as-play), `ProjectIndex` (sticky chapter index), `Traveller` (the clay cup that leaves the object strip and travels down the page), `ChapterIndex`, `ArchiveViews`, `Poster`, `Loader` (eye opens, once per session, skippable), `Curtain` (iris route transition, in `app/template.tsx`), `MotionRoot`, `Header` (whisper nav), `Footer`.

**Pages:** home (object strip + pinned wordmark, field notebook, film iris, project index, story timeline, khoj search, four ways in, beliefs, artist call, press), `/chapters` (posters / list views), `/chapters/[slug]` (each chapter in its own colour block, ticket stub facts, menu card, archive wall; `loading.tsx` kept), `/research`, `/sit-with-us`, `/press`, `/about` (B&W founder photo with ruled index cards), `/brand` (all sections, plus the full new logo system with SVG + PNG downloads; PNG links appear only when the `-512.png` exists), and a 404. `/artists` and `/contact` are built separately.

## Design system v3: "the tasting menu" (Nov 2026)
Direction: `website/design/art-direction-v3.md`. The founder's note on v2 was "too minimal, make it so much more intentional", so the homepage is now an **eight-course menu**: every section is a full-bleed colour plate with one big idea and one signature motion. v2's craft (eye, grid, type, motion) stays; v2's restraint goes. Everything below was **added** to `globals.css`; no v2 class, variable or prop was removed.

**Homepage courses** (`src/app/page.tsx` + `src/app/home.module.css`; names, colours and new lines in `courses` / `menuCopy` in `content.ts`):
| # | Course | Plate | Big idea · signature motion |
|---|---|---|---|
| 01 | The Amuse | ink + marigold | the live `<Eye>` at 66vh as the O of KH·JJ, over a duotone of the lamp-lit table, खोज overprinted in tomato · the eye opens |
| 02 | The Name | cream, ruled lines, red margin | "khojj" as a dictionary entry, the jj ringed in brush · the eye sketch hatches itself in row by row |
| 03 | The Cities | oxblood brick wall | every chapter as a hand-painted enamel signboard hung on a string · signs swing in, and swing on hover |
| 04 | The Inquiry | deep ink, wetland glow | the What the Land Knows question over a 116vh Pokkali rice drawing · the rice grows up the pinned screen, a prawn swims across |
| 05 | The Table | cobalt | a top-down tablescape: cyanotype-duotone prints taped on a banana-leaf runner, brass lamps glowing (screen blend) · prints drop onto the table; hover shows the real colour |
| 06 | The Makers | marigold | one ring stamp per artist around their generated work from `/artists` · stamps spin with scroll |
| 07 | The Bill | tomato | the press as a thermal receipt, TOTAL = press count · it prints out line by line |
| 08 | The Mithai | paper | a postcard rack teasing the `/contact` post office · postcards slide in |
The footer is the sign-off: "the bill is paid." with a PAID stamp, the index as bill lines with dotted leaders, a torn edge and the cropped wordmark.

**New tokens:** `--sign` (Yatra One; font var `--font-sign`), `--deep-sea #12434A`, `--thermal` (receipt paper), `--enamel` (sign sheen), `--ease-o` (quart out), `--rail` (width the rail takes, set on `.tm`), and the plate handoff vars `--plate-bg / --plate-fg / --plate-ac` (registered with `@property`, so they tween). Header opt-in: `--hdr-bg / --hdr-fg`.

**Fonts:** **Yatra One** (SIL OFL 1.1, `fonts/YatraOne-Regular.ttf` + `fonts/YatraOne-OFL.txt`, from `google/fonts/ofl/yatraone`): hand-painted Indian signboard lettering, Devanagari + Latin. Use it loudly and rarely: signboards, the Devanagari खोज, a few stickers. Classes `.sign-type`, `.deva`. Not preloaded (the file is 276 KB).

**New components** (`src/components/`):
- `MenuRail` (client): the sticky `COURSE 03 / 08 · THE CITIES` letterpress rail (left edge on desktop, a bar with tick marks and a dropdown on phones). Works as navigation, hands the plate colours to `:root` and sets `html[data-plate]` + `html.tm-live`, marks the active section `[data-on]`, and steps aside (`.rail.away`) once the menu is over. Any element with `id`, `data-course` and the plate colours works as a course. Only the homepage renders it.
- `Course` / `CourseHead` (server): a full-bleed plate section, and the printed menu line at its top (`.cc-head`, `.cc-no`, `.cc-name`, `.cc-line`, `.cc-meta`).
- `Duo`: duotone photo in any two colours (`lo` shadows, `hi` highlights, `contrast`, `brightness`, `colour` = real photo on hover). Class `.duo`, `.duo-hover`.
- `Drawn`: any illustration or single-colour SVG drawn by scroll (`mode` = `hatch` | `up` | `right` | `sweep`; `k` = speed; `inherit` takes `--p` from a pinned ancestor). Class `.drawn`.
- `Signboard`: a chapter as an enamel sign on a nail (tilt, swing, rivets, sheen, sign-painter shadow). Classes `.signboard`, `.sb-*`.
- `Receipt`: a thermal-paper bill whose lines are links; prints with scroll. Classes `.receipt`, `.rc-*` (`.rc-row` + `.rc-dots` for dotted leaders, `.rc-rule`, `.rc-bars` barcode).
- `.art-stamp` (CSS): a disc ringed with printed text that spins with `--p`; the homepage wraps the `/artists` `<Art>` in it.
- Footer bill classes: `.site-footer.bill`, `.bill-top`, `.bill-cols`, `.bill-total`, `.paid-stamp`.

**Plates:** `.tm` (page wrapper), `.tm-wrap` (grid wrap that clears the rail), `.course`, `.plate-tex` (a texture layer that fades in only on the active plate), `.dots` (halftone). Plates paint their own colour without JS or with reduced motion; with the rail live, the field tweens between courses and the header, rail and cursor recolour with it.

**Header:** readable over any plate. It no longer uses `mix-blend-mode: difference` (that went low-contrast cyan / gold over tomato and cobalt); each part sits on a small letterpress chip, ink + cream by default and the current plate on the homepage. A page can set `--hdr-bg / --hdr-fg` on `<html>` to match its own plate.

**Dev aids** (for screenshots): `?static=1` shows every reveal and drawing in its final state (like reduced motion) and skips the loader; `?from=<course id>` (`amuse`, `name`, `cities`, `inquiry`, `table`, `makers`, `bill`, `mithai`) hides the courses before it, so headless Chrome can screenshot one course without scrolling; `?at=<id>&dy=<px>` scrolls there on load (real browsers only).

Removed from the homepage only (the components still exist): the grey object strip, the pinned bottom wordmark, `Traveller`, `Roller`, `ProjectIndex`, `KhojSearch`, the beige-on-beige sections.

## Where things live
| What | Where |
|---|---|
| **All copy and facts** (chapters, artists, press, beliefs) | `src/lib/content.ts` (edit here, not in pages) |
| Brand tokens (colours, type, layout) | `src/app/globals.css` (mirrors `branding/colors/khojj-tokens.css`) |
| Fonts (EB Garamond, IBM Plex Mono, Instrument Serif, Yatra One) | `src/app/fonts/` (loaded with `next/font/local`) |
| Pages | `src/app/*/page.tsx`. Chapter pages come from `chapters/[slug]` |
| Logos, templates, covers, brand-kit zip | `public/brand/` (copied from `branding/` and `social/`) |
| Illustrations | `public/illustrations/` (hand-drawn, `currentColor`; used through `<Illo name="…" />`) |
| Chapter skins (field colour, accent, drawings, ticker words) | the `field`, `illo`, `accent`, `illos`, `ticker`, `sticker` fields on each chapter in `content.ts` |
| Photos | `public/images/`: graded stills from the Elsewhere footage (`video/raw/gully`), using the same F-Log2 grade as the video editor (`grade.py`) |
| Hero video | `public/video/hero-elsewhere.mp4` (13.6 s silent loop, 2.9 MB) |

## Adding a chapter
1. Add an entry to `chapters` in `src/lib/content.ts`, with its `skin` / `skinInk` colours, number, facts and credits.
2. Put any photos in `public/images/` and list them in `images`.
3. It appears automatically on the homepage, on `/chapters`, and at `/chapters/<slug>`.

## Before going live
- Set `metadataBase` in `src/app/layout.tsx` once there's a domain.
- No ticketing or contact form yet. "Sit with us" links to Instagram DMs. Add the real ticket link (Offlyn or Urbanaut) per chapter when a new one opens.
- The artist cards use initials. Swap in portraits once artists share them.
- The open brand decisions (wordmark, numbering for Elsewhere and Kulam, colour confirmation) are listed at the bottom of `/brand`.
- If brand files in `branding/` change, re-copy them into `public/brand/`.
