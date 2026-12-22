/* Scena 3D di Estetique Natural Beauty And More */
Scena({z:8.5,
env:["#fffef0","#dfe8b0","#61731f"],
init:function(k){
  const A=k.curva(u=>[Math.sin(u*2.2)*.5-.2,-2.7+u*5,Math.cos(u*3)*.2],.05,60);const st=new k.T.Group();k.root.add(st);st.add(k.mesh(A,k.mat('#6c5a2b',{r:.6}),null,null,st));const L=[],g=k.petalo(.72,1.55,.22,.28,.85);
  for(let i=0;i<15;i++){const u=.1+i/15*.9,h=new k.T.Group();h.position.set(Math.sin(u*2.2)*.5-.2,-2.7+u*5,Math.cos(u*3)*.2);const s=i%2?1:-1,m=k.mesh(g,k.mat(['#7f9a2a','#95ad3c','#5f7a1c'][i%3],{r:.42,due:1,cc:.35}),[0,0,0],1.15-u*.5,h);h.rotation.set(.3*(i%3-1),i*.7,s*(1.15-u*.55));st.add(h);L.push(h)}
  const O=[];for(let i=0;i<7;i++)O.push(k.mesh(new k.T.SphereGeometry(.24,32,24),k.mat('#394611',{r:.18,cc:.9}),[Math.sin(i*2.1)*.75-.1,-1.6+i*.55,.45+Math.cos(i)*.35],[1,1.3,1]));
  return (t,p)=>{st.rotation.y=Math.sin(t*.25)*.35+p.x*.8;st.rotation.z=.08+Math.sin(t*.5)*.03;L.forEach((h,i)=>h.children[0].rotation.x=Math.sin(t*.9+i)*.09);O.forEach((o,i)=>o.position.x+=Math.sin(t+i)*.0008)}}});
