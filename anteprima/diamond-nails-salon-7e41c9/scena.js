/* Scena 3D di Diamond Nails Salon */
Scena({z:9,
off:[2.3,0.1,1],
offM:[0,1.9,1],
env:["#ffffff","#b9c8f5","#2a3580"],
lampi:5,
forza:1.15,
init:function(k){
  const D=(s,x,y,z)=>{const n=8,A=[],V=(r,y,o)=>{const q=[];for(let i=0;i<n;i++){const a=(i+o)/n*6.283;q.push([Math.cos(a)*r,y,Math.sin(a)*r])}return q};const tb=V(1.0,.72,0),st=V(1.42,.5,.5),gi=V(1.78,.14,0),g2=V(1.78,.14,.5),lo=V(.85,-.95,.5),T=(a,b,c)=>A.push(...a,...b,...c),m=i=>i%n;for(let i=0;i<n;i++){T([0,.72,0],tb[m(i+1)],tb[i]);T(tb[i],tb[m(i+1)],st[i]);T(tb[i],st[i],gi[i]);T(tb[i],gi[i],st[m(i+n-1)]);T(st[i],g2[i],gi[i]);T(st[i],gi[m(i+1)],g2[i]);T(gi[i],g2[i],lo[i]);T(g2[i],gi[m(i+1)],lo[i]);T(gi[m(i+1)],lo[m(i+1)],lo[i]);T(lo[i],lo[m(i+1)],[0,-1.75,0])}
   const g=new k.T.BufferGeometry();g.setAttribute('position',new k.T.Float32BufferAttribute(A,3));g.computeVertexNormals();const h=new k.T.Group();h.position.set(x,y,z);h.scale.setScalar(s);k.root.add(h);h.b=[x,y];
   const sh=k.shader(g,k.VS,'float b(float x){return smoothstep(0.,1.,x);}void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 v=normalize(cameraPosition-vW);if(dot(n,v)<0.)n=-n;vec3 r=reflect(-v,n);float f=pow(1.-max(dot(n,v),0.),3.);vec3 q=refract(-v,n,.42);float a=dot(q,vec3(4.1,6.3,2.7))+t*.18;vec3 d=.5+.5*cos(6.283*(a+vec3(0.,.055,.11)));float s=smoothstep(.35,.95,.5+.5*sin(r.x*5.+r.y*7.));vec3 c=mix(vec3(.24,.33,.72),vec3(.93,.97,1.),d*.75+s*.25);c=mix(c,vec3(1.),f*.8);c+=pow(max(dot(r,normalize(vec3(.4,.8,.5))),0.),24.);c+=pow(max(dot(r,normalize(vec3(-.6,.3,.7))),0.),40.)*vec3(1.,.85,.95);gl_FragColor=vec4(c,1.);}',{}, {extensions:{derivatives:true},side:2});h.add(sh);return h};
  const L=[D(1.18,0,.25,0),D(.32,-2.1,1.7,-.6),D(.26,1.95,-1.75,.5),D(.2,-1.75,-1.7,.8)];k.punti(26,i=>[Math.sin(i*5.3)*3.2,Math.cos(i*3.7)*2.8,Math.sin(i)*1.2],'#ffffff',.24,{add:0,op:.95});
  return (t,p)=>L.forEach((h,i)=>{h.rotation.set(.38+p.y*.5+Math.sin(t*.4+i)*.08,t*(.22+i*.08)+p.x*1.5,Math.sin(t*.3+i)*.14+i*.3);h.position.y=h.b[1]+Math.sin(t*.7+i*1.4)*.12})}});
