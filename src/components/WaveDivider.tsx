import { useEffect, useRef } from 'react';
import { computeElementProgress, computeWaveShift } from '../utils/scrollMath';

interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}

export function WaveDivider({ topColor, bottomColor, flip = false }: WaveDividerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const svg = svgRef.current;
    if (!wrapper || !svg) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = wrapper.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      const progress = computeElementProgress(rect.top, rect.height, window.innerHeight);
      const shift = computeWaveShift(progress, flip ? -44 : 44);
      svg.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)${flip ? ' scaleX(-1)' : ''}`;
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
  }, [flip]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="w-full overflow-hidden leading-none -my-px select-none"
      style={{ backgroundColor: topColor }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="w-[116%] -ml-[8%] h-10 sm:h-14 lg:h-[72px] block scroll-parallax"
        style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      >
        <path
          d="M0 36C180 78 360 0 540 24C720 48 900 72 1080 42C1260 12 1365 24 1440 36V72H0V36Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
