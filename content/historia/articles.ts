/**
 * Adventist aviation history articles (draft section).
 *
 * Proposed joint section with the Adventist Aviation Mission Museum at
 * Pacific Union College (PUC). Nothing here is agreed with PUC yet: every
 * fact comes from PUC's public news pages (2026) and is marked for review.
 * Photos are placeholders until the museum provides its own.
 *
 * Copy is bilingual inline ({ es, en }), like the navbar and footer.
 */

export type Localized = { es: string; en: string };

export type HistoryArticleSlug = "charlie" | "jl-tucker" | "mapa";

export type HistoryArticle = {
  slug: HistoryArticleSlug;
  kicker: Localized;
  title: Localized;
  summary: Localized;
  readingMinutes: number;
  /** Paragraphs shown before the interactive block. */
  intro: Localized[];
  /** Paragraphs shown after the interactive block. */
  outro: Localized[];
  /** Facts that must be checked with the museum before publishing. */
  toConfirm: Localized[];
};

export const HISTORY_ARTICLES: HistoryArticle[] = [
  {
    slug: "charlie",
    kicker: { es: "Un avión, muchas vidas", en: "One aircraft, many lives" },
    title: { es: "La historia de Charlie", en: "The story of Charlie" },
    summary: {
      es: "El Cessna 206 que voló más de 16.000 horas en misión y hoy vuelve a volar con los alumnos de PUC.",
      en: "The Cessna 206 that flew more than 16,000 hours of mission service and now flies again with PUC students.",
    },
    readingMinutes: 4,
    intro: [
      {
        es: "Charlie es un Cessna U206F Stationair de 1976. Durante décadas fue la herramienta de trabajo de médicos, enfermeros y pilotos que llevaban atención a lugares donde no llega ningún camino.",
        en: "Charlie is a 1976 Cessna U206F Stationair. For decades it was the working tool of doctors, nurses and pilots who carried care to places no road reaches.",
      },
      {
        es: "Voló para el programa Flying Doctor en Papúa Nueva Guinea, Australia y Vanuatu, y sumó más de 16.000 horas de servicio misionero. Recorré su vida en la línea de tiempo y mirá en el globo dónde voló.",
        en: "It flew for the Flying Doctor program in Papua New Guinea, Australia and Vanuatu, logging more than 16,000 hours of mission service. Follow its life on the timeline and see on the globe where it flew.",
      },
    ],
    outro: [
      {
        es: "En enero de 2026 Charlie se sumó a la flota del programa de aviación de Pacific Union College, restaurado y listo para formar a una nueva generación de pilotos que quieren servir.",
        en: "In January 2026 Charlie joined the fleet of Pacific Union College's aviation program, restored and ready to train a new generation of pilots who want to serve.",
      },
    ],
    toConfirm: [
      { es: "Años exactos en cada país y quiénes lo volaron.", en: "Exact years in each country and who flew it." },
      { es: "Fotos de Charlie en servicio y en PUC.", en: "Photos of Charlie in service and at PUC." },
    ],
  },
  {
    slug: "jl-tucker",
    kicker: { es: "Un primer paso", en: "A first step" },
    title: { es: "El primer bimotor de la iglesia", en: "The church's first twin" },
    summary: {
      es: "El Piper Aztec J.L. Tucker fue el primer avión bimotor al servicio de la Iglesia Adventista. Ahora el museo lo restaura.",
      en: "The Piper Aztec J.L. Tucker was the first twin-engine aircraft to serve the Adventist Church. The museum is now restoring it.",
    },
    readingMinutes: 3,
    intro: [
      {
        es: "El J.L. Tucker es un Piper Aztec, y fue el primer avión de dos motores al servicio de la Iglesia Adventista. Lleva el nombre del fundador de The Quiet Hour.",
        en: "The J.L. Tucker is a Piper Aztec, and it was the first twin-engine aircraft to serve the Adventist Church. It is named after the founder of The Quiet Hour.",
      },
      {
        es: "El museo de PUC lo está restaurando para exhibirlo. Deslizá el control para comparar el antes y el después.",
        en: "PUC's museum is restoring it for display. Drag the slider to compare before and after.",
      },
    ],
    outro: [
      {
        es: "Un segundo motor no es un lujo cuando se vuela sobre selva, montaña o mar. Tocá cada tarjeta para ver por qué.",
        en: "A second engine is not a luxury when flying over jungle, mountains or sea. Tap each card to see why.",
      },
    ],
    toConfirm: [
      { es: "En qué años y regiones sirvió.", en: "Which years and regions it served." },
      { es: "Estado actual de la restauración y fotos del antes y el después.", en: "Current state of the restoration and before and after photos." },
    ],
  },
  {
    slug: "mapa",
    kicker: { es: "Donde los caminos no llegan", en: "Where roads can't reach" },
    title: { es: "El mapa de la aviación adventista", en: "The map of Adventist aviation" },
    summary: {
      es: "Un recorrido por algunos de los lugares donde la aviación misionera adventista llevó ayuda y esperanza.",
      en: "A tour of some of the places where Adventist mission aviation carried help and hope.",
    },
    readingMinutes: 3,
    intro: [
      {
        es: "Pilotos misioneros adventistas sirvieron en Papúa Nueva Guinea, Tanzania, Kenia, las Islas Salomón, Filipinas y muchos otros lugares remotos. Elegí un lugar para girar el globo y leer por qué ahí el avión hace la diferencia.",
        en: "Adventist mission pilots have served in Papua New Guinea, Tanzania, Kenya, the Solomon Islands, the Philippines and many other remote places. Choose a place to turn the globe and read why the aircraft makes the difference there.",
      },
    ],
    outro: [
      {
        es: "El museo de PUC honra a quienes dieron su vida en este servicio. Sus historias se van a contar junto con el museo y con el acuerdo de sus familias.",
        en: "PUC's museum honors those who gave their lives in this service. Their stories will be told together with the museum and with their families' agreement.",
      },
    ],
    toConfirm: [
      { es: "Qué lugares y qué historias incluir, con nombres y fechas.", en: "Which places and stories to include, with names and dates." },
      { es: "El acuerdo de las familias para el homenaje.", en: "The families' agreement for the tribute." },
    ],
  },
];

export function getHistoryArticle(slug: string): HistoryArticle | undefined {
  return HISTORY_ARTICLES.find((article) => article.slug === slug);
}

/** A point on the globe, with [latitude, longitude]. */
export type GlobePlace = {
  id: string;
  name: Localized;
  location: [number, number];
  text: Localized;
};

/** Where Charlie flew, in order. Years are pending confirmation with PUC. */
export const CHARLIE_PLACES: GlobePlace[] = [
  {
    id: "png",
    name: { es: "Papúa Nueva Guinea", en: "Papua New Guinea" },
    location: [-6.31, 143.96],
    text: {
      es: "Montañas, selva y pueblos sin caminos, donde Charlie llevó médicos y pacientes con el programa Flying Doctor.",
      en: "Mountains, jungle and villages with no roads, where Charlie carried doctors and patients for the Flying Doctor program.",
    },
  },
  {
    id: "australia",
    name: { es: "Australia", en: "Australia" },
    location: [-25.27, 133.78],
    text: {
      es: "Distancias enormes entre comunidades rurales y el hospital más cercano.",
      en: "Huge distances between rural communities and the nearest hospital.",
    },
  },
  {
    id: "vanuatu",
    name: { es: "Vanuatu", en: "Vanuatu" },
    location: [-15.38, 166.96],
    text: {
      es: "Un archipiélago de islas donde el avión une lo que el mar separa.",
      en: "An archipelago where the aircraft joins what the sea separates.",
    },
  },
  {
    id: "angwin",
    name: { es: "Angwin, California", en: "Angwin, California" },
    location: [38.58, -122.45],
    text: {
      es: "Su base actual: el programa de aviación de Pacific Union College, desde enero de 2026.",
      en: "Its current home: Pacific Union College's aviation program, since January 2026.",
    },
  },
];

export type TimelineStop = {
  id: string;
  when: Localized;
  title: Localized;
  text: Localized;
  /** True when the date or detail still needs confirmation with the museum. */
  pending?: boolean;
};

export const CHARLIE_TIMELINE: TimelineStop[] = [
  {
    id: "built",
    when: { es: "1976", en: "1976" },
    title: { es: "Sale de fábrica", en: "Leaves the factory" },
    text: {
      es: "Un Cessna U206F Stationair: monomotor, robusto y capaz de usar pistas cortas de tierra o pasto.",
      en: "A Cessna U206F Stationair: single-engine, rugged and able to use short dirt or grass strips.",
    },
  },
  {
    id: "service",
    when: { es: "Años de servicio", en: "Years of service" },
    title: { es: "Flying Doctor", en: "Flying Doctor" },
    text: {
      es: "Lleva médicos y pacientes en Papúa Nueva Guinea, Australia y Vanuatu. Las fechas exactas se completan con el museo.",
      en: "Carries doctors and patients in Papua New Guinea, Australia and Vanuatu. Exact dates will be added with the museum.",
    },
    pending: true,
  },
  {
    id: "hours",
    when: { es: "+16.000 horas", en: "16,000+ hours" },
    title: { es: "Una vida en el aire", en: "A life in the air" },
    text: {
      es: "Más de 16.000 horas de vuelo en misión, cada una con un pasajero, una carga o una urgencia detrás.",
      en: "More than 16,000 hours of mission flying, each with a passenger, a load or an emergency behind it.",
    },
  },
  {
    id: "puc",
    when: { es: "Enero 2026", en: "January 2026" },
    title: { es: "Llega a PUC", en: "Arrives at PUC" },
    text: {
      es: "Restaurado, se suma a la flota del programa de aviación de Pacific Union College.",
      en: "Restored, it joins the fleet of Pacific Union College's aviation program.",
    },
  },
  {
    id: "museum",
    when: { es: "Abril 2026", en: "April 2026" },
    title: { es: "Parte del museo", en: "Part of the museum" },
    text: {
      es: "PUC presenta su museo de aviación misionera adventista, y Charlie es una de sus piezas.",
      en: "PUC introduces its Adventist aviation mission museum, and Charlie is one of its pieces.",
    },
  },
];

/** Places on the Adventist aviation map. Stories are pending with PUC. */
export const MISSION_PLACES: GlobePlace[] = [
  {
    id: "png",
    name: { es: "Papúa Nueva Guinea", en: "Papua New Guinea" },
    location: [-6.31, 143.96],
    text: {
      es: "Montañas muy altas y valles aislados. Para muchos pueblos, una pista de pasto es la única conexión con un hospital.",
      en: "Very high mountains and isolated valleys. For many villages, a grass strip is the only link to a hospital.",
    },
  },
  {
    id: "solomon",
    name: { es: "Islas Salomón", en: "Solomon Islands" },
    location: [-9.65, 160.16],
    text: {
      es: "Cientos de islas en el Pacífico. Por barco, un viaje puede llevar días; en avión, horas.",
      en: "Hundreds of islands in the Pacific. By boat a trip can take days; by air, hours.",
    },
  },
  {
    id: "philippines",
    name: { es: "Filipinas", en: "Philippines" },
    location: [12.88, 121.77],
    text: {
      es: "Miles de islas y comunidades en la montaña, donde enfermeros y pilotos trabajan juntos.",
      en: "Thousands of islands and mountain communities, where nurses and pilots work side by side.",
    },
  },
  {
    id: "tanzania",
    name: { es: "Tanzania", en: "Tanzania" },
    location: [-6.37, 34.89],
    text: {
      es: "Grandes distancias y zonas rurales donde el avión acerca médicos, vacunas y maestros.",
      en: "Long distances and rural areas where the aircraft brings doctors, vaccines and teachers closer.",
    },
  },
  {
    id: "kenya",
    name: { es: "Kenia", en: "Kenya" },
    location: [-0.02, 37.91],
    text: {
      es: "Comunidades remotas que quedan a muchas horas por tierra del hospital más cercano.",
      en: "Remote communities that are many hours by land from the nearest hospital.",
    },
  },
];
