// Paint for each chapter's hand-painted enamel signboard. Design only: the facts
// (names, numbers, cities) still come from src/lib/content.ts.
//   board  – the enamel ground          ink    – the painted lettering
//   shade  – the signwriter's drop shade border – the double painted border
//   illo   – the painted drawing          illos  – which drawings (first that exists)
export type SignSkin = {
  board: string;
  ink: string;
  shade: string;
  border: string;
  illo: string;
  illos: string[];
  /** line-split painted title (defaults to the chapter name) */
  title?: string[];
  /** a word painted in italic serif after the title */
  script?: string;
};

export const signSkins: Record<string, SignSkin> = {
  tideline: { board: "#123C46", ink: "#F3F0EA", shade: "#2E6F78", border: "#F3F0EA", illo: "#5E9EA6", illos: ["fish", "waves"] },
  kulam: { board: "#1C1C1C", ink: "#FBF6E9", shade: "#B8322F", border: "#B8322F", illo: "#B8322F", illos: ["brass-lamp", "banana-leaf"], title: ["Francis", "Itty Cora,"], script: "tasted" },
  "broke-meals": { board: "#0D0D0F", ink: "#F2B632", shade: "#E0362C", border: "#F2B632", illo: "#E0362C", illos: ["chilli", "starburst"], title: ["Broke", "Meals"] },
  "what-the-land-knows": { board: "#3F5E2A", ink: "#FBF6E9", shade: "#5A1A12", border: "#0D0D0F", illo: "#9AA845", illos: ["pokkali-rice", "prawn"], title: ["What the", "Land Knows"] },
  elsewhere: { board: "#2F5BE0", ink: "#F2B632", shade: "#0D0D0F", border: "#F2B632", illo: "#F2B632", illos: ["brass-lamp", "marigold"] },
};

export const fallbackSkin = (field: string, ink: string, accent: string): SignSkin => ({
  board: field, ink, shade: accent, border: ink, illo: accent, illos: [],
});
