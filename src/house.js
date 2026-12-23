// house.js: The cottage: walls, windows, stepped snowy roof, porch, door, path, lanterns, pines, terraces.
// ---------- cottage shell ----------
const WH=3.8;
const FRM=std(0x4a2d17);function win(ax,f,[s,e,y0,y1]){const l=e-s,h=y1-y0,g=new T.Group();g.position.set(ax==='x'?(s+e)/2:f,(y0+y1)/2,ax==='x'?f:(s+e)/2);if(ax==='z')g.rotation.y=PI/2;scene.add(g);
  const gl=new T.Mesh(new T.PlaneGeometry(l,h),new T.MeshStandardMaterial({color:0xcfe0ff,emissive:0xffa940,emissiveIntensity:1.3,transparent:true,opacity:.42,roughness:.05}));g.add(gl);
  [[l+.16,.1,0,h/2],[l+.16,.1,0,-h/2],[.1,h,l/2,0],[.1,h,-l/2,0],[.05,h,0,0],[l,.05,0,0]].forEach(a=>BX(a[0],a[1],.38,FRM,a[2],a[3],0,g))}
function wall(ax,f,lo,hi,holes,out){const segs=[];let cur=lo;holes.sort((a,b)=>a[0]-b[0]);
  holes.forEach(h=>{if(h[0]>cur)segs.push([cur,h[0],0,WH]);if(h[2]>0)segs.push([h[0],h[1],0,h[2]]);if(h[3]<WH)segs.push([h[0],h[1],h[3],WH]);cur=h[1];if(h[2]>0)win(ax,f,h)});
  if(cur<hi)segs.push([cur,hi,0,WH]);
  segs.forEach(([a,b,y0,y1])=>{const l=b-a,h=y1-y0,e=tm(extT,l,h),i=tm(plasT,l,h),m=[e,e,e,e,e,e];
    if(out){m[(ax==='x'?(out>0?4:5):(out>0?0:1))^1]=i}else m.fill(i);
    const o=new T.Mesh(ax==='x'?new T.BoxGeometry(l,h,.3):new T.BoxGeometry(.3,h,l),m);o.position.set(ax==='x'?(a+b)/2:f,(y0+y1)/2,ax==='x'?f:(a+b)/2);o.castShadow=o.receiveShadow=true;scene.add(o)})}
wall('x',-5,-7.15,7.15,[[-5.7,-3.3,.9,2.7],[3.3,5.7,.9,2.7]],-1);
wall('x',5,-7.15,7.15,[[-.85,.85,0,2.6],[-5.5,-3.2,.9,2.7],[3.2,5.5,.9,2.7]],1);
wall('z',-7,-5.15,5.15,[[2,4.2,.9,2.7]],-1);wall('z',7,-5.15,5.15,[[-3.2,-.8,.9,2.7]],1);wall('z',2.5,-5,5,[[0,2.2,0,2.7]],0);
solid(-7.3,-5.4,7.3,-4.8);solid(-7.3,4.8,-.85,5.4);solid(.85,4.8,7.3,5.4);const doorR=solid(-.85,4.8,.85,5.4);solid(-7.4,-5.4,-6.7,5.4);solid(6.7,-5.4,7.4,5.4);solid(2.3,-5,2.7,0);solid(2.3,2.2,2.7,5);
add(new T.BoxGeometry(14.3,.2,10.3),std(0xffffff,{map:floorT,roughness:.6}),0,-.1,0);
 BX(14.5,.2,10.5,tm(plasT,14,10),0,WH+.1,0);[-4.5,0,4.5].forEach(x=>BX(.3,.3,10.2,wood,x,WH-.15,0));
const roofM=std(0x5e3d22),snowTop=std(0xffffff,{roughness:1}),roofA=[roofM,roofM,snowTop,roofM,roofM,roofM];
for(let k=0;k<6;k++)BX(15.8,1,2*(5.8-k),roofA,0,WH+.7+k,0);
for(let k=0;k<5;k++)[-7,7].forEach(x=>BX(.3,1,2*(5.15-k),tm(extT,6,1),x,WH+.7+k,0));
BX(1,WH+7,1.8,stone,-7.55,(WH+7)/2,-1.5);BX(1.3,.3,2.1,white,-7.55,WH+7.15,-1.5);
BX(5.4,.5,2.4,roofA,0,3.2,6.3);BX(3.8,.5,1.4,roofA,0,3.7,5.8);[-2.3,2.3].forEach(x=>{BX(.3,3,.3,wood,x,1.5,7.3);solid(x-.4,6.9,x+.4,7.7)});

BX(5,.2,2.4,std(0xffffff,{map:floorT}),0,.1,6.3);BX(2.4,.12,.6,wood,0,.06,7.8);
const door=new T.Group();door.position.set(-.85,0,5);scene.add(door);
BX(1.66,2.58,.12,std(0x6a3f1f),.83,1.29,0,door);[.9,1.9].forEach(y=>BX(1.1,.8,.05,std(0x7a4b26),.83,y,.08,door));SP(.06,gold,1.45,1.25,.1,door);
const wr=add(new T.TorusGeometry(.26,.08,10,24),std(0x1d6a38),.83,1.85,.14,door);BX(.2,.1,.05,redM,.83,1.58,.2,door);
let doorA=0,shake=0;
// outdoor warm light from the windows and a lantern at the door
[[-4.35,1.7,6.4],[4.35,1.7,6.4]].forEach(a=>PL(0xffb45a,1.1,10,...a));
// path, lanterns, pines, snowman
for(let i=0;i<10;i++)BX(1.8,.04,1,std(0xa6b6cf),0,.02,7.6+i);
const dirtM=std(0x6b4a2e),snowM=std(0xf4f8ff,{roughness:1}),frameD=std(0x3a2414),lanG=new T.MeshBasicMaterial({color:0xffc864}),tops=[dirtM,dirtM,snowM,dirtM,dirtM,dirtM];
const terr=(x,z,w,d,h)=>{add(new T.BoxGeometry(w,h,d),tops,x,h/2,z);solid(x-w/2,z-d/2,x+w/2,z+d/2)};
const lantern=(x,y,z,light)=>{add(new T.BoxGeometry(1.1,.4,1.1),tops,x,y+.2,z);solid(x-.55,z-.55,x+.55,z+.55);const b=y+.4;BX(.34,.46,.34,lanG,x,b+.3,z).castShadow=false;[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(a=>BX(.07,.56,.07,frameD,x+a[0],b+.3,z+a[1]));BX(.5,.08,.5,frameD,x,b+.62,z);BX(.5,.08,.5,frameD,x,b+.02,z);BX(.22,.1,.22,frameD,x,b+.72,z);if(light)PL(0xffbf70,1,8,x,b+.5,z)};
[[-2.6,10],[2.6,10],[-2.6,14.5],[2.6,14.5]].forEach((a,i)=>lantern(a[0],0,a[1],i<2));
terr(-10,11,6,5,.7);terr(-11,11,3,3,1.4);lantern(-8.8,.7,12.6,false);terr(10,11,6,5,.7);terr(11,11,3,3,1.4);lantern(8.8,.7,12.6,false);terr(-11,0,4,6,.7);terr(11,-1,4,6,.7);lantern(-11,.7,2.6,false);lantern(11,.7,1.6,false);
const pgreen=[std(0x1d5a34),std(0x174a2b)];
const pineV=(x,z,s)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);BX(1,3,1,std(0x4a3020),0,1.5,0,g);[9,7,7,5,5,3,3,1,1].forEach((w,t)=>{const m=pgreen[t%2];BX(w,1,w,[m,m,snowM,m,m,m],0,2+t,0,g)});solid(x-.5*s,z-.5*s,x+.5*s,z+.5*s)};

[-4.35,4.35].forEach(x=>{BX(2.4,.4,.55,wood,x,.7,5.45);for(let i=0;i<7;i++){BX(.14,.14,.14,std(0xd62839,{emissive:0x500000,emissiveIntensity:.3}),x-1+i*.33,1.02+R()*.08,5.45+(R()-.5)*.2);BX(.1,.2,.1,std(0x2e8b4f),x-1+i*.33+.1,.93,5.5)}});
const fence=(x0,z0,x1,z1)=>{const n=Math.max(1,Math.round(Math.hypot(x1-x0,z1-z0)));for(let i=0;i<=n;i++)BX(.16,.95,.16,wood,x0+(x1-x0)*i/n,.68,z0+(z1-z0)*i/n);[.95,.6].forEach(y=>BX(Math.abs(x1-x0)||.1,.1,Math.abs(z1-z0)||.1,wood,(x0+x1)/2,y,(z0+z1)/2));solid(Math.min(x0,x1)-.15,Math.min(z0,z1)-.15,Math.max(x0,x1)+.15,Math.max(z0,z1)+.15)};
fence(-2.5,5.4,-2.5,7.6);fence(2.5,5.4,2.5,7.6);fence(-2.5,7.6,-1.3,7.6);fence(1.3,7.6,2.5,7.6);
{const g=new T.Group();g.position.set(-5.5,0,11);scene.add(g);SP(.55,white,0,.5,0,g);SP(.4,white,0,1.2,0,g);SP(.3,white,0,1.75,0,g);const k=std(0x111111);SP(.04,k,-.1,1.8,.27,g);SP(.04,k,.1,1.8,.27,g);
  add(new T.ConeGeometry(.05,.3,8),std(0xff7a1c),0,1.72,.4,g).rotation.x=PI/2;add(new T.TorusGeometry(.3,.06,8,16),redM,0,1.5,0,g).rotation.x=PI/2;CY(.22,.22,.28,k,0,2.1,0,g);CY(.34,.34,.03,k,0,1.96,0,g);solid(-6.2,10.4,-4.8,11.6)}
