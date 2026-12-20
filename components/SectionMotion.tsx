"use client";

import { useEffect } from "react";
import "./sections.css";

const settle = "cubic-bezier(.22,.76,.22,1)";
const open = "cubic-bezier(.32,.08,.19,1)";
const spring = "cubic-bezier(.23,.85,.32,1.06)";

// Triggers always belong to content, never to a sky, chapter or video.
// Let every sequence finish even when the visitor stops mid-scroll.
function compose(group: HTMLElement, direction: number, compact: boolean) {
  const tracks: Animation[] = [];
  const distance = compact ? 18 : 36;
  const rise = direction * (compact ? 12 : 20);
  const speed = compact ? .84 : 1;
  const id = "content-" + group.closest("[id]")?.id;
  const parts = (selector: string) =>
    Array.from(group.querySelectorAll<HTMLElement>(selector));
  function play(el: Element, frames: Keyframe[], ms: number, delay = 0, easing = settle) {
    tracks.push(el.animate(frames, {
      id,
      duration: ms * speed,
      delay: delay * speed,
      fill: "backwards",
      easing,
    }));
  }
  function arrive(el: Element, transform: string, ms = 520, delay = 0, easing = settle) {
    play(el, [{ opacity: 0, transform }, { opacity: 1, transform: "none" }], ms, delay, easing);
  }
  function lift(el: Element, delay = 0) {
    arrive(el, `translateY(${rise}px)`, 480, delay);
  }

  if (group.matches("#top .intro")) {
    parts(".hero-name-first, .hero-name-last").forEach((line, index) =>
      arrive(line, `translateY(${direction * 100}%) rotate(-1deg)`, 660, index * 65));
    parts(".label, p, .actions").forEach((el, i) => lift(el, i * 60));
  } else if (group.matches("#about h2")) {
    parts(".motion-word").forEach((word, i) =>
      arrive(word, `translateX(${(i ? 1 : -1) * distance}px) scale(.92)`, 610, i * 45));
  } else if (group.matches(".bio")) {
    const lead = group.matches(":first-child");
    arrive(group, `translate(${lead ? distance * .6 : 0}px,${rise}px)`, 550, lead ? 30 : 85);
  } else if (group.matches("#experience h2")) {
    play(group, [
      { opacity: .15, clipPath: "inset(0 100% 0 0)" },
      { opacity: 1, clipPath: "inset(-10% -10% -10% -10%)" },
    ], 570, 0, open);
  } else if (group.matches("#experience .entry")) {
    const origin = direction > 0 ? "top" : "bottom";
    play(parts(".entry-rail")[0]!, [
      { transform: "scaleY(0)", transformOrigin: origin },
      { transform: "scaleY(1)", transformOrigin: origin },
    ], 620, 0, open);
    arrive(parts(".entry-marker")[0]!, "scale(.3)", 370, direction > 0 ? 0 : 160, spring);
    arrive(parts(".entry-heading")[0]!, `translateX(${-distance * .5}px)`, 490, 35);
  } else if (group.matches("#experience .entry-content p")) {
    lift(group, group.matches(":first-child") ? 60 : 105);
  } else if (group.matches(".heading")) {
    arrive(parts("h2")[0]!, `translateY(${rise}px) scale(.94)`, 570);
    parts("button").forEach((button, i) => arrive(button, "scale(.78)", 410, 65 + i * 45, spring));
  } else if (group.matches(".gallery")) {
    // Open the central image, then spread the outer cards. Individual
    // translate leaves the carousel's rotation and pointer tilt untouched.
    play(group, [
      { opacity: 0, clipPath: "inset(18% 34% round 24px)", transform: "scale(.88)" },
      { opacity: 1, clipPath: "inset(0% 12% round 16px)", transform: "scale(.97)", offset: .53 },
      { opacity: 1, clipPath: "inset(-18% -8% round 0px)", transform: "none" },
    ], 710, 0, open);
    parts('.slide[data-pos="-1"], .slide[data-pos="1"]').forEach(card => {
      const side = Number(card.dataset.pos);
      play(card, [
        { translate: `${-side * (compact ? 17 : 27)}% 0` },
        { translate: "0% 0" },
      ], 500, 210);
    });
  } else if (group.matches(".picker")) {
    parts("button").forEach((button, i, buttons) => {
      const offset = i - (buttons.length - 1) / 2;
      arrive(button, `translate(${-offset * 5}px,${rise}px)`, 440, Math.abs(offset) * 40);
    });
  } else if (group.matches("#skills h2")) {
    arrive(group, `translateY(${rise}px) scale(.9)`, 550, 0, spring);
  } else if (group.matches(".skill")) {
    lift(parts("strong")[0]!);
    // Sweep along the reading order without measuring or overlapping wrapped tags.
    parts(".tags span").forEach((chip, i, chips) => {
      const order = direction > 0 ? i : chips.length - i - 1;
      const delay = 40 + order * Math.min(32, 175 / chips.length);
      arrive(chip, `translateY(${rise}px) scale(.92)`, 410, delay, spring);
    });
  } else if (group.matches("#education h2")) {
    parts(".motion-word").forEach((line, i) => {
      const pivot = i ? "top left" : "bottom left";
      play(line, [
        { transform: `perspective(650px) rotateX(${i ? -58 : 58}deg)`, transformOrigin: pivot, opacity: 0 },
        { transform: "none", transformOrigin: pivot, opacity: 1 },
      ], 600, i * 65);
    });
  } else if (group.matches("#education .entry")) {
    play(group, [
      { transform: "perspective(900px) rotateY(-12deg)", transformOrigin: "left", opacity: 0 },
      { transform: "none", transformOrigin: "left", opacity: 1 },
    ], 570, group.matches(":first-child") ? 35 : 90);
  } else if (group.matches("#contact h2")) {
    parts(".motion-word").forEach((word, i) =>
      arrive(word, `translateY(${(i ? -1 : 1) * direction * 32}%) scale(.88)`, 640, i * 50));
  } else if (group.matches("#contact .email")) {
    play(group, [
      { clipPath: "inset(0 50%)", opacity: .35 },
      { clipPath: "inset(-25% -5%)", opacity: 1 },
    ], 550, 65, open);
  } else if (group.matches("#contact .actions")) {
    parts("a").forEach((link, i) => lift(link, 45 + i * 45));
  } else {
    lift(group);
  }
  return tracks;
}

const groups = [
  "#top .intro",
  "#about h2", "#about .bio",
  "#experience h2", "#experience .entry", "#experience .entry-content p",
  "#projects .heading", "#projects .gallery", "#projects .picker",
  "#projects > [aria-live]", "#projects .other .detail",
  "#skills h2", "#skills .skill",
  "#education h2", "#education .entry",
  "#contact h2", "#contact .email", "#contact .actions", "#contact .baseline",
].join(",");

export default function SectionMotion() {
  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(max-width: 700px)");
    const smallNav = matchMedia("(max-width: 900px)");
    const running = new Map<HTMLElement, Animation[]>();
    const nodes = document.querySelectorAll<HTMLElement>(groups);
    let observer: IntersectionObserver | undefined;

    function clear() {
      observer?.disconnect();
      running.forEach(tracks => tracks.forEach(track => track.cancel()));
      running.clear();
      nodes.forEach(node => node.removeAttribute("data-entering"));
    }

    function setup() {
      clear();
      if (reduced.matches) return;
      // The side a block left from determines its next entrance. Waiting
      // for a full exit prevents a small scroll reversal replaying the text.
      const header = document.querySelector("header")?.offsetHeight ?? 0;
      const threshold = .08;
      observer = new IntersectionObserver((entries, watcher) => {
        for (const entry of entries) {
          const node = entry.target as HTMLElement;
          // The CD animation already reveals the name. Its closing mask can
          // briefly make the hero appear offscreen without a scroll.
          if (node.matches("#top .intro") && node.closest("[inert]")) continue;
          if (!entry.isIntersecting) {
            node.dataset.entering = entry.boundingClientRect.bottom <= header ? "above" : "below";
            continue;
          }
          // Wait for a sliver of the content to clear the viewport edge,
          // including the sticky header when returning to an earlier section.
          if (!node.dataset.entering) continue;
          // Expanded project notes can be taller than the viewport at high zoom.
          const available = entry.rootBounds?.height ?? window.innerHeight;
          if (entry.intersectionRatio < threshold && entry.boundingClientRect.height * threshold < available) continue;
          const direction = node.dataset.entering === "above" ? -1 : 1;
          node.removeAttribute("data-entering");
          if (node.matches(":focus-within") || document.hidden) continue;
          // A transform on the observed node can cross the viewport edge
          // again. Only observe its resting bounds, never its animated ones.
          watcher.unobserve(node);
          const tracks = compose(node, direction, compact.matches);
          running.set(node, tracks);
          Promise.allSettled(tracks.map(track => track.finished)).then(() => {
            if (running.get(node) !== tracks) return;
            running.delete(node);
            watcher.observe(node);
          });
        }
      }, { rootMargin: `-${header}px 0px 0px`, threshold: [0, threshold] });
      nodes.forEach(node => observer!.observe(node));
    }

    function showImmediately(event: Event) {
      if (!(event.target instanceof Element)) return;
      // A finger landing on prose to scroll should not snap it to the end.
      if (event.type === "pointerdown" && !event.target.closest("a, button, summary, .gallery")) return;
      const node = event.target.closest<HTMLElement>(groups);
      if (!node) return;
      node.removeAttribute("data-entering");
      running.get(node)?.forEach(track => track.cancel());
    }
    setup();
    reduced.addEventListener("change", setup);
    compact.addEventListener("change", setup);
    smallNav.addEventListener("change", setup);
    document.addEventListener("focusin", showImmediately);
    document.addEventListener("pointerdown", showImmediately, true);
    return () => {
      clear();
      reduced.removeEventListener("change", setup);
      compact.removeEventListener("change", setup);
      smallNav.removeEventListener("change", setup);
      document.removeEventListener("focusin", showImmediately);
      document.removeEventListener("pointerdown", showImmediately, true);
    };
  }, []);
  return null;
}
