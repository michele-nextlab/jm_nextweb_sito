/* Pagina demo JM NextWeb: tutto gira nel browser, niente viene salvato o inviato
   (tranne il "kit" scelto, che resta nel browser e si ritrova nel modulo contatti del sito). */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const press = (group, btn) => $$('button', group).forEach(b => b.setAttribute('aria-pressed', b === btn));

/* ---------- schede delle demo ---------- */
const tabs = $$('[role=tab]');
function showTab(id, focus){
  tabs.forEach(t => { const on = t.id === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; if (on && focus) t.focus(); });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => showTab(t.id));
  t.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    e.preventDefault(); showTab(tabs[(i + d + tabs.length) % tabs.length].id, true);
  });
});

/* "Lo voglio": aggiunge lo strumento al kit del sito, che compare nel modulo contatti */
$$('.want[data-kit]').forEach(a => a.addEventListener('click', () => {
  try { const k = JSON.parse(localStorage.getItem('jm_kit') || '[]'); if (!k.includes(a.dataset.kit)) k.push(a.dataset.kit); localStorage.setItem('jm_kit', JSON.stringify(k)); } catch (e) {}
}));

/* ---------- quiz ---------- */
const BIZ = {parrucchiere:'il tuo salone', estetica:'il tuo centro estetico', solarium:'il tuo solarium', appuntamento:'la tua attività', negozio:'la tua attività'};
const SOL = {
  telefono:{tab:'t-pren', t:'Prenotazione online con promemoria', p:b => `I clienti prenotano da soli dal sito e da Google, anche di sera: ${b} smette di rincorrere il telefono mentre lavori.`},
  noshow:{tab:'t-pren', t:'Prenotazione online con promemoria', p:b => `Il giorno prima parte un promemoria su WhatsApp con il tasto per disdire: chi non può venire libera il posto in tempo e ${b} non resta con buchi in agenda.`},
  tornano:{tab:'t-rich', t:'Richiamo automatico dei clienti', p:b => `Ogni giorno ${b} vede chi è da richiamare, con il messaggio già pronto: i clienti tornano al momento giusto invece di provare la concorrenza.`},
  carta:{tab:'t-tess', t:'Tessera digitale dei pacchetti', p:b => `Pacchetti e abbonamenti nel telefono del cliente: ${b} segna la seduta in un secondo e il conto resta sempre chiaro.`},
  regali:{tab:'t-buono', t:'Buoni regalo digitali', p:b => `I clienti comprano il regalo dal sito, a qualsiasi ora: ${b} vende anche quando è chiuso e ogni buono porta una persona nuova.`}
};
const EXTRA = {solarium:'Per un solarium aggiungiamo anche la scheda cliente con il controllo di idoneità alle lampade.', negozio:'Per un negozio o un ristorante gli strumenti più utili di solito sono i buoni regalo e la tessera fedeltà: li adattiamo ai tuoi prodotti.'};
let qb = null, qp = null;
function answer(){
  if (!qb || !qp) return;
  const s = SOL[qp], b = BIZ[qb];
  $('#qAns').innerHTML = `<h3>Parti da: ${s.t}</h3><p>${s.p(b)}</p>${EXTRA[qb] ? `<p>${EXTRA[qb]}</p>` : ''}<a class="btn" href="#h-demo" data-go="${s.tab}">Provalo qui sotto</a>`;
}
$('#qBiz').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press($('#qBiz'), b); qb = b.dataset.v; answer(); });
$('#qPb').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press($('#qPb'), b); qp = b.dataset.v; answer(); });
$('#qAns').addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (a) showTab(a.dataset.go); });
$$('#qBiz button, #qPb button').forEach(b => b.setAttribute('aria-pressed', 'false'));

/* ---------- 1. prenotazione ---------- */
const SVC = [{n:'Taglio e piega', m:45}, {n:'Colore', m:90}, {n:'Piega', m:30}, {n:'Trattamento viso', m:60}];
const SLOTS = ['09:00', '09:30', '10:30', '11:00', '14:30', '15:00', '16:30', '17:30', '18:00'];
const GG = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
const GGL = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MM = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const days = []; for (let d = new Date(), i = 0; days.length < 5 && i < 14; i++){ const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1 + i); if (x.getDay() !== 0 && x.getDay() !== 1) days.push(x); }
// orari già occupati: cambiano col giorno ma sempre uguali per lo stesso giorno
const busy = (d, s) => ((d.getDate() * 7 + SLOTS.indexOf(s) * 3) % 5) === 0;
const P = {svc:null, day:null, slot:null, booked:[], just:false};
$('#pSvc').innerHTML = SVC.map((s, i) => `<button type="button" data-i="${i}" aria-pressed="false">${s.n} <small>· ${s.m} min</small></button>`).join('');
$('#pDay').innerHTML = days.map((d, i) => `<button type="button" data-i="${i}" aria-pressed="false" aria-label="${GGL[d.getDay()]} ${d.getDate()} ${MM[d.getMonth()]}">${GG[d.getDay()]}<small>${d.getDate()}/${d.getMonth() + 1}</small></button>`).join('');
function slots(){
  const d = P.day === null ? null : days[P.day];
  $('#pSlot').innerHTML = d ? SLOTS.map(s => { const off = busy(d, s) || P.booked.some(b => b.day === P.day && b.slot === s); return `<button type="button" data-s="${s}" aria-pressed="${P.slot === s}"${off ? ' disabled aria-label="' + s + ' occupato"' : ''}>${s}</button>`; }).join('') : '<p class="hint">Scegli prima il giorno.</p>';
}
function ready(){ $('#pGo').disabled = !(P.svc !== null && P.day !== null && P.slot); }
$('#pSvc').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press($('#pSvc'), b); P.svc = +b.dataset.i; ready(); });
$('#pDay').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press($('#pDay'), b); P.day = +b.dataset.i; P.slot = null; slots(); ready(); });
$('#pSlot').addEventListener('click', e => { const b = e.target.closest('button:not(:disabled)'); if (!b) return; press($('#pSlot'), b); P.slot = b.dataset.s; ready(); });
$('#pGo').addEventListener('click', () => {
  const name = $('#pName').value.trim();
  if (!name){ $('#pErr').textContent = 'Scrivi il tuo nome per prenotare.'; $('#pName').focus(); return; }
  $('#pErr').textContent = '';
  const d = days[P.day], s = SVC[P.svc];
  P.booked.push({day:P.day, slot:P.slot, svc:s.n, name});
  const quando = `${GGL[d.getDay()]} ${d.getDate()} ${MM[d.getMonth()]} alle ${P.slot}`;
  $('#pOkT').innerHTML = `Fatto, ${esc(name)}! ${esc(s.n)}<br>${quando}`;
  $('#pWa').innerHTML = `Ciao ${esc(name)}, ti ricordiamo l'appuntamento di domani alle ${P.slot} per ${esc(s.n.toLowerCase())} al Salone Aurora. A presto!`;
  P.just = true; $('#pCli').hidden = true; $('#pOk').hidden = false; agenda(P.booked.length - 1);
});
$('#pAgain').addEventListener('click', () => {
  P.svc = P.day = P.slot = null; $('#pName').value = '';
  $$('#pSvc button, #pDay button').forEach(b => b.setAttribute('aria-pressed', 'false')); slots(); ready();
  P.just = false; $('#pOk').hidden = true; $('#pCli').hidden = false;
});
function agenda(hl){
  const dayI = P.booked.length ? P.booked[P.booked.length - 1].day : 0, d = days[dayI];
  $('#pAgT').textContent = `Agenda di ${GGL[d.getDay()]} ${d.getDate()} ${MM[d.getMonth()]}`;
  const base = SLOTS.filter(s => busy(d, s)).map((s, i) => ({slot:s, name:['Anna R.', 'Marta G.', 'Paola S.', 'Ilaria T.'][i % 4], svc:SVC[(i + d.getDate()) % SVC.length].n}));
  const mine = P.booked.map((b, i) => ({...b, i})).filter(b => b.day === dayI);
  const all = [...base, ...mine].sort((a, b) => a.slot.localeCompare(b.slot));
  $('#pAg').innerHTML = all.map(a => `<li${a.i === hl ? ' class="new"' : ''}><time>${a.slot}</time><span>${esc(a.name)}<small>${esc(a.svc)}</small></span>${a.i !== undefined ? '<span class="tag">dal sito ✓</span>' : ''}</li>`).join('');
}
$('.seg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; press($('.seg'), b);
  const tit = b.dataset.view === 'tit';
  $('#pTit').hidden = !tit;
  $('#pOk').hidden = tit || !P.just; $('#pCli').hidden = tit || P.just;
  if (tit) agenda(P.booked.length - 1);
});
slots(); ready();

/* ---------- 2. richiamo clienti ---------- */
const CLI = [
  {n:'Laura M.', s:'Colore', ogni:6, fa:7},
  {n:'Chiara P.', s:'Taglio e piega', ogni:5, fa:6},
  {n:'Federica B.', s:'Ceretta', ogni:4, fa:5},
  {n:'Silvia R.', s:'Ciclo lampade', ogni:2, fa:3},
  {n:'Giorgia L.', s:'Colore', ogni:6, fa:6}
];
let recalled = 0;
$('#rCount').textContent = `${CLI.length} clienti · Salone Aurora`;
$('#rList').innerHTML = CLI.map((c, i) => `<li><b>${c.n}</b><small>${c.s} ogni ${c.ogni} settimane · ultima visita ${c.fa} settimane fa${c.fa > c.ogni ? ' · <span class="late">in ritardo</span>' : ''}</small><button type="button" data-i="${i}">Richiama</button></li>`).join('');
$('#rList').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.closest('li').classList.contains('done')) return;
  const c = CLI[+b.dataset.i], nome = c.n.split(' ')[0];
  $('#rTxt').textContent = `Ciao ${nome}! Sono passate ${c.fa} settimane dal tuo ultimo ${c.s.toLowerCase()}: vuoi che ti teniamo un posto questa settimana? Prenoti qui in un tocco: aurora.it/prenota`;
  $('#rMsg').hidden = false; $('#rMsg').scrollIntoView({block:'nearest', behavior:'smooth'});
  b.closest('li').classList.add('done'); b.textContent = 'Inviato'; b.setAttribute('aria-disabled', 'true');
  recalled++;
  $('#rTally').textContent = `${recalled} ${recalled === 1 ? 'cliente richiamata' : 'clienti richiamate'} in pochi secondi. Senza lo strumento: da ricordare a memoria.`;
});

/* ---------- 3. tessera ---------- */
// codice decorativo 21x21 (non è un QR leggibile: è solo un esempio)
(() => { const n = 21, f = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13); let r = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++){
    let on;
    if (f(x, y)){ const lx = x > 13 ? x - 14 : x, ly = y > 13 ? y - 14 : y; on = lx === 0 || lx === 6 || ly === 0 || ly === 6 || (lx > 1 && lx < 5 && ly > 1 && ly < 5); }
    else on = ((x * 7 + y * 13 + x * y) % 5) < 2;
    if (on) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  $('#tQr').innerHTML = `<g fill="#151b2c">${r}</g>`; })();
const TOT = 10; let used = 3;
function tess(){
  $('#tDots').innerHTML = Array.from({length:TOT}, (_, i) => `<li class="${i < used ? 'used' : ''}" aria-label="Seduta ${i + 1}${i < used ? ', fatta' : ''}">${i < used ? '✓' : i + 1}</li>`).join('');
  const left = TOT - used;
  $('#tLeft').textContent = left ? `Te ne restano ${left} su ${TOT}` : 'Pacchetto finito! Ti abbiamo mandato l\'invito a rinnovarlo.';
  $('#tUse').hidden = !left; $('#tReset').hidden = !!left;
}
$('#tUse').addEventListener('click', () => { if (used < TOT){ used++; tess(); } });
$('#tReset').addEventListener('click', () => { used = 0; tess(); $('#tUse').focus(); });
tess();

/* ---------- 4. buono regalo ---------- */
const GIFT = ['Trattamento viso', 'Piega e colore', 'Buono da 50 euro', 'Giornata relax'];
let gw = 0;
$('#gWhat').innerHTML = GIFT.map((g, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${g}</button>`).join('');
const code = 'AUR-' + Math.random().toString(36).slice(2, 6).toUpperCase();
function gift(){
  const from = $('#gFrom').value.trim() || 'Marco', to = $('#gTo').value.trim() || 'Laura', msg = $('#gMsg').value.trim() || 'Buon Natale, coccolati un po\'!';
  $('#gW').textContent = GIFT[gw]; $('#gM').textContent = `“${msg}”`; $('#gWho').textContent = `Per ${to}, da ${from}`; $('#gCode').textContent = code;
}
$('#gWhat').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press($('#gWhat'), b); gw = +b.dataset.i; gift(); });
$('#gTheme').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press($('#gTheme'), b); $('#gCard').className = 'voucher ' + b.dataset.t; });
['#gFrom', '#gTo', '#gMsg'].forEach(s => $(s).addEventListener('input', gift));
gift();

// link diretto a una demo: /demo/#buono, /demo/#tessera ...
const H = {'#prenotazione':'t-pren', '#richiamo':'t-rich', '#tessera':'t-tess', '#buono':'t-buono'}[location.hash];
if (H){ showTab(H); $('#h-demo').scrollIntoView(); }
})();
