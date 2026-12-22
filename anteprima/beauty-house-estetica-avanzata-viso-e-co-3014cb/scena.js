/* Scena 3D di Beauty House */
Scena({z:9.6,
cam:[5.4,4.6,7.4],
guarda:[0,0.15,0],
env:["#ffffff","#ffe6d6","#a86a4c"],
init:function(k){
  const H=new k.T.Group();k.root.add(H);const w=k.mat('#fff4ea',{r:.8}),B=(s,p,c,o)=>k.mesh(new k.T.BoxGeometry(s[0],s[1],s[2]),typeof c==='string'?k.mat(c,o||{r:.7}):c,p,null,H);
  B([3.7,.16,2.9],[0,-1.75,0],'#1f3d35');B([3.5,.1,2.7],[0,-.12,0],w);B([3.5,.1,2.7],[0,1.5,0],w);B([.1,3.2,2.7],[-1.7,-.1,0],w);B([3.5,3.2,.1],[0,-.1,-1.3],'#f6b392');B([.1,1.6,2.6],[.15,-.9,0],w);B([.1,1.55,2.6],[-.25,.7,0],w);
  const R=k.mesh(new k.T.ConeGeometry(2.9,1.35,4),k.mat('#d0452a',{r:.55,flat:1}),[0,2.22,0],null,H);R.rotation.y=.785;R.scale.set(1.02,1,.82);B([.4,.9,.4],[-.95,2.55,-.4],'#1f3d35');
  B([1.3,.3,.75],[-.8,-1.35,-.3],'#7fae9d');B([1.3,.12,.8],[-.8,-1.15,-.3],'#ffffff');B([.35,.14,.6],[-1.25,-1.03,-.3],'#d0452a');
  k.mesh(new k.T.CylinderGeometry(.5,.38,.42,40),k.mat('#ffffff',{r:.2,cc:1}),[.95,-1.42,-.2],[1.2,1,.9],H);k.mesh(new k.T.CylinderGeometry(.45,.45,.05,40),k.mat('#8fd0cf',{r:.1,cc:1}),[.95,-1.22,-.2],[1.2,1,.9],H);
  const mi=k.mesh(new k.T.TorusGeometry(.38,.06,16,50),k.mat('#e9b04a',{r:.25,m:.8}),[.75,.85,-1.2],null,H);k.mesh(new k.T.CylinderGeometry(.36,.36,.03,50),k.mat('#ffffff',{r:.02,m:1}),[.75,.85,-1.21],null,H).rotation.x=1.5708;B([1.1,.42,.4],[.75,.14,-1],'#1f3d35');k.mesh(new k.T.SphereGeometry(.2,24,18),k.mat('#d0452a',{r:.6}),[.75,.12,-.3],[1.2,.8,1.2],H);
  B([.9,.35,.7],[-1.05,.1,-.6],'#e9b04a');B([.9,.55,.18],[-1.05,.45,-.9],'#e9b04a');for(let i=0;i<5;i++){const l=k.mesh(k.petalo(.22,.7,.25,.2,.7),k.mat('#3f8a63',{r:.5,due:1}),[1.45,-1.35+(i>9?0:0),.8],null,H);l.rotation.set(.35,i*1.256,0,'YXZ')}k.mesh(new k.T.CylinderGeometry(.17,.12,.3,24),k.mat('#d0452a',{r:.6}),[1.45,-1.5,.8],null,H);
  const L=[];[[-.8,-.35,.1],[.95,-.35,.2],[.8,1.2,0],[-1,1.2,0]].forEach(q=>{const m=k.mat('#fff2c6',{r:.4,em:'#ffd27a',ei:.9});L.push(m);k.mesh(new k.T.SphereGeometry(.11,20,14),m,q,null,H);k.mesh(new k.T.CylinderGeometry(.01,.01,.3,6),w,[q[0],q[1]+.2,q[2]],null,H)});
  return (t,p)=>{H.rotation.y=-.12+Math.sin(t*.3)*.22+p.x*.9;H.position.y=Math.sin(t*.7)*.06;L.forEach((m,i)=>m.emissiveIntensity=.7+.3*Math.sin(t*1.3+i*1.6));R.position.y=2.22+Math.max(0,Math.sin(t*.4))*.12+p.s*1.6}}});
