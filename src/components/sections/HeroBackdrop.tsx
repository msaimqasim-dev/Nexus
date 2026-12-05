"use client";

import { useEffect, useState, type RefObject } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Picture } from "@/components/ui/Picture";
import type { ImageAsset } from "@/content/site";

export function useHeroScroll(target: RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion();
  const [parallaxEnabled, setParallaxEnabled] = useState(false);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end start"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 1, 0.78]);

  useEffect(() => {
    const touchLayout = window.matchMedia("(max-width: 767px), (hover: none) and (pointer: coarse)");
    const update = () => setParallaxEnabled(!touchLayout.matches);
    update();
    touchLayout.addEventListener("change", update);
    return () => touchLayout.removeEventListener("change", update);
  }, []);

  const animateOnScroll = parallaxEnabled && !reduce;
  return { reduce, animateOnScroll, imageScale, titleY, titleOpacity };
}

export function HeroBackdrop({ image, scale }: { image: ImageAsset; scale?: MotionValue<number> }) {
  return (
    <div className="hero-bg">
      <motion.div className="hero-bg-image" style={scale ? { scale } : undefined}>
        <Picture image={image} priority sizes="100vw" />
      </motion.div>
      <div className="hero-bg-shade" />
      <div className="hero-bg-gradient" />
    </div>
  );
}
