# JM NextWeb — sito dell'agenzia

Sito statico a pagina unica (HTML, CSS e JavaScript), pronto per Vercel.

- `index.html` tutto il sito: portale 3D, la tua attività in diretta, giornata a carte 3D, metodo a strati, sistema solare degli strumenti, assistente demo, calcolatore, chi siamo, domande, contatto
- `assets/style.css` stile · `assets/app.js` interazioni e scene 3D
- `assets/vendor/three.min.js` Three.js r128 (licenza MIT in `three-LICENSE.txt`)
- `assets/foto/` foto dei fondatori (`fondatori-cut.webp`: scontornata e illuminata per la scena della prima pagina)
- `vercel.json` reindirizza le vecchie pagine alle sezioni della pagina unica

Chat e modulo salvano le richieste nel foglio "Contatti e trattative" con uno script Google (indirizzo in `data-endpoint` di `index.html`); poi il cliente invia il messaggio su WhatsApp o per email. `robots.txt` e `sitemap.xml` servono a Google (Search Console).
