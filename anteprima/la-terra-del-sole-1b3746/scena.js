/* Scena 3D di La Terra Del Sole */
Scena({z:9,
off:[0,-0.3,1.15],
offM:[0,-0.8,1],
amin:1.1,
env:["#fff1d6","#ffc27a","#b5452a"],
init:function(k){
  const s=k.mesh(new k.T.SphereGeometry(1.5,64,48),k.mat('#ff9a2e',{r:.5,em:'#ff6a1a',ei:.35}),[1.1,.3,-3]);const C=['#f3a45b','#e27a3c','#c9552b','#a53c21','#7c2a1b'],W=[];
  C.forEach((c,j)=>{const g=new k.T.PlaneGeometry(20,5,160,50),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),v=a.getY(i)/5+.5;const h=Math.sin(x*(.42+j*.06)+j*1.9)*.55+Math.sin(x*.95+j*2.7)*.2;const f=Math.sin((x*Math.cos(j)+v*6)*3.4+Math.sin(x*.8)*1.5)*.028*(1-v*.2);a.setXYZ(i,x,h-(1-v)*3.4,Math.cos(v*1.57)*1.3+f)}g.computeVertexNormals();W.push(k.mesh(g,k.mat(c,{r:.85}),[0,-.45-j*.55,-2+j*.75]))});
  const T=k.inst(new k.T.ConeGeometry(.11,.95,14),k.mat('#5b3a1c',{r:.9}),9,(d,i)=>{const x=-4.2+i*.42+(i>5?4.2:0),q=.8+(i*.37%1)*.6;d.position.set(x,-1+Math.sin(x*.48+1.9)*.55+Math.sin(x*.95+2.7)*.2+.42*q,-1.3);d.scale.setScalar(q)});
  return (t,p)=>{s.position.y=.55+Math.sin(t*.3)*.15+p.s*1.5;W.forEach((w,j)=>w.position.x=p.x*-.35*(j+1)*.6);T.position.x=p.x*-.4}}});
