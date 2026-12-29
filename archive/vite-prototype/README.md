# Khojj — The Search Field

An experimental, responsive cultural studio website. The existing URLs are preserved, with a non-linear interface and a distinct behaviour for each practice.

## The central idea

**Looking changes what you see.**

The supplied horizontal eye is the threshold. Click, scroll, swipe up, or use Enter to cross it. The eye expands into a spatial question: **What are you curious about?** Six typographic paths lead into the practice. A persistent, custom WebGL field responds to attention and retains continuity between the worlds.

- **Research:** Rearrange fragments, reveal a hidden thought, open lines of inquiry. A plain reading view is always available.
- **Originals:** Three moving posters for the real IP names supplied in the brief: Broke Meals, Tideline, and What the Land Knows. Desktop scroll moves through the collection; phones use horizontal swipe. In still mode, the collection becomes a vertical sequence.
- **Gatherings:** An interactive table. Choosing a place changes the conversation prompt.
- **Production:** A scroll-controlled abstract sequence, from observation to translation to experience. Chapter controls also work without scrolling.
- **Collective:** An interactive constellation of disciplines, without invented artist identities.
- **Store:** A turnable typographic object. Clearly a future space, with no fake products or checkout.
- **Studio:** A moving editorial statement about the practice.

The index menu provides a direct alternative to spatial navigation. The motion control respects the system setting initially and allows a deliberate override.

## Start

Node.js 24, pnpm 11.25.0.

```sh
pnpm install
pnpm dev --host 0.0.0.0
```

Open http://localhost:5173. Use the Network URL printed by Vite for a phone on the same Wi-Fi.

```sh
pnpm lint
pnpm build
pnpm preview
```

## Routes

`/`, `/home`, `/practice`, `/research`, `/originals`, `/gatherings`, `/production`, `/collective`, `/store`, `/studio`.

All routes support direct loading. Netlify and Vercel fallbacks are included; another static host needs the equivalent history fallback.

## Implementation

- React, TypeScript, React Router, Tailwind, and shadcn/ui (Base UI).
- GSAP timelines and ScrollTrigger, with context cleanup on unmount.
- Three.js loaded on demand. A custom GLSL shader draws displaced contours, a reactive lens, pointer traces, and procedural grain.
- The GPU layer waits for interaction at the entrance. Pixel ratio is capped, rendering is limited to roughly 30 fps, and rendering pauses while the tab is hidden or the entrance is asleep.
- Turning motion off disposes the graphics layer. WebGL unavailability falls back to a static treatment; navigation and content remain HTML.
- Touch targets, native links and buttons, keyboard focus, semantic headings, accessible reading dialogs, reduced-motion alternatives, and mobile-specific compositions.
- No audio or external tracking.

## Files

- `src/lib/field.ts`: Shared attention state, world labels, motion context.
- `src/components/field-canvas.tsx`: Custom shader and graphics lifecycle.
- `src/components/observatory.tsx`: Shared environment, cursor, index, and controls.
- `src/components/search-map.tsx`: Non-linear paths and responsive spatial composition.
- `src/pages/entrance.tsx`: Eye-to-world GSAP sequence and entry gestures.
- `src/pages/worlds.tsx`: Distinct practice experiences and their content.
- `src/editorial.css`: Art direction, spatial layouts, responsive and still modes.

## Content and assets

Only the supplied eye artwork is used as documentary imagery. Abstract shapes, typographic posters, procedural textures, and form studies are original interface elements, not invented documentation of Khojj projects.

Research topics and the three original IP names come from the user's brief. Project narratives, photographs, films, event listings, artist names and portraits, and store inventory remain to be supplied. No project outcomes, clients, events, artists, prices, or credits have been fabricated.

## Source control

Local Git history is on `main`. The GitHub account is connected, but no remote repository has been configured. GitHub Actions runs lint and a production build once pushed.

## Validation for this pass

- Lint and TypeScript/production build passed.
- All nine inner routes loaded at 320 px and 1280 px with one main heading, no broken images, and no horizontal document overflow.
- Search-field compositions reviewed at 390 px and 768 px as well as desktop.
- Browser checks covered the eye transition, WebGL shader with no console errors, motion on/off, archive dialogs and list view, original-IP poster navigation, table prompts, production scrubbing, and index Escape/focus return.
- The graphics engine is a separate lazy-loaded chunk; the production build still reports an advisory for the size of the Three.js engine chunk.
- Responsive browser testing was performed; physical-device testing and real project media remain a further validation pass.
