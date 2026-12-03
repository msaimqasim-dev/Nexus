import Image from "next/image";
import type { ImageAsset } from "@/content/site";

type PictureProps = {
  image: ImageAsset;
  priority?: boolean;
  className?: string;
  sizes: string;
  draggable?: boolean;
};

/** Local, licensed photography: next/image provides responsive srcsets and lazy loading. */
export function Picture({ image, priority = false, className = "", sizes, draggable }: PictureProps) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      priority={priority}
      sizes={sizes}
      draggable={draggable}
      className={`media-cover ${className}`.trim()}
      style={image.position ? { objectPosition: image.position } : undefined}
    />
  );
}
