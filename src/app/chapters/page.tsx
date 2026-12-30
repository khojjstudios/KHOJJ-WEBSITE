import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import type { Metadata } from "next";
import { chapters } from "@/lib/content";
import { SelectionIndex } from "@/components/refined/SelectionIndex";
export const metadata: Metadata = pageMetadata(seoPages.originals);
export default function Originals() {
  return <div className="ed-index-page">
      <PageSchema page={seoPages.originals} items={chapters.filter(item => item.kind === "Table").map(item => ({ path: `/chapters/${item.slug}/`, title: item.name }))} /><header className="ed-section-heading"><span className="ed-label">02 / ORIGINALS</span><h1>ORIGINAL<br />EXPLORATIONS.</h1><div className="ed-heading-context"><p>Independent projects at the intersection of food, culture, art, and design. Each one takes the form of what we seek to explore.</p><span className="ed-label">SELECT A PROJECT ↘</span></div></header><SelectionIndex label="The originals index" items={chapters.filter(item=>item.kind==="Table").map(item=>({id:item.slug,title:item.name,category:"Project",summary:item.summary,href:`/chapters/${item.slug}`}))}/></div>;
}
