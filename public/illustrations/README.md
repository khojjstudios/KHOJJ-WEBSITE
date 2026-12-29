# KHOJJ illustration library

These are hand-drawn SVGs in ink-pen and dry-brush line for the site redesign. They extend the Elsewhere single-line table drawings with pen hatching, slightly wobbly organic contours, and tapered brush strokes. Every drawing is one colour, painted with `currentColor`, so CSS sets the colour. None of them embed raster images, and each file is under 40 KB.

`index.html` is the contact sheet. It shows every file inlined, plus a few in brand colours: cobalt `#2F5BE0`, marigold `#F2B632`, tomato `#E0362C`, oxblood `#5A1A12` and ink `#0D0D0F` on paper `#F3F0EA`.

## Files

| File | viewBox | What it is |
| --- | --- | --- |
| `table-setting.svg` | 560×400 | Place setting seen from above: a plate of rice with curry leaves, a napkin and fork, knife, spoon, a ribbed tumbler, a marigold on the rim and stray petals. |
| `banana-leaf.svg` | 600×300 | Banana leaf with a double midrib, fine veins, hatching on both sides and torn edges. |
| `marigold.svg` | 400×450 | Frilled marigold in four petal rings with pen grooves, a stem and two pinnate leaves. |
| `brass-lamp.svg` | 360×430 | The Elsewhere puck lamp: glowing head, tapered brass stem and base, with rays, a dotted halo and sparkles. |
| `clay-cup.svg` | 360×380 | Kulhad of chai: thrown ridges, crosshatched tea, a shaded flank, a chipped rim and steam. |
| `steel-tiffin.svg` | 360×470 | Three-tier steel tiffin with a domed lid, clamp rods, brackets and a wrapped handle. |
| `pokkali-rice.svg` | 380×480 | Pokkali rice: three stalks with heavy drooping panicles, leaf blades and brackish water at the root. |
| `prawn.svg` | 460×360 | Curled prawn: segmented body, toothed rostrum, eye stalk, legs, swimmerets, fan tail and long antennae. |
| `fish.svg` | 520×260 | Mackerel (bangda) with wavy back stripes, finlets, a forked tail and belly hatching. |
| `waves.svg` | 400×100 | Tileable band of curling brush crests, a swell line and dashes. It repeats exactly every 400 units. |
| `chef-knife.svg` | 560×200 | Chef's knife: curved belly, hatched grind, bolster, riveted handle and a glint. |
| `pan-flame.svg` | 460×400 | Kadai of crosshatched curry on a high flame, with bits tossing up and a sooty belly. |
| `hand-holding-plate.svg` | 480×440 | A hand carrying a plate with the thumb over the rim. On the plate: a rolled dosa and a katori of chutney. |
| `starburst.svg` | 400×400 | Spiky solid sticker burst with a die-cut outline. Set type on top in a contrasting colour. |
| `asterisk.svg` | 400×400 | Heavy painted six-arm asterisk (✱) with ink spatter. |
| `arrow-scribble.svg` | 320×180 | Loopy dry-brush arrow pointing right. Flip it with `transform: scaleX(-1)`. |
| `underline-scribble.svg` | 600×70 | Two-pass dry-brush marker underline. |
| `circle-scribble.svg` | 420×220 | Loose, overshooting dry-brush oval for ringing a word. |
| `stamp-ring.svg` | 400×400 | Worn rubber-stamp ring reading `KHOJJ · IN SEARCH OF · NO FIXED ADDRESS ·` along a `textPath` in IBM Plex Mono, with a small eye in the middle. |
| `tape.svg` | 300×100 | Strip of masking tape with torn ends and a faint papery grain (filled shape). |
| `eye-doodle.svg` | 360×240 | Margin-doodle eye: brushed lids, flicked lashes, iris fibres and lid shadow. It is not the logo eye. |
| `chilli.svg` | 380×200 | Long green chilli with a crowned calyx, a hooked stem and a hatched underside. |
| `coconut.svg` | 440×320 | Husked coconut with fibres and three eyes, beside a cracked half. |
| `palm.svg` | 380×470 | Coconut palm: ringed trunk, nine fronds, a cluster of coconuts and a tuft of ground. |
| `auto-rickshaw.svg` | 520×360 | Auto-rickshaw in side view: black canvas bubble canopy with a fringe, one front wheel and speed lines. |

## Colouring

The drawings use `stroke="currentColor"` and `fill="currentColor"` only. There are two ways to colour them.

### 1. Inline SVG (recommended)

Inline the SVG markup, for example with an SVGR import or by pasting it, then set `color`:

```html
<span class="ill" style="color: var(--tomato)"><!-- contents of starburst.svg --></span>
```

```css
.ill svg { width: 100%; height: auto; display: block; }
```

Stroke widths are in viewBox units, so they scale with the drawing. A line drawing shown very small (under about 120px wide) gets fine. Use the heavier pieces at small sizes: starburst, asterisk, stamp-ring, eye-doodle.

The SVGs use these internal ids: `panflame-hide`, `stampring-path`, `stampring-wear`, `tape-grain` and `eyedoodle-clip`. They are unique across the set. Inlining the same file twice on a page is fine because the duplicates are identical.

### 2. CSS mask (no inlining)

Use the file as a mask and paint it with `background-color`:

```css
.ill-mask {
  background-color: var(--cobalt);
  -webkit-mask: url(/illustrations/marigold.svg) center / contain no-repeat;
          mask: url(/illustrations/marigold.svg) center / contain no-repeat;
  aspect-ratio: 400 / 450;   /* match the viewBox */
}
```

A tiling wave band:

```css
.wave-band {
  height: 50px;
  background-color: var(--paper);
  -webkit-mask: url(/illustrations/waves.svg) 0 0 / 200px 50px repeat-x;
          mask: url(/illustrations/waves.svg) 0 0 / 200px 50px repeat-x;
}
```

Masks must be served over http(s). They are fetched with CORS and do not work from `file://`.

A note on `stamp-ring.svg`: inline, its text uses the page's IBM Plex Mono. As an `<img>` or mask it can't reach page web fonts, so it falls back to the system monospace (Menlo or Consolas). `textLength` keeps the ring closed either way. If you need exact glyphs there, inline it or convert the text to outlines.

## Notes

- The drawings are pure vector: paths, one `textPath`, and small internal masks and clips for stamp wear, tape grain, the eye clip and hiding flames behind the kadai. There are no rasters or external references.
- Every file sets a `<title>` for accessibility. Add `aria-hidden="true"` where a drawing is decorative.
