/**
 * Rubriken „Religionen“, „Kulturen“, „Umbrüche“, „Denken & Deuten“ und „Mensch & Welt“: Reihen als Leseweg. Die Artikel liegen weiter in ihrer
 * Epoche oder unter content/querschnitt/; zur Reihe gehören sie über ihre `topic`-ID.
 */
import type { REGIONEN } from './struktur';
import { alleFamilien, artikelLink, istFertig, istKurzfassung, type Artikel } from './artikel';

export interface Teil { topic: string; titel: string; zeit: string; text: string }
export interface Reihe {
  slug: string; titel: string; leittitel: string; text: string;
  /** Überschrift über den Artikeln zur Wirkung. */
  wirkungTitel: string;
  gruppen: { titel: string; teile: Teil[] }[];
  /** Vorhandene Artikel (slugs) zur Wirkung der Religion. */
  wirkung: string[];
  /** Weitere vorhandene Artikel, die nur die Rubrikseite nennt. */
  auch?: string[];
  /** Zeitspanne der ganzen Reihe auf der Rubrikseite; `von` ordnet nach Alter (negativ = v. Chr.). */
  zeit?: string; von?: number;
  /** Titelbild der Karte auf der Rubrikseite: eine Abbildung aus einem Artikel der Reihe. */
  bild?: string;
  /** Sichtbarer Ausschnitt (CSS object-position), falls die Mitte nicht passt. */
  ausschnitt?: string;
  /** Filter auf der Rubrikseite. */
  region?: (typeof REGIONEN)[number];
}

export const REIHEN: Reihe[] = [
  {
    slug: 'christentum', titel: 'Christentum', leittitel: 'Vom Wanderprediger zur Weltreligion',
    zeit: '63 v. Chr. – heute', von: -63,
    bild: '/bilder/welt-jesu-tempelmodell.jpg',
    wirkungTitel: 'Was das Christentum bewirkt hat',
    text: 'Wie aus einer kleinen jüdischen Bewegung eine Religion mit vielen Kirchen auf allen Kontinenten wurde.',
    gruppen: [
      { titel: 'Ursprünge', teile: [
        { topic: 'welt-jesu', titel: 'Die Welt Jesu', zeit: '63 v. Chr. – um 30', text: 'Judäa unter Rom: Tempel, Parteien, Kulte und Philosophen.' },
        { topic: 'jesus-von-nazareth', titel: 'Jesus von Nazareth', zeit: 'um 4 v. Chr. – um 30', text: 'Was wir über ihn wissen können und was nicht.' },
        { topic: 'christentum-eigene-religion', titel: 'Eine eigene Religion entsteht', zeit: '30–150', text: 'Paulus, die Christen aus den Völkern und die lange Trennung vom Judentum.' },
      ] },
      { titel: 'Reich und Kirche', teile: [
        { topic: 'christentum-reichsreligion', titel: 'Vom verfolgten Glauben zur Reichsreligion', zeit: '150–451', text: 'Verfolgung, Konstantin, Nicäa und die Auswahl der Bibel.' },
        { topic: 'papsttum', titel: 'Wie der Bischof von Rom Papst wurde', zeit: '100–1122', text: 'Ein Amt wächst zur Macht, die Kaiser herausfordert.' },
        { topic: 'moenchtum', titel: 'Mönche, Klöster, Orden', zeit: 'um 270 – heute', text: 'Rückzug aus der Welt, der die Welt verändert.' },
      ] },
      { titel: 'Spaltungen und Welt', teile: [
        { topic: 'kirchen-in-ost-und-west', titel: 'Ost, West und die vergessenen Kirchen', zeit: '431–1054', text: 'Äthiopien, Syrien, Asien und der Bruch zwischen Rom und Byzanz.' },
        { topic: 'reformation', titel: 'Reformation und Antwort Roms', zeit: '1378–1648', text: 'Hus, Luther, Calvin, Trient und der Krieg um die Wahrheit.' },
        { topic: 'weltchristentum', titel: 'Das Weltchristentum', zeit: '1492 – heute', text: 'Mission, Kolonialzeit, Pfingstkirchen und Säkularisierung.' },
      ] },
    ],
    wirkung: ['christentum-protestantismus-aufstieg-europas', 'rom-reich-recht-infrastruktur', 'geburt-europas-300-800'],
    auch: ['islam-und-europa'],
  },
  {
    slug: 'islam', titel: 'Islam', leittitel: 'Vom Propheten zur Weltreligion',
    zeit: '300 – heute', von: 300,
    bild: '/bilder/mohammed-koranblatt.jpg',
    wirkungTitel: 'Was der Islam bewirkt hat',
    text: 'Wie aus der Verkündigung Mohammeds eine Weltreligion, eine politische Ordnung und eine Zivilisation wurde.',
    gruppen: [
      { titel: 'Ursprünge', teile: [
        { topic: 'arabien-vor-dem-islam', titel: 'Arabien am Rand zweier Weltreiche', zeit: '300 – 610', text: 'Stämme, Handel und viele Götter zwischen Byzanz und Persien.' },
        { topic: 'mohammed', titel: 'Mohammed', zeit: 'um 570 – 632', text: 'Mekka, Medina und was wir darüber wissen können.' },
        { topic: 'islam-glaube', titel: 'Glauben und leben', zeit: 'Grundlagen', text: 'Koran, Propheten, die fünf Säulen, Tag und Jahr.' },
      ] },
      { titel: 'Reich, Recht und Zivilisation', teile: [
        { topic: 'kalifen-und-eroberer', titel: 'Nachfolger und Eroberer', zeit: '632–750', text: 'Kalifen, Eroberungen, Bürgerkriege, Sunniten und Schiiten.' },
        { topic: 'gelehrte-richter-mystiker', titel: 'Gelehrte, Richter, Mystiker', zeit: '750–1100', text: 'Hadithe, Scharia, Rechtsschulen, Theologie und Sufis.' },
        { topic: 'islamische-weltzivilisation', titel: 'Eine Weltzivilisation', zeit: '750–1500', text: 'Städte, Wissen und Handel von Spanien bis Südostasien.' },
      ] },
      { titel: 'Großreiche und Gegenwart', teile: [
        { topic: 'osmanen-safawiden-moguln', titel: 'Osmanen, Safawiden, Moguln', zeit: '1450–1800', text: 'Drei Reiche, drei Modelle von Herrschaft und Religion.' },
        { topic: 'islam-reform-kolonialzeit', titel: 'Reform, Kolonialzeit, Islamismus', zeit: '1750–1979', text: 'Erneuerer, Kolonialherrschaft, Nationalismus und Iran 1979.' },
        { topic: 'islam-heute', titel: 'Eine Religion, viele Welten', zeit: '1979 – heute', text: 'Länder, Richtungen, Alltag und Muslime in Europa.' },
      ] },
    ],
    wirkung: ['islam-und-europa', 'handel-und-macht', 'die-welt-vor-dem-westen-1200-1500'],
  },
  {
    slug: 'judentum', titel: 'Judentum', leittitel: 'Ein Volk und sein Buch',
    zeit: 'um 1200 v. Chr. – heute', von: -1200,
    bild: '/bilder/israel-und-juda-tel-dan.jpg',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie ein Volk es selbst blieb, als sich fast alles änderte, worauf es stand: Land, Tempel, Sprache, Lebensweise.',
    gruppen: [
      { titel: 'Ursprünge', teile: [
        { topic: 'israel-und-juda', titel: 'Israel und Juda', zeit: 'um 1200–586 v. Chr.', text: 'Kanaan, Königreiche, Propheten und was die Archäologie dazu sagt.' },
        { topic: 'exil-und-zweiter-tempel', titel: 'Exil, Tora, zweiter Tempel', zeit: '586–63 v. Chr.', text: 'Babylon, Perser, Griechen und die Makkabäer.' },
        { topic: 'judentum-glaube', titel: 'Glauben und leben', zeit: 'Grundlagen', text: 'Bund, Tora, Sabbat, Feste und die Richtungen heute.' },
      ] },
      { titel: 'Ohne Tempel, ohne Staat', teile: [
        { topic: 'rabbinen-und-talmud', titel: 'Die Rabbinen', zeit: '66–600', text: 'Zerstörung des Tempels, Mischna, Synagoge und Talmud.' },
        { topic: 'juden-in-der-islamischen-welt', titel: 'Unter dem Halbmond', zeit: '600–1800', text: 'Bagdad, al-Andalus, Kairo und das Osmanische Reich.' },
        { topic: 'juden-im-christlichen-europa', titel: 'Unter dem Kreuz', zeit: '800–1750', text: 'Gemeinden am Rhein, Vertreibungen und Polen-Litauen.' },
      ] },
      { titel: 'Moderne', teile: [
        { topic: 'emanzipation-und-antisemitismus', titel: 'Bürger und Fremde', zeit: '1650–1933', text: 'Aufklärung, Gleichstellung, Antisemitismus und Amerika.' },
        { topic: 'schoa', titel: 'Die Schoa', zeit: '1933–1945', text: 'Entrechtung, Massenmord, Widerstand und Überleben.' },
        { topic: 'zionismus-und-staatsgruendung', titel: 'Zionismus und Staatsgründung', zeit: '1880–1949', text: 'Eine umstrittene Idee, das Mandat, Israel und die Nakba.' },
        { topic: 'israel-und-diaspora', titel: 'Israel und die Diaspora', zeit: '1949 – heute', text: 'Staat, Konflikt und die Gemeinschaften in aller Welt.' },
      ] },
    ],
    wirkung: ['christentum-eigene-religion', 'islam-und-europa', 'das-kurze-20-jahrhundert-1914-1991'],
  },
  {
    slug: 'buddhismus', titel: 'Buddhismus', leittitel: 'Der Weg aus dem Leiden',
    zeit: '5. Jh. v. Chr. – heute', von: -500,
    bild: '/bilder/theravada-gal-vihara.jpg',
    wirkungTitel: 'Was der Buddhismus berührt hat',
    text: 'Wie aus der Einsicht eines Wanderlehrers eine Religion wurde, die in jedem Land anders aussieht.',
    gruppen: [
      { titel: 'Der Anfang', teile: [
        { topic: 'buddha', titel: 'Der Buddha', zeit: '5. Jahrhundert v. Chr.', text: 'Ein Lehrer, der nichts Schriftliches hinterließ, und eine Lebensgeschichte, die die halbe Welt kennt. Was davon wissen wir?' },
        { topic: 'buddhismus-lehre', titel: 'Was der Buddha lehrte', zeit: 'Grundlagen', text: 'Leiden, Verlangen, Befreiung: die Lehre in ihren Grundzügen und die Missverständnisse um sie.' },
        { topic: 'buddhismus-leben', titel: 'Mönche, Nonnen, Laien', zeit: 'Grundlagen', text: 'Vom Almosengang bis zur Totenfeier: wie der Buddhismus gelebt wird.' },
      ] },
      { titel: 'Wege durch Asien', teile: [
        { topic: 'grosses-fahrzeug', titel: 'Das Große Fahrzeug', zeit: '250 v. Chr. – 1200', text: 'Neue Schriften, Retter voller Mitgefühl und die ersten Bilder des Buddha.' },
        { topic: 'theravada', titel: 'Die Schule der Älteren', zeit: '250 v. Chr. – 1800', text: 'Von Sri Lanka nach Burma und Siam: Könige, Mönche und ein Kanon in der Sprache Pali.' },
        { topic: 'buddhismus-in-china', titel: 'Der Buddha lernt Chinesisch', zeit: '1–1000', text: 'Händler, Übersetzer und Pilger bringen eine fremde Lehre in ein Land, das sie erst anstößig findet.' },
        { topic: 'buddhismus-in-ostasien', titel: 'Korea, Japan, Vietnam', zeit: '372–1868', text: 'Staatsschutz und Zen, Reines Land und bewaffnete Mönche.' },
        { topic: 'tibetischer-buddhismus', titel: 'Tibet und die Mongolei', zeit: '600–1800', text: 'Übersetzer, Einsiedler und wiedergeborene Lehrer, die Staaten regieren.' },
      ] },
      { titel: 'Moderne', teile: [
        { topic: 'buddhismus-und-moderne', titel: 'Kolonie, Nation, Revolution', zeit: '1800 – heute', text: 'Reform, Krieg, Verfolgung und ein Massenübertritt: der Buddhismus Asiens in der Moderne.' },
        { topic: 'buddhismus-im-westen', titel: 'Buddha im Westen', zeit: '1850 – heute', text: 'Gelehrte, Sucher, Flüchtlinge und eine App für Achtsamkeit.' },
      ] },
    ],
    wirkung: ['buddha-und-ashoka', 'entstehung-des-hinduismus', 'china-glaube', 'suedostasien-reiche', 'korea', 'vietnam', 'japan', 'indien-und-der-westen'],
  },
];

/** Angekündigt ohne Termin. */
export const SPAETER = [
  { titel: 'Hinduismus', text: 'Viele Wege, ein Name' },
];

export const KULTUREN: Reihe[] = [
  {
    slug: 'indien', titel: 'Indien', leittitel: 'Der vielstimmige Subkontinent',
    zeit: '2600 v. Chr. – heute', von: -2600,
    region: 'Asien',
    bild: '/bilder/wissen-in-indien-jantar-mantar.jpg', ausschnitt: '50% 35%',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Was Indien der Welt gegeben hat und wie etwas so Vielfältiges zusammenhält.',
    gruppen: [
      { titel: 'Wurzeln', teile: [
        { topic: 'indus-und-veda', titel: 'Vom Indus zum Ganges', zeit: '2600–600 v. Chr.', text: 'Städte mit ungelesener Schrift, neue Sprachen und die ältesten heiligen Texte.' },
        { topic: 'buddha-und-ashoka', titel: 'Buddha und Ashoka', zeit: '600–200 v. Chr.', text: 'Asketen, Wiedergeburt, ein Erwachter und ein Kaiser, der bereut.' },
        { topic: 'entstehung-des-hinduismus', titel: 'Götter, Epen, Tempel', zeit: '200 v. Chr. – 1200', text: 'Wie der Hinduismus wurde und seine Geschichten bis Angkor wanderten.' },
      ] },
      { titel: 'Ordnung und Wissen', teile: [
        { topic: 'kaste-und-gesellschaft', titel: 'Kaste, Familie, Frauen', zeit: 'Längsschnitt', text: 'Eine Ordnung der Ungleichheit und die Menschen, die gegen sie aufstanden.' },
        { topic: 'wissen-in-indien', titel: 'Null, Sterne, Heilkunst', zeit: '500 v. Chr. – 1500', text: 'Grammatik, Zahlen, Astronomie und Medizin.' },
      ] },
      { titel: 'Herrschaft', teile: [
        { topic: 'moguln-in-indien', titel: 'Sultane und Moguln', zeit: '1200–1757', text: 'Islam in Indien, Sufis und Sikhs, Akbar und das Taj Mahal.' },
        { topic: 'britisch-indien', titel: 'Unter britischer Herrschaft', zeit: '1757–1914', text: 'Wie eine Handelsgesellschaft ein Reich eroberte und was es kostete.' },
      ] },
      { titel: 'Freiheit und Gegenwart', teile: [
        { topic: 'freiheit-und-teilung', titel: 'Gandhi und die Teilung', zeit: '1915–1948', text: 'Gewaltfreier Widerstand, Unabhängigkeit, Flucht und Gewalt.' },
        { topic: 'republik-indien', titel: 'Die größte Demokratie', zeit: '1947 – heute', text: 'Verfassung, Kaschmir, Aufstieg und Hindu-Nationalismus.' },
        { topic: 'indien-und-der-westen', titel: 'Sehnsucht Indien', zeit: '1780 – heute', text: 'Von Schopenhauer über die Beatles bis zur Yogamatte.' },
      ] },
    ],
    wirkung: ['geschichte-des-rechnens', 'die-moderne-welt-seit-1945', 'der-westen-erobert-die-welt-1750-1914'],
  },
  {
    slug: 'deutschland', titel: 'Deutschland', leittitel: 'Viele Länder, viele Antworten',
    zeit: '800 – heute', von: 800,
    region: 'Europa', bild: '/bilder/deutschland-mittelalter-karl.jpg', ausschnitt: '50% 25%',
    wirkungTitel: 'Der weitere europäische Rahmen',
    text: 'Was dieses Deutschland sein sollte, wer das jeweils anders sah und wie man heute darüber urteilen kann.',
    gruppen: [
      { titel: 'Das alte Reich', teile: [
        { topic: 'deutschland-reich-im-mittelalter', titel: 'Ein Reich, bevor es Deutschland gab', zeit: '800–1495', text: 'Kaiser, Päpste, Fürsten und Städte, aber kein Königsstaat.' },
        { topic: 'deutschland-glaube-und-krieg', titel: 'Ein Reich, zwei Bekenntnisse', zeit: '1495–1648', text: 'Reformation, Bauernkrieg, Dreißigjähriger Krieg und der Frieden von 1648.' },
        { topic: 'deutschland-viele-staaten', titel: 'Viele Staaten, eine Sprache', zeit: '1648–1815', text: 'Preußen und Österreich, Aufklärung, Napoleon und das Ende des Reiches.' },
      ] },
      { titel: 'Nation und Gegenwart', teile: [
        { topic: 'deutschland-einheit-und-freiheit', titel: 'Einheit und Freiheit', zeit: '1815–1914', text: 'Vormärz, 1848, Bismarck, 1871 und das Kaiserreich.' },
        { topic: 'deutschland-1914-1945', titel: 'Krieg, Demokratie, Verbrechen', zeit: '1914–1945', text: 'Weltkrieg, Weimar, Diktatur und Holocaust.' },
        { topic: 'deutschland-seit-1945', titel: 'Zwei Staaten, dann einer', zeit: '1945 – heute', text: 'Besatzung, Bundesrepublik, DDR, 1989 und die Zeit danach.' },
      ] },
    ],
    wirkung: ['das-werden-europas-800-1300', 'das-lange-19-jahrhundert-1815-1914', 'die-moderne-welt-seit-1945'],
  },
  {
    slug: 'china', titel: 'China', leittitel: 'Reich, Menschen, Welt',
    zeit: '8000 v. Chr. – heute', von: -8000,
    region: 'Asien', bild: '/bilder/china-terrakotta.jpg',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie China regiert, gedacht und gelebt hat und warum es heute so viel zuwege bringt, mit welchem Preis.',
    gruppen: [
      { titel: 'Einstieg', teile: [
        { topic: 'china', titel: 'Geschichte für europäische Leser', zeit: '8000 v. Chr. – heute', text: 'Von der Jungsteinzeit bis Xi Jinping im Überblick.' },
      ] },
      { titel: 'Ordnung', teile: [
        { topic: 'china-beamte', titel: 'Das Reich der Beamten', zeit: '221 v. Chr. – heute', text: 'Kaiser, Prüfungen und Akten: die Kunst, ein Riesenreich zu regieren.' },
        { topic: 'china-glaube', titel: 'Himmel, Ahnen, Lehren', zeit: '1250 v. Chr. – heute', text: 'Konfuzius, Laozi, Buddha, Tempel und Ahnen: woran China glaubt.' },
        { topic: 'china-schrift', titel: 'Zeichen und Dichter', zeit: '1250 v. Chr. – heute', text: 'Eine Schrift, viele Sprachen, Gedichte, die jedes Kind kennt.' },
      ] },
      { titel: 'Leben', teile: [
        { topic: 'china-alltag', titel: 'Fluss, Feld, Familie', zeit: 'Längsschnitt', text: 'Deiche, Reisfelder, Ahnenhallen: wie man lebte und überlebte.' },
        { topic: 'china-wirtschaft', titel: 'Märkte und Erfindungen', zeit: '1000 – 1900', text: 'Papiergeld, Porzellan, Silber und die Frage nach der Industrie.' },
      ] },
      { titel: 'Ränder und Welt', teile: [
        { topic: 'china-raender', titel: 'Die vielen Chinas', zeit: 'Längsschnitt', text: 'Steppe, Tibet, Xinjiang, Süden, Taiwan, Hongkong: wer gehört dazu?' },
        { topic: 'china-und-die-welt', titel: 'China und die Welt', zeit: '130 v. Chr. – 1900', text: 'Seidenstraße, Tribut, Zheng He und die Kanonenboote.' },
      ] },
      { titel: 'Gegenwart', teile: [
        { topic: 'china-revolution', titel: 'Ein Jahrhundert Revolution', zeit: '1850 – 1976', text: 'Taiping, Republik, Krieg, Mao: ein Umbruch mit Millionen Toten.' },
        { topic: 'china-staat-heute', titel: 'Der Staat, der baut', zeit: '1978 – heute', text: 'Schnellbahn und Shenzhen neben BER und Stuttgart 21.' },
        { topic: 'china-innovation', titel: 'Vom Nachahmer zum Erfinder', zeit: '1978 – heute', text: 'Batterien, Elektroautos, Telefone, KI: Chinas Sprung an die Spitze.' },
        { topic: 'china-und-europa', titel: 'Wer hat die Zukunft?', zeit: 'Heute', text: 'Aufsteiger und Absteiger? China und Europa im nüchternen Vergleich.' },
      ] },
    ],
    wirkung: ['die-welt-vor-dem-westen-1200-1500', 'der-westen-erobert-die-welt-1750-1914', 'die-moderne-welt-seit-1945'],
  },
  {
    slug: 'amerika', titel: 'Amerika', leittitel: 'Viele Welten, eine Eroberung',
    zeit: 'von den ersten Menschen bis heute', von: -19000,
    region: 'Amerika', bild: '/bilder/widerstand-comanche.jpg', ausschnitt: '50% 70%',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Was in Amerika entstanden war, wie Europa es eroberte, wer widerstand und was daraus wurde.',
    gruppen: [
      { titel: 'Vor 1492', teile: [
        { topic: 'amerika-vor-kolumbus', titel: 'Viele Welten', zeit: 'bis 1492', text: 'Von den ersten Menschen bis zu Azteken und Inka.' },
      ] },
      { titel: 'Eroberung', teile: [
        { topic: 'amerika-aufbruch', titel: 'Aufbruch nach Westen', zeit: '1415–1519', text: 'Portugal, die Reconquista, Kolumbus und die Karibik: wo die Eroberung eingeübt wurde.' },
        { topic: 'eroberung-mexikos', titel: 'Der Fall von Tenochtitlán', zeit: '1519–1521', text: 'Cortés, Malintzin, Tlaxcala und die Pocken: wessen Sieg war das?' },
        { topic: 'eroberung-perus', titel: 'Gold für einen König', zeit: '1524–1572', text: 'Atahualpa, ein Zimmer voller Gold und vierzig Jahre Krieg um Peru.' },
        { topic: 'amerika-widerstand', titel: 'Die Eroberung, die nicht endete', zeit: '1524–1880er', text: 'Maya, Mapuche, Pueblos und die Reiter der Plains: wer sich nicht unterwerfen ließ.' },
        { topic: 'amerika-grosses-sterben', titel: 'Das große Sterben', zeit: '1492–1650', text: 'Seuchen, Krieg und Zwangsarbeit: die größte Bevölkerungskatastrophe der Neuzeit.' },
      ] },
      { titel: 'Kolonien', teile: [
        { topic: 'spanisch-amerika', titel: 'Silber, Kreuz und Krone', zeit: '1520–1780', text: 'Vizekönige, Missionare und der Silberberg: wie Spanien ein fernes Reich regierte.' },
        { topic: 'amerika-zucker-sklaverei', titel: 'Zucker und Ketten', zeit: '1500–1804', text: 'Brasilien, die Karibik und Haiti: Kolonien, die auf Menschenhandel gebaut waren.' },
        { topic: 'amerika-norden', titel: 'Der Kampf um den Norden', zeit: '1565–1763', text: 'Franzosen, Engländer, Niederländer und die Völker, ohne die keiner gewann.' },
      ] },
      { titel: 'Folgen', teile: [
        { topic: 'amerika-unabhaengigkeit', titel: 'Frei, aber für wen?', zeit: '1763–1890', text: 'Von Washington bis Bolívar: neue Staaten, alte Landnahme.' },
        { topic: 'amerika-zwei-wege', titel: 'Zwei Amerikas', zeit: '1700 – heute', text: 'Warum wurden die USA reich und industriell, der Süden viel weniger?' },
        { topic: 'amerika-erbe', titel: 'Was blieb', zeit: '1492 – heute', text: 'Mais und Pferde, Sprachen und Denkmäler: was 1492 aus der Welt gemacht hat.' },
      ] },
    ],
    wirkung: ['eine-welt-wird-verbunden-1450-1750', 'handel-und-macht', 'usa'],
  },
  {
    slug: 'asien', titel: 'Asien', leittitel: 'Reiche und Eroberer',
    zeit: '200 v. Chr. – heute', von: -200,
    region: 'Asien', bild: '/bilder/suedost-bagan.jpg', ausschnitt: '50% 60%',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wer in Asien wen eroberte, wie die Beherrschten lebten und welche Grenzen davon geblieben sind.',
    gruppen: [
      { titel: 'Reiche der Steppe und des Südens', teile: [
        { topic: 'asien-steppe', titel: 'Steppe und Ackerland', zeit: '200 v. Chr. – 1200', text: 'Xiongnu, Türken, Tibeter, Kitan: warum Reiter immer wieder Reiche erschütterten.' },
        { topic: 'mongolen', titel: 'Der Sturm der Mongolen', zeit: '1206–1368', text: 'Wie ein kleines Volk von Korea bis Ungarn ausgriff, und was das kostete.' },
        { topic: 'suedostasien-reiche', titel: 'Angkor, Bagan, Ayutthaya', zeit: '800–1800', text: 'Tempelstädte, Seereiche und Kriege um Menschen: die Mächte des Südostens.' },
        { topic: 'vietnam', titel: 'Vietnam', zeit: '111 v. Chr. – 1860', text: 'Tausend Jahre unter China, dann frei, dann selbst auf dem Weg nach Süden.' },
      ] },
      { titel: 'Die großen Landreiche', teile: [
        { topic: 'qing-eroberung', titel: 'Die Mandschu', zeit: '1616–1800', text: 'Eine Minderheit erobert China und verdoppelt dann das Reich.' },
        { topic: 'russland-sibirien', titel: 'Vom Ural zum Pazifik', zeit: '1580–1860', text: 'Pelze, Kosaken, Forts: wie Russland Nordasien nahm und wer darin lebte.' },
        { topic: 'zentralasien', titel: 'Das Große Spiel', zeit: '1730–1924', text: 'Russland und Großbritannien teilen Innerasien, ohne die Menschen zu fragen.' },
      ] },
      { titel: 'Europa und Japan', teile: [
        { topic: 'asien-kolonien', titel: 'Europa greift zu', zeit: '1511–1914', text: 'Von Malakka bis Manila: wie aus Handelsposten Kolonien wurden und Siam frei blieb.' },
        { topic: 'korea', titel: 'Korea zwischen den Mächten', zeit: '660–1910', text: 'Ein Land behauptet sich tausend Jahre zwischen Größeren und verliert doch.' },
        { topic: 'japan', titel: 'Japan', zeit: 'bis heute', text: 'Vom abgeschotteten Inselreich zur Weltmacht: Aufstieg, Eroberung, Neuanfang.' },
        { topic: 'japans-imperium', titel: 'Unter der aufgehenden Sonne', zeit: '1869–1945', text: 'Taiwan, Korea, Mandschukuo, Nanjing: Japans Reich aus Sicht der Beherrschten.' },
      ] },
      { titel: 'Folgen', teile: [
        { topic: 'asien-nach-den-reichen', titel: 'Das Ende der Reiche', zeit: '1945 – heute', text: 'Unabhängigkeit, Teilungen, Kriege und Grenzen, um die noch immer gestritten wird.' },
      ] },
    ],
    wirkung: ['die-welt-vor-dem-westen-1200-1500', 'der-westen-erobert-die-welt-1750-1914', 'die-moderne-welt-seit-1945'],
  },
  {
    slug: 'naher-osten', titel: 'Naher Osten', leittitel: 'Reiche, Glauben, Grenzen',
    zeit: '4000 v. Chr. – heute', von: -4000,
    region: 'Vorderer Orient', bild: '/bilder/arabien-vor-dem-islam-marib.jpg',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wer zwischen Nil und Iran herrschte, womit er das zusammenhielt und was davon blieb.',
    gruppen: [
      { titel: 'Die ersten Städte und Reiche', teile: [
        { topic: 'mesopotamien-staedte', titel: 'Zwischen Euphrat und Tigris', zeit: '4000–2000 v. Chr.', text: 'Uruk, Keilschrift, Ur und Akkad: wie Städte, Schrift und das erste große Reich entstanden.' },
        { topic: 'babylon-assyrien', titel: 'Babylon und Assur', zeit: '2000–539 v. Chr.', text: 'Hammurabis Recht, Assyriens Heer und das Babylon Nebukadnezars.' },
        { topic: 'bronzezeit-maechte', titel: 'Die Welt der großen Könige', zeit: '1500–700 v. Chr.', text: 'Ägypten, Hethiter, Kadesch und der Zusammenbruch um 1200.' },
        { topic: 'perserreich', titel: 'Persien, das Reich der vielen Völker', zeit: '550–330 v. Chr.', text: 'Kyros, Dareios, Straßen und Satrapen: wie man viele Völker regiert.' },
      ] },
      { titel: 'Zwischen West und Ost', teile: [
        { topic: 'hellenismus-parther', titel: 'Griechen, Parther, Karawanen', zeit: '330 v. Chr. – 224', text: 'Alexanders Erben, das Partherreich, Petra und Palmyra.' },
        { topic: 'rom-und-sassaniden', titel: 'Rom gegen Persien', zeit: '224–630', text: 'Vierhundert Jahre Ringen zweier Großmächte und die Menschen dazwischen.' },
        { topic: 'arabien-vor-dem-islam', titel: 'Arabien am Rand zweier Weltreiche', zeit: '300–610', text: 'Stämme, Handel und viele Götter zwischen Byzanz und Persien.' },
      ] },
      { titel: 'Kalifen, Kreuzfahrer, Sultane', teile: [
        { topic: 'kalifen-und-eroberer', titel: 'Nachfolger und Eroberer', zeit: '632–750', text: 'Kalifen, Eroberungen, Bürgerkriege, Sunniten und Schiiten.' },
        { topic: 'islamische-weltzivilisation', titel: 'Eine Weltzivilisation', zeit: '750–1500', text: 'Städte, Wissen und Handel von Spanien bis Südostasien.' },
        { topic: 'kreuzfahrer-mamluken', titel: 'Kreuzfahrer, Türken, Mamluken', zeit: '1050–1517', text: 'Seldschuken, Kreuzfahrerstaaten, Saladin und die Sklavensoldaten von Kairo.' },
        { topic: 'osmanen-safawiden-moguln', titel: 'Osmanen, Safawiden, Moguln', zeit: '1450–1800', text: 'Drei Reiche, drei Modelle von Herrschaft und Religion.' },
      ] },
      { titel: 'Europa und das Ende der Reiche', teile: [
        { topic: 'nahost-reformen', titel: 'Reform auf Kredit', zeit: '1798–1914', text: 'Napoleon, Muhammad Ali, Tanzimat und der Suezkanal: Erneuerung und Abhängigkeit.' },
        { topic: 'osmanisches-ende', titel: 'Krieg, Völkermord, neue Grenzen', zeit: '1914–1923', text: 'Das Ende des Osmanischen Reiches und wer dafür bezahlte.' },
        { topic: 'nahost-mandate', titel: 'Unter Mandat und neuen Königen', zeit: '1920–1946', text: 'Irak, Syrien, Libanon, Jordanien und der Aufstieg der Saud.' },
      ] },
      { titel: 'Israel und Palästina', teile: [
        { topic: 'zionismus-und-staatsgruendung', titel: 'Zionismus und Staatsgründung', zeit: '1880–1949', text: 'Eine umstrittene Idee, das Mandat, Israel und die Nakba.' },
        { topic: 'israel-und-diaspora', titel: 'Israel und die Diaspora', zeit: '1949 – heute', text: 'Staat, Konflikt und die Gemeinschaften in aller Welt.' },
        { topic: 'palaestinenser', titel: 'Die Palästinenser', zeit: '1917 – heute', text: 'Von der Mandatszeit über die Nakba bis Gaza.' },
      ] },
      { titel: 'Staaten, Öl, Gegenwart', teile: [
        { topic: 'tuerkei-republik', titel: 'Die Türkei', zeit: '1923 – heute', text: 'Atatürk, Generäle, Erdoğan: eine Nation von oben.' },
        { topic: 'iran-moderne', titel: 'Iran', zeit: '1905 – heute', text: 'Verfassung, Schah, Revolution und Gottesstaat.' },
        { topic: 'arabischer-nationalismus', titel: 'Nasser, Baath und die Generäle', zeit: '1945–2000', text: 'Der Traum von der arabischen Einheit und die Macht der Offiziere.' },
        { topic: 'oel-und-golf', titel: 'Öl und die Throne am Golf', zeit: '1908 – heute', text: 'Konzessionen, OPEC, Golfmonarchien und Arbeiter aus aller Welt.' },
        { topic: 'kurden', titel: 'Die Kurden', zeit: '1514 – heute', text: 'Ein Volk, vier Staaten und kein eigener.' },
        { topic: 'nahost-kriege-aufstaende', titel: 'Zerbrochene Staaten', zeit: '2003 – heute', text: 'Irak, Arabischer Frühling, Syrien, Libanon und Jemen.' },
        { topic: 'nahost-bilanz', titel: 'Warum so zerrissen, und was nun?', zeit: 'heute', text: 'Grenzen, Religion, Öl und Einmischung auf dem Prüfstand.' },
      ] },
    ],
    wirkung: ['handel-und-macht', 'islam-und-europa', 'wie-reiche-enden', 'vom-fruehen-menschen-zu-zivilisationen'],
  },
  {
    slug: 'afrika', titel: 'Afrika', leittitel: 'Viele Welten, eigene Wege',
    zeit: 'von den ersten Menschen bis heute', von: -200000,
    region: 'Afrika', bild: '/bilder/afrika-sahel-katalanischer-atlas.jpg', ausschnitt: '50% 35%',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Welche Reiche und Gesellschaften Afrika hervorbrachte, was Menschenhandel und Eroberung anrichteten und warum die Wege heute so verschieden sind.',
    gruppen: [
      { titel: 'Anfänge und Reiche', teile: [
        { topic: 'afrika-anfaenge', titel: 'Der Kontinent in Bewegung', zeit: 'bis 500', text: 'Klima, Krankheiten und Wanderungen: wie Gesellschaften auf einem großen Kontinent entstanden.' },
        { topic: 'afrika-nil-horn', titel: 'Am Nil und am Roten Meer', zeit: '2500 v. Chr. – 1500', text: 'Kusch, Aksum, Nubien und Äthiopien: alte Reiche neben Ägypten und Rom.' },
        { topic: 'afrika-nord', titel: 'Karthago, Rom und die Berber', zeit: '800 v. Chr. – 1500', text: 'Nordafrika zwischen Mittelmeer und Sahara.' },
        { topic: 'afrika-sahel', titel: 'Gold, Salz und Gelehrte', zeit: '700–1600', text: 'Wagadu, Mali, Songhai und Bornu: Reiche am Rand der Sahara.' },
        { topic: 'afrika-ozean', titel: 'Mit dem Monsun', zeit: '800–1700', text: 'Kilwa, Groß-Simbabwe und die Städte am Indischen Ozean.' },
        { topic: 'afrika-wald-savanne', titel: 'Waldstädte und Savannenreiche', zeit: '1000–1800', text: 'Benin, Kongo, Asante, Dahomey und Gesellschaften ohne König.' },
      ] },
      { titel: 'Menschenhandel und Eroberung', teile: [
        { topic: 'afrika-menschenhandel', titel: 'Menschen als Ware', zeit: '650–1900', text: 'Sahara, Indischer Ozean, Atlantik: wer handelte und was es anrichtete.' },
        { topic: 'afrika-19-jahrhundert', titel: 'Das afrikanische Jahrhundert', zeit: '1780–1880', text: 'Neue Staaten, Reformer und Kriege, bevor Europa den Kontinent eroberte.' },
        { topic: 'afrika-kolonialzeit', titel: 'Erobert und beherrscht', zeit: '1880–1945', text: 'Der Wettlauf um Afrika, der Widerstand und das Leben unter fremder Herrschaft.' },
      ] },
      { titel: 'Seit 1945', teile: [
        { topic: 'afrika-befreiung', titel: 'Die Befreiung', zeit: '1945–1994', text: 'Ghana, Algerien, Kongo, Südafrika: verschiedene Wege in die Freiheit.' },
        { topic: 'afrika-staaten', titel: 'Die geerbten Staaten', zeit: '1960–2000', text: 'Grenzen, Kalter Krieg, Putsche und Bürgerkriege.' },
        { topic: 'afrika-heute', titel: 'Der junge Kontinent', zeit: '2000 – heute', text: 'Armut, Aufstieg, Krieg und eine sehr junge Bevölkerung.' },
      ] },
    ],
    wirkung: ['eine-welt-wird-verbunden-1450-1750', 'der-westen-erobert-die-welt-1750-1914', 'die-moderne-welt-seit-1945'],
  },
  {
    slug: 'russland', titel: 'Russland', leittitel: 'Ein Reich zwischen den Welten',
    zeit: 'von 860 bis heute', von: 860,
    region: 'Europa', bild: '/bilder/russland-peter-strelitzen.jpg', ausschnitt: '50% 40%',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie aus Fürstentümern am Rand Europas ein Imperium wurde, und warum es Russland so schwerfällt, ein Staat ohne Imperium zu sein.',
    gruppen: [
      { titel: 'Von der Rus zum Zarenreich', teile: [
        { topic: 'russland-rus', titel: 'Die Rus: Ein Erbe, drei Länder', zeit: '860–1240', text: 'Ruderer aus dem Norden, Kiew, Nowgorod und die Taufe.' },
        { topic: 'russland-moskau', titel: 'Moskau sammelt die Länder', zeit: '1240–1613', text: 'Unter dem Khan, gegen Nowgorod, der erste Zar und die Wirren.' },
      ] },
      { titel: 'Das Imperium', teile: [
        { topic: 'russland-peter-katharina', titel: 'Ein Fenster nach Europa', zeit: '1613–1815', text: 'Peter, Katharina, Polen, die Ukraine und Napoleon.' },
        { topic: 'russland-19-jahrhundert', titel: 'Reform, Stillstand, Sprengstoff', zeit: '1815–1917', text: 'Dekabristen, Bauernbefreiung, Attentat, 1905 und der Krieg.' },
        { topic: 'russland-voelker', titel: 'Ein Reich vieler Völker', zeit: '1552–1991', text: 'Tataren, Polen, Ukrainer, Kaukasus, Juden und die Republiken.' },
        { topic: 'russland-idee', titel: 'Europa oder eigener Weg?', zeit: '1820 – heute', text: 'Westler, Slawophile, Dichter, Eurasier und die russische Seele.' },
      ] },
      { titel: 'Sowjetzeit und Gegenwart', teile: [
        { topic: 'russland-sowjetzeit', titel: 'Sowjetisch und russisch', zeit: '1917–1991', text: 'Bruch oder Fortsetzung: Krieg, Atommacht, Erinnerung.' },
        { topic: 'russland-seit-1991', titel: 'Freiheit, Absturz, starke Hand', zeit: '1991–2012', text: 'Jelzin, Oligarchen, Tschetschenien und der frühe Putin.' },
        { topic: 'russland-krieg', titel: 'Der Weg in den Krieg', zeit: '2012 – heute', text: 'Proteste, Krim, Donbass und der Angriff auf die Ukraine.' },
        { topic: 'russland-und-der-westen', titel: 'Eine verpasste Ordnung?', zeit: '1989 – heute', text: 'NATO, Nachbarn und drei Erklärungen für den Bruch.' },
      ] },
    ],
    wirkung: ['russland-sibirien', 'zentralasien', 'russische-revolution', 'stalinismus'],
  },
  {
    slug: 'england', titel: 'England', leittitel: 'Eine Insel und die Welt',
    zeit: 'von den Anfängen bis heute', von: -4000,
    region: 'Europa', bild: '/bilder/england-revolution-hinrichtung.jpg',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie eine Insel am Rand Europas so viel Gewicht bekam, wer dafür bezahlte und was davon geblieben ist.',
    gruppen: [
      { titel: 'Die Insel wird England', teile: [
        { topic: 'england-anfaenge', titel: 'Wer waren die Ersten?', zeit: 'bis 1066', text: 'Kelten, Römer, Angelsachsen, Wikinger: wie aus vielen Völkern ein Königreich wurde.' },
        { topic: 'england-normannen', titel: 'Eroberer, Richter, Barone', zeit: '1066–1307', text: 'Die Normannen, das Gesetzbuch der Richter und die Magna Carta.' },
        { topic: 'england-spaetmittelalter', titel: 'Pest, Krieg und zwei Rosen', zeit: '1307–1485', text: 'Seuche, Bauernaufstand, Hundertjähriger Krieg und Thronkämpfe.' },
      ] },
      { titel: 'Glaube, Thron und vier Nationen', teile: [
        { topic: 'england-tudors', titel: 'Die Kirche des Königs', zeit: '1485–1603', text: 'Heinrich VIII., seine Töchter und ein Glaube auf Befehl.' },
        { topic: 'england-revolution', titel: 'Ein König ohne Kopf', zeit: '1603–1689', text: 'Bürgerkrieg, Cromwell und die zweite Revolution von 1688.' },
        { topic: 'britannien-union', titel: 'Vier Nationen, eine Krone', zeit: '1284–1801', text: 'Wales, Schottland, Irland: wie Großbritannien entstand.' },
        { topic: 'irland-england', titel: 'Die Insel nebenan', zeit: '1169–1998', text: 'Siedlung, Hunger, Teilung und Nordirland.' },
      ] },
      { titel: 'Meer, Geld und Maschinen', teile: [
        { topic: 'england-seemacht', titel: 'Aufs Meer', zeit: '1497–1713', text: 'Freibeuter, Siedler und Kompanien bauen eine Seemacht.' },
        { topic: 'england-geld-krieg', titel: 'Kredit für den Krieg', zeit: '1689–1815', text: 'Steuern, Staatsschuld und Flotte gegen Frankreich.' },
        { topic: 'britannien-sklaverei', titel: 'Liverpools Schiffe', zeit: '1562–1838', text: 'Menschenhandel, Profit, Widerstand und Abschaffung.' },
        { topic: 'industrielle-revolution', titel: 'Kohle, Kattun, Dampf', zeit: '1700–1850', text: 'Warum die Industrie zuerst auf dieser Insel entstand.' },
        { topic: 'britannien-wahlrecht', titel: 'Wem gehört das Land?', zeit: '1780–1928', text: 'Arbeiter und Frauen erkämpfen Stimme und Rechte.' },
      ] },
      { titel: 'Das Weltreich', teile: [
        { topic: 'britisch-indien', titel: 'Unter britischer Herrschaft', zeit: '1757–1914', text: 'Wie eine Handelsgesellschaft ein Reich eroberte und was es kostete.' },
        { topic: 'britisches-weltreich', titel: 'Ein Viertel der Welt', zeit: '1783–1914', text: 'Siedler, Untertanen und Stützpunkte: wie man ein Weltreich regiert.' },
      ] },
      { titel: 'Was die Insel dachte und erzählte', teile: [
        { topic: 'britische-denker', titel: 'Freiheit denken', zeit: '1600–1870', text: 'Hobbes, Locke, Smith, Wollstonecraft, Mill: Freiheit für wen?' },
        { topic: 'britische-wissenschaft', titel: 'Die Natur befragen', zeit: '1600–1900', text: 'Royal Society, Newton, Faraday, Darwin und die Tüftler.' },
        { topic: 'britische-kultur', titel: 'Von Shakespeare zu den Beatles', zeit: '1380 – heute', text: 'Theater, Romane, Sport und Pop, die um die Welt gingen.' },
      ] },
      { titel: 'Nach der Weltmacht', teile: [
        { topic: 'britannien-weltkriege', titel: 'Gewonnen und erschöpft', zeit: '1914–1945', text: 'Zwei Weltkriege und der Preis des Sieges.' },
        { topic: 'empire-abschied', titel: 'Abschied vom Empire', zeit: '1945–1997', text: 'Rückzug, Gewalt und das Commonwealth.' },
        { topic: 'britannien-nach-1945', titel: 'Die neue Insel', zeit: '1945–2016', text: 'Sozialstaat, Einwanderung, Thatcher und die City.' },
        { topic: 'brexit-und-union', titel: 'Drinnen und draußen', zeit: '1973 – heute', text: 'Europa, Brexit, Schottland: hält das Königreich zusammen?' },
        { topic: 'england-bilanz', titel: 'Warum gerade England?', zeit: 'Bilanz', text: 'Was den Aufstieg erklärt und was davon weiterlebt.' },
      ] },
    ],
    wirkung: ['das-werden-europas-800-1300', 'der-westen-erobert-die-welt-1750-1914', 'das-kurze-20-jahrhundert-1914-1991', 'die-moderne-welt-seit-1945'],
  },
];

/** Umbrüche: Anfänge, Revolutionen und was eine Ordnung umwarf. */
export const UMBRUECHE: Reihe[] = [
  {
    slug: 'napoleon', titel: 'Napoleon', leittitel: 'Fünfzehn Jahre, die Europa umbauten',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Er versprach, die Revolution zu vollenden, und machte sich zum Kaiser. Was brachte er Europa, und wer bezahlte dafür?',
    bild: '/bilder/napoleon-reihe.jpg', ausschnitt: '50% 8%',
    zeit: '1787 bis heute', von: 1787,
    gruppen: [
      { titel: 'Aus der Revolution', teile: [
        { topic: 'franzoesische-revolution', titel: 'Die Republik findet keine Ruhe', zeit: '1787 – 1799', text: 'Vom leeren Staatsschatz zum Staatsstreich: warum Frankreich keinen Halt fand.' },
        { topic: 'napoleon-aufstieg', titel: 'Der Korse', zeit: '1769 – 1799', text: 'Wie ein Außenseiter durch Krieg, Glück und Selbstdarstellung an die Macht kam.' },
      ] },
      { titel: 'Der neue Staat', teile: [
        { topic: 'napoleon-alleinherrschaft', titel: 'Ordnung statt Freiheit', zeit: '1799 – 1804', text: 'Präfekten, Polizei, Volksabstimmungen und am Ende eine Krone.' },
        { topic: 'napoleon-reformen', titel: 'Gleiches Recht für alle Männer', zeit: '1800 – 1810', text: 'Gesetzbuch, Bank und Schulen, und was davon Frauen und Arbeiter hatten.' },
        { topic: 'napoleon-karibik', titel: 'Die Ketten kehren zurück', zeit: '1794 – 1804', text: 'Saint-Domingue, Guadeloupe und die Wiedereinführung der Sklaverei.' },
      ] },
      { titel: 'Das Reich der Brüder', teile: [
        { topic: 'napoleon-mitteleuropa', titel: 'Tausend Jahre in drei Jahren', zeit: '1803 – 1807', text: 'Das alte Reich verschwindet, Preußen zerbricht und beginnt neu.' },
        { topic: 'napoleon-satelliten', titel: 'Königreiche für Geschwister', zeit: '1804 – 1812', text: 'Befreier oder Besatzer? Italien, Holland, Westphalen und Warschau.' },
        { topic: 'kontinentalsperre', titel: 'Krieg gegen den Handel', zeit: '1806 – 1812', text: 'Zucker, Schmuggel und der Versuch, England auszuhungern.' },
        { topic: 'napoleon-alltag', titel: 'Das Los und die Einquartierung', zeit: '1798 – 1814', text: 'Rekruten, Fahnenflüchtige, Frauen und Dörfer im Dauerkrieg.' },
      ] },
      { titel: 'Der Sturz', teile: [
        { topic: 'napoleon-spanien', titel: 'Spanien gibt nicht auf', zeit: '1807 – 1814', text: 'Aufstand, Guerilla und ein Krieg, den niemand beenden konnte.' },
        { topic: 'napoleon-russland', titel: 'Der Weg nach Moskau', zeit: '1810 – 1812', text: 'Warum der größte Feldzug seiner Zeit im Untergang endete.' },
        { topic: 'napoleon-sturz', titel: 'Einer gegen alle', zeit: '1813 – 1814', text: 'Leipzig, Paris und die Frage, wer Napoleon wirklich stürzte.' },
      ] },
      { titel: 'Danach', teile: [
        { topic: 'wiener-kongress', titel: 'Der Kongress und die hundert Tage', zeit: '1814 – 1815', text: 'Europa wird neu geordnet, während der Gestürzte zurückkehrt.' },
        { topic: 'napoleon-erbe', titel: 'Die Legende von St. Helena', zeit: '1815 – heute', text: 'Wie ein Gefangener seinen Ruhm schrieb und was von seinem Werk blieb.' },
      ] },
    ],
    wirkung: ['geburt-des-modernen-europa-1700-1815', 'das-lange-19-jahrhundert-1815-1914', 'deutschland-einheit-und-freiheit', 'amerika-unabhaengigkeit'],
  },
  {
    slug: 'kommunismus', titel: 'Kommunismus', leittitel: 'Traum, Revolution und Wirklichkeit',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Was aus dem Versprechen einer Gesellschaft ohne Herren und Knechte wurde, und warum.',
    bild: '/bilder/kom-luxemburg.jpg', ausschnitt: '50% 40%',
    zeit: 'Antike bis heute', von: -380,
    gruppen: [
      { titel: 'Die Idee', teile: [
        { topic: 'guetergemeinschaft', titel: 'Alles gehört allen', zeit: 'Antike – 1797', text: 'Platon, Urchristen, Müntzer, Morus und Babeuf: die lange Vorgeschichte.' },
        { topic: 'fruehsozialismus', titel: 'Fabrik und Zukunftsstadt', zeit: '1800 – 1848', text: 'Owen, Fourier, Saint-Simon und Weitling antworten auf das Elend der Industrie.' },
        { topic: 'marx-und-engels', titel: 'Marx und Engels', zeit: '1843 – 1883', text: 'Manifest, Kapital, Kommune und der Streit mit den Anarchisten.' },
        { topic: 'reform-oder-revolution', titel: 'Reform oder Revolution?', zeit: '1875 – 1919', text: 'Wie sich die Arbeiterbewegung in Sozialdemokraten und Kommunisten teilte.' },
      ] },
      { titel: 'Revolution und Sowjetstaat', teile: [
        { topic: 'russische-revolution', titel: 'Das Jahr 1917', zeit: '1905 – 1917', text: 'Wie der Zar fiel und die Bolschewiki die Macht nahmen.' },
        { topic: 'partei-wird-staat', titel: 'Die Partei wird Staat', zeit: '1918 – 1924', text: 'Bürgerkrieg, Geheimpolizei, Kronstadt und die Neue Ökonomische Politik.' },
        { topic: 'stalinismus', titel: 'Stalin', zeit: '1924 – 1953', text: 'Kollektivierung, Hunger, Industrie, Terror und Krieg.' },
        { topic: 'leben-im-plan', titel: 'Leben im Plan', zeit: '1928 – 1985', text: 'Arbeit, Wohnung, Bildung, Mangel und eine Wirtschaft ohne Preise.' },
      ] },
      { titel: 'Eine Weltbewegung', teile: [
        { topic: 'komintern', titel: 'Befehle aus Moskau?', zeit: '1919 – 1945', text: 'Komintern, KPD, Spanien, der Pakt mit Hitler und der Widerstand.' },
        { topic: 'ostblock', titel: 'Der Ostblock', zeit: '1944 – 1968', text: 'Wie die Volksrepubliken entstanden und wo man gegen sie aufstand.' },
        { topic: 'china-revolution', titel: 'China: Ein Jahrhundert Revolution', zeit: '1850 – 1976', text: 'Vom Kaiserreich zu Mao.' },
        { topic: 'kuba-und-lateinamerika', titel: 'Kuba und Lateinamerika', zeit: '1953 – 1990', text: 'Castro, Guevara, Allende und die Sandinisten.' },
        { topic: 'rote-khmer', titel: 'Die Roten Khmer', zeit: '1953 – 1979', text: 'Wie in Kambodscha eine Utopie zum Massenmord wurde.' },
        { topic: 'kommunismus-im-westen', titel: 'Genossen im Westen', zeit: '1945 – 1989', text: 'Italien, Frankreich, 1968 und der Eurokommunismus.' },
      ] },
      { titel: 'Ende und Nachleben', teile: [
        { topic: 'ende-der-sowjetunion', titel: 'Gorbatschow und das Ende', zeit: '1985 – 1991', text: 'Reformen, das Jahr 1989 und die Auflösung der Sowjetunion.' },
        { topic: 'nach-dem-kommunismus', titel: 'Nach dem Kommunismus', zeit: '1989 – heute', text: 'Privatisierung, Gewinner, Verlierer und Erinnerung.' },
        { topic: 'china-staat-heute', titel: 'China heute: Der Staat, der baut', zeit: 'heute', text: 'Eine kommunistische Partei und ein Kapitalismus, den sie lenkt.' },
        { topic: 'kommunismus-bilanz', titel: 'Was bleibt?', zeit: 'Bilanz', text: 'Widerlegt, verfälscht oder nie erprobt?' },
      ] },
    ],
    wirkung: ['das-lange-19-jahrhundert-1815-1914', 'das-kurze-20-jahrhundert-1914-1991', 'deutschland-seit-1945', 'die-moderne-welt-seit-1945'],
  },
  {
    slug: 'amerika-geheim', titel: 'Im Verborgenen', leittitel: 'Amerikas geheime Außenpolitik',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie eine Demokratie lernte, im Geheimen Regierungen zu stürzen, wer es aufdeckte und was es bewirkte.',
    bild: '/bilder/kom-raketen.jpg',
    zeit: '1942 bis heute', von: 1942,
    gruppen: [
      { titel: 'Das Werkzeug entsteht', teile: [
        { topic: 'geheimer-auftrag', titel: 'Der Auftrag, den es nicht gab', zeit: '1942 – 1953', text: 'Vom Kriegsgeheimdienst zur CIA und zum Wahlkampf in Italien.' },
        { topic: 'guatemala-1954', titel: 'Das Rezept: Guatemala', zeit: '1944 – 1999', text: 'Ein Putsch aus Radio, Angst und wenigen Soldaten, und seine Folgen.' },
      ] },
      { titel: 'Der Schattenkrieg', teile: [
        { topic: 'kongo-lumumba', titel: 'Gift für Lumumba', zeit: '1960 – 1965', text: 'Der Kongo, ein Mordplan und die Frage, wer die Schuld trägt.' },
        { topic: 'kuba-schweinebucht', titel: 'Die Bucht und die Mordpläne', zeit: '1959 – 1965', text: 'Eine gescheiterte Landung und der lange Versuch, Castro zu beseitigen.' },
        { topic: 'geheimer-krieg-laos', titel: 'Der Krieg, der nicht stattfand', zeit: '1960 – 1975', text: 'Die Hmong, eine Stadt ohne Karteneintrag und die Bomben auf Laos.' },
        { topic: 'chile-allende', titel: 'Chile: Lasst die Wirtschaft schreien', zeit: '1964 – 1990', text: 'Geld, Sabotage und ein Putsch, den Chilenen ausführten.' },
      ] },
      { titel: 'Ans Licht und zurück', teile: [
        { topic: 'church-committee', titel: 'Das Jahr der Enthüllungen', zeit: '1971 – 1978', text: 'Wie Reporter und Senatoren die Geheimdienste vor die Öffentlichkeit brachten.' },
        { topic: 'cia-in-afghanistan', titel: 'Raketen für die Mudschahedin', zeit: '1978 – 1992', text: 'Der größte verdeckte Krieg der CIA und das Land, das ihn austrug.' },
        { topic: 'iran-contra', titel: 'Iran-Contra', zeit: '1979 – 1992', text: 'Waffen für Teheran, Geld für die Contras und ein umgangener Kongress.' },
      ] },
      { titel: 'Seit dem Kalten Krieg', teile: [
        { topic: 'geheimer-krieg-gegen-den-terror', titel: 'Die dunkle Seite', zeit: '1991 – 2014', text: 'Geheime Gefängnisse, Folter, Drohnen und die Überwachung der Welt.' },
        { topic: 'bilanz-geheime-aussenpolitik', titel: 'Hat es genützt?', zeit: 'Bilanz', text: 'Was die verdeckten Eingriffe erreichten, kosteten und hinterließen.' },
      ] },
    ],
    wirkung: ['usa', 'iran-moderne', 'kuba-und-lateinamerika', 'afrika-befreiung', 'nahost-kriege-aufstaende', 'russland-und-der-westen'],
  },
  {
    slug: 'menschwerden', titel: 'Wie wir Menschen wurden', leittitel: 'Bevor es Geschichte gab',
    wirkungTitel: 'Davor und danach',
    text: 'Was konnten unsere Vorfahren gemeinsam, was keiner allein konnte?',
    bild: '/bilder/zeichen-loewenmensch.jpg', ausschnitt: '50% 6%',
    zeit: '3,3 Millionen Jahre bis zur Schrift', von: -3300000,
    gruppen: [
      { titel: 'Hand und Gruppe', teile: [
        { topic: 'feuer-und-stein', titel: 'Feuer und Stein', zeit: '3,3 Mio. – 40.000 Jahre', text: 'Steingeräte, Feuer, Kochen, Speere und Kleidung.' },
        { topic: 'es-braucht-eine-gruppe', titel: 'Es braucht eine Gruppe', zeit: '2 Mio. – 10.000 Jahre', text: 'Lange Kindheit, viele Helfer, Teilen, Pflege und Gewalt.' },
      ] },
      { titel: 'Verständigung und Sprache', teile: [
        { topic: 'vor-dem-ersten-wort', titel: 'Vor dem ersten Wort', zeit: 'vor der Sprache', text: 'Warnrufe, Gesten, Kehlkopf, Gehirn und Gene.' },
        { topic: 'ursprung-der-sprache', titel: 'Wie die Sprache in die Welt kam', zeit: 'offen', text: 'Erfunden oder gewachsen? Theorien, Streit und das Beispiel Nicaragua.' },
      ] },
      { titel: 'Erzählen, Zeichen, Gedächtnis', teile: [
        { topic: 'geschichten-am-feuer', titel: 'Geschichten am Feuer', zeit: 'Altsteinzeit', text: 'Klatsch, Regeln, Vertrauen und Netze über weite Wege.' },
        { topic: 'zeichen-bilder-geister', titel: 'Zeichen, Bilder, Geister', zeit: '300.000 – 10.000 Jahre', text: 'Ocker, Perlen, Höhlenbilder, Flöten und Gräber.' },
        { topic: 'wissen-das-bleibt', titel: 'Das Wissen, das nicht stirbt', zeit: 'bis zur Schrift', text: 'Nachahmen, Lehren, Kultur, die sich aufschichtet.' },
      ] },
    ],
    wirkung: ['menschwerdung-drei-millionen-jahre', 'ausbreitung-des-menschen', 'ende-der-eiszeit', 'vom-fruehen-menschen-zu-zivilisationen'],
  },
  {
    slug: 'wer-zaehmte-wen', titel: 'Wer zähmte wen?', leittitel: 'Vom Wolf am Feuer bis zum Huhn im Maststall',
    wirkungTitel: 'Davor und daneben',
    text: 'Was haben Menschen aus Tieren und Pflanzen gemacht, und was haben diese aus den Menschen gemacht?',
    bild: '/bilder/dom-katze-stuhl.jpg',
    zeit: 'Eiszeit bis heute', von: -13800,
    gruppen: [
      { titel: 'Die ersten Bindungen', teile: [
        { topic: 'domestizierung-hund', titel: 'Der Wolf, der blieb', zeit: 'seit der Eiszeit', text: 'Wie aus einem Raubtier der erste Gefährte wurde.' },
        { topic: 'domestizierung-pflanzen', titel: 'Das Korn, das nicht mehr fiel', zeit: 'seit gut 11.000 Jahren', text: 'Wie Ernten aus Wildpflanzen Feldfrüchte machte.' },
        { topic: 'domestizierung-herdentiere', titel: 'Die Herde', zeit: 'seit gut 10.000 Jahren', text: 'Schaf, Ziege, Rind und Schwein: von der Jagdbeute zum Haustier.' },
      ] },
      { titel: 'Träger und Sonderfälle', teile: [
        { topic: 'domestizierung-pferd-esel-kamel', titel: 'Die Träger', zeit: 'seit rund 7.000 Jahren', text: 'Esel, Pferd, Kamel und Lama verschieben Entfernungen und Macht.' },
        { topic: 'domestizierung-katze-huhn-seide', titel: 'Die Katze, das Huhn und der Seidenfaden', zeit: 'seit der Jungsteinzeit', text: 'Muss man ein Tier wollen, damit es ein Haustier wird?' },
      ] },
      { titel: 'Zucht nach Plan', teile: [
        { topic: 'domestizierung-zucht', titel: 'Nach Maß', zeit: '18. Jahrhundert – heute', text: 'Vom Zuchtschaf zum Masthuhn: was der Umbau brachte und wer dafür bezahlt.' },
      ] },
    ],
    wirkung: ['vom-fruehen-menschen-zu-zivilisationen', 'ende-der-eiszeit', 'es-braucht-eine-gruppe', 'geschichte-der-lebensmittelversorgung'],
  },
  {
    slug: 'klimapolitik', titel: 'Wer treibt die Klimapolitik?', leittitel: 'Ideen, Geld, Einfluss und die Rechnung',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie wurde aus einer Idee und einem Forschungsbefund ein Umbau, der Billionen bewegt, und wer hat ihn durchgesetzt?',
    zeit: '1798 bis heute', von: 1798,
    bild: '/bilder/klima-lobby-kapitol.jpg',
    gruppen: [
      { titel: 'Womit alles beginnt', teile: [
        { topic: 'klima-97-prozent', titel: 'Die 97 Prozent', zeit: '1896 – heute', text: 'Wie sicher ist, worauf sich alle berufen, und was ist offen?' },
      ] },
      { titel: 'Woher es kommt', teile: [
        { topic: 'grenzen-des-wachstums', titel: 'Die Grenzen des Wachstums', zeit: '1798 – 1992', text: 'Von Malthus zum Club of Rome: die Idee, dass der Mensch sich begrenzen muss.' },
        { topic: 'co2-weltpolitik', titel: 'Wie CO₂ zur Weltpolitik wurde', zeit: '1958 – heute', text: 'Hansen, Weltklimarat, Kyoto und Paris.' },
      ] },
      { titel: 'Wer treibt und wer verdient', teile: [
        { topic: 'klimaforschung-und-politik', titel: 'Wer lenkt die Wissenschaft?', zeit: '1988 – heute', text: 'Fördergeld, Gutachter und die Sätze für die Politik.' },
        { topic: 'klima-geldgeber', titel: 'Wer bezahlt die Bewegung?', zeit: '1980er – heute', text: 'Stiftungen, Milliardäre und Verbände, mit Beträgen.' },
        { topic: 'klima-lobby', titel: 'Wer drängt die Politik?', zeit: '1989 – heute', text: 'Verbände, Berater, Klagen und Drehtüren.' },
        { topic: 'klima-profiteure', titel: 'Wer verdient an der Wende?', zeit: '1997 – heute', text: 'Subventionen, Zertifikate, Märkte, und wer am Gegenteil verdient.' },
      ] },
      { titel: 'Die Öffentlichkeit', teile: [
        { topic: 'klima-medien', titel: 'Die Sprache der Krise', zeit: '1986 – heute', text: 'Wie Medien eine Deutung vorherrschend machen.' },
        { topic: 'greta-und-fridays', titel: 'Ein Gesicht, eine Bewegung', zeit: '2018 – heute', text: 'Greta Thunberg und Fridays for Future.' },
      ] },
      { titel: 'Die Folgen', teile: [
        { topic: 'energiewende-gesetz', titel: 'Vom Weltklimarat zum Heizungskeller', zeit: '1980 – heute', text: 'Wie Deutschland die Energiewende zum Gesetz machte.' },
        { topic: 'klima-rechnung', titel: 'Die Rechnung', zeit: '2000 – 2045', text: 'Was die Wende kostet und warum die Politik Kurs hält.' },
      ] },
    ],
    wirkung: [],
  },
  {
    slug: 'geld-und-macht', titel: 'Das Geld hinter der Macht', leittitel: 'Wer lieh, wer zahlte, wer bestimmte',
    wirkungTitel: 'Zum Weiterlesen',
    text: 'Herrscher brauchen Geld, und manche brauchen Gläubiger. Wann bestimmt mit, wer zahlt, und wer begleicht am Ende die Rechnung?',
    zeit: 'Antike bis heute', von: -431,
    bild: '/bilder/geld-fugger-kontor.jpg', ausschnitt: '50% 18%',
    gruppen: [
      { titel: 'Die Frage', teile: [
        { topic: 'geld-wer-bezahlt', titel: 'Wer bezahlt die Macht?', zeit: 'Antike – 1923', text: 'Steuern, Beute, Ämter, schlechtes Geld und Schulden.' },
      ] },
      { titel: 'Fürsten und ihre Bankiers', teile: [
        { topic: 'geld-florenz', titel: 'Wenn der König nicht zahlt', zeit: '1300 – 1494', text: 'Bardi, Peruzzi, Medici: leihen, wo niemand klagen kann.' },
        { topic: 'geld-fugger', titel: 'Die gekaufte Krone', zeit: '1485 – 1650', text: 'Was Jakob Fugger für sein Geld bekam.' },
      ] },
      { titel: 'Staaten lernen borgen', teile: [
        { topic: 'geld-amsterdam', titel: 'Die Stadt, die billig borgen konnte', zeit: '17. Jahrhundert', text: 'Warum Holland seine Kriege auf Kredit führen konnte.' },
        { topic: 'geld-frankreich-england', titel: 'Zwei Schuldner', zeit: '1715 – 1815', text: 'Warum kippte das reiche Frankreich und nicht England?' },
      ] },
      { titel: 'Bankiers, Gläubiger, Fremdherrschaft', teile: [
        { topic: 'geld-anleihebankiers', titel: 'Konnte Rothschild einen Krieg verbieten?', zeit: '1760 – 1890', text: 'Macht und Mythos der Anleihebankiers.' },
        { topic: 'geld-pfand', titel: 'Der Staat als Pfand', zeit: '1825 – 1914', text: 'Haiti, Konstantinopel, Kairo, Peking: wann aus Schulden Herrschaft wird.' },
        { topic: 'geld-morgan', titel: 'Hinter verschlossener Tür', zeit: '1830 – 1913', text: 'Wurde J. P. Morgan stärker als der Staat?' },
      ] },
      { titel: 'Zwei Weltkriege', teile: [
        { topic: 'geld-weltkrieg', titel: 'Wer bezahlte den Ersten Weltkrieg?', zeit: '1904 – 1918', text: 'Anleihen, Morgan und deutsches Geld für Russland.' },
        { topic: 'geld-reparationen', titel: 'Schulden im Kreis', zeit: '1919 – 1933', text: 'Reparationen, Kriegskredite und das Geld der Wall Street.' },
        { topic: 'geld-ruestung', titel: 'Kanonen auf Wechsel', zeit: '1932 – 1948', text: 'Wer Hitlers Krieg bezahlte und wie seine Gegner zahlten.' },
      ] },
      { titel: 'Die neuen Gläubiger', teile: [
        { topic: 'geld-dollar', titel: 'Der Dollar regiert mit', zeit: '1944 – 2000', text: 'Wer bestimmt, wenn der Gläubiger ein Amt ist?' },
        { topic: 'geld-heute', titel: 'Wer bestimmt heute?', zeit: '2000 – heute', text: 'Von Lehman Brothers bis zu Russlands eingefrorenem Geld.' },
      ] },
    ],
    wirkung: ['geschichte-des-geldes', 'england-geld-krieg', 'handel-und-macht'],
  },
  {
    slug: 'woraus-macht-gemacht-ist', titel: 'Woraus Macht gemacht ist', leittitel: 'Wirtschaft, Technik und Weltmacht seit 1700',
    zeit: '1700 – 2000', von: 1700, bild: '/bilder/macht-kontinent-fliessband-1913.jpg',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wann macht Wirtschaftskraft ein Land mächtig, und wann nicht? Zwölf Teile über Britannien, Deutschland und die USA, mit Seitenblicken nach Asien und Russland.',
    gruppen: [
      { titel: 'Der Vorsprung', teile: [
        { topic: 'macht-welt-um-1700', titel: 'Reich, aber nicht mächtig?', zeit: 'um 1700', text: 'China, Indien, die Niederlande und England im Vergleich.' },
        { topic: 'macht-kohle-und-kredit', titel: 'Kohle, Kredit, Kanonenboote', zeit: '1763 – 1870', text: 'Was Britannien mit seinem Vorsprung konnte, und was nicht.' },
        { topic: 'macht-aufholen', titel: 'Wie man aufholt', zeit: '1789 – 1870', text: 'Abschauen, abwerben, abschotten: wem das Nachbauen gelang.' },
      ] },
      { titel: 'Die Herausforderer', teile: [
        { topic: 'macht-deutschlands-labor', titel: 'Farbe aus Teer', zeit: '1865 – 1914', text: 'Wie Deutschland eine Industrie aus dem Labor baute.' },
        { topic: 'macht-kontinent-als-fabrik', titel: 'Ein Kontinent als Fabrik', zeit: '1865 – 1917', text: 'Warum die größte Industrie so spät Weltpolitik machte.' },
        { topic: 'macht-britanniens-abstieg', titel: 'Überholt, und trotzdem vorn?', zeit: '1870 – 1914', text: 'Britanniens Abstieg und die Frage, ob es an den Fabriken lag.' },
      ] },
      { titel: 'Die Probe', teile: [
        { topic: 'macht-erster-weltkrieg', titel: 'Brot aus der Luft, Geld aus New York', zeit: '1914 – 1919', text: 'Was den Ersten Weltkrieg entschied.' },
        { topic: 'macht-vier-auswege', titel: 'Vier Auswege aus der Krise', zeit: '1929 – 1939', text: 'New Deal, Gold, Aufrüstung und Fünfjahresplan.' },
        { topic: 'macht-rechnung-des-krieges', titel: 'Die Rechnung des Krieges', zeit: '1939 – 1945', text: 'Warum die ärmere Sowjetunion mehr Waffen baute als Deutschland.' },
      ] },
      { titel: 'Die neue Ordnung', teile: [
        { topic: 'macht-regeln-schreiben', titel: 'Wer die Regeln schreibt', zeit: '1944 – 1975', text: 'Dollar, Öl und Marshallplan.' },
        { topic: 'macht-wunder-und-plan', titel: 'Wunder und Plan', zeit: '1948 – 1991', text: 'Reich ohne Armee, gerüstet ohne Wohlstand.' },
        { topic: 'macht-chip-und-werkbank', titel: 'Der Chip und die Werkbank', zeit: '1956 – 2000', text: 'Zieht die Macht den Fabriken nach? Mit Bilanz der Reihe.' },
      ] },
    ],
    wirkung: ['industrielle-revolution', 'transistor-und-chip', 'china-wirtschaft'],
  },
  {
    slug: 'die-neuen-industriegiganten', titel: 'Die neuen Industriegiganten', leittitel: 'Wirtschaftliche Macht seit 2000',
    zeit: '2000 – heute', von: 2000, bild: '/bilder/macht-chip-und-werkbank-fabrik-shenzhen.jpg',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wo sind seit 2000 neue Riesen entstanden, wer hat sie finanziert, was tat der Staat, und wird daraus politische Macht? Sieben Teile über die USA, China, Europa, Indien und die Engpässe dazwischen.',
    gruppen: [
      { titel: 'Die Karte', teile: [
        { topic: 'giganten-landkarte', titel: 'Die neue Landkarte', zeit: '2000 – heute', text: 'Wo die Riesen sitzen, und womit man misst.' },
      ] },
      { titel: 'Die Machtzentren', teile: [
        { topic: 'giganten-silicon-valley', titel: 'Silicon Valley', zeit: '1950 – heute', text: 'Wie aus Firmen eine Infrastruktur wurde.' },
        { topic: 'giganten-china', titel: 'Die Werkbank wird Weltmacht', zeit: '2001 – heute', text: 'Lieferketten, Batterien, Plattformen und ihre Grenze.' },
        { topic: 'giganten-schluesselstellen', titel: 'Die unsichtbaren Herrscher', zeit: '1980 – heute', text: 'Wer kann wem etwas verweigern?' },
        { topic: 'giganten-europa', titel: 'Europas verpasste Revolution?', zeit: '2000 – heute', text: 'Fehlen die Firmen, oder nur die neuen Riesen?' },
        { topic: 'giganten-indien', titel: 'Wandert die Werkbank?', zeit: '1991 – heute', text: 'Indien und die nächste Verschiebung.' },
      ] },
      { titel: 'Der Ausblick', teile: [
        { topic: 'giganten-zukunft', titel: 'Wer beherrscht die Zukunft?', zeit: 'heute', text: 'Vier Antworten, keine Vorhersage.' },
      ] },
    ],
    wirkung: ['macht-chip-und-werkbank', 'transistor-und-chip', 'china-wirtschaft'],
  },
];

/** Denken & Deuten: Fragen an die Geschichte und an das, was wir aus ihr schließen. */
export const DENKEN: Reihe[] = [
  {
    slug: 'was-wirklich-geschah', titel: 'Was wirklich geschah?', leittitel: 'Wie wir die Vergangenheit kennen und erzählen',
    wirkungTitel: 'Die Ereignisse zum Nachlesen',
    text: 'Jede Erzählung wählt aus und deutet. Was können wir dann über die Vergangenheit wissen, und wann ist eine Darstellung einfach falsch?',
    bild: '/bilder/papst-schenkung.jpg',
    zeit: 'Antike bis heute', von: -440,
    gruppen: [
      { titel: 'Stimmen und Spuren', teile: [
        { topic: 'eine-nacht-viele-geschichten', titel: 'Die Nacht, die jeder anders erzählt', zeit: '1989', text: 'Der 9. November in Berlin, Moskau, Washington und Warschau.' },
        { topic: 'woher-wir-das-wissen', titel: 'Woher wir das wissen', zeit: 'Antike bis heute', text: 'Eine gefälschte Schenkung und das Handwerk, Quellen zu prüfen.' },
        { topic: '1492-wessen-stimme', titel: '1492, wenn eine Seite schweigt', zeit: '1492 – heute', text: 'Was lässt sich sagen, wenn fast nur eine Seite geschrieben hat?' },
      ] },
      { titel: 'Macht, Grenze und Antwort', teile: [
        { topic: 'wer-schreibt-geschichte', titel: 'Wer schreibt die Geschichte?', zeit: '1861 – heute', text: 'Der amerikanische Bürgerkrieg und die Erinnerung der Verlierer.' },
        { topic: 'deutung-und-faelschung', titel: 'Wo die Deutung endet', zeit: '1983 – 2000', text: 'Ein Prozess in London und der Unterschied zwischen Sicht und Fälschung.' },
        { topic: 'objektive-geschichte', titel: 'Gibt es eine objektive Geschichte?', zeit: '1824 – heute', text: 'Historikerstreit, Nietzsche, Carr und das Veto der Quellen.' },
      ] },
    ],
    wirkung: ['demokratie-1989', 'amerikanischer-buergerkrieg', 'westfahrt', 'die-idee-vom-untergang'],
  },
  {
    slug: 'verschwoerungen', titel: 'Wer steckt dahinter?', leittitel: 'Echte und erfundene Verschwörungen',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Es gab wirkliche Verschwörungen, und es gibt erfundene. Wie prüft man den Verdacht, dass einige heimlich lenken, was alle betrifft?',
    bild: '/bilder/vs-freimaurer-plakat.jpg', zeit: '1348 bis heute', von: 1348,
    gruppen: [
      { titel: 'Womit man prüft', teile: [
        { topic: 'was-ist-eine-verschwoerung', titel: 'Watergate und die Prüffragen', zeit: '1972 – 2005', text: 'Ein Einbruch, eine Vertuschung und fünf Fragen an jeden Verdacht.' },
      ] },
      { titel: 'Der Verdacht stimmte, ganz oder teilweise', teile: [
        { topic: 'belegte-taeuschungen', titel: 'Wenn wirklich getäuscht wird', zeit: '1932 – 2006', text: 'Tuskegee, Tonkin und die Tabakindustrie.' },
        { topic: 'gladio', titel: 'Die geheimen Armeen der NATO', zeit: '1947 – heute', text: 'Was an Gladio belegt ist und was nicht.' },
      ] },
      { titel: 'Erfundene Verschwörungen, die töteten', teile: [
        { topic: 'brunnenvergifter-und-hexen', titel: 'Brunnenvergifter und Hexen', zeit: '1348 – 1782', text: 'Wie Folter die Beweise erzeugte.' },
        { topic: 'juedische-weltverschwoerung', titel: 'Die jüdische Weltverschwörung', zeit: 'um 1800 – heute', text: 'Eine Fälschung und ihre Folgen.' },
        { topic: 'verschwoerung-von-oben', titel: 'Wenn der Staat sie erfindet', zeit: '1933 – 1956', text: 'Reichstagsbrand, Moskauer Prozesse, McCarthy.' },
      ] },
      { titel: 'Die großen modernen Fälle', teile: [
        { topic: 'pearl-harbor-verdacht', titel: 'Wusste Roosevelt davon?', zeit: '1941', text: 'Pearl Harbor zwischen Versagen und Verdacht.' },
        { topic: 'kennedy-verdacht', titel: 'Kennedy in Dallas', zeit: '1963 – heute', text: 'Warum der Verdacht nicht zur Ruhe kommt.' },
        { topic: 'mondlandung-und-chemtrails', titel: 'Mond und Himmel', zeit: '1969 – heute', text: 'Mondlandung und Chemtrails auf dem Prüfstand.' },
        { topic: 'elfter-september', titel: 'Der 11. September', zeit: '2001 – heute', text: 'Versagen, Geheimhaltung und die These vom Inside Job.' },
        { topic: 'corona-vertrauenskrise', titel: 'Corona', zeit: '2019 – heute', text: 'Ursprung, Maßnahmen, Impfstoffe und Vertrauen.' },
        { topic: 'neue-weltordnung', titel: 'Bilderberg und Davos', zeit: '1954 – heute', text: 'Wirkliche Macht und der erfundene Weltplan.' },
        { topic: 'qanon-und-epstein', titel: 'QAnon und Epstein', zeit: '2016 – heute', text: 'Ein wahrer Skandal nährt einen falschen.' },
      ] },
      { titel: 'Die Antwort', teile: [
        { topic: 'warum-wir-daran-glauben', titel: 'Warum wir daran glauben', zeit: '1945 – heute', text: 'Psychologie, Gespräch und Vorbeugung.' },
      ] },
    ],
    wirkung: ['church-committee', 'geheimer-auftrag', 'deutung-und-faelschung', 'emanzipation-und-antisemitismus'],
  },
  {
    slug: 'zivilisationen', titel: 'Gehen Zivilisationen unter?', leittitel: 'Eine alte Idee auf dem Prüfstand',
    wirkungTitel: 'Die Fälle zum Nachlesen',
    text: 'Folgen Reiche und Kulturen wiederkehrenden Mustern, und was folgt daraus für unsere Gegenwart?',
    bild: '/bilder/enden-konstantinopel-1204.jpg', ausschnitt: '50% 45%',
    zeit: 'Antike bis heute', von: -146,
    gruppen: [
      { titel: 'Die Idee und die Fälle', teile: [
        { topic: 'die-idee-vom-untergang', titel: 'Die Idee vom Untergang', zeit: '150 v. Chr. – heute', text: 'Von Polybios über Ibn Chaldun zu Spengler und Toynbee.' },
        { topic: 'wie-reiche-enden', titel: 'Wie Reiche enden', zeit: '476 – 1922', text: 'Rom, Byzanz, Bagdad, die Maya, China und die Osmanen.' },
      ] },
      { titel: 'Die Probe und die Gegenwart', teile: [
        { topic: 'gesetze-des-zerfalls', titel: 'Gibt es Gesetze des Zerfalls?', zeit: 'Forschung', text: 'Tainter, Turchin, Institutionen, Datenreihen und Poppers Einwand.' },
        { topic: 'westen-im-niedergang', titel: 'Ist der Westen im Niedergang?', zeit: '1793 – heute', text: 'Eine Ausnahme, viele Abgesänge und die Verschiebung nach Asien.' },
        { topic: 'was-diesmal-anders-ist', titel: 'Was diesmal anders ist', zeit: '1800 – heute', text: 'Industrie, Atomwaffen, Klima und die Frage, ob man gegensteuern kann.' },
      ] },
    ],
    wirkung: ['rom-untergang-europa-lang', 'china', 'osmanen-safawiden-moguln', 'der-westen-erobert-die-welt-1750-1914', 'die-moderne-welt-seit-1945'],
  },
  {
    slug: 'staatsformen', titel: 'Wie regiert man gut?', leittitel: 'Staatsformen im Vergleich',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Könige, Parteien, Priester, Beamte oder ausgeloste Bürger: was leisten sie, und wer kann ihnen widersprechen?',
    bild: '/bilder/venedig-arsenal-canaletto.jpg', ausschnitt: '50% 40%',
    zeit: '1032 bis heute', von: 1032,
    gruppen: [
      { titel: 'Die Frage', teile: [
        { topic: 'was-ein-staat-koennen-muss', titel: 'Was ein Staat können muss', zeit: '1660 – heute', text: 'Dänemark, der Kongo und fünf Fragen an jede Herrschaft.' },
      ] },
      { titel: 'Herrschaft der wenigen', teile: [
        { topic: 'herrschaft-der-koenige', titel: 'Der Thron', zeit: '1776 – heute', text: 'Warum es noch Könige gibt, die herrschen.' },
        { topic: 'venedig-republik-der-wenigen', titel: 'Die Republik der wenigen', zeit: '1032 – 1797', text: 'Venedig und Florenz: kann eine Oberschicht sich bändigen?' },
        { topic: 'herrschaft-der-beamten', titel: 'Regieren nach Prüfung', zeit: '1064 – heute', text: 'China, Preußen und die Herrschaft der Fähigsten.' },
      ] },
      { titel: 'Moderne Herrschaft', teile: [
        { topic: 'einparteienstaaten', titel: 'Die Partei, die nicht abtritt', zeit: '1917 – heute', text: 'Mexiko, die Sowjetunion und China.' },
        { topic: 'entwicklungsdiktaturen', titel: 'Erst reich, dann frei?', zeit: '1959 – 1997', text: 'Singapur, Südkorea und Zaire.' },
        { topic: 'gottesstaaten', titel: 'Regieren im Namen Gottes', zeit: '756 – heute', text: 'Iran und der Kirchenstaat.' },
      ] },
      { titel: 'Ein anderer Weg', teile: [
        { topic: 'buergerraete-und-losverfahren', titel: 'Das Los und die Bürgerräte', zeit: 'Antike – heute', text: 'Irland, Frankreich und Ostbelgien.' },
      ] },
    ],
    wirkung: ['china-staat-heute', 'china-beamte', 'papsttum', 'iran-moderne', 'das-kurze-20-jahrhundert-1914-1991'],
  },
  {
    slug: 'habsburg', titel: 'Besser mit Krone?', leittitel: 'Habsburg und die Kunst, oben zu bleiben',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Mehr als 600 Jahre hielt sich ein Haus an der Spitze. Sind Monarchien also der stabilere Staat? Eine Probe an den Habsburgern, mit den Königen, ihren Helfern und dem Preis.',
    bild: '/bilder/habsburg-maria-theresia-meytens.jpg',
    ausschnitt: 'center 25%',
    zeit: '1273 bis 1918', von: 1273,
    gruppen: [
      { titel: 'Der unwahrscheinliche Aufstieg', teile: [
        { topic: 'habsburg-graf', titel: 'Der harmlose Graf', zeit: '1273 – 1358', text: 'Rudolf wird König, besiegt Ottokar und verschafft seinen Söhnen Österreich.' },
        { topic: 'habsburg-faelschung', titel: 'Fälschen und verlieren', zeit: '1291 – 1439', text: 'Eine erfundene Vergangenheit und Niederlagen gegen die Eidgenossen.' },
        { topic: 'habsburg-friedrich', titel: 'Der Kaiser, der wartete', zeit: '1440 – 1493', text: 'Friedrich III. verliert viel und überlebt alle.' },
        { topic: 'habsburg-heiraten', titel: 'Heiraten, erben, borgen', zeit: '1477 – 1526', text: 'Burgund, Spanien, Böhmen, Ungarn und das Geld der Fugger.' },
      ] },
      { titel: 'Weltmacht und Krisen', teile: [
        { topic: 'habsburg-karl-v', titel: 'Zu groß für einen Menschen', zeit: '1519 – 1558', text: 'Karl V. und ein Reich, das er am Ende aufteilt.' },
        { topic: 'habsburg-glaubenskrieg', titel: 'Ein Gott, ein Herrscher', zeit: '1576 – 1648', text: 'Gegenreformation, Fenstersturz und dreißig Jahre Krieg.' },
        { topic: 'habsburg-prinz-eugen', titel: 'Wien hält', zeit: '1683 – 1740', text: 'Belagerung, Prinz Eugen und das Geld, das die Großmacht trug.' },
      ] },
      { titel: 'Der Staat entsteht', teile: [
        { topic: 'habsburg-maria-theresia', titel: 'Die Frau, die den Staat baute', zeit: '1740 – 1780', text: 'Steuern, Ämter, Schulen und die Leute, die sie entwarfen.' },
        { topic: 'habsburg-joseph', titel: 'Alles sofort', zeit: '1780 – 1792', text: 'Josephs Reformen, der Widerstand und der Rückzug.' },
        { topic: 'habsburg-metternich', titel: 'Stillstand oder Frieden?', zeit: '1792 – 1848', text: 'Franz I., Metternich und die Revolution.' },
        { topic: 'habsburg-franz-joseph', titel: 'Viele Völker, ein Kaiser', zeit: '1848 – 1914', text: 'Völkerkerker oder früher Versuch eines gemeinsamen Europas?' },
        { topic: 'habsburg-1918', titel: '1918 und die Rechnung', zeit: '1914 – 1918', text: 'Das Ende und die Bilanz: War die Krone der bessere Staat?' },
      ] },
    ],
    wirkung: ['herrschaft-der-koenige', 'was-ein-staat-koennen-muss', 'wie-reiche-enden'],
  },
  {
    slug: 'herrschaft', titel: 'Wer soll herrschen?', leittitel: 'Auslese, Kontrolle und Ablösung',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie kommen Menschen an die Spitze, was lernen sie dabei, wer prüft sie und wie wird man sie wieder los?',
    bild: '/bilder/herrschaft-kleroterion.jpg', ausschnitt: '50% 40%',
    zeit: '406 v. Chr. bis heute', von: -406,
    gruppen: [
      { titel: 'Die Ausgangsfrage', teile: [
        { topic: 'wer-soll-herrschen', titel: 'Warum die Frage falsch gestellt sein könnte', zeit: '406 v. Chr. – heute', text: 'Athen, Platon, Mengzi und Popper.' },
      ] },
      { titel: 'Der Weg nach oben', teile: [
        { topic: 'wer-waehlt-den-chef', titel: 'Wer wählt den Chef?', zeit: 'um 540 – heute', text: 'Piraten, Mönche, Clanmütter und Aufsichtsräte.' },
        { topic: 'politik-als-beruf', titel: 'Was lernt man in der Politik?', zeit: '1919 – heute', text: 'Ochsentour, Listenplatz und Seiteneinsteiger.' },
        { topic: 'karriere-im-parteistaat', titel: 'Aufsteigen ohne Wahlkampf', zeit: '1959 – heute', text: 'Wie China und Singapur auswählen.' },
      ] },
      { titel: 'Oben angekommen', teile: [
        { topic: 'ehernes-gesetz', titel: 'Warum Führungen sich verfestigen', zeit: '1911 – heute', text: 'Michels und das eherne Gesetz der Oligarchie.' },
        { topic: 'aemter-als-beute', titel: 'Wem gehören die Stellen?', zeit: '1854 – heute', text: 'Ämterpatronage und die Prüfung als Gegenmittel.' },
        { topic: 'macht-der-apparate', titel: 'Regiert die Verwaltung mit?', zeit: '1920 – heute', text: 'Wenn Behörden bremsen, weitermachen oder wachsen.' },
      ] },
      { titel: 'Fehler bemerken, Führung ersetzen', teile: [
        { topic: 'wer-kontrolliert-die-kontrolleure', titel: 'Wer prüft die Prüfer?', zeit: '1962 – heute', text: 'Wirecard, Verfassungsgerichte und die Presse.' },
        { topic: 'wie-man-regierungen-loswird', titel: 'Eine schlechte Führung loswerden', zeit: '1949 – heute', text: 'Misstrauensvotum, Anklage, Abwahl und Straße.' },
        { topic: 'wie-klug-ist-die-mehrheit', titel: 'Wie klug ist die Mehrheit?', zeit: '1785 – heute', text: 'Condorcet, Haie und Minderheitenschutz.' },
      ] },
      { titel: 'Wie ein Staat lernfähig bleibt', teile: [
        { topic: 'sonderwirtschaftszonen', titel: 'Erst ausprobieren, dann einführen', zeit: '1980 – heute', text: 'Shenzhen, Polen und die Zonen, die scheitern.' },
        { topic: 'verwaltungen-die-lernen', titel: 'Bewegliche Verwaltung', zeit: '1960 – heute', text: 'Estland, Dänemark und Singapur.' },
        { topic: 'macht-nach-unten', titel: 'Näher an den Bürgern', zeit: '1789 – heute', text: 'Schweizer Kantone und französische Zentrale.' },
        { topic: 'regieren-mit-maschinen', titel: 'Wenn der Computer entscheidet', zeit: '2005 – heute', text: 'Die niederländische Kindergeldaffäre.' },
      ] },
      { titel: 'Schluss', teile: [
        { topic: 'wer-soll-herrschen-schluss', titel: 'Was eine gute Ordnung leisten muss', zeit: 'Gegenwart', text: 'Eine Einschätzung und offene Fragen.' },
      ] },
    ],
    wirkung: ['was-ein-staat-koennen-muss', 'demokratie-ist-kein-selbstzweck', 'zukunft-der-demokratie', 'herrschaft-der-beamten'],
  },
  {
    slug: 'demokratie', titel: 'Wer ist das Volk?', leittitel: 'Revolutionen, Demokratie und ihre Grenzen',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie aus dem Gedanken, das Volk solle mitregieren, eine Staatsform wurde, wer draußen blieb und ob sie Zukunft hat.',
    bild: '/bilder/sommer-1789-bastille-thevenin.jpg', ausschnitt: '50% 40%',
    zeit: '1900 v. Chr. bis heute', von: -1900,
    gruppen: [
      { titel: 'Vor der Demokratie', teile: [
        { topic: 'selbstregierung-vor-der-demokratie', titel: 'Regieren ohne König', zeit: '1900 v. Chr. – 1650', text: 'Athen, Assur, Städte und die Haudenosaunee: wer durfte mitmachen?' },
        { topic: 'vom-gedanken-zur-forderung', titel: 'Vom Gedanken zur Forderung', zeit: '1640 – 1789', text: 'Putney, Kaffeehäuser, Rousseau, Genf und die Flugschriften.' },
      ] },
      { titel: 'Die Revolutionen', teile: [
        { topic: 'amerika-1776', titel: 'Wessen Freiheit?', zeit: '1763 – 1783', text: 'Unabhängigkeit, Bürgerkrieg und wer ausgeschlossen blieb.' },
        { topic: 'verfassung-von-1787', titel: 'Die Angst vor dem Volk', zeit: '1783 – 1791', text: 'Philadelphia streitet, wie viel das Volk selbst entscheiden soll.' },
        { topic: 'sommer-1789', titel: 'Der Sommer 1789', zeit: '1789', text: 'Ballhaus, Bastille, Menschenrechte und der Marsch der Marktfrauen.' },
        { topic: 'haiti-revolution', titel: 'Die Freiheit der Versklavten', zeit: '1789 – 1838', text: 'Haiti nimmt die Gleichheit ernst und bekommt eine Rechnung.' },
        { topic: 'spanisch-amerika-revolutionen', titel: 'Bolívars Meer', zeit: '1808 – 1830', text: 'Aus dem Überseereich werden Republiken, oft mit Generälen.' },
      ] },
      { titel: 'Gegner und Kämpfe', teile: [
        { topic: 'gegner-der-revolution', titel: 'Die anderen hatten auch Gründe', zeit: '1790 – 1848', text: 'Burke, die Vendée, die Päpste, de Maistre und Metternich.' },
        { topic: 'revolution-1848', titel: 'Der Frühling der Völker', zeit: '1848 – 1851', text: 'Überall siegt die Revolution und verliert dann fast überall.' },
        { topic: 'frauenwahlrecht', titel: 'Die andere Hälfte', zeit: '1791 – 1971', text: 'Wie Frauen erkämpften, was allgemein hieß und nicht war.' },
      ] },
      { titel: 'Krise und Ausbreitung', teile: [
        { topic: 'demokratien-der-zwischenkriegszeit', titel: 'Als die Demokratien fielen', zeit: '1918 – 1939', text: 'Warum manche die Krise überlebten und andere nicht.' },
        { topic: 'demokratie-nach-den-kolonialreichen', titel: 'Wählen nach dem Empire', zeit: '1947 – 1977', text: 'Indien, Pakistan und Ghana.' },
        { topic: 'demokratie-1989', titel: 'Runde Tische und Panzer', zeit: '1974 – 2004', text: 'Von Lissabon bis Kiew, mit Peking als Gegenbild.' },
        { topic: 'zukunft-der-demokratie', titel: 'Hat die Demokratie Zukunft?', zeit: 'Gegenwart', text: 'Zweifel, Krisen, China und offene Fragen.' },
      ] },
    ],
    wirkung: ['franzoesische-revolution', 'amerika-unabhaengigkeit', 'england-revolution', 'britannien-wahlrecht', 'das-lange-19-jahrhundert-1815-1914', 'die-moderne-welt-seit-1945'],
  },
  {
    slug: 'wer-darf-was-sagen', titel: 'Wer darf was sagen?', leittitel: 'Der Staat, die Propaganda und der Kampf um die freie Meinung',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie haben Staaten bestimmt, was ihre Bürger wissen, sagen und glauben sollten, und was hat sie je daran gehindert?',
    bild: '/bilder/meinung-verboten-und-erlaubt-sokrates.jpg', zeit: 'Antike bis heute', von: -399,
    gruppen: [
      { titel: 'Die Erlaubnis zu reden', teile: [
        { topic: 'meinung-verboten-und-erlaubt', titel: 'Verboten und erlaubt', zeit: 'Antike – 1798', text: 'Index, Imprimatur und der Kampf um die Druckerlaubnis.' },
        { topic: 'meinung-schere-und-guillotine', titel: 'Guillotine und Schere', zeit: '1789 – 1890', text: 'Warum die verkündete Freiheit neue Verbote brachte.' },
      ] },
      { titel: 'Krieg und Diktatur', teile: [
        { topic: 'meinung-1914', titel: 'Plakate und Zensoren', zeit: '1914 – 1921', text: 'Meinung als Kriegswaffe.' },
        { topic: 'meinung-gleichschaltung', titel: 'Die gleichgeschaltete Stimme', zeit: '1919 – 1945', text: 'Was Propaganda vermochte und was der Terror erledigte.' },
        { topic: 'meinung-glavlit-und-ddr', titel: 'Glavlit und Schwarzer Kanal', zeit: '1917 – 1990', text: 'Das Monopol auf die Wahrheit.' },
      ] },
      { titel: 'Die Prüfung der Demokratien', teile: [
        { topic: 'meinung-demokratien-taeuschen', titel: 'Wenn Demokratien täuschen', zeit: '1939 – 1973', text: 'Von der BBC im Krieg bis zu den Pentagon-Papieren.' },
        { topic: 'meinung-spiegel-affaere', titel: 'Die Spiegel-Affäre', zeit: '1962 – 1966', text: 'Staatssicherheit gegen Pressefreiheit.' },
        { topic: 'meinung-kuwait-und-irak', titel: 'Kuwait und Irak', zeit: '1990 – 2016', text: 'Wie eine Regierung einen Krieg verkauft.' },
      ] },
      { titel: 'Heute', teile: [
        { topic: 'meinung-assange-und-snowden', titel: 'Assange und Snowden', zeit: '2007 – heute', text: 'Strafe für veröffentlichte Geheimnisse.' },
        { topic: 'meinung-china-und-russland', titel: 'China und Russland', zeit: '1987 – heute', text: 'Die Herrschaft über das Netz.' },
        { topic: 'meinung-melden-loeschen-sperren', titel: 'Melden, löschen, sperren', zeit: '2017 – heute', text: 'Wo im Westen der Schutz endet und die Zensur beginnt.' },
      ] },
      { titel: 'Der Werkzeugkasten', teile: [
        { topic: 'meinung-ingenieure-der-masse', titel: 'Die Ingenieure der Masse', zeit: '1835 – 2020', text: 'Von Barnum bis Bernays, und der Kopf, der mitspielt.' },
        { topic: 'meinung-rhetorik', titel: 'Weiße und schwarze Rhetorik', zeit: 'Antike bis heute', text: 'Überzeugen und Überrumpeln.' },
        { topic: 'meinung-mittel-und-abwehr', titel: 'Die Mittel und die Abwehr', zeit: '1840 – heute', text: 'Wie man Propaganda erkennt und sich wehrt.' },
      ] },
    ],
    wirkung: ['wer-kontrolliert-die-kontrolleure'],
  },
  {
    slug: 'der-durchsichtige-buerger', titel: 'Der durchsichtige Bürger', leittitel: 'Wer uns im Netz sieht, sortiert und lenkt',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wer sammelt unsere Spuren, wer verbindet sie, wer entscheidet, was wir sehen, und was davon ist belegt?',
    bild: '/bilder/netz-spion-telefon.jpg', zeit: '1964 bis heute', von: 1964,
    gruppen: [
      { titel: 'Wie es dazu kam', teile: [
        { topic: 'netz-freiheit', titel: 'Das Netz ohne Mitte', zeit: '1964 – heute', text: 'Vom freien Netz zu neuen Engstellen.' },
        { topic: 'netz-ware', titel: 'Du bist die Ware', zeit: '2000 – heute', text: 'Wie Werbung das Netz bezahlt.' },
        { topic: 'netz-datenhandel', titel: 'Standort zu verkaufen', zeit: '2016 – heute', text: 'Was Datenhändler über Wege wissen.' },
      ] },
      { titel: 'Der sehende Staat', teile: [
        { topic: 'netz-palantir', titel: 'Palantir', zeit: '1979 – heute', text: 'Wenn aus verstreuten Akten ein Bild wird.' },
        { topic: 'netz-gesicht', titel: 'Das Gesicht als Ausweis', zeit: '2017 – heute', text: 'Gesichtserkennung und das Ende der Anonymität.' },
        { topic: 'netz-spion', titel: 'Der Spion in der Tasche', zeit: '2007 – heute', text: 'Trojaner und Chatkontrolle.' },
        { topic: 'netz-aussortiert', titel: 'Vom Programm aussortiert', zeit: '2005 – heute', text: 'Wenn Software über Menschen urteilt.' },
      ] },
      { titel: 'Wer lenkt die Rede?', teile: [
        { topic: 'netz-pandemie', titel: 'Die Pandemie als Probefall', zeit: '2020 – heute', text: 'Wer befahl, löschte, meldete und verdiente.' },
        { topic: 'netz-geflecht', titel: 'Das Geflecht', zeit: '2017 – heute', text: 'Wer im Netz Rede sortiert.' },
        { topic: 'netz-strom', titel: 'Der endlose Strom', zeit: '2020 – heute', text: 'Was Empfehlungen mit uns tun.' },
        { topic: 'netz-stimmen', titel: 'Erfundene Stimmen', zeit: '2013 – heute', text: 'Trolle, Fälschungen und eine aufgehobene Wahl.' },
      ] },
      { titel: 'Was bleibt', teile: [
        { topic: 'netz-privat', titel: 'Wie viel bleibt privat?', zeit: '1983 – heute', text: 'Rechte, Gegenrede und eigene Schritte.' },
      ] },
    ],
    wirkung: ['wer-kontrolliert-die-kontrolleure', 'regieren-mit-maschinen', 'pc-netz-telefon', 'corona-vertrauenskrise'],
  },
];

/** Mensch & Welt: wie Menschen lebten, was sie erfanden und wie sie die Welt kennenlernten. */
export const MENSCH_WELT: Reihe[] = [
  {
    slug: 'ein-tag-im-leben', titel: 'Ein Tag im Leben', leittitel: 'Neun Fenster in vergangene Welten',
    bild: '/bilder/alltag-pompeji-paar.jpg', ausschnitt: '50% 25%',
    zeit: '1200 v. Chr. – 1960', von: -1200,
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wie fühlte sich ein gewöhnlicher Tag an? Neun Orte, neun Zeiten, so nah an den Quellen wie möglich.',
    gruppen: [
      { titel: 'Frühe Städte', teile: [
        { topic: 'alltag-deir-el-medina', titel: 'Die Leute vom Tal der Könige', zeit: 'um 1200 v. Chr.', text: 'Handwerker und ihre Familien in einem Dorf am Rand der Wüste.' },
        { topic: 'alltag-pompeji', titel: 'Laden, Wohnung, Straße', zeit: '79', text: 'Ein Tag in Pompeji zwischen Theke, Therme und Mietanzeige.' },
        { topic: 'alltag-fustat', titel: 'Briefe aus der alten Stadt', zeit: 'um 1050', text: 'Alt-Kairo, gelesen in Briefen und Verträgen aus einer Synagoge.' },
      ] },
      { titel: 'Dorf, Stadt und Weberstube', teile: [
        { topic: 'alltag-montaillou', titel: 'Ein Dorf wird verhört', zeit: 'um 1300 – 1320', text: 'Bauern und Hirten in den Pyrenäen, wie die Inquisition sie aufschrieb.' },
        { topic: 'alltag-nuernberg', titel: 'Handwerk in der Reichsstadt', zeit: 'um 1500', text: 'Werkstatt, Küche und Glocke in Nürnberg.' },
        { topic: 'alltag-laichingen', titel: 'Die Weber auf der Alb', zeit: 'um 1750', text: 'Ein Dorf, das vom Leinen lebt, mit Inventaren und Gerichtsakten.' },
      ] },
      { titel: 'Große Städte, neue Zeiten', teile: [
        { topic: 'alltag-edo', titel: 'Eine Million Nachbarn', zeit: 'um 1800', text: 'Mietgassen, Garküchen und Badehäuser in Edo.' },
        { topic: 'alltag-chemnitz', titel: 'Sechs Tage Fabrik, ein Sonntag', zeit: '1890', text: 'Arbeiterleben in Sachsen.' },
        { topic: 'alltag-zwei-kuechen', titel: 'Zwei Küchen', zeit: 'um 1960', text: 'Ein Abend im Westen und einer im Osten.' },
      ] },
    ],
    wirkung: ['geschichte-der-arbeit', 'geschichte-der-kindheit', 'china-alltag', 'napoleon-alltag', 'leben-im-plan'],
  },
  {
    slug: 'was-sich-aenderte', titel: 'Was sich änderte', leittitel: 'Der Alltag durch die Jahrhunderte',
    bild: '/bilder/alltag-wohnen-stube.jpg', ausschnitt: '50% 60%',
    zeit: 'Antike bis heute', von: -1200,
    wirkungTitel: 'Schon erzählt',
    text: 'Wohnen, Essen, Schlafen, Arbeiten: was sich änderte, bei wem es ankam und was dabei verloren ging.',
    gruppen: [
      { titel: 'Haus', teile: [
        { topic: 'alltag-wohnen', titel: 'Ein Dach über dem Kopf', zeit: 'Antike bis heute', text: 'Wann bekam man ein eigenes Zimmer?' },
        { topic: 'alltag-feuer-wasser-licht', titel: 'Feuer, Wasser, Licht', zeit: 'Antike bis heute', text: 'Was ein warmer, heller Abend kostete.' },
        { topic: 'alltag-nacht', titel: 'Die Nacht', zeit: 'Antike bis heute', text: 'Wie Menschen schliefen, und mit wem.' },
        { topic: 'alltag-sauberkeit', titel: 'Sauber werden', zeit: 'Antike bis heute', text: 'Bad, Seife, Abort und die Frage, wer als schmutzig galt.' },
      ] },
      { titel: 'Essen und Trinken', teile: [
        { topic: 'alltag-mahlzeiten', titel: 'Zu Tisch', zeit: 'Antike bis heute', text: 'Warum wir dreimal essen, und wann.' },
        { topic: 'alltag-vorrat', titel: 'Herd, Vorrat, Hunger', zeit: 'Antike bis heute', text: 'Wie man durch den Winter kam.' },
        { topic: 'alltag-wirtshaus', titel: 'Im Wirtshaus', zeit: 'Antike bis heute', text: 'Was man trank, wo und mit wem.' },
      ] },
      { titel: 'Körper und Lebensalter', teile: [
        { topic: 'alltag-kleidung', titel: 'Was man anzieht', zeit: 'Antike bis heute', text: 'Was ein Rock über den Menschen verriet.' },
        { topic: 'alltag-geburt', titel: 'Auf die Welt kommen', zeit: 'Antike bis heute', text: 'Wer half, wenn ein Kind kam.' },
        { topic: 'alltag-krankheit', titel: 'Krank sein', zeit: 'Antike bis heute', text: 'Wen man rief, und wer es bezahlen konnte.' },
        { topic: 'alltag-alter-und-tod', titel: 'Alt werden, sterben', zeit: 'Antike bis heute', text: 'Wer für die Alten und die Toten sorgte.' },
      ] },
      { titel: 'Zusammenleben', teile: [
        { topic: 'alltag-haus-und-familie', titel: 'Wer gehört zum Haus?', zeit: 'Antike bis heute', text: 'Ehe, Gesinde, Verwandte, Nachbarn.' },
        { topic: 'alltag-armut', titel: 'Arm sein', zeit: 'Antike bis heute', text: 'Was geschah, wenn es nicht reichte.' },
        { topic: 'alltag-lesen', titel: 'Lesen lernen', zeit: 'Antike bis heute', text: 'Wer durfte, wer musste, und wozu.' },
      ] },
      { titel: 'Arbeit und freie Zeit', teile: [
        { topic: 'alltag-hausarbeit', titel: 'Die Arbeit, die keiner zählte', zeit: 'Antike bis heute', text: 'Wer wusch, flickte und schleppte, und wie lange.' },
        { topic: 'alltag-spiele', titel: 'Würfel, Ball und Puppe', zeit: 'Antike bis heute', text: 'Was Kinder und Erwachsene spielten.' },
        { topic: 'alltag-musik', titel: 'Musik, Tanz, Bühne', zeit: 'Antike bis heute', text: 'Wie ein Leben ohne Aufnahme klang.' },
        { topic: 'alltag-freie-zeit', titel: 'Nach der Glocke', zeit: 'Antike bis heute', text: 'Feierabend, Sonntag, Fest und Urlaub.' },
      ] },
      { titel: 'Verbindung', teile: [
        { topic: 'alltag-unterwegs', titel: 'Unterwegs', zeit: 'Antike bis heute', text: 'Wie weit ein Mensch im Leben kam.' },
        { topic: 'alltag-nachrichten', titel: 'Was man sich erzählte', zeit: 'Antike bis heute', text: 'Wie Nachrichten ins Haus kamen.' },
      ] },
    ],
    wirkung: ['geschichte-der-arbeit', 'geschichte-der-kindheit', 'geschichte-der-lebensmittelversorgung', 'geschichte-des-geldes', 'kalender-und-zeitmessung-lang', 'pc-netz-telefon'],
  },
  {
    slug: 'erforschung-der-welt', titel: 'Die Erforschung der Welt', leittitel: 'Wie die Welt sich kennenlernte',
    zeit: '1000 v. Chr. – 1935', von: -1000,
    bild: '/bilder/weltumsegelung-agnese-weltkarte.jpg',
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wer wusste was von der Welt, wie kam das Wissen zusammen, und wer bezahlte dafür?',
    gruppen: [
      { titel: 'Viele Welten', teile: [
        { topic: 'polynesien-seefahrt', titel: 'Die Meere der Ozeanier', zeit: '1000 v. Chr. – 1300', text: 'Lapita-Leute und Polynesier: Seefahrt ohne Instrumente und Schrift.' },
        { topic: 'antike-entdecker', titel: 'Am Rand der Karte', zeit: '500 v. Chr. – 150', text: 'Hanno, Pytheas, Zhang Qian und Ptolemäus: was die Antike von der Welt wusste.' },
        { topic: 'wikinger-atlantik', titel: 'Nordwärts und westwärts', zeit: '800–1450', text: 'Island, Grönland, Vinland und das Ende der Grönländer.' },
        { topic: 'mongolenzeit-reisende', titel: 'Gesandte bei den Mongolen', zeit: '1240–1370', text: 'Rubruk, Marco Polo und Rabban Sauma, der den Weg andersherum nahm.' },
        { topic: 'indischer-ozean-reisende', titel: 'Der Ozean mit dem Monsun', zeit: '1300–1500', text: 'Ibn Battuta, Zheng He, Kaufleute und Lotsen auf einem längst befahrenen Meer.' },
      ] },
      { titel: 'Die Meere verbinden sich', teile: [
        { topic: 'portugal-seeweg', titel: 'Um Afrika nach Indien', zeit: '1415–1500', text: 'Schiffe, Karten, Geheimnisse und Gewalt auf dem Weg nach Calicut.' },
        { topic: 'westfahrt', titel: 'Nach Westen', zeit: '1492–1510', text: 'Kolumbus’ Irrtum und wie „Amerika“ auf die Karte kam.' },
        { topic: 'weltumsegelung', titel: 'Einmal um die Erde', zeit: '1519–1600', text: 'Fünf Schiffe fahren aus, eines kommt zurück.' },
        { topic: 'pazifik-suedland', titel: 'Der gesuchte Südkontinent', zeit: '1567–1800', text: 'Tasman, Cook, Tupaia: ein Erdteil verschwindet von den Karten.' },
      ] },
      { titel: 'Vermessen und verstehen', teile: [
        { topic: 'naturforscher-reisen', titel: 'Die Natur als Ganzes', zeit: '1699–1860', text: 'Merian, Humboldt, Darwin, Wallace und ihre Helfer.' },
        { topic: 'afrika-expeditionen', titel: 'Ins Innere Afrikas', zeit: '1795–1900', text: 'Wer führte die Reisenden, und wie aus Erforschung Eroberung wurde.' },
        { topic: 'binnenland-expeditionen', titel: 'Berge, Steppen, weiter Westen', zeit: '1800–1935', text: 'Lewis und Clark, Nain Singh, Hedin, Gertrude Bell: Vermessung für Staaten.' },
      ] },
      { titel: 'Die letzten Grenzen', teile: [
        { topic: 'arktis', titel: 'Das Eis im Norden', zeit: '1845–1930', text: 'Franklin, die Inuit, Nansen und der Streit um den Pol.' },
        { topic: 'antarktis', titel: 'Das Eis im Süden', zeit: '1897–1922', text: 'Amundsen, Scott, Mawson, Shackleton.' },
      ] },
    ],
    wirkung: ['amerika-aufbruch', 'handel-und-macht', 'china-und-die-welt', 'georg-forster', 'leo-africanus', 'britische-wissenschaft'],
  },
  {
    slug: 'computer', titel: 'Geschichte des Computers', leittitel: 'Von der Zahnradmaschine zur denkenden Maschine?',
    bild: '/bilder/babbage-differenzmaschine-2.jpg', ausschnitt: '50% 45%',
    wirkungTitel: 'Davor und danach',
    text: 'Wie wurde aus einem Rechengerät eine Maschine für alles, wer hat sie gebaut, und was macht sie mit uns?',
    zeit: '1791 bis heute', von: 1791,
    gruppen: [
      { titel: 'Idee und Maschine', teile: [
        { topic: 'babbage-und-lovelace', titel: 'Babbage und Lovelace', zeit: '1791 – 1871', text: 'Die Maschine, die nie gebaut wurde, und die Frage nach dem ersten Programm.' },
        { topic: 'wer-erfand-den-computer', titel: 'Wer hat den Computer erfunden?', zeit: '1928 – 1946', text: 'Turing, Zuse, Atanasoff, Colossus, ENIAC und ein Urteil.' },
      ] },
      { titel: 'Programm und Chip', teile: [
        { topic: 'das-gespeicherte-programm', titel: 'Das Programm zieht in den Speicher', zeit: '1945 – 1970', text: 'Befehle als Zahlen, die Programmiererinnen und die Softwarekrise.' },
        { topic: 'transistor-und-chip', titel: 'Aus Sand wird Rechenkraft', zeit: '1947 – heute', text: 'Transistor, Chip, Prozessor und die Fabriken, an denen die Welt hängt.' },
      ] },
      { titel: 'Im Alltag', teile: [
        { topic: 'pc-netz-telefon', titel: 'Der Computer kommt nach Hause', zeit: '1962 – heute', text: 'Heimcomputer, Netz, Web und Telefon, und wem das alles gehört.' },
        { topic: 'koennen-maschinen-denken', titel: 'Können Maschinen denken?', zeit: '1950 – heute', text: 'Turings Frage, zwei Winter der KI und die Sprachmodelle.' },
      ] },
    ],
    wirkung: ['geschichte-des-rechnens', 'industrielle-revolution', 'geschichte-der-arbeit', 'was-diesmal-anders-ist'],
  },
  {
    slug: 'wem-gehoert-der-tod', titel: 'Wem gehört der Tod?', leittitel: 'Sterben, Trauern und Suizid im Wandel der Zeit',
    bild: '/bilder/tod-toteninsel.jpg',
    zeit: 'Antike – heute', von: -400,
    wirkungTitel: 'Wo die Reihe anschließt',
    text: 'Wer bestimmt, wie man stirbt, wie getrauert wird und ob man selbst gehen darf? Dreizehn Teile von der Pest bis zum Urteil von Karlsruhe.',
    gruppen: [
      { titel: 'Sterben, begraben, trauern', teile: [
        { topic: 'tod-frueher-sterben', titel: 'Wie starb man früher?', zeit: 'bis 1800', text: 'Seuche, Kindbett und das volle Sterbezimmer.' },
        { topic: 'tod-richtig-sterben', titel: 'Wie stirbt man richtig?', zeit: '1400 – 1800', text: 'Sterbebüchlein, Teufel am Bettrand und Luther.' },
        { topic: 'tod-wohin-mit-den-toten', titel: 'Wohin mit den Toten?', zeit: 'Antike – heute', text: 'Kirchhof, Beinhaus, Krematorium und Rasengrab.' },
        { topic: 'tod-trauer', titel: 'Wie trauert man?', zeit: 'Antike – heute', text: 'Klagefrauen, Trauerkleid und die Trauer ohne Vorschrift.' },
        { topic: 'tod-massentod', titel: 'Der Tod in Massen', zeit: '1815 – heute', text: 'Soldatengräber, Vernichtung und die Suche nach Namen.' },
        { topic: 'tod-medizin', titel: 'Wann ist ein Mensch tot?', zeit: '1750 – heute', text: 'Scheintod, Intensivstation, Hirntod und Hospiz.' },
        { topic: 'tod-verdraengt', titel: 'Haben wir den Tod verdrängt?', zeit: '1886 – heute', text: 'Eine berühmte These und was gegen sie spricht.' },
      ] },
      { titel: 'Der Suizid', teile: [
        { topic: 'suizid-antike', titel: 'Ehre, Freiheit, Verbot', zeit: 'Antike', text: 'Sokrates, Seneca, Cato und die, denen ihr Leben nicht gehörte.' },
        { topic: 'suizid-suende', titel: 'Sünde und Verbrechen', zeit: '400 – 1700', text: 'Als man Tote bestrafte und Familien mit ihnen.' },
        { topic: 'suizid-krankheit', titel: 'Vom Verbrechen zur Krankheit', zeit: '1600 – 1961', text: 'Melancholie, Aufklärung, Werther und das Ende der Strafen.' },
        { topic: 'suizid-gegenwart', titel: 'Was treibt Menschen in die Krise?', zeit: '1897 – heute', text: 'Von Durkheim zur Suizidvorbeugung.' },
      ] },
      { titel: 'Wer entscheidet?', teile: [
        { topic: 'tod-gnadentod', titel: '„Gnadentod“: Mord an Kranken', zeit: '1920 – 1945', text: 'Die „Euthanasie“-Morde und wer widersprach.' },
        { topic: 'tod-sterbehilfe', titel: 'Wem gehört das eigene Leben?', zeit: 'heute', text: 'Sterbehilfe zwischen Selbstbestimmung und Schutz.' },
      ] },
    ],
    wirkung: ['alltag-alter-und-tod', 'alltag-krankheit'],
  },
  {
    slug: 'der-krieg-der-soldaten', titel: 'Der Krieg der Soldaten', leittitel: 'Wie Soldaten den Krieg erlebten, von der Phalanx bis zur Drohne',
    bild: '/bilder/soldat-reihe.jpg',
    zeit: '700 v. Chr. – heute', von: -700,
    wirkungTitel: 'Zum Weiterlesen',
    text: 'Was hielt einen Menschen im Krieg, und was zerbrach ihn? Fünfzehn Teile vom Hopliten bis zum Drohnenpiloten.',
    gruppen: [
      { titel: 'Bürger, Berufssoldaten, Pilger', teile: [
        { topic: 'soldat-hoplit', titel: 'Schild an Schild', zeit: '700 – 338 v. Chr.', text: 'Der Bürger in der Phalanx.' },
        { topic: 'soldat-legion', titel: 'Zwanzig Jahre Legion', zeit: '209 v. Chr. – 200', text: 'Vom Aufgebot zum Beruf.' },
        { topic: 'soldat-kreuzzug', titel: 'Für Gott nach Jerusalem', zeit: '1096 – 1291', text: 'Ritter und Fußvolk im Kreuzzug.' },
        { topic: 'soldat-hundertjaehriger-krieg', titel: 'Schlamm und Ehre', zeit: '1337 – 1453', text: 'Bogenschützen, Ritter und Plünderzüge.' },
      ] },
      { titel: 'Söldner, Drill, Volksheere', teile: [
        { topic: 'soldat-dreissigjaehriger-krieg', titel: 'Der Krieg ernährt den Krieg', zeit: '1618 – 1648', text: 'Söldner und die, von denen sie lebten.' },
        { topic: 'soldat-drill', titel: 'In Reih und Glied', zeit: '1756 – 1783', text: 'Von Lobositz bis Yorktown.' },
        { topic: 'soldat-napoleon', titel: 'Marschieren für den Kaiser', zeit: '1798 – 1815', text: 'Gewaltmärsche, Biwak und Lazarett.' },
        { topic: 'soldat-buergerkrieg', titel: 'Brief nach Hause', zeit: '1861 – 1865', text: 'Der amerikanische Bürgerkrieg in Feldpost.' },
        { topic: 'soldat-1870', titel: 'Freibier und Feldpost', zeit: '1870 – 1871', text: 'Vom Jubel am Bahnhof zum Franktireurkrieg.' },
      ] },
      { titel: 'Das Zeitalter der Weltkriege', teile: [
        { topic: 'soldat-graben', titel: 'Der Graben', zeit: '1914 – 1918', text: 'Feuer, Schlamm und Kameraden.' },
        { topic: 'soldat-zweiter-weltkrieg', titel: 'Vernichtungskrieg und Weltkrieg', zeit: '1939 – 1945', text: 'Soldaten an den Fronten und ihre Taten.' },
      ] },
      { titel: 'Nach 1945', teile: [
        { topic: 'soldat-vietnam', titel: 'Vietnam: Ein Jahr, dann heim', zeit: '1965 – 1975', text: 'Wehrpflicht, Dschungel und Heimkehr.' },
        { topic: 'soldat-irak-afghanistan', titel: 'Berufsarmee und Sprengfalle', zeit: '2001 – 2021', text: 'Irak und Afghanistan.' },
        { topic: 'soldat-ukraine', titel: 'Unter Drohnen', zeit: 'seit 2014', text: 'Der Krieg in der Ukraine.' },
      ] },
      { titel: 'Die Bilanz', teile: [
        { topic: 'soldat-bilanz', titel: 'Was hielt, was brach', zeit: '700 v. Chr. – 2026', text: 'Antworten aus vierzehn Teilen der Reihe.' },
      ] },
    ],
    wirkung: ['militaer-und-zivilisation', 'amerikanischer-buergerkrieg', 'napoleon-alltag'],
  },
];


export const RUBRIKEN = {
  religionen: { slug: 'religionen', titel: 'Religionen', farbe: 'violett', reihen: REIHEN },
  kulturen: { slug: 'kulturen', titel: 'Kulturen', farbe: 'petrol', reihen: KULTUREN },
  umbrueche: { slug: 'umbrueche', titel: 'Umbrüche', farbe: 'ocker', reihen: UMBRUECHE },
  denken: { slug: 'denken', titel: 'Denken & Deuten', farbe: 'blau', reihen: DENKEN },
  'mensch-und-welt': { slug: 'mensch-und-welt', titel: 'Mensch & Welt', farbe: 'gruen', reihen: MENSCH_WELT },
};
const ALLE = Object.values(RUBRIKEN).flatMap((r) => r.reihen);
export const rubrik = (r: Reihe) => Object.values(RUBRIKEN).find((x) => x.reihen.includes(r))!;

export const teile = (r: Reihe) => r.gruppen.flatMap((g) => g.teile);

/** Stelle eines Themas in seiner Reihe, etwa Teil 1 von 9. */
export function inReihe(topic: string) {
  for (const reihe of ALLE) {
    const alle = teile(reihe);
    const i = alle.findIndex((t) => t.topic === topic);
    if (i >= 0) return { reihe, teil: alle[i], nr: i + 1, anzahl: alle.length, davor: alle[i - 1], danach: alle[i + 1] };
  }
}

export const reiheLink = (r: Reihe) => `/${rubrik(r).slug}/${r.slug}/`;

/** Je Teil die erschienenen Fassungen, sonst die Ankündigung, falls eine Datei da ist. */
export async function teilstaende() {
  const familien = await alleFamilien();
  return new Map(ALLE.flatMap(teile).map((t) => {
    const artikel = familien.find((f) => f.id === t.topic)?.artikel ?? [];
    const fertig = artikel.filter((a) => istFertig(a) && !a.data.perspective);
    const kurz = fertig.find(istKurzfassung);
    const lang = fertig.find((a) => !istKurzfassung(a));
    const haupt: Artikel | undefined = lang ?? kurz ?? artikel[0];
    return [t.topic, { kurz, lang, link: haupt && artikelLink(haupt) }];
  }));
}

/** Vorhandene Artikel in der Reihenfolge der genannten slugs. */
export async function genannte(slugs: string[]) {
  const alle = (await alleFamilien()).flatMap((f) => f.artikel.map((a) => ({ f, a })));
  return slugs.map((s) => {
    const treffer = alle.find((x) => x.a.id === s);
    if (!treffer) throw new Error(`Reihen: Artikel "${s}" gibt es nicht`);
    return treffer;
  });
}
