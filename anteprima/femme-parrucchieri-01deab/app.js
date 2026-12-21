(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var tones=[['Castano','#5a3424','#a8714c'],['Ramato','#7a2e1a','#d0753f'],['Biondo miele','#9b6a35','#e6c07a'],['Prugna','#4a1430','#a04a78'],['Platino','#8d8a86','#f1ece4']];
var sw=document.getElementById('sw'),cur=0,target=[new THREE.Color(tones[0][1]),new THREE.Color(tones[0][2])];
tones.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.className='sw'+(i?'':' on');b.title=t[0];b.setAttribute('aria-label','Colore '+t[0]);
 b.style.background='linear-gradient(135deg,'+t[1]+','+t[2]+')';b.onclick=function(){sw.querySelectorAll('.sw').forEach(function(x){x.classList.remove('on')});b.classList.add('on');target=[new THREE.Color(t[1]),new THREE.Color(t[2])];if(RM)paint(1)};sw.appendChild(b)});
var c=document.getElementById('hair'),r;try{r=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true})}catch(e){return}
r.setPixelRatio(Math.min(devicePixelRatio,2));var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);cam.position.set(0,0,12);
var N=260,M=120,pos=new Float32Array(N*M*3),col=new Float32Array(N*M*3),idx=[];
for(var i=0;i<N;i++)for(var j=0;j<M-1;j++){idx.push(i*M+j,i*M+j+1)}
var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(idx);
var mat=new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.85});var L=new THREE.LineSegments(g,mat);sc.add(L);
var ca=new THREE.Color(tones[0][1]),cb=new THREE.Color(tones[0][2]),tmp=new THREE.Color(),seed=[];for(i=0;i<N;i++)seed.push(Math.random());
function paint(k){ca.lerp(target[0],k);cb.lerp(target[1],k);for(var i=0;i<N;i++){tmp.copy(ca).lerp(cb,seed[i]*.8+.1);for(var j=0;j<M;j++){var o=(i*M+j)*3,s=.55+.45*Math.sin(j/M*3.14);col[o]=tmp.r*s;col[o+1]=tmp.g*s;col[o+2]=tmp.b*s}}g.attributes.color.needsUpdate=true}
var mx=0,my=0,t=0;addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function shape(){for(var i=0;i<N;i++){var u=i/N,ph=seed[i]*6.28;for(var j=0;j<M;j++){var v=j/(M-1),o=(i*M+j)*3;
 var x=-11+v*22,w=Math.sin(v*5+t+u*2.2)*1.1+Math.sin(v*11-t*1.4+ph)*.18;
 pos[o]=x;pos[o+1]=2.4-u*4.2+w*(.6+v*.6)+my*-1.5*v;pos[o+2]=Math.cos(v*4+t*.8+u*3)*1.6+mx*2*v}}g.attributes.position.needsUpdate=true}
function size(){var w=c.clientWidth,h=c.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();L.position.y=w<860?1.2:.6}
size();addEventListener('resize',size);paint(1);
function loop(){t+=.012;shape();paint(.06);r.render(sc,cam);if(!RM)requestAnimationFrame(loop)}loop();
})();
