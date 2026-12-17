# JM NextWeb — sito dell'agenzia

Sito statico a pagina unica (HTML, CSS e JavaScript, senza build), pubblicato su Vercel. Le istruzioni complete per lavorarci sono in `CLAUDE.md`.

- Sito in Astro: vedi `CLAUDE.md` per struttura, regole e pubblicazione.
- `assets/style.css` stile · `assets/app.js` interazioni e scene 3D · `assets/chat.js` e `chat.css` chat che raccoglie le richieste
- `assets/vendor/three.min.js` Three.js r128 (licenza MIT in `three-LICENSE.txt`), scaricato da app.js solo quando serve
- `assets/foto/` foto dei fondatori · `assets/icone/` icone delle schede · `assets/fonts/` font in locale
- `vercel.json` intestazioni di sicurezza, cache e redirect delle vecchie pagine
- `robots.txt` e `sitemap.xml` per Google (Search Console)

Chat e modulo salvano le richieste nel foglio "Contatti e trattative" con uno script Google (indirizzo in `data-endpoint` di `index.html`); poi il cliente invia il messaggio su WhatsApp o per email.
