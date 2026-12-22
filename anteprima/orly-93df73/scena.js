/* Scena 3D di Orly */
Scena({z:8.4,
env:["#fff8ea","#f7d59b","#7a2b3f"],
lampi:3,
init:function(k){
  const B=new k.T.Group();k.root.add(B);const g=k.lathe([[.001,-1.7],[.9,-1.7],[1.35,-1.45],[1.5,-.7],[1.32,.1],[.85,.62],[.36,.86],[.33,1.12]],100);k.mesh(g,k.mat('#ffd08a',{r:.04,cc:1,op:.42,e:1.8}),null,null,B);k.mesh(k.latheL([[.001,-1.58],[.86,-1.58],[1.25,-1.38],[1.38,-.7],[1.29,-.15],[.001,-.15]],80),k.mat('#e07a1f',{r:.12,op:.88,dw:1,em:'#b34a10',ei:.35}),null,null,B);
  const o=k.mat('#e9b95c',{r:.18,m:1});k.mesh(new k.T.CylinderGeometry(.42,.42,.26,60),o,[0,1.2,0],null,B);k.mesh(new k.T.SphereGeometry(.56,60,40),k.mat('#8a2a4a',{r:.08,cc:1}),[0,1.82,0],[1,1,1],B);k.mesh(new k.T.TorusGeometry(.42,.05,16,60),o,[0,1.42,0],null,B).rotation.x=1.57;
  const r=k.mesh(k.curva(u=>[Math.cos(u*6.283)*1.05*(1-.1*Math.sin(u*12.5)),.55+Math.sin(u*12.566)*.05,Math.sin(u*6.283)*1.05],.05,80,true,10),k.mat('#8a2a4a',{r:.4}),null,[.76,1,.76],B);
  const R=k.inst(new k.T.CylinderGeometry(.035,.035,1,10),o,24,(d,i,t)=>{const a=i/24*6.283+t*.06;const l=i%2?.55:.95;d.position.set(Math.cos(a)*(2.35+l/2),Math.sin(a)*(2.35+l/2),-1.4);d.rotation.z=a-1.5708;d.scale.set(1,l,1)});
  return (t,p)=>{B.rotation.y=t*.3+p.x;B.rotation.z=Math.sin(t*.5)*.05;R.agg(t);k.root.rotation.x=.1+p.y*.2}}});
