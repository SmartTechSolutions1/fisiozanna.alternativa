import { ASSETS, CONTACT } from '../data/fisiozannaData';
import { ClinicImage } from './ClinicImage';
import { Reveal, ScrollParallax } from './ScrollMotion';

export function Footer() {
  return (
    <footer className="bg-[#0A1634] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-24 lg:pt-16 lg:pb-24">
        <Reveal variant="auto">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/15 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="bg-white rounded-xl p-2 inline-flex">
                <ClinicImage
                  filename={ASSETS.logo}
                  alt="Fisiozanna"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <ScrollParallax offsetY={-12} rotate={8} className="w-14 h-14 hidden sm:block">
                <div className="w-14 h-14 rounded-xl bg-white p-1 overflow-hidden">
                  <ClinicImage
                    filename={ASSETS.mascotWave}
                    alt="Personaje de Fisiozanna saludando"
                    className="w-full h-full object-contain"
                  />
                </div>
              </ScrollParallax>
            </div>
            <p className="font-display text-xl font-bold text-white leading-snug max-w-sm">
              Nosotros te guiamos. Tú acompañas. Tu hijo vive los logros.
            </p>
            <p className="text-sm text-white/70 max-w-sm">
              {CONTACT.locationShort} · {CONTACT.ageRange}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#A5D557] tracking-wide">
              Navegación
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#modelo" className="hover:text-white transition-colors">
                  Modelo y enfoques
                </a>
              </li>
              <li>
                <a href="#programas" className="hover:text-white transition-colors">
                  Programas mensuales
                </a>
              </li>
              <li>
                <a href="#experiencia" className="hover:text-white transition-colors">
                  Experiencia y proceso
                </a>
              </li>
              <li>
                <a href="#testimonios" className="hover:text-white transition-colors">
                  Reseñas en Google Maps
                </a>
              </li>
              <li>
                <a href="#preguntas" className="hover:text-white transition-colors">
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-[#A5D557] tracking-wide">
              Contacto directo
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  WhatsApp: {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  www.fisiozanna.com
                </a>
              </li>
              <li className="pt-2 flex flex-wrap gap-x-5 gap-y-2">
                <a
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-white/30 hover:decoration-[#A5D557] hover:text-white transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-white/30 hover:decoration-[#A5D557] hover:text-white transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-white/30 hover:decoration-[#A5D557] hover:text-white transition-colors"
                >
                  Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>
        </Reveal>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>{CONTACT.legalName} · 2026</p>
          <p>
            Información sujeta a cambios. Beneficios y tarifas alineados a su presupuesto personalizado.
          </p>
        </div>
      </div>
    </footer>
  );
}
