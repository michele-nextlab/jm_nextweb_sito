/* JM NextWeb – Chat automatica per le richieste (sempre attiva, anche di notte)
   Risponde alle domande base, raccoglie nome, attività, esigenza e contatto,
   salva la richiesta nel foglio "Contatti e trattative" e avvisa Jessica e Michele.
   Le impostazioni stanno sul tag <script> nella pagina:
     data-endpoint  indirizzo dello script Google che salva nel foglio (vuoto = si invia su WhatsApp o email)
     data-whatsapp  numero WhatsApp senza + e senza spazi (es. 393384424011); quando ci sarà il numero unico, si cambia solo qui
     data-email     email per l'invio di riserva */
(function(){
'use strict';
const tag = document.currentScript;
const CFG = {
  endpoint: (tag && tag.dataset.endpoint || '').trim(),
  whatsapp: (tag && tag.dataset.whatsapp || '').replace(/\D/g, ''),
  email: (tag && tag.dataset.email || '').trim()
};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* --- Domande frequenti: parole chiave e risposta --- */
const FAQ = [
  {k:'fate', q:'Cosa fate?', w:/cosa fate|di cosa vi occupate|servizi|cosa offrite|che lavoro/i,
   a:'Siamo Jessica e Michele. Creiamo siti su misura, prenotazioni online, risposte automatiche su WhatsApp e sito, e ti aiutiamo a farti trovare su Google. Lavoriamo soprattutto con centri estetici, parrucchieri e solarium.'},
  {k:'costo', q:'Quanto costa?', w:/cost|prezz|quanto vien|tariff|preventiv|budget|€|euro/i,
   a:'Dipende da cosa serve alla tua attività: i pacchetti sul sito sono solo punti di partenza. Dopo la consulenza gratuita ricevi un preventivo scritto, con tempi e costi chiari prima di iniziare.'},
  {k:'pren', q:'Prenotazioni online', w:/prenot|appuntament|agenda|calendar/i,
   a:'Le tue clienti prenotano da sole dal telefono, a qualsiasi ora, e ricevono il promemoria. Di solito lo aggiungiamo al sito che hai già, senza rifarlo.'},
  {k:'tempi', q:'In quanto tempo?', w:/quanto tempo|tempi|quando|settiman|giorni/i,
   a:'Un sito vetrina richiede di solito 2 o 3 settimane dai materiali al lancio. Ogni settimana vedi un\'anteprima vera dal tuo telefono. I tempi esatti li scriviamo nel preventivo.'},
  {k:'zona', q:'Dove lavorate?', w:/dove|zona|citt|online|di persona|venite/i,
   a:'Lavoriamo in tutta Italia: ci sentiamo in videochiamata o al telefono, e quando serve ci vediamo di persona.'},
  {k:'tech', q:'Non sono pratica di tecnologia', w:/pratic|tecnolog|difficil|non so usare|computer/i,
   a:'Nessun problema: ti spieghiamo tutto con parole semplici e ti lasciamo strumenti facili da usare anche dal telefono. E restiamo il tuo referente anche dopo.'}
];
const NEEDS = ['Sito nuovo o da rifare', 'Prenotazioni online', 'Risposte automatiche (WhatsApp, sito)', 'Farmi trovare su Google', 'Non lo so ancora'];
const SECTORS = ['Centro estetico', 'Parrucchiere o barbiere', 'Solarium', 'Altra attività'];

/* --- Interfaccia --- */
const root = document.createElement('div');
root.className = 'jmc';
root.innerHTML = `
<button class="jmc-open" type="button" aria-label="Apri la chat: scrivici, rispondiamo sempre" aria-expanded="false" aria-controls="jmcBox"><span class="jmc-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg></span><span class="jmc-lbl">Scrivici, rispondiamo sempre</span></button>
<section class="jmc-box" id="jmcBox" role="dialog" aria-modal="false" aria-labelledby="jmcTitle" hidden>
  <header class="jmc-head">
    <span class="jmc-av" aria-hidden="true">JM</span>
    <span><b id="jmcTitle">JM NextWeb</b><small><i></i>Attivo 24 ore su 24</small></span>
    <button class="jmc-x" type="button" aria-label="Chiudi la chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </header>
  <div class="jmc-log" aria-live="polite"></div>
  <div class="jmc-opts"></div>
  <form class="jmc-in" autocomplete="on">
    <input type="text" aria-label="Scrivi un messaggio" placeholder="Scrivi qui..." maxlength="400" enterkeyhint="send">
    <button type="submit" aria-label="Invia"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2-6z"/></svg></button>
  </form>
</section>`;
document.body.appendChild(root);
const $ = s => root.querySelector(s);
const openB = $('.jmc-open'), box = $('.jmc-box'), log = $('.jmc-log'), opts = $('.jmc-opts'), form = $('.jmc-in'), input = form.querySelector('input');

let started = false, t0 = 0;
const lead = {};
let step = 'faq';           // passo della conversazione
let expect = null;          // cosa ci aspettiamo dal campo di testo

function open(){
  box.hidden = false; openB.setAttribute('aria-expanded', 'true'); document.body.classList.add('jmc-on');
  if (!started){ started = true; t0 = Date.now(); welcome(); }
  setTimeout(() => (matchMedia('(pointer:fine)').matches ? input : box.querySelector('.jmc-x')).focus(), 50);
}
function close(){ box.hidden = true; openB.setAttribute('aria-expanded', 'false'); document.body.classList.remove('jmc-on'); openB.focus(); }
openB.addEventListener('click', () => box.hidden ? open() : close());
$('.jmc-x').addEventListener('click', close);
// i tasti, la rotella e il dito dentro la chat non devono muovere il sito sotto
['keydown', 'wheel', 'touchstart', 'touchmove', 'pointerdown', 'pointermove'].forEach(t => root.addEventListener(t, e => { if (t === 'keydown' && e.key === 'Escape' && !box.hidden) close(); e.stopPropagation(); }, {passive: true}));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
// qualsiasi link con data-chat o href="#chat" apre la chat
document.addEventListener('click', e => { const a = e.target.closest('[data-chat],a[href="#chat"]'); if (a && !root.contains(a)){ e.preventDefault(); open(); } });
if (location.hash === '#chat') setTimeout(open, 600);

/* --- Messaggi --- */
function say(html, delay){
  return new Promise(res => {
    const typing = document.createElement('div'); typing.className = 'jmc-m bot typing'; typing.innerHTML = '<i></i><i></i><i></i>';
    log.appendChild(typing); log.scrollTop = log.scrollHeight;
    setTimeout(() => { typing.remove(); const m = document.createElement('div'); m.className = 'jmc-m bot'; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; res(); }, RM ? 0 : (delay ?? Math.min(1100, 350 + html.length * 6)));
  });
}
function me(text){ const m = document.createElement('div'); m.className = 'jmc-m me'; m.textContent = text; log.appendChild(m); log.scrollTop = log.scrollHeight; }
function choices(list, multi){
  opts.innerHTML = '';
  if (!list) return;
  if (multi){
    const sel = new Set();
    list.forEach(t => { const b = btn(t, () => { sel.has(t) ? sel.delete(t) : sel.add(t); b.setAttribute('aria-pressed', sel.has(t)); go.disabled = !sel.size; }); b.setAttribute('aria-pressed', 'false'); });
    const go = btn('Avanti', () => multi([...sel]), 'go'); go.disabled = true;
  } else list.forEach(([t, fn, cls]) => btn(t, fn, cls));
}
function btn(t, fn, cls){ const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (cls) b.className = cls; b.addEventListener('click', fn); opts.appendChild(b); return b; }
function ask(placeholder, type, handler){ expect = handler; input.type = type || 'text'; input.placeholder = placeholder; input.autocomplete = type === 'tel' ? 'tel' : type === 'email' ? 'email' : 'on'; }

/* --- Inizio e domande --- */
async function welcome(){
  const h = new Date().getHours(), notte = h < 8 || h >= 20;
  await say('Ciao! Sono l\'assistente di <b>JM NextWeb</b>.', 500);
  await say(notte ? 'Ora Jessica e Michele non sono al computer, ma la tua richiesta arriva subito e ti ricontattano <b>entro 24 ore</b>.' : 'Rispondo alle domande più comuni e passo la tua richiesta a Jessica e Michele, che ti ricontattano <b>entro 24 ore</b>.');
  await say('Come posso aiutarti?', 300);
  menu();
}
function menu(extra){
  step = 'faq';
  ask('Scrivi una domanda...', 'text', freeText);
  const list = [['Vorrei una consulenza gratuita', () => { me('Vorrei una consulenza gratuita'); startLead(); }, 'go']];
  FAQ.filter(f => f.k !== extra).slice(0, 4).forEach(f => list.push([f.q, () => answer(f)]));
  choices(list);
}
async function answer(f){ me(f.q); choices(); await say(f.a); await say('Vuoi che Jessica e Michele ti ricontattino per parlarne?', 300); menu(f.k); }
async function freeText(text){
  if (step !== 'faq') return;
  const f = FAQ.find(x => x.w.test(text));
  if (/ciao|salve|buongiorno|buonasera/i.test(text) && text.length < 20){ choices(); await say('Ciao! Dimmi pure, oppure tocca una delle domande qui sotto.'); return menu(); }
  if (f){ choices(); await say(f.a); await say('Vuoi lasciare la tua richiesta? Ti ricontattiamo noi.', 300); return menu(f.k); }
  lead.domanda = text; choices();
  await say('Bella domanda. La giro direttamente a Jessica e Michele, così ti rispondono loro con calma.');
  startLead(true);
}

/* --- Raccolta della richiesta --- */
async function startLead(silent){
  step = 'lead';
  if (!silent) await say('Perfetto, bastano poche domande veloci.');
  await say('Come ti chiami?', 300);
  choices(); ask('Nome e cognome', 'text', v => { lead.nome = v; askSector(); });
}
async function askSector(){
  await say(`Piacere, ${esc(lead.nome.split(' ')[0])}! Che tipo di attività hai?`);
  ask('Oppure scrivila qui', 'text', v => { choices(); lead.settore = v; askBiz(); });
  choices(SECTORS.map(s => [s, () => { me(s); choices(); if (s === 'Altra attività'){ say('Che attività è?'); ask('Es. studio di massaggi', 'text', v => { lead.settore = v; askBiz(); }); } else { lead.settore = s; askBiz(); } }]));
}
async function askBiz(){
  await say('Come si chiama la tua attività?');
  ask('Nome dell\'attività', 'text', v => { lead.attivita = v; askCity(); });
}
async function askCity(){
  await say('In che città?', 300);
  ask('Città', 'text', v => { lead.citta = v; askNeed(); });
}
async function askNeed(){
  await say('Cosa ti interessa? Puoi sceglierne più di uno.');
  ask('Oppure scrivilo qui', 'text', v => { choices(); lead.esigenza = v; askMore(); });
  choices(NEEDS, sel => { me(sel.join(', ')); choices(); lead.esigenza = sel.join(', '); askMore(); });
}
async function askMore(){
  if (lead.domanda){ lead.messaggio = lead.domanda; return askHow(); }
  await say('Vuoi aggiungere qualcosa? Ad esempio cosa ti fa perdere più tempo oggi.');
  ask('Scrivi qui (facoltativo)', 'text', v => { choices(); lead.messaggio = v; askHow(); });
  choices([['Salta', () => { me('Salta'); choices(); lead.messaggio = ''; askHow(); }]]);
}
async function askHow(){
  await say('Come preferisci essere ricontattato?');
  input.placeholder = 'Scegli qui sotto'; expect = null;
  choices(['WhatsApp', 'Telefonata', 'Email'].map(c => [c, () => { me(c); choices(); lead.preferenza = c; askContact(); }]));
}
async function askContact(){
  if (lead.preferenza === 'Email'){
    await say('Qual è la tua email?');
    ask('nome@esempio.it', 'email', v => { if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)) return say('Mi sembra che manchi qualcosa: controlla l\'email e riscrivila.'); lead.email = v; summary(); });
  } else {
    await say('Qual è il tuo numero di cellulare?');
    ask('Es. 333 123 4567', 'tel', v => { const n = v.replace(/[^\d+]/g, ''); if (n.replace(/\D/g, '').length < 8) return say('Il numero sembra incompleto: riscrivilo per favore.'); lead.telefono = n; summary(); });
  }
}
async function summary(){
  expect = null; input.placeholder = 'Controlla e invia';
  const r = [['Nome', lead.nome], ['Attività', `${lead.attivita} (${lead.settore}), ${lead.citta}`], ['Ti interessa', lead.esigenza], ['Messaggio', lead.messaggio], ['Contatto', `${lead.preferenza}: ${lead.telefono || lead.email}`]].filter(x => x[1]);
  await say('Ecco la tua richiesta:<dl>' + r.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('') + '</dl>');
  await say('<small>Usiamo questi dati solo per ricontattarti su questa richiesta, mai per altro. <a href="privacy.html" target="_blank" rel="noopener">Informativa privacy</a></small>', 200);
  choices([['Invia la richiesta', send, 'go'], ['Ricomincia', () => { me('Ricomincia'); for (const k in lead) delete lead[k]; startLead(); }]]);
}

/* --- Invio --- */
function text(){
  return [`Ciao JM NextWeb, sono ${lead.nome}.`, `Attività: ${lead.attivita} (${lead.settore}), ${lead.citta}.`, `Mi interessa: ${lead.esigenza}.`, lead.messaggio ? `Messaggio: ${lead.messaggio}` : '', `Preferisco essere ricontattato via ${lead.preferenza}: ${lead.telefono || lead.email}.`].filter(Boolean).join('\n');
}
function fallbackLinks(){
  const t = encodeURIComponent(text()), l = [];
  if (CFG.whatsapp) l.push(`<a class="jmc-a" href="https://wa.me/${CFG.whatsapp}?text=${t}" target="_blank" rel="noopener">Invia su WhatsApp</a>`);
  if (CFG.email) l.push(`<a class="jmc-a" href="mailto:${CFG.email}?subject=${encodeURIComponent('Richiesta dalla chat - ' + lead.attivita)}&body=${t}">Invia per email</a>`);
  return l.join(' ');
}
async function send(){
  me('Invia la richiesta'); choices(); input.placeholder = '';
  let ok = false;
  if (CFG.endpoint && Date.now() - t0 > 4000){
    const data = Object.assign({}, lead, {pagina: location.href, ora: new Date().toISOString(), canale: 'Chat del sito'});
    try {
      // text/plain evita il controllo preliminare del browser: lo script Google lo legge lo stesso
      await fetch(CFG.endpoint, {method: 'POST', mode: 'no-cors', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(data)});
      ok = true;
    } catch (e) { ok = false; }
  }
  if (ok){
    step = 'done';
    await say(`Fatto, richiesta ricevuta! Jessica e Michele ti ricontattano via <b>${esc(lead.preferenza)}</b> entro 24 ore.`);
    await say('Se vuoi, intanto puoi guardare le schede del sito. Buona giornata!', 300);
    choices([['Chiudi la chat', () => close()]]);
  } else {
    step = 'done';
    await say('Ultimo passo: tocca qui sotto per inviarla, il messaggio è già scritto.<br>' + fallbackLinks());
  }
}

/* --- Campo di testo --- */
form.addEventListener('submit', e => {
  e.preventDefault();
  const v = input.value.trim(); if (!v) return;
  input.value = '';
  me(v);
  if (expect) expect(v); else say('Tocca una delle scelte qui sotto.');
});

window.jmChat = {open, close};
})();
