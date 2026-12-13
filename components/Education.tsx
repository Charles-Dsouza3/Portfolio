import Reveal from "./Reveal";
import SheetDivider from "./SheetDivider";
import { education, community } from "@/data/portfolio";

export default function Education() {
  return (
    <section className="wrap pb-24">
      <Reveal>
        <SheetDivider num="Sheet 05" title="Education &amp; Community" scale="Education / Outreach" />
      </Reveal>
      <Reveal>
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-px bg-on-ink/10 border border-on-ink/10">
          <div className="bg-ink p-6 sm:p-7">
            <div className="font-mono text-xs text-brass mb-3.5">{education.dateLabel}</div>
            <h3 className="font-serif font-semibold text-xl mb-1.5">{education.school}</h3>
            <p className="text-[14.5px] leading-relaxed text-on-ink-dim">{education.degree}</p>
            <div className="inline-flex items-baseline gap-2 mt-3.5 font-mono">
              <span className="text-2xl font-semibold text-brass-bright">{education.cgpa}</span>
              <span className="text-[11px] text-on-ink-dim tracking-wide uppercase">{education.cgpaScale}</span>
            </div>
          </div>
          <div className="bg-ink p-6 sm:p-7">
            <div className="font-mono text-xs text-brass mb-3.5">{community.dateLabel}</div>
            <h3 className="font-serif font-semibold text-xl mb-1.5">{community.org}</h3>
            <p className="text-[14.5px] leading-relaxed text-on-ink-dim">{community.description}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
