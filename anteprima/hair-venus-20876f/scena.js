/* Scena 3D di Hair Venus */
Scena({z:9,
off:[0,-0.2,1.15],
offM:[0,-0.6,1],
env:["#ffffff","#d9f1ea","#ef9a86"],
init:function(k){
  const g=new k.T.PlaneGeometry(1,1,140,40),a=g.attributes.position,n=13;for(let i=0;i<a.count;i++){const u=a.getX(i)+.5,v=a.getY(i)+.5,th=(u-.5)*2.65,R=.12+v*2.7*(1-.1*Math.pow(Math.abs(u-.5)*2,3)),rib=Math.abs(Math.sin(u*n*3.1416)),r2=R*(1+.035*rib*v);a.setXYZ(i,Math.sin(th)*r2,Math.cos(th)*r2-.9,Math.sin(v*3.1416*.55)*.75+rib*.13*v-v*v*.5)}g.computeVertexNormals();
  const s=k.mesh(g,k.mat('#f4b3a0',{r:.28,cc:.7,due:1}),[0,-.3,-.9]);const P=k.mesh(new k.T.SphereGeometry(.42,48,32),k.mat('#fff5ec',{r:.12,cc:1,e:1.4}),[0,-.75,.5]);
  const W=[];for(let j=0;j<16;j++){const c=new k.T.Color('#8a2f1a').lerp(new k.T.Color('#f0a24c'),(j*.37)%1),gg=new k.T.PlaneGeometry(18,.16,160,2);W.push(k.mesh(gg,new k.T.MeshPhysicalMaterial({color:c.convertSRGBToLinear(),roughness:.3,clearcoat:.5,side:k.T.DoubleSide}),[0,0,0]))}
  return (t,p)=>{W.forEach((m,j)=>{const b=m.geometry.attributes.position;for(let i=0;i<b.count;i++){const u=(i%161)/160,x=(u-.5)*18,r=(Math.floor(i/161)/2-.5)*.2;b.setXYZ(i,x,-1.55-j*.075+Math.sin(x*.8+t*.7+j*.09)*.3+Math.sin(x*1.7-t*.4+j*.15)*.1+r,1+j*.05+Math.cos(x*.8+t*.7+j*.2)*.3-r*.8)}b.needsUpdate=true;m.geometry.computeVertexNormals()});
   s.rotation.x=-.08+Math.sin(t*.5)*.05;s.rotation.y=p.x*.5;P.position.y=-.62+Math.sin(t*.8)*.07;k.root.position.y+=p.s*.8}}});
