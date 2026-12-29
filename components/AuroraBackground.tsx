"use client";

import { Entering } from "./Entrance";
import { useContext, useEffect, useRef } from "react";

export default function AuroraBackground() {
  const entering = useContext(Entering);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || entering) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let visible = false;
    const updatePlayback = () => {
      if (!visible || document.hidden || reducedMotion.matches) {
        video.pause();
      } else {
        video.play().catch(() => {
          // Keep the theme background if autoplay is blocked.
        });
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      video.style.visibility = visible ? "visible" : "hidden";
      updatePlayback();
    }, { rootMargin: "-82px 0px 0px" }); // Exclude the sticky navigation bar.
    observer.observe(video.parentElement!);

    document.addEventListener(
      "visibilitychange",
      updatePlayback
    );

    reducedMotion.addEventListener(
      "change",
      updatePlayback
    );

    return () => {
      observer.disconnect();
      document.removeEventListener(
        "visibilitychange",
        updatePlayback
      );

      reducedMotion.removeEventListener(
        "change",
        updatePlayback
      );

      video.pause();
    };
  }, [entering]);

  return (
    <div className="aurora-background" aria-hidden="true">
      <video
        ref={videoRef}
        className="aurora-video"
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        tabIndex={-1}
      >
        <source src="/aurora.mp4" type="video/mp4" />
      </video>

      <div className="aurora-overlay" />
    </div>
  );
}
