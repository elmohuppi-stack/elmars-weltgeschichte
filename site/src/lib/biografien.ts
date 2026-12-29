/**
 * Rubrik „Biografien“: das Leben eines Menschen, je ein Eintrag. Titel, Zeit und Text kommen aus dem Artikel.
 * `ordnen` ist der Name, nach dem A–Z sortiert. `bild` braucht einen Nachweis im Artikel.
 */
export interface Biografie { topic: string; name: string; ordnen: string; bild?: string; ausschnitt?: string }

export const BIOGRAFIEN: Biografie[] = [
  { topic: 'otto-von-bismarck', name: 'Otto von Bismarck', ordnen: 'Bismarck', bild: '/bilder/bismarck-portraet-1890.jpg', ausschnitt: '50% 35%' },
  { topic: 'cecil-rhodes', name: 'Cecil Rhodes', ordnen: 'Rhodes', bild: '/bilder/rhodes-portraet-bassano.jpg', ausschnitt: 'center 32%' },
  { topic: 'martin-luther', name: 'Martin Luther', ordnen: 'Luther', bild: '/bilder/reform-luther.jpg', ausschnitt: '50% 10%' },
  { topic: 'mohammed', name: 'Mohammed', ordnen: 'Mohammed', bild: '/bilder/mohammed-koranblatt.jpg' },
  { topic: 'napoleon-bonaparte', name: 'Napoleon Bonaparte', ordnen: 'Napoleon', bild: '/bilder/napoleon-bio-david-1797.jpg', ausschnitt: '50% 15%' },
  { topic: 'talleyrand', name: 'Talleyrand', ordnen: 'Talleyrand', bild: '/bilder/talleyrand-portraet-prudhon.jpg', ausschnitt: '50% 10%' },
  { topic: 'adam-schall-von-bell', name: 'Adam Schall', ordnen: 'Schall' },
  { topic: 'emily-ruete', name: 'Emily Ruete', ordnen: 'Ruete' },
  { topic: 'georg-forster', name: 'Georg Forster', ordnen: 'Forster' },
  { topic: 'leo-africanus', name: 'Leo Africanus', ordnen: 'Leo Africanus' },
  { topic: 'm-n-roy', name: 'M. N. Roy', ordnen: 'Roy' },
];
