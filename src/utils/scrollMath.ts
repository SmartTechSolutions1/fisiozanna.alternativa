/**
 * Pure math helpers for continuous scroll-linked motion and transitions.
 */

export function clamp(value: number, min: number, max: number): number {
  if (min > max) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Returns global document scroll progress in [0, 1].
 */
export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const maxScroll = Math.max(0, scrollHeight - innerHeight);
  if (maxScroll === 0) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

/**
 * Returns an element's centered progress across the viewport in [-1, 1].
 * -1: element is just entering/below bottom of viewport
 *  0: element center aligns with viewport center
 * +1: element is just exiting/above top of viewport
 */
export function computeElementProgress(
  elementTop: number,
  elementHeight: number,
  viewportHeight: number
): number {
  if (viewportHeight <= 0) return 0;
  const elementCenter = elementTop + elementHeight / 2;
  const viewportCenter = viewportHeight / 2;
  const travel = (viewportHeight + elementHeight) / 2;
  if (travel <= 0) return 0;
  return clamp((viewportCenter - elementCenter) / travel, -1, 1);
}

/**
 * Maps progress in [-1, 1] to a parallax offset in [-amplitude, amplitude].
 */
export function computeParallaxOffset(progress: number, amplitude: number): number {
  return clamp(progress, -1, 1) * amplitude;
}

/**
 * Maps progress in [-1, 1] to a smooth subtle zoom factor.
 * Peaks at `maxScale` near center (0) and settles at `minScale` at edges (±1).
 */
export function computeScrollScale(
  progress: number,
  minScale = 1.03,
  maxScale = 1.11
): number {
  const p = clamp(progress, -1, 1);
  const weight = 1 - Math.abs(p);
  return minScale + (maxScale - minScale) * weight;
}

/**
 * Returns a gentle horizontal wave sway in pixels for divider SVGs.
 */
export function computeWaveShift(progress: number, maxShiftPx = 36): number {
  return Math.sin(clamp(progress, -1, 1) * Math.PI * 0.5) * maxShiftPx;
}
