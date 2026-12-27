import { punktkarte } from './punktkarte.mjs';

punktkarte({
  datei: 'empire-abschied-karte.svg',
  titel: 'Stationen des Abschieds, 1947 bis 1997',
  skript: 'karte-england-empire-abschied.mjs',
  ausschnitt: [-75, -56, 135, 58],
  orte: [
    [77.2, 28.6, 'Delhi, 1947'],
    [35.2, 31.8, 'Jerusalem, 1948', 20, 0],
    [101.7, 3.1, 'Malaya, 1948–1960'],
    [36.8, -1.3, 'Kenia, 1952–1960'],
    [33.4, 35.2, 'Zypern, 1955–1960', -8, -16],
    [32.3, 31.26, 'Sueskanal, 1956', -16, 6],
    [-0.2, 5.6, 'Ghana, 1957'],
    [31.05, -17.8, 'Rhodesien, 1965–1980'],
    [45.0, 12.8, 'Aden, 1967'],
    [72.4, -7.3, 'Diego Garcia (Chagos)'],
    [-59.0, -51.7, 'Falklandinseln, 1982'],
    [114.17, 22.3, 'Hongkong, 1997'],
  ],
  spalten: 3,
});
