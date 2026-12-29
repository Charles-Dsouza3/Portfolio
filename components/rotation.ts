import type { RefObject } from "react";
type View = { pitch: number; yaw: number };

export function connectRotation(
  canvas: HTMLCanvasElement,
  playback: RefObject<boolean>,
  setSize: (size: number) => void,
  render: (view: View, elapsedMs: number) => void,
  view: View = { pitch: 0, yaw: 0 },
) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false,
    frame = 0,
    last = 0;
  let pitch = view.pitch,
    yaw = view.yaw,
    hoverX = 0,
    hoverY = 0;
  let drag: { x: number; y: number; id: number } | null = null;
  function draw(time: number) {
    if (!visible) return;
    const spinning = !motion.matches && !playback.current;
    const elapsed = last ? Math.min(50, time - last) : 1000 / 60;
    const factor = motion.matches ? 1 : 1 - Math.pow(.87, elapsed * .06);
    const dx = pitch + hoverY - view.pitch;
    const dy = yaw + hoverX - view.yaw;
    view.pitch += dx * factor;
    view.yaw += dy * factor;
    const delta = spinning && last ? Math.min(50, time - last) : 0;
    last = time;
    render(view, delta);
    if (spinning || Math.abs(dx) + Math.abs(dy) > 0.001)
      frame = requestAnimationFrame(draw);
    else frame = last = 0;
  }
  function wake() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const size = Math.min(
      1500,
      Math.round(canvas.clientWidth * devicePixelRatio),
    );
    setSize(size);
    wake();
  }
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
  }
  function move(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    if (drag && drag.id === e.pointerId) {
      yaw += ((e.clientX - drag.x) * 5) / rect.width;
      pitch += ((e.clientY - drag.y) * 5) / rect.height;
      drag.x = e.clientX;
      drag.y = e.clientY;
    } else if (!motion.matches && e.pointerType === "mouse") {
      hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.4;
      hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 1.4;
    }
    wake();
  }
  function end(e: PointerEvent) {
    if (drag?.id !== e.pointerId) return;
    drag = null;
  }
  function keyboard(e: KeyboardEvent) {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
      return;
    e.preventDefault();
    if (e.key === "ArrowLeft") yaw -= 0.2;
    if (e.key === "ArrowRight") yaw += 0.2;
    if (e.key === "ArrowUp") pitch -= 0.2;
    if (e.key === "ArrowDown") pitch += 0.2;
    wake();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (visible) resize();
  });
  observer.observe(canvas);
  const controller = new AbortController();
  const options = { signal: controller.signal };
  window.addEventListener("resize", resize, options);
  motion.addEventListener("change", wake, options);
  canvas.addEventListener("pointerdown", down, options);
  canvas.addEventListener("pointermove", move, options);
  canvas.addEventListener("lostpointercapture", end, options);
  canvas.addEventListener("keydown", keyboard, options);
  canvas.addEventListener("playbackchange", wake, options);
  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}
