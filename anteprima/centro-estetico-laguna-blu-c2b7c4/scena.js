/* Scena 3D di Laguna Blu */
Scena({z:6,
cam:[0,1.5,5],
guarda:[0,-0.2,-2],
fisso:1,
fov:50,
init:function(k){
  const m=k.shader(new k.T.PlaneGeometry(40,26,180,120),'varying float H;void main(){vU=uv;vec3 p=position;float a=n3(vec3(p.xy*.35,t*.18)),b=n3(vec3(p.xy*.9+4.,t*.3));H=a*.7+b*.25;p.z+=H*.75;vP=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
  'varying float H;uniform vec3 a;uniform vec3 b;uniform vec3 c;void main(){vec2 q=vP.xy*1.25;float w=0.;for(int i=0;i<3;i++){float f=float(i);w+=1.-abs(n3(vec3(q*(1.+f*.55)+f*7.,t*.28+f)))*2.4;}w=pow(clamp(w/3.,0.,1.),5.);vec3 x=normalize(cross(dFdx(vP),dFdy(vP)));float s=pow(max(dot(x,normalize(vec3(.35,.5,.8))),0.),60.);float d=smoothstep(-9.,8.,vP.y);vec3 o=mix(b,a,d*.55+H*.7);o=mix(o,c,w*.62*smoothstep(-6.,3.,vP.y));o+=s*.35;float f=smoothstep(12.5,5.,vP.y);gl_FragColor=vec4(mix(vec3(.02,.2,.255),o,f),1.);}',
  {a:k.u('#17a5ab'),b:k.u('#063f4e'),c:k.u('#b8fff0')},{extensions:{derivatives:true}});m.rotation.x=-1.25;m.position.y=-1.1;
  return (t,p)=>{k.root.rotation.y=p.x*.12;k.root.position.y=p.y*-.15-p.s*.6}}});
