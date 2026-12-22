/* Scena 3D di Estetica & Benessere */
Scena({z:8.6,
amin:1.3,
env:["#ffffff","#efe2fa","#8d68b0"],
init:function(k){
  const f=u=>{const P=[[1.35,-1.75],[.55,-.95],[-.35,.1],[-.85,.95],[-.75,1.65],[-.15,1.98],[.45,1.6],[.4,.95],[-.35,.35],[-1.15,-.35],[-1.35,-1.15],[-.75,-1.85],[.15,-1.85],[.85,-1.2],[1.3,-.3]];return P};const Z=[0,.12,.3,.25,.1,0,-.1,-.2,-.3,-.1,0,.1,0,-.28,-.1];
  const g=k.tubo(f().map((p,i)=>[p[0],p[1],Z[i]*1.4]),.27,320,false,36);const A=new k.T.Group();k.root.add(A);k.mesh(g,k.mat('#6a4a86',{r:.18,cc:1}),null,null,A);[[1.35,-1.75,0],[1.3,-.3,-.14]].forEach(q=>k.mesh(new k.T.SphereGeometry(.27,36,24),k.mat('#6a4a86',{r:.18,cc:1}),q,null,A));
  const r1=k.mesh(new k.T.TorusGeometry(.95,.2,30,90),k.mat('#f3b37a',{r:.25,cc:.8}),[-3.7,0,0]),r2=k.mesh(new k.T.TorusGeometry(.95,.2,30,90),k.mat('#ffffff',{r:.25,cc:.8}),[-2.9,0,0]);r2.rotation.x=1.3;const b=k.mesh(new k.T.SphereGeometry(.95,60,40),k.mat('#ffffff',{r:.3,cc:.7}),[3.1,-.55,0]),b2=k.mesh(new k.T.SphereGeometry(.6,60,40),k.mat('#f3b37a',{r:.3,cc:.7}),[3.75,.75,.4]);
  return (t,p)=>{A.rotation.y=Math.sin(t*.4)*.5+p.x*1.1;A.rotation.x=p.y*.3;r1.rotation.set(.2,Math.sin(t*.5)*.5,0);r2.rotation.set(1.3+Math.sin(t*.5)*.2,.3,t*.2);b2.position.y=.75+Math.abs(Math.sin(t*1.1))*.3;k.root.position.y=.02}}});
