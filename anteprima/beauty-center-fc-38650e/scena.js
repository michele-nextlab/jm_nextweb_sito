/* Scena 3D di Beauty Center FC */
Scena({z:9,
off:[2.3,0,1],
offM:[0,1.9,1.1],
env:["#fffdf0","#f1dc8c","#8a8a2f"],
lampi:3,
init:function(k){
  const g=new k.T.SphereGeometry(1,36,26),m=k.mat('#f7e08a',{r:.03,cc:1,op:.62,dw:1,e:1.7}),n=90;const S=k.inst(g,m,n,(d,i,t)=>{const s=.05+Math.pow((i*.618)%1,3)*.5,v=.16+.5*(1-s),y=((i*.137+t*v*.12)%1);d.position.set(Math.sin(i*12.9)*2.7+Math.sin(t*.7+i)*.09,k.m?-1.6+y*7:-5+y*10.5,Math.cos(i*7.3)*1.6);const f=k.m?Math.min(1,y*6):1;d.scale.set(s*f,s*f*(1+Math.sin(t*2+i)*.03),s*f)});
  const b=k.mesh(new k.T.SphereGeometry(1.25,80,60),k.mat('#f4d766',{r:.02,cc:1,op:.7,dw:1,e:1.9}),[.2,.2,.6]);const c=k.mesh(new k.T.SphereGeometry(.62,60,40),k.mat('#dbe28a',{r:.02,cc:1,op:.7,dw:1,e:1.9}),[-1.5,-1.3,1]);const e=k.mesh(new k.T.SphereGeometry(.45,60,40),k.mat('#f3b98a',{r:.02,cc:1,op:.75,dw:1,e:1.9}),[1.75,1.6,.7]);
  return (t,p)=>{S.agg(t);b.position.set(.2+p.x*-.6,.2+Math.sin(t*.6)*.16,.6);c.position.y=-1.3+Math.sin(t*.8+1)*.2;e.position.y=1.6+Math.sin(t*.7+2)*.18;const q=Math.sin(t*1.3)*.02;b.scale.set(1+q,1-q,1)}}});
