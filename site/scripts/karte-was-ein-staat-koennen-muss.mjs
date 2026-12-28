#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/was-ein-staat-koennen-muss-karte.svg:
 * node scripts/karte-was-ein-staat-koennen-muss.mjs (in site/)
 *
 * Küsten und heutige Staatsgrenzen: Natural Earth (gemeinfrei).
 */
import { karte, laden } from './kartenwerkzeug.mjs';

const staaten = await laden('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_admin_0_countries.geojson');
const kongo = staaten.find((s) => s.properties.ADMIN === 'Democratic Republic of the Congo');

await karte({
  datei: 'was-ein-staat-koennen-muss-karte.svg',
  skript: 'karte-was-ein-staat-koennen-muss.mjs',
  titel: 'Die Demokratische Republik Kongo und Orte aus dem Text',
  quellen: 'Staatsgrenze: Natural Earth (gemeinfrei).',
  mitte: [22, -3], parallelen: [-10, 3], mass: 1600, ursprung: [360, 310], hoehe: 620,
  ausschnitt: [-5, -25, 50, 18],
  gebiet: [kongo],
  staedte: [
    ['Kinshasa', 15.31, -4.32, 'start', 10, -4, 'haupt'],
    ['Kananga', 22.42, -5.9, 'start', 10, 6],
    ['Goma', 29.23, -1.68, 'end', -8, -6],
  ],
  gebiete: [['Nord-Kivu', 27.6, -0.3], ['Katanga', 26, -9.6]],
});
