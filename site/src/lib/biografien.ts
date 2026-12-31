/**
 * Rubrik „Biografien“: das Leben eines Menschen, je ein Eintrag. Titel, Zeit und Text kommen aus dem Artikel.
 * `ordnen` ist der Name, nach dem A–Z sortiert. `bild` braucht einen Nachweis im Artikel.
 */
export interface Biografie { topic: string; name: string; ordnen: string; bild?: string; ausschnitt?: string }

export const BIOGRAFIEN: Biografie[] = [
  { topic: 'buddha', name: 'Buddha', ordnen: 'Buddha', bild: '/bilder/grosses-fahrzeug-gandhara-buddha.jpg', ausschnitt: '50% 8%' },
  { topic: 'julius-caesar', name: 'Julius Caesar', ordnen: 'Caesar', bild: '/bilder/caesar-portraet-tusculum.jpg', ausschnitt: '50% 12%' },
  { topic: 'otto-von-bismarck', name: 'Otto von Bismarck', ordnen: 'Bismarck', bild: '/bilder/bismarck-portraet-1890.jpg', ausschnitt: '50% 35%' },
  { topic: 'cecil-rhodes', name: 'Cecil Rhodes', ordnen: 'Rhodes', bild: '/bilder/rhodes-portraet-bassano.jpg', ausschnitt: 'center 32%' },
  { topic: 'martin-luther', name: 'Martin Luther', ordnen: 'Luther', bild: '/bilder/reform-luther.jpg', ausschnitt: '50% 10%' },
  { topic: 'jesus-von-nazareth', name: 'Jesus von Nazareth', ordnen: 'Jesus', bild: '/bilder/jesus-rembrandt.jpg', ausschnitt: '50% 40%' },
  { topic: 'mohammed', name: 'Mohammed', ordnen: 'Mohammed', bild: '/bilder/mohammed-koranblatt.jpg' },
  { topic: 'napoleon-bonaparte', name: 'Napoleon Bonaparte', ordnen: 'Napoleon', bild: '/bilder/napoleon-bio-david-1797.jpg', ausschnitt: '50% 15%' },
  { topic: 'talleyrand', name: 'Talleyrand', ordnen: 'Talleyrand', bild: '/bilder/talleyrand-portraet-prudhon.jpg', ausschnitt: '50% 10%' },
  { topic: 'adam-schall-von-bell', name: 'Adam Schall', ordnen: 'Schall', bild: '/bilder/schall-portraet-mandarin.jpg', ausschnitt: 'center 25%' },
  { topic: 'emily-ruete', name: 'Emily Ruete', ordnen: 'Ruete', bild: '/bilder/ruete-portraet-plate.jpg', ausschnitt: '50% 28%' },
  { topic: 'georg-forster', name: 'Georg Forster', ordnen: 'Forster', bild: '/bilder/forster-portraet-tischbein.jpg', ausschnitt: '50% 30%' },
  { topic: 'leo-africanus', name: 'Leo Africanus', ordnen: 'Leo Africanus', bild: '/bilder/leo-africanus-afrikakarte-1600.jpg', ausschnitt: '50% 0%' },
  { topic: 'm-n-roy', name: 'M. N. Roy', ordnen: 'Roy', bild: '/bilder/roy-portraet-1920.jpg', ausschnitt: '50% 10%' },
  { topic: 'alexander-der-grosse', name: 'Alexander der Große', ordnen: 'Alexander', bild: '/bilder/alexander-mosaik.jpg', ausschnitt: '42% 30%' },
  { topic: 'william-shakespeare', name: 'William Shakespeare', ordnen: 'Shakespeare', bild: '/bilder/shakespeare-portraet-chandos.jpg', ausschnitt: '50% 20%' },
  { topic: 'benjamin-franklin', name: 'Benjamin Franklin', ordnen: 'Franklin', bild: '/bilder/franklin-portraet-duplessis.jpg', ausschnitt: '50% 15%' },
  { topic: 'thomas-jefferson', name: 'Thomas Jefferson', ordnen: 'Jefferson', bild: '/bilder/jefferson-portraet-peale.jpg', ausschnitt: '50% 30%' },
  { topic: 'abraham-lincoln', name: 'Abraham Lincoln', ordnen: 'Lincoln', bild: '/bilder/lincoln-portraet-gardner-1865.jpg', ausschnitt: '50% 15%' },
  { topic: 'john-d-rockefeller', name: 'John D. Rockefeller', ordnen: 'Rockefeller', bild: '/bilder/rockefeller-portraet-1895.jpg', ausschnitt: '50% 15%' },
  { topic: 'jp-morgan', name: 'J. P. Morgan', ordnen: 'Morgan', bild: '/bilder/jp-morgan-encke-1903.jpg', ausschnitt: '50% 20%' },
  { topic: 'john-f-kennedy', name: 'John F. Kennedy', ordnen: 'Kennedy', bild: '/bilder/john-f-kennedy-portraet.jpg', ausschnitt: '50% 25%' },
  { topic: 'ibn-battuta', name: 'Ibn Battuta', ordnen: 'Ibn Battuta', bild: '/bilder/ibn-battuta-bio-aegypten-benett.jpg', ausschnitt: '50% 20%' },
  { topic: 'alexander-von-humboldt', name: 'Alexander von Humboldt', ordnen: 'Humboldt', bild: '/bilder/humboldt-bio-portraet-weitsch-1806.jpg', ausschnitt: '50% 25%' },
  { topic: 'james-cook', name: 'James Cook', ordnen: 'Cook', bild: '/bilder/cook-bio-portraet-dance.jpg', ausschnitt: '50% 15%' },
  { topic: 'gertrude-bell', name: 'Gertrude Bell', ordnen: 'Bell', bild: '/bilder/binnenland-bell-1909.jpg', ausschnitt: '50% 7%' },
  { topic: 'sam-altman', name: 'Sam Altman', ordnen: 'Altman', bild: '/bilder/sam-altman-portraet.jpg', ausschnitt: '50% 25%' },
  { topic: 'steve-jobs', name: 'Steve Jobs', ordnen: 'Jobs', bild: '/bilder/steve-jobs-portraet.jpg', ausschnitt: '30% 30%' },
  { topic: 'ren-zhengfei', name: 'Ren Zhengfei', ordnen: 'Ren', bild: '/bilder/ren-zhengfei-portraet.jpg', ausschnitt: '50% 32%' },
  { topic: 'bill-gates', name: 'Bill Gates', ordnen: 'Gates', bild: '/bilder/bill-gates-portraet.jpg', ausschnitt: '50% 48%' },
  { topic: 'jeff-bezos', name: 'Jeff Bezos', ordnen: 'Bezos', bild: '/bilder/jeff-bezos-portraet.jpg', ausschnitt: '58% 35%' },
  { topic: 'jensen-huang', name: 'Jensen Huang', ordnen: 'Huang', bild: '/bilder/jensen-huang-portraet.jpg', ausschnitt: '50% 40%' },
  { topic: 'elon-musk', name: 'Elon Musk', ordnen: 'Musk', bild: '/bilder/elon-musk-portraet.jpg', ausschnitt: '50% 40%' },
  { topic: 'morris-chang', name: 'Morris Chang', ordnen: 'Chang', bild: '/bilder/morris-chang-portraet.jpg', ausschnitt: '50% 25%' },
  { topic: 'larry-page-und-sergey-brin', name: 'Larry Page und Sergey Brin', ordnen: 'Page', bild: '/bilder/larry-page-und-sergey-brin-portraet.jpg', ausschnitt: '50% 25%' },
  { topic: 'mark-zuckerberg', name: 'Mark Zuckerberg', ordnen: 'Zuckerberg', bild: '/bilder/mark-zuckerberg-portraet.jpg', ausschnitt: '50% 25%' },
];
