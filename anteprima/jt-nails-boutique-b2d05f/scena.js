/* Scena 3D di JT Nails Boutique */
Scena({z:9,
amin:1.75,
env:["#ffffff","#ffe1d9","#c05a6d"],
lampi:3,
init:function(k){
  const Bo=(c,x,y,z,s,ty)=>{const h=new k.T.Group();h.position.set(x,y,z);h.scale.setScalar(s);k.root.add(h);const pr=ty===0?[[.001,-.7],[.55,-.7],[.62,-.6],[.62,.05],[.5,.25],[.22,.36],[.2,.46]]:ty===1?[[.001,-.62],[.5,-.62],[.72,-.3],[.72,0],[.5,.3],[.22,.38],[.2,.46]]:[[.001,-.75],[.42,-.75],[.48,-.68],[.48,.2],[.4,.3],[.22,.36],[.2,.46]];k.mesh(k.lathe(pr,70),k.mat(c,{r:.06,cc:1,e:1.2}),null,null,h);k.mesh(k.lathe([[.24,.42],[.24,.52],[.2,.9],[.17,1.5],[.12,1.58],[.001,1.58]],50),k.mat('#2d1a2c',{r:.2,cc:1}),null,null,h);k.mesh(new k.T.TorusGeometry(.235,.03,10,50),k.mat('#e9c07a',{r:.2,m:1}),[0,.47,0],null,h).rotation.x=1.5708;return h};
  const sh=k.mat('#fff4ee',{r:.5}),S=(x,y,w)=>{k.mesh(new k.T.BoxGeometry(w,.14,1.7),sh,[x,y,0])};S(0,-1.5,12);S(-4.6,.55,3.2);S(4.6,.55,3.2);
  const L=[Bo('#c3123f',-1.05,-.62,.2,1.12,0),Bo('#ffffff',.35,-.68,.45,1.05,1),Bo('#8a3fb0',1.6,-.6,.1,1.1,2),Bo('#ff7a4d',-2.45,-.73,.3,.95,1),Bo('#f5b8c6',2.85,-.8,.4,.9,0),Bo('#1f6f6a',-3.8,-.7,.1,1,2),Bo('#ffc93c',4.05,-.78,.2,.95,1),Bo('#e8476e',-5.3,1.2,0,.75,1),Bo('#2f4fb0',-4.15,1.18,0,.75,0),Bo('#f7e4d4',4.0,1.18,0,.75,2),Bo('#b0325f',5.2,1.2,0,.75,1)];
  const dr=k.mesh(k.curva(u=>[.35+Math.sin(u*2)*.0,1.55-u*.0,.45],.01,2),sh);dr.visible=false;const R=k.mesh(k.curva(u=>[-6+u*12,2.25+Math.sin(u*9.4)*.28,-.6],.06,120,false,12),k.mat('#e9c07a',{r:.25,m:.9}));
  return (t,p)=>{L.forEach((h,i)=>{const j=Math.max(0,Math.sin(t*1.2-i*.7)-.75)*4;h.userData.y=h.userData.y||h.position.y;h.position.y=h.userData.y+j*.16;h.rotation.y=t*.2+i;h.rotation.z=j*.06});k.root.rotation.y=Math.sin(t*.25)*.08+p.x*.35;k.root.position.y=-.4;k.root.scale.setScalar(k.m?1:.86)}}});
