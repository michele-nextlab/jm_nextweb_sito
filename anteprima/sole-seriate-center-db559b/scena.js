/* Scena 3D di Sole Seriate Center */
Scena({z:8,
amin:1.6,
env:["#fff0dc","#ff9a5a","#7a1f3f"],
init:function(k){
  k.mesh(new k.T.SphereGeometry(1.75,80,60),k.mat('#ffd24a',{r:.55,em:'#ff8a1f',ei:.45}),[0,-.1,-1.5]);
  const N=17,B=[];for(let i=0;i<N;i++){const c=new k.T.Color('#ffb04a').lerp(new k.T.Color('#a01f4a'),i/N);B.push(k.mesh(new k.T.CylinderGeometry(.115,.115,1,24),k.mat(c.getStyle(),{r:.3,cc:.6}),[0,-.3-i*.17,.2+i*.12]));B[i].rotation.z=1.5708}
  const b=k.inst(new k.T.SphereGeometry(1,14,8),k.mat('#5a1534',{r:.6}),14,(d,i,t)=>{const j=i>>1,s=i%2?1:-1,f=Math.sin(t*5+j*1.3)*.45;d.position.set(-3.5+j*.62+s*.09+Math.sin(t*.2+j)*.2,1.35+Math.sin(j*2.1)*.45+Math.abs(f)*.03,.5);d.rotation.z=s*(.35+f);d.scale.set(.13,.022,.04)});
  return (t,p)=>{B.forEach((m,i)=>{const w=2.6+i*.5+Math.sin(t*.9+i*.9)*(.35+i*.08);m.scale.y=w*2;m.position.x=Math.sin(t*.6+i*.8)*.18+p.x*.05*i});b.agg(t);k.root.position.y=.1+p.s*.8}}});
