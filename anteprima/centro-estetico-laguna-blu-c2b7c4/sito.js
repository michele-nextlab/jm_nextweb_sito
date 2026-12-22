/* Laguna Blu: menu, orari, agenda di prova. Le scene 3D stanno in scene.js */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)},RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function el(t,x,c){var e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
/* menu, testata, barra */
var testa=$('#testa'),menu=$('.menu');
function chiudi(){testa.classList.remove('aperta');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}
menu.onclick=function(){var a=testa.classList.toggle('aperta');menu.setAttribute('aria-expanded',a);menu.textContent=a?'Chiudi':'Menu'};
var tend=$('.tendina'),ap=$('#apri-tr');function pann(a){tend.classList.toggle('su',a);ap.setAttribute('aria-expanded',a)}
ap.onclick=function(){pann(!tend.classList.contains('su'))};
if(matchMedia('(hover:hover) and (min-width:1101px)').matches){var att;tend.addEventListener('pointerenter',function(){clearTimeout(att);pann(true)});tend.addEventListener('pointerleave',function(){att=setTimeout(function(){pann(false)},180)});ap.onclick=function(){pann(true)}}
document.addEventListener('click',function(e){if(!tend.contains(e.target))pann(false)});tend.addEventListener('focusout',function(e){if(e.relatedTarget&&!tend.contains(e.relatedTarget))pann(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(tend.classList.contains('su')){pann(false);if(tend.contains(document.activeElement))ap.focus()}else chiudi()}});
function sopra(){testa.classList.toggle('giu',scrollY>innerHeight*.12);$('.fisso').classList.toggle('su',scrollY>innerHeight*.6)}addEventListener('scroll',sopra,{passive:true});sopra();
/* foto che segue la voce scelta */
document.querySelectorAll('[data-foto]').forEach(function(a){['pointerenter','focus'].forEach(function(k){a.addEventListener(k,function(){document.querySelectorAll('.tratt-foto img').forEach(function(i){i.classList.toggle('su',i.dataset.z===a.dataset.foto)})})})});
/* orari: minuti da mezzanotte, ora italiana */
var OR={0:null,1:[780,1170],2:[570,1170],3:[570,1170],4:[570,1170],5:[570,1170],6:[570,1110]},NG=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
function hm(m){return Math.floor(m/60)+':'+('0'+m%60).slice(-2)}
(function(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Rome'})),g=n.getDay(),m=n.getHours()*60+n.getMinutes(),o=OR[g],a=$('#adesso');
var riga=$('#orari tr[data-g="'+g+'"]');if(riga)riga.className='oggi';if(!a)return;
if(o&&m>=o[0]&&m<o[1]){a.textContent='Aperto adesso, fino alle '+hm(o[1]);a.classList.add('si')}
else if(o&&m<o[0])a.textContent='Oggi apriamo alle '+hm(o[0]);
else{var k=(g+1)%7,d=1;while(!OR[k]){k=(k+1)%7;d++}a.textContent='Riapriamo '+(d===1?'domani':NG[k])+' alle '+hm(OR[k][0])}})();
/* agenda di prova */
(function(){var box=$('#agenda');if(!box)return;var q=new URLSearchParams(location.search),colore=(q.get('colore')||'').slice(0,30),V=[['Check-up viso gratuito',15,'checkup'],['Viso',60,'viso'],['Endospheres',60,'endo'],['Pressoterapia',30,'presso'],['Laser',30,'laser'],['Massaggio',50,'massaggio'],['Shiatsu',60,'shiatsu'],['Mani',45,'mani'],['Piedi',45,'piedi'],['Solarium',15,'sole']],s={v:V.filter(function(v){return v[2]===q.get('t')})[0]||null,g:null,o:null},GG=['Dom','Lun','Mar','Mer','Gio','Ven','Sab'];
var P=[],FE=['1-1','1-6','4-25','5-1','6-2','8-15','8-26','11-1','12-8','12-25','12-26'];function gruppo(t,c){box.appendChild(el('h3',t));var d=el('div',null,'op '+(c||''));box.appendChild(d);return d}
function b(p,x,on,f,n){var e=el('button',x);e.type='button';e.setAttribute('aria-pressed',on);e.onclick=function(){f();var i=P.indexOf(e);dis();if(P[i])P[i].focus({preventScroll:true})};P.push(e);p.appendChild(e);return e}
function dis(){box.textContent='';P=[];var a=gruppo('Cosa ti serve?');V.forEach(function(v){b(a,v[0],s.v===v,function(){s.v=v;s.o=null})});
if(colore&&s.v&&s.v[2]==='mani')box.appendChild(el('p','Colore scelto: '+colore,'colore'));if(!s.v)return;var g=gruppo('Che giorno?','giorni'),t=new Date();t.setHours(0,0,0,0);for(var i=1,n=0;n<6;i++){var d=new Date(t);d.setDate(t.getDate()+i);if(!OR[d.getDay()]||FE.indexOf((d.getMonth()+1)+'-'+d.getDate())>=0)continue;n++;(function(d){var e=b(g,GG[d.getDay()],s.g&&+s.g===+d,function(){s.g=d;s.o=null});e.appendChild(el('b',d.getDate()))})(d)}
if(!s.g)return;var h=gruppo('A che ora?'),o=OR[s.g.getDay()];for(var m=o[0],k=0;m+s.v[1]<=o[1];m+=75,k++)(function(m,k){var e=b(h,hm(m),s.o===m,function(){s.o=m});if((k*3+s.g.getDate())%5===1){e.disabled=true;e.title='Già occupato'}})(m,k);
if(s.o==null)return;var c=el('button','Conferma la prenotazione','btn scuro');c.type='button';c.onclick=function(){box.textContent='';var f=el('div',null,'fatto');f.tabIndex=-1;f.appendChild(el('strong','Prenotazione di prova registrata'));f.appendChild(el('p',s.v[0]+', '+s.g.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'})+' alle '+hm(s.o)+(colore&&s.v[2]==='mani'?', smalto '+colore:'')+'. Nel sito vero ricevi la conferma subito e un promemoria il giorno prima.'));var r=el('button','Fai un’altra prova','btn bordo');r.type='button';r.onclick=function(){s={v:null,g:null,o:null};dis()};f.appendChild(r);box.appendChild(f);f.focus()};box.appendChild(c)}
dis()})();
})();
