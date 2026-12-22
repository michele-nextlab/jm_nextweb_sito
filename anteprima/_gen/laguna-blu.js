/* Laguna Blu: genera tutte le pagine del sito. Uso: node anteprima/_gen/laguna-blu.js
   Testata, piè di pagina, prezzi e contatti stanno solo qui. */
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', 'centro-estetico-laguna-blu-c2b7c4');
const BASE = 'https://jmnextweb.it/anteprima/centro-estetico-laguna-blu-c2b7c4/';
const V = 12;
const TEL = '035 220625', TELH = 'tel:+39035220625', WA = 'https://wa.me/393939360713', MAPPA = 'https://www.google.com/maps/search/?api=1&amp;query=Centro%20Estetico%20Laguna%20Blu%20Via%20Monte%20Cornagera%203%20Bergamo';

/* trattamenti: pagina, nome, foto, frase breve, alt */
const TR = [
  ['viso', 'Viso', 'viso2', 'Si parte da un check-up, poi si sceglie.', 'Una goccia di siero dorato sul viso di una donna'],
  ['endospheres', 'Endospheres', 'endo', 'Piccole sfere che vibrano e lavorano la pelle.', 'Un rullo a sfere bianche scorre sul polpaccio'],
  ['pressoterapia', 'Pressoterapia', 'presso', 'Trenta minuti sdraiata, le gambe ringraziano.', 'Una donna riposa con i gambali della pressoterapia'],
  ['laser', 'Laser', 'laser', 'Epilazione a diodo, con i tempi detti chiari.', 'Il manipolo del laser appoggiato sulla gamba'],
  ['corpo', 'Corpo', 'corpo', 'Massaggi e trattamenti, zona per zona.', 'Massaggio sulla schiena'],
  ['shiatsu', 'Shiatsu', 'shiatsu', 'Un’ora di pressioni lente, da vestita.', 'Pressioni shiatsu sulla schiena di una persona vestita'],
  ['mani-piedi', 'Mani e piedi', 'mano', 'Prova qui il colore, poi vieni a metterlo.', 'Una mano con smalto rosso su pietra chiara'],
  ['solarium', 'Solarium', 'sole', 'Il colore si prepara, non si improvvisa.', 'Una donna al sole con l’ombra di una palma'],
];
const DI = Object.fromEntries(TR.map(t => [t[0], t]));
const DIM = { acqua: [2560, 1440, 1280], amiche: [2400, 1350, 1200], s1: [2400, 1348, 1200], s2: [2400, 1348, 1200], s3: [2400, 1348, 1200] };
function img(n, alt, o = {}) {
  const [w, h, p] = DIM[n] || [1600, 1993, 800];
  return `<img ${o.cl ? `class="${o.cl}" ` : ''}data-z="${n}"${o.p ? ` data-p="${o.p}" style="object-position:${o.p.split(' ').map(x => x + '%').join(' ')}"` : ''} src="foto/${n}.webp" srcset="foto/${n}-p.webp ${p}w, foto/${n}.webp ${w}w" sizes="${o.s || '(max-width:900px) 100vw, 55vw'}" width="${w}" height="${h}" ${o.su ? 'fetchpriority="high"' : 'loading="lazy"'} alt="${alt}">`;
}
const btn = (h, t, c = 'scuro') => `<a class="btn ${c}" href="${h}"${/^https/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;

/* ---- pezzi comuni ---- */
const VOCI = [['il-centro', 'Il centro'], ['check-up', 'Check-up gratuito'], ['offerte', 'Offerte'], ['regala', 'Regala'], ['contatti', 'Contatti']];
function testata(id) {
  const qui = x => x === id ? ' aria-current="page"' : '';
  return `<a class="salta" href="#contenuto">Vai ai contenuti</a>
<p class="avviso">Anteprima non ufficiale di <a href="https://jmnextweb.it">JM NextWeb</a>, <a href="tel:+393384424011">338 442 4011</a></p>
<header class="testa" id="testa"><div class="riga"><a class="logo" href="index.html"${qui('index')}>Laguna Blu</a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Pagine"><a href="il-centro.html"${qui('il-centro')}>Il centro</a>
<div class="tendina"><button type="button" id="apri-tr" aria-expanded="false" aria-controls="pannello">Trattamenti</button>
<div class="pannello" id="pannello"><ul>${TR.map(t => `<li><a href="${t[0]}.html"${qui(t[0])}><img src="foto/${t[2]}-p.webp" width="800" height="996" loading="lazy" alt=""><span>${t[1]}</span></a></li>`).join('')}</ul><p><a href="trattamenti.html"${qui('trattamenti')}>Tutti i trattamenti</a><a href="prodotti.html"${qui('prodotti')}>Prodotti per casa</a></p></div></div>
${VOCI.slice(1).map(v => `<a href="${v[0]}.html"${qui(v[0])}>${v[1]}</a>`).join('\n')}
<a class="nav-pren" href="prenota.html"${qui('prenota')}>Prenota</a></nav></div></header>`;
}
const piede = `<footer class="piede"><div class="piede-su"><div><p class="logo">Laguna Blu</p><p>Via Monte Cornagera 3<br>24125 Bergamo</p><p><a href="${TELH}">${TEL}</a><br><a href="${WA}" target="_blank" rel="noopener">WhatsApp 393 936 0713</a><br><a href="mailto:info@esteticalagunablu.it">info@esteticalagunablu.it</a></p></div>
<nav aria-label="Trattamenti"><h2>Trattamenti</h2>${TR.map(t => `<a href="${t[0]}.html">${t[1]}</a>`).join('')}</nav>
<nav aria-label="Altre pagine"><h2>Scopri</h2>${VOCI.map(v => `<a href="${v[0]}.html">${v[1]}</a>`).join('')}<a href="prodotti.html">Prodotti</a><a href="prenota.html">Prenota</a></nav></div>
<div class="jm"><p>Questo sito può diventare vostro. Mettiamo foto, prezzi e orari veri e colleghiamo la vostra agenda.</p>${btn('tel:+393384424011', 'Chiamateci: 338 442 4011', 'pieno')}
<small>Proposta di Jessica e Michele, JM NextWeb, Brescia, fatta con dati pubblici: non è il sito ufficiale del centro (<a href="https://www.esteticalagunablu.it/">esteticalagunablu.it</a>). Le foto sono illustrative, create per questa anteprima. Prenotazione e buono sono di prova. Prezzi, orari e recensioni vengono dal sito del centro e da Treatwell: da confermare.</small></div></footer>
<nav class="fisso" aria-label="Azioni rapide"><a href="${TELH}">Chiama</a><a href="trattamenti.html">Trattamenti</a><a href="prenota.html">Prenota</a></nav>`;

/* apertura di pagina: testo da una parte, foto (o scena) dall'altra */
function apre({ tono = 'pietra', h1, p, az, foto, scena, extra = '', alt }) {
  return `<section class="apre ${tono}${scena ? ' con-scena' : ''}"><div class="apre-testo"><h1>${h1}</h1><p>${p}</p>${extra}<div class="fila">${az}</div></div>
<div class="apre-foto" ${scena ? `data-scena="${scena}"` : 'data-profondo="1"'}>${img(foto, alt, { su: 1 })}</div></section>`;
}
const seduta = (h2, L) => `<section class="seduta"><h2>${h2}</h2><ol>${L.map(x => `<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol></section>`;
const prezzi = (h2, L, nota = '') => `<section class="prezzi"><div><h2>${h2}</h2>${nota ? `<p>${nota}</p>` : ''}</div><ul>${L.map(x => `<li><a href="prenota.html?t=${x[3]}"><span>${x[0]}${x[1] ? `<small>${x[1]}</small>` : ''}</span><b>${x[2]}</b></a></li>`).join('')}</ul></section>`;
const voce = (t, n) => `<section class="voce"><blockquote><p>${t}</p><cite>${n}, dal sito del centro</cite></blockquote></section>`;
const poi = id => { const t = DI[id]; return `<a class="poi" href="${id}.html"><span class="poi-foto" data-profondo=".8">${img(t[2], '', { s: '100vw' })}</span><span class="poi-testo"><small>Continua con</small><strong>${t[1]}</strong><span>${t[3]}</span></span></a>`; };
const storia = Q => `<section class="storia" data-scena="storia" aria-label="Racconto"><div class="storia-fissa">${Q.map(q => `<div class="quadro">${img(q[0], q[1], { s: '100vw', p: q[2] })}<div class="quadro-testo"><p class="frase">${q[3]}</p>${q[4] ? `<p>${q[4]}</p>` : ''}${q[5] || ''}</div></div>`).join('')}</div></section>`;
const scala = (id, nome, min, max, val, sx, dx) => `<label class="scala" for="${id}"><span>${nome}</span><output id="${id}-v" for="${id}"></output><input type="range" id="${id}" min="${min}" max="${max}" value="${val}"><span class="capi"><i>${sx}</i><i>${dx}</i></span></label>`;

/* ---- pagine ---- */
const P = {};
P.index = { t: 'Laguna Blu, centro estetico a Bergamo', d: 'Viso, corpo, laser, shiatsu e solarium in Via Monte Cornagera 3 a Bergamo. Check-up viso gratuito e prenotazione online.', cl: 'casa', c: `
<section class="hero"><picture><source media="(max-aspect-ratio:4/5)" srcset="foto/acqua-v.webp"><img id="foto-hero" src="foto/acqua.webp" srcset="foto/acqua-p.webp 1280w, foto/acqua.webp 2560w" sizes="100vw" width="2560" height="1440" alt="Una donna galleggia a occhi chiusi in acqua turchese" fetchpriority="high"></picture><canvas id="acqua" aria-hidden="true"></canvas>
<div class="hero-testo"><h1>Per un’ora, galleggia</h1><p>Il centro estetico di Via Monte Cornagera, a Bergamo.</p><div class="fila">${btn('prenota.html', 'Prenota la tua ora', 'pieno')}${btn('trattamenti.html', 'Scopri i trattamenti', 'vetro')}</div><p class="adesso" id="adesso">Aperto dal lunedì al sabato</p></div></section>
${storia([
  ['s1', 'Una donna cammina in una via di pietra bagnata, la sera', '54 40', 'Hai corso tutto il giorno.', 'Le gambe pesano e il telefono non smette.'],
  ['s2', 'Una tazza di tisana tra le mani, davanti a un quaderno aperto', '35 50', 'Qualcuno ti chiede come stai. E&nbsp;aspetta la risposta.', 'Da Laguna Blu si comincia sempre da qui.', btn('il-centro.html', 'Conosci il centro', 'vetro')],
  ['viso', 'Mani che massaggiano il viso di una cliente', '50 35', 'Poi, per un’ora, non devi fare niente.', 'Pensiamo a tutto noi.', btn('viso.html', 'Trattamenti viso', 'vetro')],
  ['s3', 'La stessa donna esce sorridente dal portone', '30 40', 'La strada è la stessa. Il passo no.', '', btn('prenota.html', 'Prenota la tua ora', 'pieno')],
])}
<section class="anello"><div class="anello-cima"><h2>Da dove vuoi cominciare?</h2></div><div class="anello-scena" data-scena="anello"></div>
<div class="anello-sotto"><button type="button" id="anello-p" aria-label="Trattamento precedente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div aria-live="polite"><p id="anello-n"></p><p id="anello-d"></p><a class="btn pieno" id="anello-l" href="trattamenti.html">Tutti i trattamenti</a></div><button type="button" id="anello-s" aria-label="Trattamento successivo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
<ul id="anello-lista">${TR.map(t => `<li><a href="${t[0]}.html" data-f="${t[2]}" data-n="${t[1]}" data-d="${t[3]}"><img src="foto/${t[2]}-p.webp" width="800" height="996" loading="lazy" alt=""><span>${t[1]}</span></a></li>`).join('')}</ul></section>
<section class="doppia"><div class="doppia-foto" data-profondo="1">${img('viso2', 'Una goccia di siero sul viso di una donna')}</div><div class="doppia-testo"><h2>Il check-up del viso non costa nulla</h2><p>Quindici minuti, un’immagine in 3D della tua pelle e un consiglio sincero. Anche se poi non compri niente.</p>${btn('check-up.html', 'Guarda come funziona')}</div></section>
${voce('Prima volta che vado in questo centro estetico e mi sono trovata davvero bene. Professionale e amichevole. Ci tornerò sicuramente!', 'Giulia B.')}
<section class="doppia gira acqua"><div class="doppia-foto" data-profondo="1">${img('regalo', 'Scatola regalo color petrolio con nastro corallo')}</div><div class="doppia-testo"><h2>Un’ora di laguna, in una scatola</h2><p>Scegli il trattamento, scrivi il biglietto, guarda la scatola aprirsi.</p>${btn('regala.html', 'Prepara il regalo')}</div></section>
<section class="insieme" data-profondo=".75">${img('amiche', 'Due amiche in accappatoio ridono con una tisana in mano', { s: '100vw' })}<div><h2>La prima volta ha un prezzo speciale</h2>${btn('offerte.html', 'Vedi le offerte', 'vetro')}</div></section>` };

P['il-centro'] = { t: 'Il centro', d: 'Laguna Blu a Bergamo: un ambiente familiare, un titolare che ti segue di persona, valori chiari.', c: `
<section class="scritta notte"><h1>Non sei perfetta, sei unica</h1><p>È la frase di Laguna Blu. Tutto il resto viene da lì.</p></section>
${storia([
  ['s2', 'Una tazza di tisana tra le mani, davanti a un quaderno aperto', '35 50', 'Ti accoglie Pierpaolo.', 'È il titolare, e ti segue di persona. Ti chiede cosa vorresti cambiare, poi guarda la pelle con te.'],
  ['endo', 'Un rullo a sfere bianche scorre sul polpaccio', '50 45', 'Ti dice cosa serve. E cosa non serve.', 'Trasparenza, serietà e onestà: i valori del centro, scritti nero su bianco.'],
  ['amiche', 'Due amiche in accappatoio ridono', '60 30', 'Dopo un po’ ci vieni come da un’amica.', 'Un posto pulito, tranquillo, dove ti chiamano per nome.', btn('prenota.html', 'Vieni a conoscerci', 'pieno')],
])}
<section class="dicono"><h2>Chi ci è stata lo racconta così</h2><div>
<blockquote><p>Pier il proprietario, una persona squisita molto cortese, disponibile. Mi ha consigliato alla meglio e ha passione per il suo lavoro. Grazie</p><cite>Claudia F.</cite></blockquote>
<blockquote><p>Pierpaolo è gentilissimo e professionale. Inoltre il rapporto qualità prezzo è ottimo.</p><cite>Melany S.</cite></blockquote>
<blockquote><p>Un centro estetico dove la professionalità é al top. Eccellenti i prodotti della linea Vagheggi. GRAZIE</p><cite>Daniela Z.</cite></blockquote></div><p class="fonte">Recensioni pubblicate sul sito del centro.</p></section>
${poi('viso')}` };

P.trattamenti = { t: 'Tutti i trattamenti', d: 'Viso, Endospheres, pressoterapia, laser, corpo, shiatsu, mani e piedi, solarium da Laguna Blu a Bergamo.', c: `
<section class="indice"><div class="indice-foto tratt-foto" data-profondo="1.1" aria-hidden="true">${TR.map((t, i) => img(t[2], '', { cl: i ? '' : 'su', su: !i })).join('')}</div>
<div><h1>Cosa ti farebbe bene oggi?</h1><ul>${TR.map(t => `<li><a href="${t[0]}.html" data-foto="${t[2]}"><img src="foto/${t[2]}-p.webp" width="800" height="996" loading="lazy" alt=""><span><strong>${t[1]}</strong>${t[3]}</span></a></li>`).join('')}</ul><p class="dubbio">Non sai scegliere? <a href="check-up.html">Parti dal check-up gratuito</a></p></div></section>` };

P.viso = { t: 'Trattamenti viso', d: 'Pulizia viso, vitamina C, Endospheres viso, ultrasuono e radiofrequenza a Bergamo.', c: `
${apre({ tono: 'notte', h1: 'La pelle racconta. Noi ascoltiamo', p: 'Prima la guardiamo insieme, poi scegliamo un trattamento solo. Quello giusto.', foto: 'viso2', alt: DI.viso[4], az: btn('prenota.html?t=viso', 'Prenota viso', 'pieno') + btn('check-up.html', 'Check-up gratuito', 'vetro') })}
${prezzi('Per il tuo viso', [['Vitamina C', '1 ora, per una pelle spenta', '70 €', 'viso'], ['Endospheres viso', 'prova, 1 ora, invece di 110 €', '69 €', 'endo'], ['Ultrasuono e radiofrequenza', 'la prima prova', 'gratuita', 'viso'], ['Pulizia del viso', 'il punto di partenza', 'su richiesta', 'viso']], 'Tocca un trattamento per prenotarlo.')}
<section class="doppia pietra"><div class="doppia-foto" data-profondo="1">${img('viso', 'Mani che massaggiano il viso di una cliente')}</div><div class="doppia-testo"><h2>Le mani restano la parte migliore</h2><p>Le macchine aiutano. Ma il momento che ricordi è quando qualcuno ti massaggia le tempie e tu smetti di pensare.</p>${btn('prodotti.html', 'I prodotti che usiamo', 'bordo')}</div></section>
${poi('endospheres')}` };

P.endospheres = { t: 'Endospheres viso e corpo', d: 'Endospheres a Bergamo: microvibrazione compressiva per viso e corpo. Prova corpo 79 €, viso 69 €.', c: `
${apre({ tono: 'pietra', h1: 'Piccole sfere, grande sollievo', p: 'Un rullo scorre, vibra e massaggia in profondità. Niente aghi: ti sdrai e senti lavorare.', foto: 'endo', alt: DI.endospheres[4], az: btn('prenota.html?t=endo', 'Prenota la prova') + btn('offerte.html', 'Vedi il prezzo prova', 'bordo') })}
<section class="palco" style="--fondo:#cfe3df"><div class="palco-testo"><h2>Muovi il rullo</h2><p>Le sfere premono e rilasciano. Cambia la frequenza e guarda come risponde la pelle.</p>${scala('frequenza', 'Frequenza', 29, 355, 140, 'Lenta', 'Veloce')}</div><div class="palco-scena" data-scena="endospheres">${img('endo', 'Il rullo a sfere sulla pelle', { s: '100vw' })}</div></section>
${seduta('Un’ora, in tre momenti', [['Si guarda', 'Dei sensori leggono la zona, così la pressione è quella giusta per te.'], ['Si lavora', 'Il rullo passa lento sulla zona scelta. È un massaggio deciso.'], ['Si respira', 'Ti rialzi con calma e decidete insieme se ha senso continuare.']])}
${prezzi('La prova', [['Corpo', '1 ora, invece di 130 €', '79 €', 'endo'], ['Viso', '1 ora, invece di 110 €', '69 €', 'endo']], 'Se prosegui, il prezzo resta quello della prova.')}
${poi('pressoterapia')}` };

P.pressoterapia = { t: 'Pressoterapia 3 in 1', d: 'Pressoterapia con infrarosso ed elettrostimolazione a Bergamo, 30 minuti. Prova gratuita con check-up del corpo.', c: `
${apre({ tono: 'sabbia', scena: 'pressoterapia', h1: 'Trenta minuti con i piedi per aria', p: 'Aria, calore e piccoli impulsi nello stesso gambale. Accendili e guarda.', foto: 'presso', alt: DI.pressoterapia[4],
  extra: `<div class="tasti" id="tre" role="group" aria-label="Accendi le tre funzioni"><button type="button" aria-pressed="true" data-t="L’aria gonfia il gambale a onde, dalla caviglia verso l’alto. È un abbraccio che sale.">Aria</button><button type="button" aria-pressed="false" data-t="L’infrarosso scalda piano. È la parte che ti fa chiudere gli occhi.">Calore</button><button type="button" aria-pressed="false" data-t="L’elettrostimolazione fa lavorare i muscoli mentre tu stai ferma.">Impulsi</button></div><p class="nota" id="tre-t" aria-live="polite">L’aria gonfia il gambale a onde, dalla caviglia verso l’alto. È un abbraccio che sale.</p>`, az: btn('prenota.html?t=presso', 'Prenota la prova gratuita') })}
${prezzi('Pacchetti per chi inizia', [['5 sedute', 'aria e infrarosso', '55 €', 'presso'], ['5 sedute complete', 'con elettrostimolazione', '65 €', 'presso'], ['7 sedute', 'aria e infrarosso', '75 €', 'presso'], ['7 sedute complete', 'con elettrostimolazione', '85 €', 'presso']], 'Per i nuovi clienti, una volta sola. La prima prova è gratuita e comprende il check-up del corpo.')}
<section class="onesta"><h2>Quando è meglio chiedere prima</h2><p>Se sei incinta, hai problemi di circolazione o segui una terapia, sentiamo prima il tuo medico. Ce lo dici tu, ma te lo chiediamo anche noi.</p></section>
${poi('laser')}` };

P.laser = { t: 'Epilazione laser a diodo', d: 'Laser a diodo 808 nm a Bergamo, con raffreddamento. Zone da 29 €, viso completo 75 €.', c: `
${apre({ tono: 'ghiaccio', h1: 'Ti diciamo subito quanto ci vuole', p: 'Laser a diodo 808 nm, con la punta fredda. Servono dai 12 ai 18 mesi: chi ti dice meno, non te la racconta giusta.', foto: 'laser', alt: DI.laser[4], az: btn('prenota.html?t=laser', 'Prenota una zona') })}
<section class="palco" style="--fondo:#d3e4e8"><div class="palco-testo"><h2>Diciotto mesi in un dito</h2>${scala('mesi', 'Tempo', 0, 18, 0, 'Oggi', '18 mesi')}<p class="nota" id="mesi-t" aria-live="polite"></p></div><div class="palco-scena" data-scena="laser">${img('laser', 'Il laser sulla pelle', { s: '100vw' })}</div><p class="palco-nota">Disegno semplificato. Il risultato cambia da persona a persona.</p></section>
${prezzi('Per zona', [['Zone piccole del viso', '', 'da 29 €', 'laser'], ['Viso completo', '', '75 €', 'laser'], ['Zone del corpo', '', 'da 29 €', 'laser']], 'Prezzo a seduta.')}
${seduta('Prima di venire', [['Rasoio, non ceretta', 'Il laser ha bisogno della radice. La ceretta la porta via.'], ['Niente sole recente', 'La pelle abbronzata aspetta il suo turno.'], ['Vieni e chiedi', 'Farmaci, nei, pelle sensibile: ne parliamo prima di accendere qualsiasi cosa.']])}
${poi('corpo')}` };

P.corpo = { t: 'Trattamenti corpo e massaggi', d: 'Massaggi, trattamenti riducenti e rassodanti, VGH Body Re-Shape a Bergamo.', c: `
${apre({ tono: 'petrolio', h1: 'Dove senti la giornata?', p: 'Schiena, gambe, fianchi. Dicci dove, e ti diciamo da cosa partire.', foto: 'corpo', alt: DI.corpo[4], az: btn('prenota.html?t=massaggio', 'Prenota un massaggio', 'pieno') })}
<section class="porte"><h2>Scegli la frase che ti somiglia</h2><div>${[['shiatsu', 'Ho la schiena tesa'], ['pressoterapia', 'Ho le gambe pesanti'], ['endospheres', 'Vorrei una pelle più compatta']].map(x => `<a href="${x[0]}.html"><span data-profondo="1">${img(DI[x[0]][2], '', { s: '(max-width:900px) 100vw, 33vw' })}</span><strong>${x[1]}</strong><small>Vai a ${DI[x[0]][1]}</small></a>`).join('')}</div></section>
${prezzi('Massaggi e trattamenti', [['Massaggio corpo', 'da 25 a 50 minuti', 'da 35 €', 'massaggio'], ['Massaggio anticellulite', 'da 25 a 50 minuti', 'da 35 €', 'massaggio'], ['VGH Body Re-Shape', '6 tecnologie, 8 zone del corpo', 'prova gratuita', 'massaggio'], ['Ceretta tradizionale', '', 'su richiesta', 'massaggio']])}
${voce('Alta professionalità, un’oretta e più di pieno e puro relax… posto molto pulito e confortevole. Pier è davvero un grande professionista.', 'Alessandro B.')}
${poi('shiatsu')}` };

P.shiatsu = { t: 'Shiatsu', d: 'Shiatsu a Bergamo da Laguna Blu: circa un’ora di pressioni lente, con vestiti comodi.', c: `
${apre({ tono: 'notte', scena: 'shiatsu', h1: 'Premi, aspetta, lascia andare', p: 'Tieni premuto sulla foto: lo shiatsu è tutto qui. Una pressione lenta, il tempo di un respiro.', foto: 'shiatsu', alt: DI.shiatsu[4], az: btn('prenota.html?t=shiatsu', 'Prenota shiatsu', 'pieno') })}
${seduta('Come si svolge', [['Resti vestita', 'Porta qualcosa di leggero, in cotone. Niente olio.'], ['Circa un’ora', 'Pollici, palmi e peso del corpo. Nessuna fretta.'], ['Il giorno dopo', 'C’è chi si sente leggera e chi ha solo sonno. Bevi, e vai piano.']])}
<section class="onesta"><h2>È benessere, non una cura</h2><p>Lo shiatsu non sostituisce il medico. Se hai un dolore che non passa, prima si va da lui.</p></section>
${poi('mani-piedi')}` };

const SM = [['Rosso vivo', '#c3122a'], ['Petrolio', '#0a4a50'], ['Corallo', '#ee7a62'], ['Rosa nudo', '#d9a398'], ['Bordeaux', '#5b0f22'], ['Lilla', '#a58fc4'], ['Notte', '#14203f'], ['Latte', '#efe6dc']];
P['mani-piedi'] = { t: 'Mani e piedi', d: 'Manicure, semipermanente, ricostruzione in gel e pedicure a Bergamo. Prova il colore online.', c: `
${apre({ tono: 'pietra', scena: 'unghie', h1: 'Provalo prima di metterlo', p: 'Tocca un colore. Quando trovi il tuo, lo segniamo nella prenotazione.', foto: 'mano', alt: DI['mani-piedi'][4],
  extra: `<div class="smalti" id="smalti" role="group" aria-label="Colori">${SM.map((s, i) => `<button type="button" data-c="${s[1]}" title="${s[0]}" aria-label="${s[0]}" aria-pressed="${!i}" style="--c:${s[1]}"></button>`).join('')}</div><p class="nota smalto" id="smalto-n" aria-live="polite">Rosso vivo</p>`, az: '<a class="btn scuro" id="smalto-l" href="prenota.html?t=mani&amp;colore=Rosso%20vivo">Prenota con questo colore</a>' })}
${prezzi('Piedi', [['Pedicure estetico', '35 minuti', '30 €', 'piedi'], ['Pedicure curativo', '45 minuti', '37 €', 'piedi'], ['Pedicure con rimozione del semipermanente', '', '26 €', 'piedi']])}
<section class="doppia gira"><div class="doppia-foto" data-profondo="1">${img('piedi', 'Pedicure su un piede appoggiato all’asciugamano')}</div><div class="doppia-testo"><h2>Mani: manicure, semipermanente, gel</h2><p>Anche la ricostruzione. I prodotti sono certificati senza TPO.</p>${btn('prenota.html?t=mani', 'Prenota le mani')}</div></section>
${poi('solarium')}` };

P.solarium = { t: 'Solarium', d: 'Solarium a Bergamo: lampada viso e corpo, scrub e preparazione graduale.', c: `
${apre({ tono: 'sole', scena: 'sole', h1: 'Il sole, un po’ alla volta', p: 'Sposta la luce da aprile a settembre.', foto: 'sole', alt: DI.solarium[4],
  extra: `<label class="scala" for="sole-c"><span>Mese</span><output id="sole-v" for="sole-c">Aprile</output><input type="range" id="sole-c" min="0" max="100" value="12"><span class="capi"><i>Aprile</i><i>Settembre</i></span></label><p class="nota" id="sole-t" aria-live="polite">Aprile. Uno scrub, poi le prime lampade: brevi, con minuti che crescono poco alla volta.</p>`, az: btn('prenota.html?t=sole', 'Prenota una lampada') })}
${prezzi('Lampade', [['Viso', 'bassa o alta pressione', 'da 6 €', 'sole'], ['Mezzo busto', '', 'su richiesta', 'sole'], ['Corpo intero', '', 'su richiesta', 'sole']])}
<section class="onesta"><h2>Le regole che non saltiamo</h2><p>I raggi UV fanno invecchiare la pelle e aumentano il rischio di tumori cutanei. Per questo i minuti li decidiamo in base alla tua pelle, sempre con gli occhialini. Vietato ai minorenni e in gravidanza.</p></section>
${poi('viso')}` };

P['check-up'] = { t: 'Check-up viso gratuito', d: 'Analisi del viso in 3D, 15 minuti, sempre gratuita. Laguna Blu, Bergamo.', c: `
${apre({ tono: 'notte', scena: 'checkup', h1: 'Quindici minuti per capirsi', p: 'Una foto del viso in 3D, cinque letture. Provane una.', foto: 'viso2', alt: 'Il viso di una donna, letto in rilievo',
  extra: `<div class="tasti" id="analisi" role="group" aria-label="Scegli la lettura">${[['Idratazione', 'Dove la pelle ha sete. Le zone scure bevono meno.'], ['Sebo', 'Dove la pelle lucida. Serve a scegliere la crema, non a toglierla.'], ['Pori', 'Quanto sono visibili, e dove. Naso e guance non sono mai uguali.'], ['Macchie', 'Il colore, zona per zona. Se una non ti convince, falla vedere al dermatologo.'], ['Rughe', 'Le linee, senza giudizi. Alcune arrivano dal ridere.']].map((x, i) => `<button type="button" aria-pressed="${!i}" data-t="${x[1]}">${x[0]}</button>`).join('')}</div><p class="nota" id="analisi-t" aria-live="polite">Dove la pelle ha sete. Le zone scure bevono meno.</p>`, az: btn('prenota.html?t=checkup', 'Prenota il check-up gratuito', 'pieno') })}
${seduta('Cosa succede', [['Arrivi senza trucco', 'Così la lettura è più precisa.'], ['Guardi con noi', 'La tua pelle appare in 3D. Vedi quello che vediamo noi.'], ['Decidi a casa', 'Esci con un consiglio, non con un conto.']])}
<section class="onesta"><h2>Dimostrazione, non diagnosi</h2><p>Quella che vedi qui sopra è una simulazione su una foto. Il vero check-up si fa al centro, e non sostituisce una visita dal dermatologo.</p></section>
${poi('viso')}` };

P.prodotti = { t: 'Prodotti per casa', d: 'La fitocosmesi Vagheggi da Laguna Blu a Bergamo.', c: `
${apre({ tono: 'petrolio', h1: 'Un po’ di laguna, anche a casa', p: 'Usiamo e vendiamo Vagheggi: cosmetici con ingredienti vegetali, fatti in Italia dal 1975.', foto: 'prodotti', alt: 'Flaconi e crema su una pietra con foglie e petali', az: btn(WA, 'Chiedi un consiglio su WhatsApp', 'pieno') })}
<section class="erbe"><h2>Da dove arrivano</h2><ul><li><strong>Lavanda</strong><span>Alta Provenza</span></li><li><strong>Agrumi</strong><span>Sicilia</span></li></ul><p>Non serve un armadietto pieno. Dopo il check-up ti diciamo le due cose che contano per la tua pelle.</p>${btn('check-up.html', 'Fai il check-up gratuito', 'bordo')}</section>
${voce('Un centro estetico dove la professionalità é al top. Eccellenti i prodotti della linea Vagheggi. GRAZIE', 'Daniela Z.')}
${poi('viso')}` };

P.offerte = { t: 'Offerte per chi inizia', d: 'Pressoterapia da 55 €, prova Endospheres da 69 €, check-up viso gratuito a Bergamo.', c: `
<section class="scritta acqua"><h1>La prima volta costa meno</h1><p>Una volta sola, per i nuovi clienti. Poi, se torni, sarà perché ti sei trovata bene.</p></section>
<section class="gratis"><h2>Gratis, davvero</h2><ul><li><a href="check-up.html"><strong>Check-up del viso</strong><span>15 minuti, in 3D</span></a></li><li><a href="pressoterapia.html"><strong>Prova pressoterapia</strong><span>con check-up del corpo</span></a></li><li><a href="corpo.html"><strong>Prova Body Re-Shape</strong><span>8 zone del corpo</span></a></li></ul></section>
${prezzi('Endospheres, la prova', [['Corpo', '1 ora, invece di 130 €', '79 €', 'endo'], ['Viso', '1 ora, invece di 110 €', '69 €', 'endo']], 'Se prosegui, il prezzo resta questo.')}
${prezzi('Pressoterapia, i pacchetti', [['5 sedute', 'aria e infrarosso', '55 €', 'presso'], ['5 sedute complete', 'con elettrostimolazione', '65 €', 'presso'], ['7 sedute', 'aria e infrarosso', '75 €', 'presso'], ['7 sedute complete', 'con elettrostimolazione', '85 €', 'presso']])}
${poi('endospheres')}` };

P.regala = { t: 'Regala un trattamento', d: 'Buono regalo di Laguna Blu, Bergamo: scegli, scrivi il biglietto e aprilo.', c: `
<section class="regalo"><div class="regalo-scena"><canvas id="scatola" aria-hidden="true"></canvas><img id="scatola-foto" src="foto/regalo.webp" srcset="foto/regalo-p.webp 800w, foto/regalo.webp 1600w" sizes="(max-width:900px) 100vw, 55vw" width="1600" height="1993" fetchpriority="high" alt="Scatola regalo color petrolio con nastro corallo"></div>
<div class="regalo-testo"><h1>Un’ora di laguna, in una scatola</h1><p>Scrivi il biglietto e apri: è quello che vedrà chi lo riceve.</p>
<form id="buono"><fieldset><legend>Cosa regali</legend><div class="scelte">${[['Viso alla vitamina C', 'Trattamento viso alla vitamina C', 70], ['Pedicure curativo', 'Pedicure curativo', 37], ['Endospheres viso', 'Endospheres viso', 110]].map((x, i) => `<label><input type="radio" name="v" value="${x[1]}|${x[2]}"${i ? '' : ' checked'}><span>${x[0]}<b>${x[2]} €</b></span></label>`).join('')}</div></fieldset>
<div class="campi"><label>Per chi è<input name="a" maxlength="22" autocomplete="off" placeholder="Il suo nome"></label><label>Da parte di<input name="d" maxlength="22" autocomplete="off" placeholder="Il tuo nome"></label></div>
<label>Biglietto<input name="t" maxlength="60" autocomplete="off" value="Un’ora tutta tua, senza telefono"></label>
<div class="fila"><button class="btn scuro" type="button" id="apri">Apri la scatola</button><button class="btn bordo" type="button" id="scarica">Scarica il buono di prova</button></div></form></div></section>
${seduta('Nel sito vero funziona così', [['Paghi online', 'Con la carta, anche a mezzanotte del giorno prima.'], ['Arriva subito', 'Il buono con il tuo biglietto, da stampare o mandare.'], ['Prenota chi lo riceve', 'Sceglie giorno e ora da sola.']])}` };

P.prenota = { t: 'Prenota', d: 'Prenota online da Laguna Blu, Via Monte Cornagera 3, Bergamo.', c: `
<section class="prenota"><div class="pren-testo"><h1>Prenota la tua ora</h1><p>Anche alle undici di sera, dal divano. Se preferisci la voce, chiama lo <a href="${TELH}">${TEL}</a>.</p></div><div id="agenda" class="agenda" aria-live="polite"><noscript>Per prenotare chiama lo ${TEL}.</noscript></div></section>` };

const OR = [['1', 'Lunedì', '13:00 – 19:30'], ['2', 'Martedì', '9:30 – 19:30'], ['3', 'Mercoledì', '9:30 – 19:30'], ['4', 'Giovedì', '9:30 – 19:30'], ['5', 'Venerdì', '9:30 – 19:30'], ['6', 'Sabato', '9:30 – 18:30'], ['0', 'Domenica', 'Chiuso']];
P.contatti = { t: 'Contatti e orari', d: 'Laguna Blu, Via Monte Cornagera 3, Bergamo. Telefono 035 220625, WhatsApp 393 936 0713.', c: `
<section class="dove"><div><h1>Via Monte Cornagera&nbsp;3, Bergamo</h1><p class="adesso" id="adesso">Aperto dal lunedì al sabato</p><div class="fila">${btn(MAPPA, 'Portami lì')}${btn(TELH, 'Chiama ' + TEL, 'bordo')}${btn(WA, 'Scrivi su WhatsApp', 'bordo')}</div></div>
<table id="orari"><caption>Orari</caption><tbody>${OR.map(o => `<tr data-g="${o[0]}"><th scope="row">${o[1]}</th><td>${o[2]}</td></tr>`).join('')}</tbody></table></section>
<section class="insieme" data-profondo=".75">${img('s3', 'Una donna esce sorridente da un portone, la sera', { s: '100vw', p: '30 40' })}<div><h2>Ci vediamo in laguna</h2>${btn('prenota.html', 'Prenota la tua ora', 'pieno')}</div></section>` };

/* ---- scrittura ---- */
const LD = { '@context': 'https://schema.org', '@type': 'BeautySalon', name: 'Centro Estetico Laguna Blu', address: { '@type': 'PostalAddress', streetAddress: 'Via Monte Cornagera 3', postalCode: '24125', addressLocality: 'Bergamo', addressRegion: 'BG', addressCountry: 'IT' }, telephone: '+39035220625', openingHours: ['Mo 13:00-19:30', 'Tu-Fr 09:30-19:30', 'Sa 09:30-18:30'] };
for (const id in P) {
  const p = P[id], url = BASE + (id === 'index' ? '' : id + '.html'), tit = id === 'index' ? p.t : p.t + ' | Laguna Blu Bergamo';
  const tre = /data-scena|data-profondo|id="scatola"|id="acqua"/.test(p.c);
  fs.writeFileSync(path.join(DIR, id + '.html'), `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${tit}</title><meta name="description" content="${p.d}">
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0a4a50"><link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="it_IT"><meta property="og:title" content="${id === 'index' ? 'Laguna Blu: ecco come potrebbe essere il vostro sito' : tit}"><meta property="og:description" content="${p.d}"><meta property="og:url" content="${url}"><meta property="og:image" content="${BASE}og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%230a4a50'/%3E%3Cpath d='M6 14q5-5 10 0t10 0M6 21q5-5 10 0t10 0' fill='none' stroke='%23bfeeea' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="preload" href="/anteprima/fonts/GildaDisplay-ed3d61.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/anteprima/fonts/Figtree-202cfb.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="sito.css?v=${V}">
<script type="application/ld+json">${JSON.stringify(LD)}</script></head>
<body class="${p.cl || 'interna'}">${testata(id)}
<main id="contenuto">${p.c}
</main>
${piede}
<script src="sito.js?v=${V}" defer></script>${tre ? `<script src="/assets/vendor/three.min.js" defer></script><script src="scene.js?v=${V}" defer></script>` : ''}
</body></html>
`);
}
console.log(Object.keys(P).length + ' pagine scritte');
