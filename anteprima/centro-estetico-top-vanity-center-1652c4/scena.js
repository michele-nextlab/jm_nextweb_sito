/* Scena 3D di Top Vanity Center */
Scena({z:8.6,
env:["#ffe9d8","#c86a86","#3c1226"],
lampi:1.4,
init:function(k){
  const M=new k.T.Group();k.root.add(M);k.mesh(new k.T.TorusGeometry(2.05,.26,32,120),k.mat('#f0c9a0',{r:.2,m:.7}),null,null,M);k.mesh(new k.T.CylinderGeometry(2,2,.1,120),k.mat('#f7eef2',{r:.03,m:1,e:1.3}),[0,0,-.05],null,M).rotation.x=1.5708;
  const bm=[];for(let i=0;i<14;i++){const a=i/14*6.283+.22,m=k.mat('#fff3dc',{r:.3,em:'#ffdca0',ei:.9});bm.push(m);k.mesh(new k.T.SphereGeometry(.21,30,22),m,[Math.cos(a)*2.05,Math.sin(a)*2.05,.3],null,M)}
  k.punti(14,(i)=>{const a=i/14*6.283+.22;return [Math.cos(a)*2.05,Math.sin(a)*2.05,.5]},'#ffcf8a',1.25,{op:.5,add:1,par:M});
  const o=k.mat('#f0c9a0',{r:.2,m:.7});k.mesh(new k.T.CylinderGeometry(.13,.13,.7,30),o,[0,-2.55,0]);k.mesh(k.lathe([[.001,.25],[.2,.2],[.5,.05],[1.05,-.05],[1.05,-.12]],60),o,[0,-3,0]);
  const L=new k.T.Group();k.root.add(L);k.mesh(new k.T.CylinderGeometry(.2,.2,.7,40),o,[0,0,0],null,L);k.mesh(new k.T.CylinderGeometry(.15,.15,.3,40),k.mat('#e9e2de',{r:.15,m:1}),[0,.45,0],null,L);const r=new k.T.CylinderGeometry(.13,.13,.5,40,8),q=r.attributes.position;for(let i=0;i<q.count;i++)if(q.getY(i)>.2)q.setY(i,q.getY(i)+q.getX(i)*1.1);r.computeVertexNormals();k.mesh(r,k.mat('#c3123f',{r:.35,cc:.5}),[0,.8,0],null,L);L.position.set(1.75,-2.35,1);L.rotation.z=-.2;
  return (t,p)=>{M.rotation.y=Math.sin(t*.4)*.35+p.x*.8;M.rotation.x=p.y*.3;bm.forEach((m,i)=>m.emissiveIntensity=.75+.35*Math.sin(t*2-i*.45));L.rotation.y=t*.4}}});
