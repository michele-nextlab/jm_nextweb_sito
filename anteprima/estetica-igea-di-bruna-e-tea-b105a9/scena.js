/* Scena 3D di Estetica Igea di Bruna e Tea */
Scena({z:8.6,
amin:1.55,
off:[0,0.1,1],
env:["#ffffff","#dff0e6","#2f7d6d"],
lampi:2.8,
init:function(k){
  const G=new k.T.Group();k.root.add(G);const o=k.mat('#e2b765',{r:.2,m:.95,due:1});k.mesh(k.lathe([[.001,-.3],[.4,-.28],[1.0,.05],[1.42,.75],[1.5,1.05],[1.42,1.02],[.95,.2],[.35,-.12],[.001,-.14]],100),o,null,null,G);k.mesh(k.lathe([[.14,-.28],[.1,-.7],[.2,-.85],[.1,-1],[.13,-1.7],[.42,-1.98],[.95,-2.12],[.98,-2.22],[.001,-2.24]],80),o,null,null,G);
  k.mesh(new k.T.CylinderGeometry(1.22,1.22,.02,80),k.mat('#bfe9dc',{r:.03,cc:1}),[0,.62,0],null,G);
  const N=520,f=u=>{if(u<.72){const v=u/.72,a=v*15.5-1,R=.32+.5*Math.pow(v,2.6)+.1*Math.sin(v*3);return [Math.cos(a)*R*(v>.8?1+(v-.8)*3.6:1),-2+v*2.75,Math.sin(a)*R*(v>.8?1+(v-.8)*3.6:1)]}const v=(u-.72)/.28,a=14.5+v*1.5,R=(.92*1.72)*(1-v*.72);return [Math.cos(a)*R,.75+Math.sin(v*1.9)*1.25,Math.sin(a)*R]};
  const P=[];for(let i=0;i<=90;i++){const q=f(i/90);P.push(q)}const g=k.tubo(P,.13,N,false,20),a=g.attributes.position,cv=new k.T.CatmullRomCurve3(P.map(p=>new k.T.Vector3(p[0],p[1],p[2])));for(let i=0;i<=N;i++){const u=i/N,c=cv.getPointAt(u),w=u<.25?.15+u*3.4:u>.93?1-(u-.93)*3:1;for(let j=0;j<=20;j++){const q=i*21+j;a.setXYZ(q,c.x+(a.getX(q)-c.x)*w,c.y+(a.getY(q)-c.y)*w,c.z+(a.getZ(q)-c.z)*w)}}g.computeVertexNormals();k.mesh(g,k.mat('#1c6f62',{r:.28,cc:.9}),null,null,G);const e=cv.getPointAt(1),e0=cv.getPointAt(.985),hd=new k.T.Group();hd.position.copy(e);G.add(hd);k.mesh(new k.T.SphereGeometry(.2,30,22),k.mat('#1c6f62',{r:.28,cc:.9}),null,[.9,.65,1.35],hd);[-1,1].forEach(q=>k.mesh(new k.T.SphereGeometry(.035,12,10),k.mat('#ffd98a',{r:.2,cc:1}),[q*.13,.07,.12],null,hd));hd.lookAt(G.localToWorld(e.clone().add(e.clone().sub(e0).multiplyScalar(20))));
  const D=k.inst(new k.T.SphereGeometry(1,20,16),k.mat('#dff7ee',{r:.04,cc:1,op:.9,dw:1}),16,(d,i,t)=>{d.position.set((i<8?-1:1)*(2.3+(i%8)*.55),Math.sin(i*2.3)*1.5+Math.sin(t*.6+i)*.16,-1+i%3*.5);d.scale.setScalar(.08+(i*.37%1)*.22)});
  return (t,p)=>{G.rotation.y=t*.22+p.x*1.2;D.agg(t);k.root.rotation.x=.14+p.y*.2}}});
