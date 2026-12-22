/* Scena 3D di Punto Abbronzatura */
Scena({z:9,
off:[2.2,-0.55,1],
offM:[0,0.05,0.74],
env:["#fff6dc","#ffbf3a","#e0460a"],
lampi:3,
init:function(k){
  const s=k.mesh(new k.T.SphereGeometry(1.75,96,64),k.mat('#ff4a12',{r:.12,cc:1}));const D=k.inst(new k.T.SphereGeometry(1,20,14),k.mat('#ff4a12',{r:.2,cc:1}),340,(d,i,t)=>{const y=1-(i+.5)/340*2,r=Math.sqrt(1-y*y),a=i*2.39996,w=2.25+.32*Math.sin(t*1.1+y*4+a*.5);d.position.set(Math.cos(a)*r*w,y*w,Math.sin(a)*r*w);d.scale.setScalar(.045+.025*Math.sin(t*1.1+y*4+a*.5))});
  return (t,p)=>{D.agg(t);D.rotation.y=t*.12+p.x*.6;D.rotation.x=.3+p.y*.4;s.scale.setScalar(1+Math.sin(t*1.1)*.02);k.root.scale.multiplyScalar(1+p.s*.5)}}});
