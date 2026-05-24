"use client";

import { motion, useReducedMotion } from "framer-motion";

const TOKENS = [
  "Konut",
  "—",
  "Ticari",
  "—",
  "Endüstriyel",
  "—",
  "Restorasyon",
  "—",
  "Anahtar Teslim",
  "—",
  "Est. 2008",
  "—",
  "Eskişehir",
  "—",
] as const;

export function Marquee() {
  const reduce = useReducedMotion();
  const items = [...TOKENS, ...TOKENS, ...TOKENS];

  return (
    <section
      aria-hidden
      className="border-y border-border overflow-hidden bg-bg select-none"
    >
      <motion.div
        className="flex gap-10 md:gap-16 py-6 md:py-10 whitespace-nowrap will-change-transform"
        animate={reduce ? undefined : { x: ["0%", "-33.333%"] }}
        transition={
          reduce
            ? undefined
            : { duration: 22, ease: "linear", repeat: Infinity }
        }
      >
        {items.map((item, i) => (
          <span
            key={i}
            className={`font-display tracking-tight inline-flex items-center text-4xl md:text-5xl leading-none ${
              item === "—" ? "text-accent" : "text-fg"
            }`}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
