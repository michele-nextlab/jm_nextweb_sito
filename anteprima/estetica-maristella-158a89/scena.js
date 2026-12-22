/* Scena 3D di Estetica Maristella */
Scena({z:9,
off:[2.35,0.15,1],
offM:[0,2.1,0.95],
env:["#fff1e6","#8a72d0","#120f33"],
lampi:2.6,
init:function(k){
  const g=new k.T.SphereGeometry(1,200,60),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),an=Math.atan2(y,x),rr=Math.hypot(x,y),s=Math.pow(Math.abs(Math.cos((an-1.5708)*2.5)),1.7);const R=rr*(.62+1.75*s*Math.pow(rr,.7));a.setXYZ(i,Math.cos(an)*R,Math.sin(an)*R,z*(.42-.16*rr*s)+.0)}g.computeVertexNormals();
  const S=new k.T.Group();k.root.add(S);k.mesh(g,k.mat('#ff9d7c',{r:.42,cc:.5}),null,null,S);const P=k.mat('#ffe9d8',{r:.25,cc:1});for(let r=0;r<5;r++)for(let j=0;j<11;j++){const u=j/11,an=1.5708+r*1.2566,R=.12+u*2,z=.41-.12*u-u*u*.13;k.mesh(new k.T.SphereGeometry(.085*(1-u*.55),16,12),P,[Math.cos(an)*R,Math.sin(an)*R,z],null,S);if(j<6&&j>1)[-1,1].forEach(q=>k.mesh(new k.T.SphereGeometry(.04,12,8),P,[Math.cos(an+q*.28*(1-u*.6))*R,Math.sin(an+q*.28*(1-u*.6))*R,z-.05],null,S))}
  k.punti(500,()=>[(k.rnd()-.7)*18,(k.rnd()-.5)*13,-2-k.rnd()*5],'#e9dcff',.075,{op:.9,add:1});const c=[[-7,2.2],[-5.6,2.9],[-4.2,2.1],[-2.9,2.6],[-1.7,1.6]];k.punti(5,i=>[c[i][0],c[i][1],-1],'#ffffff',.3,{add:1});
  return (t,p)=>{S.rotation.z=.2+Math.sin(t*.25)*.2;S.rotation.y=Math.sin(t*.35)*.45+p.x*.9;S.rotation.x=-.2+p.y*.5;S.position.y=Math.sin(t*.6)*.12}}});
