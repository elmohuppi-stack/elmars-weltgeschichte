/**
 * Gliederung des Buchs: Epoche → Abschnitt → Themenfamilie → Artikel.
 * Jahre: negativ = v. Chr. Ein neuer Ordner unter content/ braucht hier einen Eintrag.
 */
export interface Abschnitt { titel: string; ab: number }
export interface Bereich { slug: string; ordner: string; titel: string; zeitraum: string; text: string; abschnitte: Abschnitt[] }

export const EPOCHEN: Bereich[] = [
  {
    slug: 'vor-und-fruehgeschichte', ordner: 'epochen/vor-und-fruehgeschichte', titel: 'Vor- und Frühgeschichte',
    zeitraum: 'bis etwa 3000 v. Chr.',
    text: 'Werkzeuge, Feuer, Sprache, Sesshaftigkeit: die lange Zeit vor den ersten Texten.',
    abschnitte: [{ titel: 'Altsteinzeit', ab: -Infinity }, { titel: 'Sesshaftigkeit und erste Städte', ab: -10000 }],
  },
  {
    slug: 'antike', ordner: 'epochen/antike', titel: 'Antike', zeitraum: '3000 v. Chr. bis 500 n. Chr.',
    text: 'Von den ersten Schriftkulturen bis zu den großen Reichen und ihrem Umbruch.',
    abschnitte: [{ titel: 'Frühe Hochkulturen', ab: -Infinity }, { titel: 'Stadtstaaten und Großreiche', ab: -800 }, { titel: 'Spätantike', ab: 284 }],
  },
  {
    slug: 'mittelalter', ordner: 'epochen/mittelalter', titel: 'Mittelalter', zeitraum: '500 bis 1500',
    text: 'Neue Reiche, neue Religionsräume und weite Handelswege.',
    abschnitte: [{ titel: '500 bis 1000', ab: -Infinity }, { titel: '1000 bis 1250', ab: 1000 }, { titel: '1250 bis 1500', ab: 1250 }],
  },
  {
    slug: 'neuzeit', ordner: 'epochen/neuzeit', titel: 'Neuzeit', zeitraum: '1500 bis heute',
    text: 'Weltweite Verflechtung, Revolutionen, Industrie, Weltkriege und Gegenwart.',
    abschnitte: [
      { titel: 'Frühe Neuzeit', ab: -Infinity }, { titel: 'Das lange 19. Jahrhundert', ab: 1789 },
      { titel: 'Weltkriege und Kalter Krieg', ab: 1914 }, { titel: 'Gegenwart', ab: 1991 },
    ],
  },
];

export const QUERSCHNITT: Bereich = {
  slug: 'querschnitte', ordner: 'querschnitt', titel: 'Querschnitte', zeitraum: 'durch alle Epochen',
  text: 'Fragen, die sich nicht an eine Epoche halten.', abschnitte: [],
};

export const BEREICHE = [...EPOCHEN, QUERSCHNITT];
/** Pigmente der Epochen; `farbe` im Artikel weicht vom Standard seines Bereichs ab. */
export const FARBEN = ['ocker', 'rot', 'gruen', 'blau', 'grau', 'violett'] as const;
export const BEREICHSFARBE: Record<string, (typeof FARBEN)[number]> = { 'vor-und-fruehgeschichte': 'ocker', antike: 'rot', mittelalter: 'gruen', neuzeit: 'blau', querschnitte: 'grau' };

export const REGIONEN = ['Welt', 'Europa', 'Vorderer Orient', 'Asien', 'Afrika', 'Amerika', 'Ozeanien'] as const;

/** Feste Filter der Startseite. `topics` im Artikel bleiben freie Schlagworte. */
export const THEMEN = ['Herrschaft & Staat', 'Krieg & Gewalt', 'Freiheit & Recht', 'Wirtschaft & Handel', 'Arbeit & Alltag', 'Technik & Wissen', 'Glaube & Denken', 'Mensch & Wanderung', 'Natur & Ernährung'] as const;
export const ARTEN = ['Epoche & Ereignis', 'Land & Kultur', 'Längsschnitt'] as const;
