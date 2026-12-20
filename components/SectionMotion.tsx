"use client";

import { useEffect } from "react";
import "./sections.css";

const settle = "cubic-bezier(.19,.81,.24,1)";
const open = "cubic-bezier(.35,.03,.14,1)";
const spring = "cubic-bezier(.24,.92,.32,1.12)";

// Triggers always belong to content, never to a sky, chapter or video.
// Let every sequence finish even when the visitor stops mid-scroll.
function compose(group: HTMLElement, direction: number, compact: boolean) {
  const tracks: Animation[] = [];
  const distance = compact ? 26 : 58;
  const speed = compact ? .82 : 1;
  const parts = (selector: string) =>
    Array.from(group.querySelectorAll<HTMLElement>(selector));
  function play(el: Element, frames: Keyframe[], ms: number, delay = 0, easing = settle) {
    tracks.push(el.animate(frames, {
      id: "content-" + group.closest("[id]")?.id,
      duration: ms * speed,
      delay: delay * speed,
      fill: "backwards",
      easing,
    }));
  }
  function arrive(el: Element, transform: string, ms = 630, delay = 0, easing = settle) {
    play(el, [{ opacity: 0, transform }, { opacity: 1, transform: "none" }], ms, delay, easing);
  }
  function lift(el: Element, delay = 0) {
    arrive(el, `translateY(${direction * 23}px)`, 570, delay);
  }
  function fan(el: HTMLElement, delay = 0) {
    // Measure the final positions first. Keep the gathering point local
    // to this skill category, even when the labels wrap on a narrow phone.
    const chips = Array.from(el.children) as HTMLElement[];
    const box = el.getBoundingClientRect();
    const positions = chips.map(chip => chip.getBoundingClientRect());
    positions.forEach((rect, i) => {
      const x = (box.left + box.width / 2 - rect.left - rect.width / 2) * .56;
      const y = (box.top + box.height / 2 - rect.top - rect.height / 2) * .48;
      const order = Math.hypot(x, y) / Math.max(1, box.width);
      arrive(chips[i]!, `translate(${x}px,${y + direction * 10}px) scale(.64)`,
        540, delay + order * 520, spring);
    });
  }

  if (group.matches("#top .intro")) {
    parts(".hero-name-first, .hero-name-last").forEach((line, index) =>
      arrive(line, `translateY(${direction * 102}%) rotate(-2deg)`, 790, index * 80));
    parts(".label, p, .actions").forEach((el, i) => lift(el, i * 70));
  } else if (group.matches("#about h2")) {
    parts(".motion-word").forEach((word, i) =>
      arrive(word, `translateX(${(i ? 1 : -1) * distance}px) scale(.84)`, 770));
  } else if (group.matches(".bio-copy")) {
    parts(".bio").forEach((paragraph, i) => {
      play(paragraph, [
        { opacity: 0, transform: `translateX(${distance}px)`, clipPath: "inset(0 90% 0 0)" },
        { opacity: 1, transform: "none", clipPath: "inset(-4% -4% -4% -4%)" },
      ], 810, 75 + i * 115);
    });
  } else if (group.matches("#experience h2")) {
    play(group, [
      { opacity: .15, clipPath: "inset(0 100% 0 0)" },
      { opacity: 1, clipPath: "inset(-10% -10% -10% -10%)" },
    ], 720, 0, open);
  } else if (group.matches("#experience .entry")) {
    const origin = direction > 0 ? "top" : "bottom";
    play(parts(".entry-rail")[0]!, [
      { transform: "scaleY(0)", transformOrigin: origin },
      { transform: "scaleY(1)", transformOrigin: origin },
    ], 720, 0, open);
    arrive(parts(".entry-marker")[0]!, "scale(.15)", 430, direction > 0 ? 0 : 230, spring);
    parts(".entry-heading, .entry-content p").forEach((el, i) =>
      arrive(el, `translate(${-distance * .45}px,${direction * 12}px)`, 620, 55 + i * 82));
  } else if (group.matches(".heading")) {
    arrive(parts("h2")[0]!, "translateY(24%) scale(.87)", 730);
    parts("button").forEach((button, i) => arrive(button, "scale(.56)", 490, 90 + i * 70, spring));
  } else if (group.matches(".gallery")) {
    // Open the central image, then spread the outer cards. Individual
    // translate leaves the carousel's rotation and pointer tilt untouched.
    play(group, [
      { opacity: .1, clipPath: "inset(30% 40% round 24px)", transform: "scale(.76)" },
      { opacity: 1, clipPath: "inset(0% 12% round 16px)", transform: "scale(.93)", offset: .53 },
      { opacity: 1, clipPath: "inset(-18% -8% round 0px)", transform: "none" },
    ], 880, 0, open);
    parts('.slide[data-pos="-1"], .slide[data-pos="1"]').forEach(card => {
      const side = Number(card.dataset.pos);
      play(card, [
        { translate: `${-side * (compact ? 17 : 27)}% 0` },
        { translate: "0% 0" },
      ], 550, 315);
    });
  } else if (group.matches(".picker")) {
    fan(group);
  } else if (group.matches("#skills h2")) {
    arrive(group, "scale(.78) translateY(15%)", 700, 0, spring);
  } else if (group.matches(".skill")) {
    fan(parts(".tags")[0]!, 65);
    lift(parts("strong")[0]!);
  } else if (group.matches("#education h2")) {
    parts(".motion-word").forEach((line, i) => {
      const pivot = i ? "top left" : "bottom left";
      play(line, [
        { transform: `perspective(650px) rotateX(${i ? -76 : 76}deg)`, transformOrigin: pivot, opacity: 0 },
        { transform: "none", transformOrigin: pivot, opacity: 1 },
      ], 760, i * 90);
    });
  } else if (group.matches("#education .entry")) {
    play(group, [
      { transform: "perspective(850px) rotateY(-26deg)", clipPath: "inset(0 98% 0 0)", opacity: 0 },
      { transform: "none", clipPath: "inset(-5% -5% -5% -5%)", opacity: 1 },
    ], 710, 50);
  } else if (group.matches("#contact h2")) {
    parts(".motion-word").forEach((word, i) =>
      arrive(word, `translateY(${(i ? -1 : 1) * direction * 45}%) scale(.72)`, 790, i * 60));
  } else if (group.matches("#contact .email")) {
    play(group, [
      { clipPath: "inset(0 50%)", opacity: .35 },
      { clipPath: "inset(-25% -5%)", opacity: 1 },
    ], 720, 110, open);
  } else if (group.matches("#contact .actions")) {
    parts("a").forEach((link, i) => lift(link, 75 + i * 60));
  } else {
    lift(group);
  }
  return tracks;
}

const groups = [
  "#top .intro",
  "#about h2", ".bio-copy",
  "#experience h2", "#experience .entry",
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
    const running = new Map<HTMLElement, Animation[]>();
    const nodes = document.querySelectorAll<HTMLElement>(groups);
    let observer: IntersectionObserver | undefined;

    function clear() {
      observer?.disconnect();
      running.forEach(tracks => tracks.forEach(track => track.cancel()));
      running.clear();
    }

    function setup() {
      clear();
      if (reduced.matches) return;
      // The side a block left from determines its next entrance. Waiting
      // for a full exit prevents a small scroll reversal replaying the text.
      const outside = new WeakMap<HTMLElement, number>();
      observer = new IntersectionObserver((entries, watcher) => {
        for (const entry of entries) {
          const node = entry.target as HTMLElement;
          // The CD animation already reveals the name. Its closing mask can
          // briefly make the hero appear offscreen without a scroll.
          if (node.matches("#top .intro") && node.closest("[inert]")) continue;
          if (!entry.isIntersecting) {
            outside.set(node, entry.boundingClientRect.bottom <= 0 ? -1 : 1);
            continue;
          }
          const direction = outside.get(node);
          outside.delete(node);
          if (!direction || node.matches(":focus-within") || document.hidden) continue;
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
      });
      nodes.forEach(node => observer!.observe(node));
    }

    function showImmediately(event: Event) {
      if (event.target instanceof Element) {
        const node = event.target.closest<HTMLElement>(groups);
        if (node) running.get(node)?.forEach(track => track.cancel());
      }
    }
    setup();
    reduced.addEventListener("change", setup);
    compact.addEventListener("change", setup);
    document.addEventListener("focusin", showImmediately);
    document.addEventListener("pointerdown", showImmediately, true);
    return () => {
      clear();
      reduced.removeEventListener("change", setup);
      compact.removeEventListener("change", setup);
      document.removeEventListener("focusin", showImmediately);
      document.removeEventListener("pointerdown", showImmediately, true);
    };
  }, []);
  return null;
}
