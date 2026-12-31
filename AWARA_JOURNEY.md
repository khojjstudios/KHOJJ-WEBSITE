# Awara: the welcome and story

Awara opens with a personal welcome, explains what it is and why it exists,
and introduces the artist community afterwards. The Broke Meals table/3D room
has been removed at the user’s request. The old room study remains in Git history.
Typography is provisional until the user supplies their own.

## The walk

1. Welcome: an optional first name, or enter without one.
2. What is Awara: artists, makers and curious minds around Khojj.
3. Why it exists: connection between practices, conversation and collaboration.
4. The people: actual artist records, profiles and an invitation to write.

Continue buttons, a small progress guide and a drawn path guide visitors without
locking scrolling or requiring a name. All public story text and artist links
are present in static HTML. Keyboard focus follows the continue buttons. The
existing motion setting switches smooth travel and path animation off.

## Name privacy

`AwaraGuest.tsx` holds the name only in React memory within the Awara layout.
It can greet visitors while they explore and return from a profile. Nothing is
written to cookies, localStorage, sessionStorage, URLs, analytics, or APIs.
The first-name input intentionally has no `name` attribute, so native form
submission cannot put it in a URL if JavaScript is unavailable. Names are optional,
length-limited and rendered as escaped React text. Refreshing clears the name.
The existing Gmail postbox only receives messages that visitors explicitly send.

## Editing

- Welcome and story: `src/components/refined/AwaraJourney.tsx`.
- Layout and motion: `src/components/refined/awara-journey.module.css`.
- Visit-only greeting: `src/components/refined/AwaraGuest.tsx`.
- Artist records and portraits: the existing approved data files.
- Profiles and note page: `src/app/awara/`.

The independent Awara navigation and legacy `/artists/` redirects remain.
