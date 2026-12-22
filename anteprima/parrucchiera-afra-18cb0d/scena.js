/* Scena 3D di Parrucchiera Afra */
Scena({z:8.6,
env:["#fff6df","#f3c14b","#6a1b4d"],
init:function(k){
  const G=[],C=['#4a1538','#7a2459','#a83b6d'];for(let b=0;b<2;b++)for(let s=0;s<3;s++){const o=s*2.094;for(let f=0;f<5;f++){const fa=f*1.257,g=k.curva(u=>{const y=3.4-u*6.8,w=u*19+o,am=.62*(1-u*.25);return [Math.sin(w)*am+Math.cos(fa+u*6)*.15+(b?1.25:-1.25)+Math.sin(u*3)*.25*(b?-1:1),y+Math.sin(fa)*.05,Math.sin(w*2)*.34+Math.sin(fa+u*6)*.15]},.13,110,false,8);const m=k.mesh(g,k.mat(C[(s+f)%3],{r:.34,cc:.55}));G.push(m)}}
  [-1.25,1.25].forEach((x,i)=>{for(let j=0;j<2;j++){const r=k.mesh(new k.T.TorusGeometry(.72-j*.12,.12,20,60),k.mat('#fff0c4',{r:.2,m:.2,cc:1}),[x+(i?-.03:.03),-1.4+j*2.5,0]);r.rotation.x=1.5}});
  return (t,p)=>{k.root.rotation.y=Math.sin(t*.35)*.22+p.x*.5;k.root.rotation.z=Math.sin(t*.45)*.03;k.root.position.y+=p.s*1.2}}});
