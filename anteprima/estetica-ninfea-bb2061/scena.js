/* Scena 3D di Estetica Ninfea */
Scena({z:8.4,
cam:[0,3.1,7.2],
guarda:[0,0.35,0],
off:[0,0.5,1.05],
offM:[0,0.4,1.05],
env:["#ffffff","#e6efe2","#8fb0a0"],
init:function(k){
  const f=new k.T.Group();k.root.add(f);const P=[];[[7,.5,1.25,'#fbe3ea'],[9,.95,1.6,'#f3b9cb'],[11,1.3,1.9,'#e58aa9'],[12,1.62,2.05,'#d96a90']].forEach((r,j)=>{const g=k.petalo(.72+j*.08,r[2],.28,.5,.72);for(let i=0;i<r[0];i++){const h=new k.T.Group(),m=k.mesh(g,k.mat(r[3],{r:.42,due:1,cc:.25}),[0,0,.12+j*.05],null,h);h.rotation.y=i/r[0]*6.283+j*.35;m.rotation.x=.25+j*.36;f.add(h);P.push([m,r[1],j])}});
  const st=k.inst(new k.T.SphereGeometry(.05,8,8),k.mat('#f2b632',{r:.4}),70,(d,i)=>{const a=i*2.4,q=Math.sqrt(i/70)*.32;d.position.set(Math.cos(a)*q,.35+.1*Math.cos(q*5),Math.sin(a)*q);d.scale.set(.8,2.2,.8)});f.add(st);
  const L=(x,z,s,r)=>{const sh=new k.T.Shape();sh.moveTo(0,0);sh.absarc(0,0,1,.22,6.06,false);sh.lineTo(0,0);const m=k.mesh(new k.T.ShapeGeometry(sh,60),k.mat('#3f7a5b',{r:.35,cc:.5,due:1}),[x,-.28,z],s);m.rotation.set(-1.57,0,r);return m};const F=[L(-2.6,.4,1.25,1),L(2.7,-.3,1.45,3.4),L(1.5,1.9,.75,5),L(-1.5,-1.9,1,2),L(-4.6,-1.2,.9,4),L(4.9,1.1,.8,.4)];
  const w=k.shader(new k.T.PlaneGeometry(30,20,1,1),k.VS,'void main(){float d=length(vP.xy);float r=sin(d*7.-t*1.4)*exp(-d*.42);float n=n3(vec3(vP.xy*.8,t*.15));gl_FragColor=vec4(mix(vec3(.55,.72,.66),vec3(.86,.93,.88),.5+r*.4+n*.4),smoothstep(4.4,1.2,d)*.8);}',{}, {transparent:true,depthWrite:false});w.rotation.x=-1.57;w.position.y=-.34;
  return (t,p)=>{const o=Math.min(1,t/3.2),e=1-Math.pow(1-o,3);P.forEach(q=>{q[0].rotation.x=.08+(q[1]-.08)*e*(1-.12*Math.sin(t*.5))*(1-p.s*.45)});f.rotation.y=t*.05+p.x*.6;f.position.y=Math.sin(t*.7)*.05;F.forEach((l,i)=>l.position.y=-.28+Math.sin(t*.7+i)*.025)}}});
