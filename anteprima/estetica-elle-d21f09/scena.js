/* Scena 3D di Estetica Elle */
Scena({z:9,
off:[2.35,-0.2,1],
offM:[0.1,-0.25,0.8],
env:["#fff3ea","#f0b79c","#7a1d1d"],
lampi:2.6,
init:function(k){
  const G=new k.T.Group();k.root.add(G);const pts=[[-.75,.05,.45],[-.1,.25,.4],[.6,.85,.3],[1,1.65,.1],[.72,2.2,-.05],[.25,1.8,-.15],[.08,.9,-.15],[-.08,-.2,-.05],[-.4,-1.15,0],[-1,-1.6,.05],[-1.42,-1.3,.2],[-1.05,-.98,.4],[-.3,-1.2,.45],[.5,-1.62,.3],[1.25,-1.6,.15],[1.8,-1.05,.1]];
  const g=k.tubo(pts,.3,420,false,40),a=g.attributes.position,N=421;const cv=new k.T.CatmullRomCurve3(pts.map(p=>new k.T.Vector3(p[0],p[1],p[2])));for(let i=0;i<N;i++){const u=i/(N-1),c=cv.getPointAt(u),w=.34+.62*Math.pow(Math.max(0,Math.sin(u*3.14159)),.7)*(.72+.28*Math.sin(u*14));for(let j=0;j<=40;j++){const q=i*41+j;a.setXYZ(q,c.x+(a.getX(q)-c.x)*w,c.y+(a.getY(q)-c.y)*w,c.z+(a.getZ(q)-c.z)*w)}}g.computeVertexNormals();const mr=k.mat('#b32626',{r:.14,cc:1});k.mesh(g,mr,null,null,G);[0,1].forEach(u=>{const c=cv.getPointAt(u);k.mesh(new k.T.SphereGeometry(.17,30,22),mr,[c.x,c.y,c.z],null,G)});
  const b=k.mesh(new k.T.SphereGeometry(.32,40,30),k.mat('#ffc9a3',{r:.2,cc:1}),[1.35,.1,.5]);
  return (t,p)=>{G.rotation.y=Math.sin(t*.35)*.5+p.x*1.1;G.rotation.x=p.y*.3;b.position.set(1.35+Math.cos(t*.5)*.2,.2+Math.sin(t*.7)*.3,.5)}}});
