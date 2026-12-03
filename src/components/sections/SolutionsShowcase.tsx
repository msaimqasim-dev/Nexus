"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { images, showcase } from "@/content/site";
import { ArrowIcon } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";

/** Pinned horizontal showcase. Travel = rendered track width − viewport width, so the last panel lands flush. */
export function SolutionsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState({ travel: 0, viewport: 0 });
  const [staticMode, setStaticMode] = useState(false);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)");
    const measure = () => {
      const disabled = media.matches;
      setStaticMode(disabled);
      if (disabled || !trackRef.current || !stickyRef.current) return;
      const travel = Math.max(0, trackRef.current.scrollWidth - stickyRef.current.clientWidth);
      const viewport = stickyRef.current.clientHeight;
      setMetrics((old) => old.travel === travel && old.viewport === viewport ? old : { travel, viewport });
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (stickyRef.current) observer.observe(stickyRef.current);
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -metrics.travel]);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!staticMode && !reduce) setActive(Math.min(showcase.length - 1, Math.floor(progress * showcase.length)));
  });
  const onTrackScroll = () => {
    if (!staticMode || !trackRef.current) return;
    const panel = trackRef.current.querySelector<HTMLElement>(".showcase-panel");
    if (!panel) return;
    const gap = parseFloat(getComputedStyle(trackRef.current).columnGap) || 0;
    setActive(Math.min(showcase.length - 1, Math.round(trackRef.current.scrollLeft / (panel.offsetWidth + gap))));
  };
  const isStatic = staticMode || reduce;

  return (
    <section
      id="properties"
      ref={sectionRef}
      className="showcase-section"
      aria-label="Explore property categories"
      style={{ height: isStatic ? "auto" : metrics.travel ? `${metrics.travel + metrics.viewport}px` : "calc(100svh + 220vw)" }}
    >
      <div ref={stickyRef} className="showcase-sticky">
        <motion.div
          ref={trackRef}
          className="showcase-track"
          data-lenis-prevent={isStatic ? "true" : undefined}
          onScroll={onTrackScroll}
          style={isStatic ? undefined : { x }}
        >
          {showcase.map((item, i) => (
            <article key={item.title} className="showcase-panel">
              <div className="showcase-media img-hover-zoom">
                <Picture image={images.showcase[i]} sizes="(min-width:768px) 52vw, 90vw" />
                <span className="showcase-photo-number label-text">0{i + 1}</span>
              </div>
              <div className="showcase-copy">
                <p className="label-text eyebrow">PROPERTY / 0{i + 1}</p>
                <h3 className="heading is-xlarge">{item.title}</h3>
                <p className="paragraph">{item.text}</p>
                <a href={item.href} className="text-link">
                  {item.cta} <ArrowIcon />
                </a>
              </div>
            </article>
          ))}
        </motion.div>
        <div className="showcase-progress" aria-hidden="true">
          <span className="label-text">0{active + 1} / 0{showcase.length}</span>
          <span className="showcase-progress-track"><motion.span className="showcase-progress-fill" style={{ scaleX: scrollYProgress }} /></span>
          <span className="label-text">Scroll to explore</span>
        </div>
        <div className="showcase-mobile-hint" aria-hidden="true">
          <span className="label-text">Swipe to explore</span>
          <span className="label-text">0{active + 1} / 0{showcase.length}</span>
        </div>
      </div>
    </section>
  );
}
