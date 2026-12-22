/* Scena 3D di SoleVip */
Scena({z:7.6,
amin:1.5,
off:[0,0.35,1],
offM:[0,0.2,1.1],
env:["#ffe7cf","#ff9a5a","#2a3f8a"],
lampi:3,
forza:1,
init:function(k){
  const G=new k.T.Group();k.root.add(G);const sh=new k.T.Shape();sh.moveTo(-1.15,.55);sh.bezierCurveTo(-.4,.78,.6,.78,1.1,.5);sh.bezierCurveTo(1.25,-.2,.75,-.95,-.05,-.92);sh.bezierCurveTo(-.95,-.9,-1.35,-.1,-1.15,.55);const L=new k.T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:6,curveSegments:40});
  const fr=k.mat('#fff6ea',{r:.2,cc:1}),ln=k.mat('#1c2b56',{r:.04,m:.55,cc:1,e:1.5});[-1,1].forEach(s=>{const h=new k.T.Group();h.position.set(s*1.42,0,0);h.scale.x=-s;h.rotation.y=-s*-.08;G.add(h);const f=k.mesh(L,fr,[0,0,-.08],[1.13,1.16,1.6],h);k.mesh(L,ln,[0,0,.06],1,h);k.mesh(k.curva(u=>[-1.25+u*-.12-(u>.9?.05:0),.42-Math.max(0,u-.65)*1.3,-.05-u*3],.09,40,false,12),fr,null,null,h)});[f=>f].length;k.mesh(k.curva(u=>[-.42+u*.84,.32+Math.sin(u*3.14)*.14,.05],.1,20,false,14),fr,null,null,G);
  const sun=k.mesh(new k.T.SphereGeometry(1.7,60,40),k.mat('#ffc83d',{r:.6,em:'#ff9d1f',ei:.4}),[0,.4,-4.6]);const cr=k.inst(new k.T.SphereGeometry(1,24,18),k.mat('#ffc83d',{r:.4,cc:.6}),14,(d,i,t)=>{d.position.set(-6.5+i,Math.sin(i*2.3)*1.7+Math.sin(t*.6+i)*.1,-2.5-(i%3));d.scale.setScalar(.09+(i%4)*.05)});
  return (t,p)=>{G.rotation.set(.1+p.y*.4+Math.sin(t*.6)*.04,Math.sin(t*.4)*.35+p.x*1.1,Math.sin(t*.5)*.05);cr.agg(t);sun.scale.setScalar(1+Math.sin(t)*.02)}}});
