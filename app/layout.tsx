import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope, Space_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-display", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-body", subsets: ["latin"] });
const ibmPlexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Chiraag Mutupuri — Form & Function",
  description:
    "Chiraag Mutupuri is a computer science undergraduate focused on artificial intelligence and machine learning, building thoughtful software with form and function.",
  openGraph: {
    title: "Chiraag Mutupuri — Form & Function",
    description: "Thoughtful software at the intersection of intelligence and interaction.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable} ${ibmPlexMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <noscript><style>{".site-navigation { display:block !important; } .nav-toggle { display:none !important; }"}</style></noscript>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
