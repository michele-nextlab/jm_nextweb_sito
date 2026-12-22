/* Scena 3D di VL Atelier */
Scena({z:8.4,
env:["#ffffff","#dfe5e1","#6d7f7a"],
init:function(k){
  const S=new k.T.Group();k.root.add(S);const w=k.mat('#e6d3b3',{r:.55});k.mesh(new k.T.CylinderGeometry(1.05,1.05,.22,80),w,[0,1.45,0],null,S);k.mesh(new k.T.CylinderGeometry(1.05,1.05,.22,80),w,[0,-1.45,0],null,S);k.mesh(new k.T.CylinderGeometry(.3,.3,3.2,40),w,[0,0,0],null,S);
  k.mesh(k.curva(u=>{const n=44,a=u*n*6.283;return [Math.cos(a)*(.82+.05*Math.sin(u*9.4)),-1.28+u*2.56,Math.sin(a)*(.82+.05*Math.sin(u*9.4))]},.036,1500,false,6),k.mat('#1f5a58',{r:.42,cc:.4}),null,null,S);S.rotation.z=.32;S.position.set(-.35,.55,0);
  k.mesh(k.curva(u=>[-.35+.9*Math.cos(u*2)+u*1.2+Math.sin(u*9)*.5,-.9-u*1.9+Math.sin(u*7)*.45,.9+Math.cos(u*6)*.5],.036,120,false,8),k.mat('#1f5a58',{r:.42,cc:.4}));
  const N=new k.T.Group();k.root.add(N);const m=k.mat('#e9edf0',{r:.12,m:1});k.mesh(new k.T.CylinderGeometry(.05,.012,3.4,24),m,[0,0,0],null,N);k.mesh(new k.T.TorusGeometry(.085,.03,12,30),m,[0,1.75,0],[.7,1.9,1],N);N.position.set(1.55,-.9,1);N.rotation.z=-.55;
  const D=k.inst(new k.T.CylinderGeometry(.15,.15,.05,40),k.mat('#f7f2e8',{r:.25,cc:.8}),5,(d,i)=>{d.position.set([-1.9,1.9,-1.5,2.1,-2.2][i],[1.9,2,-1.9,.6,-.3][i],[.4,-.4,.3,0,-.5][i]);d.rotation.set(1.1+i*.3,i,.4);d.scale.setScalar(1.3+i%3*.3)});
  return (t,p)=>{S.rotation.y=t*.25+p.x;N.rotation.z=-.55+Math.sin(t*.6)*.06;N.position.y=-.9+Math.sin(t*.8)*.08;D.rotation.y=p.x*.4;k.root.rotation.x=p.y*.2}}});
