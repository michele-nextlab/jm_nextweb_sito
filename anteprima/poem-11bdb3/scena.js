/* Scena 3D di Poem */
Scena({z:8.2,
fisso:1,
env:["#ffffff","#e4e9f0","#8c9cb3"],
init:function(k){
  const c=document.createElement('canvas');c.width=1024;c.height=1400;const x=c.getContext('2d');x.fillStyle='#fbfaf6';x.fillRect(0,0,1024,1400);x.fillStyle='#22304a';x.font='italic 70px Georgia,serif';['Chiudi gli occhi.','Il telefono tace,','la schiena scende,','il tempo si allarga.','','Quando li riapri','sei di nuovo tu.'].forEach((r,i)=>x.fillText(r,150,300+i*120));const tx=new k.T.CanvasTexture(c);tx.encoding=k.T.sRGBEncoding;tx.anisotropy=8;
  const P=[];for(let j=0;j<5;j++){const g=new k.T.PlaneGeometry(2.5,3.4,30,40),m=k.mesh(g,new k.T.MeshStandardMaterial({color:0xffffff,map:tx,roughness:.85,side:k.T.DoubleSide}),[(j-2)*2.75,[.1,-.4,0,.35,-.25][j],[-.9,.2,1,-.2,-1.1][j]]);m.B=g.attributes.position.array.slice();m.j=j;m.p=m.position.clone();P.push(m)}
  return (t,p)=>P.forEach(m=>{const a=m.geometry.attributes.position,b=m.B;for(let i=0;i<a.count;i++){const X=b[i*3],Y=b[i*3+1];a.setZ(i,Math.sin(Y*.9+t*.7+m.j*1.3)*.22+Math.sin(X*1.1+Y*.5+t*.5)*.16)}a.needsUpdate=true;m.geometry.computeVertexNormals();m.rotation.set(Math.sin(t*.3+m.j)*.08,Math.sin(t*.25+m.j*2)*.25+p.x*.4,[.12,-.09,.03,-.12,.08][m.j]);m.position.y=m.p.y+Math.sin(t*.5+m.j)*.12+p.s*(m.j%2?1:.4)})}});
