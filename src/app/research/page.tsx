import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import type { Metadata } from "next";
import { inquiryCovers } from "@/lib/approved-media";
import { inquiries } from "@/lib/inquiries";
import { SelectionIndex } from "@/components/refined/SelectionIndex";
export const metadata: Metadata = pageMetadata(seoPages.research);
export default function Research() {
  return <div className="ed-index-page">
      <PageSchema page={seoPages.research} items={inquiries.map(item => ({ path: `/research/${item.slug}/`, title: item.title }))} />
    <header className="ed-section-heading"><span className="ed-label">01 / RESEARCH</span><h1>ONGOING<br />INQUIRIES.</h1><div className="ed-heading-context"><p>We explore what research can be, and how it can be experienced. An open index of questions, observations, and work in progress.</p><span className="ed-label">CHOOSE AN INQUIRY TO LOOK CLOSER ↘</span></div></header>
    <SelectionIndex label="The inquiry index" items={inquiries.map(item => ({id:item.slug,title:item.title,category:"Inquiry",summary:item.summary,href:`/research/${item.slug}`,status:item.stage,image:inquiryCovers[item.slug]}))} />
    <div className="ed-ongoing-note"><span className="ed-small-eye" aria-hidden="true" /><p>The inquiry stays open. New subjects, field notes, and documentation will join this index as the research develops.</p></div>
  </div>;
}
