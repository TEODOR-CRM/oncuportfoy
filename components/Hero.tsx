"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { RevealLine } from "./Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Negative Y = image drifts upward as you scroll down (classic parallax).
  // Image container is 120% tall so it stays covering the section.
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.6]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-fg text-bg"
      aria-label="Öncü İnşaat hero"
    >
      {/* Image layer with parallax + Ken Burns — mobile portrait / desktop landscape */}
      <motion.div
        className="absolute inset-0"
        style={{ y: reduce ? "0%" : parallaxY }}
      >
        <motion.div
          className="relative h-[120%] w-full"
          initial={reduce ? undefined : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease }}
        >
          {/* Mobile: portrait 9:16 crop, optimized for vertical viewports */}
          <Image
            src="/hero-mobile.jpg"
            alt="Mavi saat alacasında Anadolu modernist betonarme yapı"
            fill
            priority
            sizes="100vw"
            quality={88}
            className="object-cover md:hidden"
          />
          {/* Desktop: landscape 16:9 wide composition */}
          <Image
            src="/hero.jpg"
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover hidden md:block"
          />
        </motion.div>
      </motion.div>

      {/* Functional scrim for text legibility — concentrated at bottom */}
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: overlayOpacity }}
      >
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-fg/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-fg/75 via-fg/15 to-transparent" />
      </motion.div>

      {/* Top edge — caption rail */}
      <div className="relative z-10 pt-20 md:pt-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 flex justify-between items-center">
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
            className="flex items-center gap-4 text-[11px] uppercase tracking-[0.24em] text-bg/85"
          >
            <span
              aria-hidden
              className="block w-10 h-px bg-bg/55"
            />
            <span>001 · Hero</span>
          </motion.div>
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
            className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-bg/85"
          >
            <span>Est. 2008</span>
            <span className="text-accent">·</span>
            <span>Eskişehir</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom — massive title + meta + scroll */}
      <div className="absolute inset-x-0 bottom-0 z-10 pb-8 md:pb-14">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-6 md:gap-10 items-end">
            <div className="col-span-12 md:col-span-9">
              <h1
                className="font-display font-light text-bg tracking-[-0.025em] leading-[0.92]"
                style={{ fontSize: "clamp(2.875rem, 8.4vw, 9rem)" }}
              >
                <RevealLine delay={0.18}>Yapılan her şey,</RevealLine>
                <RevealLine delay={0.32}>bir gün ayakta</RevealLine>
                <RevealLine delay={0.46}>
                  <span>
                    kalandır
                    <span className="text-accent">.</span>
                  </span>
                </RevealLine>
              </h1>
            </div>

            <div className="col-span-12 md:col-span-3 md:text-right">
              <motion.div
                initial={reduce ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease, delay: 0.85 }}
                className="text-bg/85 text-sm leading-[1.65] md:max-w-[200px] md:ml-auto"
              >
                <div className="text-[11px] uppercase tracking-[0.24em] mb-3 text-bg/55">
                  Künye
                </div>
                Kurumsal müteahhitlik.
                <br />
                Konuttan endüstriyel
                <br />
                yapılara anahtar teslim.
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease, delay: 1.1 }}
            className="mt-8 md:mt-14 pt-4 md:pt-6 border-t border-bg/25 flex justify-between items-end gap-6 text-bg/85"
          >
            <Link
              href="#projeler"
              className="group inline-flex items-center gap-3 text-[11px] md:text-xs uppercase tracking-[0.24em]"
            >
              <motion.span
                className="text-accent text-base leading-none inline-block"
                animate={reduce ? undefined : { y: [0, 5, 0] }}
                transition={
                  reduce
                    ? undefined
                    : { duration: 2.2, ease: "easeInOut", repeat: Infinity }
                }
              >
                ↓
              </motion.span>
              <span className="border-b border-bg/45 pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent">
                Projelerimize bakın
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] tabular-nums">
              <span>İnşaat &amp; Müteahhitlik</span>
              <span
                className="block w-8 h-px bg-bg/30"
                aria-hidden
              />
              <span>Türkiye</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
