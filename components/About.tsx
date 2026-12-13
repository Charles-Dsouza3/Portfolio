import Reveal from "./Reveal";
import SheetDivider from "./SheetDivider";
import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="wrap pb-24">
      <Reveal>
        <SheetDivider num="Sheet 01" title="Summary" scale="Scale · 1:1" />
      </Reveal>
      <Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-[200px_minmax(0,1fr)] gap-4 sm:gap-10 mt-9">
          <div className="font-mono text-[11px] tracking-widest uppercase text-on-ink-dim pt-1.5">
            Professional
            <br />
            Summary
          </div>
          <p className="text-[17px] sm:text-[19px] leading-relaxed max-w-[62ch]">{profile.summary}</p>
        </div>
      </Reveal>
    </section>
  );
}
