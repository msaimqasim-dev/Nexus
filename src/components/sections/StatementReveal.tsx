"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { statement } from "@/content/site";

function Word({ word, index, total, progress, reduced }: { word: string; index: number; total: number; progress: MotionValue<number>; reduced: boolean | null }) {
  const start = index / total * 0.83;
  const opacity = useTransform(progress, [start, Math.min(1, start + 0.14)], [0.56, 1]);
  const isGold = ["future", "legacy"].includes(word.toLowerCase().replace(/[^a-z]/g, ""));
  return (
    <span className={`statement-word ${isGold ? "is-gold" : ""}`}>
      <motion.span className="statement-word" style={reduced ? undefined : { opacity }}>{word}</motion.span>{" "}
    </span>
  );
}

export function StatementReveal() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 48%"] });
  const words = statement.split(" ");

  return (
    <section ref={ref} className="statement-section" aria-labelledby="statement-title">
      <h2 id="statement-title" className="heading is-2xlarge statement-heading">
        {words.map((word, i) => <Word key={`${i}-${word}`} word={word} index={i} total={words.length} progress={scrollYProgress} reduced={reduce} />)}
      </h2>
    </section>
  );
}
