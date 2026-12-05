/* JM NextWeb v6: portale 3D, personalizzazione, giornata a carte 3D, metodo a strati, sistema solare 3D, assistente demo, calcolatore, richiesta */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* --- Attività: tutto il sito si adatta a quella scelta --- */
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
let bizKey = 'parrucchiere';
try { const s = localStorage.getItem('jm_biz'); if (s && BIZ[s]) bizKey = s; } catch (e) {}

/* --- Telefono: pezzi riusati dal telefono dell'apertura e da quello a strati --- */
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
const phH = $('#phoneHero'), ex = $('#explode');
function playNotifs(root){
  const nts = $$('.nt', root); nts.forEach(n => n.classList.remove('in'));
  nts.forEach((n, i) => setTimeout(() => n.classList.add('in'), RM ? 0 : 700 + i * 900));
}
function renderPhones(swap){
  const b = BIZ[bizKey];
  [phH, ex].forEach(el => { el.style.setProperty('--acc', b.acc); el.style.setProperty('--acc2', b.acc2); });
  phH.innerHTML = phoneHTML(b);
  ex.innerHTML = explodeHTML(b);
  if (swap && !RM){ phH.classList.remove('swap'); void phH.offsetWidth; phH.classList.add('swap'); }
  if (ex.dataset.stage === '4') playNotifs(ex);
  heroPings(b);
}
/* Notifiche intorno al telefono, nell'apertura */
const pings = $('#pings');
let pingTimers = [];
function heroPings(b){
  pingTimers.forEach(clearTimeout); pingTimers = [];
  pings.innerHTML = b.pings.map((p, i) => `<div class="ping p${i+1}"><i>${['+','↻','★'][i]}</i><span>${esc(p[0])}<small>${esc(p[1])}</small></span></div>`).join('');
  $$('.ping', pings).forEach((el, i) => pingTimers.push(setTimeout(() => el.classList.add('in'), RM ? 0 : 1300 + i * 700)));
}

/* --- Scelta attività --- */
const chips = $('#chips');
chips.innerHTML = Object.entries(BIZ).map(([k, b]) => `<button type="button" class="chip" data-k="${k}" aria-pressed="${k===bizKey}">${esc(b.label)}</button>`).join('');
chips.addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  bizKey = c.dataset.k;
  try { localStorage.setItem('jm_biz', bizKey); } catch (err) {}
  $$('.chip', chips).forEach(x => x.setAttribute('aria-pressed', x === c));
  applyBiz(true);
});
function applyBiz(swap){
  const b = BIZ[bizKey];
  renderPhones(swap);
  $('#coreName').textContent = b.name;
  $('#chatName').textContent = 'Assistente ' + b.who;
  $('#chatAv').textContent = b.who[0];
  const f = $('#fAtt'); if (!f.dataset.touched) f.value = b.label;
  if (typeof buildMsg === 'function') buildMsg();
  resetChat();
}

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

/* --- Portale 3D: si attraversa scorrendo --- */
(function(){ try { (function portal(){
  const sec = $('#portale'), copy = $('#portalCopy'), flash = $('#portalFlash'), cv = $('#gl-portal');
  let p = 0;
  const prog = () => { const r = sec.getBoundingClientRect(); p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };
  const paintCopy = () => {
    const e = Math.min(1, p * 2.6);
    copy.style.opacity = String(1 - e);
    copy.style.transform = `translateY(${-e * 60}px) scale(${1 + e * .35})`;
    flash.style.opacity = String(Math.max(0, 1 - Math.abs(p - .42) / .16) * .75);
  };
  addEventListener('scroll', () => { prog(); paintCopy(); }, {passive:true}); prog(); paintCopy();
  if (!HAS3D) return;
  let r;
  try { r = new THREE.WebGLRenderer({canvas:cv, antialias:!SMALL, powerPreference:'high-performance'}); } catch (e) { document.documentElement.classList.add('no-gl'); return; }
  r.setPixelRatio(Math.min(devicePixelRatio || 1, SMALL ? 1.5 : 1.75)); r.setClearColor(0x020817, 1);
  const sc = new THREE.Scene(); sc.fog = new THREE.FogExp2(0x020817, .035);
  const cam = new THREE.PerspectiveCamera(60, 1, .1, 200); cam.position.set(0, 0, 10);
  const ADD = THREE.AdditiveBlending, mat = (c, o) => new THREE.MeshBasicMaterial({color:c, transparent:true, opacity:o, blending:ADD, depthWrite:false});
  const ring = new THREE.Group(); sc.add(ring);
  const R = 4.7;
  [[.028,0xe9fbff,1],[.08,0x3fd4ff,.5],[.22,0x1677ff,.22],[.5,0x1677ff,.07]].forEach(([t,c,o]) => ring.add(new THREE.Mesh(new THREE.TorusGeometry(R, t, 16, 240), mat(c, o))));
  const arcG = new THREE.Group(); ring.add(arcG);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(R * 1.18, .045, 12, 200, Math.PI * 1.05), mat(0xbff3ff, .95));
  const arc2 = new THREE.Mesh(new THREE.TorusGeometry(R * 1.18, .14, 12, 200, Math.PI * 1.05), mat(0x3fd4ff, .25));
  arcG.add(arc, arc2); arcG.rotation.set(1.28, 0, -.32); arcG.position.y = -R * .86; arc.material.opacity = .7; arc2.material.opacity = .14;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({map:dotTexture('rgba(63,212,255,.55)','rgba(22,119,255,.18)'), blending:ADD, depthWrite:false, transparent:true}));
  glow.scale.set(16, 16, 1); glow.position.z = -2; sc.add(glow);
  // tunnel di particelle oltre il portale
  const N = SMALL ? 1100 : 2200, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  const C1 = new THREE.Color(0x3fd4ff), C2 = new THREE.Color(0x1677ff), C3 = new THREE.Color(0xe9fbff);
  for (let i = 0; i < N; i++){
    const a = Math.random() * Math.PI * 2, rr = 1.6 + Math.pow(Math.random(), .7) * 7 + (Math.random() < .12 ? 6 : 0), z = 12 - Math.random() * 95;
    pos.set([Math.cos(a) * rr, Math.sin(a) * rr, z], i * 3);
    const c = Math.random() < .12 ? C3 : (Math.random() < .55 ? C1 : C2); col.set([c.r, c.g, c.b], i * 3);
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({size:.13, map:dotTexture('#fff','rgba(255,255,255,.4)'), vertexColors:true, transparent:true, blending:ADD, depthWrite:false}));
  sc.add(pts);
  // rete di linee come nella vostra foto
  const L = SMALL ? 120 : 220, lp = [];
  for (let i = 0; i < L; i++){ const a = Math.random() * Math.PI * 2, rr = 4.5 + Math.random() * 8; lp.push(new THREE.Vector3(Math.cos(a) * rr, Math.sin(a) * rr, -2 - Math.random() * 30)); }
  const seg = [];
  for (let i = 0; i < L; i++) for (let j = i + 1; j < L; j++) if (lp[i].distanceTo(lp[j]) < 3.1) seg.push(lp[i].x, lp[i].y, lp[i].z, lp[j].x, lp[j].y, lp[j].z);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
  const net = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({color:0x3fd4ff, transparent:true, opacity:.16, blending:ADD, depthWrite:false}));
  sc.add(net);
  const nodes = new THREE.Points(new THREE.BufferGeometry().setFromPoints(lp), new THREE.PointsMaterial({size:.3, map:dotTexture('#e9fbff','rgba(63,212,255,.5)'), transparent:true, blending:ADD, depthWrite:false, color:0xbff3ff}));
  sc.add(nodes);
  // scie di velocità: si allungano quando scorri
  const WN = SMALL ? 260 : 520, wBase = new Float32Array(WN * 3), wPos = new Float32Array(WN * 6);
  for (let i = 0; i < WN; i++){ const a = Math.random() * Math.PI * 2, rr = 1.8 + Math.random() * 6; wBase.set([Math.cos(a) * rr, Math.sin(a) * rr, 8 - Math.random() * 80], i * 3); }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(wPos, 3));
  const warp = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({color:0x9feaff, transparent:true, opacity:.0, blending:ADD, depthWrite:false}));
  sc.add(warp);
  let lastZ = 10, speed = 0;
  let mx = 0, my = 0, vis = true, raf = 0, t0 = performance.now();
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, {passive:true});
  function size(){ const w = cv.clientWidth, h = cv.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 78 : 60; cam.updateProjectionMatrix(); }
  addEventListener('resize', size); size();
  function frame(now){
    const t = (now - t0) / 1000, e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    cam.position.z = 10 - e * 40;
    cam.position.x += (mx * 1.4 - cam.position.x) * .05;
    cam.position.y += (-my * 1.0 - cam.position.y) * .05;
    cam.lookAt(cam.position.x * .3, cam.position.y * .3, cam.position.z - 10);
    ring.rotation.z = t * .05; arc.rotation.z = arc2.rotation.z = t * .45; arcG.rotation.x = 1.28 + Math.sin(t * .5) * .06;
    pts.rotation.z = t * .02; net.rotation.z = -t * .01; nodes.rotation.z = -t * .01;
    glow.material.opacity = .8 + Math.sin(t * 2) * .12;
    speed += (Math.min(6, Math.abs(lastZ - cam.position.z) * 9) - speed) * .15; lastZ = cam.position.z;
    const len = .2 + speed * 1.6;
    for (let i = 0; i < WN; i++){ const x = wBase[i*3], y = wBase[i*3+1], z = wBase[i*3+2]; wPos.set([x, y, z, x, y, z + len], i * 6); }
    wg.attributes.position.needsUpdate = true; warp.material.opacity = Math.min(.8, .12 + speed * .25);
    r.render(sc, cam);
    if (vis && !RM) raf = requestAnimationFrame(frame);
  }
  whenVisible(sec, v => { vis = v; cancelAnimationFrame(raf); if (v) raf = requestAnimationFrame(frame); });
  if (RM) addEventListener('scroll', () => requestAnimationFrame(frame), {passive:true});
  requestAnimationFrame(frame);
})(); } catch (e) { console.error(e); document.documentElement.classList.add('no-gl'); } })();

/* --- Telefono dell'apertura: si inclina col mouse --- */
(function tilt(){
  const st = $('#tiltStage'), ph = $('#tiltPhone');
  if (RM || !matchMedia('(hover:hover)').matches) return;
  st.closest('section').addEventListener('pointermove', e => { const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; ph.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 14}deg)`; });
  st.closest('section').addEventListener('pointerleave', () => ph.style.transform = '');
})();

/* --- La stessa giornata: carte 3D --- */
(function day(){
  const D = [
    ['08:30','Il telefono squilla mentre servi un cliente. Non puoi rispondere.','Il cliente prenota da solo dal sito mentre tu lavori tranquillo.'],
    ['13:00','La pausa pranzo passa a rispondere ai messaggi per gli appuntamenti.','Conferme e promemoria partono in automatico. La pausa è tua.'],
    ['16:00','Un cliente non si presenta: se n\'era dimenticato.','Ha ricevuto il promemoria il giorno prima. È puntuale.'],
    ['21:30','Chi ti cerca la sera trova solo un numero di telefono, e sceglie un altro.','Prenota alle 21:30 e domattina trovi l\'agenda già aggiornata.']
  ];
  const ol = $('#cards'), sw = $('.switch');
  ol.innerHTML = D.map(d => `<li class="card"><button type="button" aria-label="Ore ${d[0]}: gira la carta"><div class="card-in">
    <div class="face a"><time>${d[0]}</time><p>${esc(d[1])}</p><small>Senza JM NextWeb</small></div>
    <div class="face b"><time>${d[0]}</time><p>${esc(d[2])}</p><small>Con JM NextWeb</small></div></div></button></li>`).join('');
  const cards = $$('.card', ol);
  const syncSwitch = () => { const all = cards.every(c => c.classList.contains('flip')); $$('button', sw).forEach(b => b.setAttribute('aria-pressed', (b.dataset.side === '1') === all)); };
  const setAll = on => cards.forEach((c, i) => setTimeout(() => { c.classList.toggle('flip', on); if (i === cards.length - 1) syncSwitch(); }, RM ? 0 : i * 140));
  ol.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; c.classList.toggle('flip'); syncSwitch(); });
  sw.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setAll(b.dataset.side === '1'); });
  new IntersectionObserver(([en], ob) => { if (en.isIntersecting){ ob.disconnect(); setTimeout(() => setAll(true), RM ? 0 : 1100); } }, {threshold:.5}).observe(ol);
})();

/* --- Barra delle sezioni: invita a proseguire --- */
(function rail(){
  const rl = $('#rail'), secs = $$('[data-rail]');
  rl.innerHTML = secs.map(x => `<a href="#${x.id}" aria-label="${x.dataset.rail}"><span>${x.dataset.rail}</span></a>`).join('');
  const as = $$('a', rl);
  const railIO = new IntersectionObserver(ens => ens.forEach(en => { if (en.isIntersecting) as.forEach((a, i) => a.setAttribute('aria-current', secs[i] === en.target)); }), {rootMargin:'-50% 0px -50% 0px'});
  secs.forEach(x => railIO.observe(x));
})();

/* --- Testata --- */
const top = $('#top');
const onScroll = () => { top.classList.toggle('solid', scrollY > 30); $('#rail').classList.toggle('on', scrollY > innerHeight * 1.2); };
addEventListener('scroll', onScroll, {passive:true}); onScroll();

/* --- Metodo: il telefono a strati si costruisce mentre scorri --- */
const STEPN = ['Ascolto','Progetto','Costruzione','Online'];
const stepEls = $$('#steps li');
const io = new IntersectionObserver(ens => {
  ens.forEach(en => {
    if (!en.isIntersecting) return;
    const s = en.target.dataset.step;
    stepEls.forEach(li => li.classList.toggle('on', li === en.target));
    if (ex.dataset.stage !== s){ ex.dataset.stage = s; if (s === '4') playNotifs(ex); }
    $('#meterTxt').textContent = STEPN[s-1];
    $('#meterBar').style.width = (s*25) + '%';
  });
}, {rootMargin:'-45% 0px -45% 0px'});
stepEls.forEach(li => io.observe(li));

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
new IntersectionObserver(([en], ob) => { if (en.isIntersecting){ ob.disconnect(); setTimeout(() => { const b = $('button[data-q="posto"]', ask); if (b && !asked.size) b.click(); }, RM ? 0 : 600); } }, {threshold:.6}).observe($('.chat'));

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
new IntersectionObserver(([en], ob) => { if (en.isIntersecting){ calc(); ob.disconnect(); } }, {threshold:.3}).observe($('.result'));

/* --- Foto fondatori: leggera profondità al passaggio del mouse --- */
const tilt = $('#tilt');
if (!RM && matchMedia('(hover:hover)').matches){
  tilt.addEventListener('pointermove', e => { const r = tilt.getBoundingClientRect(), x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5; tilt.style.transform = `perspective(900px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`; });
  tilt.addEventListener('pointerleave', () => tilt.style.transform = '');
}

/* --- Richiesta di consulenza: WhatsApp o email, già compilata --- */
const form = $('#form');
$('#fAtt').addEventListener('input', e => e.target.dataset.touched = '1');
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
applyBiz(false);
showTool('pren');
renderKit(false);
})();
