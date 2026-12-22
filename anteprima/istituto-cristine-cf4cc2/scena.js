/* Scena 3D di Istituto Cristine */
Scena({z:9,
amin:0.85,
env:["#ffffff","#bfe3e4","#1f5d68"],
lampi:4,
forza:1.1,
init:function(k){
  const X=(r,h,x,y,z,rx,rz,c)=>{const g=k.latheL([[0,-h/2],[r*.8,-h/2+r*.3],[r,-h/2+r],[r*.92,h/2-r*1.4],[0,h/2]],6).toNonIndexed();g.computeVertexNormals();const m=k.mesh(g,k.mat(c,{r:.06,cc:1,op:.82,dw:1,flat:1,e:1.7}),[x,y,z]);m.rotation.set(rx,.3+x,rz);const n=k.mesh(g,k.mat('#ffffff',{r:.1,op:.35,flat:1}),[x,y,z],.7);n.rotation.copy(m.rotation);return m};
  const M=[X(.72,4.6,0,.25,0,0,.05,'#a8dfe0'),X(.46,3.1,-.85,-.75,.3,.1,.34,'#7cc4cc'),X(.5,3.3,.9,-.7,-.1,-.1,-.32,'#c9eceb'),X(.3,1.9,-.35,-1.35,1,.35,.14,'#dff5f2'),X(.32,2,.5,-1.4,.9,.3,-.2,'#5fb0bc'),X(.26,1.5,-1.35,-1.65,.5,.1,.7,'#c9eceb'),X(.28,1.5,1.4,-1.65,.4,.1,-.7,'#8fd2d6')];
  const D=k.inst(new k.T.OctahedronGeometry(1,0),k.mat('#c9f0f0',{r:.05,cc:1,flat:1,op:.9,dw:1}),14,(d,i,t)=>{const a=i*2.4+t*.12;d.position.set(Math.cos(a)*(1.5+i%3*.25),-1.6+i*.32+Math.sin(t*.6+i)*.12,Math.sin(a)*1.4);d.rotation.set(t*.5+i,t*.4,0);d.scale.setScalar(.05+(i%4)*.03)});
  return (t,p)=>{D.agg(t);k.root.rotation.y=Math.sin(t*.22)*.5+p.x*1.1;k.root.rotation.x=.08+p.y*.25}}});
