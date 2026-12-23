// world.js: Snowy ground, starry sky and the square moon.
// ---------- snowy ground, sky, moon ----------
const snowT=tex(x=>{x.fillStyle='#dfe9ff';x.fillRect(0,0,256,256);for(let i=0;i<900;i++){x.fillStyle=`rgba(${R()<.5?255:170},${R()<.5?255:200},255,.25)`;x.fillRect(R()*256,R()*256,2,2)}},70,70);
const ground=add(new T.PlaneGeometry(400,400),std(0xffffff,{map:snowT,roughness:.95}));ground.rotation.x=-PI/2;ground.position.y=-.05;ground.castShadow=false;
const sp3=new Float32Array(2700);for(let i=0;i<900;i++){const a=R()*PI*2,e=.05+R()*1.4;sp3[i*3]=Math.cos(a)*Math.cos(e)*150;sp3[i*3+1]=Math.sin(e)*150;sp3[i*3+2]=Math.sin(a)*Math.cos(e)*150}
const sky=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,fog:false}));sky.geometry.setAttribute('position',new T.BufferAttribute(sp3,3));sky.frustumCulled=false;scene.add(sky);
const mc=document.createElement('canvas');mc.width=mc.height=256;{const x=mc.getContext('2d');x.fillStyle='#fff6d6';x.fillRect(0,0,256,256);for(let i=0;i<40;i++){x.fillStyle=`rgba(190,170,120,${.1+R()*.15})`;x.beginPath();x.arc(R()*256,R()*256,5+R()*22,0,7);x.fill()}}
const MOON=new T.Vector3(-12,40,-56);const mt=new T.CanvasTexture(mc);mt.encoding=T.sRGBEncoding;
const moon=new T.Mesh(new T.CircleGeometry(6.5,64),new T.MeshBasicMaterial({map:mt,fog:false}));moon.position.copy(MOON);scene.add(moon);
const gc=document.createElement('canvas');gc.width=gc.height=128;{const x=gc.getContext('2d'),g=x.createRadialGradient(64,64,10,64,64,64);g.addColorStop(0,'rgba(255,245,200,.55)');g.addColorStop(1,'rgba(255,245,200,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}
const halo=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(gc),fog:false,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));halo.scale.set(42,42,1);halo.position.copy(MOON);scene.add(halo);
// ---------- handwritten note in the snow ----------
function snowNote(lines,x,z,w,h){
  const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);
  const ctx=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.anisotropy=8;tex.encoding=T.sRGBEncoding;
  const draw=()=>{
    ctx.clearRect(0,0,c.width,c.height);ctx.textAlign='center';ctx.textBaseline='middle';
    lines.forEach((text,i)=>{
      let fs=c.height*(i?.3:.38);
      do{ctx.font=`700 ${fs}px Caveat,"Segoe Script","Bradley Hand",cursive`;fs-=4}while(ctx.measureText(text).width>c.width*.92);
      const y=c.height*(i?.74:.3);
      ctx.fillStyle='rgba(255,255,255,.95)';ctx.fillText(text,c.width/2+3,y+4);   // light edge of the groove
      ctx.fillStyle='rgba(70,100,150,.65)';ctx.fillText(text,c.width/2,y);          // the groove itself
    });
    tex.needsUpdate=true;
  };
  draw();document.fonts.load('700 80px Caveat').then(draw,draw);
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-2}));
  m.rotation.x=-PI/2;m.position.set(x,.06,z);scene.add(m);return m;
}
snowNote([FRIEND_NAME?'Happy Christmas, '+FRIEND_NAME:'Happy Christmas','Hope you like this'],0,20,11,3);