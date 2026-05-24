"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
};

/**
 * Editorial mask reveal — element is clipped from bottom up while it slides 12px.
 * Replaces generic fade-up; only used on standalone block elements (headings, paragraphs, images).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.05,
}: RevealProps) {
  const reduce = useReducedMotion();

  const variants: Variants = reduce
    ? {
        hidden: { clipPath: "inset(0% 0% 0% 0%)", y: 0 },
        visible: { clipPath: "inset(0% 0% 0% 0%)", y: 0 },
      }
    : {
        hidden: { clipPath: "inset(0% 0% 100% 0%)", y: 12 },
        visible: { clipPath: "inset(0% 0% 0% 0%)", y: 0 },
      };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={variants}
      transition={{ duration: 1.05, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Single-line mask reveal — element slides up from inside an `overflow:hidden` mask.
 * Use for words/lines inside a heading where each line wraps in its own RevealLine.
 */
export function RevealLine({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <span className={`block overflow-hidden ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: "110%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.15, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
