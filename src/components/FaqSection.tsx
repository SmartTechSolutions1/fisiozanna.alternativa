import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ASSETS, FAQ_CATEGORIES, type FaqCategory } from '../data/fisiozannaData';
import { filterFaqs } from '../utils/fisiozannaLogic';
import { ClinicImage } from './ClinicImage';
import { Reveal, ScrollParallax } from './ScrollMotion';

export function FaqSection() {
  const [category, setCategory] = useState<FaqCategory['id']>('todos');
  const [openId, setOpenId] = useState<string>('seguro');

  const filteredFaqs = useMemo(() => filterFaqs(category, ''), [category]);

  return (
    <section id="preguntas" className="scroll-mt-20 bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-5">
            <Reveal variant="left">
              <p className="text-sm font-semibold text-[#4B7018] mb-1">
                Estamos para orientarte
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10214B] leading-tight">
                Resolvemos tus dudas con claridad
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#334155]">
                Queremos que vengas tranquilo: aquí está lo esencial sobre seguros, citas y apoyos.
              </p>
            </Reveal>

            <ScrollParallax offsetY={-36} rotate={7} className="hidden lg:block w-44">
              <div className="animate-float-reverse">
                <ClinicImage
                  filename={ASSETS.mascotPeek}
                  alt="Personaje de Fisiozanna atento para resolver dudas frecuentes"
                  className="w-full h-auto mix-blend-multiply"
                />
              </div>
            </ScrollParallax>
          </div>

          <Reveal variant="auto" delay={70} className="lg:col-span-8">
            <div
              role="group"
              aria-label="Filtrar preguntas frecuentes por categoría"
              className="flex flex-wrap gap-2 mb-6"
            >
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-[#10214B] text-white shadow-sm'
                        : 'bg-[#F3F6FB] text-[#334155] hover:bg-[#E6EBF5]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              {filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-[1.5rem] transition-colors ${
                      isOpen ? 'bg-[#F4FAEA]' : 'bg-[#F7F8F6] hover:bg-[#F3F6FB]'
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? '' : item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
                      >
                        <span className="font-display text-base sm:text-lg font-semibold text-[#10214B]">
                          {item.question}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                            isOpen
                              ? 'bg-[#6E9F29] text-white rotate-180'
                              : 'bg-white text-[#10214B]'
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="px-6 pb-5 pr-12 text-sm sm:text-base text-[#334155] leading-relaxed space-y-1.5 animate-faq-expand"
                      >
                        <p>{item.answer}</p>
                        {item.note && (
                          <p className="text-xs sm:text-sm text-[#475569] italic">
                            {item.note}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
