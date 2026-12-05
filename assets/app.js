/* JM NextWeb v9: prima pagina con la foto, poi una sfera 3D con tutte le schede */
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
const bizKey = 'parrucchiere';

/* --- Telefono a strati --- */
const P = {
  listen: () => `<div class="s-listen"><small>Consulenza con JM NextWeb</small>
      <p>Raccontaci la tua giornata: cosa ti porta via più tempo?</p>
      <p class="me">Rispondere ai messaggi per gli appuntamenti, anche la sera.</p>
      <p>E i clienti nuovi come ti trovano?</p>
      <p class="me">Passaparola. Su Google quasi niente.</p>
      <p>Perfetto, partiamo da qui.</p></div>`,
  wire: () => `<div class="s-wire"><i></i><i class="h"></i><em>Foto e messaggio principale</em><div><i class="s"></i> <i class="s"></i></div><em>Servizi e prezzi</em><i></i><i></i><em>Pulsante prenota</em></div>`,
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
const HAS3D = (() => { try { const c = document.createElement('canvas'); return !!(window.THREE && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } })();
if (!HAS3D) document.documentElement.classList.add('no-gl');
const SMALL = matchMedia('(max-width:700px)').matches;
function dotTexture(inner, outer){
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0, inner); r.addColorStop(.35, outer); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0,0,64,64); return new THREE.CanvasTexture(c);
}
function whenVisible(el, cb){ new IntersectionObserver(([en]) => cb(en.isIntersecting), {rootMargin:'100px'}).observe(el); }
/* --- Suoni d'atmosfera: soffi bassi e morbidi, niente beep --- */
const SFX = (() => {
  let ctx = null, master = null, on = true;
  const VOL = .35;
  try { const v = localStorage.getItem('jm_sound'); if (v === '0') on = false; } catch (e) {}
  const btn = $('#sound');
  const paint = () => { btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Suoni attivi: tocca per spegnerli' : 'Suoni spenti: tocca per accenderli'); };
  function init(){
    if (ctx) return ctx.state === 'suspended' ? ctx.resume() : null;
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = on ? VOL : 0; master.connect(ctx.destination);
    // tappeto sonoro quasi impercettibile
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220;
    const pad = ctx.createGain(); pad.gain.value = 0; lp.connect(pad); pad.connect(master);
    [55, 82.4].forEach((f, i) => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.detune.value = i * 5; o.connect(lp); o.start(); });
    pad.gain.linearRampToValueAtTime(.025, ctx.currentTime + 5);
  }
  const ok = () => ctx && on && ctx.state === 'running';
  // rumore "marrone": morbido, senza fischi
  let noiseBuf = null;
  const noise = () => { if (noiseBuf) return noiseBuf; const b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++){ l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } return noiseBuf = b; };
  function env(g, t, a, peak, dec){ g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec); }
  const api = {
    // partenza verso il prossimo portale: un soffio d'aria che sale piano e si spegne
    whoosh(k = 0){ if (!ok()) return; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noise();
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .5; const base = 180 + (k % 4) * 30;
      f.frequency.setValueAtTime(base, t); f.frequency.exponentialRampToValueAtTime(base * 4, t + 1.3); f.frequency.exponentialRampToValueAtTime(base, t + 2.6);
      const g = ctx.createGain(); env(g, t, 1.1, .12, 1.6); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 3); },
    // ingresso nel portale: un respiro grave
    enter(){ if (!ok()) return; const t = ctx.currentTime;
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(72, t); o.frequency.exponentialRampToValueAtTime(42, t + 1.6);
      env(og, t, .35, .22, 1.5); o.connect(og); og.connect(master); o.start(t); o.stop(t + 2.1);
      const s = ctx.createBufferSource(); s.buffer = noise(); const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(160, t + 1.4);
      const g = ctx.createGain(); env(g, t, .2, .1, 1.3); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 1.8); },
    // apertura di una scheda: un accordo morbido che sboccia piano (attacco lento, niente "bip")
    open(k = 0){ if (!ok()) return; const t = ctx.currentTime + .05, roots = [220, 246.9, 261.6, 293.7, 329.6, 196, 174.6, 207.7], f0 = roots[k % roots.length];
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(500, t); lp.frequency.linearRampToValueAtTime(1300, t + .8); lp.connect(master);
      [1, 1.5, 2, 2.52].forEach((m, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f0 * m; o.detune.value = (i - 1.5) * 4;
        env(g, t + i * .09, .45, [.07, .045, .03, .018][i], 2.4); o.connect(g); g.connect(lp); o.start(t); o.stop(t + 3.2); }); },
    // chiusura: il soffio che si richiude
    close(){ if (!ok()) return; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noise();
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(140, t + 1.1);
      const g = ctx.createGain(); env(g, t, .25, .09, 1); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 1.5); }
  };
  // i browser accendono l'audio solo dopo un tocco o un tasto
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, init, {passive:true}));
  btn.addEventListener('click', () => { on = !on; try { localStorage.setItem('jm_sound', on ? '1' : '0'); } catch (e) {} init(); if (master) master.gain.setTargetAtTime(on ? VOL : 0, ctx.currentTime, .2); paint(); });
  paint();
  return api;
})();

/* --- La sfera: prima pagina, ingresso e tutte le schede in un'unica scena --- */
const STS = $$('.st'), NST = STS.length, body = document.body;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
let stage = 'intro', openIdx = -1, glOK = false, spinMoved = false;
const hot = $('#hot'), back = $('#back'), hint = $('#hint'), FX = $('#fx');
STS.forEach(st => { st.setAttribute('aria-label', st.dataset.name); $$(':scope > .card > *', st).forEach((el, i) => el.style.setProperty('--i', i)); });
// le aree cliccabili della sfera (pulsanti veri: funzionano anche da tastiera)
const HS = STS.map((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'hs'; b.dataset.i = i;
  b.innerHTML = `<i aria-hidden="true"></i><span>${s.dataset.name}</span>`; hot.appendChild(b); return b; });
// motore 3D (se manca, tutto funziona lo stesso in versione piatta)
let W3 = {enter(){}, toIntro(){}, focus(){ return 0; }, unfocus(){}, face(){}};

// cursore con la scritta "Scorri ed entra"
const cursor = $('#cursor');
if (FINE && !RM){
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; body.classList.add('has-cursor'); }, {passive:true});
  (function loop(){ cx += (tx - cx) * .18; cy += (ty - cy) * .18; cursor.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
}

function enter(then){
  if (stage !== 'intro') return;
  stage = 'entering'; body.classList.add('go'); SFX.enter();
  W3.enter();
  setTimeout(() => { stage = 'sphere'; body.classList.remove('at-start'); body.classList.add('in-sphere'); if (then) then(); }, RM ? 0 : 2300);
}
function toIntro(){
  if (stage === 'intro' || stage === 'entering') return;
  closePanel(true);
  stage = 'intro'; body.classList.remove('in-sphere', 'go'); body.classList.add('at-start'); SFX.close(); W3.toIntro();
}
function openPanel(i){
  if (stage === 'intro'){ enter(() => openPanel(i)); return; }
  if (stage !== 'sphere') return;
  if (openIdx === i) return;
  if (openIdx >= 0){ closePanel(true); setTimeout(() => openPanel(i), RM ? 0 : 700); return; }
  stage = 'opening'; openIdx = i; SFX.open(i); hint.classList.add('gone');
  const st = STS[i], wait = RM ? 0 : W3.focus(i);
  setTimeout(() => {
    st.classList.add('show'); void st.offsetWidth; st.classList.add('on');
    body.classList.add('panel-open'); back.hidden = false; stage = 'sphere';
    st.dispatchEvent(new CustomEvent('arrive'));
    const h = $('h2', st); if (h){ h.tabIndex = -1; h.focus({preventScroll:true}); }
  }, wait);
}
function closePanel(quiet){
  if (openIdx < 0) return;
  const st = STS[openIdx], i = openIdx; openIdx = -1;
  st.classList.remove('on'); body.classList.remove('panel-open'); back.hidden = true;
  setTimeout(() => { if (!st.classList.contains('on')) st.classList.remove('show'); }, RM ? 0 : 900);
  W3.unfocus(i);
  if (!quiet){ SFX.close(); HS[i].focus({preventScroll:true}); }
}

// come si entra dalla prima pagina: rotella, scorrimento col dito, tasti o clic
addEventListener('wheel', e => { if (stage === 'intro' && e.deltaY > 4){ e.preventDefault(); enter(); } }, {passive:false});
let ty0 = null;
addEventListener('touchstart', e => { ty0 = e.touches[0].clientY; }, {passive:true});
addEventListener('touchmove', e => { if (stage === 'intro' && ty0 !== null && ty0 - e.touches[0].clientY > 30){ ty0 = null; enter(); } }, {passive:true});
addEventListener('keydown', e => {
  if (stage === 'intro' && ['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key) && !e.target.closest('a,button')){ e.preventDefault(); enter(); }
  if (e.key === 'Escape' && openIdx >= 0) closePanel();
});
$('#enter').addEventListener('click', () => enter());
$('#inizio').addEventListener('click', e => { if (!e.target.closest('a,button')) enter(); });
hot.addEventListener('click', e => { const b = e.target.closest('.hs'); if (b && !spinMoved) openPanel(+b.dataset.i); });
hot.addEventListener('focusin', e => { const b = e.target.closest('.hs'); if (b && openIdx < 0) W3.face(+b.dataset.i); });
back.addEventListener('click', () => closePanel());
// i link interni (#contatto, #inizio...) aprono la scheda giusta
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href').slice(1);
  if (id === 'inizio'){ e.preventDefault(); if (openIdx >= 0 && stage === 'sphere') closePanel(); else toIntro(); return; }
  const i = STS.findIndex(s => s.id === id); if (i < 0) return;
  e.preventDefault(); openPanel(i);
});
// clic fuori dalla scheda: si torna alla sfera
STS.forEach(st => st.addEventListener('click', e => { if (e.target === st) closePanel(); }));

// versione piatta: le aree in cerchio
function placeFlat(){ HS.forEach((b, i) => { const a = i / NST * Math.PI * 2 - Math.PI / 2, rx = Math.min(innerWidth * .36, 340), ry = Math.min(innerHeight * .3, 260);
  b.style.transform = `translate(${innerWidth / 2 + Math.cos(a) * rx}px,${innerHeight / 2 + Math.sin(a) * ry}px)`; b.style.opacity = 1; }); }

(function(){ try { (function world(){
  if (!HAS3D) return;
  const cv = $('#scene');
  const r = new THREE.WebGLRenderer({canvas:cv, antialias:!SMALL, powerPreference:SMALL ? 'low-power' : 'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio || 1, SMALL ? 1.25 : 1.6)); r.setClearColor(0x020817, 1);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 400);
  const ADD = THREE.AdditiveBlending, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const R = 4;
  // stelle lontane
  const NS = SMALL ? 700 : 1600, sp = new Float32Array(NS * 3);
  for (let i = 0; i < NS; i++){ const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, q = Math.sqrt(1 - u * u), d = 40 + Math.random() * 120; sp.set([q * Math.cos(th) * d, u * d, q * Math.sin(th) * d - 40], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({size:.35, map:dotTexture('#fff', 'rgba(159,216,255,.5)'), transparent:true, opacity:.8, blending:ADD, depthWrite:false})); sc.add(stars);
  // la sfera
  const G = new THREE.Group(); sc.add(G);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({map:dotTexture('rgba(63,212,255,.55)', 'rgba(22,119,255,.18)'), blending:ADD, transparent:true, depthWrite:false})); halo.scale.set(R * 4.6, R * 4.6, 1); sc.add(halo);
  const core = new THREE.Mesh(new THREE.SphereGeometry(R * .985, SMALL ? 40 : 64, SMALL ? 28 : 48), new THREE.ShaderMaterial({transparent:true,
    vertexShader:'varying vec3 n; varying vec3 v; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader:'varying vec3 n; varying vec3 v; void main(){ float f = pow(1.0 - max(dot(n, v), 0.0), 2.2); gl_FragColor = vec4(mix(vec3(.01, .05, .16), vec3(.25, .83, 1.0), f), .78 + f * .2); }'}));
  G.add(core);
  const wire = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(R, 3)), new THREE.LineBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.13, blending:ADD, depthWrite:false})); G.add(wire);
  const dotsG = new THREE.IcosahedronGeometry(R * 1.004, SMALL ? 5 : 6);
  const dots = new THREE.Points(dotsG, new THREE.PointsMaterial({size:.09, map:dotTexture('#e9fbff', 'rgba(63,212,255,.5)'), transparent:true, opacity:.85, blending:ADD, depthWrite:false})); G.add(dots);
  // anelli in orbita
  const orb = [];
  [[1.32, .9, .3], [1.5, -.5, .8], [1.18, .2, -1.1]].forEach(([k, ax, az], i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(R * k, .02, 6, 160), new THREE.MeshBasicMaterial({color:i ? 0x1677ff : 0x3fd4ff, transparent:true, opacity:i ? .35 : .6, blending:ADD, depthWrite:false}));
    const p = new THREE.Group(); p.rotation.set(Math.PI / 2 + ax, 0, az); p.add(m); const sat = new THREE.Sprite(new THREE.SpriteMaterial({map:dotTexture('#fff', 'rgba(63,212,255,.7)'), blending:ADD, transparent:true, depthWrite:false})); sat.scale.set(.5, .5, 1); sat.position.x = R * k; p.add(sat); sc.add(p); orb.push(p); });
  // le aree: punti distribuiti sulla sfera, lontano dai poli
  const DIR = STS.map((_, i) => { const y = .62 - 1.24 * (i / (NST - 1)), ang = i * 2.399963, q = Math.sqrt(1 - y * y); return V(Math.cos(ang) * q, y, Math.sin(ang) * q).normalize(); });
  const markers = DIR.map((d, i) => {
    const m = new THREE.Group(); m.position.copy(d).multiplyScalar(R * 1.01); m.lookAt(d.clone().multiplyScalar(R * 2)); G.add(m);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(.5, 32), new THREE.MeshBasicMaterial({map:dotTexture('rgba(233,251,255,.95)', 'rgba(63,212,255,.5)'), transparent:true, blending:ADD, depthWrite:false})); m.add(disc);
    const ring = new THREE.Mesh(new THREE.RingGeometry(.62, .68, 48), new THREE.MeshBasicMaterial({color:0x9feaff, transparent:true, opacity:.8, blending:ADD, depthWrite:false, side:THREE.DoubleSide})); m.add(ring);
    const wave = new THREE.Mesh(new THREE.RingGeometry(.62, .66, 48), new THREE.MeshBasicMaterial({color:0x3fd4ff, transparent:true, opacity:0, blending:ADD, depthWrite:false, side:THREE.DoubleSide})); m.add(wave);
    return {m, ring, wave};
  });
  // fili luminosi che collegano le aree
  DIR.forEach((d, i) => { const e = DIR[(i + 1) % NST], pts = []; for (let k = 0; k <= 40; k++) pts.push(d.clone().lerp(e, k / 40).normalize().multiplyScalar(R * 1.012));
    G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.3, blending:ADD, depthWrite:false}))); });
  // scie del viaggio
  const NW = SMALL ? 140 : 320, wb = new Float32Array(NW * 3), wp = new Float32Array(NW * 6);
  for (let i = 0; i < NW; i++){ const a = Math.random() * Math.PI * 2, rr = 2 + Math.random() * 16; wb.set([Math.cos(a) * rr, Math.sin(a) * rr, -Math.random() * 60], i * 3); }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(wp, 3));
  const warp = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({color:0xbff3ff, transparent:true, opacity:0, blending:ADD, depthWrite:false})); sc.add(warp);

  // stato della camera: valori che si animano dolcemente
  const S = {z:90, fov:50, roll:0, warp:0, flash:0, scan:0, vig:.35, ox:0, oy:0, spin:0};
  let W = 1, H = 1, D = 14, tweens = [];
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  function tween(to, dur, opts = {}){ const from = {}; for (const k in to) from[k] = S[k]; tweens = tweens.filter(t => !Object.keys(to).some(k => k in t.to)); tweens.push({from, to, t0:performance.now() + (opts.delay || 0), dur:RM ? 1 : dur, bump:opts.bump || {}, done:opts.done}); }
  function size(){ W = innerWidth; H = innerHeight; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    const tv = Math.tan(25 * Math.PI / 180); D = Math.max(R * 1.75 / tv, R * 1.4 / (tv * cam.aspect));
    if (stage !== 'intro' && stage !== 'entering' && openIdx < 0) S.z = D;
    if (!glOK) placeFlat(); }
  addEventListener('resize', size); size();

  // rotazione: trascinamento con inerzia e giro lento automatico
  const q = new THREE.Quaternion(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), AX = V(1, 0, 0), AY = V(0, 1, 0);
  let vx = 0, vy = 0, drag = null, lastMove = 0, faceTo = null;
  G.quaternion.setFromEuler(new THREE.Euler(.25, -.6, 0));
  const rotBy = (dx, dy) => { qa.setFromAxisAngle(AY, dx); qb.setFromAxisAngle(AX, dy); G.quaternion.premultiply(qa).premultiply(qb); };
  const surface = $('#sfera');
  surface.addEventListener('pointerdown', e => { if (stage !== 'sphere' || openIdx >= 0) return; drag = {x:e.clientX, y:e.clientY, id:e.pointerId}; spinMoved = false; faceTo = null; });
  addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 2){ spinMoved = true; hint.classList.add('gone'); }
    const k = 3.2 / Math.min(W, H); vx = dx * k; vy = dy * k; rotBy(vx, vy); lastMove = performance.now(); });
  addEventListener('pointerup', () => { if (drag){ drag = null; setTimeout(() => spinMoved = false, 50); } });
  // orientamento che porta l'area i davanti a chi guarda
  function faceQ(i){ const d = DIR[i], a = Math.atan2(-d.x, d.z), zz = Math.hypot(d.x, d.z), b = Math.atan2(d.y, zz);
    return new THREE.Quaternion().setFromAxisAngle(AX, b).multiply(new THREE.Quaternion().setFromAxisAngle(AY, a)); }

  // un viaggio diverso per ogni area
  const FLOW = [
    {roll:0,    fov:38, flash:.25},           // tuffo dritto
    {roll:.7,   fov:44, flash:.2},            // tuffo in virata
    {roll:0,    fov:96, warp:1},              // salto nell'iperspazio
    {roll:-1.2, fov:46, spin:1},              // spirale
    {roll:0,    fov:40, flash:.55},           // lampo di luce
    {roll:0,    fov:30, pull:1},              // prima si allontana, poi entra
    {roll:.35,  fov:52, scan:.9},             // linee di scansione
    {roll:-.6,  fov:70, warp:.6, flash:.3}    // volo radente
  ];
  W3 = {
    enter(){ tween({z:D, vig:.25}, 2300, {bump:{fov:30, warp:1}}); tween({spin:1}, 2300); },
    toIntro(){ tween({z:90, vig:.35, spin:0}, 1800, {bump:{fov:20, warp:.7}}); },
    face(i){ faceTo = faceQ(i); },
    focus(i){ const f = FLOW[i % FLOW.length]; faceTo = faceQ(i); const T = 1500;
      if (f.pull) tween({z:D * 1.5}, 600, {done:() => tween({z:R + 1.1, fov:f.fov}, 1000)});
      else tween({z:R + 1.1, roll:f.roll, fov:f.fov}, T, {delay:300, bump:{warp:f.warp || 0, flash:f.flash || 0, scan:f.scan || 0}});
      if (f.spin) tween({ox:0}, T, {bump:{oy:1.6}});
      return f.pull ? 1300 : 1150; },
    unfocus(){ faceTo = null; tween({z:D, roll:0, fov:50}, 1300, {bump:{warp:.35}}); }
  };

  const proj = V(0, 0, 0), wpos = V(0, 0, 0), wn = V(0, 0, 0), toCam = V(0, 0, 0), fw = V(0, 0, 0);
  let raf = 0, last = performance.now(), tick = 0;
  function frame(now){
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; const t = now / 1000;
    const busy = tweens.length || drag || faceTo;
    // sui cellulari, quando nulla si muove, disegno a metà ritmo; con una scheda aperta ancora meno
    tick++; if (SMALL && !busy && (openIdx >= 0 ? tick % 3 : tick % 2)) return;
    if (!SMALL && openIdx >= 0 && !busy && tick % 2) return;
    // animazioni in corso
    tweens = tweens.filter(tw => { const k = Math.min(1, Math.max(0, (now - tw.t0) / tw.dur)), e = ease(k), b = Math.sin(Math.PI * k);
      for (const p in tw.to) S[p] = tw.from[p] + (tw.to[p] - tw.from[p]) * e;
      for (const p in tw.bump) S['_' + p] = tw.bump[p] * b;
      if (k >= 1){ for (const p in tw.bump) S['_' + p] = 0; if (tw.done) tw.done(); return false; } return true; });
    // rotazione
    if (faceTo){ G.quaternion.slerp(faceTo, 1 - Math.exp(-dt * 3.5)); }
    else if (!drag){ vx *= .94; vy *= .94; if (Math.abs(vx) + Math.abs(vy) > 1e-4) rotBy(vx, vy);
      if (stage !== 'intro' && now - lastMove > 1800 && openIdx < 0) rotBy(dt * .07, 0); }
    if (stage === 'intro' || stage === 'entering') rotBy(dt * (.05 + S.spin * .4 * (1 - S.spin) * 4), 0);
    orb.forEach((o, i) => o.rotation.z += dt * (.08 + i * .05));
    // camera
    const fov = S.fov + (S._fov || 0), roll = S.roll + (S._oy || 0) * Math.sin(t * 2);
    cam.position.set(S.ox, S.oy, S.z); cam.up.set(Math.sin(roll), Math.cos(roll), 0); cam.lookAt(0, 0, 0);
    if (Math.abs(cam.fov - fov) > .01){ cam.fov = fov; cam.updateProjectionMatrix(); }
    halo.material.opacity = Math.min(1, 14 / S.z);
    // aree: pulsazione, e i pulsanti HTML seguono la sfera
    markers.forEach((mk, i) => { const w = (t * .5 + i * .37) % 1; mk.wave.scale.setScalar(1 + w * 1.4); mk.wave.material.opacity = (1 - w) * .6; mk.ring.rotation.z = t * .4; });
    if (stage !== 'intro'){
      for (let i = 0; i < NST; i++){ markers[i].m.getWorldPosition(wpos); wn.copy(wpos).normalize(); toCam.copy(cam.position).sub(wpos).normalize();
        const facing = wn.dot(toCam), o = Math.min(1, Math.max(0, (facing - .05) / .35)); proj.copy(wpos).project(cam);
        const b = HS[i]; b.style.transform = `translate(${(proj.x * .5 + .5) * W}px,${(-proj.y * .5 + .5) * H}px)`; b.style.opacity = o.toFixed(2); b.classList.toggle('back', o < .3); }
    }
    // scie
    const wv = Math.max(S.warp, S._warp || 0); warp.visible = wv > .01;
    if (warp.visible){ const wl = 1 + wv * 14; cam.getWorldDirection(fw);
      for (let i = 0; i < NW; i++){ const x = cam.position.x + wb[i * 3], y = cam.position.y + wb[i * 3 + 1], z = cam.position.z + wb[i * 3 + 2]; wp.set([x, y, z, x - fw.x * wl, y - fw.y * wl, z - fw.z * wl], i * 6); }
      wg.attributes.position.needsUpdate = true; warp.material.opacity = Math.min(.8, wv * .8); }
    FX.style.setProperty('--flash', (S._flash || 0).toFixed(3)); FX.style.setProperty('--vig', S.vig.toFixed(3)); FX.style.setProperty('--scan', (S._scan || 0).toFixed(3));
    r.render(sc, cam);
  }
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden){ last = performance.now(); raf = requestAnimationFrame(frame); } });
  glOK = true;
  raf = requestAnimationFrame(frame);
})(); } catch (e) { console.error(e); glOK = false; document.documentElement.classList.add('no-gl'); } })();
if (!glOK){ document.documentElement.classList.add('flat'); placeFlat(); addEventListener('resize', placeFlat); }

/* --- La stessa giornata: carte 3D --- */
(function day(){
  const D = [
    ['08:30','Il telefono squilla mentre servi un cliente. Non puoi rispondere.','Il cliente prenota da solo dal sito mentre tu lavori tranquillo.'],
    ['13:00','La pausa pranzo passa a rispondere ai messaggi per gli appuntamenti.','Conferme e promemoria partono in automatico. La pausa è tua.'],
    ['16:00','Un cliente non si presenta: se n\'era dimenticato.','Ha ricevuto il promemoria il giorno prima. È puntuale.'],
    ['21:30','Chi ti cerca la sera trova solo un numero di telefono, e sceglie un altro.','Prenota alle 21:30 e domattina trovi l\'agenda già aggiornata.']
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
ex.innerHTML = explodeHTML(BIZ[bizKey]);
function playNotifs(root){ const nts = $$('.nt', root); nts.forEach(n => n.classList.remove('in')); nts.forEach((n, i) => setTimeout(() => { n.classList.add('in'); }, RM ? 0 : 700 + i * 900)); }
const stepBtns = $$('#steps button');
let autoStep = null;
function setStep(n, user){
  stepBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.step === String(n)));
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
  {k:'sito', t:'Sito su misura', what:'La tua vetrina online, aperta 24 ore su 24.', li:['Design creato da zero sulla tua immagine','Perfetto da telefono, veloce da caricare','Testi chiari che spiegano cosa fai e quanto costa'], ex:b=>`Chi cerca “${b.label.toLowerCase()}” trova <b>${b.name}</b>, capisce in 5 secondi cosa offri e prenota.`, link:['pren','goo','ai']},
  {k:'pren', t:'Prenotazioni online', what:'I clienti scelgono giorno e ora da soli, senza telefonarti.', li:['Calendario sempre aggiornato, anche con più collaboratori','Conferma immediata al cliente','Funziona anche sul sito che hai già'], ex:b=>`Alle 23:10 un cliente apre il sito, sceglie <b>${b.svc[0][0].toLowerCase()}</b> e prenota. Tu lo scopri al mattino.`, link:['sito','auto','dati']},
  {k:'auto', t:'Promemoria e automazioni', what:'I messaggi ripetitivi partono da soli, al momento giusto.', li:['Promemoria via WhatsApp o email il giorno prima','Richiamo dei clienti che non tornano da tempo','Disdette che liberano il posto e avvisano chi aspetta'], ex:()=>'Meno appuntamenti saltati e nessun messaggio da scrivere a mano la sera.', link:['pren','rec','ai']},
  {k:'ai', t:'Assistente AI 24/7', what:'Risponde ai clienti con le tue informazioni, anche quando sei chiuso.', li:['Conosce orari, prezzi e servizi della tua attività','Prenota direttamente nel calendario','Ti passa la conversazione quando serve una persona'], ex:b=>`Lo trovi in azione più sotto: è l'assistente di <b>${b.name}</b>.`, link:['sito','auto','soc']},
  {k:'rec', t:'Recensioni Google', what:'Più stelle, senza doverle chiedere una a una.', li:['Richiesta automatica dopo ogni appuntamento','Link diretto alla tua scheda Google','Avviso se arriva una recensione da gestire'], ex:()=>'Più recensioni recenti significa più fiducia per chi ti scopre oggi.', link:['auto','goo']},
  {k:'goo', t:'Farsi trovare', what:'Su Google, su Maps e negli assistenti AI come ChatGPT.', li:['Scheda Google curata e coerente con il sito','Pagine scritte per le ricerche della tua zona','Informazioni chiare che gli assistenti AI possono citare'], ex:b=>`“${b.label.split(' ')[0]} vicino a me”: l'obiettivo è che la risposta sia tu.`, link:['sito','rec','soc']},
  {k:'soc', t:'Social e contenuti', what:'Post e grafiche coerenti, senza perderci le serate.', li:['Calendario dei post pianificato','Grafiche con la tua immagine','Collegamento diretto a prenotazioni e WhatsApp'], ex:()=>'Chi ti vede su Instagram arriva a prenotare in due tocchi.', link:['ai','goo']},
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
    <p class="fine">Lavora insieme a: ${t.link.map(x => TOOLS.find(y => y.k === x).t).join(', ')}.</p>
    <button type="button" class="btn" id="kitBtn" aria-pressed="${inK}">${inK ? 'Nel tuo kit: togli' : 'Aggiungi al mio kit'}</button>`;
  solar3d.select(k, fromUser); solar3d.sync();
}
let dragMoved = false;
planetsEl.addEventListener('click', e => { const b = e.target.closest('.tool'); if (!b || dragMoved) return; showTool(b.dataset.k, true); });
panel.addEventListener('click', e => { if (e.target.id === 'kitBtn') toggleKit(cur); });

/* --- Sistema solare 3D degli strumenti --- */
(function(){ try { (function solarSystem(){
  const n = TOOLS.length, base = TOOLS.map((t, i) => i * Math.PI * 2 / n);
  const place2D = () => pBtns.forEach((el, i) => { const a = base[i] - Math.PI / 2; el.style.left = (50 + 40 * Math.cos(a)) + '%'; el.style.top = (50 + 40 * Math.sin(a)) + '%'; });
  if (!HAS3D || SMALL){ $('.solar').classList.add('flat'); place2D(); return; }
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
})(); } catch (e) { console.error(e); document.documentElement.classList.add('no-gl'); pBtns.forEach((el, i) => { const a = i * Math.PI * 2 / TOOLS.length - Math.PI / 2; el.style.left = (50 + 40 * Math.cos(a)) + '%'; el.style.top = (50 + 40 * Math.sin(a)) + '%'; }); } })();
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
const QS = [['posto','Avete posto domani?'],['costo','Quanto costa?'],['sposta','Posso spostare l\'appuntamento di giovedì?'],['ok','Va bene, prenota!']];
let busy = false, asked = new Set();
function addMsg(cls, html){ const m = document.createElement('div'); m.className = 'msg ' + cls; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; }
function resetChat(){
  log.innerHTML = ''; asked = new Set(); busy = false;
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
  setTimeout(() => {
    t.innerHTML = esc(BIZ[bizKey].chat[q]);
    if (q === 'ok') setTimeout(() => {
      const m = addMsg('sum', `<b>Riepilogo per te, domattina:</b> 1 nuova prenotazione, 0 messaggi da scrivere. Risposta inviata in 2 secondi, mentre eri a cena.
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
}));

/* --- Avvio --- */
resetChat();
showTool('pren');
renderKit(false);
buildMsg();
})();