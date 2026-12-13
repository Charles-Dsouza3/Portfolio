"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="relative min-h-[100svh] flex flex-col justify-center pt-16 wrap">
      <motion.div
        className="grid gap-14 py-20 pb-16"
        variants={reduced ? undefined : container}
        initial={reduced ? undefined : "hidden"}
        animate={reduced ? undefined : "show"}
      >
        <div className="min-w-0">
          <motion.div className="eyebrow" variants={reduced ? undefined : item}>
            Sheet 00 · Cover
          </motion.div>
          <motion.h1
            className="font-serif font-semibold text-[clamp(48px,9vw,104px)] leading-[0.98] tracking-tight max-w-[14ch] mt-4"
            variants={reduced ? undefined : item}
          >
            {profile.firstName}
            <br />
            <em className="not-italic font-normal italic text-brass-bright">{profile.lastName}</em>
          </motion.h1>
          <motion.p
            className="font-mono text-sm tracking-wide text-on-ink-dim max-w-[52ch] mt-5"
            variants={reduced ? undefined : item}
          >
            {profile.role.split(",")[0]},{" "}
            <strong className="font-medium text-brass-bright">{profile.role.split(",")[1]}</strong>
          </motion.p>
          <motion.p
            className="text-lg leading-relaxed max-w-[56ch] mt-6"
            variants={reduced ? undefined : item}
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
            variants={reduced ? undefined : item}
          >
            <motion.a
              href="#projects"
              whileHover={reduced ? undefined : { y: -3 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className="font-mono text-xs tracking-wider uppercase px-6 py-3.5 rounded-sm bg-brass text-ink-deep font-semibold inline-flex items-center justify-center gap-2.5 hover:bg-brass-bright transition-colors"
            >
              View Projects
            </motion.a>
            <motion.a
              href={profile.resumeHref}
              target="_blank"
              rel="noopener"
              whileHover={reduced ? undefined : { y: -3 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className="font-mono text-xs tracking-wider uppercase px-6 py-3.5 rounded-sm border border-on-ink/20 inline-flex items-center justify-center gap-2.5 hover:border-brass hover:text-brass-bright transition-colors"
            >
              View Resume
            </motion.a>
            <motion.a
              href={`mailto:${profile.email}`}
              whileHover={reduced ? undefined : { y: -3 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className="font-mono text-xs tracking-wider uppercase px-6 py-3.5 rounded-sm border border-on-ink/20 inline-flex items-center justify-center gap-2.5 hover:border-brass hover:text-brass-bright transition-colors"
            >
              Get in Touch
            </motion.a>
          </motion.div>

          <motion.div
            className="mt-8 grid max-w-[520px] grid-cols-1 border border-on-ink/20 bg-on-ink/[.02] sm:grid-cols-2"
            variants={reduced ? undefined : item}
          >
            <TitleCell label="Location" value={profile.location} className="border-b sm:border-r" />
            <TitleCell label="Discipline" value={profile.discipline} className="border-b" />
            <TitleCell
              label="Email"
              value={<a href={`mailto:${profile.email}`}>{profile.email}</a>}
              className="border-b sm:border-r"
            />
            <TitleCell
              label="Phone"
              value={<a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>}
              className="border-b"
            />
            <TitleCell
              label="References"
              className="sm:col-span-2"
              value={
                <>
                  <a href={profile.linkedin} target="_blank" rel="noopener" className="hover:text-brass-bright">
                    LinkedIn ↗
                  </a>
                  <span className="mx-2">·</span>
                  <a href={profile.github} target="_blank" rel="noopener" className="hover:text-brass-bright">
                    GitHub ↗
                  </a>
                </>
              }
            />
          </motion.div>
        </div>
      </motion.div>

      <div className="hidden sm:flex absolute bottom-9 left-5 sm:left-8 font-mono text-[10.5px] tracking-widest text-on-ink-dim items-center gap-2.5">
        <span className="w-px h-8 bg-gradient-to-b from-brass to-transparent animate-pulse" aria-hidden="true" />
        SCROLL
      </div>
    </section>
  );
}

function TitleCell({
  label,
  value,
  className = "",
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
}) {
  // One column on phones (each cell gets a bottom border), two columns from sm
  // up. min-w-0 plus overflow-wrap lets a long value, like the email address,
  // wrap inside its cell instead of pushing the page wider.
  return (
    <div className={`min-w-0 border-on-ink/20 p-3.5 px-4 ${className}`}>
      <div className="mb-1 font-mono text-[9.5px] uppercase tracking-widest text-on-ink-dim">{label}</div>
      <div className="font-mono text-[12.5px] [overflow-wrap:anywhere] [&_a:hover]:text-brass-bright">{value}</div>
    </div>
  );
}
