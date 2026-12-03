"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ImageAsset } from "@/content/site";
import { Picture } from "@/components/ui/Picture";

type Line = { text: string; imageAfter?: boolean };
type Props = { id?: string; lines: Line[]; image: ImageAsset; mobileText: string; variant?: "light" | "strong" };
const ease = [0.22, 1, 0.36, 1] as const;

/** The image occupies a reserved inline slot; only its mask expands on scroll. */
export function TypoTitles({ id, lines, image, mobileText, variant = "light" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 86%", "center 52%"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <div id={id} ref={ref} className={`typo-section ${variant === "strong" ? "is-strong" : ""}`}>
      <h2 className="typo-lines" aria-label={lines.map((line) => line.text).join(" ")}>
        {lines.map((line, i) => (
          <motion.span
            key={line.text}
            className="typo-line"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: reduce ? 0 : 0.68, ease, delay: reduce ? 0 : i * 0.06 }}
          >
            <span className="heading is-typo-title">{line.text}</span>
            {line.imageAfter && (
              <span className="typo-image-slot">
                <motion.span className="typo-image-inner" style={reduce ? undefined : { clipPath }}>
                  <motion.span className="absolute inset-0 block" style={reduce ? undefined : { scale }}>
                    <Picture image={image} sizes="(min-width:768px) 20vw, 90px" />
                  </motion.span>
                </motion.span>
              </span>
            )}
          </motion.span>
        ))}
      </h2>
      <p className="typo-mobile-caption">{mobileText}</p>
    </div>
  );
}
