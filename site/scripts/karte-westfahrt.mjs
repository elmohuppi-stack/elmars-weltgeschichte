#!/usr/bin/env node
/**
 * Zeichnet site/public/bilder/westfahrt-karte.svg: node scripts/karte-westfahrt.mjs (in site/)
 *
 * Küsten: Natural Earth (gemeinfrei). Der Punkt „Japan“ ist gerechnet, nicht überliefert:
 * 2.400 Seemeilen (Zahl im Artikel) westlich der Kanaren auf 28 Grad Nord, also etwa 63 Grad West.
 */
import { karte } from './kartenwerkzeug.mjs';

await karte({
  datei: 'westfahrt-karte.svg',
  skript: 'karte-westfahrt.mjs',
  titel: 'Wo Kolumbus Japan erwartete und wo Land lag',
  quellen: 'Orte nach heutiger Lage; der Japan-Punkt ist aus Entfernungsangaben gerechnet.',
  breite: 720, hoehe: 560,
  mitte: [-43, 15], parallelen: [0, 45], mass: 430, ursprung: [360, 280],
  ausschnitt: [-130, -40, 40, 72],
  gebiet: [],
  staedte: [
    ['Palos', -6.89, 37.23, 'end', -8, -6],
    ['Kanaren', -17.3, 28.1, 'start', 8, 18],
    ['Guanahani', -74.5, 24.05, 'start', 8, -4],
    ['Belén', -80.9, 8.9, 'middle', 8, 24],
    ['Trinidad', -61.2, 10.4, 'start', 8, -4],
    ['Neufundland', -53, 47.5, 'start', 9, 6],
    ['Cabral 1500', -39.1, -16.4, 'start', 9, 6],
    ['Japan? (gerechnet)', -63.2, 28, 'start', 9, 6, 'haupt'],
  ],
  gebiete: [['Europa', -3, 41], ['Kuba', -79, 19.5], ['Jamaika', -79.5, 15], ['Española', -65.5, 17.3], ['Afrika', -2, 17], ['Südamerika', -57, -6]],
  meere: [['Atlantik', -40, 35]],
});
