import Image from "next/image";
import Reveal from "./Reveal";
import SheetDivider from "./SheetDivider";
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="wrap pb-24">
      <Reveal>
        <SheetDivider num="Sheet 04" title="Specification Key" scale="Materials &amp; Tooling" />
      </Reveal>

      <Reveal>
        <div className="mt-9 overflow-hidden bg-paper text-on-paper border border-brass">
          <div className="hidden sm:grid grid-cols-[1fr_2fr] bg-paper-dim border-b border-on-paper/15">
            <div className="p-3 px-5 font-mono text-[10.5px] tracking-widest uppercase text-on-paper-dim border-r border-on-paper/15">
              Category
            </div>
            <div className="p-3 px-5 font-mono text-[10.5px] tracking-widest uppercase text-on-paper-dim">
              Components
            </div>
          </div>

          {skills.map((row, i) => (
            <div
              key={row.category}
              className={`grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] ${
                i < skills.length - 1 ? "border-b border-on-paper/15" : ""
              }`}
            >
              <div className="p-4.5 px-5 font-serif font-semibold text-[16.5px] sm:border-r border-b sm:border-b-0 border-on-paper/15 flex items-center">
                {row.category}
              </div>
              <div className="p-4.5 px-5 flex flex-wrap gap-x-5 gap-y-2 items-center">
                {row.items.map((item) =>
                  item.logo ? (
                    <span key={item.name} className="font-mono text-[13px] inline-flex items-center gap-1.5">
                      <Image src={item.logo} alt="" width={16} height={16} unoptimized className="grayscale-[15%]" />
                      {item.name}
                    </span>
                  ) : (
                    <span key={item.name} className="font-mono text-[13px] relative pl-3.5">
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-oxblood rotate-45" />
                      {item.name}
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
