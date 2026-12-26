import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://weltgeschichte.elmarhepp.de',
  devToolbar: { enabled: false },
  // Alte Lesezeichen: Das Verzeichnis ist in der Übersicht aufgegangen.
  redirects: { '/verzeichnis': '/' },
  // Die Artikel liegen außerhalb von site/, der Dev-Server muss sie lesen dürfen.
  vite: { server: { fs: { allow: ['..'] } } },
});
