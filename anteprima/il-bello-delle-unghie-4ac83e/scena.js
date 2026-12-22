/* Scena 3D di Il Bello Delle Unghie */
Scena({z:8.6,
env:["#ffffff","#fff0db","#d86a3a"],
init:function(k){
  const sk=['#f2c3a0','#c98a62','#8a5637','#f2c3a0','#c98a62'],nc=['#d1392f','#ffffff','#ffd23f','#1f8a7a','#b04fd0'],F=[];
  const fg=k.lathe([[.001,1.62],[.2,1.58],[.4,1.38],[.47,1],[.45,.2],[.48,-.3],[.45,-1.2],[.47,-3.6]],60);const ng=new k.T.SphereGeometry(1,48,32),a=ng.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);z=z>0?z*.13:z*.05;const Y=y>0?y*1.05:y*.55;a.setXYZ(i,x*.33*(1-Math.max(y,0)*.2),Y,z-x*x*.16)}ng.computeVertexNormals();
  [[-1.75,-.75,.2,.42],[-.9,.2,0,.17],[.02,.55,.15,0],[.93,.25,0,-.16],[1.72,-.5,-.1,-.36]].forEach((q,i)=>{const h=new k.T.Group();h.position.set(q[0],q[1]-.1,q[2]);h.rotation.z=q[3];k.root.add(h);k.mesh(fg,k.mat(sk[i],{r:.65}),null,null,h);const n=k.mesh(ng,k.mat(nc[i],{r:.06,cc:1,e:1.2}),[0,1.28,.4],null,h);n.rotation.x=-.16;[-.05,.05].forEach(d=>{const w=k.mesh(k.curva(u=>[(u-.5)*.5,d*1.2,.455-Math.pow(u-.5,2)*.5],.012,14,false,6),k.mat('#5a2f1c',{r:.9,op:.35}),[0,-.1,0],null,h)});h.b=q;F.push(h)});
  k.punti(14,i=>[Math.sin(i*4.1)*2.6,1.9+Math.sin(i*2.3)*.9,-.6],'#ffffff',.3,{duro:1,op:.9});
  return (t,p)=>F.forEach((h,i)=>{const w=Math.sin(t*1.4-i*.55);h.position.y=h.b[1]-.1+w*.14;h.rotation.x=.1+w*.08+p.y*.3;h.rotation.y=p.x*.8+Math.sin(t*.5+i)*.12})}});
