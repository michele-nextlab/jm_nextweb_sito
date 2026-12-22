/* Laguna Blu: acqua viva, scatola regalo, foto con profondità, agenda di prova. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)},RM=matchMedia('(prefers-reduced-motion:reduce)').matches,T=window.THREE;
function el(t,x,c){var e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
/* menu, testata, barra */
var testa=$('#testa'),menu=$('.menu');
function chiudi(){testa.classList.remove('aperta');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}
menu.onclick=function(){var a=testa.classList.toggle('aperta');menu.setAttribute('aria-expanded',a);menu.textContent=a?'Chiudi':'Menu'};
document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',chiudi)});
addEventListener('keydown',function(e){if(e.key==='Escape')chiudi()});
new IntersectionObserver(function(v){var via=v[0].intersectionRatio<.12;$('.fisso').classList.toggle('su',via)},{threshold:[0,.12,.3]}).observe($('.hero'));
function sopra(){testa.classList.toggle('giu',scrollY>innerHeight*.12)}addEventListener('scroll',sopra,{passive:true});sopra();
/* foto dei trattamenti */
document.querySelectorAll('.tratt details').forEach(function(d){d.addEventListener('toggle',function(){if(!d.open)return;document.querySelectorAll('.tratt details').forEach(function(x){if(x!==d)x.open=false});document.querySelectorAll('.tratt-foto img').forEach(function(i){i.classList.toggle('su',i.dataset.f===d.dataset.f)})})});
/* orari: minuti da mezzanotte, ora italiana */
var OR={0:null,1:[780,1170],2:[570,1170],3:[570,1170],4:[570,1170],5:[570,1170],6:[570,1110]},NG=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
function hm(m){return Math.floor(m/60)+':'+('0'+m%60).slice(-2)}
(function(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Rome'})),g=n.getDay(),m=n.getHours()*60+n.getMinutes(),o=OR[g],a=$('#adesso');
$('#orari tr[data-g="'+g+'"]').className='oggi';
if(o&&m>=o[0]&&m<o[1]){a.textContent='Aperto adesso, fino alle '+hm(o[1]);a.classList.add('si')}
else if(o&&m<o[0])a.textContent='Oggi apriamo alle '+hm(o[0]);
else{var k=(g+1)%7,d=1;while(!OR[k]){k=(k+1)%7;d++}a.textContent='Riapriamo '+(d===1?'domani':NG[k])+' alle '+hm(OR[k][0])}})();
/* agenda di prova */
(function(){var box=$('#agenda'),s={v:null,g:null,o:null},V=[['Viso alla vitamina C',60],['Endospheres viso',45],['Laser',30],['Massaggio corpo',50],['Pedicure estetico',35],['Pedicure curativo',45]],GG=['Dom','Lun','Mar','Mer','Gio','Ven','Sab'];
var P=[],FE=['1-1','1-6','4-25','5-1','6-2','8-15','8-26','11-1','12-8','12-25','12-26'];function gruppo(t,c){box.appendChild(el('h3',t));var d=el('div',null,'op '+(c||''));box.appendChild(d);return d}
function b(p,x,on,f,n){var e=el('button',x);e.type='button';e.setAttribute('aria-pressed',on);e.onclick=function(){f();var i=P.indexOf(e);dis();if(P[i])P[i].focus({preventScroll:true})};P.push(e);p.appendChild(e);return e}
function dis(){box.textContent='';P=[];var a=gruppo('Cosa ti serve?');V.forEach(function(v){b(a,v[0],s.v===v,function(){s.v=v;s.o=null})});
if(!s.v)return;var g=gruppo('Che giorno?','giorni'),t=new Date();t.setHours(0,0,0,0);for(var i=1,n=0;n<6;i++){var d=new Date(t);d.setDate(t.getDate()+i);if(!OR[d.getDay()]||FE.indexOf((d.getMonth()+1)+'-'+d.getDate())>=0)continue;n++;(function(d){var e=b(g,GG[d.getDay()],s.g&&+s.g===+d,function(){s.g=d;s.o=null});e.appendChild(el('b',d.getDate()))})(d)}
if(!s.g)return;var h=gruppo('A che ora?'),o=OR[s.g.getDay()];for(var m=o[0],k=0;m+s.v[1]<=o[1];m+=75,k++)(function(m,k){var e=b(h,hm(m),s.o===m,function(){s.o=m});if((k*3+s.g.getDate())%5===1){e.disabled=true;e.title='Già occupato'}})(m,k);
if(s.o==null)return;var c=el('button','Conferma la prenotazione','btn scuro');c.type='button';c.onclick=function(){box.textContent='';var f=el('div',null,'fatto');f.tabIndex=-1;f.appendChild(el('strong','Prenotazione di prova registrata'));f.appendChild(el('p',s.v[0]+', '+s.g.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'})+' alle '+hm(s.o)+'. Nel sito vero ricevi la conferma subito e un promemoria il giorno prima.'));var r=el('button','Fai un’altra prova','btn bordo');r.type='button';r.onclick=function(){s={v:null,g:null,o:null};dis()};f.appendChild(r);box.appendChild(f);f.focus()};box.appendChild(c)}
dis()})();
/* buono */
var F=$('#buono');function dati(){var v=F.v.value.split('|');return{v:v[0],e:v[1],a:F.a.value.trim(),d:F.d.value.trim(),t:F.t.value.trim()}}
function righe(x,t,X,Y,W,H){var l='';t.split(' ').forEach(function(p){if(l&&x.measureText(l+p).width>W){x.fillText(l,X,Y);Y+=H;l=''}l+=p+' '});x.fillText(l,X,Y);return Y+H}
function carta(c){var q=dati(),x=c.getContext('2d'),W=c.width,k=W/1200;x.setTransform(k,0,0,k,0,0);x.fillStyle='#fdfcf8';x.fillRect(0,0,1200,800);x.strokeStyle='#0a4a50';x.lineWidth=3;x.strokeRect(38,38,1124,724);x.fillStyle='#0a4a50';x.textBaseline='alphabetic';
x.font='46px Gilda,serif';x.fillText('Laguna Blu',92,134);x.textAlign='right';x.font='500 32px Figtree,sans-serif';x.fillText('Via Monte Cornagera 3, Bergamo',1108,130);x.textAlign='left';x.font='82px Gilda,serif';var y=righe(x,q.t||'Un’ora tutta tua',92,290,1010,92);x.font='600 40px Figtree,sans-serif';x.fillText(q.v,92,Math.max(y+20,520));x.font='500 38px Figtree,sans-serif';x.fillText((q.a?'Per '+q.a:'Per te')+(q.d?', da '+q.d:''),92,Math.max(y+76,576));x.font='500 27px Figtree,sans-serif';x.fillText('Buono di prova, non utilizzabile',92,710)}
$('#scarica').onclick=function(){document.fonts.ready.then(function(){var c=document.createElement('canvas');c.width=1800;c.height=1200;carta(c);c.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='buono-laguna-blu.png';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)})})};
F.addEventListener('submit',function(e){e.preventDefault()});
var apri=$('#apri');

function motore(cv,opz){try{var r=new T.WebGLRenderer(Object.assign({canvas:cv,powerPreference:'high-performance'},opz));r.setPixelRatio(Math.min(devicePixelRatio||1,1.75));return r}catch(e){return null}}
function ciclo(nodo,f){var vis=false,id=0,t0=0;function g(t){id=0;if(!vis||document.hidden)return;var d=Math.min((t-t0)/1000,.05);t0=t;f(t/1000,d);id=requestAnimationFrame(g)}function via(){if(!id&&vis&&!document.hidden)id=requestAnimationFrame(g)}
new IntersectionObserver(function(v){vis=v[0].isIntersecting;via()},{rootMargin:'80px'}).observe(nodo);document.addEventListener('visibilitychange',via)}

/* ---------- ACQUA: onde vere calcolate sopra la fotografia ---------- */
function acqua(){var cv=$('#acqua'),im=$('#foto-hero'),r=motore(cv,{antialias:false,alpha:false});if(!r)return;
var gl=r.getContext();if(!r.capabilities.isWebGL2&&!gl.getExtension('OES_texture_half_float'))return;if(r.capabilities.isWebGL2&&!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return;
var cam=new T.OrthographicCamera(-1,1,1,-1,0,1),geo=new T.PlaneGeometry(2,2),VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
var tex=new T.Texture(im),A,B,W,H,vert,volto=new T.Vector4();tex.minFilter=T.LinearFilter;tex.generateMipmaps=false;
var FN='uniform vec4 volto;uniform vec4 taglio;uniform sampler2D foto;vec2 inFoto(vec2 p){return taglio.xy+p*taglio.zw;}float faccia(vec2 q){vec2 d=(q-volto.xy)/volto.zw;return 1.-smoothstep(.72,1.12,length(d));}';
/* A: passo dell'onda. Il viso è un ostacolo, le onde ci girano intorno. */
var U1={h:{value:null},px:{value:new T.Vector2()},g:{value:new T.Vector4(0,0,0,0)},asp:{value:1},volto:{value:volto},taglio:{value:new T.Vector4(0,0,1,1)},foto:{value:null}};
var onda=new T.Mesh(geo,new T.ShaderMaterial({uniforms:U1,vertexShader:VS,fragmentShader:'varying vec2 v;uniform sampler2D h;uniform vec2 px;uniform vec4 g;uniform float asp;'+FN+'void main(){vec4 c=texture2D(h,v);float m=(texture2D(h,v+vec2(px.x,0.)).r+texture2D(h,v-vec2(px.x,0.)).r+texture2D(h,v+vec2(0.,px.y)).r+texture2D(h,v-vec2(0.,px.y)).r)*.25;float s=c.g+(m-c.r)*1.55;s*=.986;float a=c.r+s;vec2 d=(v-g.xy)*vec2(asp,1.);a+=g.z*exp(-dot(d,d)/(g.w*g.w));a*=1.-faccia(inFoto(v))*.9;a*=.999;gl_FragColor=vec4(clamp(a,-2.,2.),clamp(s,-1.,1.),0.,1.);}'}));
/* B: rifrazione, luce e profondità */
var U2={h:{value:null},px:U1.px,t:{value:0},m:{value:new T.Vector2()},asp:U1.asp,volto:U1.volto,taglio:U1.taglio,foto:{value:tex}};
var vista=new T.Mesh(geo,new T.ShaderMaterial({uniforms:U2,vertexShader:VS,fragmentShader:'varying vec2 v;uniform sampler2D h;uniform vec2 px;uniform float t;uniform vec2 m;uniform float asp;'+FN+
'float mare(vec2 p){float a=0.;p*=5.;for(int i=0;i<4;i++){a+=sin(p.x+t*.55+sin(p.y*1.3+t*.4)*1.2)*.25;p=mat2(.8,.6,-.6,.8)*p*1.45;}return a;}'+
'void main(){vec2 q=inFoto(v);float f=faccia(q);vec2 e=px*1.5;vec2 n=vec2(texture2D(h,v-vec2(e.x,0.)).r-texture2D(h,v+vec2(e.x,0.)).r,texture2D(h,v-vec2(0.,e.y)).r-texture2D(h,v+vec2(0.,e.y)).r);vec2 p=vec2(v.x*asp,v.y);float o=.012;float b=mare(p);vec2 w=vec2(mare(p-vec2(o,0.))-b,mare(p-vec2(0.,o))-b);'+
'float acq=1.-f;vec2 N=n*1.1+w*.9*acq;q+=N*vec2(taglio.z,taglio.w*asp)*.05*acq;q+=m*(.004+.010*f)*vec2(taglio.z,taglio.w);vec3 c=texture2D(foto,clamp(q,.001,.999)).rgb;'+
'vec3 k=normalize(vec3(N*2.6,1.));float s=pow(max(dot(k,normalize(vec3(-.42,.5,.78))),0.),38.);float luce=dot(N,vec2(-.6,.8));c+=c*luce*.9*acq;c+=vec3(.92,1.,.97)*max(s-.012,0.)*.75*acq;gl_FragColor=vec4(c,1.);}'}));
var s1=new T.Scene(),s2=new T.Scene();s1.add(onda);s2.add(vista);
function misura(){var b=cv.getBoundingClientRect();W=b.width;H=b.height;r.setSize(W,H,false);var a=W/H,iw=im.naturalWidth,ih=im.naturalHeight,ia=iw/ih;vert=ih>iw;U1.asp.value=a;
if(a>ia)U1.taglio.value.set(0,(1-ia/a)/2,1,ia/a);else U1.taglio.value.set((1-a/ia)/2,0,a/ia,1);
/* centro e raggi del viso, coordinate della foto con y dal basso */
if(vert)volto.set(.5,.815,.17,.085);else volto.set(.795,.475,.088,.25);
var y=230,x=Math.round(y*a);if(x>420){x=420;y=Math.round(x/a)}if(A&&A.width===x&&A.height===y)return;[A,B].forEach(function(z){z&&z.dispose()});var o={type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false};A=new T.WebGLRenderTarget(x,y,o);B=A.clone();U1.px.value.set(1/x,1/y)}
var coda=[],mx=0,my=0,ux=-1,uy=0,pros=1.2,pronto=false;
function tocco(e,f){var b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=1-(e.clientY-b.top)/b.height;if(x<0||x>1||y<0||y>1)return;mx=x-.5;my=y-.5;var d=Math.hypot(x-ux,y-uy);if(f||d>.012){coda.push([x,y,f?.95:Math.min(.12+d*3,.34),f?.035:.024]);if(coda.length>6)coda.shift();ux=x;uy=y}}
var hero=$('.hero');hero.addEventListener('pointermove',function(e){tocco(e)},{passive:true});hero.addEventListener('pointerdown',function(e){tocco(e,1)},{passive:true});
function passo(){var g=coda.shift();if(g)U1.g.value.set(g[0],g[1],g[2],g[3]);else U1.g.value.z=0;U1.h.value=A.texture;r.setRenderTarget(B);r.render(s1,cam);var k=A;A=B;B=k}
var acc=0;function giro(t,d){if(t>pros){coda.push([.08+Math.random()*(vert?.84:.5),vert?.1+Math.random()*.4:.12+Math.random()*.76,.7,.03]);pros=t+2.2+Math.random()*2}
acc+=d;var n=0;while(acc>1/60&&n<3){passo();acc-=1/60;n++}if(n===3)acc=0;r.setRenderTarget(null);U2.h.value=A.texture;U2.t.value=t;U2.m.value.x+=(mx-U2.m.value.x)*.05;U2.m.value.y+=(my-U2.m.value.y)*.05;r.render(s2,cam);if(!pronto){pronto=true;cv.classList.add('on')}}
function carica(){tex.needsUpdate=true;misura()}carica();im.addEventListener('load',carica);new ResizeObserver(misura).observe(cv);ciclo(hero,giro)}

/* ---------- SCATOLA REGALO: due fotografie della stessa scena. Un'onda parte dalla scatola e la apre,
   il biglietto sale, la camera si avvicina. Senza WebGL o con "riduci movimento" si disegna ferma. ---------- */
var BIG=[545,425,471,427,-10,-3.5];/* biglietto nella foto 1600x1993: x, y, larghezza, altezza, quanto si sposta e si stringe in basso */
function cartolina(c){var q=dati(),x=c.getContext('2d');c.width=1130;c.height=1024;x.fillStyle='#fff';x.fillRect(0,0,1130,1024);x.fillStyle='#0b3f45';x.textBaseline='alphabetic';
x.font='64px Gilda,serif';x.fillText('Laguna Blu',96,150);var t=q.t||'Un’ora tutta tua',f=t.length>38?104:t.length>22?124:146;x.font=f+'px Gilda,serif';righe(x,t,96,190+f,950,f*1.08);
x.font='600 56px Figtree,sans-serif';x.fillText((q.a?'Per '+q.a:'Per te')+(q.d?', da '+q.d:''),96,716,940);x.font='500 50px Figtree,sans-serif';x.fillText(q.v.replace('Trattamento viso','Viso'),96,790,940)}
function taglia(w,h,ia,px,py,z,cx,cy){var a=w/h,rw=1,rh=1;if(a>ia)rh=ia/a;else rw=a/ia;var x=(1-rw)*px,y=(1-rh)*py,nw=rw/z,nh=rh/z,k=z>1?(1-1/z)/(1-1/1.9):0;k=Math.min(k,1);var X=x+(rw-nw)/2,Y=y+(rh-nh)/2;X+=((cx-nw/2)-X)*k;Y+=((cy-nh/2)-Y)*k;return[Math.max(0,Math.min(1-nw,X)),Math.max(0,Math.min(1-nh,Y)),nw,nh]}
var ease=function(x){x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
function foto(s,f){var i=new Image();i.decoding='async';i.onload=function(){f&&f(i)};i.src=s;return i}
function scatola(){var cv=$('#scatola'),pic=innerWidth*(devicePixelRatio||1)<600?'-p':'',ia=1600/1993,r=RM||!T?null:motore(cv,{antialias:false,alpha:false}),aperta=false,W=0,H=0,cc=document.createElement('canvas'),toccata=false;
function zoom(){return W<560?1.72:1.36}
function area(k){return taglia(W,H,ia,.5,.42,1.03+(zoom()-1.03)*k,.5,W<560?.385:.41)}
function cambia(){toccata=true;aperta=!aperta;apri.textContent=aperta?'Chiudi la scatola':'Apri la scatola';apri.setAttribute('aria-pressed',aperta);if(!r)ferma()}
apri.onclick=cambia;cv.addEventListener('click',cambia);F.addEventListener('input',function(){scrivi();if(!aperta)cambia()});
var A,B,ferma=function(){},tS=null;function scrivi(){cartolina(cc);if(tS)tS.needsUpdate=true;if(!r)ferma()}
if(!r){var x=cv.getContext('2d');if(!x){apri.hidden=true;return}
ferma=function(){var i=aperta?B:A;if(!i||!i.naturalWidth||!W)return;var d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;var q=area(aperta?1:0),n=i.naturalWidth/1600,k=cv.width/(q[2]*1600);x.drawImage(i,q[0]*i.naturalWidth,q[1]*i.naturalHeight,q[2]*i.naturalWidth,q[3]*i.naturalHeight,0,0,cv.width,cv.height);if(aperta){x.save();x.imageSmoothingQuality='high';x.globalCompositeOperation='multiply';x.setTransform(k*BIG[2]/1130,0,k*BIG[4]/1024,k*BIG[3]/1024,(BIG[0]-q[0]*1600)*k,(BIG[1]-q[1]*1993)*k);x.drawImage(cc,0,0);x.restore()}cv.classList.add('on')};
A=foto('foto/regalo'+pic+'.webp',ferma);B=foto('foto/aperta'+pic+'.webp',ferma);new ResizeObserver(function(){W=cv.clientWidth;H=cv.clientHeight;ferma()}).observe(cv);document.fonts.load('80px Gilda').then(scrivi,scrivi);scrivi();return}
function tex(i){var t=new T.Texture(i);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return t}
var U={a:{value:null},b:{value:null},z:{value:null},s:{value:null},q:{value:new T.Vector4()},m:{value:new T.Vector2()},t:{value:0},k:{value:0},su:{value:0}},n=0;
tS=new T.CanvasTexture(cc);if(r.capabilities.isWebGL2)tS.minFilter=T.LinearMipmapLinearFilter;else{tS.minFilter=T.LinearFilter;tS.generateMipmaps=false}tS.anisotropy=8;U.s.value=tS;
A=foto('foto/regalo'+pic+'.webp',function(i){U.a.value=tex(i);n++});B=foto('foto/aperta'+pic+'.webp',function(i){U.b.value=tex(i);n++});foto('foto/regalo-z.webp',function(i){U.z.value=tex(i);n++});
var cam=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene();sc.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:
'varying vec2 v;uniform sampler2D a,b,z,s;uniform vec4 q;uniform vec2 m;uniform float t,k,su;const vec2 P=vec2(1600.,1993.);'+
'float mare(vec2 p){float r=0.;p*=9.;for(int i=0;i<4;i++){r+=sin(p.x+t*.7+sin(p.y*1.3+t*.5)*1.2)*.25;p=mat2(.8,.6,-.6,.8)*p*1.5;}return r;}'+
/* foto aperta: il biglietto scorre in su dentro la scatola e porta la scritta */
'vec3 dentro(vec2 u){vec3 c=texture2D(b,u).rgb;vec2 p=vec2(u.x,1.-u.y)*P;float g=(1.-su)*62.;float h=(p.y-425.)/427.;float x=(p.x-(545.-10.*h))/(471.-3.5*h);float in1=smoothstep(-.004,.002,x)*smoothstep(1.004,.998,x)*step(-.006,h)*step(h,1.);'+
'float y=p.y-g;vec3 f=texture2D(b,vec2(u.x,1.-y/P.y)).rgb;vec3 car=mix(texture2D(a,u).rgb,f,smoothstep(423.,426.,y));float in2=smoothstep(-.02,-.014,x)*smoothstep(1.02,1.014,x)*step(-.03,h);c=mix(c,mix(texture2D(a,u).rgb,car,in1),in2*(1.-smoothstep(735.,800.,p.y))*step(.001,1.-su)*(p.y<425.+g?1.:in1));float hy=(y-425.)/427.;if(hy>0.&&hy<.9)c*=mix(vec3(1.),texture2D(s,vec2(x,1.-hy)).rgb,in1);return c;}'+
'void main(){vec2 u0=vec2(q.x+v.x*q.z,1.-(q.y+(1.-v.y)*q.w)),u=u0;float R=k*1.05,d0=length((u0-vec2(.5,.52))*vec2(1.,P.y/P.x)),c=1.-smoothstep(R-.05,R+.01,d0);if(k>=1.)c=1.;if(k<=0.)c=0.;'+
'for(int i=0;i<5;i++){vec3 e=texture2D(z,u).rgb;u=u0-m*(mix(e.r,e.g,c)-.55);}'+
'float w=texture2D(z,u).b;vec2 p=u*vec2(1.,P.y/P.x);float o=.01,h0=mare(p);vec2 N=vec2(mare(p-vec2(o,0.))-h0,mare(p-vec2(0.,o))-h0);'+
'float viva=k*(1.-k)*4.,an=(d0-R)/.07,on=exp(-an*an)*viva;vec2 dir=normalize(u0-vec2(.5,.52)+1e-4);u+=N*.045*w+dir*sin(an*4.)*on*.011;u=clamp(u,.001,.999);'+
'vec3 col=mix(texture2D(a,u).rgb,dentro(u),c);col+=col*dot(N,vec2(-.6,.8))*1.1*w;col+=vec3(.8,1.,.97)*on*max(sin(an*4.+.8),0.)*.22;gl_FragColor=vec4(col,1.);}'})));
var mx=0,my=0,fase=0,sc1=$('.regalo-scena');sc1.addEventListener('pointermove',function(e){var b=cv.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5},{passive:true});sc1.addEventListener('pointerleave',function(){mx=my=0});
new ResizeObserver(function(){W=cv.clientWidth;H=cv.clientHeight;if(W)r.setSize(W,H,false)}).observe(cv);
document.fonts.load('80px Gilda').then(scrivi,scrivi);scrivi();
/* si apre da sola una volta, quando arriva davanti agli occhi */
var ob=new IntersectionObserver(function(v){if(v[0].isIntersecting&&!toccata)setTimeout(function(){if(!toccata)cambia()},900);if(v[0].isIntersecting)ob.disconnect()},{threshold:.75});ob.observe(cv);
ciclo(cv,function(tm,d){if(n<3||!W)return;var g=aperta?1:0;fase+=(g>fase?1:-1)*Math.min(Math.abs(g-fase),d/2.6);U.k.value=ease(fase/.62);U.su.value=ease((fase-.45)/.5);var q=area(ease((fase-.2)/.8));U.q.value.set(q[0],q[1],q[2],q[3]);
var X=mx*.05+Math.sin(tm*.45)*.007,Y=-my*.04+Math.cos(tm*.37)*.005;U.m.value.x+=(X-U.m.value.x)*.06;U.m.value.y+=(Y-U.m.value.y)*.06;U.t.value=tm;r.render(sc,cam);cv.classList.add('on')})}

/* ---------- FOTO CON PROFONDITÀ: ogni foto ha la sua mappa delle distanze.
   Scorrendo la camera si avvicina, con il mouse gira intorno al soggetto. ---------- */
function profondo(box,imgs,forza){var cv=document.createElement('canvas');cv.className='prof';cv.setAttribute('aria-hidden','true');var r=motore(cv,{antialias:false,alpha:false});if(!r)return;imgs[imgs.length-1].insertAdjacentElement('afterend',cv);
var U={a:{value:null},az:{value:null},b:{value:null},bz:{value:null},qa:{value:new T.Vector4()},qb:{value:new T.Vector4()},m:{value:new T.Vector2()},zz:{value:0},k:{value:1}},TX={},W=0,H=0,ora=null,voglio=imgs[0],mx=0,my=0;
function tex(i){var t=new T.Texture(i);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return t}
function carica(i){var k=i.dataset.z;if(TX[k])return TX[k];var o=TX[k]={n:0};function su(){if(!i.naturalWidth)return;o.f=tex(i);o.ia=i.getAttribute('width')/i.getAttribute('height');o.n++}if(i.complete&&i.naturalWidth)su();else i.addEventListener('load',su,{once:true});foto('foto/'+k+'-z.webp',function(z){o.z=tex(z);o.n++});return o}
var cam=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene();sc.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:
'varying vec2 v;uniform sampler2D a,az,b,bz;uniform vec4 qa,qb;uniform vec2 m;uniform float zz,k;'+
'vec2 dove(sampler2D z,vec4 q,out float p){vec2 u0=q.xy+v*q.zw,c=q.xy+q.zw*.5,u=u0;for(int i=0;i<6;i++){p=texture2D(z,u).r;u=u0-(m*q.zw+(u0-c)*zz)*(p-.35);}return clamp(u,.001,.999);}'+
'void main(){float p,o;vec3 c=texture2D(b,dove(bz,qb,p)).rgb;if(k<1.){vec3 d=texture2D(a,dove(az,qa,o)).rgb;float s=smoothstep(0.,.22,k*1.22-(1.-p));c=mix(d,c,s);}gl_FragColor=vec4(c,1.);}'})));
function q(o,i){var s=getComputedStyle(i).objectPosition.split(' '),t=taglia(W,H,o.ia,parseFloat(s[0])/100,parseFloat(s[1])/100,1.05,.5,.5);return[t[0],1-t[1]-t[3],t[2],t[3]]}
box.addEventListener('pointermove',function(e){var b=cv.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5},{passive:true});box.addEventListener('pointerleave',function(){mx=my=0});
new ResizeObserver(function(){W=cv.clientWidth;H=cv.clientHeight;if(W)r.setSize(W,H,false)}).observe(cv);
ciclo(box,function(tm,d){if(!W)return;var o=carica(voglio);if(voglio!==ora&&o.n===2&&(ora===null||U.k.value>=1)){if(ora){U.a.value=U.b.value;U.az.value=U.bz.value;U.qa.value.copy(U.qb.value);U.k.value=0}else U.k.value=1;ora=voglio;U.b.value=o.f;U.bz.value=o.z}
if(!ora)return;U.k.value=Math.min(1,U.k.value+d/1.1);var t=q(TX[ora.dataset.z],ora);U.qb.value.set(t[0],t[1],t[2],t[3]);
var b=box.getBoundingClientRect(),s=Math.max(-1,Math.min(1,(b.top+b.height/2-innerHeight/2)/((innerHeight+b.height)/2))),X=(mx*.07+Math.sin(tm*.4)*.008)*forza,Y=(-my*.05+s*.045)*forza;U.m.value.x+=(X-U.m.value.x)*.07;U.m.value.y+=(Y-U.m.value.y)*.12;U.zz.value+=((-s*.10+.04)*forza-U.zz.value)*.12;r.render(sc,cam);cv.classList.add('on')});
return function(i){voglio=i;carica(i)}}

/* si parte: ogni scena si prepara poco prima di essere vista */
function vicino(s,f){var n=$(s),o=new IntersectionObserver(function(v){if(v[0].isIntersecting){o.disconnect();f(n)}},{rootMargin:'500px'});o.observe(n)}
if(T&&!RM){var im=$('#foto-hero');if(im.complete&&im.naturalWidth)acqua();else im.addEventListener('load',acqua,{once:true});
vicino('.centro-foto',function(n){profondo(n,[n.querySelector('img')],1)});
vicino('.tratt-foto',function(n){var L=[].slice.call(n.querySelectorAll('img')),su=profondo(n,L,1.1);if(!su)return;function dillo(){var d=$('.tratt details[open]');if(d)su(L.filter(function(i){return i.dataset.f===d.dataset.f})[0])}dillo();document.querySelectorAll('.tratt details').forEach(function(d){d.addEventListener('toggle',dillo)})});
vicino('.insieme',function(n){profondo(n,[n.querySelector('img')],.75)})}
vicino('.regalo',scatola);
})();
