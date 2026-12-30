import { pageMetadata, projectSeo } from "@/lib/seo";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import { chapters } from "@/lib/content";
import { ProjectArticle } from "@/components/refined/ProjectArticle";
export function generateStaticParams() { return chapters.filter(p=>p.kind==="Gathering").map(p=>({slug:p.slug})); }
export async function generateMetadata({params}:PageProps<"/gatherings/[slug]">):Promise<Metadata> {const {slug}=await params;const p=chapters.find(p=>p.slug===slug&&p.kind==="Gathering");return p?pageMetadata(projectSeo(p)):{};}
export default function Gathering({params}:PageProps<"/gatherings/[slug]">){return <Suspense fallback={<div className="ed-index-page">Opening gathering…</div>}><Entry params={params}/></Suspense>}
async function Entry({params}:Pick<PageProps<"/gatherings/[slug]">,"params">){const {slug}=await params;if(!chapters.some(p=>p.slug===slug&&p.kind==="Gathering"))notFound();return <ProjectArticle slug={slug}/>;}

export const dynamicParams = false;
