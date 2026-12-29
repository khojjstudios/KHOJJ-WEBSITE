/** Add the artists' supplied work here. Only published entries appear publicly. */
export type ArtistWork = {
  id: string;
  title: string;
  artistHandle: string;
  medium: "Photography" | "Film" | "Design" | "Research" | "Other";
  kind: "image" | "video";
  src: string;
  alt: string;
  description: string;
  year?: string;
  poster?: string;
  published: boolean;
};
export const artistWorks: ArtistWork[] = [];
