/* Strumenti dimostrativi. Ogni sito ne usa uno, con testi e dati propri (attributo data-cfg).
   Niente viene inviato o salvato: tutto resta nella pagina. */
(function(){
'use strict';
var N=document.body.getAttribute('data-nome'),LUOGO=document.body.getAttribute('data-luogo');
function h(t,a){var e=document.createElement(t),i,c;a=a||{};Object.keys(a).forEach(function(k){if(k==='on')e.addEventListener(a.ev||'click',a.on);else if(k==='ev'){}else if(k==='css')e.style.cssText=a.css;else if(k==='c')e.className=a.c;else e.setAttribute(k,a[k])});
 for(i=2;i<arguments.length;i++){c=arguments[i];if(c==null)continue;if(Array.isArray(c))c.forEach(function(z){e.appendChild(z)});else e.appendChild(typeof c==='object'?c:document.createTextNode(c))}return e}
function S(t,a){var e=document.createElementNS('http://www.w3.org/2000/svg',t);Object.keys(a||{}).forEach(function(k){e.setAttribute(k,a[k])});for(var i=2;i<arguments.length;i++)if(arguments[i])e.appendChild(arguments[i]);return e}
function vuota(e){while(e.firstChild)e.removeChild(e.firstChild);return e}
function dt(d,br){return d.toLocaleDateString('it-IT',br?{day:'numeric',month:'short',year:'numeric'}:{weekday:'long',day:'numeric',month:'long'})}
function piu(d,n){var x=new Date(d);x.setDate(x.getDate()+n);if(x.getDay()===0)x.setDate(x.getDate()+2);if(x.getDay()===1)x.setDate(x.getDate()+1);return x}
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function daIso(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2],12)}
var uid=0;
function chips(lab,voci,cb,o){o=o||{};var sel=o.multi?(o.sel||[]).slice():(o.sel==null?null:o.sel),bs=[],id='g'+(++uid);
 function agg(){bs.forEach(function(b,i){b.setAttribute('aria-pressed',o.multi?sel.indexOf(i)>=0:sel===i)})}
 var box=h('div',{c:'chips'});voci.forEach(function(v,i){var tx=Array.isArray(v)?v[0]:v;var b=h('button',{type:'button',c:'chip',on:function(){if(o.multi){var p=sel.indexOf(i);p>=0?sel.splice(p,1):sel.push(i)}else sel=i;agg();cb&&cb(sel)}},tx);if(o.sub&&v[o.sub])b.appendChild(h('small',{},String(v[o.sub])+(o.uni||'')));bs.push(b);box.appendChild(b)});agg();
 return {el:h('div',{c:'grp',role:'group','aria-labelledby':id},h('p',{c:'lab',id:id},lab),box),get:function(){return sel}}}
function campo(lab,tipo,val,cb,extra){var i=h('input',Object.assign({type:tipo,value:val||''},extra||{}));i.addEventListener('input',function(){cb&&cb(i.value)});return {el:h('label',{c:'campo'},h('span',{},lab),i),i:i}}
function btn(tx,f,c){return h('button',{type:'button',c:'btn '+(c||'b1'),on:f},tx)}
function prenota(tx){return h('a',{c:'btn b1',href:'#prenota'},tx||'Prenota')}
function sms(tx){return h('div',{c:'sms'},h('b',{},N),h('p',{},tx))}
function scarica(nome,blob){var u=URL.createObjectURL(blob),a=h('a',{href:u,download:nome});document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
function ics(ev){var z=function(s){return String(s).replace(/([,;\\])/g,'\\$1')},L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//JM NextWeb//Anteprima//IT'];
 ev.forEach(function(e,i){var a=iso(e[0]).replace(/-/g,''),b=new Date(e[0]);b.setDate(b.getDate()+1);L.push('BEGIN:VEVENT','UID:'+a+i+'@anteprima.jmnextweb.it','DTSTAMP:'+iso(new Date()).replace(/-/g,'')+'T080000Z','DTSTART;VALUE=DATE:'+a,'DTEND;VALUE=DATE:'+iso(b).replace(/-/g,''),'SUMMARY:'+z(e[1]+' - '+N),'LOCATION:'+z(LUOGO),'END:VEVENT')});
 L.push('END:VCALENDAR');scarica('promemoria.ics',new Blob([L.join('\r\n')],{type:'text/calendar'}))}
function due(a,b,box){var x=h('div',{c:'st-ct'}),y=h('div',{c:'st-ris','aria-live':'polite'});a.forEach(function(e){x.appendChild(e.el||e)});if(b)y.appendChild(b);box.appendChild(x);box.appendChild(y);return y}
function lista(v){return h('ul',{c:'righe'},v.map(function(r){return h('li',{},h('span',{},r[0]),h('b',{},r[1]))}))}
var ST={};

ST.buono=function(box,c){var s={v:0,a:'',d:'',t:c.dedica||''};
 var q=[h('span',{c:'bn-n'},N),h('strong',{c:'bn-v'}),h('p',{c:'bn-t'}),h('p',{c:'bn-a'}),h('small',{},'Buono di prova, non utilizzabile')];
 var card=h('div',{c:'buono'},q);function agg(){q[1].textContent=c.voci[s.v];q[2].textContent=s.t;q[3].textContent=(s.a?'Per '+s.a:'Per chi vuoi tu')+(s.d?', da '+s.d:'')}
 function png(){var k=document.createElement('canvas');k.width=1400;k.height=880;var x=k.getContext('2d'),cs=getComputedStyle(card),f=getComputedStyle(q[1]).fontFamily;x.fillStyle=cs.backgroundColor;x.fillRect(0,0,1400,880);x.fillStyle=cs.color;x.strokeStyle=cs.color;x.lineWidth=3;x.strokeRect(50,50,1300,780);
  x.font='44px '+f;x.fillText(N,110,160);x.font='78px '+f;riga(x,c.voci[s.v],110,360,1180,88);x.font='40px sans-serif';riga(x,s.t,110,590,1180,54);x.font='36px sans-serif';x.fillText(q[3].textContent,110,740);x.font='26px sans-serif';x.fillText('Buono di prova, non utilizzabile',110,790);k.toBlob(function(b){scarica('buono-regalo.png',b)})}
 function riga(x,t,X,Y,W,H){var l='';t.split(' ').forEach(function(w){if(x.measureText(l+w).width>W){x.fillText(l,X,Y);l='';Y+=H}l+=w+' '});x.fillText(l,X,Y)}
 var y=due([chips('Cosa regali?',c.voci,function(i){s.v=i;agg()},{sel:0}),campo('Per chi è','text','',function(v){s.a=v;agg()},{maxlength:30,placeholder:'Il suo nome'}),campo('Da parte di','text','',function(v){s.d=v;agg()},{maxlength:30,placeholder:'Il tuo nome'}),campo('Due parole per lei','text',s.t,function(v){s.t=v;agg()},{maxlength:90})],card,box);
 y.appendChild(btn('Scarica il buono di prova',png));agg()};

ST.attesa=function(box,c){var s={t:0,g:[1,3],f:1},G=['Martedì','Mercoledì','Giovedì','Venerdì','Sabato'],F=['Mattina','Pausa pranzo','Pomeriggio','Sera'],O=['10:15','13:00','16:30','18:45'];
 var y=due([chips('Per quale trattamento?',c.voci,function(i){s.t=i},{sel:0}),chips('Quali giorni ti vanno bene?',G,function(v){s.g=v},{multi:true,sel:s.g}),chips('In quale momento?',F,function(i){s.f=i},{sel:1}),btn('Mettimi in lista',go)],h('p',{c:'vuoto'},c.vuoto||'Scegli quando puoi venire: se si libera un posto lo sai subito.'),box);
 function go(){vuota(y);if(!s.g.length){y.appendChild(h('p',{c:'vuoto'},'Scegli almeno un giorno.'));return}
  y.appendChild(h('h3',{},'Sei in lista'));y.appendChild(lista([['Trattamento',c.voci[s.t]],['Giorni',s.g.slice().sort().map(function(i){return G[i]}).join(', ')],['Momento',F[s.f]]]));y.appendChild(btn('Simula un posto che si libera',lib,'b2'))}
 function lib(){vuota(y);var g=G[s.g[0]].toLowerCase();y.appendChild(sms('Si è liberato un posto '+g+' alle '+O[s.f]+' per '+c.voci[s.t].toLowerCase()+'. Lo vuoi? Rispondi entro 30 minuti, poi lo proponiamo alla prossima in lista.'));
  var b=h('div',{c:'fila'});b.appendChild(btn('Sì, lo prendo',function(){vuota(y);y.appendChild(h('h3',{},'Il posto è tuo'));y.appendChild(h('p',{},'Ci vediamo '+g+' alle '+O[s.f]+'. Il centro non ha dovuto fare nemmeno una telefonata.'));y.appendChild(btn('Ricomincia la prova',go,'b2'))}));b.appendChild(btn('Questa volta no',function(){vuota(y);y.appendChild(h('h3',{},'Va bene, resti in lista'));y.appendChild(h('p',{},'Il posto passa alla persona dopo di te. Ti avvisiamo alla prossima occasione.'));y.appendChild(btn('Ricomincia la prova',go,'b2'))},'b2'));y.appendChild(b)}};

ST.tessera=function(box,c){var s={p:1,u:3};var y;
 function agg(){vuota(y);var n=c.pacchetti[s.p][1];if(s.u>n)s.u=n;var r=n-s.u,b=h('div',{c:'buchi'});for(var i=0;i<n;i++)b.appendChild(h('i',{c:i<s.u?'pieno':''}));
  y.appendChild(h('div',{c:'tessera'},h('div',{c:'te-t'},h('span',{},N),h('b',{},c.pacchetti[s.p][0])),b,h('p',{},r===0?'Pacchetto finito':r===1?'Ti resta 1 seduta':'Ti restano '+r+' sedute')));
  if(r<=2)y.appendChild(sms(r===0?'Hai finito il pacchetto. Vuoi rinnovarlo e tenere il tuo solito orario?':'Ti '+(r===1?'resta 1 seduta':'restano 2 sedute')+': vuoi già fissare le prossime?'));
  var f=h('div',{c:'fila'});f.appendChild(btn(r?'Registra una seduta':'Rinnova il pacchetto',function(){s.u=r?s.u+1:0;agg()}));f.appendChild(btn('Ricomincia',function(){s.u=0;agg()},'b2'));y.appendChild(f)}
 y=due([chips('Scegli un pacchetto di esempio',c.pacchetti,function(i){s.p=i;s.u=Math.min(3,c.pacchetti[i][1]-1);agg()},{sel:1,sub:1,uni:' sedute'}),h('p',{c:'vuoto'},c.nota||'In negozio basta mostrare il telefono: la seduta si scala da sola.')],null,box);agg()};

ST.quiz=function(box,c){var i=0,v=[];box.classList.add('uno');var y=h('div',{c:'st-ris','aria-live':'polite'});box.appendChild(y);
 function agg(){vuota(y);if(i<c.dom.length){var d=c.dom[i];y.appendChild(h('p',{c:'passo'},'Domanda '+(i+1)+' di '+c.dom.length));y.appendChild(h('h3',{},d[0]));var o=h('div',{c:'opz'});d[1].forEach(function(z){o.appendChild(btn(z[0],function(){v.push(z[1]);i++;agg()},'opzb'))});y.appendChild(o);if(i)y.appendChild(btn('Torna indietro',function(){i--;v.pop();agg()},'b0'))}
  else{var n={},best=v[0];v.forEach(function(z){n[z]=(n[z]||0)+1;if(n[z]>n[best])best=z});var e=c.esiti[best];y.appendChild(h('p',{c:'passo'},c.esitoLab||'Il nostro consiglio'));y.appendChild(h('h3',{c:'grande'},e[0]));y.appendChild(h('p',{},e[1]));var f=h('div',{c:'fila'});f.appendChild(prenota('Prenota'));f.appendChild(btn('Rifai le domande',function(){i=0;v=[];agg()},'b2'));y.appendChild(f)}}agg()};

ST.unghie=function(box,c){var s={c:0,f:1,x:0},F=[['Quadrata','M4 92V22Q4 6 18 6H42Q56 6 56 22V92Q54 118 30 118Q6 118 4 92Z'],['Mandorla','M4 92V54Q8 20 24 6Q30 1 36 6Q52 20 56 54V92Q54 118 30 118Q6 118 4 92Z'],['Ovale','M4 92V34Q6 6 30 6Q54 6 56 34V92Q54 118 30 118Q6 118 4 92Z'],['Ballerina','M4 92V52L15 8Q16 5 19 5H41Q44 5 45 8L56 52V92Q54 118 30 118Q6 118 4 92Z']],X=['Lucida','Opaca','French'],sett=c.settimane||3;
 var svg=S('svg',{viewBox:'0 0 360 210','class':'mano',role:'img','aria-label':'Anteprima del colore sulle unghie'}),out=h('p',{});
 function agg(){vuota(svg);var col=c.colori[s.c][1],id='l'+(++uid);svg.appendChild(S('defs',{},S('linearGradient',{id:id,x1:0,y1:0,x2:1,y2:0},S('stop',{offset:.12,'stop-color':'#fff','stop-opacity':0}),S('stop',{offset:.26,'stop-color':'#fff','stop-opacity':.62}),S('stop',{offset:.42,'stop-color':'#fff','stop-opacity':0}))));
  [[0,42,.86,-10],[1,18,1,-4],[2,10,1.06,0],[3,18,1,4],[4,48,.8,11]].forEach(function(p){var g=S('g',{transform:'translate('+(14+p[0]*68)+' '+p[1]+') rotate('+p[3]+' 30 96) scale('+p[2]+')'});
   g.appendChild(S('path',{d:'M-3 74Q-3 44 30 44Q63 44 63 74Q66 150 65 260H-5Q-6 150 -3 74Z',fill:c.pelle||'#e8bfa6'}));g.appendChild(S('path',{d:F[s.f][1],fill:s.x===2?'#f6d9d2':col}));
   if(s.x===2){var cp='c'+(++uid);g.appendChild(S('clipPath',{id:cp},S('path',{d:F[s.f][1]})));g.appendChild(S('path',{d:'M0 -4H60V20Q30 38 0 20Z',fill:col,'clip-path':'url(#'+cp+')'}))}if(s.x!==1)g.appendChild(S('path',{d:F[s.f][1],fill:'url(#'+id+')'}));svg.appendChild(g)});
  out.textContent=c.colori[s.c][0]+', forma '+F[s.f][0].toLowerCase()+', finitura '+X[s.x].toLowerCase()+'. Ritocco consigliato: '+dt(piu(new Date(),sett*7))+'.';dispatchEvent(new CustomEvent('tinta',{detail:col}))}
 var co=h('div',{c:'tinte'});c.colori.forEach(function(z,i){co.appendChild(h('button',{type:'button',c:'tinta','aria-label':z[0],title:z[0],'aria-pressed':i===0,css:'background:'+z[1],on:function(ev){s.c=i;[].forEach.call(co.children,function(b,j){b.setAttribute('aria-pressed',j===i)});agg()}}))});
 var y=due([h('div',{c:'grp'},h('p',{c:'lab'},'Colore'),co),chips('Forma',F.map(function(z){return z[0]}),function(i){s.f=i;agg()},{sel:1}),chips('Finitura',X,function(i){s.x=i;agg()},{sel:0})],svg,box);y.appendChild(out);
 var f=h('div',{c:'fila'});f.appendChild(prenota('Prenota con questa idea'));f.appendChild(btn('Ricordami il ritocco',function(){ics([[piu(new Date(),sett*7),'Ritocco unghie']])},'b2'));y.appendChild(f);agg()};

ST.richiamo=function(box,c){var s={v:0,d:new Date()};s.d.setDate(s.d.getDate()-(c.giorni||18));var y;
 function agg(){vuota(y);var g=c.voci[s.v][1]*7,q=piu(s.d,g),og=new Date(),m=Math.round((q-og)/864e5),pc=Math.max(0,Math.min(100,100-m/g*100));
  y.appendChild(h('p',{c:'passo'},m>0?'Il momento giusto':'È già ora'));y.appendChild(h('h3',{c:'grande'},m>0?dt(q):'Puoi venire questa settimana'));y.appendChild(h('div',{c:'barra',role:'img','aria-label':Math.round(pc)+'% del tempo trascorso'},h('i',{css:'width:'+pc+'%'})));
  y.appendChild(sms((m>0?'Ciao! Tra pochi giorni sono '+c.voci[s.v][1]+' settimane':'Ciao! Sono passate più di '+c.voci[s.v][1]+' settimane')+' dal tuo appuntamento per '+c.voci[s.v][0].toLowerCase()+'. Vuoi scegliere il prossimo?'));
  var f=h('div',{c:'fila'});f.appendChild(prenota('Scegli il giorno'));if(m>0)f.appendChild(btn('Salva nel calendario',function(){ics([[q,c.voci[s.v][0]]])},'b2'));y.appendChild(f)}
 y=due([chips(c.dom||'Cosa hai fatto l\'ultima volta?',c.voci,function(i){s.v=i;agg()},{sel:0}),campo('Quando?','date',iso(s.d),function(v){if(v){s.d=daIso(v);agg()}},{max:iso(new Date())}),h('p',{c:'vuoto'},'Intervalli indicativi: li decide il centro, trattamento per trattamento.')],null,box);agg()};

ST.scorta=function(box,c){var s={v:0,u:1,d:new Date()};s.d.setDate(s.d.getDate()-20);var y;
 function agg(){vuota(y);var g=Math.round(c.voci[s.v][1]/[.5,1,2][s.u]),f=new Date(s.d);f.setDate(f.getDate()+g);var m=Math.round((f-new Date())/864e5),pc=Math.max(0,Math.min(100,m/g*100));
  y.appendChild(h('div',{c:'flac',role:'img','aria-label':'Ne resta circa il '+Math.round(pc)+'%'},h('i',{css:'height:'+pc+'%'})));y.appendChild(h('h3',{},m>0?'Ti basta fino al '+dt(f,1):'Dovrebbe essere finito'));y.appendChild(h('p',{},m>0?'Ne resta circa il '+Math.round(pc)+'%. Una settimana prima ricevi un messaggio.':'Te ne teniamo uno da parte?'));
  var o=h('div');y.appendChild(btn('Tienimelo da parte',function(){vuota(o).appendChild(sms('Il tuo '+c.voci[s.v][0].toLowerCase()+' è pronto. Passa quando vuoi, oppure lo trovi al prossimo appuntamento.'))}));y.appendChild(o)}
 y=due([chips(c.dom||'Quale prodotto usi a casa?',c.voci,function(i){s.v=i;agg()},{sel:0}),chips('Quanto lo usi?',['Ogni tanto','Una volta al giorno','Mattina e sera'],function(i){s.u=i;agg()},{sel:1}),campo('Quando lo hai aperto?','date',iso(s.d),function(v){if(v){s.d=daIso(v);agg()}},{max:iso(new Date())})],null,box);agg()};

ST.scheda=function(box,c){var s=c.dom.map(function(d){return d[2]?[0]:0});var y;
 function agg(){vuota(y);y.appendChild(h('p',{c:'passo'},c.titolo||'La tua scheda'));y.appendChild(lista(c.dom.map(function(d,i){var z=d[2]?s[i].map(function(j){return d[1][j]}).join(', ')||'Da decidere insieme':d[1][s[i]];return [d[3]||d[0],z]})));if(c.frase)y.appendChild(h('p',{},c.frase));y.appendChild(prenota(c.bottone||'Prenota con questa scheda'))}
 y=due(c.dom.map(function(d,i){return chips(d[0],d[1],function(v){s[i]=v;agg()},{multi:!!d[2],sel:s[i]})}),null,box);agg()};

ST.massaggio=function(box,c){var s={z:[0],p:3,a:0,m:1},P=['Leggerissima','Leggera','Media','Decisa','Forte'],y;
 var rg=h('input',{type:'range',min:1,max:5,value:3,'aria-label':'Pressione'});rg.addEventListener('input',function(){s.p=+rg.value;agg()});
 function agg(){vuota(y);y.appendChild(h('p',{c:'passo'},c.titolo||'Il tuo massaggio'));y.appendChild(h('h3',{c:'grande'},(s.z.length?s.z.map(function(i){return c.zone[i]}).join(', '):'Dove senti il bisogno')));
  y.appendChild(lista([['Pressione',P[s.p-1]],[c.labAroma||'Profumo',c.aromi[s.a]],['Durata',[30,50,80][s.m]+' minuti']]));y.appendChild(h('p',{},'L\'operatrice trova questa scheda già aperta quando arrivi: non devi rispiegare niente.'));y.appendChild(prenota('Prenota questo massaggio'))}
 y=due([chips('Dove vuoi che ci concentriamo?',c.zone,function(v){s.z=v;agg()},{multi:true,sel:s.z}),h('label',{c:'campo'},h('span',{},'Pressione'),rg),chips(c.domAroma||'Che profumo preferisci?',c.aromi,function(i){s.a=i;agg()},{sel:0}),chips('Quanto tempo hai?',['30 minuti','50 minuti','80 minuti'],function(i){s.m=i;agg()},{sel:1})],null,box);agg()};

ST.anno=function(box,c){var s={v:0,f:0},M=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],y;
 function agg(){vuota(y);var o=new Date().getMonth(),l=h('ol',{c:'mesi'}),tr=c.voci[s.v][1],pas=s.f+1;for(var i=0;i<6;i++){var on=i%pas===0;l.appendChild(h('li',{c:on?'':'off'},h('span',{},M[(o+1+i)%12]),h('b',{},on?tr[(i/pas)%tr.length]:'pausa')))}
  y.appendChild(h('p',{c:'passo'},c.lab||'I tuoi prossimi sei mesi'));y.appendChild(l);y.appendChild(h('p',{},c.frase||'Un appuntamento fisso, stesso giorno e stessa ora. Se non puoi, lo sposti dal telefono.'));y.appendChild(prenota('Comincia dal primo'))}
 y=due([chips(c.dom||'Da cosa vuoi partire?',c.voci,function(i){s.v=i;agg()},{sel:0}),chips('Ogni quanto?',['Ogni mese','Ogni due mesi'],function(i){s.f=i;agg()},{sel:0})],null,box);agg()};

ST.armocromia=function(box,c){var s=[0,0,0],y,A=[['Primavera','Calda e luminosa',['#f28c6a','#f7c35f','#7cc7a2','#e9606b','#c98a4b']],['Estate','Fredda e delicata',['#c86b8e','#8fa7d4','#a98cc0','#7fb0b5','#d99aa9']],['Autunno','Calda e intensa',['#a5432d','#c98324','#6d7236','#7b3b2b','#3f6b62']],['Inverno','Fredda e decisa',['#b3123b','#1f3f94','#0d6b5b','#7a1f6b','#26262e']]];
 function agg(){vuota(y);var caldo=s[0]===1||(s[0]===2&&s[1]>=2),forte=s[2]===1,a=A[caldo?(forte?2:0):(forte?3:1)];y.appendChild(h('p',{c:'passo'},'La tua direzione'));y.appendChild(h('h3',{c:'grande'},a[0]));y.appendChild(h('p',{},a[1]+'. Prova questi toni per labbra, unghie e trucco.'));y.appendChild(h('div',{c:'mazzo'},a[2].map(function(z){return h('i',{css:'background:'+z})})));y.appendChild(h('p',{c:'vuoto'},'È un gioco per cominciare: la prova vera si fa in studio, con la luce giusta.'));y.appendChild(prenota('Prenota la prova colore'))}
 y=due([chips('Le vene del polso ti sembrano',['Blu o viola','Verdi','Non si capisce'],function(i){s[0]=i;agg()},{sel:0}),chips('I capelli naturali',['Neri','Castano freddo','Biondi','Castano dorato o rossi'],function(i){s[1]=i;agg()},{sel:1}),chips('Il contrasto tra pelle, occhi e capelli',['Leggero','Marcato'],function(i){s[2]=i;agg()},{sel:0})],null,box);agg()};

ST.evento=function(box,c){var d=new Date();d.setDate(d.getDate()+(c.anticipo||100));var y;
 function agg(){vuota(y);var og=new Date(),ev=[],l=h('ol',{c:'tappe'});c.tappe.forEach(function(t){var q=new Date(d);q.setDate(q.getDate()-t[0]);if(q.getDay()===0)q.setDate(q.getDate()-1);var p=q<og;if(!p)ev.push([q,t[1]]);l.appendChild(h('li',{c:p?'off':''},h('span',{},p?'Da recuperare insieme':dt(q)),h('b',{},t[1]),t[2]?h('small',{},t[2]):null))});l.appendChild(h('li',{c:'fine'},h('span',{},dt(d)),h('b',{},c.fine||'Il tuo giorno')));
  y.appendChild(l);var f=h('div',{c:'fila'});f.appendChild(prenota('Prenota la prima tappa'));if(ev.length)f.appendChild(btn('Salva tutto nel calendario',function(){ics(ev)},'b2'));y.appendChild(f)}
 var i=campo(c.dom||'Che giorno è?','date',iso(d),function(v){if(v){d=daIso(v);agg()}},{min:iso(new Date())});y=due([i,h('p',{c:'vuoto'},c.nota||'Tappe di esempio: ordine e tempi li decidete insieme al primo incontro.')],null,box);agg()};

ST.fototipo=function(box,c){var s={e:null,g:null,p:null,f:null},F=[['1','#f6dccb','Mi scotto sempre'],['2','#eec7a6','Mi scotto facilmente'],['3','#d9a77d','A volte mi scotto'],['4','#b98157','Mi abbronzo facilmente'],['5','#8b5a3a','Pelle olivastra'],['6','#5b3a26','Pelle scura']],y;
 function agg(){vuota(y);if(s.e===null||s.g===null||s.p===null||s.f===null){y.appendChild(h('p',{c:'vuoto'},'Rispondi alle quattro domande: la risposta arriva subito.'));return}
  var no=s.e===1?'Per legge le lampade abbronzanti sono riservate ai maggiorenni.':s.g===0?'In gravidanza le lampade abbronzanti non si possono usare.':s.p===0?'Con questa risposta la lampada non si può fare. Per ogni dubbio sulla pelle parlane con il tuo medico.':s.f<2?'Chi si scotta facilmente non può usare le lampade abbronzanti.':null;
  y.appendChild(h('p',{c:'passo'},no?'Oggi niente lampada':'Tutto a posto'));y.appendChild(h('h3',{c:'grande'},no?(c.altNo||'Ti proponiamo un\'alternativa'):'Puoi prenotare la tua seduta'));y.appendChild(h('p',{},no||'Fototipo '+F[s.f][0]+'. La durata della prima seduta la decide l\'operatore, partendo sempre da poco. Tra una seduta e l\'altra servono almeno 48 ore.'));
  if(no)y.appendChild(h('p',{},c.alt||'Chiedi al centro un trattamento viso o corpo senza lampade.'));y.appendChild(prenota(no?'Vedi gli altri trattamenti':'Prenota la seduta'))}
 var ft=h('div',{c:'foto'});F.forEach(function(z,i){ft.appendChild(h('button',{type:'button','aria-label':'Fototipo '+z[0]+': '+z[2],title:z[2],'aria-pressed':'false',css:'background:'+z[1]+';color:'+(i<3?'#2b1a12':'#fff'),on:function(){s.f=i;[].forEach.call(ft.children,function(b,j){b.setAttribute('aria-pressed',j===i)});nome.textContent=z[2];agg()}},z[0]))});var nome=h('small',{c:'vuoto'},'Tocca il tono più vicino alla tua pelle senza abbronzatura');
 y=due([chips('Hai compiuto 18 anni?',['Sì','No'],function(i){s.e=i;agg()}),chips('Sei in gravidanza?',['Sì','No'],function(i){s.g=i;agg()}),chips('Hai o hai avuto tumori della pelle?',['Sì','No'],function(i){s.p=i;agg()}),h('div',{c:'grp'},h('p',{c:'lab'},'La tua pelle'),ft,nome),h('p',{c:'vuoto'},'Le risposte restano su questo telefono: in questa prova non viene salvato niente. Non sostituisce il parere del medico.')],null,box);agg()};

ST.cabine=function(box,c){box.classList.add('uno');var K=c.cabine.map(function(n,i){return {n:n[0],d:n[1],r:[0,412,0,95,660,0][i%6]}}),pr=null,g=h('div',{c:'cabine'}),o=h('div',{c:'st-ris','aria-live':'polite'});box.appendChild(g);box.appendChild(o);
 function mm(x){return Math.floor(x/60)+':'+('0'+x%60).slice(-2)}
 var el=K.map(function(k,i){var st=h('b'),b=h('button',{type:'button',c:'cab',on:function(){pr=i;dis();vuota(o);o.appendChild(h('h3',{},k.r?'Ti avvisiamo appena si libera':'È tua per 10 minuti'));o.appendChild(h('p',{},k.r?k.n+' si libera tra circa '+Math.ceil(k.r/60)+' minuti. Intanto resta dove sei: ti scriviamo noi.':k.n+' ti aspetta. Se non arrivi in tempo torna disponibile per gli altri.'));o.appendChild(prenota('Preferisco un altro giorno'))}},h('span',{},k.n),h('small',{},k.d),st);g.appendChild(b);return [b,st]});
 function dis(){K.forEach(function(k,i){el[i][0].className='cab'+(k.r?' occ':' lib')+(pr===i?' mia':'');el[i][1].textContent=k.r?'Libera tra '+mm(k.r):'Libera adesso'})}
 dis();o.appendChild(h('p',{c:'vuoto'},'Tocca una postazione. Stato di prova: nel sito vero si aggiorna da solo.'));setInterval(function(){if(document.hidden)return;K.forEach(function(k){if(k.r)k.r--});dis()},1000)};

ST.orari=function(box,c){box.classList.add('uno');var G=['Mar','Mer','Gio','Ven','Sab'],F=['9-11','11-13','13-15','15-17','17-19'],V=[[1,1,0,1,2],[0,1,0,1,2],[1,2,1,2,2],[1,2,2,2,2],[2,2,2,2,1]],o=h('div',{c:'st-ris','aria-live':'polite'}),t=h('div',{c:'griglia'}),L=['tranquillo','normale','quasi pieno'];
 t.appendChild(h('span'));G.forEach(function(g){t.appendChild(h('span',{c:'te'},g))});F.forEach(function(f,j){t.appendChild(h('span',{c:'te'},f));G.forEach(function(g,i){var v=V[i][j];t.appendChild(h('button',{type:'button',c:'cel v'+v,'aria-label':g+' '+f+', '+L[v],on:function(ev){[].forEach.call(t.querySelectorAll('.cel'),function(b){b.classList.remove('sel')});ev.currentTarget.classList.add('sel');vuota(o);o.appendChild(h('h3',{},g+' '+f+', '+L[v]));o.appendChild(h('p',{},v===0?c.vantaggio:v===1?'C\'è posto. Se vuoi più calma scegli un quadrato chiaro.':'Pochi posti: conviene prenotare qualche giorno prima.'));o.appendChild(prenota('Prenota in quest\'ora'))}},v===0?'★':''))})});
 box.appendChild(t);box.appendChild(o);o.appendChild(h('p',{c:'vuoto'},'Le stelle sono le ore più tranquille della settimana. Tocca un quadrato. Dati di esempio.'))};

ST.amica=function(box,c){var s={n:'',v:0},y;function cod(){var z=(s.n||'AMICA').normalize('NFD').replace(/[^a-zA-Z]/g,'').toUpperCase().slice(0,7)||'AMICA';return z+'-'+(10+z.length*7)}
 function tx(){return 'Ti regalo un motivo per venire da '+N+': '+c.premi[s.v].toLowerCase()+'. Quando prenoti scrivi il codice '+cod()+'.'}
 function agg(){vuota(y);y.appendChild(h('div',{c:'invito'},h('span',{},c.lab||'Il tuo invito'),h('strong',{},cod()),h('p',{},tx())));var b=btn('Copia l\'invito',function(){var ok=function(){b.textContent='Copiato'};if(navigator.clipboard)navigator.clipboard.writeText(tx()).then(ok,function(){b.textContent='Copia non riuscita: seleziona il testo'});else b.textContent='Seleziona il testo e copialo'});y.appendChild(b);y.appendChild(h('p',{c:'vuoto'},'Codice di prova: non è valido in negozio.'))}
 y=due([campo('Il tuo nome','text','',function(v){s.n=v;agg()},{maxlength:20,placeholder:'Es. Marta'}),chips('Cosa ricevete tutte e due?',c.premi,function(i){s.v=i;agg()},{sel:0}),h('p',{c:'vuoto'},'Il premio è un esempio: lo decide il centro.')],null,box);agg()};

ST.coppia=function(box,c){var s=[0,1],y;function agg(){vuota(y);var a=c.voci[s[0]],b=c.voci[s[1]],m=Math.max(a[1],b[1]);y.appendChild(h('p',{c:'passo'},'Insieme, nello stesso momento'));y.appendChild(h('h3',{c:'grande'},m+' minuti in due'));y.appendChild(lista([[c.chi[0],a[0]],[c.chi[1],b[0]]]));y.appendChild(h('p',{},a[1]===b[1]?'Cominciate e finite insieme.':'Chi finisce prima si rilassa ancora '+Math.abs(a[1]-b[1])+' minuti.'));y.appendChild(prenota('Prenota per due'))}
 y=due([chips(c.chi[0],c.voci,function(i){s[0]=i;agg()},{sel:0,sub:1,uni:' min'}),chips(c.chi[1],c.voci,function(i){s[1]=i;agg()},{sel:1,sub:1,uni:' min'})],null,box);agg()};

ST.percorso=function(box,c){var s={z:[0,1],d:new Date()},y;s.d.setDate(s.d.getDate()+7);function agg(){vuota(y);if(!s.z.length){y.appendChild(h('p',{c:'vuoto'},'Scegli almeno una zona.'));return}var q=piu(s.d,0),ev=[],l=h('ol',{c:'tappe'});for(var i=0;i<c.n;i++){ev.push([q,c.nome+' '+(i+1)]);l.appendChild(h('li',{},h('span',{},dt(q)),h('b',{},'Seduta '+(i+1)+' di '+c.n)));q=piu(q,c.sett*7)}
  y.appendChild(h('h3',{},s.z.map(function(i){return c.zone[i]}).join(', ')));y.appendChild(l);var f=h('div',{c:'fila'});f.appendChild(prenota('Prenota la prima'));f.appendChild(btn('Salva tutte le date',function(){ics(ev)},'b2'));y.appendChild(f)}
 y=due([chips('Quali zone?',c.zone,function(v){s.z=v;agg()},{multi:true,sel:s.z}),campo('Da quando vuoi partire?','date',iso(s.d),function(v){if(v){s.d=daIso(v);agg()}},{min:iso(new Date())}),h('p',{c:'vuoto'},c.nota||'Numero di sedute e intervalli sono un esempio: li decide l\'operatrice dopo la prima valutazione.')],null,box);agg()};

ST.tempo=function(box,c){var m=60,y,rg=h('input',{type:'range',min:20,max:120,step:10,value:60,'aria-label':'Minuti a disposizione'}),lb=h('strong',{c:'minuti'});rg.addEventListener('input',function(){m=+rg.value;agg()});
 function agg(){lb.textContent=m+' minuti';vuota(y);var l=c.voci.slice().sort(function(a,b){return b[1]-a[1]}),best=[],bt=0;for(var k=0;k<l.length;k++){var r=m,p=[],i;for(i=k;i<l.length;i++)if(l[i][1]<=r){p.push(l[i]);r-=l[i][1]}if(m-r>bt){bt=m-r;best=p}}
  y.appendChild(h('p',{c:'passo'},c.lab||'Ci stanno'));y.appendChild(h('ul',{c:'righe'},best.map(function(z){return h('li',{},h('span',{},z[0]),h('b',{},z[1]+' min'))})));y.appendChild(h('p',{},m-bt?'E ti restano '+(m-bt)+' minuti per un caffè.':'Tempo usato al minuto.'));y.appendChild(prenota('Prenota questa pausa'))}
 y=due([h('div',{c:'grp'},h('p',{c:'lab'},c.dom||'Quanto tempo hai?'),lb,rg),h('p',{c:'vuoto'},'Durate indicative, da confermare con il centro.')],null,box);agg()};

ST.sguardo=function(box,c){var s={f:0,s:1,l:1,c:1},C=['#3a2418','#5f3d28','#8b6242','#1d1a1a'],svg=S('svg',{viewBox:'0 0 420 250','class':'viso',role:'img','aria-label':'Anteprima della forma di sopracciglia e ciglia'}),y;
 function agg(){vuota(svg);[0,1].forEach(function(i){var g=S('g',{transform:i?'translate(420 0) scale(-1 1)':''}),w=[8,12,17][s.s],B=['M52 92Q96 '+(58)+' 176 80','M52 100Q118 30 178 84','M52 84Q110 74 176 82'][s.f];g.appendChild(S('path',{d:B,fill:'none',stroke:C[s.c],'stroke-width':w,'stroke-linecap':'round',opacity:.9}));
  g.appendChild(S('path',{d:'M58 152Q112 104 170 154Q114 186 58 152Z',fill:'#fff'}));g.appendChild(S('circle',{cx:114,cy:147,r:22,fill:c.iride||'#6f8a6a'}));g.appendChild(S('circle',{cx:114,cy:147,r:10,fill:'#1b1514'}));g.appendChild(S('circle',{cx:121,cy:140,r:4,fill:'#fff'}));g.appendChild(S('path',{d:'M54 152Q112 100 172 156',fill:'none',stroke:'#2a1b16','stroke-width':4,'stroke-linecap':'round'}));
  var n=[7,11,15][s.l],L=[12,20,30][s.l];for(var j=0;j<n;j++){var q=j/(n-1),x=56+q*112,yy=152-Math.sin(q*Math.PI)*25;g.appendChild(S('path',{d:'M'+x+' '+yy+'q'+(-(1-q)*L*.55-2)+' '+(-L*.7)+' '+(-(1-q)*L*.9+q*2)+' '+(-L),fill:'none',stroke:'#2a1b16','stroke-width':2.2,'stroke-linecap':'round'}))}svg.appendChild(g)})}
 y=due([chips('Forma delle sopracciglia',['Naturale','Ad arco','Dritta'],function(i){s.f=i;agg()},{sel:0}),chips('Spessore',['Sottile','Medio','Pieno'],function(i){s.s=i;agg()},{sel:1}),chips('Ciglia',['Le tue','Più aperte','Effetto pieno'],function(i){s.l=i;agg()},{sel:1}),chips('Tono',['Castano scuro','Castano','Biondo scuro','Nero'],function(i){s.c=i;agg()},{sel:1})],svg,box);y.appendChild(h('p',{},c.frase||'Porta questa prova in centro: si parte da qui, poi si guarda il viso vero.'));y.appendChild(prenota('Prenota con questa idea'));agg()};

ST.componi=function(box,c){var s=[0,2],y;function agg(){vuota(y);var m=0,v=s.map(function(i){m+=c.voci[i][1];return [c.voci[i][0],c.voci[i][1]+' min']});if(!v.length){y.appendChild(h('p',{c:'vuoto'},'Scegli il primo trattamento.'));return}var f=new Date(2000,0,1,15,0);f.setMinutes(f.getMinutes()+m);
  y.appendChild(h('p',{c:'passo'},c.lab||'Il tuo appuntamento'));y.appendChild(h('h3',{c:'grande'},(m>=60?Math.floor(m/60)+(m<120?' ora':' ore')+(m%60?' e '+m%60+' minuti':''):m+' minuti')));y.appendChild(lista(v));y.appendChild(h('p',{},'Se arrivi alle 15:00 esci alle '+f.getHours()+':'+('0'+f.getMinutes()).slice(-2)+'. Un solo appuntamento, tutto di seguito.'));y.appendChild(prenota('Prenota tutto insieme'))}
 y=due([chips(c.dom||'Cosa vuoi mettere insieme?',c.voci,function(v){s=v;agg()},{multi:true,sel:s,sub:1,uni:' min'}),h('p',{c:'vuoto'},'Durate indicative, da confermare con il centro.')],null,box);agg()};

[].forEach.call(document.querySelectorAll('[data-strumento]'),function(b){ST[b.getAttribute('data-strumento')](b,JSON.parse(b.getAttribute('data-cfg')))});
})();
