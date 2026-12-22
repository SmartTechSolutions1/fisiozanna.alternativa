import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CARE_PLUS_ITEMS,
  CONTACT,
  INTENSIVE_PROGRAMS,
  PROGRAM_TIERS,
} from '../data/fisiozannaData';
import { Reveal } from './ScrollMotion';

type ProgramMode = 'regulares' | 'intensivos';

function cardClasses(variant: 'lime' | 'white' | 'navy'): string {
  if (variant === 'navy') {
    return 'bg-[#10214B] text-white border-2 border-[#10214B] shadow-xl';
  }
  if (variant === 'lime') {
    return 'bg-[#FBFDF7] text-[#10214B] border-2 border-[#C2E783] shadow-sm';
  }
  return 'bg-white text-[#10214B] border-2 border-[#DCE5E9] shadow-sm';
}

export function ProgramsSection() {
  const [mode, setMode] = useState<ProgramMode>('regulares');
  const programExtras = CARE_PLUS_ITEMS.filter(
    (item) =>
      item.title === 'Método RODEA escolar' ||
      item.title === 'Conectando Familias'
  );

  const intensiveWhatsAppUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hola Fisiozanna, me gustaría recibir informes sobre los Programas Intensivos.'
  )}`;

  return (
    <section
      id="programas"
      className="scroll-mt-20 bg-[#F4FAEA] py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered segmented toggle inspired by reference, in Fisiozanna curvy aesthetic */}
        <Reveal variant="zoom" className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="Tipo de programas de Fisiozanna"
            className="inline-flex flex-nowrap justify-center items-center gap-1 sm:gap-2 p-1.5 sm:p-2 rounded-full bg-white border-2 border-[#C2E783] shadow-md max-w-full"
          >
            <button
              type="button"
              role="tab"
              id="tab-regulares"
              aria-selected={mode === 'regulares'}
              aria-controls="panel-programas-regulares"
              onClick={() => setMode('regulares')}
              className={`px-3.5 sm:px-8 py-2.5 sm:py-3 rounded-full font-display text-xs sm:text-base font-bold transition-all duration-300 whitespace-nowrap ${
                mode === 'regulares'
                  ? 'bg-[#10214B] text-white shadow-md scale-[1.02]'
                  : 'text-[#10214B] hover:bg-[#F4FAEA]'
              }`}
            >
              Programas Regulares
            </button>
            <button
              type="button"
              role="tab"
              id="tab-intensivos"
              aria-selected={mode === 'intensivos'}
              aria-controls="panel-programas-intensivos"
              onClick={() => setMode('intensivos')}
              className={`px-3.5 sm:px-8 py-2.5 sm:py-3 rounded-full font-display text-xs sm:text-base font-bold transition-all duration-300 whitespace-nowrap ${
                mode === 'intensivos'
                  ? 'bg-[#10214B] text-white shadow-md scale-[1.02]'
                  : 'text-[#10214B] hover:bg-[#F4FAEA]'
              }`}
            >
              Programas Intensivos
            </button>
          </div>
        </Reveal>

        <div className="border-t border-[#D3E5B0] pt-9">
          {mode === 'regulares' ? (
            <div
              key="regulares"
              id="panel-programas-regulares"
              role="tabpanel"
              aria-labelledby="tab-regulares"
              className="animate-panel-pop"
            >
              <div className="max-w-2xl mb-10">
                <p className="text-xs sm:text-sm font-bold tracking-wide text-[#4B7018] uppercase mb-2">
                  Planes de 4, 8, 10, 12, 15 y 20 sesiones · Pensados para tu familia
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10214B]">
                  Un plan hecho a su ritmo
                </h2>
                <p className="mt-2.5 text-base text-[#334155]">
                  No se trata de llenar la agenda, sino de acompañarlo con constancia para ver logros reales en casa y en la escuela.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PROGRAM_TIERS.map((tier, idx) => {
                  const isNavy = tier.cardVariant === 'navy';
                  return (
                    <Reveal
                      key={tier.id}
                      variant={idx % 2 === 0 ? 'auto' : 'zoom'}
                      delay={(idx % 3) * 70}
                      className="h-full"
                    >
                      <article
                        data-testid={`program-card-${tier.id}`}
                        className={`${cardClasses(
                          tier.cardVariant
                        )} h-full rounded-[2rem] rounded-tl-[2.75rem] rounded-br-[2.75rem] p-7 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl`}
                      >
                        <div>
                          <div className="flex items-start gap-3 mb-4">
                            <span
                              aria-hidden="true"
                              className="w-4 h-4 rounded-full shrink-0 mt-1.5 shadow-sm"
                              style={{ backgroundColor: tier.dotHex }}
                            />
                            <h3
                              className={`font-display text-xl sm:text-[1.35rem] font-bold leading-snug ${
                                isNavy ? 'text-white' : 'text-[#10214B]'
                              }`}
                            >
                              {tier.name} ({tier.sessions} ses.) – {tier.label}
                            </h3>
                          </div>

                          <p
                            className={`text-sm sm:text-base leading-relaxed ${
                              isNavy ? 'text-white/90' : 'text-[#334155]'
                            }`}
                          >
                            <span
                              className={`font-display font-bold ${
                                isNavy ? 'text-[#C2E783]' : 'text-[#10214B]'
                              }`}
                            >
                              &ldquo;{tier.tagline}&rdquo;
                            </span>{' '}
                            {tier.description}
                          </p>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>

              {programExtras.length > 0 && (
                <Reveal variant="auto" delay={120}>
                  <div className="mt-10 pt-7 border-t border-[#D3E5B0] grid sm:grid-cols-2 gap-6 sm:gap-10">
                    {programExtras.map((item) => (
                      <div key={item.title} className="space-y-1">
                        <h3 className="font-display text-lg font-bold text-[#10214B]">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                          {item.note ? item.description.replace(/\.$/, '') : item.description}
                          {item.note ? (
                            <span className="text-[#4B7018] font-medium">
                              {' '}· {item.note}
                            </span>
                          ) : null}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          ) : (
            <div
              key="intensivos"
              id="panel-programas-intensivos"
              role="tabpanel"
              aria-labelledby="tab-intensivos"
              className="animate-panel-pop"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs sm:text-sm font-bold tracking-wide text-[#4B7018] uppercase mb-2">
                    Planes de 5, 10, 15 y 20 días · Tecnología y corazón
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10214B] leading-tight">
                    Programas Intensivos
                    <span className="block text-[#6E9F29]">¿Vienen de otra ciudad?</span>
                  </h2>
                  <p className="mt-2.5 text-base text-[#334155]">
                    Si viajan para brindarle una nueva oportunidad a su peque, nos preparamos para aprovechar cada día juntos con metas claras y mucho cariño.
                  </p>
                </div>

                <a
                  href={intensiveWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-white bg-[#10214B] hover:bg-[#6E9F29] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                >
                  Informes de Programas Intensivos
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {INTENSIVE_PROGRAMS.map((item, idx) => {
                  const isNavy = item.cardVariant === 'navy';
                  return (
                    <Reveal
                      key={item.id}
                      variant={idx % 2 === 0 ? 'left' : 'right'}
                      delay={(idx % 2) * 80}
                      className="h-full"
                    >
                      <article
                        data-testid={`intensive-card-${item.id}`}
                        className={`${cardClasses(
                          item.cardVariant
                        )} h-full rounded-[2rem] rounded-tl-[2.75rem] rounded-br-[2.75rem] p-7 sm:p-8 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl`}
                      >
                        <div>
                          <div className="flex items-start gap-3 mb-4">
                            <span
                              aria-hidden="true"
                              className="w-4 h-4 rounded-full shrink-0 mt-1.5 shadow-sm"
                              style={{ backgroundColor: item.dotHex }}
                            />
                            <h3
                              className={`font-display text-xl sm:text-2xl font-bold leading-snug ${
                                isNavy ? 'text-white' : 'text-[#10214B]'
                              }`}
                            >
                              {item.title}
                            </h3>
                          </div>

                          <p
                            className={`text-sm sm:text-base leading-relaxed ${
                              isNavy ? 'text-white/90' : 'text-[#334155]'
                            }`}
                          >
                            <span
                              className={`font-display font-bold ${
                                isNavy ? 'text-[#C2E783]' : 'text-[#10214B]'
                              }`}
                            >
                              &ldquo;{item.tagline}&rdquo;
                            </span>{' '}
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
