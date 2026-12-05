"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { consultation } from "@/content/site";

/**
 * Numbered FAQ accordion. Content lives in `consultation.faqs`.
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <div className="faq-list">
      {consultation.faqs.map((faq, i) => {
        const expanded = open === i;
        return (
          <div key={faq.question} className="faq-item">
            <button
              type="button"
              className="faq-question"
              aria-expanded={expanded}
              id={`${id}-question-${i}`}
              aria-controls={`${id}-answer-${i}`}
              onClick={() => setOpen(expanded ? null : i)}
            >
              <span className="label-text">0{i + 1}</span>
              <span className="faq-question-text">{faq.question}</span>
              <span className="faq-plus" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1V9M1 5H9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
              </span>
            </button>
            <div id={`${id}-answer-${i}`} role="region" aria-labelledby={`${id}-question-${i}`} aria-hidden={!expanded}>
              <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  key="answer"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="faq-answer">{faq.answer}</p>
                </motion.div>
              )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
