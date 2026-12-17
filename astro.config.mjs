import { defineConfig } from 'astro/config';

// Sito statico: ogni pagina diventa una cartella con index.html (es. /servizi/siti-web/)
export default defineConfig({
  site: 'https://jmnextweb.it',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false }
});
