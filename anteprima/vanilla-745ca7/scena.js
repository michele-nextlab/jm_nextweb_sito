/* Scena 3D di Vanilla */
Scena({z:8.4,
env:["#ffffff","#fff1c9","#d9a94e"],
init:function(k){
  const g=k.curva(u=>{const a=u*31,r=1.55*(1-u)+.02;return [Math.cos(a)*r,-1.15+u*3+.0,Math.sin(a)*r]},.5,240,false,24);const pp=g.attributes.position;const c=k.mesh(g,k.mat('#fff6dc',{r:.32,cc:.45}));
  const m=k.mat('#4a2c1a',{r:.4,cc:.4});const P=[];[[-1.45,-.6,1.2,.42],[-1.7,-.9,.8,.62]].forEach((q,i)=>P.push(k.mesh(k.curva(u=>[Math.sin(u*2.6)*.35,-1.9+u*3.8,Math.sin(u*3)*.15],.085,40,false,12),m,[q[0],q[1]+.3,q[2]],1).rotateZ(q[3])));
  const f=new k.T.Group();f.position.set(1.25,-.75,1.45);f.scale.setScalar(.95);k.root.add(f);for(let i=0;i<5;i++){const l=k.mesh(k.petalo(.42,1.15,.35,.3,.75),k.mat('#ffe27a',{r:.45,due:1}),null,null,f);l.rotation.z=i*1.2566;l.rotateX(.35)}const t2=k.mesh(k.lathe([[.1,0],[.2,.3],[.42,.62],[.5,.66]],50),k.mat('#ffc93c',{r:.4,due:1}),[0,0,.05],.8,f);t2.rotation.x=1.5708;
  const D=k.inst(new k.T.SphereGeometry(1,12,8),k.mat('#3a2114',{r:.5}),60,(d,i)=>{const u=i/60*.85,a=u*31+i*2.1,r=1.55*(1-u)+.5;d.position.set(Math.cos(a)*r*.98,-1.15+u*3+.16*Math.sin(i*3),Math.sin(a)*r*.98);d.scale.setScalar(.03)});
  k.root.position.set(0,-.35,0);return (t,p)=>{c.rotation.y=D.rotation.y=t*.25;f.rotation.set(p.y*.6,-.3+p.x*.8,Math.sin(t*.5)*.15);k.root.rotation.x=.18+p.y*.2;k.root.rotation.z=Math.sin(t*.4)*.04}}});
