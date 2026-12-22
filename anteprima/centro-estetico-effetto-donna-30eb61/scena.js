/* Scena 3D di Effetto Donna */
Scena({z:6.2,
fisso:1,
init:function(k){
  k.shader(new k.T.PlaneGeometry(13,10,220,170),'float S(vec2 p){float a=p.x*.8+p.y*1.1;return sin(a*1.6+n3(vec3(p*.35,t*.1))*4.+t*.35)*.38+sin(a*3.4-p.y*.8+t*.22)*.13+n3(vec3(p*.5,t*.12))*.7;}void main(){vU=uv;vec3 p=position;p.z+=S(p.xy);float e=.03;vN=normalize(vec3(S(p.xy-vec2(e,0.))-S(p.xy+vec2(e,0.)),S(p.xy-vec2(0.,e))-S(p.xy+vec2(0.,e)),2.*e));vP=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
  'uniform vec3 a;uniform vec3 b;uniform vec3 c;void main(){vec3 n=normalize(vN);float d=max(dot(n,normalize(vec3(-.5,.6,.75))),0.);float s=pow(max(dot(n,normalize(vec3(-.25,.35,.95))),0.),26.);float r=pow(1.-abs(n.z),2.);vec3 o=mix(a,b,smoothstep(.25,.95,d));o=mix(o,c,s*.55);o+=c*r*.2;gl_FragColor=vec4(o,1.);}',
  {a:k.u('#3d0215'),b:k.u('#b01645'),c:k.u('#ffb9c4')});
  return (t,p)=>{k.root.rotation.y=p.x*.18;k.root.rotation.x=p.y*.12}}});
