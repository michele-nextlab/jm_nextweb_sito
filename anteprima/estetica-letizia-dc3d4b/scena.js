/* Scena 3D di Estetica Letizia */
Scena({z:8.6,
env:["#ffffff","#d6f0fb","#ffb04a"],
lampi:3,
init:function(k){
  const C=['#e8432f','#ffcf33','#ff8fb5','#ffffff','#2f62c9','#ff9a3d','#53b98a','#ffcf33','#e8432f'],g=k.lathe([[.001,-1.18],[.06,-1.12],[.1,-1.08],[.42,-.72],[.86,.05],[.86,.52],[.55,.92],[.001,1.04]],80),B=[];
  [[0,1.15,.6,1.05],[-1.15,.75,0,.9],[1.15,.8,.1,.92],[-.6,1.95,-.7,.82],[.7,2.05,-.6,.8],[-1.75,1.75,-.9,.62],[1.8,1.85,-.9,.62],[-.45,-.15,.9,.62],[.65,-.2,.8,.58]].forEach((q,i)=>{const h=new k.T.Group();h.position.set(q[0],q[1],q[2]);h.b=q;k.root.add(h);k.mesh(g,k.mat(C[i],{r:.12,cc:1,op:.95,dw:1}),null,q[3],h);k.mesh(new k.T.ConeGeometry(.09,.12,14),k.mat(C[i],{r:.3}),[0,-1.2*q[3],0],null,h);k.mesh(k.curva(u=>[-q[0]*u*u*.95,-1.22*q[3]-u*(q[1]-1.2*q[3]+2.75),-q[2]*u*u],.012,30,false,5),k.mat('#ffffff',{r:.7}),null,null,h);B.push(h)});
  const f=new k.T.Group();B[0].add(f);const d=k.mat('#1d3a5f',{r:.3,cc:.6});[-.3,.3].forEach(q=>k.mesh(new k.T.SphereGeometry(.085,20,16),d,[q,.42,.86],[1,1.3,.5],f));k.mesh(k.curva(u=>{const a=3.45+u*2.5;return [Math.cos(a)*.36,.22+Math.sin(a)*.34,.9-.03*Math.abs(u-.5)]},.045,24,false,10),d,null,null,f);
  return (t,p)=>{B.forEach((h,i)=>{h.position.y=h.b[1]+Math.sin(t*.8+i*1.3)*.1;h.rotation.z=Math.sin(t*.6+i)*.05-p.x*.25;h.rotation.x=Math.cos(t*.5+i)*.04});k.root.position.y=-.35;k.root.rotation.y=p.x*.4}}});
