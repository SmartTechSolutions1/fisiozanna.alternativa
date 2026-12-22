import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Star, X } from 'lucide-react';
import { CONTACT, GOOGLE_REVIEWS } from '../data/fisiozannaData';
import { GoogleGIcon } from './GoogleGIcon';

export function GoogleReviewsWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 left-4 z-40 flex flex-col items-start max-w-[calc(100vw-2rem)]"
    >
      {isOpen && (
        <div
          id="floating-google-reviews-panel"
          role="dialog"
          aria-label="Reseñas verificadas en Google Maps"
          className="mb-3 w-[340px] max-w-[calc(100vw-2rem)] rounded-[1.75rem] bg-white border border-[#DCE5E9] shadow-2xl overflow-hidden animate-panel-pop"
        >
          <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E6ECEF] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <GoogleGIcon className="w-4 h-4 shrink-0" />
              <p className="font-display text-sm font-bold text-[#10214B] truncate">
                Opiniones de Google Maps
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar reseñas"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#64748B] hover:text-[#10214B] hover:bg-[#E2E8F0] transition-colors shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-[330px] overflow-y-auto divide-y divide-[#E6ECEF] overscroll-contain">
            {GOOGLE_REVIEWS.map((review) => (
              <a
                key={`widget-${review.id}`}
                href={review.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 px-4 py-3.5 hover:bg-[#F8FBF2] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full text-white font-display font-bold text-xs flex items-center justify-center shrink-0 shadow-sm mt-0.5"
                  style={{ backgroundColor: review.avatarBg }}
                >
                  {review.initials}
                </span>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-sm font-bold text-[#10214B] leading-snug">
                      {review.author}
                    </p>
                    <GoogleGIcon className="w-4 h-4 shrink-0 mt-0.5" />
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className="flex items-center gap-0.5 text-[#10214B]"
                      aria-label="5 estrellas"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-2.5 h-2.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-[#64748B]">
                      {review.relativeTime}
                    </span>
                  </div>

                  {review.text ? (
                    <p className="text-xs text-[#334155] leading-relaxed line-clamp-3">
                      {review.text}
                    </p>
                  ) : (
                    <p className="text-xs text-[#64748B] italic leading-relaxed">
                      Calificación de 5 estrellas verificada en Google Maps.
                    </p>
                  )}
                </div>
              </a>
            ))}
          </div>

          <div className="p-3 bg-white border-t border-[#E6ECEF]">
            <a
              href={CONTACT.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#10214B] hover:bg-[#6E9F29] text-white font-display text-xs sm:text-sm font-bold shadow-md transition-colors"
            >
              Ver más reseñas y ubicación
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="floating-google-reviews-panel"
        aria-label={
          isOpen
            ? 'Ocultar widget de reseñas de Google Maps'
            : 'Ver 29 reseñas de 5.0 estrellas en Google Maps'
        }
        className="flex items-center rounded-2xl bg-white/95 backdrop-blur-md border border-[#D8E1E8] shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all overflow-hidden text-left"
      >
        <span className="px-3.5 py-3 border-r border-[#E2E8F0] flex items-center justify-center shrink-0">
          <GoogleGIcon className="w-6 h-6 sm:w-7 sm:h-7" />
        </span>

        <span className="px-3.5 sm:px-4 py-2.5 flex items-center gap-3">
          <span className="flex flex-col leading-none">
            <span className="flex items-center gap-1.5">
              <span className="font-display text-sm sm:text-base font-bold text-[#D97706] tabular-nums">
                5.0
              </span>
              <span
                className="flex items-center gap-0.5 text-[#D97706]"
                aria-hidden="true"
              >
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star key={starIdx} className="w-3 h-3 fill-current" />
                ))}
              </span>
            </span>
            <span className="mt-1 text-[10px] font-bold tracking-wider uppercase text-[#475569] whitespace-nowrap">
              {GOOGLE_REVIEWS.length} reseñas · Google Maps
            </span>
          </span>

          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
          ) : (
            <ChevronUp className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
          )}
        </span>
      </button>
    </div>
  );
}
