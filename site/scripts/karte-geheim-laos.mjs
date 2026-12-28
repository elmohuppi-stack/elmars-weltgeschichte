#!/usr/bin/env node
/**
 * Karte zum geheimen Krieg in Laos: node scripts/karte-geheim-laos.mjs (in site/)
 * Laos hervorgehoben in heutigen Grenzen. Küsten und Staatsfläche: Natural Earth (gemeinfrei).
 */
import { karte, laden } from './kartenwerkzeug.mjs';

const LAENDER = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_admin_0_countries.geojson';
const laos = (await laden(LAENDER)).filter((f) => f.properties.ADM0_A3 === 'LAO');

await karte({
  datei: 'geheim-laos-karte.svg', titel: 'Laos und die Orte des geheimen Krieges', skript: 'karte-geheim-laos.mjs',
  quellen: 'Laos in heutigen Grenzen nach Natural Earth.',
  hoehe: 700, mitte: [103.8, 18.3], parallelen: [15, 22], mass: 4200, ursprung: [360, 350], ausschnitt: [85, 5, 125, 35],
  gebiet: laos,
  staedte: [
    ['Vientiane', 102.6, 17.97, 'end', -9, -6, 'haupt'],
    ['Udorn (Thailand)', 102.79, 17.41, 'end', -8, 14],
    ['Long Tieng', 102.93, 19.11, 'end', -10, 8, 'haupt'],
    ['Ebene der Tonkrüge', 103.18, 19.45, 'start', 9, 6],
    ['Phou Pha Thi', 103.72, 20.45, 'start', 9, 6],
    ['Hanoi', 105.85, 21.03, 'start', 9, 6],
  ],
  gebiete: [['Laos', 105.3, 16.6], ['Thailand', 101.3, 15.8], ['Nordvietnam', 105.6, 19.75], ['Südvietnam', 108.0, 14.6], ['Kambodscha', 105.3, 13.75], ['China', 102.0, 22.8]],
  meere: [['Golf von Tonkin', 107.7, 19.4]],
});
