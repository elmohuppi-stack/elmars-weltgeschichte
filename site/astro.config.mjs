import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://weltgeschichte.elmarhepp.de',
  devToolbar: { enabled: false },
  // Die Artikel liegen außerhalb von site/, der Dev-Server muss sie lesen dürfen.
  vite: { server: { fs: { allow: ['..'] } } },
});
