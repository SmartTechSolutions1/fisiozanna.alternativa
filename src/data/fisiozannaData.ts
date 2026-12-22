export interface FocusArea {
  id: 'motor' | 'aprendizaje' | 'sensorial' | 'comunicacion' | 'autonomia';
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ProgramTier {
  id: 'esencial' | 'activa' | 'avanza' | 'impulso' | 'plus' | 'elite';
  name: string;
  sessions: number;
  label: string;
  tagline: string;
  description: string;
  frequency: string;
  accentHex: string;
  dotHex: string;
  cardVariant: 'lime' | 'white' | 'navy';
  planBadge?: string;
  includesRodeaNote?: string;
}

export interface IntensiveProgram {
  id: '5dias' | '10dias' | '15dias' | '20dias';
  days: number;
  title: string;
  tagline: string;
  description: string;
  dotHex: string;
  cardVariant: 'lime' | 'white' | 'navy';
  planBadge?: string;
}

export interface FeaturedGoogleReview {
  id: string;
  initials: string;
  avatarBg: string;
  author: string;
  relativeTime: string;
  text: string;
  url: string;
}

export interface GoogleReviewItem {
  id: string;
  author: string;
  initials: string;
  avatarBg: string;
  relativeTime: string;
  text: string;
  url: string;
}

export interface TestimonialItem {
  id: string;
  family: string;
  quote: string;
}

export interface AchievementStory {
  id: string;
  story: string;
  source: string;
}

export interface FaqCategory {
  id: 'todos' | 'administracion' | 'asistencia' | 'logistica' | 'costos';
  label: string;
}

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory['id'], 'todos'>;
  question: string;
  answer: string;
  note?: string;
}

export interface JourneyStep {
  number: string;
  title: string;
  timing: string;
  description: string;
  bullets: string[];
}

export const CONTACT = {
  brandName: 'Fisiozanna',
  fullName: 'Fisiozanna — Centro Integral de Desarrollo Neurológico Pediátrico',
  legalName: 'Fisiozanna México SA de CV',
  phoneDisplay: '+52 222 362 6867',
  whatsappNumber: '522223626867',
  whatsappUrl: 'https://wa.me/522223626867',
  email: 'contacto@fisiozanna.com',
  website: 'https://www.fisiozanna.com',
  facebook: 'https://www.facebook.com/Fisiozanna',
  instagram: 'https://www.instagram.com/fisiozanna/',
  maps: 'https://maps.app.goo.gl/7qEXcNB5h4sgL9957',
  directionsMaps: 'https://maps.app.goo.gl/U7RdWWnA1bHaguoW9',
  locationShort: 'Plaza Comercial Galería las Ánimas, Puebla',
  locationDetail:
    'Estacionamiento con convenio ($5 MXN / 2 hrs) y elevador.',
  ageRange: '0 a 17 años',
  experienceYears: '+15 años',
} as const;

export const ASSETS = {
  logo: 'image_e1b4bf09.png',
  heroSuit: '5_9235561e.png',
  multiTherapist: '2_8a4a0d87.png',
  learningPhoto: '1_1278fe8f.jpeg',
  wheelchairPhoto: '4_96898b9e.png',
  mascotWave: 'mascot_stride_celebrate_1797532539883_d188188d.jpg',
  mascotPlay: 'mascot_seated_play_1797532542881_9f1b8c69.jpg',
  mascotPeek: 'mascot_curious_peek_1797532540448_41f997cb.jpg',
  mascotThumbs: 'Gemini_Generated_Image_xywgjuxywgjuxywg__1__fe59d63a.png',
  mascotWalk: 'Gemini_Generated_Image_xywgjuxywgjuxywg__2__b2418643.png',
  mascotPoint: 'Gemini_Generated_Image_xywgjuxywgjuxywg__3__a4325c13.png',
  mascotThink: 'Gemini_Generated_Image_xywgjuxywgjuxywg__4__5bbddd4e.png',
} as const;

export const CERTIFICATIONS = [
  'EE. UU.',
  'México',
  'Brasil',
  'España',
  'Canadá',
] as const;

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'motor',
    index: '01',
    title: 'Enfoque Motor',
    shortTitle: 'Motor',
    summary: 'Postura, marcha y movilidad global.',
    description:
      'Control de tronco, transiciones y marcha funcional con terapia intensiva.',
    highlights: [
      'PediaSuit y Spider',
      'Ortesis dinámicas',
      'Equilibrio y marcha',
    ],
    image: ASSETS.heroSuit,
    imageAlt: 'Niño sonriente durante sesión de marcha con traje terapéutico PediaSuit y dos fisioterapeutas en Fisiozanna',
  },
  {
    id: 'aprendizaje',
    index: '02',
    title: 'Enfoque de Aprendizaje',
    shortTitle: 'Aprendizaje',
    summary: 'Lectura, escritura y funciones ejecutivas.',
    description:
      'Apoyo cognitivo y escolar conectado con el aula mediante Método RODEA.',
    highlights: [
      'Atención y memoria',
      'Lectura y escritura',
      'Método RODEA escolar',
    ],
    image: ASSETS.learningPhoto,
    imageAlt: 'Niño trabajando coordinación fina y habilidades cognitivas con bloques de madera junto a una terapeuta',
  },
  {
    id: 'sensorial',
    index: '03',
    title: 'Enfoque Sensorial',
    shortTitle: 'Sensorial',
    summary: 'Procesamiento sensorial y autorregulación.',
    description:
      'Integración de estímulos para mejorar regulación emocional y respuesta al entorno.',
    highlights: [
      'Estímulo vestibular y propioceptivo',
      'Autorregulación',
      'Pautas para casa',
    ],
    image: ASSETS.multiTherapist,
    imageAlt: 'Dos especialistas acompañando a una niña con traje de contención sobre rodillos terapéuticos',
  },
  {
    id: 'comunicacion',
    index: '04',
    title: 'Enfoque de Comunicación',
    shortTitle: 'Comunicación',
    summary: 'Lenguaje, habla y habilidades sociales.',
    description:
      'Estimulación verbal e interacción social en un entorno cercano y familiar.',
    highlights: [
      'Habla y comprensión',
      'Juego e interacción social',
      'Guía para cuidadores',
    ],
    image: ASSETS.learningPhoto,
    imageAlt: 'Terapeuta pediátrica guiando una actividad de interacción y lenguaje con un paciente infantil',
  },
  {
    id: 'autonomia',
    index: '05',
    title: 'Enfoque de Autonomía',
    shortTitle: 'Autonomía',
    summary: 'Vida diaria y participación funcional.',
    description:
      'Independencia real en casa, escuela y comunidad de 0 a 17 años.',
    highlights: [
      'Actividades de la vida diaria',
      'Destrezas funcionales',
      'Acompañamiento familiar',
    ],
    image: ASSETS.wheelchairPhoto,
    imageAlt: 'Niño sonriente en silla de ruedas realizando actividad de apilado junto a su terapeuta en Fisiozanna',
  },
];

export const PROGRAM_TIERS: ProgramTier[] = [
  {
    id: 'esencial',
    name: 'Esencial',
    sessions: 4,
    label: 'Protección',
    tagline: 'Asegura sus logros.',
    description:
      'Ideal para mantenimiento y supervisión. Protegemos su calidad de vida y brindamos guía experta a la familia para el día a día.',
    frequency: '1 vez/sem',
    accentHex: '#6E9F29',
    dotHex: '#6E9F29',
    cardVariant: 'lime',
  },
  {
    id: 'activa',
    name: 'Activa',
    sessions: 8,
    label: 'Estabilidad',
    tagline: 'Construye una base sólida.',
    description:
      'Frecuencia ideal para establecer rutinas. Ayudamos al sistema nervioso a reconocer estímulos y mejorar el control postural.',
    frequency: '2 veces/sem',
    accentHex: '#2B6CB0',
    dotHex: '#2CB5F0',
    cardVariant: 'white',
  },
  {
    id: 'avanza',
    name: 'Avanza',
    sessions: 10,
    label: 'Progreso',
    tagline: 'Acelera el aprendizaje.',
    description:
      'Mayor recurrencia para consolidar nuevas habilidades. Perfecto para niños en etapas de transición hacia nuevos hitos.',
    frequency: '2–3 veces/sem',
    accentHex: '#B7791F',
    dotHex: '#F5C418',
    cardVariant: 'lime',
    includesRodeaNote: 'Incluye Método RODEA (enfoque escolar).',
  },
  {
    id: 'impulso',
    name: 'Impulso',
    sessions: 12,
    label: 'Autonomía',
    tagline: 'Resultados visibles.',
    description:
      'Tres veces por semana para potenciar la independencia. La repetición constante facilita que el cerebro automatice o aprenda nuevos movimientos.',
    frequency: '3 veces/sem',
    accentHex: '#C05621',
    dotHex: '#F58A2A',
    cardVariant: 'white',
    includesRodeaNote: 'Incluye Método RODEA (enfoque escolar).',
  },
  {
    id: 'plus',
    name: 'Plus',
    sessions: 15,
    label: 'Intensivo',
    tagline: 'Máxima plasticidad.',
    description:
      'Para nivelar desfases en el desarrollo o condiciones complejas. Una inmersión profunda que aprovecha cada ventana de oportunidad.',
    frequency: '3–4 veces/sem',
    accentHex: '#B8324F',
    dotHex: '#F04E56',
    cardVariant: 'lime',
    planBadge: 'Plan de 15 días',
    includesRodeaNote: 'Incluye Método RODEA (enfoque escolar).',
  },
  {
    id: 'elite',
    name: 'ELITE',
    sessions: 20,
    label: 'Transformación',
    tagline: 'Resultados extraordinarios.',
    description:
      'Intervención diaria diseñada para lograr cambios profundos en el menor tiempo posible.',
    frequency: 'Diario (L–V)',
    accentHex: '#10214B',
    dotHex: '#9362F5',
    cardVariant: 'navy',
    planBadge: 'Plan de 20 días',
    includesRodeaNote: 'Incluye Método RODEA (enfoque escolar).',
  },
];

export const INTENSIVE_PROGRAMS: IntensiveProgram[] = [
  {
    id: '5dias',
    days: 5,
    title: '5 días – Modalidad Corta',
    tagline: 'Inicio estratégico.',
    description:
      'Inmersión intensiva inicial para valorar objetivos clave y brindar pautas prácticas a la familia.',
    dotHex: '#6E9F29',
    cardVariant: 'lime',
  },
  {
    id: '10dias',
    days: 10,
    title: '10 días – Impulso Motor',
    tagline: 'Aceleración diaria.',
    description:
      'Estímulo diario estructurado con traje terapéutico y equipo multi-terapeuta para acelerar logros.',
    dotHex: '#2CB5F0',
    cardVariant: 'white',
  },
  {
    id: '15dias',
    days: 15,
    title: '15 días – Alta Intensidad',
    tagline: 'Consolidación profunda.',
    description:
      'Consolidación de habilidades motrices, sensoriales y funcionales aprovechando cada sesión.',
    dotHex: '#F04E56',
    cardVariant: 'lime',
    planBadge: 'Alta intensidad · 15 días',
  },
  {
    id: '20dias',
    days: 20,
    title: '20 días – Inmersión Completa',
    tagline: 'Máximo potencial.',
    description:
      'Programa intensivo integral diseñado para alcanzar el mayor potencial posible antes de regresar a casa.',
    dotHex: '#9362F5',
    cardVariant: 'navy',
    planBadge: 'Inmersión completa · 20 días',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Valoración Integral',
    timing: '1.5 a 2 hrs',
    description: 'Evaluación profunda y plan clínico inicial.',
    bullets: [
      'Hallazgos verbales ese mismo día',
      'Reporte digital en 7 días hábiles',
    ],
  },
  {
    number: '02',
    title: 'Inscripción',
    timing: 'Inicio',
    description: 'Elige tu enfoque, presupuesto y horarios.',
    bullets: [
      'Calendario personalizado',
      'Acceso a la App Fisiozanna',
    ],
  },
  {
    number: '03',
    title: 'Terapia activa',
    timing: 'Cada sesión',
    description: 'Atención multi-terapeuta con evidencia diaria.',
    bullets: [
      'Video con logros del día',
      'Hoja de estrategias para casa',
    ],
  },
  {
    number: '04',
    title: 'Resultados',
    timing: 'Sesión 41',
    description: 'Revisión presencial u online de avances.',
    bullets: [
      'Reporte impreso y video',
      'Nuevos objetivos o alta',
    ],
  },
];

export const CARE_PLUS_ITEMS = [
  {
    title: 'Masaje mensual para el cuidador',
    description: 'Espacio de descanso para quien acompaña cada etapa.',
  },
  {
    title: 'Método RODEA escolar',
    description: 'Vinculación digital con docentes y ajustes curriculares.',
    note: 'Sin costo desde nivel Avanza (enfoques escolares).',
  },
  {
    title: 'Asesoría VIP',
    description: 'Chat directo con Dirección Clínica.',
  },
  {
    title: 'Conectando Familias',
    description: 'Beneficios mutuos en mensualidad al referir.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'salazar',
    family: 'Familia Salazar',
    quote:
      'Nuestra experiencia es muy satisfactoria, en poco tiempo mi hijo avanzó y llegó a sus metas lo que nos había costado mucho tiempo, todos son muy amables y mi hijo va feliz a sus terapias.',
  },
  {
    id: 'cira',
    family: 'Familia Cira',
    quote:
      'Excelente servicio. Me gustó mucho la profesionalidad, puntualidad, amabilidad con mi pequeño. Desde el diagnóstico muy acertado. Cada terapia llegábamos a logros y todos muy contentos. Me encantó que cada terapia era diferente y abarcaba actividades distintas para lograr objetivos concretos, cada fisioterapeuta tenía una estrategia siempre muy amables, amigables con mi pequeño. Nos encariñamos mucho. ¡Gracias! 100% Recomendados.',
  },
  {
    id: 'garduno',
    family: 'Familia Garduño',
    quote:
      'Yo tengo a mi hijo en terapia con ellos desde que él tenía un año y el avance que ha tenido es impresionante, mi niño ya camina y dice algunas palabras. La verdad recomiendo muchísimo a Fisiozanna, son el mejor equipo, estoy muy agradecida por haberlos encontrado. 100% recomendable.',
  },
  {
    id: 'garcia',
    family: 'Familia García',
    quote:
      'Mi hijo tiene 6 años y hemos pasado por muchos lugares, terapeutas y no le habíamos notado un cambio; el día de hoy llevamos 2 meses completos asistiendo a Fisiozanna y le hemos visto mucha mejoría, tenemos todas nuestras esperanzas con ellos. Me gusta mucho el trato que les dan, siempre tienen una sonrisa para nuestros nenes.',
  },
];

export const ACHIEVEMENT_STORIES: AchievementStory[] = [
  {
    id: 'garduno-logro',
    story: 'El hijo de la familia Garduño ya camina y dice sus primeras palabras.',
    source: 'Familia Garduño',
  },
  {
    id: 'patricio-logro',
    story: 'Patricio avanza cada día feliz junto al equipo de Fisiozanna.',
    source: 'Betsy Herrera',
  },
  {
    id: 'santi-logro',
    story: 'Santi logró una gran meta y sigue subiendo escalones.',
    source: 'Gis Paredes',
  },
  {
    id: 'salazar-logro',
    story: 'El peque de la familia Salazar llegó feliz a sus metas en poco tiempo.',
    source: 'Familia Salazar',
  },
  {
    id: 'cira-logro',
    story: 'En la familia Cira cada terapia fue un logro nuevo y concreto.',
    source: 'Familia Cira',
  },
  {
    id: 'garcia-logro',
    story: 'En solo 2 meses, el hijo de la familia García volvió a mostrar mejoría.',
    source: 'Familia García',
  },
];

export const FEATURED_GOOGLE_REVIEWS: FeaturedGoogleReview[] = [
  {
    id: 'omar-lopez',
    initials: 'OL',
    avatarBg: '#10214B',
    author: 'OMAR LOPEZ',
    relativeTime: 'Hace un mes',
    text: 'excelentes licenciados, a mi hijo le encanta ir porque lo toma como juego aun cuando el avance es enorme',
    url: CONTACT.maps,
  },
  {
    id: 'betsy-herrera',
    initials: 'BH',
    avatarBg: '#6E9F29',
    author: 'Betsy Herrera',
    relativeTime: 'Hace un mes',
    text: 'Estamos muy felices con los avances de Patricio y agradecidos con el equipo de Fisiozanna!!',
    url: CONTACT.maps,
  },
];

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'omar-lopez',
    author: 'OMAR LOPEZ',
    initials: 'OL',
    avatarBg: '#10214B',
    relativeTime: 'Hace un mes',
    text: 'excelentes licenciados, a mi hijo le encanta ir porque lo toma como juego aun cuando el avance es enorme',
    url: 'https://maps.app.goo.gl/aDDL4wFZn4koiCELA',
  },
  {
    id: 'betsy-herrera-1',
    author: 'Betsy Herrera',
    initials: 'BH',
    avatarBg: '#6E9F29',
    relativeTime: 'Hace un mes',
    text: 'Estamos muy felices con los avances de Patricio y agradecidos con el equipo de Fisiozanna!!',
    url: 'https://maps.app.goo.gl/o4TfWM2wRVGMTexc6',
  },
  {
    id: 'karina-leon',
    author: 'Karina Leon',
    initials: 'KL',
    avatarBg: '#7C3AED',
    relativeTime: 'Hace un mes',
    text: 'Es un lugar donde los seguimientos y metas de nuestros niños con discapacidad son muy estructurados y esto nos permite tener un seguimiento paso a paso de los avances . Lo anterior siempre acompañado del juego y de la súper actitud y entusiasmo de los terapeutas, que le ponen siempre el corazón a su trabajo !!! Lo recomiendo ampliamente!',
    url: 'https://maps.app.goo.gl/vwXCwrYMcWq13Pv1A',
  },
  {
    id: 'myrna-tania-solorio',
    author: 'Myrna Tania Solorio',
    initials: 'MS',
    avatarBg: '#0B6699',
    relativeTime: 'Hace un mes',
    text: 'Fui por una molestia que mi hija tiene en la rodilla por practicar deporte y me quedé muy impresionada por lo completa que es la consulta de valoración; las licenciadas hicieron revisiones detalladas no solo de la rodilla, sino de toda la mecánica del cuerpo así como de la pisada. La entrevista que me hicieron abarcó temas de desarrollo, sensitivos que estuvieron relacionados con la raíz del problema. Me quedé muy a gusto y me generaron mucha confianza, además de que el personal es muy empático y atento con los niños',
    url: 'https://maps.app.goo.gl/J1zF3gmtiiQGgHwDA',
  },
  {
    id: 'andrea-roura',
    author: 'Andrea Roura Martínez',
    initials: 'AR',
    avatarBg: '#374151',
    relativeTime: 'Hace un mes',
    text: 'Mi hermano es muy feliz ahí y le encanta, todos muy atentos',
    url: 'https://maps.app.goo.gl/F6xViF3gE9bBSEzt8',
  },
  {
    id: 'wendy-salazar',
    author: 'Wendy Salazar',
    initials: 'WS',
    avatarBg: '#0F766E',
    relativeTime: 'Hace un mes',
    text: 'Nuestra experiencia es muy satisfactoria, en poco tiempo mi hijo avanzo y llegó a sus metas lo que nos había costado mucho tiempo, todos son muy amables y mi hijo va feliz a sus terapias. Recomendado 100%',
    url: 'https://maps.app.goo.gl/6BxTiKvAmK3DdwLt6',
  },
  {
    id: 'alberto-roura',
    author: 'Alberto Roura',
    initials: 'AR',
    avatarBg: '#D97706',
    relativeTime: 'Hace un mes',
    text: 'He visto un gran y sólido avance en las capacidades motrices y cognitivas de mi hijo desde que recibe las terapias en Fisiozanna. No dudo en recomendarlos!',
    url: 'https://maps.app.goo.gl/7xAyzD8dCc1dFZqM8',
  },
  {
    id: 'mali-rodriguez',
    author: 'Mali Rodriguez',
    initials: 'MR',
    avatarBg: '#BE185D',
    relativeTime: 'Hace un mes',
    text: 'Lo recomiendo muchísimo. Tratan a los niños con mucha paciencia y cariño, son muy amables y muy profesionales. 💙 Mis niños han sido atendidos aquí y con muy buenos resultados.',
    url: 'https://maps.app.goo.gl/jVYhyn2xs1miRDN97',
  },
  {
    id: 'mariana-dias',
    author: 'Mariana Dias',
    initials: 'MD',
    avatarBg: '#3A8FD6',
    relativeTime: 'Hace un mes',
    text: 'Recomiendo ampliamente a fisiozanna, sus terapias le ayudan mucho a mi hijo, estoy satisfecha con el servicio y apoyo que nos brindan de manera integral, gracias, gracias, gracias!',
    url: 'https://maps.app.goo.gl/eZmnYCiJE7vZJzEv7',
  },
  {
    id: 'gabriela-martinez',
    author: 'Gabriela Martínez',
    initials: 'GM',
    avatarBg: '#5B8E23',
    relativeTime: 'Hace un mes',
    text: 'Todo el personal está muy capacitado y comprometido con el desarrollo de los niños. Lo recomiendo ampliamente. Mi hijo está feliz y ha avanzado considerablemente',
    url: 'https://maps.app.goo.gl/ZFAXpsaDYVWya71T7',
  },
  {
    id: 'alba-bueno-herrera',
    author: 'Alba Bueno Herrera',
    initials: 'AB',
    avatarBg: '#10214B',
    relativeTime: 'Hace 7 meses',
    text: 'Excelente, nos encantó. Mi hijo era feliz llendo y seguirá con su proceso. El seguimiento, el enfoque y el sistema es de los mejores.',
    url: 'https://maps.app.goo.gl/NgjDSDHwKVo9wUHc9',
  },
  {
    id: 'yanderi-cira',
    author: 'Yanderi Cira',
    initials: 'YC',
    avatarBg: '#E86A58',
    relativeTime: 'Hace un año',
    text: 'Excelente servicio. Me gusto mucho la profesionalidad, puntualidad, amabilidad con mi pequeño. Desde el diagnóstico muy acertado. Cada terapia llegabamos a logros y todos muy contentos. Me encanto que cada terapia era diferente y abarcaba actividades distintas para lograr objetivos concretos, cada fisioterapeuta tenia una estrategia siempre muy amables, amigables con mi pequeño. Nos encariñamos mucho. Gracias! 100% Recomendados!',
    url: 'https://maps.app.goo.gl/oY8Hyer6eqTkSYwm7',
  },
  {
    id: 'betsy-herrera-2',
    author: 'Betsy Herrera',
    initials: 'BH',
    avatarBg: '#6E9F29',
    relativeTime: 'Hace 2 años',
    text: 'Somos muy afortunados de estar en manos de profesionales tan dedicados y humanos como el equipo de fisiozanna, de verdad nos sentimos felices y agradecidos !!!!❤️',
    url: 'https://maps.app.goo.gl/jja7XDRv7RBEi3xEA',
  },
  {
    id: 'jorge-martinez',
    author: 'JORGE MARTINEZ',
    initials: 'JM',
    avatarBg: '#0B6699',
    relativeTime: 'Hace 2 años',
    text: 'Es un lugar excelente con un personal altamente calificado y amable he estado llevando a mi hijo desde ya hace 2 años y gracias a su ayuda mi pequeño ha logrado salir adelante estamos muy agradecidos con tan excelente atencion y servicio que nos han brindado ALTAMENTE RECOMENDADO!!!!!',
    url: 'https://maps.app.goo.gl/ky9dNZNF433aTu6D9',
  },
  {
    id: 'dennis-garduno',
    author: 'Dennis Garduño',
    initials: 'DG',
    avatarBg: '#7C3AED',
    relativeTime: 'Hace 2 años',
    text: 'Yo tengo a mi hijo en terapia con ellos desde que el tenía un año y el avance que ha tenido es impresionante, mi niño ya camina y dice algunas palabras la verdad recomiendo muchísimo a fisiozzana son el mejor equipo estoy muy agradecida por haberlos encontrado 100% recomendable VAMOS POR MAS FISIOZZANA MIL GRACIAS 🫂',
    url: 'https://maps.app.goo.gl/jxSfpgFMXorzyz8f7',
  },
  {
    id: 'jess-garcia',
    author: 'Jess Garcia',
    initials: 'JG',
    avatarBg: '#374151',
    relativeTime: 'Hace 2 años',
    text: 'Mi hijo tiene 6 años y hemos pasado por muchos lugares, terapeutas y no le habíamos notado un cambio, el día de hoy llevamos 2 meses completos asistiendo a Fisiozanna y le hemos visto mucha mejoría, tenemos todas nuestras esperanzas con ellos 🙏🏼 Me gusta mucho el trato que les dan, siempre tienen una sonrisa para nuestros nenes',
    url: 'https://maps.app.goo.gl/LCK8PjJnVshiXh3WA',
  },
  {
    id: 'fets-jacome',
    author: 'Fets Jacome',
    initials: 'FJ',
    avatarBg: '#0F766E',
    relativeTime: 'Hace 2 años',
    text: 'La mejor de las experiencias, todos son muy amables, tienen la mejor preparación ya que usan diversas estrategias para ayudar al desarrollo de mi bebé y que para él no se vuelva aburrido. Desde que mi bebé empezó con sus terapias de estimulación a avanzado muchísimo. Son un gran equipo y siempre piensan en el paciente y en su entorno familiar para que su desarrollo sea muchísimo más completo.',
    url: 'https://maps.app.goo.gl/ytAXM1ceH5AbkCs4A',
  },
  {
    id: 'karminasant',
    author: 'KARMINASANT Estilo de vida',
    initials: 'KE',
    avatarBg: '#D97706',
    relativeTime: 'Hace 2 años',
    text: 'Me parece un lugar bastante bueno para las terapias, mi sobrino toma sus terapias ahí y ha mejorado bastante, las personas que están a cargo son muy profesionales, lo recomiendo al 100%',
    url: 'https://maps.app.goo.gl/ZFNT223iDiRp1Q59A',
  },
  {
    id: 'gis-paredes',
    author: 'Gis Paredes',
    initials: 'GP',
    avatarBg: '#BE185D',
    relativeTime: 'Hace 2 años',
    text: 'Querido Santi no imaginas lo feliz que me sentí al ver que lograste una meta importante en tu vida (te confieso que lloré de alegría), llenas mi vida de inspiración por que he visto tus batallas junto a tus papás, y créeme que me llenan de fortaleza por que puedo ver el gran guerrero que eres. Le ruego a Dios que sigas con esas enormes ganas de luchar. Sé que en fisiozanna estás en las manos correctas para que puedas seguir con tus logros. De ahora en adelante mi niño, no pares de subir escalones que de eso se trata la vida, no te rindas nunca mi Santi.',
    url: 'https://maps.app.goo.gl/xfSepiymVeUawf4L7',
  },
  {
    id: 'liliana-perez-santana',
    author: 'liliana perez santana',
    initials: 'LP',
    avatarBg: '#3A8FD6',
    relativeTime: 'Hace 2 años',
    text: 'A mí pequeño le han servido mucho las terapias que toma en fisiozanna ya que ya llevamos más de tres años con este gran equipo que sin duda alguna confío plenamente en sus conocimientos y consejos para seguir mejorando la.condicion de mi hijo, no duden en acercarse y pedir informes.',
    url: 'https://maps.app.goo.gl/xFpxXP2dBxhyD3Du9',
  },
  {
    id: 'pau-ee',
    author: 'Pau Ee',
    initials: 'PE',
    avatarBg: '#5B8E23',
    relativeTime: 'Hace 2 años',
    text: 'Mi experiencia ha sido muy positiva, muy buena atención, un enfoque integral y han ido brindando estrategias también para complementar en casa, las terapeutas son excelentes y muy cálidas han hecho sentir a mi hijo motivado',
    url: 'https://maps.app.goo.gl/9BBZnSNpchE4DXXT7',
  },
  {
    id: 'kenya-lr',
    author: 'Kenya LR',
    initials: 'KL',
    avatarBg: '#10214B',
    relativeTime: 'Hace 3 años',
    text: 'Excelente servicios y con el profesional muy calificado!! Los mejores en Puebla en servicios de neurorehabilitación!!! Su enfoque es muy centrado en las necesidades de sus pacientes. Los recomiendo ampliamente. Gracias FísioZanna por darnos esperanza y excelentes resultados!!!',
    url: 'https://maps.app.goo.gl/3nDJpcn1xfYSB2qo8',
  },
  {
    id: 'baci-ramirez',
    author: 'BACI RAMIREZ',
    initials: 'BR',
    avatarBg: '#0B6699',
    relativeTime: 'Hace 3 años',
    text: 'Todo el personal es extremadamente amable, muy profesionales, hacen sentir a mi hija cómo una reina y me encantó el plus a los padres, mientras mi pequeña recibe su terapia me brindaron un espacio de relajación con silla de masaje, aromaterapia, mascarilla, Netflix, café, todo para un momento de relax, con la seguridad de que mi hija está bien atendida.',
    url: 'https://maps.app.goo.gl/p5yqwx3cKPu9nUhv9',
  },
  {
    id: 'jorge-cordova',
    author: 'Jorge Córdova',
    initials: 'JC',
    avatarBg: '#374151',
    relativeTime: 'Hace 3 años',
    text: 'Excelente atención de parte del personal. Muchas gracias por sus atenciones!!!',
    url: 'https://maps.app.goo.gl/W3wQg3EpDE54Jt2J9',
  },
  {
    id: 'edna-gama',
    author: 'edna gama',
    initials: 'EG',
    avatarBg: '#5B8E23',
    relativeTime: 'Hace 6 días',
    text: '',
    url: 'https://maps.app.goo.gl/5gKn5qfxykxdhczz7',
  },
  {
    id: 'nayely-garay',
    author: 'Nayely Garay',
    initials: 'NG',
    avatarBg: '#7C3AED',
    relativeTime: 'Hace 6 días',
    text: '',
    url: 'https://maps.app.goo.gl/asTVtEzDZXcaSoyb7',
  },
  {
    id: 'tzompantzi-carmona',
    author: 'Tzompantzi Carmona María Guadalupe',
    initials: 'TC',
    avatarBg: '#0F766E',
    relativeTime: 'Hace 6 días',
    text: '',
    url: 'https://maps.app.goo.gl/cVFX2jd1kNtMZXYg9',
  },
  {
    id: 'mich-gc',
    author: 'Mich GC',
    initials: 'MG',
    avatarBg: '#D97706',
    relativeTime: 'Hace 6 días',
    text: '',
    url: 'https://maps.app.goo.gl/rpPqcMYnnjjeQvo2A',
  },
  {
    id: 'maria-martinez',
    author: 'Maria Martínez',
    initials: 'MM',
    avatarBg: '#E86A58',
    relativeTime: 'Hace 6 días',
    text: '',
    url: 'https://maps.app.goo.gl/upBrkxxF5b1c5LhM9',
  },
];

export const GOOGLE_REVIEW_LINKS: string[] = GOOGLE_REVIEWS.map((r) => r.url);

export const FAQ_CATEGORIES: FaqCategory[] = [
  { id: 'todos', label: 'Todas' },
  { id: 'administracion', label: 'Seguros y pagos' },
  { id: 'asistencia', label: 'Asistencia y salud' },
  { id: 'logistica', label: 'Logística y seguridad' },
  { id: 'costos', label: 'Costos y permanencia' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'seguro',
    category: 'administracion',
    question: '¿Puedo usar mi seguro de gastos médicos?',
    answer:
      'Sí. Pago directo con Mapfre y GNP, y documentación técnica para reembolso en otras aseguradoras.',
  },
  {
    id: 'modalidades-pago',
    category: 'administracion',
    question: '¿Qué modalidades de pago existen?',
    answer:
      'Programa Mensual (menor costo por sesión y más beneficios) o Sesión Unitaria (pago anticipado, sujeta a agenda).',
  },
  {
    id: 'becas',
    category: 'administracion',
    question: '¿Cuentan con programas de apoyo social?',
    answer:
      'Sí. Programa de Becas para familias de recursos limitados sin tratamiento paralelo en otro centro.',
    note: 'Sujeto a disponibilidad.',
  },
  {
    id: 'cancelaciones',
    category: 'asistencia',
    question: '¿Cómo funcionan las cancelaciones o cambios de cita?',
    answer:
      'Aviso previo por WhatsApp o correo. Se permite reagendar hasta el 20% de sesiones del mes.',
  },
  {
    id: 'urgencia-medica',
    category: 'asistencia',
    question: '¿Qué sucede en caso de una urgencia médica o enfermedad grave?',
    answer:
      'Con hoja médica aplicamos “Anclaje”: reprogramas esas citas hasta en 2 meses posteriores sin perder tu inversión.',
  },
  {
    id: 'estacionamiento',
    category: 'logistica',
    question: '¿Tienen convenio de estacionamiento?',
    answer:
      'Sí. $5.00 pesos las dos primeras horas en Galería las Ánimas con sello en recepción.',
  },
  {
    id: 'permanencia-tutor',
    category: 'logistica',
    question: '¿Puedo dejar a mi hijo solo durante la terapia?',
    answer:
      'No. Madre, padre o tutor debe permanecer en el centro por seguridad y para recibir los logros del día.',
  },
  {
    id: 'avances',
    category: 'logistica',
    question: '¿Cómo recibo información sobre los avances?',
    answer:
      'Video y hoja de logros en cada sesión, más reporte impreso formal en la Sesión 41.',
  },
  {
    id: 'precio-congelado',
    category: 'costos',
    question: '¿Cuánto tiempo se mantiene el precio inicial de mi tratamiento?',
    answer:
      'Se congela mientras mantengas tu programa activo sin cancelar, suspender ni reducir sesiones.',
    note: 'Solo aplica ajuste anual de servicios.',
  },
  {
    id: 'promociones',
    category: 'costos',
    question: '¿Qué pasa si las promociones del centro cambian?',
    answer:
      'Las promociones externas nuevas no afectan la tarifa vigente de las familias activas.',
  },
];
