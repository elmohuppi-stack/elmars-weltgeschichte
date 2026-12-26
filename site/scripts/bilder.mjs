#!/usr/bin/env node
/**
 * Sucht freie Bilder und legt sie passend verkleinert ab (in site/ ausführen).
 *
 *   node scripts/bilder.mjs suchen "samurai armor"          Met, Cleveland, Chicago, Wikimedia Commons
 *   node scripts/bilder.mjs holen <Bildadresse oder Datei> <name>   → public/bilder/<name>.jpg, höchstens 1500 Pixel
 *
 * Die Suche zeigt nur Treffer, die die Quelle als gemeinfrei, CC0, CC BY oder CC BY-SA ausweist.
 * Die Angaben auf der Seite des Bildes trotzdem ansehen, bevor es in einen Artikel kommt.
 */
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import sharp from 'sharp';

const KOPF = { 'User-Agent': 'history-article-image-search/1.0' };
const abruf = async (url) => {
  const antwort = await fetch(url, { headers: KOPF, signal: AbortSignal.timeout(30_000) });
  if (!antwort.ok) throw new Error(`HTTP ${antwort.status}${antwort.status === 403 ? ' (die Seite lehnt automatische Abrufe ab: von Hand im Browser laden und die Datei an „holen“ geben)' : ''}`);
  return antwort;
};
const json = async (url, versuche = 3) => {
  const daten = await (await abruf(url)).json();
  // Commons ist öfter kurz überlastet.
  if (/too-busy/.test(daten.error?.code) && versuche > 1) {
    await new Promise((weiter) => setTimeout(weiter, 4000));
    return json(url, versuche - 1);
  }
  if (daten.error) throw new Error(daten.error.info ?? daten.error);
  return daten;
};
const ohneTags = (s = '') => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const QUELLEN = {
  async 'Metropolitan Museum'(q) {
    const basis = 'https://collectionapi.metmuseum.org/public/collection';
    const { objectIDs } = await json(`${basis}/v1.1/search?hasImages=true&offset=0&limit=12&q=${q}`);
    const werke = await Promise.allSettled((objectIDs ?? []).slice(0, 12).map((id) => json(`${basis}/v1/objects/${id}`)));
    return werke.flatMap(({ value: w }) => (w?.isPublicDomain && w.primaryImage ? [{
      titel: w.title, von: w.artistDisplayName || w.culture, zeit: w.objectDate, lizenz: 'CC0',
      seite: `https://www.metmuseum.org/art/collection/search/${w.objectID}`, bild: w.primaryImage }] : []));
  },
  async 'Cleveland Museum of Art'(q) {
    const { data } = await json(`https://openaccess-api.clevelandart.org/api/artworks/?cc0=1&has_image=1&limit=8&q=${q}`);
    return data.flatMap((w) => (w.images?.print ? [{
      titel: w.title, von: w.creators?.[0]?.description || w.culture?.[0], zeit: w.creation_date, lizenz: 'CC0', seite: w.url, bild: w.images.print.url }] : []));
  },
  async 'Art Institute of Chicago'(q) {
    const { data } = await json(`https://api.artic.edu/api/v1/artworks/search?query[term][is_public_domain]=true&limit=8&fields=id,title,image_id,date_display,artist_title&q=${q}`);
    return data.flatMap((w) => (w.image_id ? [{
      titel: w.title, von: w.artist_title, zeit: w.date_display, lizenz: 'CC0', seite: `https://www.artic.edu/artworks/${w.id}`,
      bild: `https://www.artic.edu/iiif/2/${w.image_id}/full/1686,/0/default.jpg` }] : []));
  },
  async 'Wikimedia Commons'(q) {
    const { query } = await json(`https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=15&gsrsearch=${q}%20filetype:bitmap&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1500`);
    return Object.values(query?.pages ?? {}).sort((a, b) => a.index - b.index).flatMap((p) => {
      const i = p.imageinfo?.[0], m = i?.extmetadata ?? {}, lizenz = m.LicenseShortName?.value ?? '';
      // NC (nicht kommerziell) und ND (keine Bearbeitung) gelten nicht als frei.
      if (!/^(public domain|pd|cc0|cc by)/i.test(lizenz) || /\b(NC|ND)\b/i.test(lizenz)) return [];
      return [{ titel: p.title.replace(/^File:/, ''), von: ohneTags(m.Artist?.value).slice(0, 90), zeit: ohneTags(m.DateTimeOriginal?.value).slice(0, 40),
        lizenz: `${lizenz} ${m.LicenseUrl?.value ?? ''}`.trim(), seite: i.descriptionurl, bild: (i.thumburl ?? i.url).split('?')[0] }];
    });
  },
};

async function suchen(begriff) {
  const q = encodeURIComponent(begriff);
  const namen = Object.keys(QUELLEN);
  const ergebnisse = await Promise.allSettled(namen.map((n) => QUELLEN[n](q)));
  ergebnisse.forEach((e, i) => {
    console.log(`\n## ${namen[i]}`);
    if (e.status === 'rejected') return console.log(`nicht erreichbar: ${e.reason.message}`);
    if (!e.value.length) console.log('keine freien Treffer');
    for (const b of e.value) console.log(`- ${ohneTags(b.titel)} | ${b.von || 'unbekannt'} | ${b.zeit || 'ohne Datum'} | ${b.lizenz}\n  Seite: ${b.seite}\n  Bild:  ${b.bild}`);
  });
}

async function holen(quelle, name) {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error('Name nur aus Kleinbuchstaben, Ziffern und Bindestrichen, etwa rom-pont-du-gard');
  const ziel = `public/bilder/${name}.jpg`;
  if (existsSync(ziel)) throw new Error(`${ziel} gibt es schon`);
  const daten = /^https?:/.test(quelle) ? Buffer.from(await (await abruf(quelle)).arrayBuffer()) : readFileSync(quelle);
  mkdirSync('public/bilder', { recursive: true });
  const { width, height } = await sharp(daten).rotate().resize(1500, 1500, { fit: 'inside', withoutEnlargement: true })
    .flatten({ background: '#fff' }).jpeg({ quality: 80, mozjpeg: true }).toFile(ziel);
  console.log(`${ziel}: ${width} × ${height}, ${Math.round(statSync(ziel).size / 1024)} KB`);
}

const [befehl, ...rest] = process.argv.slice(2);
try {
  if (befehl === 'suchen' && rest.length) await suchen(rest.join(' '));
  else if (befehl === 'holen' && rest.length === 2) await holen(...rest);
  else throw new Error('Aufruf: bilder.mjs suchen "<Begriff>" | bilder.mjs holen <Bildadresse oder Datei> <name>');
} catch (fehler) {
  console.error(fehler.message);
  process.exit(1);
}
