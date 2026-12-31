# Khojj content and ongoing indexes

The approved site direction uses Monument Grotesk (regular and bold) and IBM
Plex Mono. All public indexes, reading pages, the homepage narrative, and
Gatherings share that system. Fonts were supplied through the user's local
font collection; web-use licensing must be checked before public deployment.

## Labs

`src/lib/inquiries.ts` is the ongoing inquiry index. Each record generates its
own `/labs/[slug]` page and accepts field notes as the work develops.
The initial subjects are Pokkali rice, Ferments, and Cacao husk plastics.
Do not add unprovided findings, scientific claims, dates, or collaborators.
What the Land Knows is documentation within the Pokkali inquiry, rather than
the entire Labs section. The old project URL redirects there.

## Originals and Gatherings

The Originals index selects independent projects from `src/lib/content.ts`.
Gatherings has its own edition index, a brand invitation, and a contact route.
Full project stories open only after selection. Each gathering edition has
its own `/gatherings/[slug]` page and an interactive Room/Table/People framework.

## Photography — approved Tideline selection

The user selected DSCF5039, DSCF5070, DSCF5072, DSCF5085, DSCF5170, DSCF5174,
DSCF5193, and DSCF5089 for Tideline. DSCF5039 opens the project and appears on
its Originals index card. The gallery includes all eight, moving from the room
and table details through food, preparation, and service. Portraits retain their
full proportions; landscape photographs span the gallery. Auto-oriented WebP
copies live in `public/images/tideline/`, with a maximum dimension of 2400px.
The originals are untouched. No homepage image has been assigned yet.

The user subsequently supplied a ninth Tideline photograph of plated fish in
terracotta bowls, stored as `plated-fish.webp`. Their supplied Broke Meals poster
is the Originals cover and the opening identity panel within the project story
(`public/images/broke-meals/banner.webp`). Preserve its full composition and
lettering, including on index cards.

Broke Meals now displays only the supplied poster and the full montage
`Broke_Meals_Archive_1_V2.mov`. Its web copy is `videos/broke-meals/montage.mp4`:
720p, 35.795 seconds, about 11MB, with audio removed for silent autoplay.
The original remains untouched. `LoopingProjectFilm.tsx` loops it inline without
visible playback controls, pauses outside the viewport, and respects the site's
existing Reduce motion preference. Earlier terrace/group photos and the three
small clips remain archived as files but are no longer in the page's media maps.

The user subsequently supplied Itty Cora's `IMG_9326.JPG` and `IMG_3725.mov`.
The photograph now replaces its illustrated Originals cover and sits beside a
short literary-supper introduction on `/chapters/kulam`. Its full composition
is preserved in the story. The complete 31.855-second video appears below as a
silent, inline loop without controls, using the same motion preferences as
Broke Meals. Web copies live under `images/itty-cora` and `videos/itty-cora`.
Use only these two supplied assets for this project. Originals are untouched.
Frame the project as translating the book into a living experience through
food, space, and conversation, drawing on Dr Priya K. Nair's translation.

The user supplied a screen recording of Balbosté's ON project as a layout
reference. `ProjectEssay.tsx` gives Tideline a full-width photographic opening
with project facts overlaid, followed by narrow-gutter image pairs, photographs
beside story text, and full-width media. Tideline uses DSCF5039 as its opening
crop and shows the complete image again in the story. Broke Meals uses the full
poster beside concise copy about constraint, bootstrapping Khojj as a company,
and moving cities, followed by the montage. Broke Meals has no course/seat counts.
Keep Khojj's approved fonts and colours. The reference recording is for layout
guidance only and is not a site asset.

Keep project copy brief and factual. Artist Access, discounts, pricing, and
ticket sales are deferred until ticketing is integrated. None appear on the
current project pages. The unused legacy Ticket component is not mounted.
Credits and reference blocks are not displayed on project pages. Source credit
records are retained in the content data. Next-project navigation stays within
the same section and stops at its final project rather than crossing sections.

Tideline's composition is approved. Keep its image order, pairings, and text
positions. The menu panel is now a short passage about guests' reactions and the
take-home zine. The other format panel explains that guests do not know what
they will eat before the meal unfolds. Do not show a dish list, course counts,
or the old line about ten postcards telling the stories behind the dishes.

A separate local picker lives at `http://localhost:3200/photo-review/` with
63 supplied Tideline photographs. The user can enlarge images, choose a
homepage image and a project cover, and select gallery photographs. Save my
picks stores choices locally in that browser and shows exact filenames in
an on-page summary. For future changes, apply only user-selected filenames.
Do not choose substitutes or restore the rejected assistant selections.

Use `homepagePhotos` for the homepage image, `projectCovers.tideline` for the
cover, and `projectPhotos.tideline` for the gallery. The original source folder
is `/Users/armaan/Desktop/website pics/`. Preserve the originals and prepare
suitable web copies of the user-selected files. Tideline imagery must be
credited to Tideline; do not present it as another project or brand dinner.
No previous Elsewhere/founder dinner pictures are used by covers or galleries.
The source files remain in the repository for archival continuity.

## Eye exploration

The homepage's Always in search text and search field share one section.
There is no prominent Index button. The drawing and destinations are visible
only under the moving eye; they do not remain revealed. Keyboard, touch, and
reduced-motion visitors have direct destinations, and normal navigation is
always available. `SearchMap.tsx` controls the interaction.

## Awara

Awara is a creative collective taking shape through Khojj, presented as its own underground artist-club
world at `/awara/`, with profiles at `/awara/people/[handle]/`. Its black canvas,
warm red accents and dedicated navigation stay with visitors throughout Awara.
A required-name doorway reveals a personal welcome and an eye search field.
What Awara is, why it exists, the Be an Awara invitation, and the artists appear as transitioning scenes in
one continuous space. Welcome names stay in visit memory; nothing is sent
until a visitor explicitly submits a note or application. The Broke Meals room has been removed. A quiet link leads back to Khojj.
Old `/artists/` index/profile URLs permanently redirect to the new destinations.
The intention is to change how the creative industry works and how culture is
experienced, beginning with shared opportunities, different voices, and artists
helping shape the work. The two entry paths are Come along (gatherings) and
Make with us (specific project calls); participation can move between them.
No WhatsApp has been created, per the user’s latest instruction. `/awara/apply/`
is closed between real calls; when active, it delivers privately through the
existing Cloudflare-to-Gmail service. Native nested scrolling keeps the
whole artist list accessible. See `AWARA_APPLICATIONS.md` for review and privacy.
Internal style/data filenames may still say `collective` for continuity.

`/awara/note/` uses the existing secure postbox with Awara addressing and its own
appearance. Messages still reach Khojj’s verified Gmail; no separate account,
membership system, inbox, credentials, or email provider was introduced.

The Khojj homepage map and practice heading use the multilingual Awara wordmark,
now carried through Awara’s doorway, header, welcome, story headings, artist cards,
postbox heading and footer. English, Hindi, Malayalam, Bengali, and Tamil crossfade every
2.2 seconds in one fixed frame. The motion toggle returns it to English;
off-screen and background-tab instances pause. Screen readers get one stable
Awara heading. Fonts are self-hosted; the Noto wordmark subsets and their open
licenses are in `src/app/fonts/awara/`.

Portraits live in `src/lib/collective-portraits.ts`, keyed by existing artist
handle: `{ src, alt, position, credit }`. Initials stay until real portraits
are supplied. The hanging cards open individual artist profiles.

The Awara wall now has 17 cards. The additional user-supplied names are Urja
Srivastava, Aaron Roy, NOT RED INDIA, Siddhi Sawant, Akash, Allen Thomas, Darsh
Bhat, Joshua, Namrata, Anushka Sattiraju, Siddharth / Pablo (one card), and Armaan.
These additions have names and internal URL slugs only. Roles, biographies,
portraits, projects and social links await supplied details. `Artist.instagram`
is an explicit verified URL; never derive a social account from an internal
`handle`. Rows are generated in groups of three and repeat the existing colour,
tilt and hanging-distance patterns, with responsive one/two/three-card layouts.
The user confirmed that all 17 have worked with Khojj. The section is now
Made together, a collaboration archive rather than a community membership list.

Artist work lives in `src/lib/artist-work.ts`. Published entries appear in the
selected artist's gallery. No sample artworks or fake artist portraits exist.

## Music

No music is embedded. The user asked about Gangubai by Sakré; permission for
commercial website/background use has not been verified. Do not fetch or
embed the track. Proceed only with user-supplied authorized material and
appropriate rights clearance.
