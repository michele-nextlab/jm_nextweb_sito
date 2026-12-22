/* Scena 3D di Fonte Della Bellezza */
Scena({z:9,
cam:[0,1.9,9],
guarda:[0,-0.1,0],
off:[2.75,0.15,0.86],
offM:[0,2.05,0.8],
env:["#ffffff","#e1f1f9","#6fa9c9"],
init:function(k){
  const w=k.mat('#ffffff',{r:.45,cc:.4,due:1}),a=k.mat('#7cc9ec',{r:.03,cc:1,op:.9,dw:1});[[2.3,-1.7],[1.45,-.35],[.78,.85]].forEach((q,i)=>{k.mesh(k.latheL([[.12,q[1]-.42],[.3,q[1]-.4],[q[0]*.7,q[1]-.18],[q[0],q[1]+.12],[q[0]+.05,q[1]+.2],[q[0]-.06,q[1]+.2],[q[0]*.68,q[1]-.06],[.001,q[1]-.12]],100),w);k.mesh(new k.T.CylinderGeometry(q[0]-.08,q[0]-.08,.02,90),a,[0,q[1]+.12,0])});k.mesh(k.lathe([[.32,-2.9],[.22,-2.3],[.26,-1.6],[.17,-1],[.2,-.3],[.12,.3],[.14,1.05],[.1,1.25]],60),w);k.mesh(k.lathe([[.9,-2.95],[.85,-2.7],[.35,-2.55]],60),w);
  const P=[],n=520;const G=k.inst(new k.T.SphereGeometry(1,8,6),k.mat('#a9dff5',{r:.03,cc:1,op:.92,dw:1}),n,(d,i,t)=>{const l=i<90?0:i<270?1:2,m=[90,180,250][l],j=i-[0,90,270][l],an=j*2.39996,u=(t*[.75,.7,.62][l]+j*.7548777+((j*j*.37)%1)*.5)%1;let x,y;if(l===0){x=.62*u;y=1.25+1.5*u-3.1*u*u+.0;if(y<.97)y=.97}else{const R=[0,.78,1.45][l],yy=[0,1.05,-.15][l],dr=[0,1.28,1.72][l];x=R+u*.32;y=yy+.08*u-dr*u*u+.02}d.position.set(Math.cos(an)*x,y,Math.sin(an)*x);const s=.032+(j%3)*.009;d.scale.set(s,s*(1+u*1.6),s)});
  return (t,p)=>{G.agg(t);k.root.rotation.y=p.x*.6;k.root.rotation.x=p.y*.12}}});
