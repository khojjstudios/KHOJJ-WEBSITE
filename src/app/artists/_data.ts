// Presentation-only data for the /artists exhibition. Facts come from
// @/lib/content (artists + chapters); this file only adds how each artist
// hangs: which generative work, which frame, where on the salon wall.
import { artists, chapters, type Artist } from "@/lib/content";

export type ArtKind = "tide" | "riso" | "glyph" | "aperture" | "film";
export type FrameKind = "black" | "taped" | "float" | "oak" | "box";

export type Exhibit = Artist & {
  slug: string;
  /** plate numeral in the exhibition (I, II, …) */
  plate: string;
  /** two-digit room number */
  room: string;
  art: ArtKind;
  frame: FrameKind;
  /** title of the generated portrait (ours, not the artist's) */
  work: string;
  /** medium line for the wall label */
  medium: string;
  /** the art's own viewBox size */
  vw: number;
  vh: number;
  /** generative seed, from the name and number */
  seed: number;
  /** the bio split into hand-broken lines (falls back to the plain bio) */
  lines: string[];
  chapterSlug?: string;
  chapterNumber?: string;
  chapterCity?: string;
  /** salon wall position, in % of wall width (x, y, w) and a crooked tilt in degrees */
  hang: { x: number; y: number; w: number; r: number };
  /** the ink blot on the index card */
  blot: "k" | "eye";
};

// FNV-1a: a stable seed from the artist's name and number
export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type Hang = Omit<Exhibit, keyof Artist | "slug" | "seed" | "lines" | "chapterSlug" | "chapterNumber" | "chapterCity" | "plate" | "room"> & { lines: string[] };

// Keyed by handle so a reorder in content.ts can't mismatch them.
const hangs: Record<string, Hang> = {
  ashleymzach: {
    art: "tide", frame: "black", vw: 400, vh: 300,
    work: "Study for a Tideline",
    medium: "Generative ink lines on paper, seeded by name",
    hang: { x: 4.5, y: 6, w: 30, r: -0.8 },
    blot: "k",
    lines: ["Works across videography,", "photography and visual direction.", "Her personal projects focus on", "experimental storytelling:", "stories that often go untold."],
  },
  "the.idea.junkyard": {
    art: "riso", frame: "taped", vw: 300, vh: 400,
    work: "Too Broke to Be Boring, in Two Inks",
    medium: "Two-colour halftone on black stock, seeded by name",
    hang: { x: 57, y: 4.5, w: 19, r: 1.8 },
    blot: "eye",
    lines: ["Born in Udaipur and raised", "between sketchbooks and signboards.", "One of the first people", "to believe in Broke Meals.", "She designed its logo and identity."],
  },
  "oh.its.abhi": {
    art: "glyph", frame: "float", vw: 320, vh: 400,
    work: "Signal for 003",
    medium: "Monospace glyphs on screen black, seeded by name",
    hang: { x: 80.5, y: 10, w: 15, r: -0.6 },
    blot: "k",
    lines: ["Moves between design, technology,", "filmmaking, software and storytelling.", "Known to us since", "before Khojj was Khojj."],
  },
  "31.ooo": {
    art: "aperture", frame: "oak", vw: 400, vh: 400,
    work: "What the Light Knows",
    medium: "Aperture, wetland and rice, seeded by name",
    hang: { x: 9, y: 46, w: 21, r: 0.7 },
    blot: "eye",
    lines: ["Photographed What the Land Knows", "and the Pokkali archive:", "the dying crop", "and the people around it."],
  },
  abelfelton_: {
    art: "film", frame: "box", vw: 720, vh: 240,
    work: "Twenty-four Frames of Land",
    medium: "A strip that runs when you look at it, seeded by name",
    hang: { x: 36, y: 52, w: 37, r: -0.4 },
    blot: "k",
    lines: ["Shot the What the Land Knows //001 film", "about the people", "who grow our food."],
  },
};

const fallbackHang = (i: number): Hang => ({
  art: (["tide", "riso", "glyph", "aperture", "film"] as const)[i % 5],
  frame: "black", vw: 400, vh: 400,
  work: "Untitled", medium: "Generative, seeded by name",
  hang: { x: 6 + (i % 4) * 23, y: 6 + Math.floor(i / 4) * 40, w: 18, r: 0 },
  blot: "k", lines: [],
});

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export const exhibits: Exhibit[] = artists.map((a, i) => {
  const h = hangs[a.handle] ?? fallbackHang(i);
  const ch = chapters.find((c) => c.name === a.chapter);
  // keep the bio exact: only use the hand-broken lines if they still add up to it
  const lines = a.bio ? (h.lines.join(" ") === a.bio ? h.lines : [a.bio]) : [];
  return {
    ...a,
    ...h,
    lines,
    slug: slugify(a.name),
    plate: ROMAN[i] ?? String(i + 1),
    room: String(i + 1).padStart(2, "0"),
    seed: hash(`${a.number}|${a.name}`),
    chapterSlug: ch?.slug,
    chapterNumber: ch?.number,
    chapterCity: ch?.city,
  };
});

/** the open call frame on the salon wall */
export const openCall = { hang: { x: 79, y: 41, w: 17, r: 1.2 } };
/** the house eye roundel */
export const houseEye = { hang: { x: 40.5, y: 7, w: 11 } };
/** wall height, in % of wall width */
export const WALL_H = 82;

/** "Collaborated on" line for a label */
export const chapterLine = (e: Exhibit) =>
  [e.chapter, e.chapterNumber && !e.chapterNumber.startsWith(e.chapter?.toUpperCase() ?? "") ? e.chapterNumber : null, e.chapterCity].filter(Boolean).join(" · ");

export const instagram = (handle: string) => `https://www.instagram.com/${handle}/`;
