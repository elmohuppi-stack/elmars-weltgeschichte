#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/schall-karte-china.svg: node scripts/karte-schall.mjs (in site/)
 *
 * Nur Küsten (Natural Earth, gemeinfrei) und Orte, bewusst ohne Grenzen und ohne Reisewege.
 */
import { karte } from './kartenwerkzeug.mjs';

await karte({
  datei: 'schall-karte-china.svg',
  skript: 'karte-schall.mjs',
  titel: 'Orte aus Adam Schalls Leben in China',
  quellen: 'Ohne Grenzen.',
  mitte: [113, 31.3], parallelen: [24, 40], mass: 1150, ursprung: [360, 265],
  ausschnitt: [70, 0, 150, 60],
  gebiet: [],
  staedte: [
    ['Peking', 116.4, 39.9, 'end', -12, 0, 'haupt'],
    ['Xi’an, 1627–1630', 108.94, 34.34, 'middle', 0, -14],
    ['Kanton', 113.26, 23.13, 'end', -10, -4],
    ['Macao, ab 1619', 113.55, 22.19, 'start', 10, 16],
  ],
  gebiete: [['China', 106, 29.5]],
  meere: [['Gelbes Meer', 123.3, 35.6], ['Südchinesisches Meer', 116.5, 19.3]],
});
