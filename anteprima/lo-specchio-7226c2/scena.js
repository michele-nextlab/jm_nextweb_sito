/* Scena 3D di Lo Specchio */
Scena({z:9,
amin:0.8,
env:["#ffffff","#cfc2d6","#4a3350"],
lampi:3.2,
forza:1,
init:function(k){
  const M=new k.T.Group();k.root.add(M);const o=k.mat('#c9a56a',{r:.25,m:.9});const el=u=>[Math.cos(u*6.283)*1.42,.35+Math.sin(u*6.283)*2.05,0];k.mesh(k.curva(el,.13,120,true,22),o,null,null,M);k.mesh(k.curva(u=>{const q=el(u);return [q[0]*1.12,.35+(q[1]-.35)*1.08,-.03]},.05,120,true,14),o,null,null,M);k.inst(new k.T.SphereGeometry(.085,18,14),o,44,(d,i)=>{const q=el(i/44);d.position.set(q[0]*1.06,.35+(q[1]-.35)*1.04,.06)});M.add(k.root.children[k.root.children.length-1]);
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(q=>k.mesh(k.curva(u=>{const a=u*7,r=.42*(1-u*.8);return [q[0]*(.42+Math.cos(a)*r*.9),.35+q[1]*(2.28+Math.sin(a)*r*.55),0]},.055,60,false,12),o,null,null,M));
  const s=new k.T.Shape();s.absellipse(0,0,1.36,1.99,0,6.283);const m=k.shader(new k.T.ShapeGeometry(s,90),k.VS,'uniform vec2 q;void main(){vec2 p=vP.xy;float f=n3(vec3(p*.7+q*1.5,t*.12));float g=n3(vec3(p*1.7-q,t*.1+4.));vec3 a=mix(vec3(.93,.84,.86),vec3(.62,.5,.7),smoothstep(-1.8,1.9,p.y+f*2.));a=mix(a,vec3(1.,.82,.66),smoothstep(.05,.6,g+f*.5));float b=smoothstep(.16,.0,abs(p.x+p.y*.55-1.1+q.x*3.+sin(t*.4)*.9));float c=smoothstep(.05,.0,abs(p.x+p.y*.55-.72+q.x*3.+sin(t*.4)*.9));a+=(b*.28+c*.3);float r=length(p/vec2(1.36,1.99));a*=1.-.22*smoothstep(.78,1.,r);gl_FragColor=vec4(a,1.);}',{q:{value:new k.T.Vector2()}});M.add(m);m.position.set(0,.35,.02);
  k.mesh(new k.T.CylinderGeometry(.09,.13,1.0,24),o,[0,-2.2,0],null,M);k.mesh(k.lathe([[.001,-2.55],[.28,-2.6],[.85,-2.78],[.9,-2.88]],70),o,null,null,M);
  return (t,p)=>{M.rotation.y=Math.sin(t*.35)*.5+p.x*.9;M.rotation.x=p.y*.15;m.material.uniforms.q.value.set(p.x+Math.sin(t*.35)*.25,p.y)}}});
