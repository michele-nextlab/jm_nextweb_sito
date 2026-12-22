/* Scena 3D di Petite Maison */
Scena({z:9.2,
cam:[1.6,1.1,8.8],
guarda:[0,0.05,0],
env:["#ffffff","#fbe3df","#5a6fb0"],
init:function(k){
  const H=new k.T.Group();k.root.add(H);const w=k.mat('#fffaf4',{r:.75}),b=k.mat('#2d4a9e',{r:.45,cc:.4}),r=k.mat('#3b4a78',{r:.6}),B=(s,p,m,o)=>k.mesh(new k.T.BoxGeometry(s[0],s[1],s[2]),m,p,null,o||H);B([2.7,3.1,1.7],[0,-.75,0],w);B([2.9,.12,1.9],[0,.86,0],w);B([2.9,.1,1.9],[0,-.62,0],w);
  const rs=new k.T.Shape();rs.moveTo(-1.5,0);rs.quadraticCurveTo(-1.32,.9,-1.05,1.25);rs.lineTo(1.05,1.25);rs.quadraticCurveTo(1.32,.9,1.5,0);const rg=new k.T.ExtrudeGeometry(rs,{depth:1.75,bevelEnabled:false});k.mesh(rg,r,[0,.92,-.87],null,H);B([2.2,.08,1.8],[0,2.18,0],w);B([.32,.75,.32],[.75,2.45,-.2],k.mat('#e39a92',{r:.8}));
  const LU=[];const F=(x,y,z,s)=>{const m=k.mat('#ffe3a1',{r:.3,em:'#ffc861',ei:.7});LU.push(m);B([.42*s,.72*s,.06],[x,y,z],m);B([.03,.72*s,.09],[x,y,z],w);B([.42*s,.03,.09],[x,y,z],w);[-1,1].forEach(q=>{const h=new k.T.Group();h.position.set(x+q*.23*s,y,z+.03);h.rotation.y=q*-.45;H.add(h);B([.21*s,.76*s,.04],[q*.11*s,0,0],b,h)});B([.6*s,.12,.16],[x,y-.44*s,z+.1],k.mat('#c26a5c',{r:.7}));for(let i=0;i<6;i++)k.mesh(new k.T.SphereGeometry(.06,10,8),k.mat(['#e8476e','#ffffff','#ff8fa3'][i%3],{r:.7}),[x-.2*s+i*.08*s,y-.35*s,z+.12+i%2*.05],null,H)};F(-.82,.12,.86,1);F(0,.12,.86,1);F(.82,.12,.86,1);F(-.82,-1.3,.86,1.1);F(.82,-1.3,.86,1.1);F(-.45,1.5,.86,.8);F(.45,1.5,.86,.8);
  B([.6,1.2,.1],[0,-1.7,.86],b);k.mesh(new k.T.SphereGeometry(.04,12,10),k.mat('#f0c060',{r:.2,m:1}),[.2,-1.7,.94],null,H);const aw=new k.T.Group();aw.position.set(0,-.88,.86);H.add(aw);for(let i=0;i<8;i++){const m=B([.13,.03,.62],[-.455+i*.13,0,.28],k.mat(i%2?'#ffffff':'#e0665a',{r:.7}),aw)}aw.rotation.x=.5;B([3.7,.12,2.9],[0,-2.36,.2],k.mat('#9cc58a',{r:.9}));
  const T=[];[[-1.6,.9],[1.62,.95]].forEach(q=>{k.mesh(new k.T.CylinderGeometry(.16,.12,.26,20),k.mat('#c26a5c',{r:.7}),[q[0],-2.17,q[1]],null,H);T.push(k.mesh(new k.T.SphereGeometry(.34,24,18),k.mat('#5f9a5a',{r:.85}),[q[0],-1.75,q[1]],null,H),k.mesh(new k.T.SphereGeometry(.22,24,18),k.mat('#5f9a5a',{r:.85}),[q[0],-1.28,q[1]],null,H))});
  const s=[];for(let i=0;i<4;i++)s.push(k.mesh(new k.T.SphereGeometry(.13,16,12),k.mat('#ffffff',{r:1,op:.7}),[.75,2.9,-.2],null,H));
  return (t,p)=>{H.rotation.y=-.12+Math.sin(t*.3)*.16+p.x*.8;LU.forEach((m,i)=>m.emissiveIntensity=.6+.25*Math.sin(t*.9+i*1.9));s.forEach((m,i)=>{const u=(t*.18+i/4)%1;m.position.set(.75+Math.sin(u*5)*.12+u*.25,2.9+u*1.1,-.2);m.scale.setScalar(.5+u*1.2);m.material.opacity=.75*(1-u)});k.root.position.y=-.1}}});
