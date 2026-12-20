// Read styles after next-themes updates the root. Keep geometry and motion
// intact while changing the colours, including switches in another tab.
export function watchCanvasPalette(
  canvas: HTMLCanvasElement,
  update: (style: CSSStyleDeclaration) => void,
) {
  const refresh = () => update(getComputedStyle(canvas));
  const observer = new MutationObserver(refresh);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  refresh();
  return () => observer.disconnect();
}
