"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { images, showcase } from "@/content/site";
import { ArrowIcon } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";

type Swipe = {
  pointerId: number;
  x: number;
  y: number;
  offset: number;
  horizontal: boolean;
};

/** Pinned horizontal showcase. Travel = rendered track width − viewport width, so the last panel lands flush. */
export function SolutionsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const swipeRef = useRef<Swipe | null>(null);
  const [metrics, setMetrics] = useState({ travel: 0, viewport: 0 });
  const [touchCarousel, setTouchCarousel] = useState(false);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const touchX = useMotionValue(0);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px), (hover: none) and (pointer: coarse)");
    const measure = () => {
      setTouchCarousel(media.matches);
      if (media.matches || reduce || !trackRef.current || !stickyRef.current) return;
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
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -metrics.travel]);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (metrics.travel > 0 && !touchCarousel && !reduce) {
      setActive(Math.min(showcase.length - 1, Math.floor(progress * showcase.length)));
    }
  });
  const onTrackScroll = () => {
    if (touchCarousel || !reduce || !trackRef.current) return;
    const panel = trackRef.current.querySelector<HTMLElement>(".showcase-panel");
    if (!panel) return;
    const gap = parseFloat(getComputedStyle(trackRef.current).columnGap) || 0;
    setActive(Math.min(showcase.length - 1, Math.round(trackRef.current.scrollLeft / (panel.offsetWidth + gap))));
  };
  const isStatic = touchCarousel || reduce;

  const showPanel = useCallback((track: HTMLDivElement, index: number) => {
    const panel = track.children.item(index);
    if (!(panel instanceof HTMLElement) || !stickyRef.current) return;
    const limit = Math.max(0, track.offsetWidth - stickyRef.current.clientWidth);
    const offset = panel.offsetLeft + (panel.offsetWidth - stickyRef.current.clientWidth) / 2;
    touchX.set(-Math.min(limit, Math.max(0, offset)));
    setActive(index);
  }, [touchX]);

  useEffect(() => {
    if (!touchCarousel || !trackRef.current || !stickyRef.current) return;
    const track = trackRef.current;
    const viewport = stickyRef.current;
    const observer = new ResizeObserver(() => showPanel(track, active));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [touchCarousel, active, showPanel]);

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (!touchCarousel || event.button !== 0 || !event.isPrimary) return;
    swipeRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      offset: touchX.get(),
      horizontal: false,
    };
  }

  function moveSwipe(event: PointerEvent<HTMLDivElement>) {
    const swipe = swipeRef.current;
    if (!swipe || swipe.pointerId !== event.pointerId) return;
    const track = event.currentTarget;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;

    // Leave vertical and nearly diagonal gestures to the browser.
    if (!swipe.horizontal) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      if (Math.abs(dx) <= Math.abs(dy)) {
        swipeRef.current = null;
        return;
      }
      swipe.horizontal = true;
      track.dataset.swiping = "true";
      track.setPointerCapture(event.pointerId);
    }

    const limit = Math.max(0, track.offsetWidth - (stickyRef.current?.clientWidth ?? track.offsetWidth));
    touchX.set(Math.max(-limit, Math.min(0, swipe.offset + dx)));
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.type === "lostpointercapture" && event.target !== event.currentTarget) return;
    const swipe = swipeRef.current;
    if (!swipe || swipe.pointerId !== event.pointerId) return;
    swipeRef.current = null;
    if (!swipe.horizontal) return;

    const track = event.currentTarget;
    delete track.dataset.swiping;
    if (event.type !== "pointerup") {
      showPanel(track, active);
      return;
    }

    const panel = track.querySelector<HTMLElement>(".showcase-panel");
    if (!panel) return;
    const step = panel.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
    const displacement = swipe.x - event.clientX;
    const panels = Math.abs(displacement) >= step * 0.15
      ? Math.max(1, Math.round(Math.abs(displacement) / step))
      : 0;
    const destination = active + Math.sign(displacement) * panels;
    showPanel(track, Math.min(showcase.length - 1, Math.max(0, destination)));
  }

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
          data-lenis-prevent-horizontal={reduce && !touchCarousel ? "true" : undefined}
          onScroll={onTrackScroll}
          onPointerDown={startSwipe}
          onPointerMove={moveSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={endSwipe}
          onLostPointerCapture={endSwipe}
          style={touchCarousel ? { x: touchX } : reduce ? undefined : { x }}
        >
          {showcase.map((item, i) => (
            <article key={item.title} className="showcase-panel" onFocus={(event) => {
              if (touchCarousel && trackRef.current && event.target.matches(":focus-visible")) showPanel(trackRef.current, i);
            }}>
              <div className="showcase-media img-hover-zoom">
                <Picture image={images.showcase[i]} sizes="(min-width:768px) 52vw, 90vw" draggable={false} />
                <span className="showcase-photo-number label-text">0{i + 1}</span>
              </div>
              <div className="showcase-copy">
                <p className="label-text eyebrow">PROPERTY / 0{i + 1}</p>
                <h3 className="heading is-xlarge">{item.title}</h3>
                <p className="paragraph">{item.text}</p>
                <Link href={item.href} className="text-link" draggable={false}>
                  {item.cta} <ArrowIcon />
                </Link>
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
