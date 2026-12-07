import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

const body = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  weight: "300 600",
  variable: "--font-body",
  display: "swap",
});
const display = localFont({ src: "./fonts/instrument-serif.woff2", weight: "400", variable: "--font-display", display: "swap", adjustFontFallback: "Times New Roman" });
const label = localFont({ src: "./fonts/sono.woff2", weight: "300 500", variable: "--font-label", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${site.name} | ${site.slogan}`,
  description: site.description,
  icons: { icon: { url: "/favicon.png", sizes: "64x64", type: "image/png" } },
};

export const viewport: Viewport = { themeColor: "#101010" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${label.variable}`}>
      <body>
        <SmoothScroll>
          <main>
            <Nav />
            {children}
            <Footer />
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
