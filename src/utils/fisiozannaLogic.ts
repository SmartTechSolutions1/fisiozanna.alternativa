import { CONTACT, FAQ_ITEMS, PROGRAM_TIERS, type FaqCategory, type FaqItem, type ProgramTier } from '../data/fisiozannaData';

export type GoalIntensity = 'mantenimiento' | 'progreso' | 'intensivo';
export type ChildTolerance = 'baja' | 'media' | 'alta';
export type WeeklyAvailability = '1_dia' | '2_dias' | '3_dias' | 'diario';

export interface FinderCriteria {
  goal: GoalIntensity;
  tolerance: ChildTolerance;
  availability: WeeklyAvailability;
}

export interface InquiryFormData {
  parentName: string;
  phone: string;
  childAge: string;
  focusArea: string;
  programInterest: string;
  hasInsurance: string;
  message: string;
}

export interface InquiryErrors {
  parentName?: string;
  phone?: string;
  childAge?: string;
}

/**
 * Resolves an asset located inside /public/assets/aistudio/ so that it loads
 * reliably on both custom domains and GitHub Pages repository subpaths.
 */
export function assetUrl(filename: string): string {
  const cleanName = filename.replace(/^\/+/, '');
  const base =
    typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL
      ? import.meta.env.BASE_URL
      : './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}assets/aistudio/${cleanName}`;
}

/**
 * Recommends the most suitable Fisiozanna intensity tier using the three
 * clinical factors described in the 2026 catalog: short-term goal, child
 * tolerance/energy, and family availability.
 */
export function recommendProgram(criteria: FinderCriteria): ProgramTier {
  const goalScore: Record<GoalIntensity, number> = {
    mantenimiento: 0,
    progreso: 2,
    intensivo: 4,
  };
  const toleranceScore: Record<ChildTolerance, number> = {
    baja: 0,
    media: 1,
    alta: 2,
  };
  const availabilityScore: Record<WeeklyAvailability, number> = {
    '1_dia': 0,
    '2_dias': 1,
    '3_dias': 3,
    diario: 5,
  };

  const total =
    goalScore[criteria.goal] +
    toleranceScore[criteria.tolerance] +
    availabilityScore[criteria.availability];

  let tierId: ProgramTier['id'] = 'esencial';
  if (total <= 1) {
    tierId = 'esencial';
  } else if (total <= 3) {
    tierId = 'activa';
  } else if (total <= 5) {
    tierId = 'avanza';
  } else if (total <= 7) {
    tierId = 'impulso';
  } else if (total <= 9) {
    tierId = 'plus';
  } else {
    tierId = 'elite';
  }

  // Respect family hard cap when they can only attend 1 day per week
  if (criteria.availability === '1_dia' && (tierId === 'impulso' || tierId === 'plus' || tierId === 'elite')) {
    tierId = 'activa';
  }

  // Respect child low tolerance cap so we never over-prescribe intensive daily therapy
  if (criteria.tolerance === 'baja' && (tierId === 'plus' || tierId === 'elite')) {
    tierId = 'impulso';
  }

  return PROGRAM_TIERS.find((p) => p.id === tierId) ?? PROGRAM_TIERS[0];
}

/**
 * Normalizes Spanish accents for resilient client-side search.
 */
function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function filterFaqs(
  category: FaqCategory['id'],
  query: string,
  items: FaqItem[] = FAQ_ITEMS
): FaqItem[] {
  const cleanQuery = normalizeText(query);
  return items.filter((item) => {
    const matchesCategory = category === 'todos' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!cleanQuery) {
      return true;
    }
    const haystack = normalizeText(`${item.question} ${item.answer} ${item.note ?? ''}`);
    return haystack.includes(cleanQuery);
  });
}

export function validateInquiry(data: InquiryFormData): InquiryErrors {
  const errors: InquiryErrors = {};

  if (!data.parentName.trim() || data.parentName.trim().length < 2) {
    errors.parentName = 'Por favor escribe tu nombre completo.';
  }

  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.phone = 'Ingresa un número de WhatsApp o teléfono válido (10 dígitos).';
  }

  if (data.childAge.trim() === '') {
    errors.childAge = 'Indica la edad de tu hijo o hija (0 a 17 años).';
  } else {
    const parsedAge = Number(data.childAge);
    if (Number.isNaN(parsedAge) || parsedAge < 0 || parsedAge > 17) {
      errors.childAge = 'Atendemos pacientes de 0 a 17 años.';
    }
  }

  return errors;
}

export function buildWhatsAppSummary(data: InquiryFormData): string {
  const lines = [
    'Hola Fisiozanna, me gustaría agendar una Valoración Integral.',
    `Nombre de padre/madre o tutor: ${data.parentName.trim()}`,
    `Teléfono: ${data.phone.trim()}`,
    `Edad del paciente: ${data.childAge.trim()} años`,
    `Enfoque prioritario: ${data.focusArea}`,
    `Programa de interés: ${data.programInterest}`,
    `Seguro de gastos médicos: ${data.hasInsurance}`,
  ];

  if (data.message.trim()) {
    lines.push(`Comentarios: ${data.message.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(data: InquiryFormData): string {
  const text = encodeURIComponent(buildWhatsAppSummary(data));
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${text}`;
}
