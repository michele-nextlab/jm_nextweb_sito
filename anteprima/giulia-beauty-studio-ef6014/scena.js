/* Scena 3D di Giulia Beauty Studio */
Scena({z:9,
amin:1.5,
env:["#ffffff","#cfe8ff","#ff9d7a"],
init:function(k){
  const b=k.mesh(new k.T.SphereGeometry(1.75,64,48),k.mat('#ffc93c',{r:.3,cc:.6}));const F=new k.T.Group();k.root.add(F);const ch=k.mat('#ff8f6b',{r:.5});
  [-.55,.55].forEach(x=>k.mesh(k.curva(u=>{const a=3.3+u*2.8;return [x+Math.cos(a)*.26,.25+Math.sin(a)*.2,1.68-Math.abs(x)*.1]},.055,24,false,12),k.mat('#33265c',{r:.4}),null,null,F));k.mesh(k.curva(u=>{const a=3.6+u*2.2;return [Math.cos(a)*.42,-.18+Math.sin(a)*.34,1.72]},.055,24,false,12),k.mat('#33265c',{r:.4}),null,null,F);[-1,1].forEach(x=>k.mesh(new k.T.SphereGeometry(.2,24,16),ch,[x*.95,-.15,1.42],[1,.7,.3],F));
  const h=new k.T.Group();k.root.add(h);const cap=k.mesh(new k.T.ConeGeometry(1.25,2,60,1),k.mat('#33265c',{r:.6}),[0,2,0],null,h);cap.rotation.z=-.35;cap.position.x=.35;k.mesh(new k.T.SphereGeometry(.3,30,20),k.mat('#ffffff',{r:.9}),[1.05,2.88,0],null,h);const br=k.mesh(new k.T.TorusGeometry(1.2,.24,24,70),k.mat('#ffffff',{r:.95}),[.02,1.18,0],null,h);br.rotation.x=1.57;
  const cl=k.inst(new k.T.SphereGeometry(1,28,20),k.mat('#ffffff',{r:.85}),24,(d,i,t)=>{const c=i/6|0,o=[-4.6,4.4,-7.4,7.3][c],y=[-.8,.7,1.2,-1][c],q=i%6;d.position.set(o+(q-2.5)*.42+Math.sin(t*.2+c*2)*.3,y+Math.sin(q*1.9)*.18,-1);d.scale.setScalar(.36+.2*Math.sin((q+.5)/6*3.14))});
  const st=k.inst(new k.T.OctahedronGeometry(1,0),k.mat('#fff3b8',{r:.3,em:'#ffe680',ei:.35}),16,(d,i,t)=>{d.position.set(-8+i*1.1,1.9*Math.sin(i*2.7),-1.6);d.rotation.set(t*.5+i,t*.4,0);d.scale.setScalar(.07+i%3*.04)});
  return (t,p)=>{cl.agg(t);st.agg(t);const y=Math.sin(t*1.1)*.05;b.scale.set(1-y*.3,1+y*.3,1);F.rotation.y=p.x*.7;F.rotation.x=p.y*.4;h.rotation.z=Math.sin(t*1.1)*.03;k.root.rotation.z=Math.sin(t*.5)*.05;k.root.position.y=-.35+y}}});
