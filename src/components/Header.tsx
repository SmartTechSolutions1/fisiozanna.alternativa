import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, CONTACT } from '../data/fisiozannaData';
import { ClinicImage } from './ClinicImage';
import { ScrollProgressBar } from './ScrollMotion';

const NAV_LINKS = [
  { href: '#modelo', label: 'Modelo' },
  { href: '#programas', label: 'Programas' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#testimonios', label: 'Reseñas' },
  { href: '#preguntas', label: 'Preguntas' },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-[0_4px_24px_-12px_rgba(16,33,75,0.12)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        <a
          href="#inicio"
          aria-label="Ir al inicio de Fisiozanna"
          className="shrink-0 flex items-center hover:scale-105 transition-transform"
        >
          <ClinicImage
            filename={ASSETS.logo}
            alt="Fisiozanna"
            loading="eager"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#10214B]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full hover:bg-[#F4FAEA] hover:text-[#4B7018] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contacto"
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white bg-[#10214B] hover:bg-[#6E9F29] rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
          >
            Agendar valoración
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#10214B] bg-[#F4FAEA] hover:bg-[#ECF5DA] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navegación móvil"
          className="md:hidden border-t border-[#E2E6E1] bg-white px-5 py-4 space-y-1 shadow-xl rounded-b-3xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-4 text-base font-semibold text-[#10214B] hover:bg-[#F4FAEA] rounded-2xl transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-[#E2E6E1] space-y-3">
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full py-3.5 px-5 text-sm font-bold text-white bg-[#10214B] hover:bg-[#6E9F29] rounded-full transition-colors"
            >
              Agendar valoración
            </a>
            <p className="text-xs text-[#475569] text-center">
              WhatsApp: {CONTACT.phoneDisplay} · Puebla
            </p>
          </div>
        </nav>
      )}
      <ScrollProgressBar />
    </header>
  );
}
