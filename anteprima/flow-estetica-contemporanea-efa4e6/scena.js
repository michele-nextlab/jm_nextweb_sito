/* Scena 3D di Flow Estetica Contemporanea */
Scena({z:9,
off:[0,-1.75,1.1],
offM:[0,-0.1,1],
env:["#ffffff","#cfc6ff","#7a62ff"],
init:function(k){
  const M=[],n=9;for(let j=0;j<n;j++){const g=new k.T.PlaneGeometry(16,.42,220,3),c=new k.T.Color('#3a2ad0').lerp(new k.T.Color('#ff9ec7'),j/(n-1));M.push(k.mesh(g,new k.T.MeshPhysicalMaterial({color:c.convertSRGBToLinear(),roughness:.22,clearcoat:.8,side:k.T.DoubleSide}),[0,0,0]))}
  const upd=(t,q)=>M.forEach((m,j)=>{const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++){const u=(i%221)/220,x=(u-.5)*16,r=(Math.floor(i/221)/3-.5)*.46,w=x*.42+1.2+Math.sin(t*.22)*.45+j*.13,tw=Math.sin(x*.35+t*.3+j*.22)*1.5;a.setXYZ(i,x,Math.sin(w)*1.1+Math.sin(x*.9+j*.35)*.25+(j-4)*.12+r*Math.cos(tw)+q*Math.sin(x*.5),Math.cos(w*1.2)*.9+r*Math.sin(tw)+j*.09)}a.needsUpdate=true;m.geometry.computeVertexNormals()});
  return (t,p)=>{upd(t,p.y*1.2);k.root.rotation.z=-.12;k.root.rotation.y=p.x*.25}}});
