/* Scena 3D di Fior di Donna */
Scena({z:8.6,
env:["#ffffff","#eef3e6","#7d9a6b"],
init:function(k){
  const F=[],C=['#e8476e','#ff9f86','#f7c948','#ffffff','#b63a78','#ffb3c4','#e8476e'];[[0,1.35],[-1.15,.95],[1.2,1.05],[-.55,.25],[.62,.2],[-1.75,-.05],[1.8,.05]].forEach((q,i)=>{const h=new k.T.Group();k.root.add(h);const top=[q[0],q[1],(i%3)*.35];h.b=top;k.mesh(k.curva(u=>[top[0]*Math.pow(u,1.5)+.0,-3+u*(top[1]+2.75),top[2]*u],.05,30,false,10),k.mat('#5f8f4a',{r:.5}),null,null,k.root);
   const g=k.petalo(.95,1.25,-.15,.75,.62);for(let r=0;r<2;r++)for(let j=0;j<3;j++){const z=new k.T.Group(),m=k.mesh(g,k.mat(C[i],{r:.42,due:1,cc:.25}),[0,0,.36-r*.06],1-r*.05,z);m.rotation.x=-.16;z.rotation.y=j*2.094+r*1.047;h.add(z)}h.position.set(top[0],top[1]-.35,top[2]);h.rotation.z=-top[0]*.22;F.push(h);const l=k.mesh(k.petalo(.5,2.1,.35,.3,.7),k.mat(i%2?'#79a860':'#4f7d3d',{r:.45,due:1}),[top[0]*.25,-2.3,top[2]*.6+.1]);l.rotation.z=-top[0]*.42-.1});
  const v=k.mesh(k.lathe([[.001,-.9],[.62,-.9],[.8,-.5],[.62,.25],[.5,.6],[.62,.85]],80),k.mat('#ffffff',{r:.15,cc:1,due:1}),[0,-2.25,.2],1.1);
  return (t,p)=>{F.forEach((h,i)=>{h.rotation.z=-h.b[0]*.22+Math.sin(t*.8+i)*.06;h.rotation.x=.12+Math.sin(t*.6+i*2)*.06;h.children.forEach(z=>z.children[0].rotation.x=-.16+.1*Math.sin(t*.5+i))});k.root.rotation.y=Math.sin(t*.25)*.2+p.x*.6}}});
