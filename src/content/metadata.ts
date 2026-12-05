import type { Metadata } from "next";
import { images, site, type ImageAsset } from "@/content/site";

export function pageMetadata(path: string, title: string, description = site.description, image: ImageAsset = images.hero): Metadata {
  const canonical = process.env.NEXT_PUBLIC_SITE_URL ? path : undefined;
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      title,
      description,
      siteName: site.name,
      url: canonical,
      images: [{ url: image.src, alt: image.alt }],
    },
  };
}
