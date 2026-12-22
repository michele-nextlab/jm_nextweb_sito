/* Scena 3D di Centro Estetico Maldive */
Scena({z:9,
cam:[0,8.2,4.6],
guarda:[0,0,0.2],
off:[1.5,0,1],
offM:[0,0,0.8],
fisso:1,
fov:42,
env:["#ffffff","#c9fbff","#e8d8ae"],
init:function(k){
  const m=k.shader(new k.T.PlaneGeometry(26,20,1,1),k.VS,'float is(vec2 p,vec2 c,float r,float s){vec2 d=p-c;float a=atan(d.y,d.x);return length(d)-r*(1.+.16*sin(a*3.+s)+.09*sin(a*5.-s));}void main(){vec2 p=vP.xy;p+=.05*vec2(n3(vec3(p*1.4,t*.2)),n3(vec3(p*1.4+9.,t*.2)));float d=is(p,vec2(.6,.5),1.05,1.);d=min(d,is(p,vec2(4.,-1.4),.7,2.));d=min(d,is(p,vec2(4.3,2.7),.55,4.));d=min(d,is(p,vec2(-3.9,2.3),.75,3.));d=min(d,is(p,vec2(-3.2,-2.),.6,.5));vec3 o=mix(vec3(.55,.96,.9),vec3(.1,.74,.78),smoothstep(0.,.8,d));o=mix(o,vec3(.02,.5,.66),smoothstep(.7,2.3,d));float c=0.;for(int i=0;i<2;i++){float f=float(i);c+=1.-abs(n3(vec3(p*(2.1+f*1.4)+f*5.,t*.35)))*2.6;}o+=pow(clamp(c*.5,0.,1.),6.)*.32*smoothstep(-.05,.3,d);float w=.05*sin(t*.9);o=mix(o,vec3(1.),smoothstep(.09,.0,abs(d-.04-w))*.85);vec3 s=mix(vec3(.98,.92,.76),vec3(.93,.83,.6),smoothstep(0.,-.7,d));o=mix(o,s,smoothstep(.03,-.02,d-w));gl_FragColor=vec4(o,1.);}');m.rotation.x=-1.5708;
  const T=[];[[.5,-.55,1],[.95,-.3,.8],[.2,-.2,.7],[4,1.45,.75],[4.35,-2.7,.7],[-3.95,-2.3,.85],[-3.2,2,.75]].forEach((q,j)=>{const h=new k.T.Group();h.position.set(q[0],0,q[1]);h.scale.setScalar(q[2]);k.root.add(h);k.mesh(k.curva(u=>[u*u*.35,u*1.25,0],.055,14,false,8),k.mat('#a5794b',{r:.8}),null,null,h);const c=new k.T.Group();c.position.set(.35,1.25,0);h.add(c);for(let i=0;i<9;i++){const a=i/9*6.283,l=k.mesh(k.petalo(.34,1.15,-.42,-.35,.6),k.mat(i%2?'#1f8f55':'#2fae66',{r:.45,due:1}),null,null,c);l.rotation.set(1.35,0,0);const z=new k.T.Group();z.rotation.y=a;c.add(z);z.add(l)}T.push(c)});
  const u=new k.T.Group();u.position.set(1.15,.32,.35);k.root.add(u);for(let i=0;i<10;i++){const g=new k.T.ConeGeometry(.52,.26,3,1,true,i*.6283,.6283);k.mesh(g,k.mat(i%2?'#ffffff':'#e8553a',{r:.6,due:1}),null,null,u)}
  return (t,p)=>{T.forEach((c,i)=>{c.rotation.z=Math.sin(t*.9+i)*.08;c.rotation.x=Math.cos(t*.7+i)*.06});k.root.rotation.y=p.x*.15;k.root.position.z=p.y*.3-p.s}}});
