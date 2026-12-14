"use client";

import { useEffect, useRef, useState } from "react";

export default function Music() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [volume, setVolume] = useState(100);
  const previous = useRef(100);
  const gain = useRef<GainNode | null>(null);

  useEffect(
    () => () => {
      const context = gain.current?.context;
      if (context && context instanceof AudioContext) void context.close();
    },
    [],
  );

  function adjust(level: number) {
    const track = audio.current;
    if (!track) return;
    track.volume = level / 100;
    // Some mobile browsers reserve media element volume for hardware controls.
    if (
      !gain.current &&
      Math.abs(track.volume - level / 100) > 0.001 &&
      window.AudioContext
    ) {
      const context = new AudioContext();
      const node = context.createGain();
      context
        .createMediaElementSource(track)
        .connect(node)
        .connect(context.destination);
      gain.current = node;
    }
    if (gain.current) {
      track.volume = 1;
      gain.current.gain.setTargetAtTime(
        level / 100,
        gain.current.context.currentTime,
        0.01,
      );
    }
    track.muted = level === 0;
    if (level > 0) previous.current = level;
    setVolume(level);
  }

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
      const context = gain.current?.context;
      if (
        context &&
        context instanceof AudioContext &&
        context.state === "suspended"
      )
        void context.resume();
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
      <div className="music-controls">
        <button
          className="music-toggle"
          aria-label={label}
          title={label + " — Halo Theme"}
          onClick={toggle}
        >
          {playing ? "Ⅱ" : "♫"}
        </button>
        <button
          className="volume-toggle"
          aria-label="Music volume"
          title="Music volume"
          popoverTarget="volume-panel"
        >
          <Speaker silent={volume === 0} />
        </button>
        <div id="volume-panel" popover="auto">
          <button
            aria-label={volume ? "Mute music" : "Unmute music"}
            onClick={() => adjust(volume ? 0 : previous.current)}
          >
            <Speaker silent={volume === 0} />
          </button>
          <input
            type="range"
            min="0"
            max="100"
            aria-label="Volume"
            aria-valuetext={volume + "%"}
            value={volume}
            onChange={(event) => adjust(event.currentTarget.valueAsNumber)}
          />
          <span>{volume}%</span>
        </div>
      </div>
      {failed && (
        <span className="music-error" role="status">
          Music unavailable. Tap the note to retry.
        </span>
      )}
    </>
  );
}

function Speaker({ silent }: { silent: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 4 5.5 9H2v6h3.5l5.5 5Z" />
      <path
        d={
          silent
            ? "m16 9 6 6m0-6-6 6"
            : "M15 8a6 6 0 0 1 0 8M18 4a11 11 0 0 1 0 16"
        }
      />
    </svg>
  );
}
