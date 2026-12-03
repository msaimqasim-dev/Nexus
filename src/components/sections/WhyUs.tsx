"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { images, whyUs } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.max(0, Math.min(whyUs.values.length - 1, Math.floor(value * whyUs.values.length)));
    setActive((current) => current === next ? current : next);
  });

  return (
    <section id="why-nexus" ref={ref} className="values-section" aria-labelledby="values-title">
      <div className="values-intro">
        <div className="values-intro-inner">
          <Reveal><p className="label-text eyebrow is-inverse">{whyUs.eyebrow}</p></Reveal>
          <Reveal delay={0.05}><h2 id="values-title" className="heading is-xlarge">{whyUs.title}</h2></Reveal>
          <Reveal delay={0.1}><Button {...whyUs.button} /></Reveal>
        </div>
      </div>
      <div className="values-image-column" aria-hidden="true">
        <div className="values-image-stage">
          <AnimatePresence initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              <Picture image={images.values[active]} sizes="(min-width:1024px) 33vw, 45vw" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="values-cards">
        {whyUs.values.map((value, i) => (
          <div key={value.title}>
            <div className="value-card-mobile-image">
              <Picture image={images.values[i]} sizes="100vw" />
            </div>
            <Reveal className="value-card">
              <div className="value-card-top">
                <span className="label-text eyebrow">{value.label}</span>
                <span className="value-card-number">0{i + 1}</span>
              </div>
              <div>
                <h3 className="heading is-medium">{value.title}</h3>
                <p className="paragraph mt-4">{value.text}</p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
