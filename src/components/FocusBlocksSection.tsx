import { useState } from 'react';
import { Check } from 'lucide-react';
import { ASSETS, FOCUS_AREAS, type FocusArea } from '../data/fisiozannaData';
import { ClinicImage } from './ClinicImage';
import { Reveal, ScrollParallax } from './ScrollMotion';

const TAB_ACCENTS: Record<FocusArea['id'], { text: string; bar: string; icon: string }> = {
  motor: { text: 'text-[#4B7018]', bar: 'bg-[#6E9F29]', icon: '#6E9F29' },
  aprendizaje: { text: 'text-[#1D5E96]', bar: 'bg-[#3A8FD6]', icon: '#3A8FD6' },
  sensorial: { text: 'text-[#9A6500]', bar: 'bg-[#E69815]', icon: '#E69815' },
  comunicacion: { text: 'text-[#B24031]', bar: 'bg-[#E86A58]', icon: '#E86A58' },
  autonomia: { text: 'text-[#10214B]', bar: 'bg-[#10214B]', icon: '#10214B' },
};

export function FocusBlocksSection() {
  const [activeId, setActiveId] = useState<FocusArea['id']>('motor');
  const activeFocus = FOCUS_AREAS.find((item) => item.id === activeId) ?? FOCUS_AREAS[0];
  const accent = TAB_ACCENTS[activeFocus.id];

  return (
    <section id="modelo" className="scroll-mt-20 bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <Reveal variant="auto" className="max-w-3xl">
            <p className="text-sm font-semibold text-[#4B7018] tracking-wide mb-2">
              A tu ritmo
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#10214B] leading-[1.08] [text-wrap:balance]">
              Cinco caminos distintos.{' '}
              <span className="block sm:inline text-[#6E9F29]">Un mismo objetivo.</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#475569] max-w-xl leading-relaxed">
              Impulsar la vida diaria de tu hijo eligiendo lo que hoy más necesita.
            </p>
          </Reveal>

          <ScrollParallax offsetY={-28} rotate={6} className="hidden md:block w-28 shrink-0">
            <div className="animate-float-reverse">
              <ClinicImage
                filename={ASSETS.mascotPlay}
                alt="Personaje de Fisiozanna jugando con bloques"
                className="w-full h-auto mix-blend-multiply"
              />
            </div>
          </ScrollParallax>
        </div>

        {/* Clean editorial underline tabs (no pill boxes or filled containers) */}
        <Reveal variant="auto" delay={50}>
          <div
            role="tablist"
            aria-label="Enfoques de intervención por bloque"
            className="flex flex-wrap gap-x-7 sm:gap-x-10 gap-y-2 border-b border-[#E2E8F0] mb-10 lg:mb-14"
          >
            {FOCUS_AREAS.map((area) => {
              const isSelected = area.id === activeId;
              const style = TAB_ACCENTS[area.id];
              return (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${area.id}`}
                  id={`tab-${area.id}`}
                  onClick={() => setActiveId(area.id)}
                  className={`relative pb-4 pt-2 font-display text-base sm:text-lg font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10214B] ${
                    isSelected
                      ? 'text-[#10214B]'
                      : 'text-[#64748B] hover:text-[#10214B]'
                  }`}
                >
                  {area.shortTitle}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-[1px] h-[3px] rounded-full transition-all duration-300 ${
                      isSelected ? `${style.bar} opacity-100 scale-x-100` : 'opacity-0 scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Unboxed editorial 2-column content */}
        <Reveal variant="auto" delay={80}>
          <div
            role="tabpanel"
            id={`panel-${activeFocus.id}`}
            aria-labelledby={`tab-${activeFocus.id}`}
            className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center"
          >
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3] bg-[#F7F8F6]">
                <ScrollParallax
                  offsetY={16}
                  minScale={1.03}
                  maxScale={1.1}
                  className="w-full h-full"
                >
                  <ClinicImage
                    key={activeFocus.id}
                    filename={activeFocus.image}
                    alt={activeFocus.imageAlt}
                    className="w-full h-full object-cover object-top scale-[1.03] animate-image-zoom"
                  />
                </ScrollParallax>
              </div>
            </div>

            <div
              key={`copy-${activeFocus.id}`}
              className="lg:col-span-6 flex flex-col justify-center animate-panel-pop"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className={`w-8 h-[2px] ${accent.bar}`} />
                <p className={`text-xs font-bold tracking-wider uppercase tabular-nums ${accent.text}`}>
                  Bloque {activeFocus.index} de 05
                </p>
              </div>

              <h3 className="mt-3 font-display text-3xl sm:text-[2.65rem] font-bold tracking-tight text-[#10214B] leading-[1.1] [text-wrap:balance]">
                {activeFocus.title}
              </h3>

              <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-[#182F66] leading-snug">
                {activeFocus.summary}
              </p>

              <p className="mt-3 text-base sm:text-[1.05rem] text-[#475569] leading-relaxed max-w-lg">
                {activeFocus.description}
              </p>

              <ul className="mt-7 pt-6 border-t border-[#E2E8F0] space-y-3.5 max-w-md">
                {activeFocus.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-base font-semibold text-[#10214B]"
                  >
                    <Check
                      className="w-5 h-5 shrink-0 stroke-[2.5]"
                      style={{ color: accent.icon }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-[#10214B] hover:bg-[#6E9F29] rounded-full shadow-md hover:-translate-y-0.5 transition-all"
                >
                  Consultar {activeFocus.shortTitle.toLowerCase()}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
