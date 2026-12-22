import { Facebook, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/fisiozannaData';

export function SocialDock() {
  return (
    <aside
      aria-label="Redes sociales rápidas"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-2.5 p-2 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-[#E2E6E1]"
    >
      <a
        href={CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a Fisiozanna"
        title="WhatsApp"
        className="w-10 h-10 rounded-full flex items-center justify-center bg-[#8BC236] text-white hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
      </a>
      <a
        href={CONTACT.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram de Fisiozanna"
        title="Instagram"
        className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EAF5FC] text-[#10214B] hover:bg-[#3A8FD6] hover:text-white hover:scale-110 transition-all"
      >
        <Instagram className="w-4 h-4" aria-hidden="true" />
      </a>
      <a
        href={CONTACT.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook de Fisiozanna"
        title="Facebook"
        className="w-10 h-10 rounded-full flex items-center justify-center bg-[#F4FAEA] text-[#10214B] hover:bg-[#10214B] hover:text-white hover:scale-110 transition-all"
      >
        <Facebook className="w-4 h-4" aria-hidden="true" />
      </a>
      <a
        href={CONTACT.maps}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ubicación de Fisiozanna en Google Maps"
        title="Google Maps"
        className="w-10 h-10 rounded-full flex items-center justify-center bg-[#FFF0EC] text-[#E86A58] hover:bg-[#E86A58] hover:text-white hover:scale-110 transition-all"
      >
        <MapPin className="w-4 h-4" aria-hidden="true" />
      </a>
    </aside>
  );
}
