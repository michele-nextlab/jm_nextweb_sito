/* Scena 3D di Jeunesse Beauty */
Scena({z:8,
env:["#fff8e8","#ffd58a","#c8690c"],
lampi:4,
init:function(k){
  const g=k.lathe([[.001,2.35],[.07,2.05],[.22,1.5],[.62,.7],[1.12,-.1],[1.28,-.75],[1.05,-1.4],[.55,-1.78],[.001,-1.88]],120),B=g.attributes.position.array.slice();
  const m=k.mesh(g,k.mat('#f08a12',{r:.04,cc:1,op:.82,dw:1,e:1.5}));const inn=k.mesh(g,k.mat('#ffd36a',{r:.2,op:.55,em:'#ff9a1a',ei:.35}),[0,-.2,0],.72);
  const b=k.inst(new k.T.SphereGeometry(1,20,14),k.mat('#fff6de',{r:.02,cc:1,op:.75,e:2}),26,(d,i,t)=>{const s=((i*.618)%1),y=((s+t*.05*(1+i%3*.4))%1);d.position.set(Math.sin(i*4+t*.4)*.55*(1-y*.55),-1.5+y*2.6,Math.cos(i*7)*.5*(1-y*.5)+.35);d.scale.setScalar(.03+(i%5)*.017)});
  const g2=k.mesh(new k.T.SphereGeometry(.28,40,30),k.mat('#f39a24',{r:.04,cc:1,op:.9,dw:1,e:1.6}),[-1.75,1.2,.2]),g3=k.mesh(new k.T.SphereGeometry(.17,40,30),k.mat('#f39a24',{r:.04,cc:1,op:.9,dw:1,e:1.6}),[1.7,1.6,-.3]);
  return (t,p)=>{const a=g.attributes.position;for(let i=0;i<a.count;i++){const y=B[i*3+1],w=1+Math.sin(y*2.2-t*1.8)*.035;a.setXYZ(i,B[i*3]*w,y+Math.sin(t*1.1)*.05,B[i*3+2]*w)}a.needsUpdate=true;g.computeVertexNormals();b.agg(t);k.root.rotation.z=p.x*-.18;k.root.rotation.y=t*.15;g2.position.y=1.2+Math.sin(t*.8)*.2;g3.position.y=1.6+Math.cos(t*.7)*.18}}});
