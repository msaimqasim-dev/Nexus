"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "span" | "p" | "li";
} & Omit<HTMLMotionProps<"div">, "children">;

const ease = [0.22, 1, 0.36, 1] as const;

/** One-time entrance; CSS makes content visible before hydration for reduced motion. */
export function Reveal({ children, delay = 0, y = 22, className, as = "div", ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px 4% 0px" }}
      transition={{ duration: reduce ? 0 : 0.68, ease, delay: reduce ? 0 : delay }}
      className={`motion-reveal ${className ?? ""}`.trim()}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Controlled mask + scale-down that inherits positioning from its caller. */
export function ImageReveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`motion-image-reveal overflow-hidden ${className}`.trim()}
      initial={reduce ? false : { clipPath: "inset(0 0 18% 0)", opacity: 0.76 }}
      whileInView={{ clipPath: "inset(0 0 0 0)", opacity: 1 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px 4% 0px" }}
      transition={{ duration: reduce ? 0 : 0.88, ease, delay: reduce ? 0 : delay }}
    >
      <motion.div
        className="motion-image-reveal-content relative h-full w-full"
        initial={reduce ? false : { scale: 1.055 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: reduce ? 0 : 1, ease, delay: reduce ? 0 : delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
