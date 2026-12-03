import Image from "next/image";
import { site } from "@/content/site";

const horizontalLogos = {
  dark: { src: "/images/logos/nexus-horizontal-dark.png", width: 1464, height: 647 },
  light: { src: "/images/logos/nexus-horizontal-light.png", width: 1515, height: 705 },
};

type BrandLogoProps = {
  background: keyof typeof horizontalLogos;
  sizes: string;
  decorative?: boolean;
};

export function BrandLogo({ background, sizes, decorative = false }: BrandLogoProps) {
  return (
    <Image
      {...horizontalLogos[background]}
      alt={decorative ? "" : site.name}
      sizes={sizes}
    />
  );
}

export function Brand() {
  return (
    <a href="#top" className="brand-lockup" aria-label={`${site.name} — back to top`}>
      <BrandLogo background="dark" sizes="(min-width: 1200px) 114px, 104px" decorative />
    </a>
  );
}
