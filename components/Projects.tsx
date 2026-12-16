"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { projects, type Project } from "@/data/portfolio";

function Details({ project }: { project: Project }) {
  return (
    <div className="detail">
      <h3>{project.name}</h3>
      {project.description && <p>{project.description}</p>}
      <div className="tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <details>
        <summary>Engineering details</summary>
        {project.highlights.map((item) => (
          <p key={item.label}>
            <strong>{item.label}</strong> {item.value}
          </p>
        ))}
      </details>
      <a
        className="pill primary"
        href={project.linkHref}
        target="_blank"
        rel="noopener"
      >
        {project.linkLabel} ↗
      </a>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);
  const gallery = projects.filter((p) => p.image);
  function step(delta: number) {
    setActive((i) => (i + delta + gallery.length) % gallery.length);
  }
  return (
    <section id="projects" className="wrap block-section">
      <div className="heading">
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="controls">
          <button aria-label="Previous project" onClick={() => step(-1)}>
            ←
          </button>
          <button aria-label="Next project" onClick={() => step(1)}>
            →
          </button>
        </div>
      </div>
      <div
        className="gallery"
        role="group"
        aria-label="Project gallery"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onPointerDown={(e) => {
          start.current = e.clientX;
          swiped.current = false;
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
        onPointerUp={(e) => {
          if (
            start.current !== null &&
            Math.abs(start.current - e.clientX) > 45
          ) {
            swiped.current = true;
            step(Math.sign(start.current - e.clientX));
          }
          start.current = null;
        }}
      >
        {gallery.map((p, i) => {
          const pos = ((i - active + gallery.length + 1) % gallery.length) - 1;
          return (
            <a
              href={p.linkHref}
              target="_blank"
              rel="noopener"
              draggable={false}
              className="slide"
              key={p.id}
              data-pos={pos}
              hidden={pos > 1}
              aria-label={`${p.name} — ${p.linkLabel} (opens in a new tab)`}
              aria-current={pos === 0 ? "true" : undefined}
              onClick={(e) => {
                if (swiped.current && e.detail !== 0) {
                  e.preventDefault();
                  return;
                }
                setActive(i);
              }}
              onPointerMove={(e) => {
                if (pos !== 0 || e.pointerType !== "mouse") return;
                const box = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--tilt",
                  ((e.clientX - box.left) / box.width - 0.5) * 12 + "deg",
                );
                e.currentTarget.style.setProperty(
                  "--pitch",
                  (0.5 - (e.clientY - box.top) / box.height) * 12 + "deg",
                );
              }}
              onPointerLeave={(e) => {
                e.currentTarget.removeAttribute("style");
              }}
            >
              <Image
                src={p.image!}
                alt=""
                fill
                sizes="(max-width: 700px) 85vw, 60vw"
                draggable={false}
              />
                            {pos === 0 && (
                <span className="pixels" aria-hidden="true">
                  {Array.from({ length: 72 }, (_, j) => (
                    <i
                      key={j}
                      style={{ animationDelay: ((j * 37) % 71) * 3 + "ms" }}
                    />
                  ))}
                </span>
              )}
            </a>
          );
        })}
      </div>
      <div className="picker">
        {gallery.map((p, i) => (
          <button
            key={p.id}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {p.name.split(/:| —/)[0]}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Details key={active} project={gallery[active]!} />
      </div>
      <div className="other">
        {projects
          .filter((p) => !p.image)
          .map((p) => (
            <Details project={p} key={p.id} />
          ))}
      </div>
    </section>
  );
}
