/* Scena 3D di Alessandro Hair Studio */
Scena({z:8.8,
env:["#ffffff","#f1e6ee","#8c6b83"],
init:function(k){
  const G=new k.T.Group();k.root.add(G);const v=new k.T.PlaneGeometry(5.6,6.6,90,90),B=v.attributes.position.array.slice();const V=k.mesh(v,k.mat('#ffffff',{r:.6,due:1,op:.42}),[.2,-.3,-1.2],null,G);const V2=k.mesh(v,k.mat('#fff6fb',{r:.6,due:1,op:.35}),[.6,-.5,-1.9],[1.1,1,1],G);
  const C=new k.T.Group();G.add(C);const g=k.mat('#e7c9a9',{r:.16,m:.9});k.mesh(k.curva(u=>{const a=2.75-u*2.35;return [Math.cos(a)*1.7,Math.sin(a)*1.35-.3,Math.sin(u*3.14)*.35]},.075,80,false,14),g,null,null,C);
  for(let i=0;i<21;i++){const u=i/20,a=2.75-u*2.35;const m=k.mesh(new k.T.CylinderGeometry(.03,.014,1.35+Math.sin(u*3.14)*.35,10),g,[Math.cos(a)*1.66,Math.sin(a)*1.35-1.0,Math.sin(u*3.14)*.35],null,C);m.rotation.z=(u-.5)*.25}
  const P=k.mat('#fffaf4',{r:.14,cc:1});for(let i=0;i<34;i++){const u=i/33,a=2.75-u*2.35,q=i%3;k.mesh(new k.T.SphereGeometry(.11+.07*(q===1)+.05*Math.sin(u*3.14),26,18),P,[Math.cos(a)*(1.78+q*.13),Math.sin(a)*(1.43+q*.12)-.3,Math.sin(u*3.14)*.35+.08*q],null,C)}
  [[0,1.38,.95],[-.75,1.1,.8],[.75,1.1,.8]].forEach((f,j)=>{const h=new k.T.Group();h.position.set(f[0],f[1]-.2,.45);h.scale.setScalar(f[2]*.62);C.add(h);for(let r=0;r<2;r++)for(let i=0;i<6;i++){const a=i/6*6.283+r*.5,m=k.mesh(k.petalo(.62,.8-r*.2,.3,.45,.62),k.mat(r?'#fff':'#f6e3ec',{r:.5,due:1}),[0,0,r*.1],null,h);m.rotation.set(0,0,a);m.rotateX(.5+r*.35)}k.mesh(new k.T.SphereGeometry(.13,20,14),P,[0,0,.25],null,h)});C.position.y=.6;C.rotation.x=.15;
  return (t,p)=>{const a=v.attributes.position;for(let i=0;i<a.count;i++){const x=B[i*3],y=B[i*3+1],d=(3.3-y)/6.6;a.setXYZ(i,x*(.35+d*.8),y,Math.sin(x*4+d*2+t*.6)*.24*d+Math.sin(x*1.3+t*.8+d*3)*.5*d)}a.needsUpdate=true;v.computeVertexNormals();C.rotation.y=Math.sin(t*.3)*.3+p.x*.9;G.rotation.x=p.y*.2}}});
