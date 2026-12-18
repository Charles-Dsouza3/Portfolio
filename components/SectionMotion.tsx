"use client";

import { useEffect } from "react";
import "./sections.css";

type MotionPreset =
  | "rise"
  | "left"
  | "right"
  | "focus"
  | "aperture"
  | "unfold"
  | "assemble"
  | "magnetic";

type MotionRule = {
  selector: string;
  preset: MotionPreset;
  duration?: number;
  delay?: number;
  stagger?: number;
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const PRESETS: Record<MotionPreset, Keyframe[]> = {
  rise: [
    {
      opacity: 0,
      transform: "translate3d(0, 32px, 0)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0)",
    },
  ],

  left: [
    {
      opacity: 0,
      transform: "translate3d(-36px, 0, 0)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0)",
    },
  ],

  right: [
    {
      opacity: 0,
      transform: "translate3d(36px, 0, 0)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0)",
    },
  ],

  focus: [
    {
      opacity: 0,
      transform: "translate3d(0, 20px, 0) scale(0.96)",
      filter: "blur(5px)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
      filter: "blur(0px)",
    },
  ],

  aperture: [
    {
      opacity: 0,
      clipPath: "inset(12% 18% 12% 18% round 18px)",
      transform: "scale(0.94)",
    },
    {
      opacity: 1,
      clipPath: "inset(0% -15% -20% -15% round 0px)",
      transform: "scale(1)",
    },
  ],

  unfold: [
    {
      opacity: 0,
      transform: "translate3d(-18px, 0, 0)",
      clipPath: "inset(0 100% 0 0)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0)",
      clipPath: "inset(0 0% 0 0)",
    },
  ],

  assemble: [
    {
      opacity: 0,
      transform: "translate3d(0, 16px, 0) scale(0.92)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
    },
  ],

  magnetic: [
    {
      opacity: 0,
      transform: "translate3d(0, 24px, 0) scale(0.95)",
    },
    {
      opacity: 1,
      transform: "translate3d(0, 0, 0) scale(1)",
    },
  ],
};

const RULES: MotionRule[] = [
  // HERO — Cinematic typography

  {
    selector: "#top .intro .label",
    preset: "rise",
    duration: 550,
  },
  {
    selector: "#top h1",
    preset: "rise",
    duration: 950,
    delay: 80,
  },
  {
    selector: "#top .intro > p",
    preset: "focus",
    duration: 750,
    delay: 180,
  },
  {
    selector: "#top .actions",
    preset: "rise",
    duration: 700,
    delay: 260,
  },
  {
    selector: "#top .baseline",
    preset: "rise",
    duration: 650,
    delay: 320,
  },

  // ABOUT — Convergence

  {
    selector: "#about > h2",
    preset: "left",
    duration: 850,
  },
  {
    selector: "#about .bio",
    preset: "right",
    duration: 950,
    delay: 100,
  },

  // EXPERIENCE — Timeline assembly

  {
    selector: "#experience > h2",
    preset: "left",
    duration: 800,
  },
  {
    selector: "#experience .entry",
    preset: "rise",
    duration: 800,
    stagger: 100,
  },

  // PROJECTS — Cinematic aperture

  {
    selector: "#projects .heading",
    preset: "rise",
    duration: 800,
  },
  {
    selector: "#projects .gallery",
    preset: "aperture",
    duration: 1050,
  },
  {
    selector: "#projects .picker",
    preset: "rise",
    duration: 650,
  },
  {
    selector: '#projects > [aria-live="polite"]',
    preset: "focus",
    duration: 800,
  },
  {
    selector: "#projects .other > .detail",
    preset: "rise",
    duration: 750,
    stagger: 100,
  },

  // SKILLS — Constellation assembly

  {
    selector: "#skills > h2",
    preset: "left",
    duration: 800,
  },
  {
    selector: "#skills .skill > strong",
    preset: "rise",
    duration: 650,
  },
  {
    selector: "#skills .skill .tags > span",
    preset: "assemble",
    duration: 500,
    stagger: 35,
  },

  // EDUCATION — Blueprint unfolding

  {
    selector: "#education > h2",
    preset: "left",
    duration: 850,
  },
  {
    selector: "#education .entry",
    preset: "unfold",
    duration: 900,
    stagger: 100,
  },

  // CONTACT — Magnetic convergence

  {
    selector: "#contact > h2",
    preset: "magnetic",
    duration: 1000,
  },
  {
    selector: "#contact .email",
    preset: "focus",
    duration: 800,
  },
  {
    selector: "#contact .actions > a",
    preset: "magnetic",
    duration: 650,
    stagger: 70,
  },
  {
    selector: "#contact .baseline",
    preset: "rise",
    duration: 650,
  },
];

export default function SectionMotion() {
  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let observer: IntersectionObserver | null = null;

    const animations = new Set<Animation>();
    const completed = new WeakSet<HTMLElement>();

    const targets = new Map<
      HTMLElement,
      {
        preset: MotionPreset;
        duration: number;
        delay: number;
      }
    >();

    function cleanup() {
      observer?.disconnect();
      observer = null;

      animations.forEach((animation) => {
        animation.cancel();
      });

      animations.clear();

      targets.forEach((_, element) => {
        element.removeAttribute("data-motion-pending");
      });

      targets.clear();
    }

    function setup() {
      cleanup();

      if (
        preference.matches ||
        !("IntersectionObserver" in window) ||
        !("animate" in Element.prototype)
      ) {
        return;
      }

      const isMobile = window.matchMedia(
        "(max-width: 700px)",
      ).matches;

      RULES.forEach((rule) => {
        const elements = document.querySelectorAll<HTMLElement>(
          rule.selector,
        );

        elements.forEach((element, index) => {
          if (completed.has(element)) return;

          targets.set(element, {
            preset: rule.preset,
            duration: Math.round(
              (rule.duration ?? 750) * (isMobile ? 0.8 : 1),
            ),
            delay:
              (rule.delay ?? 0) +
              Math.min(index * (rule.stagger ?? 0), 180),
          });
        });
      });

      function reveal(element: HTMLElement) {
        const config = targets.get(element);

        if (!config || completed.has(element)) return;

        completed.add(element);
        observer?.unobserve(element);

        element.removeAttribute("data-motion-pending");

        let frames = PRESETS[config.preset];

        // Keep horizontal movement and clipping subtle on mobile.
        if (
          isMobile &&
          ["left", "right", "unfold", "aperture"].includes(
            config.preset,
          )
        ) {
          frames = PRESETS.rise;
        }

        const animation = element.animate(frames, {
          duration: config.duration,
          delay: config.delay,
          easing: EASE,
          fill: "backwards",
        });

        animations.add(animation);

        animation.onfinish = () => {
          animations.delete(animation);
          animation.cancel();
        };

        animation.oncancel = () => {
          animations.delete(animation);
        };
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            reveal(entry.target as HTMLElement);
          });
        },
        {
          threshold: 0,
          rootMargin: "-80px 0px -8% 0px",
        },
      );

      targets.forEach((_, element) => {
        const rect = element.getBoundingClientRect();

        // Do not hide content already passed during restored
        // scroll positions or direct anchor navigation.
        if (rect.bottom <= 0) {
          completed.add(element);
          return;
        }

        const isHero = Boolean(element.closest("#top"));

        if (isHero && window.scrollY < 100) {
          reveal(element);
          return;
        }

        // Avoid flashing content already visible during hydration.
        if (
          rect.top < window.innerHeight &&
          rect.bottom > 0
        ) {
          completed.add(element);
          return;
        }

        element.setAttribute("data-motion-pending", "true");

        observer?.observe(element);
      });

      // Keyboard users must never encounter hidden controls.
      function handleFocus(event: FocusEvent) {
        const target = event.target;

        if (!(target instanceof HTMLElement)) return;

        targets.forEach((_, element) => {
          if (element === target || element.contains(target)) {
            completed.add(element);
            observer?.unobserve(element);
            element.removeAttribute("data-motion-pending");

            element.getAnimations().forEach((animation) => {
              if (animations.has(animation)) {
                animation.cancel();
              }
            });
          }
        });
      }

      document.addEventListener("focusin", handleFocus);

      return () => {
        document.removeEventListener("focusin", handleFocus);
      };
    }

    let removeFocusListener = setup();

    function handlePreferenceChange() {
      removeFocusListener?.();
      removeFocusListener = setup();
    }

    preference.addEventListener(
      "change",
      handlePreferenceChange,
    );

    return () => {
      removeFocusListener?.();
      cleanup();

      preference.removeEventListener(
        "change",
        handlePreferenceChange,
      );
    };
  }, []);

  return null;
}
