(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* fototipo */
var F=[['I','#f6dccb','Ti scotti sempre e non ti abbronzi','Le lampade non fanno per te: la tua pelle si scotta sempre. Te lo diciamo anche in negozio.'],
['II','#eec7a6','Ti scotti spesso, ti abbronzi poco','Parti con sedute molto brevi e distanziate. Il personale ti indica la durata giusta per la prima volta.'],
['III','#d9a77d','A volte ti scotti, poi ti abbronzi','Puoi partire con sedute brevi e allungarle piano piano, sempre lasciando almeno 48 ore tra una e l\'altra.'],
['IV','#b98157','Ti abbronzi facilmente','Ti abbronzi bene: anche per te si parte con calma e si rispettano le pause tra le sedute.'],
['V','#8b5a3a','Pelle olivastra o scura','Ti abbronzi molto facilmente: chiedi al personale la lampada più adatta.'],
['VI','#5b3a26','Pelle molto scura','La tua pelle è già molto protetta: chiedi al personale se ha senso per te.']];
var ft=document.getElementById('ft'),out=document.getElementById('ftout');
F.forEach(function(f){var b=document.createElement('button');b.type='button';b.style.background=f[1];b.textContent=f[0];b.setAttribute('aria-label','Fototipo '+f[0]+': '+f[2]);
 b.onclick=function(){ft.querySelectorAll('button').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');out.textContent='';
 var s=document.createElement('strong');s.textContent='Fototipo '+f[0]+': '+f[2];var p=document.createElement('p');p.textContent=f[3];out.appendChild(s);out.appendChild(p)};ft.appendChild(b)});
var card=document.getElementById('card');card.onclick=function(){card.classList.toggle('flip')};
/* sole 3D */
var c=document.getElementById('sun'),r;try{r=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true})}catch(e){return}
r.setPixelRatio(Math.min(devicePixelRatio,2));var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,100);cam.position.z=10;
var U={t:{value:0}};
var noise='vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return -1.+2.*fract(sin(p)*43758.5453);}'+
'float n3(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(mix(dot(h3(i),f),dot(h3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h3(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),mix(mix(dot(h3(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h3(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}';
var sun=new THREE.Mesh(new THREE.SphereGeometry(2.2,96,96),new THREE.ShaderMaterial({uniforms:U,
 vertexShader:'varying vec3 vp;varying vec3 vn;void main(){vp=position;vn=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:noise+'uniform float t;varying vec3 vp;varying vec3 vn;void main(){float n=n3(vp*1.3+vec3(t*.25))*.6+n3(vp*3.+vec3(-t*.4))*.3+n3(vp*7.+t*.2)*.15;'+
 'vec3 a=vec3(1.,.42,.18),b=vec3(1.,.71,.28),w=vec3(1.,.93,.7);vec3 col=mix(a,b,smoothstep(-.3,.4,n));col=mix(col,w,smoothstep(.35,.7,n));'+
 'float rim=pow(1.-max(dot(vn,vec3(0,0,1)),0.),2.);col+=vec3(1.,.5,.2)*rim*.8;gl_FragColor=vec4(col,1.);}'}));
var glow=new THREE.Mesh(new THREE.PlaneGeometry(12,12),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:U,
 vertexShader:'varying vec2 uv2;void main(){uv2=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t;varying vec2 uv2;void main(){vec2 p=uv2-.5;float d=length(p);float a=atan(p.y,p.x);float rays=.5+.5*sin(a*14.+t*.6)*sin(a*5.-t*.3);'+
 'float g=smoothstep(.5,.17,d)*(.35+.25*rays);gl_FragColor=vec4(vec3(1.,.62,.25)*g,g);}'}));
glow.position.z=-.5;var grp=new THREE.Group();grp.add(glow);grp.add(sun);sc.add(grp);
var mx=0,my=0;addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){var w=c.clientWidth,h=c.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 if(w<860){grp.position.set(0,-2.6,0);grp.scale.setScalar(.7)}else{grp.position.set(2.6,0,0);grp.scale.setScalar(1)}}
size();addEventListener('resize',size);
function loop(){U.t.value+=.016;sun.rotation.y+=.002;grp.rotation.x+=(my*.3-grp.rotation.x)*.05;grp.rotation.y+=(mx*.4-grp.rotation.y)*.05;
 var s=scrollY/innerHeight;grp.position.y=(c.clientWidth<860?-2.6:0)-s*1.6;r.render(sc,cam);if(!RM)requestAnimationFrame(loop)}
addEventListener('scroll',function(){if(RM)loop()},{passive:true});loop();
})();
