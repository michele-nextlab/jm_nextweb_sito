/* Gli altri 48: schede brevi in altri/*.txt che completano dati (siti/*.js) e regia (regia.js) gia' scritti.
   === inizio dello slug          fonte: testo del piè di pagina        D chiave: valore (sovrascrive un dato)
   F prezzi|tempo|varianti|prenota|domande|centro|contatti|pulsante centro|titolo prenota|scegli|prenota+…|altre pagine
   S tre titoli per i passaggi    ? domanda :: risposta                 R chiave: valore JSON (sovrascrive la regia)
   --- centro (blocchi)           --- testo: # numero del servizio      & nota della scena   ~ titolo :: testo
   @ Pagina | foto | nav | riga breve in home      il resto come in priorita.js */
const fs = require('fs'), path = require('path'), { leggi, blocchi } = require('./priorita.js'), TIPI = require('./tipi.js');
const CF = ['prezzi', 'tempo', 'voci', 'pren', 'domande'], CR = ['ins', 'ins2', 'vc', 'pt', 'scegli', 'pn', 'casaT'];
const slugga = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, 'e').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
module.exports = (DATI, REGIA) => {
  const OUT = {};
  for (const f of fs.readdirSync(path.join(__dirname, 'altri'))) for (const pz of fs.readFileSync(path.join(__dirname, 'altri', f), 'utf8').split(/^=== /m).slice(1)) {
    const [capo, resto = ''] = pz.split(/\n--- centro\n/), [centro, testo] = resto.split(/\n--- testo\n/), [k, ...R] = capo.trim().split('\n');
    const tr = DATI.filter(s => s.slug.startsWith(k.trim())); if (tr.length !== 1) throw new Error('slug ' + k + ' ' + tr.length);
    const s = tr[0], r = { ...REGIA[s.slug] }, dati = { faq: [] }, frasi = {}, err = m => { throw new Error(k + ': ' + m); };
    for (const x of R) {
      const v = x.slice(2);
      if (x.startsWith('fonte: ')) dati.fonte = x.slice(7);
      else if (x.startsWith('F ')) { const c = v.split('|'); if (c.length !== 12) err('F ' + c.length); CF.forEach((n, i) => frasi[n] = c[i]); CR.forEach((n, i) => { if (c[i + 5]) r[n] = c[i + 5]; }); }
      else if (x.startsWith('S ')) frasi.sed = v.split('|');
      else if (x.startsWith('? ')) dati.faq.push(v.split('::').map(y => y.trim()));
      else if (x.startsWith('D ')) { const i = v.indexOf(': '); dati[v.slice(0, i)] = /^[[{]/.test(v.slice(i + 2)) ? JSON.parse(v.slice(i + 2)) : v.slice(i + 2); }
      else if (x.startsWith('R ')) { const i = v.indexOf(': '); r[v.slice(0, i)] = JSON.parse(v.slice(i + 2)); }
      else err('riga ' + x);
    }
    dati.faq = [...s.faq.filter(q => !/portale|sito/i.test(q[1])), ...dati.faq];
    const casa = [];
    const t = testo.split('\n').map(l => {
      let m = l.match(/^@ (.+)$/); if (m) { const [n, foto, nav, riga] = m[1].split('|').map(x => x.trim()); casa.push([slugga(n), '', riga]); return `@ ${n} | ${foto} | ${nav}`; }
      m = l.match(/^# (\d+)$/); if (m) { const v = s.servizi[m[1]]; if (!v) err('servizio ' + m[1]); return `# ${v[0]} | ${r.s[m[1]]}\n${v[1]}`; }
      return l;
    }).join('\n');
    const { S, P } = leggi(t.replace(/^& .*\n/gm, ''));
    [...testo.matchAll(/^# (\d+)\n([\s\S]*?)(?=^[#@] |(?![\s\S]))/gm)].forEach((m, i) => { const n = m[2].match(/^& (.*)$/m); if (n) S[i].X[TIPI[S[i].rif.split(' ')[0]].dove === 'apre' ? 'nota' : 'notap'] = n[1]; });
    /* le scelte del tipo restano (analisi, smalti): si perdono solo quando la scheda le riscrive */
    S.forEach(x => { for (const c of ['foto2', 'analisi', 'smalti']) if (c in x.X && !x.X[c]) delete x.X[c]; });
    if (S.length !== s.servizi.length) err('servizi ' + S.length + '/' + s.servizi.length); if (P.length !== 3) err('pagine ' + P.length);
    r.casa = casa; r.s = S.map(x => x.rif); r.pc = blocchi(centro.trim().split('\n').filter(Boolean));
    dati.servizi = S.map(x => [x.n, x.d]);
    OUT[s.slug] = { slug: s.slug, dati, frasi, regia: r, S, P };
  }
  return OUT;
};
