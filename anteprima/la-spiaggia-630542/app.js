(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var D=[{n:'Estetica',c:['#0b3b4a','#5fb7aa'],t:'Viso, mani e corpo, con calma e senza fretta.',l:[['Pulizia del viso','60 min'],['Manicure e semipermanente','40 min'],['Pedicure','50 min'],['Epilazione','da 15 min']]},
{n:'Solarium',c:['#7a3b1c','#f0a36e'],t:'Un po\' di colore anche d\'inverno, con le pause giuste.',l:[['Doccia solare','12 min'],['Lettino','15 min'],['Viso','10 min']]},
{n:'Parrucchiere',c:['#3d2a4f','#f08a7e'],t:'Taglio, colore e piega mentre aspetti l\'amica in estetica.',l:[['Taglio e piega','45 min'],['Colore','90 min'],['Piega','40 min']]}];
var picked=0,cur=0,tabs=document.getElementById('tabs'),dept=document.getElementById('dept'),target=null;
function show(i){cur=i;tabs.querySelectorAll('.tab').forEach(function(b,k){b.classList.toggle('act',k===i);b.setAttribute('aria-selected',k===i)});
 dept.querySelector('.big').textContent=D[i].t;var ul=dept.querySelector('ul');ul.textContent='';
 D[i].l.forEach(function(x){var li=document.createElement('li');li.textContent=x[0];var s=document.createElement('span');s.textContent=x[1];li.appendChild(s);ul.appendChild(li)});
 target=D[i].c;if(window._seaColor)window._seaColor(target)}
D.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.className='tab';b.setAttribute('role','tab');b.textContent=d.n;b.onclick=function(){picked=1;show(i)};tabs.appendChild(b)});
/* mare 3D */
var c=document.getElementById('sea'),r;try{r=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true})}catch(e){show(0);return}
r.setPixelRatio(Math.min(devicePixelRatio,2));var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,200);cam.position.set(0,3.2,12);cam.lookAt(0,0,-6);
var U={t:{value:0},a:{value:new THREE.Color('#0b3b4a')},b:{value:new THREE.Color('#5fb7aa')}};
var geo=new THREE.PlaneGeometry(60,40,220,140);geo.rotateX(-Math.PI/2);
var mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,
 vertexShader:'uniform float t;varying float h;varying float dz;void main(){vec3 p=position;'+
 'h=sin(p.x*.35+t*.9)*.45+sin(p.z*.5-t*1.2+p.x*.1)*.35+sin((p.x+p.z)*1.1+t*1.7)*.08;p.y+=h;dz=p.z;'+
 'gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
 fragmentShader:'uniform vec3 a;uniform vec3 b;varying float h;varying float dz;void main(){vec3 col=mix(a,b,smoothstep(-.6,.7,h));'+
 'col=mix(col,vec3(1.),smoothstep(.62,.8,h)*.7);float fade=smoothstep(-20.,-4.,dz)*.85+.15;gl_FragColor=vec4(col,fade*smoothstep(8.,2.,dz));}'});
var m=new THREE.Mesh(geo,mat);m.position.y=-2.4;sc.add(m);
var ca=new THREE.Color(),cb=new THREE.Color();window._seaColor=function(t){ca.set(t[0]);cb.set(t[1]);if(RM){U.a.value.copy(ca);U.b.value.copy(cb);r.render(sc,cam)}};
function size(){var w=c.clientWidth,h=c.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<860?60:45;cam.updateProjectionMatrix();m.position.y=-2.4-Math.max(0,(900-h)/90)}
size();addEventListener('resize',size);show(0);U.a.value.copy(ca);U.b.value.copy(cb);
if(!RM)setInterval(function(){if(!picked&&scrollY<innerHeight*.5){var n=(cur+1)%3;cur=n;window._seaColor(D[n].c)}},5000);
var mx=0;addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5});
function loop(){U.t.value+=.016;U.a.value.lerp(ca,.04);U.b.value.lerp(cb,.04);cam.position.x+=(mx*2-cam.position.x)*.03;cam.lookAt(0,0,-6);r.render(sc,cam);if(!RM)requestAnimationFrame(loop)}loop();
})();
