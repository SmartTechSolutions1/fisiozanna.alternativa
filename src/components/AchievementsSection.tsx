import { Star } from 'lucide-react';
import { ACHIEVEMENT_STORIES } from '../data/fisiozannaData';
import { Reveal } from './ScrollMotion';

const ACHIEVEMENT_CARD_STYLES = [
  'bg-gradient-to-br from-[#6E9F29] to-[#467A19]',
  'bg-gradient-to-br from-[#2B82C9] to-[#1A568C]',
  'bg-gradient-to-br from-[#D97706] to-[#B45309]',
  'bg-gradient-to-br from-[#E15B4F] to-[#B83B3E]',
  'bg-gradient-to-br from-[#18316C] to-[#0D1A3D]',
  'bg-gradient-to-br from-[#0F766E] to-[#115E59]',
] as const;

export function AchievementsSection() {
  return (
    <section
      id="logros"
      className="scroll-mt-20 bg-[#EAF5FC] py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal variant="auto" className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-semibold text-[#4B7018] mb-1.5">
            Historias reales de nuestras familias
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10214B]">
            Aquí los logros se ven así:
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ACHIEVEMENT_STORIES.map((item, idx) => (
            <Reveal
              key={item.id}
              variant="zoom"
              delay={(idx % 3) * 70}
              className="h-full"
            >
              <article
                className={`${ACHIEVEMENT_CARD_STYLES[idx % ACHIEVEMENT_CARD_STYLES.length]} h-full min-h-[210px] rounded-[2rem] p-7 sm:p-8 text-white shadow-lg flex flex-col items-center justify-center text-center gap-4 transition-transform duration-300 hover:-translate-y-1.5`}
              >
                <Star
                  aria-hidden="true"
                  className="w-7 h-7 text-white stroke-[2] shrink-0"
                />
                <p className="font-display text-lg sm:text-[1.2rem] font-semibold leading-snug text-white">
                  {item.story}
                </p>
                <p className="text-xs font-medium text-white/80 tracking-wide">
                  {item.source}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
