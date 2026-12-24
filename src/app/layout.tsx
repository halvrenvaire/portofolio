import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
import { profile } from "@/data/profile";
import { Navbar } from "@/components/layout/Navbar";
import { Splash } from "@/components/layout/Splash";
import { ScrollProgress } from "@/components/motion/ScrollMotion";
import { Footer } from "@/components/layout/Footer";
import { isPlaceholder } from "@/lib/utils";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

const name = isPlaceholder(profile.fullName) ? profile.shortName : profile.fullName;
const description = `${profile.positioning.join(" | ")}. ${profile.intro}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${name} — Portofolio ${profile.role}`,
    template: `%s — ${name}`,
  },
  description,
  openGraph: {
    type: "website",
    title: `${name} — Portofolio ${profile.role}`,
    description,
    siteName: `Portofolio ${name}`,
    locale: "id_ID",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0B1730",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${manrope.variable} ${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Enable scroll-reveal hiding only when JS runs; undo it if the app fails to start. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js-reveal');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js-reveal')},2500);" +
              "try{if(sessionStorage.getItem('splash-seen'))document.documentElement.classList.add('splash-off')}catch(e){}" +
              "setTimeout(function(){if(!window.__splashDone){document.documentElement.classList.add('splash-off');document.documentElement.style.overflow=''}},6000);",
          }}
        />
        <noscript>
          <style>{".splash{display:none!important}"}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-clip">
        <Splash />
        <ScrollProgress />
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-navy-950 px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Lewati ke konten
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
