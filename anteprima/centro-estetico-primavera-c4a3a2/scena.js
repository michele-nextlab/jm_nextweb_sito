/* Scena 3D di Centro Estetico Primavera */
Scena({z:8.5,
cam:[0,2.3,8],
guarda:[0,0.2,0],
off:[0,-0.2,1],
offM:[0,-0.6,1],
env:["#ffffff","#e6f7d5","#6ea857"],
init:function(k){
  const n=230,X=[];for(let i=0;i<n;i++){const z=2.9-Math.pow(k.rnd(),.8)*9;X.push([(k.rnd()-.5)*(13-z*1.2),z,.55+k.rnd()*.75,k.rnd()*6,k.rnd()])}const h=(x,z)=>-1.9+Math.sin(x*.5+z*.4)*.3+Math.sin(z*.7)*.15;
  const g=new k.T.PlaneGeometry(44,18,120,50);g.rotateX(-1.5708);g.translate(0,0,-4);const a=g.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,h(a.getX(i),a.getZ(i)));g.computeVertexNormals();k.mesh(g,k.mat('#8fcb6a',{r:.9}));
  const st=new k.T.CylinderGeometry(.018,.026,1,6);st.translate(0,.5,0);const S=k.inst(st,k.mat('#4f9440',{r:.7}),n,(d,i,t)=>{const q=X[i];d.position.set(q[0],h(q[0],q[1]),q[1]);d.scale.set(1,q[2],1);d.rotation.z=Math.sin(t*1.1+q[0]*.7)*.1});
  const pe=k.petalo(.2,.34,.12,.3,.55),C=['#ff7eb3','#ffffff','#ffd23f','#b48cf2'];C.forEach((c,ci)=>{const L=X.filter((q,i)=>i%4===ci);const m=k.inst(pe,k.mat(c,{r:.5,due:1}),L.length*6,(d,i,t)=>{const q=L[i/6|0],b=i%6,w=Math.sin(t*1.1+q[0]*.7)*.1;d.position.set(q[0]-Math.sin(w)*q[2],h(q[0],q[1])+Math.cos(w)*q[2],q[1]);d.rotation.set(-.55+w,0,0);d.rotateZ(b*1.0472+q[3]);d.rotateX(.35);d.scale.setScalar(.85+q[4]*.6)});m.ag=1;X['m'+ci]=m});
  const ce=k.inst(new k.T.SphereGeometry(.062,12,8),k.mat('#ffb01f',{r:.6}),n,(d,i,t)=>{const q=X[i],w=Math.sin(t*1.1+q[0]*.7)*.1;d.position.set(q[0]-Math.sin(w)*q[2],h(q[0],q[1])+Math.cos(w)*q[2]+.02,q[1]+.04)});
  return (t,p)=>{S.agg(t);ce.agg(t);for(let i=0;i<4;i++)X['m'+i].agg(t);k.root.rotation.y=p.x*.12}}});
