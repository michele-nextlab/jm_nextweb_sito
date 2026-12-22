/* Scena 3D di Monica Studio di Estetica */
Scena({z:8.8,
amin:0.8,
env:["#ffffff","#cfdbe9","#476a94"],
init:function(k){
  const R=[];for(let i=0;i<30;i++){const y=-2.55+i*.176,a=i/29,r=.62+.42*Math.sin(a*3.1416*1.6+.4)+.18*Math.sin(a*9);R.push(k.mesh(new k.T.TorusGeometry(r,.075,20,90),k.mat(i===29?'#e0b15a':new k.T.Color('#dfe8f2').lerp(new k.T.Color('#2f527e'),1-a).getStyle(),{r:.24,cc:.8,m:i===29?.6:0}),[0,y,0]));R[i].rotation.x=1.5708;R[i].y=y}
  return (t,p)=>{R.forEach((m,i)=>{const w=t*.6-i*.13;m.position.x=Math.sin(w)*.17;m.position.z=Math.cos(w)*.17;m.rotation.x=1.5708+Math.sin(w)*.09;m.position.y=m.y*(1+p.s*.4)});k.root.rotation.x=.24+p.y*.3;k.root.rotation.z=p.x*.2}}});
