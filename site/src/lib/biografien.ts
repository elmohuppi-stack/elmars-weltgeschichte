/**
 * Rubrik „Biografien“: das Leben eines Menschen, je ein Eintrag. Titel, Zeit und Text kommen aus dem Artikel.
 * `ordnen` ist der Name, nach dem A–Z sortiert. `bild` braucht einen Nachweis im Artikel.
 */
export interface Biografie { topic: string; name: string; ordnen: string; bild?: string; ausschnitt?: string }

export const BIOGRAFIEN: Biografie[] = [
  { topic: 'otto-von-bismarck', name: 'Otto von Bismarck', ordnen: 'Bismarck' },
  { topic: 'cecil-rhodes', name: 'Cecil Rhodes', ordnen: 'Rhodes' },
  { topic: 'martin-luther', name: 'Martin Luther', ordnen: 'Luther' },
  { topic: 'mohammed', name: 'Mohammed', ordnen: 'Mohammed', bild: '/bilder/mohammed-koranblatt.jpg' },
  { topic: 'napoleon-bonaparte', name: 'Napoleon Bonaparte', ordnen: 'Napoleon' },
  { topic: 'talleyrand', name: 'Talleyrand', ordnen: 'Talleyrand' },
];
