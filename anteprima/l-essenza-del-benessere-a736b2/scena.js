/* Scena 3D di L'Essenza Del Benessere */
Scena({z:8.8,
off:[0.45,0,1],
offM:[0,-0.1,0.95],
env:["#fff6e6","#b7a88c","#24362d"],
lampi:2.8,
init:function(k){
  k.mesh(k.lathe([[.001,-2.6],[1.15,-2.6],[1.32,-2.35],[1.2,-1.85],[.62,-1.45],[.42,-1.2],[.42,-1.05],[.5,-1.02]],100),k.mat('#b5622f',{r:.12,cc:1,due:1}));k.mesh(new k.T.TorusGeometry(.46,.07,16,60),k.mat('#e7c08a',{r:.2,m:.8}),[0,-1.02,0]).rotation.x=1.5708;for(let i=0;i<6;i++){const s=k.mesh(new k.T.CylinderGeometry(.022,.022,2.4,8),k.mat('#d9b98c',{r:.7}),[Math.sin(i*1.05)*.2,-.35,Math.cos(i*1.05)*.2]);s.rotation.set(Math.cos(i*1.05)*.16,0,-Math.sin(i*1.05)*.2)}
  const f=k.shader(new k.T.PlaneGeometry(6,6.6),k.VS,'float fb(vec3 p){return n3(p)*.6+n3(p*2.1)*.3+n3(p*4.3)*.15;}void main(){vec2 q=vP.xy;float y=(q.y+3.3)/6.6;float s=.18+y*1.35;float w=0.;for(int i=0;i<3;i++){float g=float(i);float c=fb(vec3(g*7.,q.y*.45-t*.16,t*.06))*2.3*y+sin(q.y*1.1-t*.3+g*2.)*.3*y;float d=abs(q.x-c);w+=smoothstep(s*.42,0.,d)*(.4+.6*(.5+fb(vec3(q.x*1.6-c,q.y*.8-t*.35,g*3.))))*.5;}w*=smoothstep(0.,.12,y)*smoothstep(1.,.45,y);gl_FragColor=vec4(vec3(1.,.95,.86),clamp(w,0.,.8));}',{}, {transparent:true,depthWrite:false});f.position.set(0,1.45,.35);
  const L=[];for(let i=0;i<6;i++){const l=k.mesh(k.petalo(.62,1.35,.3,.35,.7),k.mat(i%2?'#7fa58c':'#a9c3a6',{r:.5,due:1}),[(i<3?-1:1)*(1.35+(i%3)*.35),-2.55+(i%3)*.12,.3-(i%3)*.3]);l.rotation.set(.3,0,(i<3?1:-1)*(.55+(i%3)*.4));L.push(l)}
  return (t,p)=>{k.root.rotation.y=p.x*.5;L.forEach((l,i)=>l.rotation.x=.3+Math.sin(t*.6+i)*.06)}}});
