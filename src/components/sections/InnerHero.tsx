"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { ImageAsset } from "@/content/site";
import styles from "@/components/InnerPages.module.css";
import { HeroBackdrop, useHeroScroll } from "./HeroBackdrop";

type HeroLink = { href: string; label: string };

type InnerHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: ImageAsset;
  primary: HeroLink;
  secondary?: HeroLink;
};

export function InnerHero({ eyebrow, title, description, image, primary, secondary }: InnerHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { animateOnScroll, imageScale, titleY, titleOpacity } = useHeroScroll(ref);

  return (
    <section id="top" ref={ref} className={`hero ${styles.hero}`} aria-labelledby="page-title">
      <HeroBackdrop image={image} scale={animateOnScroll ? imageScale : undefined} />

      <div className={`hero-center ${styles.heroCenter}`}>
        <Reveal as="p" className="label-text hero-eyebrow" y={16}>{eyebrow}</Reveal>
        <motion.div className="hero-title-motion w-full" style={animateOnScroll ? { y: titleY, opacity: titleOpacity } : undefined}>
          <Reveal delay={0.08} y={28}>
            <h1 className={`heading is-home-hero hero-title ${styles.heroHeading}`} id="page-title">{title}</h1>
          </Reveal>
        </motion.div>
        <Reveal as="p" className="hero-description" delay={0.16} y={16}>{description}</Reveal>
        <Reveal className="hero-ctas" delay={0.23} y={16}>
          <Button {...primary} />
          {secondary && <Link href={secondary.href} className="text-link">{secondary.label}<ArrowIcon /></Link>}
        </Reveal>
      </div>
    </section>
  );
}
