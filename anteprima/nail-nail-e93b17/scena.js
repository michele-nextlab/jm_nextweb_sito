/* Scena 3D di Nail Nail */
Scena({z:9,
off:[2.5,0,1],
offM:[0,-0.25,0.8],
env:["#ffffff","#e6dcff","#6d43e0"],
lampi:3.4,
init:function(k){
  const ng=new k.T.SphereGeometry(1,40,28),a=ng.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);z=z>0?z*.3-x*x*.24:-.09-x*x*.24;a.setXYZ(i,x*.52*(1-Math.max(y,0)*.12),y*1.18,z)}ng.computeVertexNormals();const C=['#e8ff5a','#ff5a8a','#23104f','#ffffff','#ff9a3d','#5ad1ff'],n=14,L=[];
  for(let i=0;i<n;i++){const h=new k.T.Group();k.root.add(h);[0,1].forEach(j=>{const m=k.mesh(ng,k.mat(C[(i+j*3)%6],{r:.07,cc:1,e:1.1}),[0,0,j?-.34:.34],.72,h);m.rotation.y=j?3.1416:0});L.push(h)}
  return (t,p)=>L.forEach((h,i)=>{const u=((i/n+t*.022)%1),x=(u-.5)*13;if(k.m)h.position.set(x,Math.sin(u*9.4+t*.3)*.95,Math.cos(u*9.4)*1.1);else h.position.set(Math.sin(u*9.4+t*.3)*1.15,u*7.5-5.4,Math.cos(u*9.4)*1.3);h.scale.setScalar(k.m?1:Math.min(1,(1-u)*4));h.rotation.set(.1+p.y*.5,t*.55+i*.7+p.x,Math.sin(u*9.4+1)*.45)})}});
