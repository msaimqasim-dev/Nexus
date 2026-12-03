import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Instrument_Serif, Sono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { images, site } from "@/content/site";
import "./globals.css";

const body = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});
const display = Instrument_Serif({ subsets: ["latin"], weight: ["400"], variable: "--font-display", display: "swap" });
const label = Sono({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-label", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${site.name} | ${site.slogan}`,
  description: site.description,
  icons: { icon: { url: "/favicon.png", sizes: "64x64", type: "image/png" } },
  openGraph: {
    type: "website",
    title: `${site.name} | ${site.slogan}`,
    description: site.description,
    images: [{ url: images.hero.src, width: 1200, height: 630, alt: images.hero.alt }],
  },
};

export const viewport: Viewport = { themeColor: "#101010" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${label.variable}`}>
      <body>{<SmoothScroll>{children}</SmoothScroll>}</body>
    </html>
  );
}
