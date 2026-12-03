"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { images } from "@/content/site";
import { Picture } from "@/components/ui/Picture";

export function ImageSplit() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const leftY = useTransform(scrollYProgress, [0, 1], ["-3.5%", "3.5%"]);
  const rightY = useTransform(scrollYProgress, [0, 1], ["3.5%", "-3.5%"]);

  return (
    <section ref={ref} className="image-split" aria-label="Architecture and interior inspiration">
      {images.split.map((image, i) => (
        <div key={image.src} className="image-split-panel">
          <motion.div className="image-split-image" style={reduce || mobile ? undefined : { y: i === 0 ? leftY : rightY }}>
            <Picture image={image} sizes="(min-width:768px) 50vw, 100vw" />
          </motion.div>
        </div>
      ))}
    </section>
  );
}
