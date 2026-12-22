/* Laguna Blu: acqua viva sulla foto, scatola regalo 3D, agenda di prova. */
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
new IntersectionObserver(function(v){var via=v[0].intersectionRatio<.12;testa.classList.toggle('giu',via);$('.fisso').classList.toggle('su',via)},{threshold:[0,.12,.3]}).observe($('.hero'));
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
if(!T){apri.hidden=true;return}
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

/* ---------- SCATOLA REGALO ---------- */
function scatola(){var cv=$('#scatola'),r=motore(cv,{antialias:true,alpha:true});if(!r){apri.hidden=true;return}cv.classList.add('on');
r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.92;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
var sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,60),C=function(h){return new T.Color(h).convertSRGBToLinear()};
/* luce da studio */
var es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(20,24,12),new T.MeshBasicMaterial({color:C('#5d8f8f'),side:T.BackSide})));[[[-7,9,5],[7,5],4.2],[[9,4,3],[3,8],1.6],[[0,-9,0],[16,16],.5],[[2,5,-10],[10,3],2.4]].forEach(function(p){var m=new T.Mesh(new T.PlaneGeometry(p[1][0],p[1][1]),new T.MeshBasicMaterial({color:new T.Color(p[2],p[2]*.97,p[2]*.92),side:T.DoubleSide}));m.position.fromArray(p[0]);m.lookAt(0,0,0);es.add(m)});
var pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(es,.02).texture;
var sole=new T.DirectionalLight(0xfff1dc,1.75);sole.position.set(-3.2,9,4.2);sole.castShadow=true;sole.shadow.mapSize.set(1024,1024);sole.shadow.radius=9;sole.shadow.bias=-.0006;sole.shadow.normalBias=.03;['left','bottom'].forEach(function(k){sole.shadow.camera[k]=-4.5});['right','top'].forEach(function(k){sole.shadow.camera[k]=4.5});sc.add(sole);
/* grana della carta e del raso */
function grana(w,h,f,rx,ry){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d'),d=x.createImageData(w,h);for(var i=0;i<w*h;i++){var a=f(i%w,i/w|0);d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=a;d.data[i*4+3]=255}x.putImageData(d,0,0);var t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t}
var gc=grana(256,256,function(){return 118+Math.random()*30},1.6,1.6),gr=grana(8,128,function(x,y){return 110+(y%4<2?36:0)+Math.random()*10},1,14);
var blu=new T.MeshPhysicalMaterial({color:C('#07474d'),roughness:.55,bumpMap:gc,bumpScale:.006,clearcoat:.12,clearcoatRoughness:.5,envMapIntensity:.7}),dentro=new T.MeshStandardMaterial({color:C('#d9efec'),roughness:.8,envMapIntensity:.7}),raso=new T.MeshPhysicalMaterial({color:C('#e4694f'),roughness:.38,bumpMap:gr,bumpScale:.003,clearcoat:.25,clearcoatRoughness:.4,side:T.DoubleSide,envMapIntensity:.85});
var G=new T.Group();sc.add(G);function m(g,k,p){var x=new T.Mesh(g,k);x.castShadow=x.receiveShadow=true;p.add(x);return x}
function tondo(w,h,d,b){var s=new T.Shape(),x=w/2-b,y=d/2-b,q=.05;s.moveTo(-x+q,-y);s.lineTo(x-q,-y);s.quadraticCurveTo(x,-y,x,-y+q);s.lineTo(x,y-q);s.quadraticCurveTo(x,y,x-q,y);s.lineTo(-x+q,y);s.quadraticCurveTo(-x,y,-x,y-q);s.lineTo(-x,-y+q);s.quadraticCurveTo(-x,-y,-x+q,-y);var g=new T.ExtrudeGeometry(s,{depth:h-b*2,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:6});g.rotateX(-Math.PI/2);g.translate(0,b,0);return g}
var L=2.5,A=1.35,sp=.07;m(tondo(L,sp,L,.02),blu,G);[[0,1],[Math.PI/2,1],[Math.PI,1],[-Math.PI/2,1]].forEach(function(q){var p=new T.Group();p.rotation.y=q[0];G.add(p);var a=m(new T.BoxGeometry(L,A,sp),[blu,blu,blu,blu,blu,dentro],p);a.position.set(0,A/2,L/2-sp/2);var n=m(new T.BoxGeometry(.36,A,.014),raso,p);n.position.set(0,A/2,L/2+.008)});
/* velina */
var ve=new T.PlaneGeometry(L-.16,L-.16,70,70),vp=ve.attributes.position;for(var i=0;i<vp.count;i++){var X=vp.getX(i),Y=vp.getY(i);vp.setZ(i,.10*Math.sin(X*4+Math.sin(Y*3)*1.8)+.07*Math.sin(Y*5.5-X*3)+.10*Math.abs(Math.sin(X*3.1+Y*4.3)))}ve.computeVertexNormals();var vel=m(ve,new T.MeshStandardMaterial({color:C('#fbe6dd'),emissive:C('#8a6a60'),emissiveIntensity:.5,roughness:.85,side:T.DoubleSide,envMapIntensity:.8}),G);vel.rotation.x=-Math.PI/2;vel.position.y=A-.42;
/* coperchio: cerniera sul lato dietro */
var cer=new T.Group();cer.position.set(0,A-.02,-L/2-.04);G.add(cer);var co=new T.Group();co.position.z=L/2+.04;cer.add(co);var LC=L+.12,HC=.46;var cima=m(tondo(LC,.08,LC,.03),blu,co);cima.position.y=.06;for(i=0;i<4;i++){var pg=new T.Group();pg.rotation.y=i*Math.PI/2;co.add(pg);var bo=m(new T.BoxGeometry(LC-.01,HC,.05),[blu,blu,blu,blu,blu,dentro],pg);bo.position.set(0,.1-HC/2,LC/2-.03);var na=m(new T.BoxGeometry(.36,HC+.03,.014),raso,pg);na.position.set(0,.115-HC/2,LC/2+.004);var ns=m(new T.BoxGeometry(.36,.014,LC/2+.01),raso,pg);ns.position.set(0,.147+i*.001,LC/4)}
/* fiocco: strisce di raso lungo una curva */
function nastro(f,w,n){var p=[],id=[],uv=[],o=new T.Vector3();for(var i=0;i<=n;i++){var u=i/n,a=f(u),b=f(Math.min(u+.004,1)),c=f(Math.max(u-.004,0)),t=new T.Vector3().subVectors(b,c).normalize(),lar=new T.Vector3(a.lx||0,a.ly||0,a.lz==null?1:a.lz).normalize();lar.addScaledVector(t,-lar.dot(t)).normalize();var ww=w*(a.w==null?1:a.w);for(var j=0;j<=6;j++){var s=j/6-.5;o.crossVectors(t,lar).multiplyScalar(-.10*w*(1-4*s*s));p.push(a.x+lar.x*s*ww+o.x,a.y+lar.y*s*ww+o.y,a.z+lar.z*s*ww+o.z);uv.push(s+.5,u);if(i<n&&j<6){var k=i*7+j;id.push(k,k+7,k+1,k+1,k+7,k+8)}}}var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();return g}
function V(x,y,z,w,l){var a=new T.Vector3(x,y,z);a.w=w;if(l){a.lx=l[0];a.ly=l[1];a.lz=l[2]}return a}
co.traverse(function(o){o.receiveShadow=false});var fi=new T.Group();fi.position.y=.16;fi.rotation.y=.35;co.add(fi);
[1,-1].forEach(function(s){m(nastro(function(u){var a=u*Math.PI*2,k=Math.sin(u*Math.PI);return V(s*(.5*(1-Math.cos(a))*1.02),.10+.40*Math.sin(a)*Math.pow(k,.6)*(u<.5?1:.28)+.10*k,.12*s*k,.45+.7*k,[.35*s,.25,1])},.58,70),raso,fi);
m(nastro(function(u){return V(s*(.06+u*.98),.1+.13*Math.sin(u*Math.PI)*(1-u*.4)-.07*u+.015*Math.sin(u*9),.1+u*.72*(s>0?1:.72),.5+.5*Math.min(u*3,1),[-.6*s,.1,1])},.36,46),raso,fi)});
var no=m(new T.SphereGeometry(.17,28,18),raso,fi);no.scale.set(.95,.72,1.15);no.position.y=.15;
/* biglietto */
var cc=document.createElement('canvas');cc.width=1536;cc.height=1024;var ct=new T.CanvasTexture(cc);ct.encoding=T.sRGBEncoding;ct.anisotropy=8;var cm=new T.MeshStandardMaterial({map:ct,roughness:.85,color:C('#efede8'),envMapIntensity:.5}),bi=new T.MeshStandardMaterial({color:C('#fdfcf8'),roughness:.7});var big=m(new T.BoxGeometry(2.1,1.4,.022),[bi,bi,bi,bi,cm,bi],G);
function scrivi(){carta(cc);ct.needsUpdate=true}scrivi();document.fonts.load('80px Gilda').then(scrivi);document.fonts.ready.then(scrivi);F.addEventListener('input',function(){scrivi();if(!aperta)cambia()});
/* base di pietra e acqua ferma */
var pav=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({color:C('#0b4a50'),opacity:.26}));pav.rotation.x=-Math.PI/2;pav.receiveShadow=true;sc.add(pav);
var ac=document.createElement('canvas');ac.width=ac.height=256;var ax=ac.getContext('2d'),ag=ax.createRadialGradient(128,128,40,128,128,128);ag.addColorStop(0,'rgba(5,45,50,.62)');ag.addColorStop(.55,'rgba(5,45,50,.24)');ag.addColorStop(1,'rgba(5,45,50,0)');ax.fillStyle=ag;ax.fillRect(0,0,256,256);var om=new T.Mesh(new T.PlaneGeometry(5,5),new T.MeshBasicMaterial({map:new T.CanvasTexture(ac),transparent:true,depthWrite:false}));om.rotation.x=-Math.PI/2;om.position.y=.004;sc.add(om);
var aperta=false,k=0,ry=-.52,vry=ry,rx=0,giu=null;function cambia(){aperta=!aperta;apri.textContent=aperta?'Chiudi la scatola':'Apri la scatola';if(RM){k=aperta?1:0;disegna()}}apri.onclick=cambia;
cv.addEventListener('pointerdown',function(e){giu=[e.clientX,ry,0];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',function(e){if(!giu)return;var d=e.clientX-giu[0];giu[2]=Math.max(giu[2],Math.abs(d));ry=giu[1]+d*.008;if(RM){vry=ry;disegna()}});cv.addEventListener('pointerup',function(){if(giu&&giu[2]<6)cambia();giu=null});cv.addEventListener('pointercancel',function(){giu=null});
var es3=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},cl=function(x){return Math.max(0,Math.min(1,x))};
function disegna(){var a=es3(cl(k*1.7)),b=es3(cl(k*1.55-.55));cer.rotation.x=-a*1.95;big.position.set(0,A*.36+b*1.72,.05+b*.42);big.rotation.x=-.12*b-.02;big.visible=k>.12;G.rotation.y=vry;var tall=cv.clientHeight>cv.clientWidth*1.02;cam.position.set(0,3.9+b*.5,(tall?11.6:10.4)+a*1.7);cam.lookAt(0,1.0+b*.68,0);r.render(sc,cam)}
function misura(){var w=cv.clientWidth,h=cv.clientHeight;if(!w)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(RM)disegna()}misura();new ResizeObserver(misura).observe(cv);
if(RM){vry=ry;disegna();return}ciclo(cv,function(t,d){k+=((aperta?1:0)>k?1:-1)*Math.min(Math.abs((aperta?1:0)-k),d/1.5);vry+=(ry+Math.sin(t*.5)*.05-vry)*.09;disegna()})}

/* si parte: l'acqua quando la foto è pronta, la scatola quando si avvicina */
if(!RM){var im=$('#foto-hero');if(im.complete&&im.naturalWidth)acqua();else im.addEventListener('load',acqua,{once:true})}
var ob=new IntersectionObserver(function(v){if(v[0].isIntersecting){ob.disconnect();scatola()}},{rootMargin:'500px'});ob.observe($('.regalo'));
})();
