import { pageMetadata, projectSeo } from "@/lib/seo";
import type { Metadata } from "next";
import { Suspense } from "react";
import { permanentRedirect } from "next/navigation";
import { chapters } from "@/lib/content";
import { ProjectArticle } from "@/components/refined/ProjectArticle";
export function generateStaticParams(){return chapters.map(project=>({slug:project.slug}));}
export async function generateMetadata({params}:PageProps<"/chapters/[slug]">):Promise<Metadata>{const {slug}=await params;const p=chapters.find(p=>p.slug===slug);return p?pageMetadata(projectSeo(p)):{};}
export default function ProjectPage({params}:PageProps<"/chapters/[slug]">){return <Suspense fallback={<div className="ed-index-page"><p className="ed-label" role="status">OPENING PROJECT…</p></div>}><Project params={params}/></Suspense>}
async function Project({params}:Pick<PageProps<"/chapters/[slug]">,"params">){const {slug}=await params;if(slug==="what-the-land-knows")permanentRedirect("/research/pokkali-rice");if(slug==="elsewhere")permanentRedirect("/gatherings/elsewhere");return <ProjectArticle slug={slug}/>;}

export const dynamicParams = false;
