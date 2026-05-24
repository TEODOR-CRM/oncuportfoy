"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { FadeIn } from "./FadeIn";
import { Reveal } from "./Reveal";
import { projects, type Project, type ProjectAspect } from "@/lib/projects";

const LAYOUTS = [
  "col-span-12 md:col-span-7",
  "col-span-12 md:col-span-5 md:mt-32",
  "col-span-12 md:col-span-6 md:col-start-2",
  "col-span-12 md:col-span-5 md:col-start-8 md:mt-20",
  "col-span-12 md:col-span-5 md:mt-10",
  "col-span-12 md:col-span-6",
  "col-span-12 md:col-span-6 md:col-start-3 md:mt-20",
  "col-span-12 md:col-span-5 md:mt-8",
];

const ASPECTS: Record<ProjectAspect, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

export function Projects() {
  return (
    <section id="projeler" className="py-20 md:py-36 border-t border-border">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-14 md:mb-24">
          <div className="col-span-12 md:col-span-3">
            <FadeIn>
              <div className="text-[11px] uppercase tracking-[0.24em] text-muted mb-4">
                03 — Projeler
              </div>
            </FadeIn>
            <Reveal delay={0.05}>
              <h2 className="font-display text-[26px] md:text-[30px] leading-[1.05] tracking-tight">
                Seçilmiş
                <br />
                işler.
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-5">
            <Reveal delay={0.08}>
              <p
                className="font-display tracking-[-0.018em] leading-[1.15] text-fg/90"
                style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.5rem)" }}
              >
                On yedi yılda Türkiye'nin on iki ilinde tamamlanan
                işlerden bir kesit. Detay sayfaları yerine, yapının
                kendisi konuşsun.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 gap-y-16 md:gap-y-28">
          {projects.map((p, i) => (
            <div key={p.id} className={LAYOUTS[i % LAYOUTS.length]}>
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <motion.article
      ref={ref}
      className="group block"
      initial={reduce ? undefined : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className={`relative overflow-hidden bg-fg/5 ${ASPECTS[project.aspect]}`}
      >
        {/* Inner wrapper is taller than container; parallax shifts within overflow window */}
        <motion.div
          className="absolute -inset-y-[6%] inset-x-0"
          style={reduce ? undefined : { y }}
        >
          <Image
            src={project.imageUrl}
            alt={`${project.title} — ${project.location}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 720px"
            quality={88}
            className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]"
            priority={index < 2}
          />
        </motion.div>
        <div className="absolute top-4 left-4 z-10 text-[10px] uppercase tracking-[0.24em] text-bg/85 tabular-nums mix-blend-difference">
          {String(index + 1).padStart(2, "0")} ·{" "}
          {projects.length.toString().padStart(2, "0")}
        </div>
      </div>
      <div className="border-t border-border pt-4 md:pt-5 mt-5 flex items-baseline justify-between gap-6">
        <div>
          <h3 className="font-display text-xl md:text-2xl tracking-tight leading-[1.1] transition-colors duration-300 group-hover:text-accent">
            {project.title}
          </h3>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted mt-2 tabular-nums">
            {project.location} — {project.year}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-display text-base md:text-lg tabular-nums tracking-tight">
            {project.area}
          </div>
          <div className="text-[10px] uppercase tracking-[0.24em] text-muted mt-1">
            m²
          </div>
        </div>
      </div>
    </motion.article>
  );
}
