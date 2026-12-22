/* Scena 3D di Sara, Beauty Moment */
Scena({z:8.8,
env:["#ffffff","#e3d6ff","#7d57d9"],
lampi:3,
init:function(k){
  const H=new k.T.Group();k.root.add(H);const o=k.mat('#28204a',{r:.22,cc:1});[-2.15,2.15].forEach(y=>{k.mesh(new k.T.CylinderGeometry(1.4,1.4,.22,80),o,[0,y,0],null,H);k.mesh(new k.T.TorusGeometry(1.4,.11,18,90),o,[0,y,0],null,H).rotation.x=1.5708});for(let i=0;i<3;i++)k.mesh(new k.T.CylinderGeometry(.07,.07,4.2,20),o,[Math.cos(i*2.094+.6)*1.25,0,Math.sin(i*2.094+.6)*1.25],null,H);
  const pr=[[.6,-2.02],[1.08,-1.6],[1.12,-1],[.72,-.42],[.1,-.03],[.1,.03],[.72,.42],[1.12,1],[1.08,1.6],[.6,2.02]];k.mesh(k.lathe(pr,100),k.mat('#ffffff',{r:.03,cc:1,op:.3,due:1,e:2}),null,null,H);
  const s=k.mat('#ff7f9f',{r:.8});const top=k.mesh(k.lathe([[.001,.02],[.09,.05],[.66,.43],[1.02,.9],[1.03,1.05],[.001,1.05]],70),s,null,null,H);const bt=k.mesh(k.lathe([[.001,-.72],[.3,-1.05],[.95,-1.4],[1.02,-1.62],[.58,-2],[.001,-2.0]],70),s,null,null,H);const G=k.inst(new k.T.SphereGeometry(.03,8,6),s,60,(d,i,t)=>{const y=((i/60+t*.9)%1);d.position.set(Math.sin(i*5)*.03,.05-y*.95,Math.cos(i*3)*.03)});H.add(G);
  const pt=k.punti(70,()=>[(k.rnd()-.5)*6,(k.rnd()-.5)*6.5,-1.5-k.rnd()*2],'#ffffff',.14,{op:.9});
  return (t,p)=>{G.agg(t);H.rotation.y=t*.25+p.x;H.rotation.z=.16+Math.sin(t*.45)*.07;pt.rotation.z=t*.02}}});
