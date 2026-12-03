"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { hero, images } from "@/content/site";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [parallaxEnabled, setParallaxEnabled] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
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

  return (
    <section id="top" ref={ref} className="hero" aria-label="Nexus Real Estate Partner">
      <div className="hero-bg">
        <motion.div className="hero-bg-image" style={animateOnScroll ? { scale: imageScale } : undefined}>
          <Picture image={images.hero} priority sizes="100vw" />
        </motion.div>
        <div className="hero-bg-shade" />
        <div className="hero-bg-gradient" />
      </div>

      <div className="hero-center">
        <motion.p
          className="label-text hero-eyebrow"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.55, ease, delay: reduce ? 0 : 0.12 }}
        >
          {hero.eyebrow}
        </motion.p>
        <motion.div style={animateOnScroll ? { y: titleY, opacity: titleOpacity } : undefined} className="hero-title-motion w-full">
          <h1 className="heading is-home-hero hero-title">
            {hero.lines.map((line, i) => (
              <span key={line} className="hero-title-line">
                <motion.span
                  initial={reduce ? false : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduce ? 0 : 0.76, ease, delay: reduce ? 0 : 0.19 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </motion.div>
        <motion.p
          className="hero-description"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.62, ease, delay: reduce ? 0 : 0.43 }}
        >
          {hero.description}
        </motion.p>
        <motion.div
          className="hero-ctas"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.62, ease, delay: reduce ? 0 : 0.52 }}
        >
          <Button {...hero.primaryCta} />
          <a href={hero.secondaryCta.href} className="text-link">
            {hero.secondaryCta.label} <ArrowIcon />
          </a>
        </motion.div>
      </div>

      <div className="hero-bottom">
        <div className="hero-categories">
          {hero.categories.map((category, i) => (
            <motion.a
              key={category.title}
              href={category.href}
              className="hero-category"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.62, ease, delay: reduce ? 0 : 0.64 + i * 0.08 }}
            >
              <span className="label-text hero-category-number">0{i + 1}</span>
              <div>
                <h3>{category.title}</h3>
                <p>{category.detail}</p>
              </div>
            </motion.a>
          ))}
        </div>
        <motion.div
          className="hero-bottom-note"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.6, ease, delay: reduce ? 0 : 0.72 }}
        >
          <p>{hero.note}</p>
          <span className="scroll-indicator" aria-hidden="true">
            <span className="label-text">Scroll to explore</span>
            <span className="line" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
