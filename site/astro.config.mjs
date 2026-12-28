import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://weltgeschichte.elmarhepp.de',
  devToolbar: { enabled: false },
  // Alte Lesezeichen: Das Verzeichnis ist in der Übersicht aufgegangen,
  // die Schlagworte stehen auf der Suchseite,
  // „Menschheit“ und „Debatten“ (/geschichte-denken/) in der Rubrik „Umbrüche“.
  redirects: {
    '/verzeichnis': '/',
    '/schlagworte': '/suche/',
    '/menschheit': '/umbrueche/',
    '/menschheit/menschwerden': '/umbrueche/menschwerden/',
    '/geschichte-denken': '/umbrueche/',
    '/geschichte-denken/zivilisationen': '/umbrueche/zivilisationen/',
    '/geschichte-denken/kommunismus': '/umbrueche/kommunismus/',
  },
  // Die Artikel liegen außerhalb von site/, der Dev-Server muss sie lesen dürfen.
  vite: { server: { fs: { allow: ['..'] } } },
});
