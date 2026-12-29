import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://weltgeschichte.elmarhepp.de',
  devToolbar: { enabled: false },
  // Alte Lesezeichen: Das Verzeichnis ist in „Alle Artikel“ aufgegangen,
  // die Schlagworte stehen auf der Suchseite,
  // „Menschheit“ und „Debatten“ (/geschichte-denken/) in „Umbrüche“ und „Denken & Deuten“.
  redirects: {
    '/verzeichnis': '/artikel/',
    // „Zeit & Raum“ und die Epochenseiten sind in „Alle Artikel“ aufgegangen (/zeit-und-raum/: eigene Seite).
    ...Object.fromEntries(['vor-und-fruehgeschichte', 'antike', 'mittelalter', 'neuzeit', 'querschnitte']
      .map((e) => [`/epoche/${e}`, `/artikel/?epoche=${e}`])),
    '/schlagworte': '/suche/',
    '/menschheit': '/umbrueche/',
    '/menschheit/menschwerden': '/umbrueche/menschwerden/',
    '/geschichte-denken': '/denken/',
    '/geschichte-denken/zivilisationen': '/denken/zivilisationen/',
    '/geschichte-denken/kommunismus': '/umbrueche/kommunismus/',
    // Am 29.12.2026 neu gegliedert: „Denken & Deuten“ und „Mensch & Welt“.
    ...Object.fromEntries(['zivilisationen', 'staatsformen', 'demokratie', 'was-wirklich-geschah']
      .map((r) => [`/umbrueche/${r}`, `/denken/${r}/`])),
    '/umbrueche/computer': '/mensch-und-welt/computer/',
    '/entdeckungen': '/mensch-und-welt/',
    '/entdeckungen/erforschung-der-welt': '/mensch-und-welt/erforschung-der-welt/',
    '/alltag': '/mensch-und-welt/',
    '/alltag/ein-tag-im-leben': '/mensch-und-welt/ein-tag-im-leben/',
    '/alltag/was-sich-aenderte': '/mensch-und-welt/was-sich-aenderte/',
  },
  // Die Artikel liegen außerhalb von site/, der Dev-Server muss sie lesen dürfen.
  vite: { server: { fs: { allow: ['..'] } } },
});
