# Awara: the personal eye journey

Awara opens with a required name doorway. Only that invitation is visible before
entry; the shared header, journey, artists, footer and note page sit behind the
doorway. The welcome then uses the actual visitor-entered name.

## Experience

- Enter a non-empty name. There is no anonymous bypass.
- The name form fades into “Welcome to Awara, [visitor’s name].”
- An eye-search field surrounds the welcome with What is Awara?, Why does Awara
  exist?, Be an Awara, and Who’s worked with Khojj? Keyboard, touch and reduced-motion visitors
  have direct question buttons. Come with us starts the guided order.
- Answers crossfade within one continuous scene; the background and guide stay
  in place. Back/next, topic controls and a motion toggle remain available.
- The story introduces a collective taking shape through Khojj, with the intention
  to change how creatives work together and how culture is experienced.
- Be an Awara offers two equally weighted ways in: Come along links to existing
  gatherings; Make with us links to project-specific open calls. There is no
  WhatsApp setup or community application form at present.
- `/awara/apply/` is closed between actual projects. When a complete brief opens,
  four short answers, contact/practice details and availability go privately to
  Khojj’s Gmail after explicit submission and consent. See `AWARA_APPLICATIONS.md`.
- Made together is the collaboration archive in the final scene. The user has
  confirmed all 17 listed people have worked with Khojj. Names are not an open
  WhatsApp/community member directory; unspecified roles and credits stay blank.
- Each scene keeps native nested scrolling (`data-lenis-prevent`) so the site’s
  page-level Lenis instance cannot swallow wheel, trackpad or touch scrolling.
- Change name returns to the doorway. The Broke Meals table remains retired.

## Privacy and boundaries

`AwaraGuest.tsx` holds the name and current scene only in React memory. Nothing
is automatically written to cookies, localStorage, sessionStorage, URLs, analytics, or APIs.
The input intentionally has no `name` attribute. Names are required, trimmed,
length-limited and rendered as escaped React text. Refreshing clears the name.
This is a personal presentation doorway, not identity verification or a security
boundary around the already-public artist records. Public metadata and story
HTML remain in the static export, while the doorway hides the experience in UI.
The welcome name can prefill the application’s editable name field. Contact
details and answers are sent only when the visitor explicitly submits a note
or application, with the application’s required privacy acknowledgement.

## Editing

- Name doorway: `src/components/refined/AwaraDoorway.tsx` and its stylesheet.
- Visit state: `src/components/refined/AwaraGuest.tsx`.
- Welcome, eye search and scenes: `src/components/refined/AwaraJourney.tsx`.
- Scene transitions and layout: `awara-journey.module.css`.
- Awara navigation: `AwaraNavigation.tsx`.
- Artist data, profiles and note page retain their existing sources.

The multilingual `AwaraWordmark` from the Khojj eye map now appears across the
doorway, navigation, welcome, scene headings, artist wall/cards, postbox heading
and footer. English, Hindi, Malayalam, Bengali and Tamil cycle in a stable space;
the motion toggle stops the cycle. Prose and navigation labels stay readable.
