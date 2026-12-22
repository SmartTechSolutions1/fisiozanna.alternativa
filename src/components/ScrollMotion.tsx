import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  computeElementProgress,
  computeParallaxOffset,
  computeScrollProgress,
  computeScrollScale,
} from '../utils/scrollMath';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Playful multi-color scroll progress bar anchored under the sticky header.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el || prefersReducedMotion()) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const progress = computeScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      el.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="w-full h-1 bg-[#10214B]/5 overflow-hidden">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#6E9F29] via-[#3A8FD6] via-60% to-[#F2A918]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

export type RevealVariant = 'auto' | 'up' | 'down' | 'left' | 'right' | 'zoom' | 'flip';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

/**
 * Bidirectional scroll-reveal wrapper.
 * Replays smoothly both when scrolling down and when scrolling back up.
 */
export function Reveal({
  children,
  variant = 'auto',
  delay = 0,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeVariant, setActiveVariant] = useState<Exclude<RevealVariant, 'auto'>>(
    variant === 'auto' ? 'up' : variant
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (variant === 'auto') {
              // Entering from above viewport (scrolling up) -> glide down slightly
              // Entering from below viewport (scrolling down) -> glide up slightly
              const enteringFromTop = entry.boundingClientRect.top < 0;
              setActiveVariant(enteringFromTop ? 'down' : 'up');
            }
            setVisible(true);
          } else {
            // Reset cleanly when offscreen so scrolling back replays the transition
            if (variant === 'auto') {
              const exitedTop = entry.boundingClientRect.bottom <= 0;
              setActiveVariant(exitedTop ? 'down' : 'up');
            }
            setVisible(false);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [variant]);

  const style = {
    '--reveal-delay': visible ? `${delay}ms` : '0ms',
  } as CSSProperties;

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      data-variant={activeVariant}
      style={style}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
}

interface ScrollParallaxProps {
  children: ReactNode;
  offsetY?: number;
  offsetX?: number;
  rotate?: number;
  minScale?: number;
  maxScale?: number;
  className?: string;
}

/**
 * Continuous GPU-composited scroll parallax & depth-zoom wrapper.
 * Updates smoothly on both scroll up and scroll down.
 */
export function ScrollParallax({
  children,
  offsetY = 0,
  offsetX = 0,
  rotate = 0,
  minScale,
  maxScale,
  className = '',
}: ScrollParallaxProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || prefersReducedMotion()) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = outer.getBoundingClientRect();
      const progress = computeElementProgress(rect.top, rect.height, window.innerHeight);

      // Only compute transforms when near viewport
      if (rect.bottom < -320 || rect.top > window.innerHeight + 320) {
        return;
      }

      const tx = offsetX ? computeParallaxOffset(progress, offsetX) : 0;
      const ty = offsetY ? computeParallaxOffset(progress, offsetY) : 0;
      const rot = rotate ? computeParallaxOffset(progress, rotate) : 0;
      const sc =
        minScale !== undefined && maxScale !== undefined
          ? computeScrollScale(progress, minScale, maxScale)
          : 1;

      inner.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [offsetX, offsetY, rotate, minScale, maxScale]);

  return (
    <div ref={outerRef} className={className}>
      <div ref={innerRef} className="scroll-parallax w-full h-full">
        {children}
      </div>
    </div>
  );
}
