import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ASSETS, CONTACT } from '../data/fisiozannaData';
import { ClinicImage } from './ClinicImage';
import { Reveal, ScrollParallax } from './ScrollMotion';

export function ContactSection() {
  const whatsappDirectUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hola Fisiozanna, me gustaría agendar una Valoración Integral.'
  )}`;

  return (
    <section
      id="contacto"
      className="scroll-mt-20 bg-[#F4FAEA] py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-[2.75rem] bg-white border-2 border-[#C2E783] shadow-xl p-8 sm:p-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <Reveal variant="left" className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#4B7018] mb-1">
                  Da el primer paso
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10214B] leading-tight">
                  Aquí siempre tienes un equipo que te escucha
                </h2>
                <p className="mt-2.5 text-base text-[#334155]">
                  Cuéntanos cómo está tu peque y agendemos juntos su valoración. Sin presiones, a su ritmo.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-white bg-[#10214B] hover:bg-[#6E9F29] rounded-full shadow-lg hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  Escribir por WhatsApp
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#F4FAEA] text-sm font-bold text-[#10214B] hover:bg-[#10214B] hover:text-white transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#EAF5FC] text-sm font-bold text-[#10214B] hover:bg-[#3A8FD6] hover:text-white transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#FFF0EC] text-sm font-bold text-[#10214B] hover:bg-[#E86A58] hover:text-white transition-colors"
                >
                  Google Maps
                </a>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90} className="lg:col-span-7">
              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-3 p-6 rounded-[2rem] bg-[#F4FAEA] hover:-translate-y-1 hover:shadow-md transition-all text-[#10214B]"
                >
                  <span className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#6E9F29]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">WhatsApp y teléfono</p>
                    <p className="font-display font-bold text-lg tabular-nums mt-0.5">
                      {CONTACT.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex flex-col gap-3 p-6 rounded-[2rem] bg-[#EAF5FC] hover:-translate-y-1 hover:shadow-md transition-all text-[#10214B]"
                >
                  <span className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#3A8FD6]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">Correo electrónico</p>
                    <p className="font-display font-bold text-base sm:text-lg mt-0.5 break-all">
                      {CONTACT.email}
                    </p>
                  </div>
                </a>

                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-[2rem] bg-[#FFF6E0] hover:-translate-y-1 hover:shadow-md transition-all text-[#10214B]"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#E86A58]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">Ubicación</p>
                      <p className="font-display font-bold text-lg mt-0.5">
                        {CONTACT.locationShort}
                      </p>
                      <p className="mt-1 text-sm text-[#475569]">
                        {CONTACT.locationDetail}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#4B7018] underline underline-offset-2">
                        Abrir en Google Maps
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <ScrollParallax offsetY={-12} rotate={-6} className="hidden sm:block w-16 shrink-0">
                    <ClinicImage
                      filename={ASSETS.mascotPoint}
                      alt="Personaje de Fisiozanna saludando"
                      className="w-full h-auto mix-blend-multiply"
                    />
                  </ScrollParallax>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
