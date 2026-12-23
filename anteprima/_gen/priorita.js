/* I 9 contatti prioritari (Laguna Blu ha il suo generatore): un file per attività in pri/*.js.
   Ogni file: { slug, dati, regia, frasi, testo }. Il testo è una scheda leggibile:
   # Servizio | tipo foto [indice prenotazione] | {opzioni JSON della scena}     @ Pagina | foto | nav
   > passo :: testo      ! consiglio :: testo      * voce :: prezzo      ~ titolo scena :: testo
   proposta: una pagina @ con lo stesso formato, rivolta al titolare; pannello: dati di /pannello/; strumenti: { nome: { t, cfg } } per i blocchi [strumento nome]; [prove] ha righe "- nome :: testo :: pagina.html | bottone"
   [blocco argomenti] Titolo  poi righe libere, "- a :: b", "* voce :: prezzo", "=> pagina | testo del link" */
const fs = require('fs'), path = require('path');
const due = r => r.split('::').map(x => x.trim());
function blocchi(righe) {
  const B = []; let b = null;
  for (const r of righe) {
    const m = r.match(/^\[([^\]]+)\]\s*(.*)$/);
    if (m) { const [k, ...arg] = m[1].split(' '); B.push(b = { k, arg, t: m[2], p: [], v: [], l: null }); continue; }
    if (!b) throw new Error('riga fuori blocco: ' + r);
    if (/^[-*] /.test(r)) b.v.push(due(r.slice(2))); else if (/^=> /.test(r)) b.l = r.slice(3).split('|').map(x => x.trim()); else b.p.push(r);
  }
  return B;
}
function leggi(t) {
  const S = [], P = [];
  for (const pezzo of t.trim().split(/\n(?=[#@] )/)) {
    const [testa, ...R] = pezzo.split('\n').map(x => x.trim()).filter(Boolean), [n, a, o] = testa.slice(2).split('|').map(x => x.trim());
    const i = R.findIndex(r => r[0] === '['), su = i < 0 ? R : R.slice(0, i), B = i < 0 ? [] : blocchi(R.slice(i));
    if (testa[0] === '@') { P.push({ n, foto: a, nav: o === 'nav', h1: su[0], p: su.slice(1), B }); continue; }
    const X = Object.assign({ foto2: undefined, analisi: 0, smalti: 0 }, o ? JSON.parse(o) : {}), s = { n, rif: a, X, B, voci: [] }, sed = [];
    for (const r of su) {
      if (r[0] === '>') sed.push(due(r.slice(1))); else if (r[0] === '!') X.on = due(r.slice(1)); else if (r[0] === '*') s.voci.push(due(r.slice(1)));
      else if (r[0] === '~') { const [h, p] = due(r.slice(1)); X.h2 = [h]; X.p = p || ''; } else s.d = s.d ? s.d + ' ' + r : r;
    }
    if (sed.length) X.sed = [sed]; S.push(s);
  }
  return { S, P };
}
const PRI = {};
for (const f of fs.readdirSync(path.join(__dirname, 'pri'))) { const m = require('./pri/' + f), { S, P } = leggi(m.testo); m.dati.servizi = S.map(s => [s.n, s.d]); m.regia.s = S.map(s => s.rif); m.regia.pc = blocchi((m.centro || '').trim().split('\n').map(x => x.trim()).filter(Boolean)); PRI[m.slug] = { ...m, S, P, PR: m.proposta && { ...leggi(m.proposta).P[0], id: 'proposta' } }; }
module.exports = Object.assign(PRI, {});
Object.defineProperty(PRI, 'leggi', { value: leggi });
Object.defineProperty(PRI, 'blocchi', { value: blocchi });
