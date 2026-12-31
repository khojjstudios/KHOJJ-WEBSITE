# Awara: the personal eye journey

Awara opens with a required name doorway. Only that invitation is visible before
entry; the shared header, journey, artists, footer and note page sit behind the
doorway. The welcome then uses the actual visitor-entered name.

## Experience

- Enter a non-empty name. There is no anonymous bypass.
- The name form fades into “Welcome to Awara, [visitor’s name].”
- An eye-search field surrounds the welcome with What is Awara?, Why does Awara
  exist?, and Who’s part of Awara? Keyboard, touch and reduced-motion visitors
  have direct question buttons. Come with us starts the guided order.
- Answers crossfade within one continuous scene; the background and guide stay
  in place. Back/next, topic controls and a motion toggle remain available.
- The people appear in the final scene, with existing approved profiles and work.
- Change name returns to the doorway. The Broke Meals table remains retired.

## Privacy and boundaries

`AwaraGuest.tsx` holds the name and current scene only in React memory. Nothing
is written to cookies, localStorage, sessionStorage, URLs, analytics, or APIs.
The input intentionally has no `name` attribute. Names are required, trimmed,
length-limited and rendered as escaped React text. Refreshing clears the name.
This is a personal presentation doorway, not identity verification or a security
boundary around the already-public artist records. Public metadata and story
HTML remain in the static export, while the doorway hides the experience in UI.
The Gmail postbox receives only notes visitors explicitly send.

## Editing

- Name doorway: `src/components/refined/AwaraDoorway.tsx` and its stylesheet.
- Visit state: `src/components/refined/AwaraGuest.tsx`.
- Welcome, eye search and scenes: `src/components/refined/AwaraJourney.tsx`.
- Scene transitions and layout: `awara-journey.module.css`.
- Awara navigation: `AwaraNavigation.tsx`.
- Artist data, profiles and note page retain their existing sources.

Typography remains provisional until the user supplies their own.
