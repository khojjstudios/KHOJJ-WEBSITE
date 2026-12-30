import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import type { Metadata } from "next";
import { chapters } from "@/lib/content";
import { SelectionIndex } from "@/components/refined/SelectionIndex";
import { GatheringBrandInvite } from "@/components/refined/GatheringBrandInvite";
export const metadata: Metadata = pageMetadata(seoPages.gatherings);
export default function Gatherings(){return <>
      <PageSchema page={seoPages.gatherings} items={chapters.filter(item => item.kind === "Gathering").map(item => ({ path: `/gatherings/${item.slug}/`, title: item.name }))} />
<section className="ed-gathering-hero"><div className="ed-chapter-label"><span>03 / GATHERINGS</span><span>FOOD. ART. SPACE. STORYTELLING.</span></div><h1>CULTURE,<br/>IN COMPANY.</h1><div className="ed-hero-context"><p>Brand dinners and cultural gatherings.<br/>Ideas taking the form of shared experience.</p><a href="#work-with-us">CREATE A GATHERING WITH US ↗</a></div><div className="ed-hero-photo ed-photo-slot" role="img" aria-label="A space for the next gathering’s photographs"><span className="ed-label">GATHERINGS / THE PHOTO ESSAY</span><span className="ed-photo-cross" aria-hidden="true">+</span><span className="ed-photo-dimensions">THE ROOM<br/>THE TABLE<br/>THE PEOPLE</span><span className="ed-label ed-slot-note">NEW PHOTOGRAPHS COMING SOON</span></div><a className="ed-photo-scroll ed-label" href="#gathering-index">CHOOSE A GATHERING ↓</a></section>
<div id="gathering-index" className="ed-gathering-index"><SelectionIndex label="The gatherings index" searchable={false} items={chapters.filter(item=>item.kind==="Gathering").map(item=>({id:item.slug,title:item.name,category:"Gathering",summary:item.summary,href:`/gatherings/${item.slug}`}))}/></div><GatheringBrandInvite/></>;}
