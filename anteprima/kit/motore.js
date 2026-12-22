/* Motore 3D condiviso: ogni sito definisce la propria scena in scena.js con Scena({...}). */
(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.NOISE='vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return -1.+2.*fract(sin(p)*43758.5453);}'+
'float n3(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(mix(dot(h3(i),f),dot(h3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h3(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),mix(mix(dot(h3(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h3(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}';
window.Scena=function(def){
 var c=document.getElementById('scena'),R=document.documentElement;
 if(!c||!window.THREE){R.classList.add('no-gl');return}
 var T=THREE,r;
 try{r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true})}catch(e){R.classList.add('no-gl');return}
 r.setPixelRatio(Math.min(devicePixelRatio||1,1.75));r.outputEncoding=T.sRGBEncoding;
 var sc=new T.Scene(),cam=new T.PerspectiveCamera(def.fov||35,1,.1,200),root=new T.Group();sc.add(root);
 function lin(x){return new T.Color(x).convertSRGBToLinear()}
 /* luce ambiente: uno studio con pannelli luminosi, usato per i riflessi */
 var e=def.env||['#ffffff','#d8d2cc','#6b625c'],es=new T.Scene();
 var cv=document.createElement('canvas');cv.width=4;cv.height=128;var x=cv.getContext('2d'),g=x.createLinearGradient(0,0,0,128);
 g.addColorStop(0,e[0]);g.addColorStop(.5,e[1]);g.addColorStop(1,e[2]);x.fillStyle=g;x.fillRect(0,0,4,128);
 var tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;
 es.add(new T.Mesh(new T.SphereGeometry(20,32,16),new T.MeshBasicMaterial({map:tx,side:T.BackSide})));
 [[-7,6,5,5,8],[8,3,4,3,9],[0,9,-2,10,3],[3,-6,7,6,1.5]].forEach(function(p){var m=new T.Mesh(new T.PlaneGeometry(p[3],p[4]),new T.MeshBasicMaterial({color:new T.Color(e[3]||'#ffffff').multiplyScalar(def.lampi||2.1),side:T.DoubleSide}));m.position.set(p[0],p[1],p[2]);m.lookAt(0,0,0);es.add(m)});
 var pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(es,.03).texture;
 var L=new T.DirectionalLight(0xffffff,def.luce==null?.62:def.luce);L.position.set(4,6,7);sc.add(L);sc.add(new T.AmbientLight(0xffffff,def.amb==null?.06:def.amb));
 var k={T:T,sc:sc,cam:cam,root:root,L:L,r:r,RM:RM,lin:lin,m:0,
  rnd:(function(s){return function(){s=(s*16807)%2147483647;return s/2147483647}})(def.seme||77),
  mat:function(col,o){o=o||{};var m=new T.MeshPhysicalMaterial({color:lin(col),roughness:o.r==null?.4:o.r,metalness:o.m||0,clearcoat:o.cc||0,clearcoatRoughness:.12,envMapIntensity:(o.e==null?1:o.e)*(def.forza||.8),side:o.due?T.DoubleSide:T.FrontSide});
   if(o.op!=null){m.transparent=true;m.opacity=o.op;m.depthWrite=!!o.dw}if(o.em){m.emissive=lin(o.em);m.emissiveIntensity=o.ei||1}if(o.flat)m.flatShading=true;return m},
  mesh:function(geo,mat,p,s,par){var m=new T.Mesh(geo,mat);if(p)m.position.set(p[0],p[1],p[2]);if(s!=null){if(s.length)m.scale.set(s[0],s[1],s[2]);else m.scale.setScalar(s)}(par||root).add(m);return m},
  lathe:function(p,seg){return new T.LatheGeometry(new T.SplineCurve(p.map(function(a){return new T.Vector2(a[0],a[1])})).getPoints(80).map(function(v){v.x=Math.max(v.x,.0001);return v}),seg||96)},
  latheL:function(p,seg){return new T.LatheGeometry(p.map(function(a){return new T.Vector2(a[0],a[1])}),seg||96)},
  tubo:function(pts,rad,n,chiuso,rs){return new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(function(p){return new T.Vector3(p[0],p[1],p[2])}),!!chiuso),n||200,rad,rs||16,!!chiuso)},
  curva:function(f,rad,n,chiuso,rs){var P=[],i,q=n||120;for(i=0;i<(chiuso?q:q+1);i++)P.push(f(i/q));return k.tubo(P,rad,q*2,chiuso,rs)},
  /* petalo o foglia: w larghezza, h lunghezza, c curvatura, pc conca, punta 0-1 */
  petalo:function(w,h,cu,co,pu,onda){var g=new T.PlaneGeometry(1,1,14,24),a=g.attributes.position;for(var i=0;i<a.count;i++){var u=a.getX(i)*2,v=a.getY(i)+.5;
    var pr=Math.pow(Math.sin(Math.PI*Math.pow(v*.94+.03,pu||.7)),.75);var X=u*w*.5*pr,Y=v*h;
    var Z=cu*v*v*h+co*u*u*pr*w+(onda||0)*Math.sin(u*7+v*9)*v*.06;a.setXYZ(i,X,Y,Z)}g.computeVertexNormals();return g},
  punti:function(n,f,col,size,o){o=o||{};var g=new T.BufferGeometry(),p=new Float32Array(n*3);for(var i=0;i<n;i++){var q=f(i,i/n);p[i*3]=q[0];p[i*3+1]=q[1];p[i*3+2]=q[2]}
    g.setAttribute('position',new T.BufferAttribute(p,3));var cc=document.createElement('canvas');cc.width=cc.height=64;var y=cc.getContext('2d'),q2=y.createRadialGradient(32,32,0,32,32,32);
    q2.addColorStop(0,'rgba(255,255,255,1)');q2.addColorStop(o.duro?.8:.3,'rgba(255,255,255,'+(o.duro?1:.55)+')');q2.addColorStop(1,'rgba(255,255,255,0)');y.fillStyle=q2;y.fillRect(0,0,64,64);
    var m=new T.Points(g,new T.PointsMaterial({color:lin(col),size:size,map:new T.CanvasTexture(cc),transparent:true,opacity:o.op==null?1:o.op,depthWrite:false,blending:o.add?T.AdditiveBlending:T.NormalBlending}));(o.par||root).add(m);return m},
  shader:function(geo,vs,fs,u,o){u=u||{};u.t=u.t||{value:0};var m=new T.ShaderMaterial(Object.assign({uniforms:u,vertexShader:NOISE+'uniform float t;varying vec2 vU;varying vec3 vP;varying vec3 vN;varying vec3 vW;'+vs,
    fragmentShader:NOISE+'uniform float t;varying vec2 vU;varying vec3 vP;varying vec3 vN;varying vec3 vW;'+fs},o||{}));var q=new T.Mesh(geo,m);root.add(q);k.sh.push(u);return q},
  u:function(h){return {value:new T.Color(h)}},sh:[],
  inst:function(geo,mat,n,f){var m=new T.InstancedMesh(geo,mat,n),d=new T.Object3D();m.d=d;m.agg=function(t){for(var i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f(d,i,t||0);d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.instanceMatrix.needsUpdate=true};m.agg(0);m.frustumCulled=false;root.add(m);return m}
 };
 k.VS='void main(){vU=uv;vP=position;vN=normalize(normalMatrix*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
 var tick;try{tick=def.init(k)||function(){}}catch(err){R.classList.add('no-gl');console.error(err);return}
 var base=root.position.clone(),ox=0,oy=0,os=1;
 function size(){var w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;r.setSize(w,h,false);var a=w/h,mob=innerWidth<860;k.m=mob?1:0;cam.aspect=a;
  var of=mob?(def.offM||[0,0,1]):(def.off||[0,0,1]);ox=of[0];oy=of[1];os=of[2]||1;
  var z=def.z||9;if(!def.fisso&&a<(def.amin||1))z*=(def.amin||1)/a;
  cam.position.set(def.cam?def.cam[0]:0,def.cam?def.cam[1]:0,def.cam?def.cam[2]*(def.fisso?1:z/(def.z||9)):z);cam.lookAt(def.guarda?new T.Vector3(def.guarda[0],def.guarda[1],def.guarda[2]):new T.Vector3(0,0,0));cam.updateProjectionMatrix()}
 size();
 var mx=0,my=0,gx=0,gy=0,t=0,last=0,vis=true,run=false;
 addEventListener('pointermove',function(ev){gx=ev.clientX/innerWidth-.5;gy=ev.clientY/innerHeight-.5},{passive:true});
 function frame(now){var dt=Math.min((now-last)/1000||.016,.05);last=now;t+=dt;mx+=(gx-mx)*.05;my+=(gy-my)*.05;var s=Math.min(scrollY/innerHeight,1.2);
  k.sh.forEach(function(u){u.t.value=t});root.position.set(base.x+ox,base.y+oy,base.z);root.scale.setScalar(os);
  tick(t,{x:mx,y:my,s:s,dt:dt});r.render(sc,cam);if(vis&&!RM&&!document.hidden)requestAnimationFrame(frame);else run=false}
 function go(){if(!run){run=true;last=performance.now();requestAnimationFrame(frame)}}
 if(RM){t=def.fermo||4;run=false}
 go();R.classList.add('gl');
 addEventListener('resize',function(){size();go()});
 if('IntersectionObserver'in window)new IntersectionObserver(function(v){vis=v[0].isIntersecting;if(vis&&!RM)go()}).observe(c);
 document.addEventListener('visibilitychange',function(){if(!document.hidden&&!RM)go()});
 k.ridisegna=go;
};
})();
