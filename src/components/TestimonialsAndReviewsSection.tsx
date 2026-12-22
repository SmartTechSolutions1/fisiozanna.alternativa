import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import {
  CONTACT,
  GOOGLE_REVIEW_LINKS,
  GOOGLE_REVIEWS,
} from '../data/fisiozannaData';
import { GoogleGIcon } from './GoogleGIcon';
import { Reveal } from './ScrollMotion';

export function TestimonialsAndReviewsSection() {
  const reviews = useMemo(() => GOOGLE_REVIEWS, []);

  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = ((index % reviews.length) + reviews.length) % reviews.length;
    const targetCard = track.children[bounded] as HTMLElement | undefined;
    if (!targetCard) return;

    const targetLeft =
      targetCard.offsetLeft - (track.clientWidth - targetCard.clientWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
    setActiveIndex(bounded);
  }, [reviews.length]);

  const handleNext = useCallback(() => {
    scrollToIndex(activeIndex + 1);
  }, [activeIndex, scrollToIndex]);

  const handlePrev = useCallback(() => {
    scrollToIndex(activeIndex - 1);
  }, [activeIndex, scrollToIndex]);

  // Keep active dot synced during manual drag/scroll
  const handleTrackScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.clientWidth / 2;
      const dist = Math.abs(elCenter - center);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  // Gentle auto-play respecting pause, hover, and prefers-reduced-motion
  useEffect(() => {
    if (!isPlaying || isHovered) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      scrollToIndex(activeIndex + 1);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [activeIndex, isHovered, isPlaying, scrollToIndex]);

  return (
    <section
      id="testimonios"
      className="scroll-mt-20 bg-[#EAF5FC] py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Google Maps reviews carousel */}
        <div>
          <Reveal variant="auto" className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm font-semibold text-[#4B7018] mb-1.5">
              Voces que nos inspiran
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10214B]">
              Historias de familias que confían en nosotros
            </h2>
          </Reveal>

          <Reveal variant="zoom">
          <div
            className="relative rounded-[2.5rem] bg-white border-2 border-[#C2E783] shadow-xl p-6 sm:p-10"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Header bar matching reference */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-7 border-b border-[#E6ECEF]">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#DCE5E9] bg-[#FBFDFD] font-display font-bold text-sm text-[#10214B] shadow-sm">
                  <GoogleGIcon className="w-5 h-5" />
                  Google
                </span>

                <div className="flex items-center gap-2.5">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#10214B] tabular-nums leading-none">
                    5.0
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-[#F5B400]"
                    aria-label="Calificación promedio de 5 de 5 estrellas"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 sm:w-5 sm:h-5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-sm sm:text-base font-bold text-[#475569] tabular-nums">
                    {GOOGLE_REVIEW_LINKS.length} opiniones
                  </span>
                </div>
              </div>

              <a
                href={CONTACT.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#10214B] hover:bg-[#6E9F29] text-white font-display text-sm font-bold shadow-md hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
              >
                Escribir una reseña
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Horizontal carousel with edge arrows and peeking cards */}
            <div className="relative mt-8">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Reseña anterior"
                className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-[#F4FAEA] hover:bg-[#ECF5DA] border-2 border-[#B6DC6E] text-[#10214B] shadow-md absolute -left-5 top-1/2 -translate-y-1/2 z-10 hover:scale-105 transition-all"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <div
                ref={trackRef}
                onScroll={handleTrackScroll}
                role="region"
                aria-label="Carrusel de reseñas en Google Maps"
                className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 -mx-2 px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="snap-center shrink-0 w-[86%] sm:w-[46%] lg:w-[31%] rounded-[2rem] bg-white border-2 border-[#E2E8F0] hover:border-[#C2E783] shadow-sm hover:shadow-md p-6 flex flex-col justify-between gap-5 transition-all"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className="w-12 h-12 rounded-full text-white font-display font-bold text-base flex items-center justify-center shrink-0 tabular-nums shadow-sm"
                          style={{ backgroundColor: review.avatarBg }}
                        >
                          {review.initials}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#10214B] leading-tight truncate">
                          {review.author}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex items-center gap-0.5 text-[#F5B400]"
                          aria-label="5 estrellas"
                        >
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className="w-3.5 h-3.5 fill-current"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-[#64748B]">
                          {review.relativeTime}
                        </span>
                      </div>

                      {review.text ? (
                        <p className="text-sm sm:text-[0.95rem] text-[#334155] leading-relaxed line-clamp-4 min-h-[5.5rem]">
                          {review.text}
                        </p>
                      ) : (
                        <p className="text-sm sm:text-[0.95rem] text-[#64748B] italic leading-relaxed min-h-[5.5rem]">
                          Calificación de 5 estrellas verificada en Google Maps.
                        </p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#E6ECEF] flex items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#475569] whitespace-nowrap">
                        <span className="hidden min-[430px]:inline">Publicado en</span>
                        <GoogleGIcon className="w-4 h-4 shrink-0" />
                        <span className="font-bold text-[#10214B]">Google</span>
                      </span>

                      <a
                        href={review.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-display font-bold text-[#4B7018] hover:text-[#10214B] whitespace-nowrap transition-colors"
                      >
                        Ver reseña
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente reseña"
                className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-[#F4FAEA] hover:bg-[#ECF5DA] border-2 border-[#B6DC6E] text-[#10214B] shadow-md absolute -right-5 top-1/2 -translate-y-1/2 z-10 hover:scale-105 transition-all"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom dots + pause/play toggle (NO slide counter as requested) */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Reseña anterior"
                className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F4FAEA] border-2 border-[#B6DC6E] text-[#10214B] shrink-0"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <div
                className="hidden sm:flex items-center gap-1.5 flex-wrap justify-center"
                role="group"
                aria-label="Navegar entre reseñas"
              >
                {reviews.map((review, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={`dot-${review.id}`}
                      type="button"
                      onClick={() => scrollToIndex(idx)}
                      aria-label={`Ir a ${review.author}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-6 bg-[#10214B]'
                          : 'w-2 bg-[#CBD5E1] hover:bg-[#8BC236]'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pausar carrusel' : 'Reanudar carrusel'}
                aria-pressed={!isPlaying}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F4FAEA] hover:bg-[#ECF5DA] border-2 border-[#C2E783] text-[#10214B] transition-colors shrink-0"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente reseña"
                className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F4FAEA] border-2 border-[#B6DC6E] text-[#10214B] shrink-0"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
