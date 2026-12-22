/* Scena 3D di Genesis Beauty Center */
Scena({z:9,
off:[0,-0.5,1.1],
offM:[0,-0.45,0.85],
fisso:0,
init:function(k){
  const m=k.shader(new k.T.PlaneGeometry(16,8),k.VS,'float S(vec3 p){float d=20.,k=.62;for(int i=0;i<7;i++){float f=float(i);vec3 c=vec3(sin(t*.31+f*1.9)*(1.1+.34*f*.6),cos(t*.27+f*2.3)*.95,sin(t*.23+f)*.5);float q=length(p-c)-(.42+.17*sin(f*3.));float h=clamp(.5+.5*(d-q)/k,0.,1.);d=mix(d,q,h)-k*h*(1.-h);}return d+.018*n3(p*2.5+t*.2);}void main(){vec3 o=vec3(vP.xy*.72,4.),r=vec3(0.,0.,-1.);float z=0.,d=0.,zc=0.;bool hit=false;float mn=9.;for(int i=0;i<44;i++){d=S(o+r*z);if(d<mn){mn=d;zc=z;}if(d<.006){hit=true;break;}z+=d*.9;if(z>8.)break;}float al=1.;if(!hit){al=1.-smoothstep(.0,.022,mn);if(al<=0.)discard;z=zc;}vec3 p=o+r*z;vec2 e=vec2(.012,0.);vec3 n=normalize(vec3(S(p+e.xyy)-S(p-e.xyy),S(p+e.yxy)-S(p-e.yxy),S(p+e.yyx)-S(p-e.yyx)));float f=pow(1.-max(n.z,0.),2.2);vec3 c=mix(vec3(.36,.16,.72),vec3(.98,.55,.72),.5+.5*n.y);c=mix(c,vec3(1.,.82,.6),smoothstep(.2,1.,n.x*.6+n.y*.6));c+=pow(max(dot(n,normalize(vec3(-.4,.7,.7))),0.),50.)*.9;c=mix(c,vec3(.75,.85,1.),f*.7);gl_FragColor=vec4(c,al);}',{}, {transparent:true});
  return (t,p)=>{m.position.x=p.x*.5;m.position.y=.1-p.y*.3}}});
