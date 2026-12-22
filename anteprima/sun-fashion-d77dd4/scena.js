/* Scena 3D di Sun Fashion */
Scena({z:8.6,
env:["#fffbe8","#ffd98a","#d9486a"],
init:function(k){
  const C=['#b8265a','#e2453c','#f47a2a','#ffae2b','#fff0c9'],A=[];C.forEach((c,i)=>{const r=2.5-i*.42,m=k.mesh(k.curva(u=>{const a=u*3.1416;return [Math.cos(a)*r,Math.sin(a)*r,0]},.21,90,false,24),k.mat(c,{r:.35,cc:.5}));A.push(m);k.mesh(new k.T.CylinderGeometry(.21,.21,3.2,30),k.mat(c,{r:.35,cc:.5}),[-r,-1.6,0],null,m);k.mesh(k.curva(u=>{const a=u*1.5708;return [r+(1-Math.cos(a))*1.2,-Math.sin(a)*1.2,0]},.21,40,false,24),k.mat(c,{r:.35,cc:.5}),null,null,m)});
  const s=k.mesh(new k.T.SphereGeometry(.42,40,30),k.mat('#ffcf3d',{r:.3,cc:.8}),[0,.12,.1]);k.root.position.set(-.35,-.35,0);
  return (t,p)=>{A.forEach((m,i)=>{m.position.z=Math.sin(t*.9-i*.55)*.4+i*.1;m.rotation.y=p.x*.5});s.position.y=.15+Math.abs(Math.sin(t*1.1))*.35;k.root.rotation.y=Math.sin(t*.3)*.25+p.x*.4;k.root.rotation.x=p.y*.2}}});
