"use client";
import { useState } from "react";
export default function Music() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="music-toggle"
        aria-label={open ? "Stop music and close player" : "Play music"}
        title="Halo Theme Song Original"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "×" : "♫"}
      </button>
      {open && (
        <aside aria-label="Music player" className="player">
          <div>
            <a
              href="https://www.youtube.com/watch?v=0jXTBAGv9ZQ"
              target="_blank"
              rel="noopener"
            >
              Halo Theme Song Original ↗
            </a>
            <button aria-label="Close player" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>
          <iframe
            title="Halo Theme Song Original"
            src="https://www.youtube-nocookie.com/embed/0jXTBAGv9ZQ?autoplay=1&playsinline=1"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </aside>
      )}
    </>
  );
}
