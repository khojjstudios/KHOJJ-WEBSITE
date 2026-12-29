export const clamp = (value: number) => Math.min(1, Math.max(0, value));
export const range = (start: number, end: number, value: number) =>
  clamp((value - start) / (end - start));
export const smooth = (start: number, end: number, value: number) => {
  const p = range(start, end, value);
  return p * p * (3 - 2 * p);
};
/** Native scroll remains in control; one frame updates the scene's visual layers. */
export function observeScrollScene(
  element: HTMLElement,
  update: (progress: number, rect: DOMRect) => void,
) {
  let frame = 0;
  const render = () => {
    frame = 0;
    const rect = element.getBoundingClientRect();
    const p = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));
    update(p, rect);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  const resize = new ResizeObserver(schedule);
  resize.observe(element);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  schedule();
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
