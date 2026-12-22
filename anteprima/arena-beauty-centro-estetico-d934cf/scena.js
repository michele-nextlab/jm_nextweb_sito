/* Scena 3D di Arena Beauty */
Scena({z:9.5,
cam:[0,4.4,8.2],
guarda:[0,-0.1,0],
off:[0,1.3,0.68],
offM:[0,0.3,0.72],
env:["#fff6e6","#f0d3a4","#8a4a2a"],
init:function(k){
  const E=new k.T.Group();k.root.add(E);const st=k.mat('#e3bd8a',{r:.85}),st2=k.mat('#d3a06a',{r:.85});for(let i=0;i<6;i++){const r=1.7+i*.36,g=k.latheL([[r,-1.2],[r,-1.05+i*.26],[r+.36,-1.05+i*.26],[r+.36,-1.2]],120);const m=k.mesh(g,i%2?st:st2,null,null,E);m.material.side=2}
  const bp=new k.T.Shape();bp.moveTo(-.34,0);bp.lineTo(.34,0);bp.lineTo(.34,1.05);bp.lineTo(-.34,1.05);bp.lineTo(-.34,0);const ho=new k.T.Path();ho.moveTo(-.2,0);ho.lineTo(-.2,.6);ho.absarc(0,.6,.2,3.1416,0,true);ho.lineTo(.2,0);bp.holes.push(ho);const ag=new k.T.ExtrudeGeometry(bp,{depth:.24,bevelEnabled:false,curveSegments:16});const n=36;for(let l=0;l<2;l++){const M=k.inst(ag,k.mat(l?'#eecb9b':'#dcae78',{r:.8}),n,(d,i)=>{const a=i/n*6.283,R=3.72;const hide=l&&Math.sin(a)>-.2;d.position.set(Math.cos(a)*R,-1.2+l*1.05+(l?0:0),Math.sin(a)*R);d.rotation.y=-a-1.5708;d.scale.set(.98,hide?.001:1,1)});E.add(M)}
  k.mesh(new k.T.CylinderGeometry(1.7,1.7,.1,90),k.mat('#f7e2bd',{r:.95}),[0,-1.2,0],null,E);const f=new k.T.Group();E.add(f);k.mesh(k.lathe([[.001,.62],[.05,.6],[.075,.42],[.17,.36],[.1,.05],[.2,-.2],[.62,-1.12]],60),k.mat('#b5341a',{r:.45,cc:.5,due:1}),[0,0,0],[1,1,1],f);k.mesh(new k.T.SphereGeometry(.13,30,22),k.mat('#f1c7a5',{r:.6}),[0,.72,0],[.85,1.1,.9],f);k.mesh(new k.T.SphereGeometry(.13,24,18),k.mat('#40261c',{r:.5}),[0,.8,-.04],null,f);k.mesh(new k.T.SphereGeometry(.07,20,14),k.mat('#40261c',{r:.5}),[0,.93,-.06],null,f);[-1,1].forEach(q=>k.mesh(k.curva(u=>[q*(.14+u*.22),.32+Math.sin(u*2.4)*.12+u*.38,0],.032,20,false,10),k.mat('#f1c7a5',{r:.6}),null,null,f));f.position.y=-.02;
  const L=k.mesh(new k.T.ConeGeometry(1.25,4.6,60,1,true),new k.T.MeshBasicMaterial({color:'#fff3cf',transparent:true,opacity:.22,depthWrite:false,side:2}),[0,1.1,0],null,E);const c=k.inst(new k.T.PlaneGeometry(.09,.13),k.mat('#d9582f',{r:.6,due:1}),60,(d,i,t)=>{const y=1-((i*.137+t*.07)%1);d.position.set(Math.sin(i*7.1)*1.6,-1.1+y*3.4,Math.cos(i*4.7)*1.6);d.rotation.set(t+i,t*.7+i,0)});E.add(c);
  return (t,p)=>{c.agg(t);E.rotation.y=Math.sin(t*.15)*.12+p.x*.35;f.rotation.y=t*.7;L.material.opacity=.2+.05*Math.sin(t*1.3)}}});
