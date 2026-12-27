import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Manrope, Space_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteMeta } from "@/lib/content";
import "./globals.css";
import "./fieldnotes-visuals.css";
import "./fieldnotes-home.css";
import "./fieldnotes-sections.css";
import "./fieldnotes-personal.css";
import "./fieldnotes-case-story.css";
import "./fieldnotes-case.css";
import "./fieldnotes-responsive.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-display", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-body", subsets: ["latin"] });
const ibmPlexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });
const fraunces = Fraunces({ variable: "--font-editorial", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: siteMeta.title,
  description: siteMeta.description,
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable} ${ibmPlexMono.variable} ${fraunces.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <noscript><style>{"@media(max-width:850px){.site-navigation{display:block;position:static;box-shadow:none}.site-header{height:auto;flex-wrap:wrap}.site-navigation ul{grid-template-columns:repeat(2,minmax(0,1fr))}.nav-toggle{display:none}}"}</style></noscript>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
