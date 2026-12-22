/* Scena 3D di Gold Sun */
Scena({z:9.2,
off:[0,0.42,0.8],
offM:[0,0.5,0.85],
env:["#fff3cf","#d9a441","#2a1705"],
lampi:3.4,
forza:1,
init:function(k){
  const o=k.mat('#f0b437',{r:.16,m:1}),R=[];for(let i=0;i<7;i++){const h=new k.T.Group();k.root.add(h);const m=k.mesh(new k.T.TorusGeometry(.95+i*.3,.07-.004*i,24,140),o,null,null,h);R.push(h);if(i%2)for(let j=0;j<12+i*2;j++){const a=j/(12+i*2)*6.283;k.mesh(new k.T.SphereGeometry(.09,16,12),o,[Math.cos(a)*(.95+i*.3),Math.sin(a)*(.95+i*.3),0],null,h)}}
  const s=k.mesh(new k.T.SphereGeometry(.68,64,48),k.mat('#ffd05a',{r:.22,m:.9,em:'#ff9c1a',ei:.25}));k.punti(120,()=>[(k.rnd()-.5)*13,(k.rnd()-.5)*6.4,(k.rnd()-.5)*3-1],'#ffd98a',.07,{op:.8,add:1});
  return (t,p)=>{R.forEach((h,i)=>{h.rotation.x=Math.sin(t*.28+i*.2)*1.1+p.y*.5;h.rotation.y=Math.cos(t*.22+i*.2)*.9+p.x*.8});s.rotation.y=t*.3}}});
