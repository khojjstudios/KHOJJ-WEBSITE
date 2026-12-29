export const palettes = [
  {
    id: "signal",
    name: "Signal",
    short: "Vermilion / ink / warm white",
    primary: "#D02C20",
    ink: "#151513",
    paper: "#F4F2E8",
    spark: "#E0EF78",
    field: "#D9DDCC",
    fieldInk: "#233B2A",
    description:
      "Direct, graphic, and energetic. The closest to the red direction, with a warmer print-like base.",
    recommended: false,
  },
  {
    id: "archive",
    name: "Electric archive",
    short: "Cobalt / ink / acid yellow",
    primary: "#263DD9",
    ink: "#11111A",
    paper: "#F4F2E8",
    spark: "#DEEF77",
    field: "#DEEF77",
    fieldInk: "#1A2D62",
    description:
      "Our pick for Khojj: assertive and contemporary, with a colour identity of its own. Let photography carry the rest.",
    recommended: true,
  },
  {
    id: "wetland",
    name: "Field notes",
    short: "Forest / rice paper / chartreuse",
    primary: "#153D32",
    ink: "#10221B",
    paper: "#F1EEE3",
    spark: "#D9ED6A",
    field: "#D9ED6A",
    fieldInk: "#153D32",
    description:
      "More rooted in land, research, and materials. The electric yellow keeps it sharp and avoids a muted heritage look.",
    recommended: false,
  },
] as const;
export type PaletteId = (typeof palettes)[number]["id"];
