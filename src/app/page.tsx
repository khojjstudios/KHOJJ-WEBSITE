import { PageSchema } from "@/components/Seo";
import { pageMetadata, seoPages } from "@/lib/seo";
import { EyeEntrance } from "@/components/refined/EyeEntrance";
import { StudioNarrative } from "@/components/refined/StudioNarrative";
import { SearchMap } from "@/components/refined/SearchMap";
export const metadata = pageMetadata(seoPages.home);

export default function Home() {
  return <div className="ed-home"><PageSchema page={seoPages.home} /><EyeEntrance /><StudioNarrative /><SearchMap /></div>;
}
