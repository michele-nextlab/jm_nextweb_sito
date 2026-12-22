/* Scena 3D di Maura Estetica */
Scena({z:9,
off:[0,0.35,0.92],
offM:[0,0.3,0.95],
env:["#ffffff","#e8e5da","#8a948f"],
init:function(k){
  const S=[],C=['#5d6b6a','#a9a593','#d9d3c3','#7c8c88','#c4b79c','#eeeae0'];let y=-2.3;[[1.75,.5],[1.4,.44],[1.12,.38],[.84,.32],[.58,.27],[.34,.23]].forEach((q,i)=>{const g=new k.T.SphereGeometry(1,64,40),a=g.attributes.position;for(let j=0;j<a.count;j++){const X=a.getX(j),Y=a.getY(j),Z=a.getZ(j),f=1+.09*Math.sin(X*2.1+i*3)+.07*Math.cos(Z*2.4+i);a.setXYZ(j,X*q[0]*f,Math.sign(Y)*Math.pow(Math.abs(Y),.8)*q[1],Z*q[0]*.8*f)}g.computeVertexNormals();y+=q[1];const m=k.mesh(g,k.mat(C[i],{r:.62}),[Math.sin(i*2.4)*.14,y,0]);m.b=[m.position.x,y];y+=q[1]*.93;S.push(m)});
  const w=k.shader(new k.T.PlaneGeometry(26,14),k.VS,'void main(){float d=length(vP.xy*vec2(1.,1.6));float r=sin(d*5.2-t*1.1);gl_FragColor=vec4(mix(vec3(.78,.77,.71),vec3(.96,.95,.92),.5+.5*r),(.55*smoothstep(7.,1.5,d)));}',{}, {transparent:true,depthWrite:false});w.rotation.x=-1.25;w.position.y=-2.35;
  return (t,p)=>{S.forEach((m,i)=>{m.position.x=m.b[0]+Math.sin(t*.6+i*.5)*.02*i+p.x*.1*i;m.rotation.z=Math.sin(t*.6+i*.5)*.012*i-p.x*.04*i;m.rotation.y=i*1.3+Math.sin(t*.2)*.2;m.position.y=m.b[1]+p.s*i*.35})}}});
