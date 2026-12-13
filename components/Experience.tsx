import Reveal from "./Reveal";
import SheetDivider from "./SheetDivider";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="wrap pb-24">
      <Reveal>
        <SheetDivider num="Sheet 02" title="Field Record" scale="Experience" />
      </Reveal>
      <Reveal>
        <div className="mt-9 border-t border-on-ink/10">
          {experience.map((job) => (
            <div
              key={job.org}
              className="grid grid-cols-1 sm:grid-cols-[180px_minmax(0,1fr)] gap-2 sm:gap-8 py-8 border-b border-on-ink/10"
            >
              <div className="font-mono text-xs text-brass tracking-wide pt-1">{job.dateLabel}</div>
              <div>
                <div className="font-serif font-semibold text-xl sm:text-[23px] mb-1">{job.role}</div>
                <div className="font-mono text-[12.5px] text-on-ink-dim mb-4 [overflow-wrap:anywhere]">{job.org}</div>
                <ul className="space-y-2.5">
                  {job.bullets.map((b, i) => (
                    <li key={i} className="relative pl-5 text-[15.5px] leading-relaxed max-w-[66ch]">
                      <span className="absolute left-0 text-brass">-</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
