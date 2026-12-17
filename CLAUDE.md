# CLAUDE.md — Sito JM NextWeb (jmnextweb.it)

Istruzioni per le sessioni Claude Code su questo repository. Rispondi sempre in italiano, semplice e breve.

## Il progetto

JM NextWeb è l'agenzia digitale di Jessica Castellano e Michele Peroni. Realizza siti web su misura, e-commerce, prenotazioni online, automazioni e soluzioni con intelligenza artificiale per piccole imprese e professionisti.
Target iniziale: parrucchieri, centri estetici, beauty salon, professionisti e piccole imprese nelle province di Bergamo e Brescia.
Il sito ha un solo obiettivo commerciale: portare richieste di **consulenza gratuita** (WhatsApp, email, chat, modulo).

- Sito pubblico: https://jmnextweb.it (www reindirizza qui)
- Slogan: "Il tuo valore, la nostra missione."

## Stack

- Astro (sito statico, `npm run build` crea `dist/`). La home è `src/pages/index.astro`: è l'HTML di prima, con la sfera 3D gestita da `public/assets/app.js`.
- Pagine interne (servizi, settori, città, lavori) leggere, senza 3D, generate dai testi in `src/data/pages.ts`.
- three.js r128 in `public/assets/vendor/three.min.js` (licenza MIT), scaricato da app.js solo al primo gesto.
- Hosting Vercel, progetto `jm_nextweb_sito` (team jm-nextweb), deploy automatico da GitHub.
- Statistiche: Vercel Web Analytics (senza cookie).
- Richieste (chat e modulo) salvate nel foglio Google "Contatti e trattative" tramite uno script Google (indirizzo in `data-endpoint` dello script chat in `index.html`).


## File

```
src/pages/index.astro        home: intro, sfera, 8 schede, schema.org, meta
src/pages/servizi/, settori/, [city].astro, lavori/   pagine interne
src/pages/sitemap.xml.ts     sitemap generata a ogni build (aggiungi lì le pagine nuove fuori da pages.ts)
src/data/business.ts         dati dell'agenzia (telefoni, email, WhatsApp, P.IVA): un solo posto
src/data/pages.ts            testi di servizi, settori e città
src/data/schema.ts           schema.org delle pagine interne
src/layouts/Page.astro       layout pagine interne; src/components/ Header, Footer, Content, Hub
public/assets/style.css      stile della home; public/assets/pages.css stile pagine interne
public/assets/app.js         sfera 3D, schede, demo, calcolatore, modulo (home)
public/assets/chat.js/.css   chat che raccoglie le richieste (tutte le pagine)
public/assets/menu.js        menu delle pagine interne
public/assets/lavori/        immagini delle demo (attività di esempio, non clienti)
public/llms.txt, robots.txt, privacy.html
vercel.json                  build Astro, intestazioni di sicurezza (CSP), cache, redirect
```

## Architettura

1. **Intro** (`#inizio`): H1, tre servizi, CTA "Consulenza gratuita", foto dei fondatori, sfondo con la X luminosa.
2. Scorrendo (o con "Scopri come lavoriamo") si entra nella **sfera** (`#sfera`), con le icone delle schede su un anello 3D.
3. Ogni scheda è una `<section class="st" id="...">`: giornata, metodo, strumenti, ai, calcolo, noi, domande, contatto. Si aprono con un link `href="#id"` (il solo hash nell'URL al caricamento non le apre).
4. Le icone dell'anello vengono generate da app.js leggendo `data-name`, `data-desc` e `data-fx` di ogni scheda.
5. Se WebGL non va, app.js aggiunge la classe `no-gl` all'html.
6. Tutti i testi stanno nell'HTML (leggibili da Google anche senza JavaScript): mantenerlo così.

## Identità visiva

- Colori (`:root` in style.css): notte `#020817`, blu profondo `#071635`/`#0b1f4a`, blu `#1677ff`, ciano `#3fd4ff`, argento `#dfe6f2`, grigio testo `#93a6c6`.
- Font: Unbounded per i titoli, Instrument Sans per i testi. Massimo queste 2 famiglie.
- Stile: notte blu, luce ciano, X luminosa, foto reali di Jessica e Michele. Tono: semplice, concreto, del "tu", niente linguaggio tecnico.
- Al massimo un effetto luminoso per schermata; mai alone o sfocatura sui titoli; decorazioni mai sopra testi o menu.

## Convenzioni di sviluppo

- Segui le skill `agency-code-standards` (codice) e `local-seo-launch-checklist` (prima di pubblicare).
- Testi visibili in italiano; nomi di file e classi brevi, come quelli esistenti.
- Immagini: WebP qualità 80-85, `width`/`height` sempre, `alt` in italiano, `loading="lazy"` fuori dalla prima schermata, `srcset` per le foto importanti. Foto solo dagli originali.
- Dopo ogni modifica a CSS o JS aggiorna il `?v=` del file in `src/pages/index.astro` o `src/layouts/Page.astro` (es. `style.css?v=20261216a`), altrimenti la cache di 7 giorni mostra la versione vecchia.
- Quando aggiungi o cambi contenuti aggiorna `lastmod` in `sitemap.xml`.
- Dati dell'agenzia: in `src/data/business.ts`; per la home sono ancora anche in index.astro, app.js e chat.js (`grep` sul numero).
- Content-Security-Policy in vercel.json: un servizio esterno nuovo (script, font, API) va aggiunto lì, altrimenti viene bloccato.
- Niente clienti, recensioni, numeri o prezzi inventati: le demo vanno sempre dichiarate come demo.
- Testi inseriti dagli utenti: sempre attraverso `esc()` o `textContent`, mai direttamente in `innerHTML`.
- Rispetta `prefers-reduced-motion` (costante `RM` in JS).
- Nessuna chiave o password nel codice.

## Regole per le modifiche

- Mai lavorare su `main` direttamente: sempre un ramo nuovo, una modifica alla volta.
- Non ricostruire il sito da zero e non eliminare funzionalità esistenti senza ok.
- Piano approvato prima del codice, design approvato prima dello sviluppo.
- Prima di cancellare file: elenca cosa e aspetta l'ok.
- Ogni modifica deve poter essere annullata (commit piccoli e chiari, in italiano).
- Non inventare risultati di test: scrivi solo ciò che hai provato davvero.

## Verifica e pubblicazione

1. Prova in locale: `npm install`, `npm run build`, poi `python3 -m http.server` dentro `dist/` e Playwright (Chromium già installato) su computer 1440 px e telefono 390 px. Controlla console senza errori, intro, ingresso nella sfera, apertura di ogni scheda, modulo e chat.
2. Lighthouse (`npx lighthouse`) mobile e desktop: obiettivo 90+ (in locale i numeri sono indicativi).
3. Push del ramo: Vercel crea un'anteprima. Controllala (dal container usa il connettore Vercel `web_fetch_vercel_url`, il dominio non è raggiungibile direttamente).
4. Controllo finale con la skill `agency-controllo-qualita`.
5. Manda il link dell'anteprima: **in produzione (merge su `main`) solo con l'ok esplicito di Jessica o Michele**.
6. Dopo il merge: prova dal vivo su https://jmnextweb.it.
7. Alla consegna scrivi sempre: Verificato, Non verificato, Serve da voi.

Per tornare indietro: su Vercel si può ripromuovere il deploy precedente, oppure `git revert` del commit sul ramo e nuovo merge con ok.
