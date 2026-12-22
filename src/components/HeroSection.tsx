import { ArrowRight, MapPin } from 'lucide-react';
import { ASSETS, CERTIFICATIONS, CONTACT } from '../data/fisiozannaData';
import { ClinicImage } from './ClinicImage';
import { Reveal, ScrollParallax } from './ScrollMotion';

const HERO_METRICS = [
  { value: '+15 años', label: 'de experiencia clínica', bg: 'bg-[#F4FAEA]', text: 'text-[#4B7018]' },
  { value: '0 a 17 años', label: 'atención pediátrica', bg: 'bg-[#EAF5FC]', text: 'text-[#1D5E96]' },
  { value: '1 a 3', label: 'terapeutas por sesión', bg: 'bg-[#FFF6E0]', text: 'text-[#9A6500]' },
  { value: 'Mapfre y GNP', label: 'pago directo y reembolsos', bg: 'bg-[#FFF0EC]', text: 'text-[#B24031]' },
] as const;

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4FAEA] via-[#FFFFFF] to-[#EAF5FC]"
    >
      {/* Playful scroll-reactive geometric accents */}
      <ScrollParallax
        offsetY={-48}
        rotate={22}
        className="pointer-events-none hidden md:block absolute top-14 left-6"
      >
        <svg
          aria-hidden="true"
          className="w-14 h-14 text-[#8BC236]/45 animate-float-slow"
          viewBox="0 0 60 60"
          fill="none"
        >
          <circle cx="30" cy="30" r="20" stroke="currentColor" strokeWidth="10" />
        </svg>
      </ScrollParallax>

      <ScrollParallax
        offsetY={56}
        offsetX={-20}
        rotate={-28}
        className="pointer-events-none hidden md:block absolute bottom-20 left-[44%]"
      >
        <svg
          aria-hidden="true"
          className="w-16 h-16 text-[#F2A918]/45 animate-float-reverse"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path
            d="M12 44C12 24 28 12 48 12"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>
      </ScrollParallax>

      <ScrollParallax
        offsetY={-60}
        rotate={35}
        className="pointer-events-none hidden lg:block absolute top-16 right-10"
      >
        <svg
          aria-hidden="true"
          className="w-12 h-12 text-[#3A8FD6]/35 animate-float-reverse"
          viewBox="0 0 48 48"
          fill="none"
        >
          <rect x="8" y="8" width="32" height="32" rx="12" fill="currentColor" />
        </svg>
      </ScrollParallax>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#4B7018] mb-3">
              Acompañamiento real · Neurodesarrollo pediátrico
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.7vw,3.9rem)] font-bold leading-[1.08] tracking-tight text-[#10214B]">
              Más que terapia, impulsamos{' '}
              <span className="text-[#6E9F29]">su infancia</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#334155] max-w-lg">
              Nosotros te guiamos, tú acompañas cada paso y tu peque vive los logros: jugar, convivir y crecer a su ritmo.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-white bg-[#10214B] hover:bg-[#6E9F29] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                Agendar valoración
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#programas"
                className="inline-flex items-center justify-center px-6 py-4 text-sm sm:text-base font-bold text-[#10214B] bg-white hover:bg-[#F4FAEA] rounded-full shadow-sm border border-[#DCE5D5] hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                Ver programas
              </a>
            </div>

            <div className="mt-8 space-y-1 text-xs sm:text-sm text-[#475569]">
              <p>
                <a
                  href={CONTACT.directionsMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#10214B] hover:text-[#4B7018] underline-offset-4 hover:underline transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#E86A58] shrink-0" aria-hidden="true" />
                  {CONTACT.locationShort}
                </a>
              </p>
              <p>Certificaciones: {CERTIFICATIONS.join(' · ')}</p>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Soft organic background halo drifting opposite to foreground */}
            <ScrollParallax
              offsetY={26}
              rotate={-6}
              className="pointer-events-none absolute inset-4 sm:inset-6"
            >
              <div
                aria-hidden="true"
                className="w-full h-full bg-gradient-to-tr from-[#8BC236]/25 via-[#3A8FD6]/15 to-[#F2A918]/20 blob-frame-alt scale-105"
              />
            </ScrollParallax>

            {/* Main organic blob photo with subtle scroll depth zoom */}
            <ScrollParallax
              offsetY={-22}
              className="relative w-full max-w-[460px]"
            >
              <div className="relative w-full aspect-[4/4.3] overflow-hidden blob-frame shadow-2xl bg-[#10214B] border-[6px] border-white">
                <ScrollParallax
                  offsetY={16}
                  minScale={1.03}
                  maxScale={1.1}
                  className="w-full h-full"
                >
                  <ClinicImage
                    filename={ASSETS.heroSuit}
                    alt="Dos fisioterapeutas de Fisiozanna acompañando a un niño sonriente con traje terapéutico PediaSuit"
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                </ScrollParallax>
              </div>
            </ScrollParallax>

            {/* Unclipped floating caption badge gliding slightly on scroll */}
            <ScrollParallax
              offsetY={-34}
              offsetX={12}
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 z-10"
            >
              <div className="bg-[#10214B] text-white rounded-full px-5 py-2.5 shadow-xl border-4 border-white text-center sm:whitespace-nowrap">
                <p className="font-display text-xs sm:text-sm font-semibold">
                  PediaSuit, Spider y ortesis dinámicas
                </p>
              </div>
            </ScrollParallax>

            {/* Playful floating mascot waving beside hero */}
            <ScrollParallax
              offsetY={-44}
              rotate={-10}
              className="hidden sm:block absolute -left-4 lg:-left-6 bottom-6 w-28 lg:w-32 z-10"
            >
              <div className="bg-white rounded-full p-2 shadow-xl border-4 border-[#F4FAEA] animate-float-slow">
                <ClinicImage
                  filename={ASSETS.mascotWave}
                  alt="Mascota de Fisiozanna saludando feliz"
                  loading="eager"
                  className="w-full h-auto rounded-full object-contain"
                />
              </div>
            </ScrollParallax>
          </div>
        </div>

        {/* Playful rounded stat tiles with staggered bidirectional reveal */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {HERO_METRICS.map((item, idx) => (
            <Reveal key={item.value} variant="zoom" delay={idx * 75}>
              <div
                className={`${item.bg} h-full rounded-3xl px-5 py-5 sm:px-6 sm:py-6 hover:-translate-y-1 transition-transform shadow-sm`}
              >
                <p className={`font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums ${item.text}`}>
                  {item.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#334155]">
                  {item.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
