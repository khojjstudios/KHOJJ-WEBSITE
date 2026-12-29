import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionRoot } from "@/components/MotionRoot";
import { PalettePreview } from "@/components/refined/PalettePreview";
import { PageTransitions } from "@/components/motion/PageTransitions";
import { InlineScript } from "@/components/Bits";
import "./globals.css";
import "./refinement.css";
import "./editorial.css";

const studio = localFont({
  src: [
    { path: "./fonts/MonumentGrotesk-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/MonumentGrotesk-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-studio",
  display: "swap",
});
const mono = localFont({
  src: [{ path: "./fonts/IBMPlexMono-Regular.ttf", weight: "400", style: "normal" }],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fromkhojj.com"),
  title: {
    default: "KHOJJ: an independent cultural studio",
    template: "%s · KHOJJ",
  },
  description:
    "Khojj is an independent cultural studio connecting research, original projects, gatherings, and an artist collective. Born in India. Always in search.",
  openGraph: {
    title: "KHOJJ",
    description:
      "An independent cultural studio connecting research, original projects, gatherings, and an artist collective.",
    images: ["/brand/logo/khojj-lockup-horizontal-ink.png"],
  },
};

// Keep the first frame on the eye; scene progress follows native scroll.
const boot = `(function(){var d=document.documentElement;d.classList.add("js");try{d.dataset.motion=localStorage.getItem("khojj-motion")==="reduced"?"reduced":"full"}catch(e){d.dataset.motion="full"}if(/[?&]static=1/.test(location.search))d.classList.add("static");else if(location.pathname==="/"&&!location.hash)d.classList.add("eye-active");try{var p=new URLSearchParams(location.search).get("palette")||sessionStorage.getItem("khojj-palette-preview");if(["signal","archive","wetland"].indexOf(p)>-1){d.dataset.palette=p;sessionStorage.setItem("khojj-palette-preview",p)}}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-motion="full"
      className={`${studio.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={boot} />
      </head>
      <body>
        <a href="#main" className="sr-only skip-link">
          Skip to content
        </a>
        <PageTransitions>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MotionRoot />
          <PalettePreview />
        </PageTransitions>
      </body>
    </html>
  );
}
