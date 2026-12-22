/* Scena 3D di Obiettivo Bellezza */
Scena({z:9,
off:[2.1,-0.75,0.9],
offM:[0,-0.2,0.72],
env:["#ffffff","#dfe8ff","#3a53b0"],
init:function(k){
  const T=new k.T.Group();k.root.add(T);const C=['#ffffff','#d5203f','#ffffff','#d5203f','#ffd23f'],D=[];[2.45,1.95,1.45,.95,.45].forEach((r,i)=>{const g=k.latheL([[0,-.16],[r-.06,-.16],[r,-.1],[r,.1],[r-.06,.16],[0,.16]],100);const m=k.mesh(g,k.mat(C[i],{r:.3,cc:.8}),null,null,T);m.rotation.x=1.5708;D.push(m)});
  const A=new k.T.Group();T.add(A);const n=k.mat('#14225e',{r:.25,cc:1});k.mesh(new k.T.CylinderGeometry(.06,.06,3,20),n,[0,1.5,0],null,A);k.mesh(new k.T.ConeGeometry(.15,.45,24),k.mat('#ffd23f',{r:.2,m:.6}),[0,-.1,0],null,A).rotation.x=3.1416;for(let i=0;i<3;i++){const s=new k.T.Shape();s.moveTo(0,0);s.lineTo(.42,.35);s.lineTo(.42,1);s.lineTo(0,.7);const f=k.mesh(new k.T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false}),k.mat('#d5203f',{r:.4}),[0,2.2,0],null,A);f.rotation.y=i*2.094}A.rotation.set(1.0,0,-.62);
  return (t,p)=>{const c=(t%7)/7,q=c<.12?Math.pow(1-c/.12,2)*5:0,v=c>.12&&c<.4?Math.sin(t*38)*.035*(1-(c-.12)/.28):0;A.position.set(q*.3,k.m?0:q*.2,.85+q);A.rotation.z=-.62+v;D.forEach((m,i)=>m.position.z=i*(.2+.1*Math.sin(t*.8)+p.s*.5));T.rotation.set(-.12+p.y*.4,-.45+Math.sin(t*.35)*.14+p.x*.8,0)}}});
