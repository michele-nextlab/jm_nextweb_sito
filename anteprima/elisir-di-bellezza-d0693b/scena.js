/* Scena 3D di Elisir di Bellezza */
Scena({z:8.6,
env:["#e9d6ff","#6b3f94","#1a0f28"],
lampi:3.4,
forza:1,
init:function(k){
  const F=new k.T.Group();k.root.add(F);k.mesh(k.lathe([[.001,-2.1],[.75,-2.1],[1.45,-1.55],[1.62,-.75],[1.2,.1],[.5,.62],[.34,1],[.34,1.85],[.46,1.95]],110),k.mat('#e6d4ff',{r:.03,cc:1,op:.3,due:1,e:2}),null,null,F);
  const lq=k.shader(k.lathe([[.001,-2],[.72,-2],[1.36,-1.5],[1.53,-.75],[1.32,-.2],[.001,-.2]],100),k.VS,'void main(){float f=n3(vec3(vP*1.3+vec3(0.,-t*.25,t*.1)));float g=n3(vec3(vP*3.+vec3(t*.2,-t*.4,0.)));vec3 a=mix(vec3(.45,.1,.65),vec3(1.,.42,.6),smoothstep(-.4,.5,f+vP.y*.4+.4));a=mix(a,vec3(1.,.8,.45),smoothstep(.18,.55,f+g*.6));float r=pow(1.-max(vN.z,0.),2.);a+=r*vec3(.5,.3,.7);gl_FragColor=vec4(a,1.);}');F.add(lq);const ck=k.mesh(new k.T.CylinderGeometry(.36,.28,.5,40),k.mat('#c99a63',{r:.85}),[0,2.12,0],null,F);
  k.mesh(new k.T.TorusGeometry(.38,.05,14,50),k.mat('#e9b95c',{r:.2,m:1}),[0,1.05,0],null,F).rotation.x=1.5708;const tag=k.mesh(new k.T.BoxGeometry(.42,.6,.03),k.mat('#fdf4e2',{r:.8}),[.35,.6,.55],null,F);tag.rotation.z=-.2;
  const b=k.inst(new k.T.SphereGeometry(1,18,14),k.mat('#ffd9ec',{r:.05,cc:1,op:.8,dw:1}),30,(d,i,t)=>{const y=(i*.137+t*.09*(1+i%3*.3))%1;d.position.set(Math.sin(i*3+t*.5)*.8*(1-y*.75),-1.7+y*3.4,Math.cos(i*5)*.5*(1-y)+.4*(1-y));d.scale.setScalar(.035+(i%4)*.02)});F.add(b);
  const S=k.punti(110,(i,u)=>{const a=i*2.4;return [Math.cos(a)*(1.9+k.rnd()*.9),-2.6+u*5.4,Math.sin(a)*(1.5+k.rnd()*.6)]},'#ffd98a',.13,{add:1});k.punti(1,()=>[0,-.8,-1.2],'#c05cff',7,{add:1,op:.45});
  return (t,p)=>{b.agg(t);S.rotation.y=t*.15;F.rotation.y=t*.12+p.x;F.rotation.z=Math.sin(t*.6)*.06;F.position.y=Math.sin(t*.8)*.08;ck.position.y=2.12+Math.max(0,Math.sin(t*1.4))*.06}}});
