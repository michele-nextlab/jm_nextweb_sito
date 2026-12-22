// Genera le anteprime: node anteprima/_gen/genera.js [slug...]
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const A=path.join(__dirname,'..'),fonts=fs.existsSync(__dirname+'/fonts.json')?JSON.parse(fs.readFileSync(__dirname+'/fonts.json')):{};
const siti=[];fs.readdirSync(__dirname+'/siti').sort().forEach(f=>siti.push(...require(__dirname+'/siti/'+f)));
module.exports=siti;
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.03928?c/12.92:((c+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const V=(s,d)=>crypto.createHash('md5').update(fs.readFileSync(path.join(A,s))).digest('hex').slice(0,6);
function pagina(s){
 const c=s.col,card=c.card||'#ffffff',w=[];
 [['ink/bg',c.ink,c.bg],['on/acc',c.on,c.acc],['ink/alt',c.altin||c.ink,c.alt],['ink/card',c.ink,card],['hero',c.hin||c.ink,c.hbg||c.bg]].forEach(([n,a,b])=>{if(/^#/.test(b)&&cr(a,b)<4.5)w.push(n+' '+cr(a,b).toFixed(1))});
 if(w.length)console.log('CONTRASTO',s.slug,w.join(', '));
 const [fd,fb]=s.font;[fd,fb].forEach(f=>{if(!fonts[f]&&require.main===module)console.log('FONT MANCANTE',f)});
 const ff=[...new Set([fd,fb])].map(f=>(fonts[f]||[]).map(x=>`@font-face{font-family:'${f}';font-weight:${x.w};font-display:swap;src:url(/anteprima/fonts/${x.f}) format('woff2')}`).join('')).join('');
 const pre=[...new Set([fd,fb])].map(f=>fonts[f]?`<link rel="preload" href="/anteprima/fonts/${fonts[f][0].f}" as="font" type="font/woff2" crossorigin>`:'').join('');
 const vars={bg:c.bg,ink:c.ink,acc:c.acc,on:c.on,alt:c.alt,altin:c.altin,card,hbg:c.hbg,hin:c.hin,sbg:c.sbg,tin:c.tin,fin:c.fin,fd:`'${fd}'`,fb:`'${fb}'`,r:'22px',...(s.v||{})};
 const css=':root{'+Object.entries(vars).filter(x=>x[1]!=null).map(([k,v])=>`--${k}:${v}`).join(';')+'}'+(s.css||'');
 const tel=t=>'tel:+39'+t.replace(/\D/g,''),luogo=`${s.ind}, ${s.citta}`,map='https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(s.nome+' '+luogo).replace(/'/g,'%27');
 const tl=E(s.titolo||`${s.nome}, ${s.tipo.toLowerCase()} a ${s.citta.replace(/ \(.*/,'')}`),desc=E(s.desc||s.sub);
 const nav=[['servizi',s.navs||'Trattamenti'],['strumento',s.navt],['prenota','Prenota'],['dove','Dove siamo']];
 const serv=()=>{const x=s.servizi;const li=s.serv==='apri'?`<div class="sv sv-apri">${x.map(([a,b],i)=>`<details${i?'':' open'}><summary>${E(a)}</summary><p>${E(b)}</p></details>`).join('')}</div>`:`<ul class="sv sv-${s.serv}">${x.map(([a,b])=>`<li><h3>${E(a)}</h3><p>${E(b)}</p></li>`).join('')}</ul>`;
  return `<section id="servizi"${cl('serv')}><h2>${E(s.hs)}</h2>${li}<p class="nota">${E(s.fonte||'Elenco di esempio: lo sostituiamo con i trattamenti e i prezzi veri del centro.')}</p></section>`};
 const sf=s.sfondi||{},hv=[...s.slug].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),va={prenota:['','p1','p2'][hv%3],faq:['p1','','p2'][(hv>>3)%3],dove:['','d1'][(hv>>5)%2]},cl=k=>{const q=[sf[k]?'f-'+sf[k]:'',va[k]||''].join(' ').trim();return q?` class="${q}"`:''};
 const parti={serv,
  tool:()=>`<section id="strumento"${cl('tool')}><h2>${E(s.tool.h)}</h2><p class="sub">${E(s.tool.p)}</p><div class="st" data-strumento="${s.tool.t}" data-cfg="${E(JSON.stringify(s.tool.cfg))}"></div></section>`,
  storia:()=>`<section${cl('storia')}><div class="storia ${s.stile||''}"><h2>${E(s.storia[0])}</h2><div class="corpo">${s.storia.slice(1).map(p=>`<p>${E(p)}</p>`).join('')}${s.prova?`<a class="prova" href="${E(s.prova[1])}" target="_blank" rel="noopener">${E(s.prova[0])}</a>`:''}</div></div></section>`,
  prenota:()=>`<section id="prenota"${cl('prenota')}><h2>${E(s.hp||'Prenota quando vuoi')}</h2><p class="sub">${E(s.pp||'Scegli il trattamento, il giorno e l\'ora. Funziona anche la sera e la domenica.')}</p><div class="bk" data-book data-services="${E(JSON.stringify(s.pren))}"></div></section>`,
  faq:()=>`<section${cl('faq')}><h2>${E(s.hf||'Domande frequenti')}</h2><div class="faq">${[...s.faq,[`Dove si trova ${s.nome}?`,`In ${luogo}. Dal pulsante della mappa apri il percorso da casa tua.`],['Posso prenotare quando il negozio è chiuso?',`Sì. Dal sito scegli trattamento, giorno e ora in qualsiasi momento. Se preferisci la voce, il numero è ${s.tel}.`]].map(([q,a])=>`<details><summary>${E(q)}</summary><p>${E(a)}</p></details>`).join('')}</div></section>`,
  dove:()=>`<section id="dove"${cl('dove')}><div class="dove"><div><h2>${E(s.hd||(va.dove?s.ind+', '+s.citta:'Dove siamo'))}</h2><a class="btn b2" href="${map}" target="_blank" rel="noopener">Apri la mappa</a></div><dl><div><dt>Indirizzo</dt><dd>${E(luogo)}</dd></div><div><dt>Telefono</dt><dd><a href="${tel(s.tel)}">${s.tel}</a>${s.tel2?`<br><a href="${tel(s.tel2)}">${s.tel2}</a>`:''}</dd></div><div><dt>Orari</dt><dd>${s.orari?s.orari.map(E).join('<br>'):'Da inserire con il centro'}</dd></div></dl></div></section>`};
 const ord=s.ordine||['serv','tool','storia','prenota','faq','dove'];
 const ld={'@context':'https://schema.org','@type':s.schema||'BeautySalon',name:s.nome,address:{'@type':'PostalAddress',streetAddress:s.ind,addressLocality:s.citta.replace(/ \(.*/,''),addressRegion:s.prov||'BS',addressCountry:'IT'},telephone:'+39'+s.tel.replace(/\D/g,'')};
 const u='https://jmnextweb.it/anteprima/'+s.slug+'/';
 const h1=`<h1>${E(s.h1)}</h1><div class="sotto"><p>${E(s.sub)}</p><div class="fila"><a class="btn b1" href="#prenota">${E(s.cta||'Prenota online')}</a><a class="btn b2" href="${s.cta2?'#strumento':tel(s.tel)}">${E(s.cta2||'Chiama '+s.tel)}</a></div></div>`;
 return `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${tl} – anteprima del sito</title><meta name="description" content="${desc}"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="${c.ink}">
<link rel="canonical" href="${u}"><meta property="og:type" content="website"><meta property="og:locale" content="it_IT"><meta property="og:title" content="${E(s.nome)}: ecco come potrebbe essere il vostro sito"><meta property="og:description" content="Anteprima preparata da JM NextWeb. ${desc}"><meta property="og:url" content="${u}"><meta property="og:image" content="${u}og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='9' fill='${c.acc}'/><text x='16' y='23' text-anchor='middle' font-family='serif' font-size='20' fill='${c.on}'>${s.nome.replace(/^(Centro Estetico|Estetica|Istituto|L'|Lo |La |Il )\s*/i,'')[0].toUpperCase()}</text></svg>`)}">
${pre}<link rel="stylesheet" href="/anteprima/kit/base.css?v=${V('kit/base.css')}"><style>${ff}${css}</style>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script></head>
<body data-nome="${E(s.nome)}" data-luogo="${E(luogo)}"><a class="salta" href="#servizi">Vai ai contenuti</a>
<div class="jmbar">Anteprima non ufficiale di <a href="https://jmnextweb.it">JM NextWeb</a>, <a href="tel:+393384424011">338 442 4011</a></div>
<header class="hero h-${s.hero}"><div class="scena"><canvas id="scena" aria-hidden="true"></canvas></div>
<div class="top"><span class="logo">${E(s.logo||s.nome)}</span><nav aria-label="Sezioni">${nav.map(([a,b])=>`<a href="#${a}">${E(b)}</a>`).join('')}</nav></div>
<div class="testo">${h1}</div><address class="firma">${E(s.ind)}<br>${E(s.citta)}</address></header>
<main>${ord.map(k=>parti[k]()).join('\n')}</main>
<footer class="jm"><h2>${E(s.nome)}, questo sito può diventare vostro</h2><div class="gr"><div><h3>${E(s.perche[0])}</h3><p>${E(s.perche[1])}</p></div><div><h3>Cosa facciamo noi</h3><p>Mettiamo servizi, prezzi, orari e foto veri, colleghiamo la prenotazione alla vostra agenda e vi seguiamo di persona. Voi continuate a lavorare come adesso.</p></div></div>
<a class="btn" href="tel:+393384424011">Chiamateci: 338 442 4011</a><small>Jessica e Michele, JM NextWeb, Brescia. Questa è una proposta grafica fatta da noi con dati pubblici: non è il sito ufficiale dell'attività. Le prenotazioni e gli strumenti sono di prova.</small></footer>
<div class="fisso"><a class="btn b2" href="${tel(s.tel)}">Chiama</a><a class="btn b1" href="#prenota">Prenota</a></div>
<script src="/assets/vendor/three.min.js" defer></script><script src="/anteprima/kit/motore.js?v=${V('kit/motore.js')}" defer></script><script src="/anteprima/${s.slug}/scena.js?v=${crypto.createHash('md5').update(scena(s)).digest('hex').slice(0,6)}" defer></script><script src="/anteprima/kit/strumenti.js?v=${V('kit/strumenti.js')}" defer></script><script src="/anteprima/booking.js" defer></script><script src="/anteprima/kit/pagina.js" defer></script>
</body></html>
`}
function scena(s){return `/* Scena 3D di ${s.nome} */\nScena(${ser(s.scena)});\n`}
function ser(o){return '{'+Object.entries(o).map(([k,v])=>k+':'+(typeof v==='function'?v.toString().replace(/^init\(/,'function('):JSON.stringify(v))).join(',\n')+'}'}
if(require.main===module){const q=process.argv.slice(2);let n=0;siti.forEach(s=>{if(s.amano)return;if(q.length&&!q.some(z=>s.slug.startsWith(z)))return;const d=path.join(A,s.slug);fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/index.html',pagina(s));fs.writeFileSync(d+'/scena.js',scena(s));n++});console.log(n+' siti generati su '+siti.length)}
