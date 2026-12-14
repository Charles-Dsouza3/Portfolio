"use client";

import { useRef, useState } from "react";

export default function Music() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggle() {
    const track = audio.current;
    if (!track) return;

    if (!track.paused) {
      track.pause();
      return;
    }

    if (track.error) track.load();
    setFailed(false);
    try {
      await track.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setFailed(true);
    }
  }

  const label = playing ? "Pause music" : "Play music";

  return (
    <>
      <audio
        ref={audio}
        src="/halo-theme.m4a"
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setFailed(true);
        }}
      />
      <button
        className="music-toggle"
        aria-label={label}
        title={label + " — Halo Theme"}
        onClick={toggle}
      >
        {playing ? "Ⅱ" : "♫"}
      </button>
      {failed && (
        <span className="music-error" role="status">
          Music unavailable. Tap the note to retry.
        </span>
      )}
    </>
  );
}
