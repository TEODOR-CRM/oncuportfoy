"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { FadeIn } from "./FadeIn";
import { Reveal } from "./Reveal";

const STATS = [
  {
    value: "17",
    unit: "yıl",
    caption: "süregelen deneyim — 2008'den bu yana",
  },
  {
    value: "84",
    unit: "proje",
    caption: "tamamlanmış iş — konuttan endüstriye",
  },
  {
    value: "230.000",
    unit: "m²",
    caption: "inşa edilmiş alan — toplam ayak izi",
  },
  {
    value: "12",
    unit: "il",
    caption: "operasyon coğrafyası — Türkiye genelinde",
  },
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

export function Stats() {
  return (
    <section className="py-20 md:py-36 border-t border-border">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-14 md:mb-24">
          <div className="col-span-12 md:col-span-3">
            <FadeIn>
              <div className="text-[11px] uppercase tracking-[0.24em] text-muted mb-4">
                04 — Sayılarla
              </div>
            </FadeIn>
            <Reveal delay={0.05}>
              <h2 className="font-display text-[26px] md:text-[30px] leading-[1.05] tracking-tight">
                Nicel
                <br />
                toplam.
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-5">
            <Reveal delay={0.08}>
              <p
                className="font-display tracking-[-0.018em] leading-[1.15] text-fg/90"
                style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.5rem)" }}
              >
                Bugüne kadar ürettiklerimizin sayısal özeti. Asıl ölçü
                ise her projede bıraktığımız işin niteliği.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="border-t border-border">
          {STATS.map((s, i) => (
            <StatRow key={s.value} stat={s} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

type Stat = (typeof STATS)[number];

function StatRow({ stat, index }: { stat: Stat; index: number }) {
  const reduce = useReducedMotion();

  // Single motion observer per row — no nested whileInView (which was causing
  // the giant numbers to stay clipped on mobile due to parent transform interaction).
  const variants: Variants = reduce
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 },
      };

  const numberVariants: Variants = reduce
    ? {
        hidden: { y: "0%" },
        visible: { y: "0%" },
      }
    : {
        hidden: { y: "100%" },
        visible: { y: "0%" },
      };

  return (
    <motion.li
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={variants}
      transition={{ duration: 0.9, ease, delay: index * 0.04 }}
      className="border-b border-border"
    >
      <div className="grid grid-cols-12 gap-x-4 md:gap-x-10 py-8 md:py-12 items-baseline">
        <div className="col-span-12 md:col-span-7 order-2 md:order-1">
          <div className="overflow-hidden mt-4 md:mt-0">
            <motion.div
              variants={numberVariants}
              transition={{
                duration: 1.1,
                ease,
                delay: index * 0.04 + 0.15,
              }}
              className="font-display tabular-nums tracking-[-0.045em] leading-[0.85]"
              style={{ fontSize: "clamp(4.5rem, 13.5vw, 11.5rem)" }}
            >
              {stat.value}
            </motion.div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-5 order-1 md:order-2 md:text-right flex md:flex-col gap-4 md:gap-3 items-baseline md:items-end justify-between md:justify-end">
          <div className="font-display text-2xl md:text-[32px] tracking-tight leading-tight">
            {stat.unit}
          </div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted tabular-nums">
            0{index + 1} / 04
          </div>
          <div className="hidden md:block text-[12px] text-muted leading-[1.55] max-w-[220px]">
            {stat.caption}
          </div>
        </div>
      </div>
      <div className="md:hidden pb-6 text-[12px] text-muted leading-[1.55]">
        {stat.caption}
      </div>
    </motion.li>
  );
}
