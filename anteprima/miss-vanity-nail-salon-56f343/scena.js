/* Scena 3D di Miss Vanity Nail Salon */
Scena({z:9.5,
env:["#ffffff","#ffd9e6","#ff5c98"],
lampi:4,
init:function(k){
  const N=()=>{const g=new k.T.SphereGeometry(1,48,32),a=g.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);z=z>0?z*.42-x*x*.3:-.12-x*x*.3;a.setXYZ(i,x*.62*(1-Math.max(y,0)*.28),y*1.45,z)}g.computeVertexNormals();return g};
  const g=N(),M=k.mat('#e0115f',{r:.08,cc:1}),V=[['#fff0f5',-1.15,1.45,.3,-.4],['x',.5,.35,.8,.15],['#4b0724',1.75,-.95,.1,.45],['#ffd23f',-1,-1.35,.4,-.15],['x',2.1,1.65,-.8,.7],['#ff6a55',-2.2,.1,-.6,-.7],['#a98be0',.45,-2.35,-.5,.2]].map(v=>{const m=k.mesh(g,v[0]==='x'?M:k.mat(v[0],{r:.08,cc:1}),[v[1],v[2],v[3]],.86);m.b=v;return m});
  addEventListener('tinta',e=>{M.color.copy(k.lin(e.detail));k.ridisegna()});
  return (t,p)=>V.forEach((m,i)=>{m.rotation.set(-.15+Math.sin(t*.6+i)*.2+p.y*.6,Math.sin(t*.5+i*2)*.4+p.x*.9,m.b[4]+Math.sin(t*.4+i)*.08);m.position.y=m.b[2]+Math.sin(t*.7+i*1.7)*.12+p.s*(i%3)*.8})}});
