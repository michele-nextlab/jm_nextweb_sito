/* Scena 3D di Estetica e Abbronzatura Jolie */
Scena({z:8.4,
env:["#fffbe2","#ffd36b","#e0531f"],
init:function(k){
  const S=new k.T.Group();k.root.add(S);k.mesh(new k.T.SphereGeometry(1.15,64,48),k.mat('#ffd21f',{r:.35,cc:.5}),null,null,S);const P=[];const cap=new k.T.SphereGeometry(1,32,24);for(let r=0;r<2;r++)for(let i=0;i<12;i++){const a=i/12*6.283+r*.262,h=new k.T.Group();h.rotation.z=a;S.add(h);const m=k.mesh(cap,k.mat(r?'#ff6a2b':'#fff2b0',{r:.4,cc:.4}),[0,1.75+r*.12,-.25-r*.3],[.3,.72,.17],h);P.push([m,i,r])}
  const F=new k.T.Group();S.add(F);const d=k.mat('#442012',{r:.35,cc:.6});[-.4,.4].forEach(x=>k.mesh(new k.T.SphereGeometry(.12,24,18),d,[x,.18,1.06],[1,1.25,.6],F));k.mesh(k.curva(u=>{const a=3.55+u*2.32;return [Math.cos(a)*.45,-.02+Math.sin(a)*.42,1.1-Math.abs(Math.cos(a))*.06]},.05,24,false,10),d,null,null,F);[-1,1].forEach(x=>k.mesh(new k.T.SphereGeometry(.17,24,16),k.mat('#ff8a5a',{r:.6}),[x*.68,-.12,.88],[1,.7,.35],F));
  return (t,p)=>{P.forEach(q=>q[0].scale.y=.72+Math.sin(t*1.6+q[1]*1.05+q[2])*.07);S.children[0].rotation.y=0;S.rotation.z=Math.sin(t*.4)*.12;F.rotation.set(p.y*.4,p.x*.7,0);S.rotation.y=p.x*.4}}});
