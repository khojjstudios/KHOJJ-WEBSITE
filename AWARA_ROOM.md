# Awara room study

The user requested a separate Awara world, then steered it toward the actual
Broke Meals supper set and asked to focus on the set while they supply typography
later. Do not treat the temporary display type as the final Awara identity.

The entrance is `/awara/`; `/artists/` and legacy profiles redirect into it.
Profiles and the note page retain the Awara shell.

## Reference

Based on the supplied `IMG_0684 2.JPG`, `IMG_1508.JPG`, and the Broke Meals
montage. The scene recreates the timber/slatted roof, terracotta lattice wall,
bamboo blinds, open terrace, long table and bench, cane chairs, brass lamps,
painted paper lanterns, bookshelf, fan, record player, and barrel. It is a
procedural interpretation, not a measured scan or a claim of exact reconstruction.

## Interaction

`BrokeMealsRoom.tsx` provides accessible HTML controls. Take a seat moves to the
head of the table; artist buttons or place cards move to a place and reveal a
profile link. Back to the room restores the overview. Regular scrolling and
normal cursor behaviour remain.

`broke-meals-scene.ts` loads Three.js only for this room. It renders on demand
and pauses while off-screen/backgrounded. Camera transitions respect the site
motion toggle. It disposes geometry, materials, textures, listeners and the GPU
context on exit. No audio, trackers, remote models or external runtime requests
are added. A provided terrace photo and HTML artist controls remain usable if
WebGL cannot load.

## Content and future work

Only the existing five approved artist records are used. Initials are used
instead of invented portraits. Artist work stays unpublished until supplied.
The note page uses the existing secured Gmail postbox and fixed recipient.
No new email credentials or providers were added.

Next: user-supplied typography, then refinements to the room’s materials and
framing as directed. No generated spray wordmark is used in this implementation.
