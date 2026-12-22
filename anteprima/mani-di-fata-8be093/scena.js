/* Scena 3D di Mani di Fata */
Scena({z:8.6,
env:["#ffffff","#dcd6ff","#6a4b9c"],
init:function(k){
  const W=[],Q=(x,y,z,s,c1,c2)=>{const b=new k.T.Group();b.position.set(x,y,z);b.scale.setScalar(s);k.root.add(b);b.b=[x,y,z];b.w=[];[-1,1].forEach(d=>{const h=new k.T.Group();b.add(h);const u=k.mesh(k.petalo(1.25,1.75,.18,.08,.95),k.mat(c1,{r:.3,due:1,cc:.7,op:.94,dw:1}),null,null,h),l=k.mesh(k.petalo(1,1.2,.15,.08,.9),k.mat(c2,{r:.3,due:1,cc:.7,op:.94,dw:1}),[0,0,-.02],null,h);u.rotation.z=-d*.95;l.rotation.z=-d*2.15;const o=k.mesh(new k.T.SphereGeometry(.15,20,14),k.mat('#ffffff',{r:.3}),[d*.95,.72,.16],[1,1,.2],h);b.w.push([h,d])});k.mesh(new k.T.SphereGeometry(.1,20,16),k.mat('#2a2a5c',{r:.4}),[0,-.1,.05],[.9,5.2,.9],b);[-1,1].forEach(d=>k.mesh(k.curva(u=>[d*(u*.35+u*u*.12),.4+u*.6,.05],.018,20,false,6),k.mat('#2a2a5c',{r:.4}),null,null,b));W.push(b)};
  Q(.1,.35,.4,1.02,'#8d5fd0','#f08fb4');Q(-1.25,-1.75,-.4,.5,'#5f8fe8','#b7d7ff');Q(1.35,2.1,-.8,.42,'#f7b84a','#ffe3a0');
  const S=k.punti(150,(i,u)=>{const a=u*13;return [Math.cos(a)*(1.9-u*.7)+(k.rnd()-.5)*.35,-2.9+u*5.8,Math.sin(a)*1.1+(k.rnd()-.5)*.35]},'#fff6c9',.17,{add:1,op:.95});
  return (t,p)=>{W.forEach((b,i)=>{const f=.35+.4*Math.sin(t*(1.5+i*.5)+i);b.w.forEach(q=>q[0].rotation.y=-q[1]*f);b.position.set(b.b[0]+Math.sin(t*.5+i*2)*.14,b.b[1]+Math.sin(t*.8+i)*.12+p.s*(i+1)*.8,b.b[2]);b.rotation.set(-.15,p.x*.8,[-.3,.45,-.5][i]+Math.sin(t*.4+i)*.08)});S.rotation.y=t*.2}}});
