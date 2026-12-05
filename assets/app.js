/* JM NextWeb v7: il sito come percorso 3D su una mappa, con postazioni, schede e suoni */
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
/* --- Suoni: sintetizzati dal browser, nessun file da scaricare --- */
const SFX = (() => {
  let ctx = null, master = null, pad = null, on = true;
  try { const v = localStorage.getItem('jm_sound'); if (v === '0') on = false; } catch (e) {}
  const btn = $('#sound');
  const paint = () => { btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Suoni attivi: tocca per spegnerli' : 'Suoni spenti: tocca per accenderli'); };
  function init(){
    if (ctx) return ctx.state === 'suspended' ? ctx.resume() : null;
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = on ? .9 : 0; master.connect(ctx.destination);
    // tappeto sonoro leggerissimo
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
    pad = ctx.createGain(); pad.gain.value = 0; lp.connect(pad); pad.connect(master);
    [55, 82.4, 110.3].forEach((f, i) => { const o = ctx.createOscillator(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = i * 4; o.connect(lp); o.start(); });
    pad.gain.linearRampToValueAtTime(.05, ctx.currentTime + 3);
  }
  const ok = () => ctx && on && ctx.state === 'running';
  let noiseBuf = null;
  const noise = () => { if (noiseBuf) return noiseBuf; const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noiseBuf = b; };
  function env(g, t, a, peak, dec){ g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec); }
  const api = {
    whoosh(k = 0){ if (!ok()) return; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noise();
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; const base = 260 + (k % 8) * 70;
      f.frequency.setValueAtTime(base, t); f.frequency.exponentialRampToValueAtTime(base * 7, t + 1.1); f.frequency.exponentialRampToValueAtTime(base * 1.5, t + 2.2);
      const g = ctx.createGain(); env(g, t, .7, .32, 1.6); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 2.5); },
    chime(k = 0){ if (!ok()) return; const notes = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5, 1568], t = ctx.currentTime + .05;
      [1, 2.01, 3].forEach((m, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = notes[k % notes.length] * m; env(g, t + i * .02, .01, [.14, .05, .025][i], 1.8 - i * .4); o.connect(g); g.connect(master); o.start(t); o.stop(t + 2.2); }); },
    click(){ if (!ok()) return; const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(1400, t); o.frequency.exponentialRampToValueAtTime(600, t + .06); env(g, t, .003, .09, .08); o.connect(g); g.connect(master); o.start(t); o.stop(t + .12); },
    flip(){ if (!ok()) return; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noise(); const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1800; const g = ctx.createGain(); env(g, t, .01, .16, .18); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + .3); },
    blip(up = 1){ if (!ok()) return; const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(up ? 660 : 990, t); o.frequency.exponentialRampToValueAtTime(up ? 990 : 660, t + .12); env(g, t, .01, .08, .2); o.connect(g); g.connect(master); o.start(t); o.stop(t + .3); },
    tick(){ if (!ok()) return; const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = 2200; env(g, t, .001, .02, .025); o.connect(g); g.connect(master); o.start(t); o.stop(t + .05); }
  };
  // i browser accendono l'audio solo dopo un tocco o un tasto
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, init, {passive:true}));
  btn.addEventListener('click', () => { on = !on; try { localStorage.setItem('jm_sound', on ? '1' : '0'); } catch (e) {} init(); if (master) master.gain.setTargetAtTime(on ? .9 : 0, ctx.currentTime, .1); paint(); if (on) setTimeout(() => api.chime(4), 60); });
  paint();
  // un clic morbido su ogni pulsante e link
  document.addEventListener('click', e => { if (e.target.closest('#sound')) return; if (e.target.closest('a,button,summary,label')) api.click(); });
  let lastTick = 0;
  document.addEventListener('input', e => { if (e.target.type === 'range' && performance.now() - lastTick > 45){ lastTick = performance.now(); api.tick(); } });
  return api;
})();

/* --- Il percorso: mappa 3D vista dall'alto con le postazioni --- */
const STS = $$('.st'), NST = STS.length;
let target = 0, active = -1;
STS.forEach(st => { $$(':scope > .card > *', st).forEach((el, i) => el.style.setProperty('--i', i)); });
// posizione nel percorso dallo scroll (numero decimale: 2,5 = a metà tra la postazione 2 e la 3)
function scrollStation(){
  const mid = scrollY + innerHeight / 2, c = STS.map(s => s.offsetTop + s.offsetHeight / 2);
  if (mid <= c[0]) return 0; if (mid >= c[NST - 1]) return NST - 1;
  for (let i = 0; i < NST - 1; i++) if (mid < c[i + 1]) return i + (mid - c[i]) / (c[i + 1] - c[i]);
  return 0;
}
function onScrollPath(){
  target = scrollStation();
  const a = Math.round(target);
  document.body.classList.toggle('at-start', target < .35);
  if (a !== active){
    const prev = active; active = a;
    STS.forEach((s, i) => s.classList.toggle('on', i === a || (RM && true)));
    if (prev !== -1){ SFX.whoosh(a); setTimeout(() => { if (active === a) SFX.chime(a); }, 1150); }
    paintMini();
    STS[a].dispatchEvent(new CustomEvent('arrive'));
  }
}
addEventListener('scroll', onScrollPath, {passive:true});
addEventListener('resize', onScrollPath);

// mappa piccola cliccabile
const mini = $('#minimap');
const PATH = Array.from({length:NST}, (_, i) => ({x:Math.sin(i * 1.15) * 13 + Math.sin(i * .5) * 4, z:-i * 17}));
(function buildMini(){
  const xs = PATH.map(p => p.x), zs = PATH.map(p => p.z), minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const P2 = PATH.map(p => ({x:18 + (p.x - minX) / (maxX - minX || 1) * 134, y:18 + (maxZ - p.z) / (maxZ - minZ || 1) * 134}));
  mini._p = P2;
  mini.innerHTML = `<svg viewBox="0 0 170 170" aria-hidden="true"><path d="M${P2.map(p => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join(' L')}"/><circle class="me" r="4" cx="${P2[0].x}" cy="${P2[0].y}"/></svg>` +
    STS.map((s, i) => `<a href="#${s.id}" style="left:${P2[i].x}px;top:${P2[i].y}px" aria-label="${s.dataset.name}"><span>${s.dataset.name}</span></a>`).join('');
})();
function paintMini(){ $$('a', mini).forEach((a, i) => { a.setAttribute('aria-current', i === active); a.classList.toggle('done', i < active); }); }
function moveMini(s){ const P2 = mini._p, i = Math.min(NST - 2, Math.floor(s)), f = s - i, a = P2[i], b = P2[i + 1] || a, me = $('.me', mini); if (me){ me.setAttribute('cx', a.x + (b.x - a.x) * f); me.setAttribute('cy', a.y + (b.y - a.y) * f); } }

const FX = $('#fx');
(function(){ try { (function world(){
  if (!HAS3D) return;
  const cv = $('#map');
  const r = new THREE.WebGLRenderer({canvas:cv, antialias:!SMALL, powerPreference:'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio || 1, SMALL ? 1.4 : 1.6)); r.setClearColor(0x020817, 1);
  const sc = new THREE.Scene(); sc.fog = new THREE.Fog(0x020817, 26, 95);
  const cam = new THREE.PerspectiveCamera(50, 1, .1, 400);
  const ADD = THREE.AdditiveBlending;
  sc.add(new THREE.AmbientLight(0x3355aa, .6));
  const dl = new THREE.DirectionalLight(0x9fd8ff, .7); dl.position.set(-20, 40, 10); sc.add(dl);
  const pts3 = PATH.map(p => new THREE.Vector3(p.x, 0, p.z));
  const curve = new THREE.CatmullRomCurve3(pts3, false, 'catmullrom', .5);
  const at = s => curve.getPoint(Math.min(1, Math.max(0, s / (NST - 1))));
  // terreno: griglia luminosa
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshBasicMaterial({color:0x030c22})); ground.rotation.x = -Math.PI / 2; ground.position.y = -.02; sc.add(ground);
  const grid = new THREE.GridHelper(600, 300, 0x1677ff, 0x0d3070); grid.material.transparent = true; grid.material.opacity = .35; grid.position.z = -60; sc.add(grid);
  // isolati della città digitale, lontani dal percorso
  const NB = SMALL ? 500 : 1100, box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, .5, 0);
  const bm = new THREE.MeshStandardMaterial({color:0x0b1f4a, emissive:0x0a3a8a, emissiveIntensity:.35, roughness:.6, metalness:.3});
  const blocks = new THREE.InstancedMesh(box, bm, NB), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), pv = new THREE.Vector3();
  const near = (x, z) => { let d = 1e9; for (let k = 0; k <= 80; k++){ const p = curve.getPoint(k / 80); d = Math.min(d, Math.hypot(p.x - x, p.z - z)); } return d; };
  let made = 0, tries = 0;
  while (made < NB && tries < NB * 6){ tries++; const x = (Math.random() - .5) * 120, z = 20 - Math.random() * 190; const d = near(x, z); if (d < 5.5) continue;
    const h = .2 + Math.pow(Math.random(), 3) * (d > 14 ? 7 : 2.5), w = .5 + Math.random() * 1.1;
    m4.compose(pv.set(Math.round(x / 2) * 2, 0, Math.round(z / 2) * 2), q, sv.set(w, h, w)); blocks.setMatrixAt(made++, m4); }
  blocks.count = made; sc.add(blocks);
  // tetti luminosi
  const roofs = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.18, blending:ADD, depthWrite:false}), made);
  for (let i = 0; i < made; i++){ blocks.getMatrixAt(i, m4); m4.decompose(pv, q, sv); m4.compose(pv.set(pv.x, sv.y + .01, pv.z), q, sv.set(sv.x * .9, 1, sv.z * .9)); roofs.setMatrixAt(i, m4); }
  sc.add(roofs);
  // la strada luminosa del percorso
  const tube = new THREE.TubeGeometry(curve, 400, .16, 8, false);
  sc.add(new THREE.Mesh(tube, new THREE.MeshBasicMaterial({color:0x9feaff, transparent:true, opacity:.9, blending:ADD, depthWrite:false})));
  sc.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 400, .6, 8, false), new THREE.MeshBasicMaterial({color:0x1677ff, transparent:true, opacity:.14, blending:ADD, depthWrite:false})));
  // luci che scorrono lungo la strada
  const NF = 160, fl = new Float32Array(NF * 3), fo = Array.from({length:NF}, () => Math.random());
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fl, 3));
  sc.add(new THREE.Points(fg, new THREE.PointsMaterial({size:.45, map:dotTexture('#fff','rgba(63,212,255,.6)'), transparent:true, blending:ADD, depthWrite:false})));
  // le postazioni
  const label = (txt, n) => { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d');
    g.font = '600 64px Unbounded, Arial'; g.textAlign = 'center'; g.fillStyle = '#e9fbff'; g.shadowColor = '#3fd4ff'; g.shadowBlur = 24; g.fillText(txt, 512, 150);
    const t = new THREE.CanvasTexture(c); const s = new THREE.Sprite(new THREE.SpriteMaterial({map:t, transparent:true, depthWrite:false})); s.scale.set(10, 2.5, 1); return s; };
  const stations = pts3.map((p, i) => {
    const g = new THREE.Group(); g.position.copy(p); sc.add(g);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3, .5, 6), new THREE.MeshStandardMaterial({color:0x0b1f4a, emissive:0x1677ff, emissiveIntensity:.25, roughness:.4, metalness:.6})); base.position.y = .25; g.add(base);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(3.1, .07, 8, 6), new THREE.MeshBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.9, blending:ADD})); rim.rotation.x = Math.PI / 2; rim.rotation.z = Math.PI / 6; rim.position.y = .52; g.add(rim);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.6, 16, 24, 1, true), new THREE.MeshBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.06, blending:ADD, depthWrite:false, side:THREE.DoubleSide})); beam.position.y = 8; g.add(beam);
    const wave = new THREE.Mesh(new THREE.RingGeometry(2.9, 3.1, 48), new THREE.MeshBasicMaterial({color:0x9feaff, transparent:true, opacity:0, blending:ADD, depthWrite:false, side:THREE.DoubleSide})); wave.rotation.x = -Math.PI / 2; wave.position.y = .55; g.add(wave);
    const lb = label(STS[i].dataset.name, i); lb.position.set(0, 4.2, 0); if (i) g.add(lb);
    return {g, base, rim, beam, wave, lb};
  });
  // polvere luminosa
  const ND = SMALL ? 400 : 900, dp = new Float32Array(ND * 3);
  for (let i = 0; i < ND; i++) dp.set([(Math.random() - .5) * 120, Math.random() * 30, 20 - Math.random() * 180], i * 3);
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({size:.18, color:0x9fd8ff, transparent:true, opacity:.6, blending:ADD, depthWrite:false})); sc.add(dust);
  // scie del passaggio veloce
  const NW = 300, wb = new Float32Array(NW * 3), wp = new Float32Array(NW * 6);
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(wp, 3));
  const warp = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({color:0xbff3ff, transparent:true, opacity:0, blending:ADD, depthWrite:false})); sc.add(warp);
  for (let i = 0; i < NW; i++) wb.set([(Math.random() - .5) * 30, 2 + Math.random() * 20, (Math.random() - .5) * 30], i * 3);

  let W = 1, H = 1, cur = scrollStation(), raf = 0, last = performance.now(), vx = 0;
  function size(){ W = innerWidth; H = innerHeight; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
  addEventListener('resize', size); size();
  const lookV = new THREE.Vector3(), tmp = new THREE.Vector3(), up = new THREE.Vector3();
  const smooth = x => x * x * (3 - 2 * x);
  function frame(now){
    const dt = Math.min(.05, (now - last) / 1000); last = now; const t = now / 1000;
    // volo lento verso la postazione
    const prevCur = cur;
    cur += (target - cur) * (RM ? 1 : 1 - Math.exp(-dt * 1.25));
    const speed = Math.abs(cur - prevCur) / Math.max(dt, .001);
    const seg = Math.min(NST - 2, Math.floor(cur)), f = cur - seg, b = Math.sin(Math.PI * Math.min(1, Math.max(0, f)));
    const L = at(cur);
    // effetto diverso per ogni tratto del percorso
    let height = 24, dist = 15, orbit = Math.sin(t * .08) * .12, roll = 0, fov = 50, flash = 0, vig = .25, scan = 0, warpOn = 0;
    if (cur < 1){ const k = smooth(Math.min(1, cur)); height = 58 - 34 * k; dist = 4 + 11 * k; vig = .5 * (1 - k) + .25; }           // 0 > 1: discesa dall'alto
    else switch (seg){
      case 1: orbit += b * 1.5; break;                                   // orbita intorno alla strada
      case 2: fov = 50 + b * 42; warpOn = b; break;                      // salto nell'iperspazio
      case 3: roll = b * .55; scan = b * .9; break;                      // rollio con linee di scansione
      case 4: height += b * 20; dist += b * 6; break;                    // salto in alto sopra la città
      case 5: flash = b * .55; break;                                    // onda di luce
      case 6: orbit -= b * 2.4; height += b * 7; break;                  // spirale
      case 7: height -= b * 17; dist += b * 4; vig = .25 + b * .5; break;// volo radente tra i palazzi
    }
    const ang = orbit;
    cam.position.set(L.x + Math.sin(ang) * dist, height, L.z + Math.cos(ang) * dist);
    lookV.set(L.x, 0, L.z);
    up.set(Math.sin(roll), Math.cos(roll), 0); cam.up.copy(up);
    cam.lookAt(lookV);
    cam.fov += (fov - cam.fov) * .2; 
    // la scheda occupa un lato: sposto il centro della vista dall'altro lato
    const st = STS[Math.round(cur)], side = st && st.dataset.side === 'right' ? 1 : st && st.dataset.side === 'left' ? -1 : 0;
    vx += ((W > 700 ? side * W * .22 : 0) - vx) * .05;
    const vy = W > 700 ? 0 : (Math.round(cur) ? H * .26 : 0);
    cam.setViewOffset(W, H, vx, vy, W, H); cam.updateProjectionMatrix();
    // postazioni: quella attiva si accende
    stations.forEach((s, i) => { const on = i === Math.round(cur) && Math.abs(cur - i) < .3;
      s.beam.material.opacity += ((on ? .28 : .05) - s.beam.material.opacity) * .08;
      s.base.material.emissiveIntensity += ((on ? .9 : .22) - s.base.material.emissiveIntensity) * .08;
      s.rim.rotation.z = Math.PI / 6 + t * (on ? .6 : .1);
      const w = (t * .6 + i * .3) % 1; s.wave.scale.setScalar(1 + w * (on ? 2.4 : 0)); s.wave.material.opacity = on ? (1 - w) * .7 : 0;
      s.lb.position.y = 4.2 + Math.sin(t * 1.2 + i) * .15; s.lb.material.opacity = on ? 1 : .75; });
    // luci sulla strada
    for (let i = 0; i < NF; i++){ const u = (fo[i] + t * .015) % 1, p = curve.getPoint(u); fl.set([p.x, .35, p.z], i * 3); }
    fg.attributes.position.needsUpdate = true;
    dust.position.y = Math.sin(t * .2) * .5; dust.rotation.y = t * .005;
    // scie
    const wl = .2 + speed * 3 * (1 + warpOn * 3);
    for (let i = 0; i < NW; i++){ const x = L.x + wb[i * 3], y = wb[i * 3 + 1], z = L.z + wb[i * 3 + 2]; wp.set([x, y, z, x, y, z + wl], i * 6); }
    wg.attributes.position.needsUpdate = true; warp.material.opacity = Math.min(.7, warpOn * .8 + speed * .25);
    FX.style.setProperty('--flash', flash.toFixed(3)); FX.style.setProperty('--vig', vig.toFixed(3)); FX.style.setProperty('--scan', scan.toFixed(3));
    moveMini(cur);
    r.render(sc, cam);
    raf = requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden){ last = performance.now(); raf = requestAnimationFrame(frame); } });
  raf = requestAnimationFrame(frame);
})(); } catch (e) { console.error(e); document.documentElement.classList.add('no-gl'); } })();
if (!HAS3D) addEventListener('scroll', () => moveMini(scrollStation()), {passive:true});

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
  const setAll = on => cards.forEach((c, i) => setTimeout(() => { if (c.classList.contains('flip') !== on) SFX.flip(); c.classList.toggle('flip', on); if (i === cards.length - 1) syncSwitch(); }, RM ? 0 : i * 140));
  ol.addEventListener('click', e => { const c = e.target.closest('.dcard'); if (!c) return; c.classList.toggle('flip'); SFX.flip(); syncSwitch(); });
  sw.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setAll(b.dataset.side === '1'); });
  new IntersectionObserver(([en], ob) => { if (en.isIntersecting){ ob.disconnect(); setTimeout(() => setAll(true), RM ? 0 : 1100); } }, {threshold:.5}).observe(ol);
})();
/* --- Come lavoriamo: passi da toccare, il telefono si apre a strati --- */
const ex = $('#explode');
ex.style.setProperty('--acc', BIZ[bizKey].acc); ex.style.setProperty('--acc2', BIZ[bizKey].acc2);
ex.innerHTML = explodeHTML(BIZ[bizKey]);
function playNotifs(root){ const nts = $$('.nt', root); nts.forEach(n => n.classList.remove('in')); nts.forEach((n, i) => setTimeout(() => { n.classList.add('in'); SFX.blip(1); }, RM ? 0 : 700 + i * 900)); }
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
  if (!HAS3D){ place2D(); return; }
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
  showTool(cur); renderKit(true); buildMsg(); if (kit.includes(k)) SFX.chime(7); else SFX.blip(0);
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
function addMsg(cls, html){ if (cls !== 'u') SFX.blip(1); const m = document.createElement('div'); m.className = 'msg ' + cls; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; }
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
$('#ai').addEventListener('arrive', () => setTimeout(() => { const b = $('button[data-q="posto"]', ask); if (b && !asked.size && active === 4) b.click(); }, RM ? 0 : 1800));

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
onScrollPath();
})();