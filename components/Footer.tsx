import Reveal from "./Reveal";
import { profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative z-[2] border-t border-on-ink/20 pt-16 pb-10">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">Sheet 06 · Contact</div>
        </Reveal>
        <Reveal>
          <h2 className="font-serif font-semibold text-[clamp(36px,6vw,62px)] leading-tight max-w-[16ch] mt-4">
            Let&rsquo;s build
            <br />
            something <em className="not-italic italic text-brass-bright">worth signing.</em>
          </h2>
        </Reveal>

        <Reveal>
          <div className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-7 border-t border-on-ink/10">
            <FooterItem label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <FooterItem label="Phone" value={profile.phone} href={`tel:${profile.phoneHref}`} />
            <FooterItem label="LinkedIn" value="charles-dsouza26 ↗" href={profile.linkedin} external />
            <FooterItem label="GitHub" value="Charles-Dsouza3 ↗" href={profile.github} external />
          </div>
        </Reveal>

        <div className="mt-12 flex flex-wrap justify-between gap-3 font-mono text-[11px] tracking-wide text-on-ink-dim">
          <span>
            © {year} {profile.name}, {profile.location.split(",").slice(0, 2).join(",")}
          </span>
          <span>· Built with Next.js, TypeScript &amp; Tailwind.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterItem({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <div className="min-w-0">
      <div className="font-mono text-[9.5px] tracking-widest uppercase text-on-ink-dim mb-2">{label}</div>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener" : undefined}
        className="font-mono text-[13px] [overflow-wrap:anywhere] hover:text-brass-bright transition-colors"
      >
        {value}
      </a>
    </div>
  );
}
