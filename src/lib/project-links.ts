/** Route lookup shared by server pages and interactive client indexes. */
export const chapterHref = (slug: string) =>
  slug === "what-the-land-knows" ? "/research/pokkali-rice" : slug === "elsewhere" ? "/gatherings/elsewhere" : `/chapters/${slug}`;
