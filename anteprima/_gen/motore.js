/* Genera i siti 3D a più pagine. Uso: node anteprima/_gen/motore.js [slug…]
   Dati di base in siti/*.js, regia di ogni sito in regia.js, tipi di servizio in tipi.js, foto in foto.json e foto-testi.js. */
const fs = require('fs'), path = require('path'), cry = require('crypto');
const QUI = __dirname, ANT = path.join(QUI, '..'), LBS = '/anteprima/centro-estetico-laguna-blu-c2b7c4/foto/';
const TIPI = require('./tipi.js'), TESTI = require('./foto-testi.js'), DIM = require('./foto.json'), FONTS = require('./fonts.json');
Object.assign(FONTS, { 'Bodoni Moda': FONTS['Bodoni Moda'] || [{ w: '400 900', f: 'BodoniModa-25f68cb7.woff2' }], 'DM Sans': FONTS['DM Sans'] || [{ w: '300 800', f: 'DMSans-8ca1b7f2.woff2' }], Syne: FONTS.Syne || [{ w: '400 800', f: 'Syne-1a8bc927.woff2' }] });
const DATI = ['a', 'b', 'c', 'd', 'e', 'f'].flatMap(f => { const m = require('./siti/' + f + '.js'); return Array.isArray(m) ? m : Object.values(m).flat(); });
const REGIA = require('./regia.js');
const PRI = require('./priorita.js');
Object.assign(PRI, require('./altri.js')(DATI, REGIA));
DATI.forEach(s => { const p = PRI[s.slug]; if (!p) return; Object.assign(s, { perche: s.perche }, p.dati, { X: p }); REGIA[s.slug] = p.regia; });
let MIS = {}; try { MIS = require('./misure.json'); } catch (e) { }
const LB = { acqua: [2560, 1440, 1280], amiche: [2400, 1350, 1200], s1: [2400, 1348, 1200], s2: [2400, 1348, 1200], s3: [2400, 1348, 1200] };
const LBN = /^(acqua|amiche|viso2?|laser|corpo|piedi|endo|presso|mano|sole|shiatsu|prodotti|regalo|aperta|s[123])$/;
const E = t => String(t).replace(/&(?!\w+;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;').replace(/'/g, '’');
const A = o => JSON.stringify(o).replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/</g, '&lt;');
const V = f => cry.createHash('md5').update(fs.readFileSync(path.join(ANT, 'motore', f))).digest('hex').slice(0, 7);
const slugga = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, 'e').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const base = n => (LBN.test(n) ? LBS : '/anteprima/foto/') + n;
const dim = n => LBN.test(n) ? LB[n] || [1600, 1993, 800] : DIM[n] || (() => { throw new Error('foto? ' + n); })();
function img(n, o = {}) {
  const [w, h, p, g] = dim(n), t = TESTI[n] || (() => { throw new Error('testo foto? ' + n); })(), f = o.p || t.p;
  return `<img data-z="${n}" data-p="${f}"${o.pm ? ` data-pm="${o.pm}"` : ''} style="object-position:${f.split(' ').map(x => x + '%').join(' ')}${o.pm ? `;--pm:${o.pm.replace(/(\d+)/g, '$1%')}` : ''}" src="${base(n)}.webp" srcset="${base(n)}-p.webp ${p}w, ${base(n)}.webp ${w}w${g ? `, ${base(n)}-g.webp ${g}w` : ''}" sizes="${o.s || '(max-width:900px) 100vw, 55vw'}" width="${w}" height="${h}" ${o.su ? 'fetchpriority="high"' : 'loading="lazy"'} alt="${o.muta ? '' : E(t.a)}">`;
}
const btn = (h, t, c = 'scuro') => `<a class="btn ${c}" href="${h}"${/^https/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
/* colori */
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = a => '#' + a.map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
const mix = (a, b, k) => hex(rgb(a).map((x, i) => x * (1 - k) + rgb(b)[i] * k));
const lum = h => { const [r, g, b] = rgb(h).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
/* misure dei caratteri: larghezza in em */
const largo = (s, t) => { const m = MIS[s.font[0] + '|' + (s.v.pd || 400)]; const ls = parseFloat(s.v.ls || '-.02') || 0; return [...t].reduce((a, c) => a + (m ? m[c] ?? m.n : .55) + ls, 0); };
const parola = (s, t) => Math.max(...t.replace(/&\w+;/g, ' ').split(/\s+/).map(w => largo(s, w)));
const ST = {
  orari: ['Ore libere', 'barre'], attesa: ['Lista d’attesa', 'barre'], tessera: ['Tessera', 'carta'], quiz: ['Da dove parto?', 'ventaglio'], unghie: ['Prova lo smalto', 'unghia'], richiamo: ['Promemoria', 'calendario'], scorta: ['I tuoi prodotti', 'flacone'], scheda: ['La tua scheda', 'carta'], percorso: ['Il percorso', 'calendario'], buono: ['Regala', 'carta'], amica: ['Porta un’amica', 'carta'], evento: ['Il tuo evento', 'calendario'], fototipo: ['Controllo sole', 'lampada'], cabine: ['Postazioni', 'barre'], tempo: ['Quanto tempo hai?', 'clessidra'], sguardo: ['Prova lo sguardo', 'ciglia'], componi: ['Componi', 'torre'], massaggio: ['Il tuo massaggio', 'premi'], anno: ['Le stagioni', 'calendario'], coppia: ['In due', 'carta'], armocromia: ['I tuoi colori', 'drappo'], tinta: ['Prova il colore', 'capelli'], posti: ['Day Spa', 'calendario']
};
/* stato iniziale della scena in prima pagina, prima che si tocchi lo strumento */
/* scene costruite su una fotografia precisa, e scene con oggetti davanti a una foto */
const FS = { lampada: 'lettino', laser: 'pelo', capelli: 'cap-l', unghia: 'ung-q', ciglia: 'occ-0', flacone: 'flac-1', drappo: 'drappo' }, SF = /^(carta|calendario|torre|ventaglio|barre|clessidra)$/;
function statoCasa(s) {
  const t = s.tool.t, c = s.tool.cfg || {}, v = i => { const x = (c.voci || [])[i]; return Array.isArray(x) ? x[0] : x; };
  const bar = n => Array.from({ length: n }, (_, i) => [[.4, 1.2, .8, 1.6, .55][(i * 7 + (i / 5 | 0) * 3) % 5], i % 5 === 3 ? 1 : 0, 0]);
  return {
    orari: { barre: bar(25) }, attesa: { barre: bar(25) }, cabine: { barre: [[1.6, 0, 0], [.6, 1, 0], [1.2, 1, 0], [.35, 1, 0]] },
    tessera: { carta: { t: '', buchi: [10, 6], r: ['Restano 4 sedute'] }, gira: 0 }, buono: { carta: { t: v(0) || '', r: ['Per chi vuoi tu'], p: 'Buono di prova' }, gira: 0 }, amica: { carta: { t: 'Porta un’amica', r: ['Un regalo per te e uno per lei'], p: 'Invito di prova' }, gira: 0 },
    scheda: { carta: { t: c.titolo || 'La tua scheda', r: (Array.isArray(c.dom) ? c.dom : []).map(d => d[3] || d[0]).slice(0, 4) }, gira: 0 }, coppia: { carta: { t: 'Stessa ora, in due', r: c.chi || [] }, gira: 0 },
    richiamo: { date: [['4', 'mar', 'Ultima volta', 0], ['8', 'apr', 'Messaggio', 0], ['13', 'apr', 'Torna', 1]] }, percorso: { date: [['10', 'gen', 'Seduta 1', 1], ['31', 'gen', 'Seduta 2', 0], ['21', 'feb', 'Seduta 3', 0], ['14', 'mar', 'Seduta 4', 1]] },
    evento: { date: [['30', 'giorni', 'Prova', 0], ['7', 'giorni', 'Colore', 0], ['2', 'giorni', 'Mani', 0], ['0', 'giorni', c.fine || 'Il giorno', 1]] }, anno: { date: [['3', 'mar', 'Viso', 1], ['4', 'apr', 'pausa', 0], ['5', 'mag', 'Gambe', 1], ['6', 'giu', 'pausa', 0], ['7', 'lug', 'Piedi', 1]] },
    scorta: { flacone: [.55, String(v(0) || '').slice(0, 24)] }, quiz: { ventaglio: { a: 1 } }, armocromia: { ventaglio: { a: 1 } }, tempo: { minuti: 60 }, componi: { torre: (c.voci || []).slice(0, 3).map((x, i) => [x[0], x[1], i]) }, sguardo: { occhi: [1, 1, '#3a2418'] }, fototipo: { lampada: .7 }, posti: { date: [['27', 'gen', 'Completo', 0], ['24', 'feb', '3 posti', 1], ['31', 'mar', '5 posti', 0]] }
  }[t];
}
const scala = (id, c) => `<label class="scala" for="${id}"><span>${c[0]}</span><output id="${id}-v" for="${id}"></output><input type="range" id="${id}" min="${c[1]}" max="${c[2]}" value="${c[3]}"><span class="capi"><i>${c[4]}</i><i>${c[5]}</i></span></label>`;
const ANALISI = [['Idratazione', 'Dove la pelle ha sete. Le zone scure bevono meno.'], ['Sebo', 'Dove la pelle lucida. Serve a scegliere la crema, non a toglierla.'], ['Pori', 'Quanto sono visibili, e dove. Naso e guance non sono mai uguali.'], ['Macchie', 'Il colore, zona per zona. Se una non ti convince, falla vedere al dermatologo.'], ['Rughe', 'Le linee, senza giudizi. Alcune arrivano dal ridere.']];

function sito(s, ix) {
  const R = REGIA[s.slug]; if (!R) return 0;
  s.prov = s.prov || (/Bergamo|Stezzano|Zogno|Seriate|Zanica/.test(s.citta) ? 'BG' : 'BS'); const DIR = path.join(process.env.FUORI || ANT, s.slug), BASE = `https://jmnextweb.it/anteprima/${s.slug}/`, logo = s.logo || s.nome;
  const hair = /arrucch|hair/i.test(s.tipo + s.nome), nail = /nail|unghie/i.test(s.tipo + s.nome), PS = R.nomi || (hair ? ['Il salone', 'Servizi'] : nail ? ['Il salone', 'Unghie'] : [/studio/i.test(s.tipo) ? 'Lo studio' : /istituto/i.test(s.tipo) ? 'L’istituto' : /atelier/i.test(s.tipo) ? 'L’atelier' : 'Il centro', /solari|abbronz/i.test(s.tipo) ? 'Servizi' : 'Trattamenti']);
  const PC = slugga(PS[0].replace('’', '-')), PE = slugga(PS[1]), TT = s.tool.t, [TN, TSC] = ST[TT], PT = slugga(TN);
  /* servizi */
  const usati = new Set([PC, PE, PT, 'index', 'domande', 'prenota', 'contatti']);
  const SV = s.servizi.map((x, i) => {
    const [tipo, foto, pr] = R.s[i].split(' '), Q = s.X && s.X.S[i], T = Q ? { ...TIPI[tipo], ...Q.X } : TIPI[tipo]; if (!TIPI[tipo]) throw new Error(s.slug + ' tipo ' + tipo);
    let id = slugga(x[0]); if (usati.has(id)) id += '-2'; usati.add(id);
    let p = pr != null ? +pr : -1; if (pr == null) for (const k of (slugga(x[0]).split('-').filter(z => z.length > 4).join('|') + '|' + T.ch).split('|')) { if (!k) continue; p = s.pren.findIndex(q => q[0].toLowerCase().includes(k)); if (p >= 0) break; }
    return { id, n: x[0], d: x[1], tipo, T, foto, Q, p: p >= 0 ? s.pren[p] : null };
  });
  const XP = s.X ? s.X.P.map(p => { const id = slugga(p.n); if (usati.has(id)) throw new Error('pagina doppia ' + id); usati.add(id); return { id, ...p }; }) : [], FR = (s.X && s.X.frasi) || {};
  const PK = s.pren.map(q => slugga(q[0])), link = v => v.p ? `prenota.html?t=${PK[s.pren.indexOf(v.p)]}` : 'prenota.html';
  const c = s.col, carta = c.card || '#ffffff'; let tenue = mix(c.ink, c.bg, .32), k0 = .32; while (Math.min(cr(tenue, c.bg), cr(tenue, carta), cr(tenue, c.alt)) < 4.6 && k0 > 0) { k0 -= .04; tenue = mix(c.ink, c.bg, Math.max(0, k0)); }
  const F = f => (FONTS[f] || (() => { throw new Error('font ' + f); })()).map(x => `@font-face{font-family:"${f}";src:url(/anteprima/fonts/${x.f}) format("woff2");font-weight:${x.w};font-display:swap}`).join('');
  const kM = MIS[s.font[0] + '|' + (s.v.pd || 400)], k = kM ? Math.max(.66, Math.min(1.22, .47 / ([...'una pelle che ti somiglia'].reduce((a, q) => a + (kM[q] ?? .5), 0) / 25))) : 1;
  const [ri, rf] = R.r || [10, 4];
  const css = `${[...new Set(s.font)].map(F).join('')}
:root{--notte:${c.ink};--petrolio:${c.acc};--su:${c.on};--acqua:${c.alt};--pietra:${c.bg};--carta:${carta};--testo:${c.ink};--tenue:${tenue};--chiaro:${mix(carta, '#ffffff', .5)};--fd:"${s.font[0]}",Georgia,serif;--fb:"${s.font[1]}",system-ui,sans-serif;--pd:${s.v.pd || 400};--k:${k.toFixed(3)};--ls:${s.v.ls || '-.02em'};--rb:${R.rb || '99px'};--ri:${ri}px;--rf:${rf}px;--n:${SV.length};--wn:${largo(s, logo).toFixed(2)};${cr(c.acc, c.ink) < 2.2 ? '--corallo:' + mix(c.acc, '#ffffff', .5) : '--corallo:' + c.acc}}${R.css || ''}
`;
  fs.writeFileSync(path.join(DIR, 'tema.css'), css); const VT = cry.createHash('md5').update(css).digest('hex').slice(0, 7);
  const h = (t, x = '') => ` style="--w:${parola(s, t).toFixed(2)};--wt:${largo(s, t).toFixed(1)}${x}"`, H1 = t => `<h1${h(E(t))}>${E(t)}</h1>`, H2 = t => `<h2${h(E(t))}>${E(t)}</h2>`;
  const via = pick => pick[ix % pick.length];
  const telH = s.tel ? 'tel:+39' + s.tel.replace(/\D/g, '') : 'contatti.html', chiama = c => s.tel ? btn(telH, 'Chiama ' + s.tel, c) : '', cel = s.wa !== undefined ? s.wa : [s.tel, s.tel2].filter(Boolean).find(t => /^3/.test(t)), WA = cel && 'https://wa.me/39' + cel.replace(/\D/g, '');
  const MAPPA = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(`${s.nome} ${s.ind} ${s.citta}`), citta = s.citta.replace(/ \(.*/, '');
  const inA = 'a ' + citta;
  /* pezzi */
  const testata = id => {
    const q = x => x === id ? ' aria-current="page"' : '';
    return `<a class="salta" href="#contenuto">Vai ai contenuti</a>
<p class="avviso">${s.X && s.X.PR ? `Anteprima non ufficiale di <a href="https://jmnextweb.it">JM NextWeb</a>. <a href="${s.X.PR.id}.html"${q(s.X.PR.id)}>La proposta per voi</a>` : 'Anteprima non ufficiale di <a href="https://jmnextweb.it">JM NextWeb</a>, <a href="tel:+393384424011">338 442 4011</a>'}</p>
<header class="testa" id="testa"><div class="riga"><a class="logo" href="index.html"${q('index')}>${E(logo)}</a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Pagine"><a href="${PC}.html"${q(PC)}>${PS[0]}</a>
<div class="tendina"><button type="button" id="apri-tr" aria-expanded="false" aria-controls="pannello">${PS[1]}</button>
<div class="pannello" id="pannello"><ul>${SV.map(v => `<li><a href="${v.id}.html"${q(v.id)}>${img(v.foto, { s: '200px', muta: 1 })}<span>${E(v.n)}</span></a></li>`).join('')}</ul><p><a href="${PE}.html"${q(PE)}>Vedi tutto, con le durate</a><a href="domande.html"${q('domande')}>Domande</a></p></div></div>
<a href="${PT}.html"${q(PT)}>${TN}</a>
${XP.filter(p => p.nav).map(p => `<a href="${p.id}.html"${q(p.id)}>${E(p.n)}</a>\n`).join('')}<a href="contatti.html"${q('contatti')}>Contatti</a>
<a class="nav-pren" href="prenota.html"${q('prenota')}>Prenota</a></nav></div></header>`;
  };
  const piede = id => `<footer class="piede"><div class="piede-su"><div><p class="logo">${E(logo)}</p><p>${E(s.ind)}<br>${E(s.citta)} (${s.prov})</p><p>${s.tel ? `<a href="${telH}">${s.tel}</a>` : 'Telefono da inserire con il salone'}${WA ? `<br><a href="${WA}" target="_blank" rel="noopener">WhatsApp ${cel}</a>` : ''}</p></div>
<nav aria-label="${PS[1]}"><h2>${PS[1]}</h2>${SV.map(v => `<a href="${v.id}.html">${E(v.n)}</a>`).join('')}</nav>
<nav aria-label="Altre pagine"><h2>Scopri</h2><a href="${PC}.html">${PS[0]}</a>${XP.map(p => `<a href="${p.id}.html">${E(p.n)}</a>`).join('')}<a href="${PT}.html">${TN}</a><a href="domande.html">Domande</a><a href="contatti.html">Contatti</a><a href="prenota.html">Prenota</a></nav></div>
<div class="jm"><p>${id === PT && s.perche ? `<strong>${E(s.perche[0])}.</strong> ${E(s.perche[1])}` : 'Questo sito può diventare vostro. Mettiamo foto, prezzi e orari veri e colleghiamo la vostra agenda.'}</p>${s.X && s.X.PR && id !== s.X.PR.id ? btn(s.X.PR.id + '.html', 'Leggi la proposta per voi', 'pieno') : btn('tel:+393384424011', 'Chiamateci: 338 442 4011', 'pieno')}
<small>Proposta di Jessica e Michele, JM NextWeb, Brescia, fatta con dati pubblici: non è il sito ufficiale di ${E(s.nome)}. Le foto sono illustrative, non ritraggono il locale, lo staff o le clienti. Testi, durate e prenotazione sono dimostrativi: li confermiamo con voi prima di andare online.${s.fonte ? ' ' + E(s.fonte) : ''}</small></div></footer>
<nav class="fisso" aria-label="Azioni rapide"><a href="${telH}">${s.tel ? 'Chiama' : 'Dove siamo'}</a><a href="${PE}.html">${PS[1]}</a><a href="prenota.html">Prenota</a></nav>`;
  const apre = o => `<section class="apre ${o.tono || 'pietra'}"><div class="apre-testo">${H1(o.h1)}<p>${o.p}</p>${o.extra || ''}<div class="fila">${o.az}</div></div>
<div class="apre-foto" ${o.scena || 'data-profondo="1"'}>${img(o.foto, { su: 1 })}</div></section>`;
  const palco = o => `<section class="palco ${o.cl || ''}" style="--fondo:var(--${o.fondo || 'acqua'})"><div class="palco-testo">${H2(o.h2)}${o.x}</div><div class="palco-scena oggetto${SF.test((o.scena.match(/data-scena="(\w+)/) || [])[1]) ? ' su-foto' : ''}" ${o.scena}>${img(o.foto)}</div>${o.nota ? `<p class="palco-nota">${o.nota}</p>` : ''}</section>`;
  const seduta = (t, L) => `<section class="seduta">${H2(t)}<ol>${L.map(x => `<li><h3>${E(x[0])}</h3><p>${E(x[1])}</p></li>`).join('')}</ol></section>`;
  const poi = v => `<a class="poi" href="${v.id}.html"><span class="poi-foto" data-profondo=".8">${img(v.foto, { s: '100vw', muta: 1 })}</span><span class="poi-testo"><small>Continua con</small><strong${h(v.n)}>${E(v.n)}</strong><span>${E(v.d)}</span></span></a>`;
  const onesta = o => `<section class="onesta">${H2(o[0])}<p>${E(o[1])}</p></section>`;
  const durate = () => `<section class="prezzi"><div>${H2(FR.tempo || 'Quanto tempo serve')}<p>${E(FR.prezzi || 'I prezzi li inseriamo con voi, voce per voce.')}</p></div><ul>${s.pren.map((q, i) => `<li><a href="prenota.html?t=${PK[i]}"><span>${E(q[0])}</span><b>${E(q[1].replace(/ minuti/, ' min'))}</b></a></li>`).join('')}</ul></section>`;
  /* blocchi delle pagine in più */
  const mappa = q => 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(q), tel39 = t => 'tel:+39' + t.replace(/\D/g, '');
  const listino = (t, p, V) => `<section class="prezzi listino"><div>${H2(t)}${p.map(x => `<p>${E(x)}</p>`).join('')}</div><ul>${V.map(v => `<li><span>${E(v[0])}</span>${v[1] ? `<b>${E(v[1])}</b>` : ''}</li>`).join('')}</ul></section>`;
  const lk = (l, c = 'bordo') => l ? btn((/^(https|tel)/.test(l[0]) ? l[0] : l[0] + '.html'), E(l[1]), c) : '';
  let gira = 0;
  const blocco = b => {
    const pp = b.p.map(x => `<p>${E(x)}</p>`).join('');
    if (b.k === 'testo') return `<section class="chi racconto">${H2(b.t)}<div>${pp}${lk(b.l)}</div></section>`;
    if (b.k === 'foto') return `<section class="doppia${gira++ % 2 ? ' gira' : ''}"><div class="doppia-foto" data-profondo="1">${img(b.arg[0])}</div><div class="doppia-testo">${H2(b.t)}${pp}${lk(b.l, 'scuro')}</div></section>`;
    if (b.k === 'griglia') return `<section class="griglia-voci">${H2(b.t)}${pp}<ul class="q${b.v.length}">${b.v.map(v => `<li><h3>${E(v[0])}</h3><p>${E(v[1])}</p></li>`).join('')}</ul></section>`;
    if (b.k === 'tappe') return `<section class="tappe">${H2(b.t)}<ol>${b.v.map(v => `<li><b>${E(v[0])}</b><p>${E(v[1])}</p></li>`).join('')}</ol></section>`;
    if (b.k === 'listino') return listino(b.t, b.p, b.v);
    if (b.k === 'frase') return `<section class="frase-grande"><p>${E(b.t)}</p>${b.p[0] ? `<small>${b.l ? `<a href="${b.l[0].replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${E(b.p[0])}</a>` : E(b.p[0])}</small>` : ''}</section>`;
    if (b.k === 'trio') return `<section class="trio">${b.arg.map(f => `<div data-profondo=".8">${img(f, { s: '(max-width:900px) 100vw, 33vw' })}</div>`).join('')}</section>`;
    if (b.k === 'date') return palco({ h2: b.t, x: pp, scena: `data-scena="calendario" data-stato='${A({ date: b.v.map((v, i) => [...v[0].split(' '), v[1], i === b.v.length - 1 ? 1 : 0]).map(d => [d[0], d[1], d[d.length - 2], d[d.length - 1]]) })}'`, foto: b.arg[0], nota: 'Esempio: le date vere si fissano insieme.' });
    if (b.k === 'sedi') return `<section class="sedi">${H2(b.t)}<ul>${b.v.map(v => `<li><h3>${E(v[0])}</h3><p>${E(v[1])}</p>${v[3] ? `<p>${E(v[3])}</p>` : ''}<div class="fila">${btn(mappa(s.nome + ' ' + v[1]), 'Apri la mappa')}${v[2].split('/').map(t => btn(tel39(t), 'Chiama ' + t.trim(), 'bordo')).join('')}</div></li>`).join('')}</ul></section>`;
    if (b.k === 'strumento') { const z = s.X.strumenti[b.arg[0]]; return `<section class="prova-st${gira++ % 2 ? ' tono' : ''}"><div>${H2(b.t)}${pp}</div><div class="st" data-strumento="${z.t}" data-cfg='${A(z.cfg)}'></div></section>`; }
    if (b.k === 'prove') return `<section class="sedi prove">${H2(b.t)}${pp}<ul class="q${b.v.length}">${b.v.map(v => { const l = v[2].split('|').map(x => x.trim()); return `<li><h3>${E(v[0])}</h3><p>${E(v[1])}</p><div class="fila">${btn(l[0], E(l[1]), 'bordo')}</div></li>`; }).join('')}</ul></section>`;
    throw new Error('blocco ' + b.k);
  };
  /* scelta dei servizi in prima pagina */
  const scegli = (() => {
    const t = R.scegli || via(['Da dove vuoi cominciare?', 'Di cosa hai voglia?', 'Scegli e guarda da vicino', 'Cosa ti serve oggi?']);
    const li = (v, f) => f(v);
    if (R.m === 'anello') return `<section class="anello"><div class="anello-cima">${H2(t)}</div><div class="anello-scena" data-scena="anello"></div>
<div class="anello-sotto"><button type="button" id="anello-p" aria-label="Precedente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div aria-live="polite"><p id="anello-n"></p><p id="anello-d"></p><a class="btn pieno" id="anello-l" href="${PE}.html">Vedi tutto</a></div><button type="button" id="anello-s" aria-label="Successivo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
<ul id="anello-lista">${SV.map(v => `<li><a href="${v.id}.html" data-f="${v.foto}" data-n="${E(v.n)}" data-d="${E(v.d)}">${img(v.foto, { s: '25vw', muta: 1 })}<span>${E(v.n)}</span></a></li>`).join('')}</ul></section>`;
    if (R.m === 'striscia') return `<section class="striscia">${H2(t)}<ul tabindex="0" aria-label="${PS[1]}">${SV.map(v => `<li><a href="${v.id}.html"><span>${img(v.foto, { s: '350px', muta: 1 })}</span><strong>${E(v.n)}</strong><small>${E(v.d)}</small></a></li>`).join('')}</ul></section>`;
    if (R.m === 'menu') return `<section class="menu-lista ${R.mt || ''}"><div>${H2(t)}<ul>${SV.map(v => `<li><a href="${v.id}.html" data-foto="${v.foto}">${E(v.n)}</a></li>`).join('')}</ul></div><div class="tratt-foto" data-profondo="1">${[...new Set(SV.map(v => v.foto))].map((f, i) => img(f, { muta: 1, s: '40vw' }).replace('<img ', i ? '<img ' : '<img class="su" ')).join('')}</div></section>`;
    if (R.m === 'porte') return `<section class="porte${SV.length === 4 ? ' quattro' : ''}">${H2(t)}<div>${SV.map(v => `<a href="${v.id}.html"><span>${img(v.foto, { s: '(max-width:900px) 100vw, 30vw', muta: 1 })}</span><strong>${E(v.n)}</strong><small>${E(v.d)}</small></a>`).join('')}</div></section>`;
    return `<section class="mosaico n${SV.length}">${H2(t)}<ul>${SV.map(v => `<li><a href="${v.id}.html">${img(v.foto, { muta: 1, s: '(max-width:900px) 100vw, 50vw' })}<span><strong>${E(v.n)}</strong><small>${E(v.d)}</small></span></a></li>`).join('')}</ul></section>`;
  })();
  const cfg = s.tool.cfg || {}, box = `<div class="st" data-strumento="${TT}" data-cfg='${A(cfg)}'></div>`;
  const scT = (stato) => { const m = TT === 'cabine' ? 'cabine' : TT === 'tinta' ? 'colore' : ''; return `data-scena="${TSC}"${m ? ` data-modo="${m}"` : ''}${TSC === 'ventaglio' && !m ? ` data-foto="${SV.map(v => v.foto).join(',')}"` : TSC === 'carta' ? ` data-foto="${R.ft}"` : ''}${TT === 'scorta' ? ` data-et=""` : ''}${stato && statoCasa(s) ? ` data-stato='${A(statoCasa(s))}'` : ''}`; };
  const fotoT = FS[TSC] || R.ft;
  const altraT = s.X && fotoT !== R.ft && R.q.some(q => q[0] === fotoT) && !R.q.some(q => q[0] === R.ft); /* la foto dello strumento è già nel racconto */
  const teaser = TSC === 'premi' || TSC === 'lampada' ? `<section class="doppia accento${ix % 2 ? ' gira' : ''}"><div class="doppia-foto" ${altraT ? 'data-profondo="1"' : scT(1)}>${img(altraT ? R.ft : fotoT)}</div><div class="doppia-testo">${H2(s.tool.h)}<p>${E(s.tool.p.split(/(?<=[.!?]) /)[0])}</p>${btn(PT + '.html', E(s.cta2 || TN))}</div></section>`
    : palco({ cl: 'teaser accento', fondo: 'petrolio', h2: s.tool.h, x: `<p>${E(s.tool.p.split(/(?<=[.!?]) /)[0])}</p><div class="fila">${btn(PT + '.html', E(s.cta2 || TN))}</div>`, scena: scT(1), foto: fotoT });
  const storia = `<section class="storia" data-scena="storia" aria-label="Racconto"><div class="storia-fissa">${R.q.map((q, i) => { const [f, fr, r, l] = q; const L = l ? (l === 'tool' ? [PT, s.cta2 || TN] : l === 'centro' ? [PC, R.vc || 'Conosci ' + PS[0].replace(/^(L|I)/, x => x.toLowerCase())] : [SV[l].id, SV[l].n]) : i === R.q.length - 1 ? ['prenota', s.cta || 'Prenota'] : null; return `<div class="quadro">${img(f, { s: '100vw' })}<div class="quadro-testo"><p class="frase"${h(fr)}>${E(fr)}</p>${r ? `<p>${E(r)}</p>` : ''}${L ? btn(L[0] + '.html', E(L[1]), i === R.q.length - 1 ? 'pieno' : 'vetro') : ''}</div></div>`; }).join('')}</div></section>`;
  /* testi di presentazione: via le frasi che parlano del sito */
  const chi = (R.chi || s.storia.slice(1).map(p => p.split(/(?<=[.!?]) /).filter(f => !/\bsito\b|portale|qui sopra|in alto|pagine larghe/i.test(f)).join(' ')).filter(Boolean));
  const centro = `<section class="doppia${ix % 2 ? '' : ' gira'}"><div class="doppia-foto" data-profondo="1">${img(R.fc)}</div><div class="doppia-testo">${H2(s.storia[0])}<p>${E(chi[0].split(/(?<=[.!?]) /).slice(0, 2).join(' '))}</p>${btn(PC + '.html', R.vc || 'Conosci ' + PS[0].replace(/^(L|I)/, x => x.toLowerCase()))}</div></section>`;
  const prova = s.prova ? `<section class="frase-grande"><p>${E(/recensioni/.test(s.storia[0]) ? s.storia[0] : s.prova[0])}</p><small><a href="${s.prova[1].replace(/&/g, '&amp;')}" target="_blank" rel="noopener">Leggi le recensioni</a></small></section>` : '';
  /* apertura */
  const [lay, ...agg] = (R.a || 'piena').split(' '), tin = agg.join(' '), piena = lay === 'piena' || lay === 'centro', chiara = !piena && !/tinta|buia|colma/.test(tin), ALI = { cornice: 2, colonne: 1 }[lay] ? (R.ali || []) : [];
  const cb = piena ? ['pieno', 'vetro'] : ['scuro', 'bordo'];
  const hh = R.hh || (s.h1.length > 46 ? 4 : 3.3);
  const orT = R.or ? 'id="adesso">Guarda gli orari' : null;
  const hero = `<section class="hero ${piena ? '' : 'piana '}${lay} ${tin.replace('tinta', 'colma')}"><div class="hero-foto" data-profondo="1">${img(R.f, { su: 1, s: piena || /basso|fascia/.test(lay) ? '100vw' : '(max-width:900px) 100vw, 55vw', p: R.fp, pm: R.fm })}</div>${ALI.map(f => `<div class="ali">${img(f, { s: '24vw', muta: 1, su: 1 }).replace('fetchpriority="high"', '')}</div>`).join('')}
<div class="hero-testo"><h1${h(E(s.h1), `;--rg:${hh}`)}>${E(s.h1)}</h1><p>${E(s.sub)}</p><div class="fila">${btn('prenota.html', E(s.cta || 'Prenota'), cb[0])}${btn(PT + '.html', E(s.cta2 || TN), cb[1])}</div>${orT ? `<p class="adesso" ${orT}</p>` : ''}</div></section>`;
  const altre = R.casa ? `<section class="porte${R.casa.length === 4 ? ' quattro' : ''}">${H2(R.casaT)}<div>${R.casa.map(([id, f, r]) => { const p = XP.find(x => x.id === id); if (!p) throw new Error('casa ' + id); return `<a href="${id}.html"><span>${img(f || p.foto, { s: '(max-width:900px) 100vw, 30vw', muta: 1 })}</span><strong>${E(p.n)}</strong><small>${E(r)}</small></a>`; }).join('')}</div></section>` : '';
  const ORD = [[storia, scegli, teaser, centro, prova], [scegli, teaser, storia, centro, prova], [prova, storia, teaser, scegli, centro], [centro, scegli, storia, teaser, prova]][R.o ?? ix % 3];
  /* pagine */
  const P = {};
  P.index = { t: `${s.nome}, ${s.tipo.toLowerCase()} ${inA}`, d: s.sub, cl: 'casa' + (chiara ? ' chiara' : ''), c: hero + (altre ? [...ORD.slice(0, 3), altre, ...ORD.slice(3)] : ORD).join('\n') };
  P[PC] = { t: `${PS[0]}, ${s.nome} ${inA}`, d: chi[0], c: apre({ tono: 'pietra', h1: s.storia[0], p: E(chi[0]), foto: R.fc, az: btn('prenota.html', E(s.cta || 'Prenota')) + btn('contatti.html', 'Dove siamo', 'bordo') })
    + (chi[1] ? `<section class="frase-grande"><p>${E(chi[1])}</p>${R.firma ? `<small>${E(R.firma)}</small>` : ''}</section>` : '') + `<section class="insieme">${img(R.q[R.q.length - 1][0], { s: '100vw' })}<div>${H2(R.ins || via(['Vieni a vedere com’è', 'Ti aspettiamo', 'Il resto te lo raccontiamo di persona', 'Passa a trovarci']))}<div class="fila">${btn('contatti.html', 'Come arrivare', 'pieno')}${chiama('vetro')}</div></div></section>` + (s.X ? s.X.regia.pc.map(blocco).join('') + (altre || scegli) : scegli) };
  P[PE] = { t: `${PS[1]}, ${s.nome} ${inA}`, d: `${SV.map(v => v.n).join(', ')}: ${s.nome}, ${s.ind}, ${s.citta}.`, c: `<section class="indice"><div class="indice-foto tratt-foto" data-profondo="1">${[...new Set(SV.map(v => v.foto))].map((f, i) => img(f, { muta: 1, s: '45vw', su: !i }).replace('<img ', i ? '<img ' : '<img class="su" ')).join('')}</div><div>${H1(s.hs || PS[1])}<ul>${SV.map(v => `<li><a href="${v.id}.html" data-foto="${v.foto}">${img(v.foto, { muta: 1, s: '92px' })}<span><strong>${E(v.n)}</strong>${E(v.d)}</span></a></li>`).join('')}</ul><p class="dubbio">Non sai cosa scegliere? <a href="${PT}.html">${E(s.cta2 || TN)}</a></p></div></section>${durate()}` };
  const conta = {};
  SV.forEach((v, i) => {
    const T = v.T, vi = ix + (conta[v.tipo] = (conta[v.tipo] ?? -1) + 1), pk = a => a[vi % a.length], sed = T.sed || TIPI[T.sedDi].sed, foto = T.dove === 'apre' ? T.foto2 || (T.scena === 'rilievo' && R.rf ? R.rf : v.foto) : v.foto;
    const dur = v.p ? `<p class="riga-dati"><span>Dura ${/^da /.test(v.p[1]) ? E(v.p[1]) : 'circa ' + E(v.p[1])}</span></p>` : '';
    const F0 = T.F ? ` data-f='${A(T.F)}'` : '', cur = T.cur ? scala('cur', T.cur).replace('<input ', `<input${F0} `) + '<p class="nota" id="cur-t" aria-live="polite"></p>' : '';
    const grp = (id, L, n) => `<div class="tasti" id="${id}" role="group" aria-label="${n}">${L.map((x, j) => `<button type="button" aria-pressed="${!j}">${x}</button>`).join('')}</div>`;
    const tin = T.tinte ? `<div class="tinte2" id="tinte" role="group" aria-label="Colori">${T.tinte.map((x, j) => `<button type="button" data-c="${x[1]}" title="${x[0]}" aria-label="${x[0]}" aria-pressed="${!j}" style="--c:${x[1]}"></button>`).join('')}</div><p class="tinta-n" id="tinta-n" aria-live="polite">${T.tinte[0][0]}</p>` : '';
    const attr = `data-scena="${T.scena}"${T.modo ? ` data-modo="${T.modo}"` : ''}${T.c ? ` data-c="${T.c}"` : ''}${T.et ? ` data-et="${T.et}"` : ''}${T.stato ? ` data-stato='${A(T.stato)}'` : ''}`;
    let az = btn(link(v), 'Prenota ' + (R.pn || 'adesso')), extra = '', AN, tono = T.tono || pk(['pietra', 'acqua', 'accento']);
    if (T.dove === 'apre') {
      if (T.nota) extra = `<p class="nota">${T.nota}</p>`;
      if (T.analisi) extra = `<div class="tasti" id="analisi" role="group" aria-label="Scegli la lettura">${(AN = Array.isArray(T.analisi) ? T.analisi : ANALISI).map((x, j) => `<button type="button" aria-pressed="${!j}" data-t="${x[1]}">${x[0]}</button>`).join('')}</div><p class="nota" id="analisi-t" aria-live="polite">${AN[0][1]}</p>`;
      if (T.smalti) { extra = `<div class="smalti" id="smalti" role="group" aria-label="Colori">${[['Rosso vivo', '#c3122a'], ['Fucsia', '#d92b78'], ['Prugna', '#4c1f33'], ['Cipria', '#d9a08f'], ['Corallo', '#f0593e'], ['Notte', '#1c2541'], ['Salvia', '#6f8a6c'], ['Cioccolato', '#4a2a1e']].map((x, j) => `<button type="button" data-c="${x[1]}" title="${x[0]}" aria-label="${x[0]}" aria-pressed="${!j}" style="--c:${x[1]}"></button>`).join('')}</div><p class="nota smalto" id="smalto-n" aria-live="polite">Rosso vivo</p>`; const l = link(v) + (v.p ? '&amp;' : '?') + 'colore='; az = `<a class="btn scuro" id="smalto-l" data-h="${l}" href="${l}Rosso%20vivo">Prenota con questo colore</a>`; }
      if (T.scena === 'sole') extra = scala('sole-c', ['Mese', 0, 100, 10, 'Aprile', 'Settembre']).replace('id="sole-c-v" for="sole-c"', 'id="sole-v" for="sole-c"') + '<p class="nota" id="sole-t" aria-live="polite"></p>';
      if (T.cur) extra = cur;
      if (/notte/.test(tono)) az = az.replace('btn scuro', 'btn pieno');
    }
    const cop = apre({ tono, h1: v.n, p: E(v.d), extra: dur + extra, az, foto, scena: T.dove === 'apre' ? attr : null });
    const pal = T.dove === 'palco' ? palco({ h2: pk(T.h2), x: (T.p ? `<p>${T.p}</p>` : '') + (T.forme ? grp('forme', T.forme, 'Forma') : '') + (T.arti ? grp('arti', T.arti, 'Disegno') : '') + tin + (T.cur ? `<div class="con-cursore">${cur}</div>` : ''), scena: attr, foto: FS[T.scena] || v.foto, nota: T.notap }) : '';
    const sd = seduta(pk(FR.sed || ['Come va, passo per passo', 'Cosa succede qui', 'In tre momenti', 'Come funziona']), pk(sed)), on = onesta(T.on);
    const lis = v.Q && v.Q.voci.length ? listino(FR.voci || 'Cosa puoi chiedere', [FR.prezzi || ''].filter(Boolean), v.Q.voci) : '', bl = v.Q ? v.Q.B.map(blocco).join('') : '';
    P[v.id] = { t: `${v.n}, ${s.nome} ${inA}`, d: v.d, c: cop + (vi % 2 ? pal + bl + lis + on + sd : pal + sd + bl + lis + on) + poi(SV[(i + 1) % SV.length]) };
  });
  P[PT] = { t: `${TN}, ${s.nome} ${inA}`, d: s.tool.p, st: 1, c: `<section class="officina"><div>${H1(s.tool.h)}<p class="sotto">${E(s.tool.p)}</p>${box}</div><div class="officina-scena${/lampada|premi/.test(TSC) ? '' : ' solo3d'}${SF.test(TSC) ? ' su-foto' : ''}" ${scT(0)}>${img(fotoT)}</div></section>${poi(SV[0])}` };
  XP.forEach((p, i) => { P[p.id] = { t: `${p.n}, ${s.nome} ${inA}`, d: p.p[0], c: apre({ tono: ['acqua', 'pietra', 'accento'][i % 3], h1: p.h1, p: p.p.map(E).join('</p><p>'), foto: p.foto, az: btn('prenota.html', E(s.cta || 'Prenota')) + chiama('bordo') }) + p.B.map(blocco).join('') + (i + 1 < XP.length ? `<a class="poi" href="${XP[i + 1].id}.html"><span class="poi-foto" data-profondo=".8">${img(XP[i + 1].foto, { s: '100vw', muta: 1 })}</span><span class="poi-testo"><small>Continua con</small><strong${h(XP[i + 1].n)}>${E(XP[i + 1].n)}</strong><span>${E(XP[i + 1].h1)}</span></span></a>` : poi(SV[0])) }; });
  /* la proposta di JM NextWeb: parla al titolare, non alla cliente */
  const PR = s.X && s.X.PR;
  if (PR) P[PR.id] = { t: `La proposta per ${s.nome}`, d: PR.p[0], c: apre({ tono: 'pietra', h1: PR.h1, p: PR.p.map(E).join('</p><p>'), foto: PR.foto, az: btn('pannello/', 'Apri il vostro pannello') + btn('tel:+393384424011', 'Chiamateci: 338 442 4011', 'bordo') }) + PR.B.map(blocco).join('') };
  const dg = s.X ? s.faq : [...s.faq, ...(hair ? [['Posso portare una foto?', 'Sì, aiuta molto. Poi si guarda insieme cosa si può fare con il tuo capello.']] : nail ? [['Se si solleva un’unghia?', 'Chiama subito: si sistema in pochi minuti, se non aspetti troppo.']] : [['Posso prenotare più cose insieme?', 'Sì. Scegli la prima dalla prenotazione e scrivi le altre: ti proponiamo un orario unico.']]), ['Come disdico?', 'Con una telefonata o dal messaggio di promemoria. Se lo fai il giorno prima, il posto va a un’altra persona.'], ['Si può pagare con la carta?', 'I metodi di pagamento li confermiamo con il titolare prima di mettere il sito online.']];
  P.domande = { t: `Domande, ${s.nome} ${inA}`, d: dg.map(x => x[0]).slice(0, 3).join(' '), c: `<section class="domande"><div>${H1(FR.domande || 'Domande')}</div><div>${dg.map((x, i) => `<details${i ? '' : ' open'}><summary>${E(x[0])}</summary><p>${E(x[1])}</p></details>`).join('')}</div></section>${teaser}` };
  P.prenota = { t: `Prenota, ${s.nome} ${inA}`, d: `Scegli cosa, giorno e ora. ${s.nome}, ${s.ind}, ${s.citta}.`, c: `<section class="prenota"><div class="pren-testo">${H1(R.pt || via(['Quando vieni?', 'Scegli la tua ora', 'Prenota']))}<p>${E(FR.pren || 'Tre scelte e hai finito. Se preferisci parlare con qualcuno,')}${s.tel ? ` <a href="${telH}">chiama ${s.tel}</a>.` : ''}</p></div><div class="agenda" id="agenda" data-v='${A(s.pren.map((q, i) => [q[0].replace(/'/g, '’'), parseInt((q[1].match(/\d+/) || [30])[0]), PK[i]]))}'></div></section>` };
  const NG = ['', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'], hm = m => Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2);
  P.contatti = { t: `Contatti, ${s.nome} ${inA}`, d: `${s.nome}, ${s.ind}, ${s.citta}.${s.tel ? ` Telefono ${s.tel}.` : ''}`, c: `<section class="dove"><div>${H1(E(s.ind))}<p>${E(s.citta)} (${s.prov})</p><div class="fila">${btn(MAPPA, 'Apri la mappa')}${chiama('bordo')}${WA ? btn(WA, 'WhatsApp', 'bordo') : ''}</div>${s.tel ? '' : '<p class="nota-orari">Il telefono non risulta in una fonte pubblica: lo inseriamo con il salone.</p>'}${R.or ? '<p class="adesso" id="adesso">Guarda gli orari qui accanto</p>' : ''}</div><div>${R.or ? `<table id="orari"><caption>Orari</caption><tbody>${[1, 2, 3, 4, 5, 6, 7].map(g => { const o = R.or[g % 7]; return `<tr data-g="${g % 7}"><th scope="row">${NG[g]}</th><td>${o === undefined ? 'da confermare' : o ? hm(o[0]) + ' - ' + hm(o[1]) + (o[2] ? ', ' + hm(o[2]) + ' - ' + hm(o[3]) : '') : 'Chiuso'}</td></tr>`; }).join('')}</tbody></table><p class="fonte">${E(FR.orari || 'Da fonti pubbliche, da confermare.')}</p>` : `<h2>Orari</h2><p class="nota-orari">Non li abbiamo trovati in una fonte sicura: li inseriamo con voi, giorno per giorno, e qui comparirà se siete aperti in questo momento.</p>`}</div></section><section class="insieme">${img(R.f, { s: '100vw', p: R.fp })}<div>${H2(R.ins2 || 'L’ora giusta è libera')}${btn('prenota.html', E(s.cta || 'Prenota'), 'pieno')}</div></section>` };
  /* scrittura */
  const fav = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='9' fill='${c.acc}'/><text x='16' y='23' font-family='Georgia,serif' font-size='20' font-weight='700' text-anchor='middle' fill='${c.on}'>${logo.replace(/^L[’']/, '')[0]}</text></svg>`)}`;
  const LD = { '@context': 'https://schema.org', '@type': hair ? 'HairSalon' : nail ? 'NailSalon' : 'BeautySalon', name: s.nome, address: { '@type': 'PostalAddress', streetAddress: s.ind, addressLocality: citta, addressRegion: s.prov, addressCountry: 'IT' }, telephone: s.tel ? '+39 ' + s.tel : undefined, url: BASE };
  const fb = f => FONTS[f][0].f, orA = R.or ? ` data-orari='${JSON.stringify(R.or)}'` : '';
  delete P._;
  for (const [id, p] of Object.entries(P)) {
    const tre = /data-(scena|profondo)=/.test(p.c), st = /data-strumento=/.test(p.c), url = BASE + (id === 'index' ? '' : id + '.html'), d = E(p.d.length > 158 ? p.d.slice(0, 155).replace(/\s\S*$/, '') + '…' : p.d);
    fs.writeFileSync(path.join(DIR, id + '.html'), `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>${E(p.t)}</title><meta name="description" content="${d}"><link rel="canonical" href="${url}"><meta name="theme-color" content="${c.ink}">
<meta property="og:type" content="website"><meta property="og:locale" content="it_IT"><meta property="og:title" content="${id === 'index' ? E(s.nome) + ': ecco come potrebbe essere il vostro sito' : E(p.t)}"><meta property="og:description" content="${d}"><meta property="og:url" content="${url}"><meta property="og:image" content="${BASE}og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<link rel="icon" href="${fav}">
${[...new Set(s.font.map(fb))].map(f => `<link rel="preload" href="/anteprima/fonts/${f}" as="font" type="font/woff2" crossorigin>`).join('')}
<link rel="stylesheet" href="/anteprima/motore/base.css?v=${V('base.css')}"><link rel="stylesheet" href="tema.css?v=${VT}">
<script type="application/ld+json">${JSON.stringify(LD)}</script></head>
<body class="${p.cl || 'interna'}" data-nome="${E(logo)}" data-luogo="${E(citta)}"${orA}>${testata(id)}
<main id="contenuto">${p.c}
</main>
${piede(id)}
<script src="/anteprima/motore/sito.js?v=${V('sito.js')}"${tre ? ` data-scene="/anteprima/motore/scene.js?v=${V('scene.js')}"` : ''} defer></script>${st ? `<script src="/anteprima/motore/strumenti.js?v=${V('strumenti.js')}" defer></script>` : ''}
</body></html>
`);
  }
  if (s.X && s.X.pannello) { const pan = s.X.pannello, D = path.join(DIR, 'pannello'), vp = f => cry.createHash('md5').update(fs.readFileSync(path.join(ANT, 'pannello', f))).digest('hex').slice(0, 7); fs.mkdirSync(D, { recursive: true });
    fs.writeFileSync(path.join(D, 'index.html'), `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${E(s.nome)}, pannello del titolare (demo)</title><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="${pan.ac}"><link rel="icon" href="${fav}">
<meta property="og:title" content="${E(s.nome)}: il vostro pannello, in prova"><meta property="og:description" content="Demo di JM NextWeb con dati di esempio."><meta property="og:image" content="${BASE}og.jpg">
<link rel="stylesheet" href="/anteprima/pannello/pannello.css?v=${vp('pannello.css')}"></head><body>
<div class="demo">Demo con dati di esempio, preparata da <a href="https://jmnextweb.it">JM NextWeb</a> <span class="lg">· <a href="tel:+393384424011">338 442 4011</a></span> · <a href="../index.html">vedi anche il sito</a></div>
<div class="app"><aside class="side"><div class="brand" id="bn"></div><div class="brand"><small id="bs"></small></div><nav class="nav" id="nav" aria-label="Sezioni"></nav><p class="who">Pannello del titolare</p></aside>
<main id="main" aria-live="polite"></main></div>
<nav class="tabbar" id="tabbar" aria-label="Sezioni"></nav>
<script type="application/json" id="cfg">${JSON.stringify({ name: s.nome, short: logo, sub: `${s.ind}, ${citta}`, ...pan }).replace(/</g, '\\u003c')}</script>
<script src="/anteprima/pannello/pannello.js?v=${vp('pannello.js')}"></script></body></html>
`); }
  /* pagine di versioni precedenti: restano raggiungibili e portano all'elenco */
  if (s.X) fs.readdirSync(DIR).filter(f => f.endsWith('.html') && !P[f.slice(0, -5)]).forEach(f => fs.writeFileSync(path.join(DIR, f), `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Pagina spostata, ${E(s.nome)}</title><meta http-equiv="refresh" content="0;url=${PE}.html"></head><body><h1>Pagina spostata</h1><p><a href="${PE}.html">Vai a ${PS[1]}</a></p></body></html>
`));
  return Object.keys(P);
}
module.exports = { DATI, REGIA };
if (require.main === module) { let n = 0, m = 0; const solo = process.argv.slice(2); DATI.forEach((s, i) => { if (solo.length && !solo.some(x => s.slug.startsWith(x))) return; const p = sito(s, i); if (p) { n++; m += p.length; } }); console.log(n + ' siti, ' + m + ' pagine'); }
