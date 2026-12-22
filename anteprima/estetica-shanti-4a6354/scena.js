/* Scena 3D di Estetica Shanti */
Scena({z:9,
off:[0,0.45,0.86],
offM:[0,0.5,0.95],
fermo:4,
env:["#fff5e6","#ffd0a0","#a62a5c"],
init:function(k){
  const R=[],C=['#a62a5c','#e0557a','#f58a5b','#ffc05c','#ffffff'];[[8,.75,.9],[12,1.15,1],[16,1.6,1.05],[20,2.05,1.1],[24,2.5,1]].forEach((q,j)=>{const g=k.petalo(.62-j*.02,q[2],.18,.45,.62),h=new k.T.Group();k.root.add(h);for(let i=0;i<q[0];i++){const z=new k.T.Group();z.rotation.z=i/q[0]*6.283;const m=k.mesh(g,k.mat(C[j],{r:.4,due:1,cc:.4}),[0,q[1]-.55,-.18*j],null,z);m.rotation.x=.45-.05*j;h.add(z)}h.j=j;R.push(h);if(j<4){k.inst(new k.T.SphereGeometry(.06,16,12),k.mat('#e9b04a',{r:.25,m:.8}),q[0],(d,i)=>{const a=(i+.5)/q[0]*6.283;d.position.set(Math.cos(a+1.5708)*(q[1]+.42),Math.sin(a+1.5708)*(q[1]+.42),.18-.16*j)});h.add(k.root.children[k.root.children.length-1])}});
  const c=k.mesh(new k.T.SphereGeometry(.4,48,32),k.mat('#ffd27a',{r:.2,m:.4,cc:1}),[0,0,.25],[1,1,.6]);
  return (t,p)=>{const u=t%10,b=u<4?.5-.5*Math.cos(u/4*3.1416):.5+.5*Math.cos((u-4)/6*3.1416);R.forEach(h=>{const s=.84+b*(.1+h.j*.022);h.scale.set(s,s,1);h.rotation.z=(h.j%2?-1:1)*t*.035+b*.05*h.j;h.position.z=b*.12*(4-h.j)});c.scale.set(.9+b*.15,.9+b*.15,.6);k.root.rotation.x=-.32+p.y*.5;k.root.rotation.y=p.x*.6}}});
