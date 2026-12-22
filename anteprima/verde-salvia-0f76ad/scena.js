/* Scena 3D di Verde Salvia */
Scena({z:8.6,
env:["#fffdf0","#e6ecd8","#5b7d62"],
init:function(k){
  const s=k.mesh(new k.T.SphereGeometry(1.25,60,44),k.mat('#ffb547',{r:.6,em:'#ff9226',ei:.35}),[.95,1.35,-2.1]);const P=new k.T.Group();k.root.add(P);const g=k.petalo(1.02,2.2,.32,.32,.92),b=g.attributes.position;for(let i=0;i<b.count;i++){const x=b.getX(i),y=b.getY(i);b.setZ(i,b.getZ(i)+.035*Math.sin(y*13+Math.abs(x)*9)*Math.min(1,Math.abs(x)*6)-.05*Math.exp(-x*x*900))}g.computeVertexNormals();const C=['#93ad92','#7d9b80','#a9bfa4','#6b8b70'],L=[];
  k.mesh(k.curva(u=>[Math.sin(u*2)*.12,-2.9+u*4.4,0],.06,40,false,12),k.mat('#7f8f6a',{r:.8}),null,null,P);for(let i=0;i<14;i++){const u=i/13,l=Math.floor(i/2)/6,h=new k.T.Group();h.position.set(Math.sin(l*2)*.12,-2.3+l*3.75,0);h.rotation.y=(i%2)*3.1416+Math.floor(i/2)*1.35;P.add(h);const m=k.mesh(g,k.mat(C[i%4],{r:.82,due:1}),[0,0,.05],1.02-l*.55,h);m.rotation.x=1.05-l*.55;L.push([m,m.rotation.x,i])}
  const f=k.inst(new k.T.SphereGeometry(.085,14,10),k.mat('#8d7cc9',{r:.6}),22,(d,i)=>{const u=i/22,a=i*2.4;d.position.set(.1+Math.cos(a)*.17*(1-u*.6),1.45+u*1.15,Math.sin(a)*.17*(1-u*.6));d.scale.set(1,1.5,1)});P.add(f);k.mesh(k.curva(u=>[.1,1.3+u*1.3,0],.03,10,false,8),k.mat('#7f8f6a',{r:.8}),null,null,P);
  return (t,p)=>{P.rotation.y=.3+Math.sin(t*.25)*.35+p.x*.9;P.rotation.z=Math.sin(t*.45)*.04;L.forEach(q=>q[0].rotation.x=q[1]+Math.sin(t*.8+q[2])*.04);s.position.y=1.35+Math.sin(t*.3)*.12+p.s*1.2;k.root.position.y=-.05}}});
