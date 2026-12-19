"use client";

import { useEffect } from "react";
import "./sections.css";

type Preset =
  | "titleLeft"
  | "titleRight"
  | "rise"
  | "convergeLeft"
  | "convergeRight"
  | "timeline"
  | "portal"
  | "assemble"
  | "unfold"
  | "focus"
  | "collapse";

type Rule = {
  selector: string;
  preset: Preset;
  start?: number;
  end?: number;
  stagger?: number;
  centerOut?: boolean;
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const clamp = (value: number) =>
  Math.max(0, Math.min(1, value));

const PRESETS: Record<Preset, Keyframe[]> = {
  titleLeft: [
    {
      opacity: 0,
      transform: "translate3d(-90px, 75%, 0) scale(.85)",
      clipPath: "inset(0 0 100% 0)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
      clipPath: "inset(-12%)",
    },
  ],

  titleRight: [
    {
      opacity: 0,
      transform: "translate3d(90px, 75%, 0) scale(.85)",
      clipPath: "inset(0 0 100% 0)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
      clipPath: "inset(-12%)",
    },
  ],

  rise: [
    {
      opacity: 0,
      transform: "translate3d(0, 42px, 0)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0)",
    },
  ],

  convergeLeft: [
    {
      opacity: 0,
      transform: "translate3d(-110px, 30px, 0) scale(.72)",
      transformOrigin: "right center",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
      transformOrigin: "right center",
    },
  ],

  convergeRight: [
    {
      opacity: 0,
      transform: "translate3d(110px, 30px, 0) scale(.82)",
      transformOrigin: "left center",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
      transformOrigin: "left center",
    },
  ],

  timeline: [
    {
      opacity: 0,
      clipPath: "inset(0 0 95% 0)",
      transform: "translate3d(0, 35px, 0) scale(.94)",
    },
    {
      opacity: 1,
      clipPath: "inset(-10%)",
      transform: "translate3d(0, 0, 0) scale(1)",
    },
  ],

  portal: [
    {
      opacity: 0,
      clipPath: "inset(44% 45% 44% 45% round 20px)",
      transform: "translate3d(0, 40px, 0) scale(.62)",
      offset: 0,
    },
    {
      opacity: 1,
      clipPath: "inset(35% 0% 35% 0% round 16px)",
      transform: "translate3d(0, 10px, 0) scale(.88)",
      offset: 0.4,
    },
    {
      opacity: 1,
      clipPath: "inset(-20% -20% -20% -20%)",
      transform: "translate3d(0, 0, 0) scale(1)",
      offset: 1,
    },
  ],

  assemble: [
    {
      opacity: 0,
      transform: "translate3d(0, 30px, 0) scale(.5)",
      offset: 0,
    },
    {
      opacity: 1,
      transform: "translate3d(0, -3px, 0) scale(1.04)",
      offset: 0.82,
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
      offset: 1,
    },
  ],

  unfold: [
    {
      opacity: 0,
      clipPath: "inset(0 100% 0 0)",
      transform: "translate3d(-30px, 0, 0) scaleX(.82)",
      transformOrigin: "left center",
    },
    {
      opacity: 1,
      clipPath: "inset(-10%)",
      transform: "translate3d(0, 0, 0) scaleX(1)",
      transformOrigin: "left center",
    },
  ],

  focus: [
    {
      opacity: 0,
      transform: "translate3d(0, 25px, 0) scale(.9)",
      filter: "blur(5px)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
      filter: "blur(0px)",
    },
  ],

  collapse: [
    {
      opacity: 0,
      transform: "translate3d(0, 35px, 0) scale(1.2)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
    },
  ],
};

const HERO_RULES: {
  selector: string;
  preset: Preset;
  delay: number;
  duration: number;
}[] = [
  {
    selector: "#top .label",
    preset: "rise",
    delay: 0,
    duration: 550,
  },
  {
    selector: "#top .hero-name-first",
    preset: "titleLeft",
    delay: 80,
    duration: 1100,
  },
  {
    selector: "#top .hero-name-last",
    preset: "titleRight",
    delay: 150,
    duration: 1100,
  },
  {
    selector: "#top .intro > p",
    preset: "focus",
    delay: 280,
    duration: 800,
  },
  {
    selector: "#top .actions",
    preset: "rise",
    delay: 380,
    duration: 700,
  },
  {
    selector: "#top .baseline",
    preset: "rise",
    delay: 450,
    duration: 650,
  },
];

const RULES: Rule[] = [
  // ABOUT — Gravitational convergence

  {
    selector: "#about > h2",
    preset: "convergeLeft",
    start: 0.98,
    end: 0.48,
  },
  {
    selector: "#about .bio",
    preset: "convergeRight",
    start: 0.96,
    end: 0.44,
  },

  // EXPERIENCE — Timeline construction

  {
    selector: "#experience > h2",
    preset: "unfold",
    start: 0.98,
    end: 0.55,
  },
  {
    selector: "#experience .entry-marker",
    preset: "assemble",
    start: 0.96,
    end: 0.7,
  },
  {
    selector: "#experience .entry-heading",
    preset: "unfold",
    start: 0.98,
    end: 0.58,
  },
  {
    selector: "#experience .entry-content > p",
    preset: "timeline",
    start: 0.98,
    end: 0.5,
    stagger: 0.025,
  },

  // PROJECTS — Cinematic portal

  {
    selector: "#projects .heading",
    preset: "timeline",
    start: 0.98,
    end: 0.6,
  },
  {
    selector: "#projects .gallery",
    preset: "portal",
    start: 1.05,
    end: 0.38,
  },
  {
    selector: "#projects .picker > button",
    preset: "assemble",
    start: 0.98,
    end: 0.58,
    stagger: 0.025,
    centerOut: true,
  },
  {
    selector: '#projects > [aria-live="polite"]',
    preset: "timeline",
    start: 0.98,
    end: 0.52,
  },
  {
    selector: "#projects .other > .detail",
    preset: "focus",
    start: 0.98,
    end: 0.5,
  },

  // SKILLS — Constellation formation

  {
    selector: "#skills > h2",
    preset: "convergeLeft",
    start: 0.98,
    end: 0.55,
  },
  {
    selector: "#skills .skill > strong",
    preset: "unfold",
    start: 0.98,
    end: 0.65,
  },
  {
    selector: "#skills .skill .tags > span",
    preset: "assemble",
    start: 0.98,
    end: 0.55,
    stagger: 0.035,
    centerOut: true,
  },

  // EDUCATION — Blueprint unfolding

  {
    selector: "#education > h2",
    preset: "timeline",
    start: 0.98,
    end: 0.55,
  },
  {
    selector: "#education .entry",
    preset: "unfold",
    start: 0.98,
    end: 0.48,
  },

  // CONTACT — Magnetic typography

  {
    selector: "#contact > h2",
    preset: "collapse",
    start: 0.98,
    end: 0.48,
  },
  {
    selector: "#contact .email",
    preset: "focus",
    start: 0.98,
    end: 0.55,
  },
  {
    selector: "#contact .actions > a",
    preset: "assemble",
    start: 0.98,
    end: 0.65,
    stagger: 0.025,
    centerOut: true,
  },
  {
    selector: "#contact .baseline",
    preset: "rise",
    start: 0.99,
    end: 0.85,
  },
];

type MotionTarget = {
  element: HTMLElement;
  animation: Animation;
  start: number;
  end: number;
  top: number;
  progress: number;
};

const DURATION = 1000;

export default function SectionMotion() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const mobile = window.matchMedia(
      "(max-width: 700px)",
    );

    let frame = 0;

    let targets: MotionTarget[] = [];

    const heroAnimations = new Map<
      HTMLElement,
      Animation
    >();

    const completed = new WeakSet<HTMLElement>();

    function getFrames(preset: Preset): Keyframe[] {
      if (!mobile.matches) {
        return PRESETS[preset];
      }

      // Preserve animation identity on mobile
      // without large horizontal displacement.

      if (
        preset === "convergeLeft" ||
        preset === "convergeRight"
      ) {
        return [
          {
            opacity: 0,
            transform: "translateY(35px) scale(.84)",
          },
          {
            opacity: 1,
            transform: "translateY(0) scale(1)",
          },
        ];
      }

      if (
        preset === "titleLeft" ||
        preset === "titleRight"
      ) {
        return [
          {
            opacity: 0,
            transform: "translateY(55%) scale(.94)",
            clipPath: "inset(0 0 100% 0)",
          },
          {
            opacity: 1,
            transform: "translateY(0) scale(1)",
            clipPath: "inset(-12%)",
          },
        ];
      }

      return PRESETS[preset];
    }

    function finish(target: MotionTarget) {
      completed.add(target.element);
      target.progress = 1;
      target.animation.cancel();
    }

    function clearAnimations() {
      cancelAnimationFrame(frame);
      frame = 0;

      targets.forEach((target) => {
        target.animation.cancel();
      });

      heroAnimations.forEach((animation) => {
        animation.cancel();
      });

      heroAnimations.clear();
      targets = [];
    }

    function playHero() {
      if (window.scrollY > 100) return;

      HERO_RULES.forEach((rule) => {
        const element =
          document.querySelector<HTMLElement>(
            rule.selector,
          );

        if (!element || completed.has(element)) {
          return;
        }

        completed.add(element);

        const animation = element.animate(
          getFrames(rule.preset),
          {
            duration: mobile.matches
              ? rule.duration * 0.8
              : rule.duration,
            delay: rule.delay,
            easing: EASE,
            fill: "backwards",
          },
        );

        heroAnimations.set(element, animation);

        animation.onfinish = () => {
          heroAnimations.delete(element);
          animation.cancel();
        };
      });
    }

    function measure() {
      // Cancel unfinished effects before measuring
      // their natural layout positions.

      const unfinished = targets.filter(
        (target) => target.progress < 1,
      );

      unfinished.forEach((target) => {
        target.animation.cancel();
      });

      unfinished.forEach((target) => {
        target.top =
          target.element.getBoundingClientRect().top +
          window.scrollY;
      });

      unfinished.forEach((target) => {
        target.animation.pause();

        target.animation.currentTime =
          target.progress * DURATION;
      });
    }

    function update() {
      frame = 0;

      const viewport = window.innerHeight;

      const header =
        document.querySelector("header")
          ?.offsetHeight ?? 80;

      const available = Math.max(
        1,
        viewport - header,
      );

      const scrollY = window.scrollY;

      const atBottom =
        scrollY + viewport >=
        document.documentElement.scrollHeight - 4;

      targets.forEach((target) => {
        if (target.progress >= 1) return;

        const position =
          target.top - scrollY - header;

        const start = available * target.start;
        const end = available * target.end;

        const next = clamp(
          (start - position) /
            Math.max(1, start - end),
        );

        // Once content has been revealed, do not
        // hide it again when scrolling backwards.

        const progress = atBottom
          ? 1
          : Math.max(target.progress, next);

        target.progress = progress;

        if (progress >= 1) {
          finish(target);
          return;
        }

        target.animation.currentTime =
          progress * DURATION;
      });
    }

    function schedule() {
      if (frame) return;

      frame = requestAnimationFrame(update);
    }

    function register() {
      RULES.forEach((rule) => {
        const elements = Array.from(
          document.querySelectorAll<HTMLElement>(
            rule.selector,
          ),
        );

        elements.forEach((element, index) => {
          if (completed.has(element)) return;

          const rect =
            element.getBoundingClientRect();

          // Keep already visible content readable
          // during hydration or anchor navigation.

          if (rect.top < window.innerHeight) {
            completed.add(element);
            return;
          }

          const siblings = elements.filter(
            (item) =>
              item.parentElement ===
              element.parentElement,
          );

          const localIndex =
            siblings.indexOf(element);

          const center =
            (siblings.length - 1) / 2;

          const order = rule.centerOut
            ? Math.abs(localIndex - center)
            : index;

          const stagger = Math.min(
            order * (rule.stagger ?? 0),
            0.15,
          );

          const animation = element.animate(
            getFrames(rule.preset),
            {
              duration: DURATION,
              easing: EASE,
              fill: "both",
            },
          );

          animation.pause();
          animation.currentTime = 0;

          targets.push({
            element,
            animation,
            top: rect.top + window.scrollY,
            start: (rule.start ?? 0.98) - stagger,
            end: (rule.end ?? 0.5) - stagger,
            progress: 0,
          });
        });
      });
    }

    function setup() {
      clearAnimations();

      if (
        reduced.matches ||
        !("animate" in Element.prototype)
      ) {
        return;
      }

      playHero();
      register();
      update();
    }

    function handleFocus(event: FocusEvent) {
      const focused = event.target;

      if (!(focused instanceof HTMLElement)) {
        return;
      }

      targets.forEach((target) => {
        if (
          target.element === focused ||
          target.element.contains(focused)
        ) {
          finish(target);
        }
      });

      heroAnimations.forEach(
        (animation, element) => {
          if (
            element === focused ||
            element.contains(focused)
          ) {
            animation.cancel();
            heroAnimations.delete(element);
          }
        },
      );
    }

    function handleResize() {
      measure();
      schedule();
    }

    setup();

    const resizeObserver =
      new ResizeObserver(handleResize);

    const main = document.querySelector("main");
    const footer = document.querySelector("#contact");

    if (main) resizeObserver.observe(main);
    if (footer) resizeObserver.observe(footer);

    document.fonts?.ready.then(() => {
      if (targets.length) handleResize();
    });

    window.addEventListener("scroll", schedule, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);

    document.addEventListener(
      "focusin",
      handleFocus,
    );

    reduced.addEventListener("change", setup);
    mobile.addEventListener("change", setup);

    return () => {
      clearAnimations();

      resizeObserver.disconnect();

      window.removeEventListener("scroll", schedule);

      window.removeEventListener(
        "resize",
        handleResize,
      );

      document.removeEventListener(
        "focusin",
        handleFocus,
      );

      reduced.removeEventListener("change", setup);
      mobile.removeEventListener("change", setup);
    };
  }, []);

  return null;
}
