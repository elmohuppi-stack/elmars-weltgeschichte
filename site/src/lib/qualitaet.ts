import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { alleFamilien, istFertig, type Artikel, type Familie } from './artikel.ts';
import { sichtbaresMarkdown } from './text.ts';

/** Ergebnisse der Schnellprüfung, geschrieben vom Skill artikel-schnellpruefung. */
const PROTOKOLLE = resolve('../protokolle');

export const TON = { 1: 'Aufzählung', 2: 'Bericht', 3: 'Erklärung', 4: 'Erzählung', 5: 'reine Erzählung' } as const;
export const DICHTE = { duenn: 'dünn', passend: 'passend', dicht: 'dicht', ueberladen: 'überladen' } as const;
export const FELD = {
  ton: 'Ton', dichte: 'Dichte', verstaendlichkeit: 'Verständlichkeit', stil: 'Stil',
  inhalt: 'Inhalt', deutung: 'Deutung', aufbau: 'Aufbau', form: 'Form',
} as const;
export const AMPEL = {
  rot: { name: 'rot', text: 'gründlich prüfen und überarbeiten' },
  gelb: { name: 'gelb', text: 'lesbar, mit deutlicher Schwäche' },
  gruen: { name: 'grün', text: 'funktioniert' },
} as const;

export type Ampel = keyof typeof AMPEL;
export type Feld = keyof typeof FELD;
type Stufenfeld = Exclude<Feld, 'ton' | 'dichte'>;
const STUFENFELDER = Object.keys(FELD).filter((f) => f !== 'ton' && f !== 'dichte') as Stufenfeld[];

interface Ergebnis extends Record<Stufenfeld, 'gut' | 'teils' | 'schwach'> {
  datei: string;
  ton: keyof typeof TON;
  ton_grund: string;
  dichte: keyof typeof DICHTE;
  staerke: { zitat: string; grund: string };
  befunde: { feld: Feld; zitat: string; problem: string }[];
  urteil: string;
  datum: string;
  stand: string;
}

export interface Bericht {
  a: Artikel;
  f: Familie;
  e: Ergebnis;
  ampel: Ampel;
  grund: string;
  /** Felder mit Befund, jedes einmal. */
  felder: Feld[];
  woerter: number;
  /** Der Artikel wurde nach der Sichtung geändert. */
  veraltet: boolean;
  /** Es gibt zusätzlich ein gründliches Protokoll. */
  gruendlich: boolean;
}

/** Dieselbe Regel wie `ampel` in schnell.py; dort und hier gemeinsam ändern. */
function bewerte(e: Ergebnis): { ampel: Ampel; grund: string } {
  const schwach = STUFENFELDER.filter((f) => e[f] === 'schwach');
  const teils = STUFENFELDER.filter((f) => e[f] === 'teils').map((f) => FELD[f]);
  const sprache = [
    ...(e.ton === 1 ? ['der Text zählt nur auf'] : e.ton === 2 ? ['der Text berichtet mehr, als er erzählt'] : e.ton === 5 ? ['der Text besteht fast nur aus Szenen'] : []),
    ...(e.dichte === 'duenn' || e.dichte === 'ueberladen' ? [`der Text ist ${DICHTE[e.dichte]}`] : []),
  ];
  const gruende = [...schwach.map((f) => `Schwach: ${FELD[f]}`), ...sprache.map((s) => s[0].toUpperCase() + s.slice(1))].join('. ') + '.';
  if (e.ton === 1 || schwach.includes('inhalt') || schwach.length + sprache.length >= 2) return { ampel: 'rot', grund: gruende };
  if (schwach.length || sprache.length) return { ampel: 'gelb', grund: gruende };
  const klein = [...teils, ...(e.dichte === 'dicht' ? ['Dichte'] : [])];
  if (klein.length >= 3) return { ampel: 'gelb', grund: `Mehrere kleinere Schwächen zusammen: ${klein.join(', ')}.` };
  return { ampel: 'gruen', grund: klein.length ? `Nur kleinere Schwächen: ${klein.join(', ')}.` : 'Kein Feld mit Schwächen.' };
}

/** Wie `glatt` in schnell.py: ohne Links, Hervorhebung und Anführungszeichen, damit Zitate wiedergefunden werden. */
const glatt = (s: string) =>
  s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`„“”"‚‘’'»«]/g, '').replace(/\s+/g, ' ').toLowerCase();

export interface Ort { prozent: number; kapitel: string; anker: string }

/** Wo die Zitate im sichtbaren Text stehen. Ohne Ort: Zitat aus Fragen, Stationen oder Zusammenfassung. */
export function orte(b: Bericht): { orte: (Ort | undefined)[]; grenzen: number[] } {
  let text = '';
  // Dieselbe Zählung wie die Anker `kapitel-N` in text.ts.
  const kapitel = sichtbaresMarkdown(b.a.body ?? '').split(/^(?=## )/m).map((teil) => {
    const ab = text.length;
    text += glatt(teil);
    const titel = teil.match(/^## (.+)/)?.[1].replace(/[*_`]/g, '').trim();
    return { ab, titel };
  });
  const mitTitel = kapitel.filter((k) => k.titel);
  return {
    grenzen: mitTitel.filter((k) => k.ab > 0).map((k) => (100 * k.ab) / text.length),
    orte: b.e.befunde.map(({ zitat }) => {
      const stelle = text.indexOf(glatt(zitat).replace(/^[ .…]+|[ .…]+$/g, ''));
      if (stelle < 0) return undefined;
      const n = mitTitel.filter((k) => k.ab <= stelle).length;
      return { prozent: (100 * stelle) / text.length, kapitel: n ? mitTitel[n - 1].titel! : '', anker: n ? `#kapitel-${n}` : '' };
    }),
  };
}

const rang = { rot: 0, gelb: 1, gruen: 2 };
const nachBedarf = (x: Bericht, y: Bericht) =>
  rang[x.ampel] - rang[y.ampel] || y.felder.length - x.felder.length || x.e.ton - y.e.ton || x.a.data.title.localeCompare(y.a.data.title, 'de');

const stamm = (a: Artikel) => basename(a.filePath!, '.md');
/** Die Schnellprüfung ordnet Fassungen nach dem Dateinamen zu. */
const istLang = (a: Artikel) => istFertig(a) && !stamm(a).endsWith('-kurz');

/** Alle gesichteten langen Fassungen, größter Bedarf zuerst, dazu die Zahl der noch nicht gesichteten. */
export async function alleBerichte(): Promise<{ berichte: Bericht[]; offen: number }> {
  const ordner = resolve(PROTOKOLLE, 'schnell');
  const ergebnisse = new Map(readdirSync(ordner).filter((n) => n.endsWith('.json')).map((n) => {
    const e = JSON.parse(readFileSync(resolve(ordner, n), 'utf8')) as Ergebnis;
    return [e.datei, e];
  }));
  const lange = (await alleFamilien()).flatMap((f) => [...(f.uebersicht ? [f.uebersicht] : []), ...f.artikel].filter(istLang).map((a) => ({ a, f })));
  const berichte = lange.flatMap(({ a, f }): Bericht[] => {
    const e = ergebnisse.get(`content/${a.filePath!.split('content/').slice(1).join('content/')}`);
    if (!e) return [];
    const quelle = readFileSync(resolve(a.filePath!));
    return [{
      a, f, e, ...bewerte(e),
      felder: [...new Set(e.befunde.map((b) => b.feld))],
      woerter: (a.body ?? '').split('\n# Quellen')[0].replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter(Boolean).length,
      veraltet: createHash('sha256').update(quelle).digest('hex').slice(0, 12) !== e.stand,
      gruendlich: [a.id, stamm(a)].some((n) => existsSync(resolve(PROTOKOLLE, `${n}.md`))),
    }];
  }).sort(nachBedarf);
  return { berichte, offen: lange.length - berichte.length };
}

export const datum = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
