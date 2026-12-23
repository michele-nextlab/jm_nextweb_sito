/* Pannello del titolare: demo con dati di esempio. Legge la configurazione da #cfg (JSON). */
(function(){
var C=JSON.parse(document.getElementById('cfg').textContent);
var R=document.documentElement.style;R.setProperty('--ac',C.ac);R.setProperty('--ac2',C.ac2);
var seed=0;for(var k=0;k<C.name.length;k++)seed=(seed*31+C.name.charCodeAt(k))>>>0;
function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
function pick(a){return a[Math.floor(rnd()*a.length)]}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function eur(n){return n.toLocaleString('it-IT')+' €'}
var NOMI=['Giulia R.','Sara M.','Chiara B.','Francesca L.','Elena C.','Martina P.','Alessia F.','Valentina G.','Laura T.','Federica N.','Silvia D.','Paola V.','Anna S.','Marta Z.','Roberta A.','Ilaria O.','Simona E.','Cristina U.','Beatrice K.','Noemi H.'];
var GG=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
var now=new Date(),domani=new Date(now);domani.setDate(now.getDate()+1);if(domani.getDay()===0)domani.setDate(domani.getDate()+1);
var oggi=now.getDay()===0?'lunedì':GG[now.getDay()];
if(C.aperti){var gd=now.getDay();while(C.aperti.indexOf(gd)<0)gd=(gd+1)%7;oggi=GG[gd]}
var LISTA=C.lista!==false;
/* agenda di oggi */
var ore=['9:00','9:30','10:15','11:00','11:45','12:30','14:30','15:15','16:00','16:45','17:30','18:15'],ag=[],usati={};if(C.ore)ore=C.ore;
ore.forEach(function(h,i){if(rnd()<.15)return;var n;do{n=pick(NOMI)}while(usati[n]);usati[n]=1;var s=pick(C.services);
 var st=rnd(),stato=st<.74?'ok':st<.9?'w':'ko';var li=null;if(stato==='ko'){li=pick(NOMI.filter(function(x){return!usati[x]}));usati[li]=1}ag.push({h:h,n:n,s:s,st:stato,arr:false,lista:li})});
var conf=ag.filter(function(a){return a.st==='ok'}).length,dis=ag.filter(function(a){return a.st==='ko'}).length;
/* prenotazioni fuori orario */
var libere=NOMI.filter(function(x){return!usati[x]}),notte=[];for(var i=0;i<4;i++)notte.push({n:libere.splice(Math.floor(rnd()*libere.length),1)[0],s:pick(C.services),h:pick(['21:48','22:15','23:07','23:41','6:52','7:10','0:26']),g:pick(['ieri sera','stanotte','domenica'])});
/* richiami */
var rich=[],rl=NOMI.filter(function(x){return!usati[x]});for(i=0;i<6;i++){var gg=C.ritorno+Math.floor(rnd()*60)+5;rich.push({n:rl.splice(Math.floor(rnd()*rl.length),1)[0],s:pick(C.services),gg:gg,fatto:false})}
rich.sort(function(a,b){return b.gg-a.gg});
/* settimana */
var sett=['Lun','Mar','Mer','Gio','Ven','Sab'].filter(function(g,i){return !C.aperti||C.aperti.indexOf(i+1)>=0}).map(function(g){var on=4+Math.floor(rnd()*9),tel=3+Math.floor(rnd()*6);return{g:g,on:on,tel:tel}});
var totOn=sett.reduce(function(a,b){return a+b.on},0),totTel=sett.reduce(function(a,b){return a+b.tel},0);
/* mese */
var buchi=9+Math.floor(rnd()*9),recup=5+Math.floor(rnd()*6),richOk=6+Math.floor(rnd()*8);
var valore=(buchi+recup+richOk)*C.valore;
/* tessere */
var tess=[],tl=NOMI.slice();for(i=0;i<6;i++){var tot=pick(C.pacchetti),us=1+Math.floor(rnd()*(tot-1));tess.push({n:tl.splice(Math.floor(rnd()*tl.length),1)[0],tot:tot,us:us,sc:pick(['31 gennaio','15 febbraio','28 febbraio','31 marzo'])})}

var main=document.getElementById('main'),toastEl=el('div','toast');toastEl.setAttribute('role','status');document.body.appendChild(toastEl);
function toast(t){toastEl.textContent=t;toastEl.classList.add('vis');clearTimeout(toast.k);toast.k=setTimeout(function(){toastEl.classList.remove('vis')},2600)}
function head(t,s){var h=el('div','hd'),d=el('div');d.appendChild(el('h1',null,t));d.appendChild(el('p',null,s));h.appendChild(d);return h}
function kpi(v,l,hi){var k=el('div','kpi'+(hi?' hi':''));k.appendChild(el('b',null,v));k.appendChild(el('span',null,l));return k}
function pill(st,a){if(st==='ok')return el('span','pill p-ok','Confermata su WhatsApp');if(st==='w')return el('span','pill p-w','Promemoria inviato, nessuna risposta');if(!LISTA)return el('span','pill p-n','Ha disdetto dal promemoria: l\'ora è di nuovo prenotabile online');return el('span','pill p-n','Al posto di '+a.n+', che ha disdetto: presa dalla lista d\'attesa')}

var V={
oggi:function(){main.appendChild(head('Buongiorno','Ecco '+oggi+' in '+C.short+'.'));
 var k=el('div','kpis');k.appendChild(kpi(String(ag.length),'appuntamenti oggi'));k.appendChild(kpi(String(conf),'confermati da soli su WhatsApp'));
 k.appendChild(kpi(String(notte.length),'prenotazioni arrivate a negozio chiuso',true));k.appendChild(kpi(String(dis),LISTA?(dis===1?'disdetta, già ricoperta dalla lista d\'attesa':'disdette, già ricoperte dalla lista d\'attesa'):(dis===1?'disdetta avvisata in tempo':'disdette avvisate in tempo')));main.appendChild(k);
 var g=el('div','grid2'),b=el('div','box');var h2=el('h2','', 'Agenda di oggi');b.appendChild(h2);
 ag.forEach(function(a){var r=el('div','row');r.appendChild(el('span','t',a.h));var m=el('div');
  m.appendChild(el('div','nm',a.st==='ko'&&LISTA?a.lista:a.n));m.appendChild(el('div','sv',a.s));m.appendChild(pill(a.st,a));r.appendChild(m);
  var bt=el('button','btn sm'+(a.arr?' sec':''),a.arr?'Arrivata ✓':'Segna arrivata');bt.type='button';
  bt.onclick=function(){a.arr=!a.arr;bt.textContent=a.arr?'Arrivata ✓':'Segna arrivata';bt.classList.toggle('sec',a.arr);if(a.arr)toast(C.dopo||'Segnata. Fra '+C.ritorno+' giorni le scriviamo noi per il prossimo appuntamento.')};
  if(a.st!=='ko'||LISTA)r.appendChild(bt);b.appendChild(r)});g.appendChild(b);
 var s=el('div');var b2=el('div','box');var t2=el('h2');t2.appendChild(document.createTextNode('Prenotate a negozio chiuso'));t2.appendChild(el('small',null,'senza telefonate'));b2.appendChild(t2);
 notte.forEach(function(x){var r=el('div','row');r.style.gridTemplateColumns='56px 1fr';r.appendChild(el('span','t',x.h));var m=el('div');m.appendChild(el('div','nm',x.n));m.appendChild(el('div','sv',x.s+', '+x.g));r.appendChild(m);b2.appendChild(r)});
 s.appendChild(b2);var b3=el('div','box');b3.style.marginTop='16px';var t3=el('h2');t3.appendChild(document.createTextNode('Questa settimana'));t3.appendChild(el('small',null,Math.round(totOn/(totOn+totTel)*100)+'% online'));b3.appendChild(t3);
 var bars=el('div','bars'),mx=Math.max.apply(null,sett.map(function(x){return x.on+x.tel}));
 sett.forEach(function(x){var d=el('div');var t=el('s','tel');t.style.height=(x.tel/mx*100)+'%';var o=el('s','on');o.style.height=(x.on/mx*100)+'%';d.appendChild(t);d.appendChild(o);d.appendChild(document.createTextNode(x.g));bars.appendChild(d)});
 b3.appendChild(bars);var lg=el('div','leg');var a1=el('span');var i1=el('i');i1.style.background=C.ac;a1.appendChild(i1);a1.appendChild(document.createTextNode('Online'));var a2=el('span');var i2=el('i');i2.style.background='#ebe5e2';a2.appendChild(i2);a2.appendChild(document.createTextNode('Al telefono'));lg.appendChild(a1);lg.appendChild(a2);b3.appendChild(lg);
 s.appendChild(b3);g.appendChild(s);main.appendChild(g)},
promemoria:function(){var d='oggi';main.appendChild(head('Promemoria','Partiti in automatico ieri alle 18:00 per gli appuntamenti di oggi.'));
 var b=el('div','box');ag.filter(function(a){return a.st!=='ko'}).slice(0,6).forEach(function(a,i){var r=el('div','row');r.style.gridTemplateColumns='56px 1fr';r.appendChild(el('span','t',a.h));var m=el('div');m.appendChild(el('div','nm',a.n));
  var ms=el('div','msg','Ciao '+a.n.split(' ')[0]+', ti ricordiamo l\'appuntamento da '+C.short+' domani alle '+a.h+' per '+a.s.toLowerCase()+'. Rispondi 1 per confermare o 2 per spostarlo.');
  ms.appendChild(el('small',null,'inviato 18:00'));m.appendChild(ms);var rp=a.st==='w'?el('div','msg','…'):i%4===3?el('div','msg','2'):el('div','msg','1');rp.style.background='#fff';rp.style.border='1px solid #ebe5e2';rp.style.marginLeft='auto';rp.style.maxWidth='60px';
  m.appendChild(rp);m.appendChild(a.st==='w'?el('span','pill p-w','Nessuna risposta: domattina parte il secondo promemoria'):i%4===3?el('span','pill p-w','Vuole spostarlo: le abbiamo proposto 3 orari liberi'):el('span','pill p-ok','Confermato'));r.appendChild(m);b.appendChild(r)});
 main.appendChild(b);main.appendChild(el('p','note','Il testo dei messaggi lo scrivete voi una volta sola. Partono da soli, anche la domenica.'))},
richiami:function(){main.appendChild(head('Clienti da richiamare','Non si vedono da più di '+C.ritorno+' giorni. Basta un tocco per riscriverle.'));
 var b=el('div','box');rich.forEach(function(c){var r=el('div','row');r.style.gridTemplateColumns='1fr auto';var m=el('div');m.appendChild(el('div','nm',c.n));m.appendChild(el('div','sv','Ultima volta: '+c.s.toLowerCase()+', '+c.gg+' giorni fa'));
  var bt=el('button','btn sm'+(c.fatto?' sec':''),c.fatto?'Inviato ✓':'Prepara messaggio');bt.type='button';var box=el('div');m.appendChild(box);
  bt.onclick=function(){if(c.fatto)return;if(!box.firstChild){var ms=el('div','msg','Ciao '+c.n.split(' ')[0]+', è un po\' che non ci vediamo! '+C.richiamo);box.appendChild(ms);bt.textContent='Invia su WhatsApp';return}
   c.fatto=true;bt.textContent='Inviato ✓';bt.classList.add('sec');toast('Messaggio di prova: nel pannello vero parte su WhatsApp.')};
  r.appendChild(m);r.appendChild(bt);b.appendChild(r)});main.appendChild(b)},
tessere:function(){main.appendChild(head(C.tesTitolo,'Pacchetti venduti: la cliente vede le sedute rimaste dal telefono, voi qui.'));
 var g=el('div','cards');tess.forEach(function(t){var c=el('div','tess');c.appendChild(el('div','nm',t.n));c.appendChild(el('div','sv',C.tesNome+' da '+t.tot));
  var d=el('div','dots');for(var i=0;i<t.tot;i++)d.appendChild(el('s',i<t.us?'u':''));c.appendChild(d);c.appendChild(el('div','sv','Usate '+t.us+' di '+t.tot+' · scade il '+t.sc));
  if(t.tot-t.us<=2){var p=el('span','pill p-n','Quasi finita: proponi il rinnovo');p.style.display='inline-block';p.style.marginTop='8px';c.appendChild(p)}g.appendChild(c)});
 main.appendChild(g)},
numeri:function(){main.appendChild(head('Il mese in numeri','Quello che il pannello vi ha fatto recuperare negli ultimi 30 giorni.'));
 var k=el('div','kpis');if(C.valore)k.appendChild(kpi(eur(valore),'valore stimato recuperato',true));else k.appendChild(kpi(String(buchi+(LISTA?recup:0)+(C.richiami===false?0:richOk)),'appuntamenti recuperati in tutto',true));k.appendChild(kpi(String(buchi),'appuntamenti dimenticati evitati con il promemoria'));
 if(LISTA)k.appendChild(kpi(String(recup),'disdette ricoperte dalla lista d\'attesa'));if(C.richiami!==false)k.appendChild(kpi(String(richOk),'clienti tornate dopo il messaggio'));main.appendChild(k);
 if(!C.valore){main.appendChild(el('p','note','Numeri di esempio. Nel pannello vero ogni numero si apre e mostra i nomi che lo compongono.'));return}
 var b=el('div','box');b.appendChild(el('h2',null,'Come lo calcoliamo'));b.appendChild(el('p',null,'('+buchi+' + '+recup+' + '+richOk+') appuntamenti × '+eur(C.valore)+' di valore medio = '+eur(valore)+'. Il valore medio lo impostate voi.'));main.appendChild(b)}
};
/* sezioni in più, per i siti che le chiedono con C.sezioni */
if(C.sezioni){
var att=[],al=NOMI.slice(),MO=['mattina','pausa pranzo','pomeriggio'],AP=(C.aperti||[2,3,4,5,6]).map(function(d){return GG[d]});
for(i=0;i<5;i++)att.push({n:al.splice(Math.floor(rnd()*al.length),1)[0],s:pick(C.services),g:pick(AP),m:pick(MO),st:0});
var rec=[],DOVE=['Ha scritto su Google','Ha scritto solo a voi','Messaggio partito, nessuna risposta','Ha scritto su Google','Parte stasera'];
for(i=0;i<5;i++)rec.push({n:al.splice(Math.floor(rnd()*al.length),1)[0],s:pick(C.services),d:DOVE[i],r:false});
var buo=(C.buoni||[]).map(function(b,i){return{v:b,c:'BR-'+(1041+i*7),da:al.splice(Math.floor(rnd()*al.length),1)[0],a:al.splice(Math.floor(rnd()*al.length),1)[0].split(' ')[0],u:i===2}});
V.attesa=function(){main.appendChild(head('Lista d\'attesa','Quando qualcuno disdice, il posto viene proposto alla prima persona adatta. Poi alla seconda.'));
 if(C.gruppo){var k=el('div','kpis');C.gruppo.forEach(function(x,i){k.appendChild(kpi(x[0],x[1],i===0))});main.appendChild(k)}
 var b=el('div','box');att.forEach(function(a,i){var r=el('div','row');r.style.gridTemplateColumns='1fr auto';var m=el('div');m.appendChild(el('div','nm',(i+1)+'. '+a.n));m.appendChild(el('div','sv',a.s+', '+a.g+' '+a.m));
  if(a.st===1)m.appendChild(el('div','msg','Ciao '+a.n.split(' ')[0]+', si è liberato un posto '+a.g+' '+(a.m==='pausa pranzo'?'in pausa pranzo':'di '+a.m)+' per '+a.s.toLowerCase()+'. Lo vuoi? Rispondi entro 30 minuti.'));
  var bt=el('button','btn sm'+(a.st?' sec':''),a.st?'Proposto ✓':'Proponi il posto');bt.type='button';bt.onclick=function(){if(a.st)return;a.st=1;go('attesa');toast('Messaggio di prova: se non risponde, si passa alla prossima.')};r.appendChild(m);r.appendChild(bt);b.appendChild(r)});main.appendChild(b)};
V.recensioni=function(){main.appendChild(head('Recensioni','La richiesta parte da sola dopo ogni visita, uguale per tutte.'));
 var b=el('div','box');rec.forEach(function(a){var r=el('div','row');r.style.gridTemplateColumns='1fr auto';var m=el('div');m.appendChild(el('div','nm',a.n));m.appendChild(el('div','sv',a.s));
  m.appendChild(el('span','pill '+(/Google/.test(a.d)?'p-ok':/solo/.test(a.d)?'p-n':'p-w'),a.d));if(a.r)m.appendChild(el('div','msg','Ciao '+a.n.split(' ')[0]+', grazie per avercelo detto. Ti chiamiamo oggi per sistemare insieme.'));r.appendChild(m);
  if(/Google|solo/.test(a.d)){var bt=el('button','btn sm'+(a.r?' sec':''),a.r?'Risposto ✓':'Rispondi');bt.type='button';bt.onclick=function(){if(a.r)return;a.r=true;if(/Google/.test(a.d))toast('Nel pannello vero si apre la risposta su Google.');else toast('Risposta di prova preparata.');go('recensioni')};r.appendChild(bt)}b.appendChild(r)});main.appendChild(b);
 main.appendChild(el('p','note','Un solo messaggio per visita, senza premi e senza filtrare chi è contenta: sono le regole di Google.'))};
V.buoni=function(){main.appendChild(head('Buoni regalo','Venduti dal sito, anche a salone chiuso. Al ritiro basta segnarli come usati.'));
 var g=el('div','cards');buo.forEach(function(t){var c=el('div','tess');c.appendChild(el('div','nm',t.v));c.appendChild(el('div','sv','Per '+t.a+', da '+t.da));c.appendChild(el('div','sv','Codice '+t.c));
  var bt=el('button','btn sm'+(t.u?' sec':''),t.u?'Usato ✓':'Segna come usato');bt.type='button';bt.style.marginTop='12px';bt.onclick=function(){t.u=!t.u;go('buoni')};c.appendChild(bt);g.appendChild(c)});main.appendChild(g)};
}
var TAB=[['oggi','Oggi','◷'],['promemoria','Promemoria','✉'],['richiami','Da richiamare','↻'],['tessere',C.tesBreve,'▦'],['numeri','Numeri','▲']];
if(C.sezioni){TAB=TAB.concat([['attesa','In attesa','☰'],['recensioni','Recensioni','★'],['buoni','Buoni','✦']]);TAB=C.sezioni.map(function(k){return TAB.filter(function(t){return t[0]===k})[0]});document.getElementById('tabbar').style.gridTemplateColumns='repeat('+TAB.length+',1fr)'}
var nav=document.getElementById('nav'),bar=document.getElementById('tabbar'),cur='oggi';
function go(v){cur=v;main.textContent='';V[v]();[nav,bar].forEach(function(n){n.querySelectorAll('button').forEach(function(b){b.classList.toggle('act',b.dataset.v===v)})});window.scrollTo(0,0)}
TAB.forEach(function(t){var b=el('button');b.type='button';b.dataset.v=t[0];b.appendChild(document.createTextNode(t[1]));if(t[0]==='richiami'){b.appendChild(el('i',null,String(rich.length)))}b.onclick=function(){go(t[0])};nav.appendChild(b);
 var m=el('button');m.type='button';m.dataset.v=t[0];m.appendChild(el('b',null,t[2]));m.appendChild(document.createTextNode(t[1]));m.onclick=function(){go(t[0])};bar.appendChild(m)});
document.getElementById('bn').textContent=C.name;document.getElementById('bs').textContent=C.sub;
go(location.hash.slice(1)&&V[location.hash.slice(1)]?location.hash.slice(1):'oggi');
})();
