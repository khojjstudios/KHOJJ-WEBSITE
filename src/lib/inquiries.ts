export type Inquiry = {
  slug: string; title: string; category: string; summary: string; stage: string;
  description: string; projectSlug?: string;
  /** Keep holding pages out of search until their documentation is ready. */
  searchIndexable?: boolean;
  notes: { id: string; title: string; body: string }[];
};
/** Add a record here to extend the index and generate its own inquiry page.
 * Ferments and cacao husk plastics are topics supplied by Khojj. No findings,
 * materials performance, dates, or unprovided collaborators are asserted. */
export const inquiries: Inquiry[] = [
  {
    slug: "pokkali-rice", title: "Pokkali rice", category: "Food, land & knowledge",
    summary: "An ongoing inquiry into Pokkali rice, the Kerala wetlands, and the people who carry the knowledge.",
    stage: "ONGOING INQUIRY", projectSlug: "what-the-land-knows",
    description: "The people, land, and knowledge around Pokkali rice in Kerala. Existing documentation under What the Land Knows brings together film, photography, and the voices of people connected to the practice.",
    notes: [],
  },
  {
    slug: "ferments", title: "Ferments", category: "Food & processes", searchIndexable: false,
    summary: "An ongoing inquiry into fermentation.", stage: "IN PROGRESS",
    description: "An active line of research within Khojj. Notes and documentation will be shared here as the inquiry develops.",
    notes: [],
  },
  {
    slug: "cacao-husk-plastics", title: "Cacao husk plastics", category: "Materials", searchIndexable: false,
    summary: "An ongoing inquiry into plastics made from cacao husk.", stage: "IN PROGRESS",
    description: "An active materials inquiry within Khojj, exploring plastics made from cacao husk. Research notes and documentation will be shared as the work takes shape.",
    notes: [],
  },
];
