/* JM NextWeb v14: prima pagina con la foto, poi dentro una sfera con le icone 3D cliccabili */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* --- Attività di esempio usata nelle demo (salone) --- */
const BIZ = {
  parrucchiere: {label:'Parrucchiere e barbiere', name:'Atelier Capelli Aurora', tag:'Taglio, colore e piega su misura', acc:'#ff7ac8', acc2:'#7b2ff7', who:'Aurora',
    svc:[['Taglio e piega','35 €'],['Colore','55 €'],['Barba','15 €']], cta:'Prenota il taglio',
    pings:[['Nuova prenotazione','Giulia, sabato 10:30'],['Promemoria inviato','a 6 clienti di domani'],['Nuova recensione','★★★★★ "Sempre perfetta!"']],
    chat:{posto:'Sì! Domani ho libero alle 11:00 e alle 16:30. Vuoi che ti fissi il taglio e piega alle 11:00?', costo:'Taglio e piega 35 €, colore da 55 €. Se vuoi ti preparo un pacchetto colore + piega a 80 €.', sposta:'Certo. Giovedì posso spostarti alle 15:00 o venerdì alle 10:00. Quale preferisci?', ok:'Fatto! Ti ho prenotato domani alle 11:00. Ti arriva un promemoria la mattina.'}},
  estetica: {label:'Centro estetico', name:'Lumière Beauty Lab', tag:'Trattamenti viso e corpo', acc:'#ffb38a', acc2:'#d6336c', who:'Lumière',
    svc:[['Pulizia viso','45 €'],['Massaggio 50 min','60 €'],['Manicure','25 €']], cta:'Prenota un trattamento',
    pings:[['Nuova prenotazione','Sara, martedì 17:00'],['Pacchetto venduto','5 massaggi, pagato online'],['Nuova recensione','★★★★★ "Mani d\'oro"']],
    chat:{posto:'Sì, domani ho disponibilità alle 10:00 e alle 18:00. Per quale trattamento?', costo:'Pulizia viso 45 €, massaggio 50 minuti 60 €, manicure 25 €. Il pacchetto 5 massaggi è a 270 €.', sposta:'Nessun problema: giovedì alle 12:00 o venerdì alle 17:30 sono liberi.', ok:'Perfetto, prenotato domani alle 18:00. Ti mando un promemoria con l\'indirizzo.'}},
  medico: {label:'Studio medico o dentista', name:'Studio Dentistico Riva', tag:'Il tuo sorriso, in buone mani', acc:'#7ef0d4', acc2:'#0f8b8d', who:'Studio Riva',
    svc:[['Prima visita','Gratuita'],['Igiene dentale','80 €'],['Sbiancamento','da 250 €']], cta:'Prenota una visita',
    pings:[['Nuova visita prenotata','Marco R., lunedì 9:00'],['Richiamo igiene','inviato a 12 pazienti'],['Disdetta coperta','posto riassegnato in 4 minuti']],
    chat:{posto:'Domani c\'è posto alle 9:30 con la dottoressa Riva. Desidera prenotare una prima visita?', costo:'La prima visita è gratuita. L\'igiene dentale costa 80 €. Per altri trattamenti il preventivo si fa in visita.', sposta:'Certo. Posso spostare l\'appuntamento a giovedì alle 14:00 o venerdì alle 11:30.', ok:'Prenotazione confermata per domani alle 9:30. Riceverà un promemoria il giorno prima.'}},
  ristorante: {label:'Ristorante o bar', name:'Osteria del Porto', tag:'Pesce fresco e cucina di casa', acc:'#ffd166', acc2:'#e4572e', who:'Osteria',
    svc:[['Menù degustazione','45 €'],['Pranzo di lavoro','15 €'],['Asporto','dalle 19']], cta:'Prenota un tavolo',
    pings:[['Tavolo prenotato','4 persone, sabato 20:30'],['Ordine asporto','2 fritture, ritiro 19:45'],['Nuova recensione','★★★★★ "Il miglior crudo"']],
    chat:{posto:'Domani sera ho un tavolo alle 20:00 o alle 21:30. Per quante persone?', costo:'Il menù degustazione è 45 € a persona, il pranzo di lavoro 15 €. Vuoi vedere il menù del giorno?', sposta:'Certo, posso spostare la prenotazione a sabato alle 20:30 o domenica a pranzo.', ok:'Tavolo per 2 confermato domani alle 20:00. A presto!'}},
  palestra: {label:'Palestra o personal trainer', name:'Forma Studio Fitness', tag:'Allenamenti su misura, risultati veri', acc:'#b6ff5c', acc2:'#1677ff', who:'Forma',
    svc:[['Lezione di prova','Gratuita'],['Personal 1:1','40 €'],['Abbonamento mese','59 €']], cta:'Prenota la prova gratuita',
    pings:[['Prova prenotata','Luca, mercoledì 18:30'],['Abbonamento rinnovato','pagato online'],['Corso pieno','lista d\'attesa avvisata']],
    chat:{posto:'Domani ci sono posti alle 7:00, 13:00 e 19:00. Ti prenoto la lezione di prova gratuita?', costo:'L\'abbonamento mensile è 59 €, il personal training 40 € a seduta. La prima lezione è gratis.', sposta:'Ok! Posso spostarti a giovedì alle 19:00 o venerdì alle 7:00.', ok:'Prova prenotata domani alle 19:00. Porta scarpe pulite e una borraccia!'}},
  professionista: {label:'Professionista o studio', name:'Studio Bianchi Consulenze', tag:'Commercialista per partite IVA e famiglie', acc:'#9fb7ff', acc2:'#3046c9', who:'Studio Bianchi',
    svc:[['Prima consulenza','30 min gratis'],['Dichiarazione 730','da 60 €'],['Apertura P. IVA','da 150 €']], cta:'Prenota una consulenza',
    pings:[['Consulenza prenotata','Elena, giovedì 15:00'],['Documenti ricevuti','730 di 3 clienti'],['Scadenza ricordata','a 18 clienti via email']],
    chat:{posto:'Domani ho uno spazio alle 11:00 o alle 16:00, anche in videochiamata. Le fisso la prima consulenza gratuita?', costo:'La prima consulenza di 30 minuti è gratuita. Il 730 parte da 60 €, l\'apertura della partita IVA da 150 €.', sposta:'Certo. Posso proporle giovedì alle 10:00 o venerdì alle 15:00.', ok:'Consulenza fissata domani alle 16:00. Le invio il link e l\'elenco dei documenti da portare.'}}
};
BIZ.generico = {label:'Attività su appuntamento', name:'Studio Nova', tag:'Il tuo servizio, su appuntamento', acc:'#3fd4ff', acc2:'#1677ff', who:'Nova',
  svc:[['Primo appuntamento','40 €'],['Pacchetto 5 incontri','160 €'],['Consulenza','Gratuita']], cta:'Prenota ora',
  pings:[['Nuova prenotazione','Giulia, sabato 10:30'],['Promemoria inviato','a 6 clienti di domani'],['Nuova recensione','★★★★★ "Servizio impeccabile!"']],
  chat:{posto:'Sì! Domani c\'è posto alle 11:00 e alle 16:30. Vuoi che ti fissi l\'appuntamento alle 11:00?', costo:'Il primo appuntamento costa 40 €, il pacchetto da 5 incontri 160 €. La consulenza iniziale è gratuita.', sposta:'Certo. Posso spostarlo a venerdì alle 10:00. Ti va bene?', ok:'Fatto! Ti ho prenotato domani alle 11:00. Ti arriva un promemoria il giorno prima.', okSposta:'Fatto! Ho spostato il tuo appuntamento a venerdì alle 10:00. Ti arriva un promemoria il giorno prima.'}};
const bizKey = 'generico';

/* --- Telefono a strati --- */
const P = {
  listen: () => `<div class="s-listen"><small>Consulenza con JM NextWeb</small>
      <p>Raccontaci la tua giornata: cosa ti porta via più tempo?</p>
      <p class="me">Rispondere ai messaggi per gli appuntamenti, anche la sera.</p>
      <p>E i clienti nuovi come ti trovano?</p>
      <p class="me">Passaparola. Su Google quasi niente.</p>
      <p>Perfetto, partiamo da qui.</p></div>`,
  wire: () => `<div class="s-wire"><i></i><i class="h"></i><em>Foto e messaggio principale</em><div><i class="s"></i> <i class="s"></i></div><em>Servizi e prezzi</em><i></i><i></i><em>Pulsante prenota</em><div class="quote"><b>✓ Preventivo pronto</b>Tempi e costi scritti prima di iniziare</div></div>`,
  site: b => `<div class="s-site"><div class="sh"><b>${esc(b.name)}</b><span></span></div>
      <div class="shero"><b>${esc(b.name)}</b><small>${esc(b.tag)}</small><span class="sbtn">${esc(b.cta)}</span></div>
      <div class="svc">${b.svc.map(s=>`<div>${esc(s[0])}<span>${esc(s[1])}</span></div>`).join('')}</div>
      <div class="stars"><b>★★★★★</b> 4,9 su Google</div>
      <div class="sbar"><span>${esc(b.cta)}</span><i aria-hidden="true">✆</i></div></div>`,
  book: b => { const d = ['Lun','Mar','Mer','Gio','Ven'], n = [8,9,10,11,12];
    return `<div class="s-book"><span class="grab"></span><b>${esc(b.cta)}</b>
      <div class="days">${d.map((x,i)=>`<span class="${i===1?'on':''}">${x}<small>${n[i]}</small></span>`).join('')}</div>
      <div class="hrs">${['9:30','11:00','15:30','17:00'].map((h,i)=>`<span class="${i===1?'on':''}">${h}</span>`).join('')}</div>
      <div class="conf"><i>✓</i>Confermato, promemoria programmato</div></div>`; },
  notif: b => `<div class="s-notif">${b.pings.map(p=>`<div class="nt"><i>✓</i><span><b>${esc(p[0])}</b>${esc(p[1])}</span></div>`).join('')}</div>`
};
const phoneHTML = b => `<div class="scr">${P.listen()}${P.wire()}${P.site(b)}${P.book(b)}</div>`;
const explodeHTML = b => `<div class="ly base"><div class="scr">${P.listen()}</div></div>
  <div class="ly wire"><div class="scr">${P.wire()}</div><span class="tag">Struttura</span></div>
  <div class="ly design"><div class="scr">${P.site(b)}</div><span class="tag">Design su misura</span></div>
  <div class="ly book"><div class="scr">${P.book(b)}</div><span class="tag">Prenotazioni</span></div>
  <div class="ly notif"><div class="scr">${P.notif(b)}</div></div>`;
/* --- 3D: utilità --- */
const HAS3D = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
// three.js si scarica solo quando serve: al primo gesto del visitatore o qualche secondo dopo il caricamento
let threeP = null;
function loadThree(){
  if (!HAS3D) return Promise.reject();
  if (!threeP) threeP = new Promise((ok, ko) => { const sc = document.createElement('script'); sc.src = 'assets/vendor/three.min.js'; sc.onload = ok; sc.onerror = ko; document.head.appendChild(sc); });
  return threeP;
}
if (!HAS3D) document.documentElement.classList.add('no-gl');
const SMALL = matchMedia('(max-width:700px)').matches;
function dotTexture(inner, outer){
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0, inner); r.addColorStop(.35, outer); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0,0,64,64); return new THREE.CanvasTexture(c);
}
function whenVisible(el, cb){ new IntersectionObserver(([en]) => cb(en.isIntersecting), {rootMargin:'100px'}).observe(el); }
/* --- Prima pagina, ingresso dentro la sfera, icone 3D cliccabili in fila sulla parete --- */
const STS = $$('.st'), NST = STS.length, body = document.body;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
let stage = 'intro', openIdx = -1, glOK = false;
const ring = $('#ring'), back = $('#back'), hint = $('#hint'), FX = $('#fx'), dotsEl = $('#dots');
STS.forEach(st => { st.setAttribute('aria-label', st.dataset.name); $$(':scope > .card > *', st).forEach((el, i) => el.style.setProperty('--i', i)); });
// sopra ogni icona 3D c'è un pulsante vero (trasparente) con l'etichetta: funziona anche da tastiera
const TL = STS.map((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ic3'; b.dataset.i = i;
  b.setAttribute('aria-label', `${s.dataset.name}: ${s.dataset.desc || ''}`);
  b.innerHTML = `<img src="assets/icone/${s.id}.webp" alt="" loading="lazy" decoding="async"><span class="lb" aria-hidden="true">${s.dataset.name}<small>Tocca per aprire</small></span>`; ring.appendChild(b); return b; });
dotsEl.innerHTML = STS.map(() => '<i></i>').join('');
const DOTS = $$('i', dotsEl);
// motore 3D (se manca, le icone diventano pulsanti piatti in fila)
let W3 = {yaw:0, enter(){}, toIntro(){}, focus(){ return 0; }, unfocus(){}};

// cursore con la scritta "Scorri ed entra"
const cursor = $('#cursor');
if (FINE && !RM){
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; body.classList.add('has-cursor'); }, {passive:true});
  (function loop(){ cx += (tx - cx) * .18; cy += (ty - cy) * .18; cursor.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
}

// prima pagina: gli strati si spostano col mouse (o piano da soli sul telefono) e la polvere di luce galleggia
(function(){
  const intro = $('#inizio'), cv = $('#dust'), g = cv.getContext('2d');
  let px = 0, py = 0, tx = 0, ty = 0, W = 0, H = 0, dpr = 1, parts = [], sparks = [], nextSpark = 2, last = 0;
  function size(){ dpr = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
    const n = Math.round(Math.min(160, W * H / 12000));
    parts = Array.from({length:n}, () => ({x:Math.random(), y:Math.random(), z:.2 + Math.random() * .8, s:Math.random() * Math.PI * 2})); }
  addEventListener('resize', size); size();
  if (FINE) addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, {passive:true});
  (function loop(now){
    requestAnimationFrame(loop);
    if (stage !== 'intro' && stage !== 'entering') return;
    const t = now / 1000;
    if (!FINE){ tx = Math.sin(t * .25) * .5; ty = Math.cos(t * .2) * .3; }
    px += (tx - px) * .06; py += (ty - py) * .06;
    if (!RM){ intro.style.setProperty('--px', px.toFixed(4)); intro.style.setProperty('--py', py.toFixed(4)); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    for (const p of parts){
      if (!RM){ p.y -= .00018 * p.z; if (p.y < -.02) p.y = 1.02; }
      const x = p.x * W - px * 40 * p.z + Math.sin(t * .4 + p.s) * 8 * p.z, y = p.y * H - py * 24 * p.z, r = .6 + p.z * 1.8;
      const a = (.25 + .55 * p.z) * (.6 + .4 * Math.sin(t * 1.3 + p.s));
      g.fillStyle = `rgba(${p.z > .8 ? '220,248,255' : '120,215,255'},${a.toFixed(3)})`;
      g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
      if (p.z > .85){ g.fillStyle = `rgba(63,212,255,${(a * .15).toFixed(3)})`; g.beginPath(); g.arc(x, y, r * 5, 0, 6.283); g.fill(); }
    }
    // scintille azzurre: ogni tanto una attraversa lo sfondo in diagonale, come lungo la X
    if (!RM){
      const dt = Math.min(.05, last ? t - last : 0); last = t;
      if (t > nextSpark && sparks.length < 2){
        nextSpark = t + 3 + Math.random() * 4;
        const sx = Math.random() < .5 ? -1 : 1, sy = Math.random() < .5 ? -1 : 1, v = .16 + Math.random() * .1;
        sparks.push({x:.25 + Math.random() * .6, y:.15 + Math.random() * .6, vx:sx * v, vy:sy * v * W / H * .62, b:t, l:1.6 + Math.random() * .8});
      }
      sparks = sparks.filter(k => t - k.b < k.l);
      for (const k of sparks){
        k.x += k.vx * dt; k.y += k.vy * dt;
        const a = Math.sin((t - k.b) / k.l * Math.PI), hx = k.x * W, hy = k.y * H, ex = hx - k.vx * W * .35, ey = hy - k.vy * H * .35;
        const gr = g.createLinearGradient(ex, ey, hx, hy); gr.addColorStop(0, 'rgba(63,212,255,0)'); gr.addColorStop(1, `rgba(200,244,255,${(.9 * a).toFixed(3)})`);
        g.strokeStyle = gr; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex, ey); g.lineTo(hx, hy); g.stroke();
        g.fillStyle = `rgba(63,212,255,${(.25 * a).toFixed(3)})`; g.beginPath(); g.arc(hx, hy, 7, 0, 6.283); g.fill();
        g.fillStyle = `rgba(235,251,255,${a.toFixed(3)})`; g.beginPath(); g.arc(hx, hy, 1.8, 0, 6.283); g.fill();
      }
    }
  })(performance.now());
})();

/* --- Il giro delle icone: si scorre a destra e a sinistra --- */
let STEP = .5, HFOV = 1.2, yaw = 0, yawT = 0, vel = 0, drag = null, moved = false, ringI = 0;
const prevB = $('#prev'), nextB = $('#next');
function layout(){
  const a = innerWidth / innerHeight;
  HFOV = 2 * Math.atan(Math.tan(25 * Math.PI / 180) * a);
  STEP = innerWidth <= 700 ? .4 : .6;
  yaw = yawT = ringI * STEP;
}
addEventListener('resize', layout); layout();
const clampYaw = y => Math.min((NST - 1) * STEP, Math.max(0, y));
function go(i){ ringI = Math.max(0, Math.min(NST - 1, i)); yawT = ringI * STEP; prevB.disabled = ringI === 0; nextB.disabled = ringI === NST - 1; }
prevB.addEventListener('click', () => { go(ringI - 1); hint.classList.add('gone'); });
nextB.addEventListener('click', () => { go(ringI + 1); hint.classList.add('gone'); });
go(0);
const sphereEl = $('#sfera');
// quale icona c'è sotto il dito o il mouse (dalla posizione sullo schermo)
function tileAt(x, y){
  let best = -1, bd = 1e9;
  TL.forEach((b, i) => { if (b.style.visibility === 'hidden' || +b.style.opacity < .3) return; const r = b.getBoundingClientRect(), l = b.querySelector('.lb').getBoundingClientRect();
    const inIcon = x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 6 && y <= r.bottom + 40;
    const inLabel = x >= l.left - 14 && x <= l.right + 14 && y >= l.top - 10 && y <= l.bottom + 14;
    if (inIcon || inLabel){ const d = Math.abs(i * STEP - yaw); if (d < bd){ bd = d; best = i; } } });
  return best;
}
let hov = -1;
function setHover(i){ if (i === hov) return; if (hov >= 0) TL[hov].classList.remove('hov'); hov = i; if (i >= 0) TL[i].classList.add('hov'); sphereEl.classList.toggle('over', i >= 0); W3.hover = i; }
sphereEl.addEventListener('pointerdown', e => { if (stage !== 'sphere' || openIdx >= 0 || e.target.closest('.nav')) return; drag = {x:e.clientX, x0:e.clientX, id:e.pointerId, t:performance.now()}; moved = false; vel = 0; });
addEventListener('pointermove', e => {
  if (!drag){ if (FINE && stage === 'sphere' && openIdx < 0) setHover(e.target.closest('.nav') ? -1 : tileAt(e.clientX, e.clientY)); return; }
  if (e.pointerId !== drag.id) return;
  const now = performance.now();
  // sotto gli 8 pixel è un tocco, non un trascinamento
  if (!moved && Math.abs(e.clientX - drag.x0) < 8) return;
  if (!moved){ moved = true; drag.x = e.clientX; setHover(-1); hint.classList.add('gone'); }
  const dx = e.clientX - drag.x; drag.x = e.clientX;
  const dy = -dx * HFOV / innerWidth; yaw = yawT = Math.min((NST - 1) * STEP + .15, Math.max(-.15, yaw + dy)); vel = dy / Math.max(8, now - drag.t) * 16; drag.t = now; });
addEventListener('pointerup', e => {
  if (!drag || e.pointerId !== drag.id) return; const wasMoved = moved; drag = null; moved = false;
  if (wasMoved){ go(Math.round(clampYaw(yaw + vel * 8) / STEP)); return; }
  const i = tileAt(e.clientX, e.clientY); if (i >= 0) openPanel(i);
});
addEventListener('pointercancel', () => { if (drag){ drag = null; if (moved) go(Math.round(clampYaw(yaw) / STEP)); moved = false; } });
let wheelLock = 0;
addEventListener('wheel', e => {
  if (stage === 'intro'){ if (e.deltaY > 4){ e.preventDefault(); enter(); } return; }
  if (stage !== 'sphere' || openIdx >= 0) return;
  e.preventDefault(); const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  if (Math.abs(d) < 6 || performance.now() < wheelLock) return; wheelLock = performance.now() + 450; go(ringI + (d > 0 ? 1 : -1)); hint.classList.add('gone');
}, {passive:false});
// da tastiera (Invio o spazio sull'icona selezionata)
ring.addEventListener('click', e => { const b = e.target.closest('.ic3'); if (b && e.detail === 0) openPanel(+b.dataset.i); });
ring.addEventListener('focusin', e => { const b = e.target.closest('.ic3'); if (b && openIdx < 0) go(+b.dataset.i); });
// versione senza 3D: pulsanti in fila che scorrono
function placeFlat(){ const W = innerWidth, H = innerHeight, sz = Math.min(W * .42, 170);
  TL.forEach((b, i) => { const d = i * STEP - yaw, x = W / 2 + d / HFOV * W; b.style.width = b.style.height = sz + 'px'; b.style.transform = `translate(${x - sz / 2}px,${H / 2 - sz / 2}px)`; const o = Math.max(0, 1 - Math.abs(d) / (HFOV * .7)); b.style.opacity = o.toFixed(2); b.style.visibility = o > .02 ? 'visible' : 'hidden'; }); }
let lastT = performance.now();
(function spin(now){
  requestAnimationFrame(spin);
  const dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
  if (stage === 'intro' && Math.abs(yaw) < 1e-4) return;
  if (!drag) yaw += (yawT - yaw) * (RM ? 1 : 1 - Math.exp(-dt * 6));
  const c = Math.round(clampYaw(yaw) / STEP);
  TL.forEach((b, i) => b.classList.toggle('cur', i === c));
  DOTS.forEach((d, i) => d.classList.toggle('on', i === c));
  W3.yaw = yaw; W3.cur = c;
  if (!glOK) placeFlat();
})(lastT);

/* --- Ingresso, apertura e chiusura dei contenuti --- */
const ENTER_MS = 1950;   // ingresso nella sfera: +30% (prima 1500)
function enter(then, early){
  if (stage !== 'intro') return;
  stage = 'entering'; body.classList.add('go');
  W3.enter();
  setTimeout(() => { stage = 'sphere'; body.classList.remove('at-start'); body.classList.add('in-sphere'); if (then) then(); }, RM ? 0 : (early || ENTER_MS));
}
function toIntro(){
  if (stage === 'intro' || stage === 'entering') return;
  closePanel(true);
  stage = 'intro'; body.classList.remove('in-sphere', 'go'); body.classList.add('at-start'); W3.toIntro(); go(0);
}
function openPanel(i){
  // dalla prima pagina: l'icona giusta è già davanti e la scheda parte prima della fine dell'ingresso (in tutto circa 2 secondi)
  if (stage === 'intro'){ go(i); yaw = yawT; enter(() => openPanel(i), 1430); return; }
  if (stage !== 'sphere') return;
  if (openIdx === i) return;
  if (openIdx >= 0){ closePanel(true); setTimeout(() => openPanel(i), RM ? 0 : 700); return; }
  // prima l'icona arriva davanti, poi ci si entra
  const far = Math.abs(yaw - i * STEP) > STEP * .3; go(i); hint.classList.add('gone'); setHover(-1);
  stage = 'opening'; openIdx = i;
  setTimeout(() => {
    body.classList.add('panel-open');
    const st = STS[i], wait = RM ? 0 : W3.focus(i);
    setTimeout(() => {
      st.classList.add('show'); void st.offsetWidth; st.classList.add('on'); st.setAttribute('role', 'dialog'); st.setAttribute('aria-modal', 'true');
      back.hidden = false; stage = 'sphere';
      st.dispatchEvent(new CustomEvent('arrive'));
      const h = $('h2', st); if (h){ h.tabIndex = -1; h.focus({preventScroll:true}); }
    }, wait);
  }, far && !RM ? 650 : 0);
}
function closePanel(quiet){
  if (openIdx < 0) return;
  const st = STS[openIdx], i = openIdx; openIdx = -1;
  st.classList.remove('on'); st.removeAttribute('role'); st.removeAttribute('aria-modal'); body.classList.remove('panel-open'); back.hidden = true;
  setTimeout(() => { if (!st.classList.contains('on')) st.classList.remove('show'); }, RM ? 0 : 900);
  W3.unfocus(i);
  if (!quiet) TL[i].focus({preventScroll:true});
}

// come si entra dalla prima pagina: rotella (sopra), dito, tasti o clic
let ty0 = null;
addEventListener('touchstart', e => { ty0 = e.touches[0].clientY; }, {passive:true});
addEventListener('touchmove', e => { if (stage === 'intro' && ty0 !== null && ty0 - e.touches[0].clientY > 30){ ty0 = null; enter(); } }, {passive:true});
addEventListener('keydown', e => {
  if (stage === 'intro' && ['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key) && !e.target.closest('a,button')){ e.preventDefault(); enter(); }
  if (stage === 'sphere' && openIdx < 0 && !e.target.closest('input,textarea')){ if (e.key === 'ArrowRight') go(ringI + 1); if (e.key === 'ArrowLeft') go(ringI - 1); }
  if (e.key === 'Escape' && openIdx >= 0) closePanel();
});
$('#enter').addEventListener('click', () => enter());
const swipeBtn = document.getElementById('swipe'); if (swipeBtn) swipeBtn.addEventListener('click', () => enter());
$('#inizio').addEventListener('click', e => { if (!e.target.closest('a,button')) enter(); });
back.addEventListener('click', () => closePanel());
// i link interni (#contatto, #inizio...) aprono il contenuto giusto
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href').slice(1);
  if (id === 'inizio'){ e.preventDefault(); if (openIdx >= 0 && stage === 'sphere') closePanel(); else toIntro(); return; }
  const i = STS.findIndex(s => s.id === id); if (i < 0) return;
  e.preventDefault(); openPanel(i);
});
// menu semplice: su telefono e schermi medi si apre con il pulsante "Menu"
const menu = $('#menu'), menuBtn = $('#menuBtn');
function setMenu(on){ menu.classList.toggle('open', on); menuBtn.setAttribute('aria-expanded', on); }
menuBtn.addEventListener('click', e => { e.stopPropagation(); setMenu(!menu.classList.contains('open')); });
document.addEventListener('click', e => { if (menu.classList.contains('open') && (!menu.contains(e.target) || e.target.closest('a'))) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')){ setMenu(false); menuBtn.focus(); } });
// tocco fuori dal contenuto: si torna nella sfera
STS.forEach(st => st.addEventListener('click', e => { if (e.target === st) closePanel(); }));

function startWorld(){ try { (function world(){
  if (!HAS3D || !window.THREE) return;
  const cv = $('#scene');
  const r = new THREE.WebGLRenderer({canvas:cv, antialias:!SMALL, powerPreference:SMALL ? 'low-power' : 'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio || 1, SMALL ? 2.5 : 2)); r.setClearColor(0x020817, 1);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 600); cam.rotation.order = 'YXZ'; sc.add(cam);
  const ADD = THREE.AdditiveBlending, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const RS = 30;
  const world = new THREE.Group(); sc.add(world); world.scale.setScalar(.0001);
  // stelle fuori dalla sfera
  const NS = SMALL ? 600 : 1400, sp = new Float32Array(NS * 3);
  for (let i = 0; i < NS; i++){ const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, q = Math.sqrt(1 - u * u), d = 120 + Math.random() * 200; sp.set([q * Math.cos(th) * d, u * d, q * Math.sin(th) * d], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  sc.add(new THREE.Points(sg, new THREE.PointsMaterial({size:.9, map:dotTexture('#fff', 'rgba(159,216,255,.5)'), transparent:true, opacity:.8, blending:ADD, depthWrite:false})));
  // la sfera: guscio esterno, parete interna, rete luminosa
  const shellV = 'varying vec3 n; varying vec3 v; varying vec3 p; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = normalize(-mv.xyz); p = position; gl_Position = projectionMatrix * mv; }';
  world.add(new THREE.Mesh(new THREE.SphereGeometry(RS, 64, 40), new THREE.ShaderMaterial({transparent:true, depthWrite:false, side:THREE.FrontSide, vertexShader:shellV,
    fragmentShader:'varying vec3 n; varying vec3 v; varying vec3 p; void main(){ float f = pow(1.0 - max(dot(n, v), 0.0), 2.0); gl_FragColor = vec4(mix(vec3(.01, .05, .16), vec3(.25, .83, 1.0), f), .55 + f * .4); }'})));
  world.add(new THREE.Mesh(new THREE.SphereGeometry(RS * .995, 64, 40), new THREE.ShaderMaterial({side:THREE.BackSide, vertexShader:shellV,
    fragmentShader:'varying vec3 p; void main(){ float y = p.y / 30.0; float band = exp(-pow(y * 4.0, 2.0)); vec3 c = mix(vec3(.008, .025, .08), vec3(.03, .12, .32), band * .9 + max(-y, 0.0) * .25); c += vec3(.12, .45, .75) * pow(band, 6.0) * .35; gl_FragColor = vec4(c, 1.0); }'})));
  const G = new THREE.Group(); world.add(G);
  G.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(RS * .99, SMALL ? 3 : 4)), new THREE.LineBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.12, blending:ADD, depthWrite:false})));
  G.add(new THREE.Points(new THREE.IcosahedronGeometry(RS * .985, SMALL ? 5 : 6), new THREE.PointsMaterial({size:.22, map:dotTexture('#e9fbff', 'rgba(63,212,255,.5)'), transparent:true, opacity:.8, blending:ADD, depthWrite:false})));
  [-.32, .32].forEach(y => { const rr = RS * Math.sqrt(1 - y * y) * .985, m = new THREE.Mesh(new THREE.TorusGeometry(rr, .05, 6, 200), new THREE.MeshBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.5, blending:ADD, depthWrite:false})); m.rotation.x = Math.PI / 2; m.position.y = RS * y; world.add(m); });
  const floor = new THREE.PolarGridHelper(RS * .9, 24, 10, 96, 0x1677ff, 0x0d3070); floor.position.y = -RS * .42; floor.material.transparent = true; floor.material.opacity = .45; world.add(floor);
  const ND = SMALL ? 220 : 600, dp = new Float32Array(ND * 3);
  for (let i = 0; i < ND; i++){ const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, q = Math.sqrt(1 - u * u), d = 6 + Math.random() * 20; dp.set([q * Math.cos(th) * d, u * d * .6, q * Math.sin(th) * d], i * 3); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({size:.25, map:dotTexture('#fff', 'rgba(63,212,255,.5)'), transparent:true, opacity:.7, blending:ADD, depthWrite:false})); world.add(dust);
  // luci per le icone
  world.add(new THREE.AmbientLight(0x6688cc, .55));
  const key = new THREE.PointLight(0xbff3ff, 1.6, 60); key.position.set(0, 6, 0); world.add(key);
  const fill = new THREE.DirectionalLight(0x3fd4ff, .6); fill.position.set(-5, 3, 4); world.add(fill);

  /* --- le icone 3D: immagini realistiche lontane nella sfera --- */
  const RR = 21, ICON_Y = .2, SCALE = SMALL ? 1.05 : 1.35, IW = 4.4 * SCALE;
  const loader = new THREE.TextureLoader(), maxAn = r.capabilities.getMaxAnisotropy();
  const planeGeo = new THREE.PlaneGeometry(IW, IW);
  const icons = STS.map((s, i) => {
    const holder = new THREE.Group(), a = i * STEP; holder.position.set(Math.sin(a) * RR, ICON_Y, -Math.cos(a) * RR); holder.rotation.set(0, -a, 0); world.add(holder);
    const tex = loader.load(`assets/icone/${s.id}.webp`); tex.anisotropy = Math.min(8, maxAn);
    const mat = new THREE.MeshBasicMaterial({map:tex, transparent:true, depthWrite:false});
    const model = new THREE.Mesh(planeGeo, mat); holder.add(model);
    // riflesso tenue sul pavimento
    const refl = new THREE.Mesh(planeGeo, new THREE.MeshBasicMaterial({map:tex, transparent:true, opacity:.12, depthWrite:false})); refl.scale.y = -.5; refl.position.y = -IW * .74; holder.add(refl);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({map:dotTexture('rgba(63,212,255,.4)', 'rgba(22,119,255,.1)'), blending:ADD, transparent:true, depthWrite:false})); halo.scale.setScalar(IW * 1.5); halo.position.z = -.5; holder.add(halo);
    const base = new THREE.Mesh(new THREE.TorusGeometry(IW * .34, .035, 8, 96), new THREE.MeshBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.5, blending:ADD, depthWrite:false})); base.rotation.x = Math.PI / 2; base.position.y = -IW * .36; holder.add(base);
    return {holder, model, refl, halo, base, s:1, lift:0};
  });
  function placeIcons(){ icons.forEach((ic, i) => { const a = i * STEP; ic.holder.position.set(Math.sin(a) * RR, ICON_Y, -Math.cos(a) * RR); ic.holder.rotation.set(0, -a, 0); }); }

  // scie del viaggio: legate alla camera
  const NW = SMALL ? 140 : 320, wb = new Float32Array(NW * 3), wp = new Float32Array(NW * 6);
  for (let i = 0; i < NW; i++){ const a = Math.random() * Math.PI * 2, rr = 1.5 + Math.random() * 12; wb.set([Math.cos(a) * rr, Math.sin(a) * rr, Math.random()], i * 3); }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(wp, 3));
  const warp = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({color:0xbff3ff, transparent:true, opacity:0, blending:ADD, depthWrite:false})); cam.add(warp);

  const S = {z:150, fov:50, roll:0, fwd:0, warp:0, sc:0}; STS.forEach((s, i) => S['f' + i] = 0);
  let tweens = [];
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  function tween(to, dur, opts = {}){ const from = {}; for (const k in to) from[k] = S[k]; const keys = Object.keys(to);
    if (keys.length) tweens = tweens.filter(t => !keys.some(k => k in t.to));
    tweens.push({from, to, t0:performance.now() + (opts.delay || 0), dur:RM ? 1 : dur, bump:opts.bump || {}, done:opts.done}); }
  function size(){ r.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); placeIcons(); }
  addEventListener('resize', size); size();

  // un tuffo diverso per ogni icona
  const FLOW = [
    {roll:0,    fov:38, flash:.25},
    {roll:.5,   fov:44, flash:.2},
    {roll:0,    fov:96, warp:1},
    {roll:-1.1, fov:46, spin:1},
    {roll:0,    fov:40, flash:.55},
    {roll:0,    fov:30, pull:1},
    {roll:.3,   fov:52, scan:.9},
    {roll:-.5,  fov:70, warp:.6, flash:.3}
  ];
  Object.assign(W3, {
    enter(){ tween({sc:1}, 975); tween({z:0}, 1885, {delay:130, bump:{fov:28, warp:1}}); tween({}, 650, {delay:1145, bump:{flash:.6}}); },
    toIntro(){ tween({z:150, fwd:0, roll:0, fov:50}, 1900, {bump:{fov:20, warp:.7}}); tween({sc:0}, 900, {delay:1100}); },
    focus(i){ const f = FLOW[i % FLOW.length];
      tween({['f' + i]:1}, 1100, {bump:{warp:(f.warp || 0) * .6, flash:f.flash || 0, scan:f.scan || 0, spin:(f.spin || 0) * .25, fov:(f.fov - 50) * .25}});
      return 900; },
    unfocus(i){ if (i >= 0) tween({['f' + i]:0}, 900); }
  });

  const fw = V(0, 0, 0), pv = V(0, 0, 0), pe = V(0, 0, 0), right = V(0, 0, 0);
  let raf = 0, last = performance.now(), tick = 0, lastYaw = 0;
  function frame(now){
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; const t = now / 1000;
    const busy = tweens.length || drag || Math.abs(W3.yaw - lastYaw) > 1e-4 || icons.some(ic => Math.abs(ic.lift - (FINE ? (icons.indexOf(ic) === W3.hover ? 1 : 0) : (icons.indexOf(ic) === W3.cur && openIdx < 0 ? 1 : 0))) > .01);
    // sui cellulari: con un contenuto aperto la scena si ferma; in prima pagina disegna a ritmo ridotto
    tick++; if (!busy && SMALL && openIdx >= 0 && stage === 'sphere') return;
    if (!busy && (SMALL ? (stage === 'intro' ? tick % 4 : 0) : (openIdx >= 0 ? tick % 2 : 0))) return;
    tweens = tweens.filter(tw => { const k = Math.min(1, Math.max(0, (now - tw.t0) / tw.dur)), e = ease(k), b = Math.sin(Math.PI * k);
      for (const p in tw.to) S[p] = tw.from[p] + (tw.to[p] - tw.from[p]) * e;
      for (const p in tw.bump) S['_' + p] = tw.bump[p] * b;
      if (k >= 1){ for (const p in tw.bump) S['_' + p] = 0; if (tw.done) tw.done(); return false; } return true; });
    const yaw = W3.yaw; lastYaw = yaw;
    cam.rotation.set(0, -yaw, S.roll + (S._spin || 0) * Math.sin(t * 2.2) * .8);
    cam.getWorldDirection(fw);
    cam.position.set(fw.x * S.fwd, 0, S.z + fw.z * S.fwd);
    const fov = S.fov + (S._fov || 0); if (Math.abs(cam.fov - fov) > .01){ cam.fov = fov; cam.updateProjectionMatrix(); }
    world.scale.setScalar(Math.max(.0001, S.sc)); world.visible = S.sc > .001;
    G.rotation.y = t * .01; dust.rotation.y = -t * .02;
    // icone: quella davanti si accende e si avvicina un poco, tutte ondeggiano piano
    // al passaggio del puntatore (sul telefono: l'icona al centro) l'icona si alza; col clic vola verso lo schermo
    icons.forEach((ic, i) => { const on = i === W3.cur, hv = FINE ? i === W3.hover : (on && openIdx < 0), k = on ? 1.08 : .9;
      ic.s += (k - ic.s) * .1; ic.lift += ((hv ? 1 : 0) - ic.lift) * .12;
      const f = S['f' + i], a = i * STEP, L = ic.lift * IW * .28;
      pv.set(Math.sin(a) * RR, ICON_Y + L + Math.sin(t * 1.1 + i * .8) * .15, -Math.cos(a) * RR);
      if (f > 0){ pe.copy(cam.position).addScaledVector(fw, 3.4 + IW * .1); pv.lerp(pe, f); }
      ic.holder.position.copy(pv); ic.holder.scale.setScalar(ic.s * (1 + ic.lift * .12));
      ic.model.rotation.y = Math.sin(t * .6 + i) * .14 * (1 - f); ic.model.rotation.z = Math.sin(t * .8 + i * 1.7) * .03 * (1 - f);
      ic.model.material.opacity = f > .7 ? Math.max(0, 1 - (f - .7) / .3) : 1;
      ic.refl.position.y = -IW * .74 - L / Math.max(.2, ic.s); ic.refl.material.opacity = .12 * (1 - ic.lift * .6) * (1 - f);
      ic.base.position.y = -IW * .36; ic.base.scale.setScalar(1 + ic.lift * .25);
      ic.halo.material.opacity = (on || hv ? .9 : .35) * (1 - f); ic.base.material.opacity = (hv ? 1 : on ? .7 : .3) * (1 - f); ic.base.rotation.z = t * .3; });
    // i pulsanti trasparenti seguono le icone sullo schermo
    if (stage !== 'intro'){ right.set(1, 0, 0).applyQuaternion(cam.quaternion);
      TL.forEach((b, i) => { const ic = icons[i]; ic.holder.getWorldPosition(pv); const facing = pv.clone().sub(cam.position).normalize().dot(fw);
        pe.copy(pv).addScaledVector(right, IW * .42 * ic.s); pv.project(cam); pe.project(cam);
        const x = (pv.x * .5 + .5) * innerWidth, y = (-pv.y * .5 + .5) * innerHeight, rad = Math.max(30, Math.abs(pe.x - pv.x) * .5 * innerWidth);
        const vis = facing > .5 && pv.z < 1 && x > -rad && x < innerWidth + rad;
        b.style.visibility = vis ? 'visible' : 'hidden'; b.style.opacity = vis ? Math.min(1, (facing - .5) * 4).toFixed(2) : 0;
        b.style.width = b.style.height = (rad * 2).toFixed(0) + 'px'; b.style.transform = `translate(${(x - rad).toFixed(1)}px,${(y - rad).toFixed(1)}px)`; }); }
    // scie
    const wv = Math.max(S.warp, S._warp || 0); warp.visible = wv > .01;
    if (warp.visible){ const wl = 1 + wv * 12;
      for (let i = 0; i < NW; i++){ const x = wb[i * 3], y = wb[i * 3 + 1], z = -2 - ((wb[i * 3 + 2] + t * 1.5) % 1) * 50; wp.set([x, y, z, x, y, z - wl], i * 6); }
      wg.attributes.position.needsUpdate = true; warp.material.opacity = Math.min(.8, wv * .8); }
    FX.style.setProperty('--flash', (S._flash || 0).toFixed(3)); FX.style.setProperty('--scan', (S._scan || 0).toFixed(3)); FX.style.setProperty('--vig', '.3');
    r.render(sc, cam);
  }
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden){ last = performance.now(); raf = requestAnimationFrame(frame); } });
  // se il visitatore è già entrato mentre three.js si scaricava, la sfera parte da dove si trova
  if (stage === 'entering') W3.enter();
  else if (stage !== 'intro'){ S.sc = 1; S.z = 0; if (openIdx >= 0) S['f' + openIdx] = 1; }
  glOK = true;
  raf = requestAnimationFrame(frame);
})(); } catch (e) { console.error(e); glOK = false; document.documentElement.classList.add('no-gl'); } }

/* --- La stessa giornata: carte 3D --- */
(function day(){
  const D = [
    ['08:30','Il telefono squilla mentre servi un cliente. Non puoi rispondere.','Il cliente prenota da solo dal sito mentre tu lavori tranquillo.'],
    ['13:00','La pausa pranzo passa a rispondere ai messaggi per gli appuntamenti.','Conferme e promemoria partono in automatico. La pausa è tua.'],
    ['16:00','Un cliente non si presenta: se n\'era dimenticato.','Ha ricevuto il promemoria il giorno prima. È puntuale.'],
    ['21:30','Chi ti cerca la sera trova solo un numero di telefono, e sceglie qualcun altro.','Prenota alle 21:30 e domattina trovi l\'agenda già aggiornata.']
  ];
  const ol = $('#cards'), sw = $('.switch');
  ol.innerHTML = D.map(d => `<li class="dcard"><button type="button" aria-label="Ore ${d[0]}: gira la carta"><div class="card-in">
    <div class="face a"><time>${d[0]}</time><p>${esc(d[1])}</p><small>Senza JM NextWeb</small></div>
    <div class="face b"><time>${d[0]}</time><p>${esc(d[2])}</p><small>Con JM NextWeb</small></div></div></button></li>`).join('');
  const cards = $$('.dcard', ol);
  const syncSwitch = () => { const all = cards.every(c => c.classList.contains('flip')); $$('button', sw).forEach(b => b.setAttribute('aria-pressed', (b.dataset.side === '1') === all)); };
  const setAll = on => cards.forEach((c, i) => setTimeout(() => { c.classList.toggle('flip', on); if (i === cards.length - 1) syncSwitch(); }, RM ? 0 : i * 140));
  ol.addEventListener('click', e => { const c = e.target.closest('.dcard'); if (!c) return; c.classList.toggle('flip'); syncSwitch(); });
  sw.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setAll(b.dataset.side === '1'); });
  new IntersectionObserver(([en], ob) => { if (en.isIntersecting){ ob.disconnect(); setTimeout(() => setAll(true), RM ? 0 : 1100); } }, {threshold:.5}).observe(ol);
})();
/* --- Come lavoriamo: passi da toccare, il telefono si apre a strati --- */
const ex = $('#explode');
ex.style.setProperty('--acc', BIZ[bizKey].acc); ex.style.setProperty('--acc2', BIZ[bizKey].acc2);
ex.innerHTML = `<div class="scr">${P.listen()}${P.wire()}${P.site(BIZ[bizKey])}${P.book(BIZ[bizKey])}${P.notif(BIZ[bizKey])}</div>`;
function playNotifs(root){ const nts = $$('.nt', root); nts.forEach(n => n.classList.remove('in')); nts.forEach((n, i) => setTimeout(() => { n.classList.add('in'); }, RM ? 0 : 700 + i * 900)); }
const stepBtns = $$('#steps button'), cap = $('#stageCap');
const CAPS = ['Passo 1 · Ascoltiamo: la consulenza gratuita', 'Passo 2 · Disegniamo: struttura e preventivo', 'Passo 3 · Costruiamo: il tuo sito prende forma', 'Passo 4 · Lanciamo: i clienti prenotano da soli'];
const pbar = $$('#pbar i');
let autoStep = null;
function setStep(n, user){
  stepBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.step === String(n)));
  cap.textContent = CAPS[n - 1];
  pbar.forEach((el, i) => { el.classList.toggle('on', i === n - 1); el.classList.toggle('done', i < n - 1); });
  if (ex.dataset.stage !== String(n)){ ex.dataset.stage = n; if (n === 4) playNotifs(ex); }
  if (user){ clearInterval(autoStep); autoStep = null; }
}
$('#steps').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setStep(+b.dataset.step, true); });
$('#metodo').addEventListener('arrive', () => {
  if (autoStep || RM) return; let n = 1; setStep(1);
  autoStep = setInterval(() => { n++; setStep(n); if (n >= 4){ clearInterval(autoStep); autoStep = 'done'; } }, 3200);
});

/* --- Strumenti: dati e kit --- */
const IC = {
  sito:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 9h18M9 21h6M12 17v4"/></svg>',
  pren:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/></svg>',
  auto:'<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  ai:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/></svg>',
  rec:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  goo:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/></svg>',
  soc:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>',
  dati:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
};
const TOOLS = [
  {k:'sito', t:'Sito su misura', what:'La tua vetrina online, aperta 24 ore su 24.', li:['Design creato da zero sulla tua immagine','Perfetto da telefono, veloce da caricare','Testi chiari che spiegano cosa fai e quanto costa'], ex:()=>'Un cliente ti cerca su Google dal telefono: in pochi secondi capisce cosa offri, quanto costa e dove sei, e ti contatta.', link:['pren','goo','ai']},
  {k:'pren', t:'Prenotazioni online', what:'I clienti scelgono giorno e ora da soli, senza telefonarti.', li:['Calendario sempre aggiornato, anche con più collaboratori','Conferma immediata al cliente','Funziona anche sul sito che hai già'], ex:()=>'Alle 23:10 un cliente apre il sito, sceglie <b>un servizio</b>, il giorno e l\'ora, e prenota. Tu lo scopri al mattino.', link:['sito','auto','dati']},
  {k:'auto', t:'Promemoria e automazioni', what:'I messaggi ripetitivi partono da soli, al momento giusto.', li:['Promemoria via WhatsApp o email il giorno prima','Richiamo dei clienti che non tornano da tempo','Disdette che liberano il posto e avvisano chi aspetta'], ex:()=>'Meno appuntamenti saltati e nessun messaggio da scrivere a mano la sera.', link:['pren','rec','ai']},
  {k:'ai', t:'Assistente AI 24/7', what:'Risponde ai clienti con le tue informazioni, anche quando sei chiuso.', li:['Conosce orari, prezzi e servizi della tua attività','Prenota direttamente nel calendario','Ti passa la conversazione quando serve una persona'], ex:()=>'Lo trovi in azione nella scheda Assistente AI: prova a scrivergli come farebbe un tuo cliente.', link:['sito','auto']},
  {k:'rec', t:'Recensioni Google', what:'Più stelle, senza doverle chiedere una a una.', li:['Richiesta automatica dopo ogni appuntamento','Link diretto alla tua scheda Google','Avviso se arriva una recensione da gestire'], ex:()=>'Più recensioni recenti significa più fiducia per chi ti scopre oggi.', link:['auto','goo']},
  {k:'goo', t:'Farsi trovare', what:'Su Google, su Maps e negli assistenti AI come ChatGPT.', li:['Scheda Google curata e coerente con il sito','Pagine scritte per le ricerche della tua zona','Informazioni chiare che gli assistenti AI possono citare'], ex:()=>'“Il tuo servizio + la tua città”: l\'obiettivo è che la risposta sia tu.', link:['sito','rec']},
  {k:'dati', t:'Pannello risultati', what:'Vedi in un colpo d\'occhio cosa funziona.', li:['Prenotazioni, richieste e recensioni del mese','Da dove arrivano i clienti nuovi','Un riepilogo semplice ogni settimana'], ex:()=>'Decidi con i numeri davanti, non a sensazione.', link:['pren','sito']}
];
let kit = [];
try { kit = JSON.parse(localStorage.getItem('jm_kit') || '[]').filter(k => TOOLS.some(t => t.k === k)); } catch (e) {}
const panel = $('#toolPanel'), solar = $('#solar'), planetsEl = $('#planets');
let cur = 'pren';
planetsEl.innerHTML = TOOLS.map(t => `<button type="button" class="tool" data-k="${t.k}" aria-pressed="false"><span class="ic">${IC[t.k]}</span><span class="lb">${t.t}</span></button>`).join('');
const pBtns = $$('.tool', planetsEl);
const solar3d = {select(){}, sync(){}};
function showTool(k, fromUser){
  cur = k; const t = TOOLS.find(t => t.k === k), b = BIZ[bizKey], inK = kit.includes(k);
  pBtns.forEach(el => { el.setAttribute('aria-pressed', el.dataset.k === k); el.classList.toggle('inkit', kit.includes(el.dataset.k)); });
  panel.innerHTML = `<h3>${t.t}</h3><p class="what">${t.what}</p><ul>${t.li.map(x=>`<li>${x}</li>`).join('')}</ul>
    <p class="ex">${t.ex(b)}</p>
    <div class="kit-acts"><button type="button" class="btn${kit.length ? ' btn-ghost' : ''}" id="kitBtn" aria-pressed="${inK}">${inK ? 'Nel tuo kit: togli' : 'Aggiungi al mio kit'}</button>${kit.length ? `<a class="btn btn-kit" href="#contatto">Clicca qui per il tuo kit <span>${kit.length}</span></a>` : ''}</div>`;
  solar3d.select(k, fromUser); solar3d.sync();
}
let dragMoved = false;
planetsEl.addEventListener('click', e => { const b = e.target.closest('.tool'); if (!b || dragMoved) return; showTool(b.dataset.k, true); });
panel.addEventListener('click', e => { if (e.target.id === 'kitBtn') toggleKit(cur); });

/* --- Sistema solare 3D degli strumenti --- */
function startSolar(){ try { (function solarSystem(){
  const n = TOOLS.length, base = TOOLS.map((t, i) => i * Math.PI * 2 / n);
  const place2D = () => pBtns.forEach((el, i) => { const a = base[i] - Math.PI / 2; el.style.left = (50 + 40 * Math.cos(a)) + '%'; el.style.top = (50 + 40 * Math.sin(a)) + '%'; });
  if (!HAS3D || SMALL || !window.THREE){ $('.solar').classList.add('flat'); place2D(); return; }
  const cv = $('#gl-solar'); let r;
  try { r = new THREE.WebGLRenderer({canvas:cv, antialias:true, alpha:true}); } catch (e) { document.documentElement.classList.add('no-gl'); place2D(); return; }
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, .1, 100);
  const ADD = THREE.AdditiveBlending;
  sc.add(new THREE.AmbientLight(0x4466aa, .55));
  const light = new THREE.PointLight(0x3fd4ff, 2.2, 30); sc.add(light);
  const rim = new THREE.DirectionalLight(0xffffff, .5); rim.position.set(-4, 6, 6); sc.add(rim);
  const core = new THREE.Mesh(new THREE.SphereGeometry(1.15, 48, 48), new THREE.MeshStandardMaterial({color:0x0e2a63, emissive:0x1677ff, emissiveIntensity:.55, roughness:.3, metalness:.5}));
  sc.add(core);
  const cg = new THREE.Sprite(new THREE.SpriteMaterial({map:dotTexture('rgba(63,212,255,.7)','rgba(22,119,255,.25)'), blending:ADD, depthWrite:false, transparent:true})); cg.scale.set(6.5, 6.5, 1); sc.add(cg);
  new THREE.TextureLoader().load('assets/logo.webp', tx => { const lg = new THREE.Sprite(new THREE.SpriteMaterial({map:tx, blending:ADD, depthWrite:false, depthTest:false, transparent:true})); lg.scale.set(2.1, 2.1, 1); lg.renderOrder = 5; sc.add(lg); });
  const OR = 4.3, circle = (rad, op) => { const pts = []; for (let i = 0; i <= 128; i++){ const a = i / 128 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * rad, 0, Math.sin(a) * rad)); } return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({color:0x3fd4ff, transparent:true, opacity:op, blending:ADD})); };
  sc.add(circle(OR, .45), circle(OR * 1.45, .12), circle(OR * .62, .1));
  const planets = TOOLS.map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.42, 32, 32), new THREE.MeshStandardMaterial({color:0x0b1f4a, emissive:0x3fd4ff, emissiveIntensity:.18, roughness:.35, metalness:.4})); sc.add(m); return m; });
  const spokesG = new THREE.BufferGeometry(); spokesG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3));
  sc.add(new THREE.LineSegments(spokesG, new THREE.LineBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.13, blending:ADD})));
  const hotG = new THREE.BufferGeometry(); hotG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(8 * 6), 3));
  const hot = new THREE.LineSegments(hotG, new THREE.LineBasicMaterial({color:0x9feaff, transparent:true, opacity:.85, blending:ADD})); sc.add(hot);
  const pulseG = new THREE.BufferGeometry(); pulseG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(8 * 3), 3));
  const pulses = new THREE.Points(pulseG, new THREE.PointsMaterial({size:.5, map:dotTexture('#fff','rgba(63,212,255,.6)'), transparent:true, blending:ADD, depthWrite:false})); sc.add(pulses);
  const sp = new Float32Array(700 * 3); for (let i = 0; i < 700; i++){ const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, q = Math.sqrt(1 - u * u), d = 22 + Math.random() * 10, v = {x:q * Math.cos(th) * d, y:u * d, z:q * Math.sin(th) * d}; sp.set([v.x, v.y, v.z], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  sc.add(new THREE.Points(sg, new THREE.PointsMaterial({size:.12, color:0x9fb7ff, transparent:true, opacity:.7})));
  let rot = 0, vel = 0, target = null, hover = false, idleUntil = 0, W = 1, H = 1, vis = false, raf = 0, last = performance.now();
  const coreLbl = $('.solar-core');
  function size(){ W = solar.clientWidth; H = solar.clientHeight; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); const d = W < 480 ? 12.4 : 11; cam.position.set(0, d * .58, d * .86); cam.lookAt(0, -.2, 0); }
  new ResizeObserver(size).observe(solar); size();
  solar3d.select = (k, fromUser) => { const i = TOOLS.findIndex(t => t.k === k); let tr = Math.PI / 2 - base[i]; while (tr - rot > Math.PI) tr -= Math.PI * 2; while (rot - tr > Math.PI) tr += Math.PI * 2; if (fromUser){ target = tr; idleUntil = performance.now() + 6000; } };
  solar3d.sync = () => planets.forEach((m, i) => { const k = TOOLS[i].k, sel = k === cur, ink = kit.includes(k); m.material.color.setHex(ink ? 0x3fd4ff : 0x0b1f4a); m.material.emissiveIntensity = sel ? 1 : ink ? .6 : .18; m.scale.setScalar(sel ? 1.3 : 1); });
  // trascina per ruotare
  let down = null;
  solar.addEventListener('pointerdown', e => { down = {x:e.clientX, r:rot, t:performance.now()}; dragMoved = false; target = null; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 6){ dragMoved = true; solar.classList.add('drag'); } if (dragMoved){ const nr = down.r + dx * .008; vel = (nr - rot) * .6; rot = nr; idleUntil = performance.now() + 4000; } });
  addEventListener('pointerup', () => { down = null; solar.classList.remove('drag'); setTimeout(() => dragMoved = false, 0); });
  solar.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  solar.addEventListener('pointerleave', () => hover = false);
  const v = new THREE.Vector3(), wp = TOOLS.map(() => new THREE.Vector3());
  function frame(now){
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (target !== null){ rot += (target - rot) * Math.min(1, dt * 4); if (Math.abs(target - rot) < .002) target = null; }
    else if (!down){ rot += vel; vel *= .92; if (!hover && now > idleUntil && !RM) rot += dt * .1; }
    const t = now / 1000;
    planets.forEach((m, i) => { const a = base[i] + rot; m.position.set(Math.cos(a) * OR, Math.sin(t * .8 + i) * .12, Math.sin(a) * OR); wp[i].copy(m.position); m.rotation.y = t * .4; });
    core.rotation.y = t * .15; cg.material.opacity = .85 + Math.sin(t * 1.7) * .1;
    const s = spokesG.attributes.position.array; wp.forEach((p, i) => s.set([0, 0, 0, p.x, p.y, p.z], i * 6)); spokesG.attributes.position.needsUpdate = true;
    const ci = TOOLS.findIndex(x => x.k === cur), links = TOOLS[ci].link.map(k => TOOLS.findIndex(x => x.k === k));
    const h = hotG.attributes.position.array; h.fill(0); const pu = pulseG.attributes.position.array; pu.fill(0);
    links.forEach((j, q) => { const a = wp[ci], b = wp[j]; h.set([a.x, a.y, a.z, b.x, b.y, b.z], q * 6); const f = (t * .6 + q * .33) % 1; pu.set([a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, a.z + (b.z - a.z) * f], q * 3); });
    h.set([0, 0, 0, wp[ci].x, wp[ci].y, wp[ci].z], links.length * 6);
    hotG.attributes.position.needsUpdate = true; hotG.setDrawRange(0, (links.length + 1) * 2); pulseG.attributes.position.needsUpdate = true; pulseG.setDrawRange(0, links.length);
    r.render(sc, cam);
    pBtns.forEach((el, i) => { v.copy(wp[i]).project(cam); const depth = (wp[i].z + OR) / (2 * OR); el.style.left = ((v.x + 1) / 2 * W) + 'px'; el.style.top = ((1 - v.y) / 2 * H) + 'px'; el.style.zIndex = String(Math.round(depth * 10) + 1); el.style.opacity = String(.45 + depth * .55); el.style.transform = `translate(-50%,-50%) scale(${.82 + depth * .28})`; });
    v.set(0, 1.95, 0).project(cam); coreLbl.style.top = ((1 - v.y) / 2 * H) + 'px';
    if (vis) raf = requestAnimationFrame(frame);
  }
  whenVisible(solar, on => { vis = on; cancelAnimationFrame(raf); if (on){ last = performance.now(); raf = requestAnimationFrame(frame); } });
  requestAnimationFrame(frame);
})(); } catch (e) { console.error(e); document.documentElement.classList.add('no-gl'); pBtns.forEach((el, i) => { const a = i * Math.PI * 2 / TOOLS.length - Math.PI / 2; el.style.left = (50 + 40 * Math.cos(a)) + '%'; el.style.top = (50 + 40 * Math.sin(a)) + '%'; }); } }
function toggleKit(k){
  kit = kit.includes(k) ? kit.filter(x => x !== k) : [...kit, k];
  try { localStorage.setItem('jm_kit', JSON.stringify(kit)); } catch (e) {}
  showTool(cur); renderKit(true); buildMsg();
}
const pill = $('#kitPill');
function renderKit(bump){
  $('#kitCount').textContent = kit.length;
  pill.hidden = kit.length === 0;
  if (bump && !RM){ pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump'); }
  $('#kitList').innerHTML = kit.length
    ? kit.map(k => `<span class="k">${TOOLS.find(t => t.k === k).t}<button type="button" data-k="${k}" aria-label="Togli ${TOOLS.find(t => t.k === k).t}">×</button></span>`).join('')
    : `<span class="empty">Ancora vuoto. <a href="#strumenti">Scegli gli strumenti</a> o lasciaci consigliare.</span>`;
}
$('#kitList').addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (b) toggleKit(b.dataset.k); });

/* --- Assistente demo --- */
const log = $('#chatLog'), ask = $('#chatAsk');
const QS = [['posto','Avete posto domani?'],['costo','Quanto costa?'],['sposta','Posso spostare l\'appuntamento di giovedì?'],['ok','Va bene, confermo!']];
let busy = false, asked = new Set(), last = '';
function addMsg(cls, html){ const m = document.createElement('div'); m.className = 'msg ' + cls; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; }
function resetChat(){
  log.innerHTML = ''; asked = new Set(); busy = false; last = '';
  addMsg('a', `Buonasera! Sono l'assistente di ${esc(BIZ[bizKey].name)}. Come posso aiutarti?`);
  renderAsk();
}
function renderAsk(){
  ask.innerHTML = QS.filter(q => !asked.has(q[0])).map(q => `<button type="button" data-q="${q[0]}">${q[1]}</button>`).join('')
    || `<button type="button" data-q="reset">Ricomincia la prova</button>`;
}
ask.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || busy) return;
  const q = b.dataset.q;
  if (q === 'reset') return resetChat();
  busy = true; asked.add(q);
  addMsg('u', esc(b.textContent));
  $$('button', ask).forEach(x => x.disabled = true);
  const t = addMsg('a', '<span class="typing"><i></i><i></i><i></i></span>');
  // "Va bene" conferma l'ultima proposta: se ha chiesto di spostare, conferma lo spostamento
  const moved = q === 'ok' && last === 'sposta' && BIZ[bizKey].chat.okSposta;
  last = q;
  setTimeout(() => {
    t.innerHTML = esc(BIZ[bizKey].chat[moved ? 'okSposta' : q]);
    if (q === 'ok') setTimeout(() => {
      const m = addMsg('sum', `<b>Riepilogo per te, domattina:</b> ${moved ? '1 appuntamento spostato' : '1 nuova prenotazione'}, 0 messaggi da scrivere. Risposta inviata in 2 secondi, mentre eri a cena.
        <ul class="auto">${['Orario bloccato nel calendario','Conferma inviata al cliente','Promemoria programmato per il giorno prima','Notifica a te sul telefono'].map(x => `<li><i>✓</i>${x}</li>`).join('')}</ul>`);
      $$('.auto li', m).forEach((li, i) => setTimeout(() => { li.classList.add('done'); log.scrollTop = log.scrollHeight; }, RM ? 0 : 500 + i * 550));
    }, RM ? 0 : 700);
    busy = false; renderAsk();
  }, RM ? 0 : 1100);
});

// la prima domanda parte da sola quando la chat entra in vista
$('#ai').addEventListener('arrive', () => setTimeout(() => { const b = $('button[data-q="posto"]', ask); if (b && !asked.size && openIdx >= 0 && STS[openIdx].id === 'ai') b.click(); }, RM ? 0 : 1800));

/* --- Calcolatore --- */
const R = id => +$('#' + id).value;
const fmt = n => n.toLocaleString('it-IT');
let shown = {h:0, e:0};
function calc(){
  ['r1','r2','r3','r4'].forEach((id, i) => $('#o' + (i+1)).textContent = R(id));
  const h = Math.round(R('r1') * R('r2') * 26 / 60 * .7);
  const eu = Math.round(R('r3') * 4.3 * .5 * R('r4') / 10) * 10;
  animNum('hours', 'h', h); animNum('euro', 'e', eu);
}
function animNum(id, key, to){
  const el = $('#' + id), from = shown[key]; shown[key] = to;
  if (RM){ el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / 500), v = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); el.textContent = fmt(v); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
$$('.sliders input').forEach(i => i.addEventListener('input', calc));
$('#calcolo').addEventListener('arrive', () => setTimeout(calc, RM ? 0 : 900));

/* --- Richiesta di consulenza: WhatsApp o email, già compilata --- */
const form = $('#form');
function buildMsg(){
  const fd = new FormData(form), nome = (fd.get('nome')||'').trim(), att = (fd.get('attivita')||'').trim();
  const lines = [`Ciao JM NextWeb, sono ${nome || '...'}.`, `Attività: ${att || '...'}.`];
  if (kit.length) lines.push(`Mi interessano: ${kit.map(k => TOOLS.find(t => t.k === k).t).join(', ')}.`);
  if (fd.get('tel')) lines.push(`Telefono: ${fd.get('tel')}.`);
  if (fd.get('msg')) lines.push(String(fd.get('msg')));
  lines.push('Vorrei prenotare la consulenza gratuita.');
  const txt = lines.join('\n');
  $('#waLink').href = `https://wa.me/393384424011?text=${encodeURIComponent(txt)}`;
  $('#mailLink').href = `mailto:info.jmnextweb@gmail.com?subject=${encodeURIComponent('Consulenza gratuita - ' + (att || 'nuova richiesta'))}&body=${encodeURIComponent(txt)}`;
  return {nome, att};
}
form.addEventListener('input', buildMsg);
form.addEventListener('submit', e => e.preventDefault());
['#waLink','#mailLink'].forEach(id => $(id).addEventListener('click', e => {
  const {nome, att} = buildMsg(), err = $('#err');
  if (!nome || !att){ e.preventDefault(); err.textContent = 'Scrivi il tuo nome e la tua attività, così sappiamo chi richiamare.'; (nome ? form.attivita : form.nome).focus(); return; }
  err.textContent = '';
  saveLead(id === '#waLink' ? 'WhatsApp' : 'Email');
}));
// copia della richiesta nel foglio "Contatti e trattative" (stesso indirizzo della chat), così non si perde
// anche se il cliente apre WhatsApp e poi non preme invio
let savedSig = '';
function saveLead(via){
  const tag = document.querySelector('script[data-endpoint]'), url = tag && tag.dataset.endpoint.trim();
  if (!url) return;
  const fd = new FormData(form), d = {nome:(fd.get('nome')||'').trim(), attivita:(fd.get('attivita')||'').trim(), telefono:(fd.get('tel')||'').trim(),
    messaggio:(fd.get('msg')||'').trim(), esigenza:kit.map(k => TOOLS.find(t => t.k === k).t).join(', '), preferenza:via, canale:'Modulo contatti del sito', pagina:location.href, ora:new Date().toISOString()};
  const sig = JSON.stringify([d.nome, d.attivita, d.telefono, d.messaggio, d.esigenza]); if (sig === savedSig) return; savedSig = sig;
  try { fetch(url, {method:'POST', mode:'no-cors', keepalive:true, headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(d)}); } catch (e) {}
}

/* --- Avvio --- */
// 3D: sfera e sistema solare partono quando three.js è arrivato; su telefono il sistema solare è sempre piatto
if (!HAS3D || SMALL) startSolar();
if (HAS3D){
  let booted = false;
  const EV = ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'keydown'];
  const boot = () => { if (booted) return; booted = true; EV.forEach(n => removeEventListener(n, boot));
    loadThree().then(() => { startWorld(); if (!SMALL) startSolar(); }, () => { document.documentElement.classList.add('no-gl'); if (!SMALL) startSolar(); }); };
  EV.forEach(n => addEventListener(n, boot, {passive:true}));
  addEventListener('load', () => setTimeout(boot, 3500));
}
// arrivo da un'altra pagina con /#noi, /#contatto...: si apre la scheda giusta
{ const hi = STS.findIndex(st => st.id === location.hash.slice(1)); if (hi >= 0) setTimeout(() => openPanel(hi), RM ? 0 : 500); }
resetChat();
showTool('pren');
renderKit(false);
buildMsg();
})();
/* Telefono: la foto dei fondatori occupa lo spazio libero sotto i testi,
   così tra le garanzie e le teste resta sempre lo stesso respiro */
(function () {
  var copy = document.querySelector('.i-copy');
  var fig = document.querySelector('.founders');
  if (!copy || !fig) return;
  function fit() {
    if (innerWidth > 700) { fig.style.height = ''; return; }
    var bottom = copy.offsetTop + copy.offsetHeight;
    var gap = innerHeight < 700 ? 18 : 26;
    var lift = parseFloat(getComputedStyle(fig).bottom) || 0;   // spazio sotto la foto per il logo
    var h = (innerHeight - bottom - gap - lift) / 0.95;   // il 5% in alto della foto è aria sopra le teste
    h = Math.max(innerHeight * 0.3, Math.min(h, innerWidth * 1.12));
    fig.style.height = Math.round(h) + 'px';
  }
  addEventListener('resize', fit);
  addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  fit();
})();
