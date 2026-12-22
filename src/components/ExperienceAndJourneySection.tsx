import { Heart, MessageCircleHeart, ShieldCheck, Smartphone } from 'lucide-react';
import { ASSETS, CARE_PLUS_ITEMS } from '../data/fisiozannaData';
import { ClinicImage } from './ClinicImage';
import { Reveal, ScrollParallax } from './ScrollMotion';

const SESSION_PILLARS = [
  {
    index: '01',
    title: 'Atención multi-terapeuta',
    description: '1 a 3 especialistas simultáneos en cada sesión.',
    numColor: 'text-[#4B7018]',
  },
  {
    index: '02',
    title: 'PediaSuit, Spider y ortesis dinámicas',
    description: 'Tecnología pionera para alineación y control postural.',
    numColor: 'text-[#1D5E96]',
  },
  {
    index: '03',
    title: 'Resultados en video',
    description: 'Evidencia de logros al finalizar cada cita.',
    numColor: 'text-[#B4690E]',
  },
  {
    index: '04',
    title: 'Seguimiento en casa',
    description: 'Hoja de estrategias compartida en tu chat familiar.',
    numColor: 'text-[#C24136]',
  },
];

export function ExperienceAndJourneySection() {
  const caregiverMassage = CARE_PLUS_ITEMS.find(
    (item) => item.title === 'Masaje mensual para el cuidador'
  );
  const vipAdvisory = CARE_PLUS_ITEMS.find(
    (item) => item.title === 'Asesoría VIP'
  );

  const companionItems = [
    {
      title: 'App Fisiozanna',
      description: 'Citas y presupuestos en tiempo real.',
      iconColor: 'text-[#2B82C9]',
      Icon: Smartphone,
    },
    {
      title: 'Seguros médicos',
      description: 'Pago directo Mapfre y GNP, o reembolso.',
      iconColor: 'text-[#5A8F1F]',
      Icon: ShieldCheck,
    },
    ...(caregiverMassage
      ? [
          {
            title: caregiverMassage.title,
            description: caregiverMassage.description,
            iconColor: 'text-[#D65545]',
            Icon: Heart,
          },
        ]
      : []),
    ...(vipAdvisory
      ? [
          {
            title: vipAdvisory.title,
            description: vipAdvisory.description,
            iconColor: 'text-[#C9830B]',
            Icon: MessageCircleHeart,
          },
        ]
      : []),
  ];

  return (
    <section id="experiencia" className="scroll-mt-20 bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Session Experience: open editorial 2-column split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <Reveal variant="left">
              <p className="text-sm font-semibold text-[#4B7018] tracking-wide mb-2">
                Así se siente estar aquí
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#10214B] leading-[1.08] [text-wrap:balance]">
                No hablamos solo de terapia,{' '}
                <span className="text-[#6E9F29]">hablamos de vida</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed max-w-lg">
                Ciencia, juego y cercanía para que tu peque se sienta seguro y tú nunca camines a ciegas.
              </p>
            </Reveal>

            <ol className="mt-9 border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {SESSION_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.index} variant="auto" delay={idx * 65}>
                  <li className="py-5 flex items-baseline gap-5 sm:gap-6">
                    <span
                      className={`font-display text-2xl sm:text-[1.85rem] font-bold tabular-nums leading-none shrink-0 ${pillar.numColor}`}
                    >
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#10214B] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-[#475569] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <Reveal variant="right" delay={80}>
              <div className="rounded-[2rem] overflow-hidden bg-[#F7F8F6] shadow-xl aspect-[4/3] lg:aspect-[5/4]">
                <ScrollParallax
                  offsetY={18}
                  minScale={1.04}
                  maxScale={1.12}
                  className="w-full h-full"
                >
                  <ClinicImage
                    filename={ASSETS.multiTherapist}
                    alt="Dos fisioterapeutas de Fisiozanna trabajando simultáneamente con una niña en traje terapéutico sobre rodillos"
                    className="w-full h-full object-cover object-top scale-[1.04]"
                  />
                </ScrollParallax>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Unboxed 4-column typographic strip */}
        <div className="mt-14 lg:mt-16 pt-10 lg:pt-12 border-t border-[#E2E8F0] grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {companionItems.map(({ title, description, iconColor, Icon }, idx) => (
            <Reveal key={title} variant="auto" delay={idx * 65}>
              <div className="space-y-2.5">
                <Icon className={`w-6 h-6 stroke-[2] ${iconColor}`} aria-hidden="true" />
                <h3 className="font-display text-lg sm:text-[1.15rem] font-bold text-[#10214B] leading-snug">
                  {title}
                </h3>
                <p className="text-sm sm:text-[0.95rem] text-[#475569] leading-relaxed">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
