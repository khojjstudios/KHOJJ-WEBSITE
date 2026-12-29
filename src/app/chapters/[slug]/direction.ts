// Art direction for each chapter's tasting menu: which colour plate each course
// sits on, which drawings garnish it, and how the name is set. Design only. Every
// fact on the page still comes from src/lib/content.ts.

/** a colour plate: background, type, and the colour its drawings are painted in */
export type Plate = { bg: string; fg: string; art: string };

export type Direction = {
  /** name set as lines; text after a "~" is set in italic */
  name: string[];
  face: "display" | "sign";
  cover: Plate & { hero: string; second?: string; band?: string; secondArt?: string; bandArt?: string };
  story: Plate & { illo: string; drop: string };
  menu: Plate & { illo: string; second?: string };
  ticket: Plate & { tBg: string; tFg: string; stub: string; stubInk: string };
  table: Plate & { illos: string[]; accent: string };
  bill: Plate & { illo: string };
  /** two duotone inks for photographs: [shadows, highlights] */
  duo?: [string, string][];
  tape: { bg: string; fg: string };
};

export const directions: Record<string, Direction> = {
  tideline: {
    name: ["Tideline"],
    face: "display",
    cover: { bg: "#123C46", fg: "#F3F0EA", art: "#1D5560", hero: "fish", band: "waves", bandArt: "#F3F0EA" },
    story: { bg: "#2E6F78", fg: "#FBF6E9", art: "#25606A", illo: "coconut", drop: "#123C46" },
    menu: { bg: "#123C46", fg: "#F3F0EA", art: "#2E6F78", illo: "pokkali-rice", second: "clay-cup" },
    ticket: { bg: "#0D0D0F", fg: "#F3F0EA", art: "#123C46", tBg: "#F3F0EA", tFg: "#0D0D0F", stub: "#123C46", stubInk: "#F3F0EA" },
    table: { bg: "#F3F0EA", fg: "#123C46", art: "#2E6F78", illos: ["waves", "hand-holding-plate", "coconut", "clay-cup", "palm"], accent: "#E0362C" },
    bill: { bg: "#2E6F78", fg: "#FBF6E9", art: "#25606A", illo: "palm" },
    tape: { bg: "#F3F0EA", fg: "#123C46" },
  },
  kulam: {
    name: ["Francis Itty", "Cora, ~tasted"],
    face: "display",
    cover: { bg: "#1C1C1C", fg: "#FBF6E9", art: "#B8322F", hero: "brass-lamp", second: "banana-leaf", secondArt: "#2E2A28" },
    story: { bg: "#B8322F", fg: "#FBF6E9", art: "#A62B28", illo: "table-setting", drop: "#1C1C1C" },
    menu: { bg: "#1C1C1C", fg: "#FBF6E9", art: "#B8322F", illo: "brass-lamp" },
    ticket: { bg: "#FBF6E9", fg: "#1C1C1C", art: "#E9DDCB", tBg: "#1C1C1C", tFg: "#FBF6E9", stub: "#B8322F", stubInk: "#FBF6E9" },
    table: { bg: "#1C1C1C", fg: "#FBF6E9", art: "#B8322F", illos: ["brass-lamp", "banana-leaf", "marigold"], accent: "#F2B632" },
    bill: { bg: "#B8322F", fg: "#FBF6E9", art: "#A62B28", illo: "banana-leaf" },
    tape: { bg: "#B8322F", fg: "#FBF6E9" },
  },
  "broke-meals": {
    name: ["Broke", "Meals"],
    face: "sign",
    cover: { bg: "#0D0D0F", fg: "#F2B632", art: "#E0362C", hero: "starburst", second: "chilli", band: "auto-rickshaw", secondArt: "#F2B632", bandArt: "#FBF6E9" },
    story: { bg: "#F2B632", fg: "#0D0D0F", art: "#E0362C", illo: "chef-knife", drop: "#E0362C" },
    menu: { bg: "#0D0D0F", fg: "#F2B632", art: "#E0362C", illo: "steel-tiffin" },
    ticket: { bg: "#E0362C", fg: "#0D0D0F", art: "#C92E25", tBg: "#0D0D0F", tFg: "#F2B632", stub: "#F2B632", stubInk: "#0D0D0F" },
    table: { bg: "#0D0D0F", fg: "#F2B632", art: "#E0362C", illos: ["starburst", "chef-knife", "steel-tiffin", "hand-holding-plate", "auto-rickshaw"], accent: "#FBF6E9" },
    bill: { bg: "#F2B632", fg: "#0D0D0F", art: "#E0A72A", illo: "steel-tiffin" },
    tape: { bg: "#E0362C", fg: "#0D0D0F" },
  },
  "what-the-land-knows": {
    name: ["What the land", "~knows"],
    face: "display",
    cover: { bg: "#0D0D0F", fg: "#FBF6E9", art: "#3F5E2A", hero: "pokkali-rice", second: "prawn", secondArt: "#9AA845" },
    story: { bg: "#3F5E2A", fg: "#FBF6E9", art: "#4A6B33", illo: "pokkali-rice", drop: "#9AA845" },
    menu: { bg: "#0D0D0F", fg: "#FBF6E9", art: "#3F5E2A", illo: "pokkali-rice" },
    ticket: { bg: "#5A1A12", fg: "#FBF6E9", art: "#4C150E", tBg: "#FBF6E9", tFg: "#0D0D0F", stub: "#3F5E2A", stubInk: "#FBF6E9" },
    table: { bg: "#0D0D0F", fg: "#FBF6E9", art: "#9AA845", illos: ["pokkali-rice", "prawn", "waves"], accent: "#9AA845" },
    bill: { bg: "#3F5E2A", fg: "#FBF6E9", art: "#4A6B33", illo: "prawn" },
    tape: { bg: "#9AA845", fg: "#0D0D0F" },
  },
  elsewhere: {
    name: ["Elsewhere"],
    face: "display",
    cover: { bg: "#2F5BE0", fg: "#FBF6E9", art: "#F2B632", hero: "table-setting", second: "brass-lamp", secondArt: "#FBF6E9" },
    story: { bg: "#F2B632", fg: "#0D0D0F", art: "#E5A824", illo: "banana-leaf", drop: "#2F5BE0" },
    menu: { bg: "#2F5BE0", fg: "#FBF6E9", art: "#F2B632", illo: "marigold" },
    ticket: { bg: "#FBF6E9", fg: "#0D0D0F", art: "#EFE6D2", tBg: "#2F5BE0", tFg: "#FBF6E9", stub: "#F2B632", stubInk: "#0D0D0F" },
    table: { bg: "#0D0D0F", fg: "#FBF6E9", art: "#F2B632", illos: ["brass-lamp", "marigold"], accent: "#F2B632" },
    bill: { bg: "#2F5BE0", fg: "#FBF6E9", art: "#3A66EA", illo: "marigold" },
    duo: [["#0D0D0F", "#F2B632"], ["#14286E", "#FBF6E9"], ["#0D0D0F", "#F7D27A"]],
    tape: { bg: "#F2B632", fg: "#0D0D0F" },
  },
};

export function directionFor(slug: string, c: { name: string; field?: string; skin: string; fieldInk?: string; skinInk: string; accent: string; accentInk: string; illo: string; illos: string[] }): Direction {
  const d = directions[slug];
  if (d) return d;
  const bg = c.field ?? c.skin, fg = c.fieldInk ?? c.skinInk;
  const [a = "asterisk", b] = c.illos;
  return {
    name: [c.name], face: "display",
    cover: { bg, fg, art: c.illo, hero: a, second: b },
    story: { bg: c.accent, fg: c.accentInk, art: bg, illo: b ?? a, drop: bg },
    menu: { bg, fg, art: c.illo, illo: a },
    ticket: { bg: "#0D0D0F", fg: "#FBF6E9", art: bg, tBg: "#FBF6E9", tFg: "#0D0D0F", stub: bg, stubInk: fg },
    table: { bg, fg, art: c.illo, illos: c.illos, accent: c.accent },
    bill: { bg: c.accent, fg: c.accentInk, art: bg, illo: a },
    tape: { bg: c.accent, fg: c.accentInk },
  };
}
