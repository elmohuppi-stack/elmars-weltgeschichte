// node scripts/karte-afrika.mjs (in site/)
import { punktkarte } from './punktkarte.mjs';

await punktkarte({
  datei: 'afrika-sahel-karte.svg',
  skript: 'karte-afrika.mjs',
  titel: 'Städte, Salz und Gold zwischen Sahara und Niger',
  ausschnitt: [-18, 6, 18, 35],
  aufloesung: '110m',
  orte: [
    [-7.99, 31.63, 'Marrakesch'],
    [-4.28, 31.28, 'Sidschilmasa'],
    [-5.0, 23.6, 'Taghaza (Salz)'],
    [-7.97, 15.77, 'Koumbi Saleh'],
    [-3.0, 16.77, 'Timbuktu'],
    [-4.55, 13.9, 'Djenné'],
    [-0.04, 16.27, 'Gao'],
    [1.09, 18.77, 'Tadmakka'],
    [-11.5, 13.3, 'Bambuk (Gold)'],
    [-9.3, 11.4, 'Bure (Gold)'],
    [8.52, 12.0, 'Kano'],
    [12.35, 13.1, 'Ngazargamu (Bornu)'],
  ],
  wege: [[[-4.28, 31.28], [-5.0, 23.6], [-3.0, 16.77]], [[-4.28, 31.28], [-9, 22], [-7.97, 15.77]], [[1.09, 18.77], [-0.04, 16.27]]],
  wegtext: 'Karawanenwege, stark vereinfacht',
});

await punktkarte({
  datei: 'afrika-ozean-karte.svg',
  skript: 'karte-afrika.mjs',
  titel: 'Häfen am westlichen Indischen Ozean und Zentren im Hochland',
  ausschnitt: [22, -28, 78, 28],
  orte: [
    [58.4, 23.6, 'Maskat'],
    [72.6, 22.3, 'Khambhat (Gujarat)'],
    [45.03, 12.8, 'Aden'],
    [45.34, 2.04, 'Mogadischu'],
    [40.12, -3.22, 'Malindi', 18, -8],
    [39.67, -4.05, 'Mombasa', -22, -2],
    [39.51, -8.96, 'Kilwa'],
    [34.73, -20.15, 'Sofala', 14, 0],
    [30.93, -20.27, 'Groß-Simbabwe', 0, -20],
    [29.38, -22.2, 'Mapungubwe', -10, 18],
  ],
  wege: [[[72.6, 22.3], [62, 12], [50, 2], [39.9, -5]], [[58.4, 23.6], [56, 16], [45.03, 12.8]], [[30.93, -20.27], [33, -20.6], [34.73, -20.15], [41, -15], [39.51, -8.96]]],
  wegtext: 'Handelswege, stark vereinfacht',
});

await punktkarte({
  datei: 'afrika-anfaenge-karte.svg',
  skript: 'karte-afrika.mjs',
  titel: 'Fundorte aus diesem Artikel und die Ausbreitung der Bantusprachen',
  ausschnitt: [-20, -36, 52, 38],
  aufloesung: '110m',
  orte: [
    [-8.87, 31.86, 'Jebel Irhoud'],
    [10.5, 24.5, 'Takarkori'],
    [9.45, 17.1, 'Gobero'],
    [30.73, 22.53, 'Nabta Playa'],
    [34.5, 15.3, 'Butana (Sorghum)'],
    [0.6, 18.0, 'Tilemsi-Tal (Hirse)'],
    [-9.4, 18.4, 'Tichitt'],
    [8.3, 9.5, 'Nok'],
    [10.5, 6.0, 'Ursprung der Bantusprachen'],
    [21.22, -34.41, 'Blombos'],
  ],
  wege: [[[10.5, 6], [13, -2], [16, -9], [18, -18]], [[10.5, 6], [20, 4], [29, 0], [33, -8], [33, -18], [30, -25]]],
  wegtext: 'Ausbreitung der Bantusprachen, sehr stark vereinfacht',
});

await punktkarte({
  datei: 'afrika-nil-horn-karte.svg',
  skript: 'karte-afrika.mjs',
  titel: 'Orte am Nil, am Roten Meer und im Hochland von Äthiopien',
  ausschnitt: [24, 5, 48, 33],
  orte: [
    [31.25, 29.85, 'Memphis'],
    [32.9, 24.09, 'Assuan'],
    [31.6, 21.95, 'Faras'],
    [30.41, 19.6, 'Kerma'],
    [31.83, 18.54, 'Napata (Dschebel Barkal)'],
    [30.75, 18.22, 'Alt-Dongola'],
    [33.75, 16.94, 'Meroë'],
    [39.66, 15.26, 'Adulis'],
    [38.72, 14.13, 'Aksum'],
    [39.04, 12.03, 'Lalibela'],
    [43.47, 11.35, 'Zeila'],
    [42.12, 9.31, 'Harar'],
  ],
  wege: [[[31.25, 30], [30.8, 28], [31.2, 27], [32.7, 26], [32.9, 24], [31.6, 22], [30.5, 20.8], [30.4, 19.5], [30.5, 18.2], [32, 18.6], [33.4, 19.5], [34, 17.7], [33.6, 17], [32.5, 15.6]]],
  wegtext: 'Lauf des Nil, stark vereinfacht',
});

await punktkarte({
  datei: 'afrika-nord-karte.svg',
  skript: 'karte-afrika.mjs',
  titel: 'Städte Nordafrikas und ihre Nachbarn am Mittelmeer',
  ausschnitt: [-12, 25, 34, 45],
  orte: [
    [-7.99, 31.63, 'Marrakesch'],
    [-5.0, 34.03, 'Fès'],
    [-5.35, 36.13, 'Gibraltar'],
    [-5.99, 37.39, 'Sevilla'],
    [1.33, 34.88, 'Tlemcen'],
    [7.77, 36.9, 'Hippo'],
    [10.33, 36.86, 'Karthago'],
    [10.1, 35.68, 'Kairouan'],
    [14.29, 32.64, 'Leptis Magna'],
    [12.5, 41.9, 'Rom'],
    [31.24, 30.05, 'Kairo'],
  ],
});

await punktkarte({
  datei: 'afrika-wald-savanne-karte.svg',
  skript: 'karte-afrika.mjs',
  titel: 'Städte und Reiche zwischen Volta und Kongo',
  ausschnitt: [-8, -12, 35, 18],
  orte: [
    [-1.62, 6.69, 'Kumasi (Asante)'],
    [-1.35, 5.08, 'Elmina'],
    [1.99, 7.19, 'Abomey (Dahomey)', -10, -14],
    [2.08, 6.36, 'Ouidah', 8, 14],
    [4.0, 9.0, 'Alt-Oyo'],
    [4.56, 7.49, 'Ife'],
    [5.63, 6.34, 'Benin City'],
    [7.9, 5.4, 'Arochukwu'],
    [14.25, -6.27, 'Mbanza Kongo'],
    [13.23, -8.81, 'Luanda'],
    [17.0, -9.0, 'Matamba'],
    [32.6, 0.35, 'Buganda'],
  ],
});

await punktkarte({ datei:'afrika-menschenhandel-karte.svg', skript:'karte-afrika.mjs', titel:'Drei Wege des Menschenhandels', ausschnitt:[-85,-35,75,45], aufloesung:'110m',
  orte:[[-1.3,5.1,'Elmina',-70,18],[2.1,6.3,'Ouidah',8,18],[13.2,-8.8,'Luanda'],[-38.5,-13,'Salvador'],[-76.8,18,'Jamaika',-20,-10],[39.3,-6.2,'Sansibar'],[3.0,36.8,'Algier'],[31.2,30,'Kairo'],[47.8,30.5,'Basra',-10,-10]],
  wege:[[[-1.3,5],[-15,0],[-38.5,-13]],[[2,6],[-30,12],[-76.8,18]],[[13,-9],[-15,-18],[-43,-23]],[[8,12],[9,22],[11,33]],[[39.3,-6],[52,10],[58,22],[49,29]]], wegtext:'Wege der Verschleppten (vereinfacht)' });
await punktkarte({ datei:'afrika-19-jahrhundert-karte.svg', skript:'karte-afrika.mjs', titel:'Afrika im 19. Jahrhundert', ausschnitt:[-20,-36,52,41], aufloesung:'110m',
  orte:[[5.2,13.1,'Sokoto'],[-3,16.8,'Timbuktu',-75,-6],[3,36.8,'Algier'],[31.2,30,'Kairo'],[32.5,15.6,'Khartum'],[38.7,9,'Addis Abeba'],[39.3,-6.2,'Sansibar'],[29.6,-4.9,'Ujiji',-50,5],[27.8,-29.4,'Thaba Bosiu',-95,5],[31.5,-28,'Zululand'],[18.4,-33.9,'Kapstadt'],[47.5,-18.9,'Merina',8,4]] });
await punktkarte({ datei:'afrika-kolonialzeit-karte.svg', skript:'karte-afrika.mjs', titel:'Orte der Eroberung und des Widerstands', ausschnitt:[-20,-36,52,38], aufloesung:'110m',
  orte:[[38.9,14.2,'Adwa 1896'],[32.5,15.8,'Omdurman 1898'],[-1.6,6.7,'Kumasi 1900',-90,16],[-8,9,'Reich Samoris',-105,-6],[17,-20.4,'Waterberg 1904',8,0],[37,-8.5,'Maji-Maji 1905'],[31,-18,'Aufstand 1896'],[15.3,-4.3,'Kongo'],[7.5,5.5,'Frauenkrieg 1929',8,14],[-17.4,14.7,'Thiaroye 1944',-20,-10]] });
await punktkarte({ datei:'afrika-befreiung-karte.svg', skript:'karte-afrika.mjs', titel:'Wege in die Unabhängigkeit', ausschnitt:[-20,-36,52,41], aufloesung:'110m',
  orte:[[10.2,36.8,'Tunesien 1956',8,-6],[3,36.8,'Algerien 1962',-45,-12],[-1,7.9,'Ghana 1957',-70,18],[-11,10.5,'Guinea 1958',-30,-22],[8,9.5,'Nigeria 1960'],[23,-3,'Kongo 1960'],[37,0,'Kenia 1963'],[18,-12,'Angola 1975',-80,0],[35,-18,'Mosambik 1975'],[30,-19,'Simbabwe 1980',-60,-8],[17,-22,'Namibia 1990',-90,4],[25,-30,'Südafrika 1994',-20,18]] });
await punktkarte({ datei:'afrika-staaten-karte.svg', skript:'karte-afrika.mjs', titel:'Schauplätze nach der Unabhängigkeit', ausschnitt:[-20,-36,52,38], aufloesung:'110m',
  orte:[[-0.2,5.6,'Accra 1966',-70,18],[7.5,5.5,'Biafra',8,4],[15.3,-4.3,'Zaire'],[18,-12,'Angola'],[30,-2,'Ruanda 1994'],[38.7,9,'Äthiopien'],[45,2,'Somalia',8,0],[32.6,0.3,'Uganda',-45,-10],[24,-22,'Botswana'],[39,-7,'Tansania'],[2.3,9.5,'Benin',5,-12]] });
await punktkarte({ datei:'afrika-heute-karte.svg', skript:'karte-afrika.mjs', titel:'Schauplätze Ende 2026', ausschnitt:[-20,-36,60,38], aufloesung:'110m',
  orte:[[36.8,-1.3,'Nairobi'],[3.4,6.5,'Lagos',-40,18],[15.3,-4.3,'Kinshasa',-70,6],[29.2,-1.7,'Goma',8,6],[30,13,'Sudan: Krieg'],[-8,12.6,'Bamako',-60,-4],[39.5,13.5,'Mekele'],[38.7,9,'Addis Abeba',8,12],[25.9,-24.6,'Gaborone'],[57.5,-20.2,'Mauritius',-30,-12],[-0.2,5.6,'Accra',-50,14],[30.1,-1.9,'Kigali',20,30]] });
