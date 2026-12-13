"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SheetDivider from "./SheetDivider";
import { projects, type Project } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="wrap pb-24">
      <Reveal>
        <SheetDivider num="Sheet 03" title="Project Index" scale="Selected Work" />
      </Reveal>

      <div className="mt-9 grid gap-px bg-on-ink/10 border border-on-ink/10">
        {projects.map((project) => (
          <Reveal key={project.id}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      whileHover={reduced ? undefined : { x: 4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="bg-ink p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-[48px_minmax(0,1fr)] gap-4 sm:gap-7 hover:bg-brass/[.035] transition-colors"
    >
      <div className="font-mono text-[13px] text-on-ink-dim pt-1">{project.id}</div>
      <div className="min-w-0">
        {/* Thumbnail renders only when an image path is actually set in data/portfolio.ts.
            Same markup path for every project — no bespoke placeholder per card. */}
        {project.image && (
          <div className="mb-4.5 border border-on-ink/20 bg-ink-deep aspect-video max-w-[560px] overflow-hidden relative">
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              className="object-contain"
              sizes="(max-width: 640px) 100vw, 560px"
            />
          </div>
        )}

        <div className="font-serif font-semibold text-xl sm:text-2xl flex items-baseline gap-x-3.5 gap-y-1.5 flex-wrap [overflow-wrap:anywhere]">
          {project.name}
          <a
            href={project.linkHref}
            target="_blank"
            rel="noopener"
            className="font-mono text-[11px] tracking-wide uppercase text-brass border-b border-brass hover:text-brass-bright hover:border-brass-bright pb-px"
          >
            {project.linkLabel} ↗
          </a>
        </div>

        {project.description && (
          <p className="mt-2.5 text-[15.5px] leading-relaxed max-w-[68ch]">{project.description}</p>
        )}

        {project.highlights.length > 0 && (
          <ul className="mt-2.5 space-y-2 max-w-[68ch]">
            {project.highlights.map((h) => (
              <li key={h.label} className="text-[15.5px] leading-relaxed [overflow-wrap:anywhere]">
                <strong className="font-semibold">{h.label}:</strong> {h.value}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10.5px] tracking-wide text-on-ink-dim border border-on-ink/20 px-2.5 py-1 rounded-sm max-w-full [overflow-wrap:anywhere]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
