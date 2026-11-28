import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chiraag Mutupuri — The Observatory",
  description:
    "AI / ML / Software Engineering — An interactive 3D portfolio experience.",
  openGraph: {
    title: "Chiraag Mutupuri — The Observatory",
    description: "AI / ML / Software Engineering portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0a0a] text-[#f5f0eb]">
        {children}
      </body>
    </html>
  );
}
