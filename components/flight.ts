import type { Pose } from "./observatory";

// Each chapter operates the same instrument. Scroll position is the clock,
// so reversing, using an anchor link and resizing all lead to the same pose.
const poses = {
  top:        { pitch: -.43, yaw: -.82, roll:  .42, tilt:  .20, wings: 0,   tips: 0,  focus: 0,  antenna: 0,  signal: 0 },
  about:      { pitch: -.51, yaw:  .48, roll: -.44, tilt:  .06, wings: 1,   tips: 0,  focus: .2, antenna: 0,  signal: 0 },
  experience: { pitch:  .63, yaw:  .38, roll:  .52, tilt: -.27, wings: 1,   tips: 1,  focus: .4, antenna: 0,  signal: 0 },
  projects:   { pitch:  .37, yaw: -.31, roll: -.28, tilt:  .28, wings: .92, tips: 1,  focus: 1,  antenna: 0,  signal: 0 },
  skills:     { pitch: -.41, yaw: -.76, roll: -.52, tilt:  .65, wings: 1,   tips: 1,  focus: .6, antenna: .5, signal: 0 },
  education:  { pitch: -.56, yaw:  .55, roll:  .54, tilt:  .12, wings: 1,   tips: 1,  focus: .3, antenna: 1,  signal: 0 },
  contact:    { pitch:  .28, yaw: -.74, roll: -.52, tilt: -.34, wings: 1,   tips: 1,  focus: 1,  antenna: 1,  signal: 1 },
} satisfies Record<string, Pose>;

type Chapter = keyof typeof poses;
type Stop = {
  scroll: number; x: number; y: number; size: number; opacity: number;
  pose: Pose;
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Measure resting layout only on resize. Using offsets keeps title and
// gallery entrance transforms out of the trajectory.
export function planFlight() {
  const width = document.documentElement.clientWidth;
  const nav = document.querySelector("header")!.offsetHeight;
  const height = window.innerHeight - nav;
  const compact = width <= 900;
  const stops: Stop[] = [];
  const chapters = Object.keys(poses) as Chapter[];
  const size = Math.min(width * .35, height * .64, 520);

  for (const id of chapters) {
    const section = document.getElementById(id)!;
    const chapter = section.closest<HTMLElement>(".chapter")!;
    const start = chapter.offsetTop - nav;
    const travel = Math.max(0, chapter.offsetHeight - height);
    const end = start + travel;
    const inset = section.offsetLeft;
    // Short sections are centred in a full-height grid. Anchor links land
    // on the section itself, several lines after the start of its sky.
    const margin = (chapter.offsetHeight - section.offsetHeight) / 2;
    const anchor = start + margin;
    const top = nav + parseFloat(getComputedStyle(section).paddingTop);
    const head = section.querySelector<HTMLElement>("h2");
    const heading = head?.offsetHeight ?? 0;
    const pose = poses[id];
    const previous = stops.at(-1)?.pose ?? pose;
    function stop(scroll: number, x: number, y: number, size: number, opacity = 1, state = pose) {
      stops.push({ scroll, x, y, size, opacity, pose: state });
    }
    if (compact) {
      // Follow the heading at native scroll speed, then tuck into the
      // outside margin while the paragraphs move past.
      const right = width - inset * .51;
      const small = Math.min(inset * 1.32, 55);
      const project = id === "projects";
      const y = project && width <= 700 ? top + heading + 40 : top + heading / 2;
      if (id === "top") {
        stop(start, width * (width <= 700 ? .84 : .51), top + margin + 12, Math.min(146, width * .38));
      } else if (id === "contact") {
        stop(start - height * .59, right, nav + height * .65, small, .62, previous);
        stop(start, width * .67, top + margin - 89, Math.min(width * .65, 224));
      } else {
        const x = width * (project && width > 700 ? .62 : .81);
        const span = Math.min(width * (id === "about" ? .45 : .32), 170);
        const approach = Math.max(0, innerHeight - y);
        stop(anchor - approach * .83, right, y + approach * .83, small, .62, previous);
        stop(anchor - approach * .48, x, y + approach * .48, span);
        stop(anchor, x, y, span);
      }
      if (id !== "contact") {
        stop(anchor + Math.max(40, y - nav - 20), right, nav + 25, small, .62);
      }
      continue;
    }

    const left = inset + section.offsetWidth * .182;
    const small = Math.min(inset, 125);
    // Travel horizontally in the space between two chapters. Keep the
    // altitude locked to that gap even while banking through a turn.
    if (id === "projects" || id === "contact" || id === "skills") {
      const from = id === "skills" ? width - inset * .52 : left;
      const to = id === "projects" ? width * .63 : id === "skills" ? inset * .5 : width - inset * .56;
      stop(start - height * .74, from, nav + height * .74, small * 1.2, .87, previous);
      stop(start - height * .28, to, nav + height * .28, small, .8, previous);
    }
    if (id === "top") {
      stop(start, width * .496, nav + height * .76, Math.min(size * .47, 204));
    } else if (id === "projects") {
      stop(start, width * .63, top + heading * .51, Math.min(width * .18, 235));
      if (travel > 0) {
        stop(start + Math.min(220, travel * .5), width - inset * .46, nav + height * .42, small, .7);
        stop(end, width - inset * .51, nav + height * .68, Math.min(inset * 1.2, 188), .82);
      }
    } else if (id === "contact") {
      stop(start, width - inset - section.offsetWidth * .171, top + margin + heading * .88, size * 1.08);
    } else {
      const bottom = top + margin + heading;
      const room = Math.max(100, innerHeight - bottom);
      const y = bottom + room * .46;
      const span = Math.min(size, room * 1.06);
      // Clear the whole title, including the two-line Education heading,
      // before swinging back into the open left column.
      if (id !== "skills") {
        stop(start - height * .59, inset * .5, nav + height * .55, small, .75, previous);
      }
      const pass = Math.min(height * (id === "skills" ? .21 : .42), room * .63);
      stop(start - pass, inset * .5, bottom + pass + small * .45, small, .8, previous);
      stop(start, left, y, span);
      if (margin > 0) stop(anchor, left + span * .025, y - margin * .46, span);
      if (travel > 0) {
        stop(end, left + size * .06, y - room * .09, span * .9);
      }
    }
  }

  return (scroll: number) => {
    const next = stops.findIndex(point => point.scroll > scroll);
    if (next < 0) return stops[stops.length - 1]!;
    if (next === 0) return stops[0]!;
    const a = stops[next - 1]!, b = stops[next]!;
    const p = (scroll - a.scroll) / (b.scroll - a.scroll);
    const t = p * p * (3 - 2 * p);
    const pose = { ...a.pose };
    for (const key of Object.keys(pose) as (keyof Pose)[]) {
      pose[key] = mix(a.pose[key], b.pose[key], t);
    }
    const cross = Math.abs(b.x - a.x) > width * .35;
    const arc = Math.sin(t * Math.PI);
    pose.roll += arc * Math.sign(b.x - a.x) * (cross ? .55 : .23);
    return {
      scroll, pose,
      x: mix(a.x, b.x, t),
      y: mix(a.y, b.y, compact || cross ? p : t),
      size: mix(a.size, b.size, t) * (cross ? 1 - arc * .21 : 1),
      opacity: mix(a.opacity, b.opacity, t),
    };
  };
}
