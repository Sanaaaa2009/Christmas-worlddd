// core.js: Renderer, scene, lights, material and mesh helpers, textures.
const T=THREE,R=Math.random,PI=Math.PI,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),$=id=>document.getElementById(id);
const touchy=matchMedia('(pointer:coarse)').matches;
$('how').textContent=touchy?'Walk with the arrow buttons. Drag the screen to look around. Tap things to interact. Turn your sound on.':'Walk with W A S D or the arrow keys (hold Shift to run). Move the mouse to look. Click things to interact. Press Esc to free the mouse. Turn your sound on.';

// ---------- renderer, scene, lights ----------
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
$('c').appendChild(renderer.domElement);
const scene=new T.Scene();scene.background=new T.Color(0x13303d);scene.fog=new T.FogExp2(0x1b3c4a,.016);
const camera=new T.PerspectiveCamera(65,1,.05,400);camera.rotation.order='YXZ';
scene.add(new T.HemisphereLight(0x8db2cc,0x2a3038,.6),new T.AmbientLight(0x3a2c3c,.55));
const moonL=new T.DirectionalLight(0x9db4ff,1.1);moonL.position.set(-14,26,-18);moonL.castShadow=true;moonL.shadow.mapSize.set(2048,2048);
Object.assign(moonL.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:80});moonL.shadow.bias=-.0004;scene.add(moonL);
const PL=(c,i,d,x,y,z,p=scene)=>{const l=new T.PointLight(c,i,d,2);l.position.set(x,y,z);p.add(l);return l};

// ---------- helpers ----------
function tex(draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.scale(.25,.25);draw(x);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;t.magFilter=T.NearestFilter;t.encoding=T.sRGBEncoding;return t}
let vox=true,_pn;const pn=()=>_pn||(_pn=(()=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');for(let i=0;i<16;i++)for(let j=0;j<16;j++){const v=200+R()*55|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(i,j,1,1)}const t=new T.CanvasTexture(c);t.magFilter=t.minFilter=T.NearestFilter;t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t})());
const std=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.8},vox&&!('map' in o)?{map:pn()}:{},o));
const add=(g,m,x=0,y=0,z=0,p=scene)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const BX=(w,h,d,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p);
const SP=(r,m,x,y,z,p,sx=1,sy=1,sz=1)=>{const o=add(vox?new T.BoxGeometry(r*1.7,r*1.7,r*1.7):new T.SphereGeometry(r,20,14),m,x,y,z,p);o.scale.set(sx,sy,sz);return o};
const CY=(a,b,h,m,x,y,z,p,s=16)=>add(vox?new T.BoxGeometry(Math.max(a,b)*1.8,h,Math.max(a,b)*1.8):new T.CylinderGeometry(a,b,h,s),m,x,y,z,p);
const solids=[],solid=(x0,z0,x1,z1)=>{const r=[x0,z0,x1,z1];solids.push(r);return r};
const inter=[],mk=(g,label,fn)=>{g.userData.act=fn;g.userData.label=label;inter.push(g);return g};
const proxy=(g,r,x,y,z)=>{const o=new T.Mesh(new T.SphereGeometry(r,6,5),new T.MeshBasicMaterial({visible:false}));o.position.set(x,y,z);g.add(o)};
const wood=std(0x5a3a20),cream=std(0xfff1dc),stone=std(0x8a8a92,{roughness:.9}),gold=std(0xd9a441,{metalness:.7,roughness:.3}),redM=std(0xb4262f),white=std(0xffffff,{roughness:1});
const logs=(a,b)=>x=>{for(let i=0;i<8;i++){x.fillStyle=i%2?a:b;x.fillRect(0,i*32,256,32);x.fillStyle='#0005';x.fillRect(0,i*32+29,256,3);x.fillStyle='#fff2';x.fillRect(0,i*32+2,256,2);for(let k=0;k<14;k++){x.fillStyle='#0002';x.fillRect(R()*256,i*32+4+R()*22,30+R()*70,1.5)}}};
const extT=tex(logs('#7d4b29','#6b3f21')),plasT=tex(x=>{x.fillStyle='#ecd7b2';x.fillRect(0,0,256,256);for(let i=0;i<500;i++){x.fillStyle=`rgba(120,80,40,${R()*.07})`;x.fillRect(R()*256,R()*256,3,3)}});
const floorT=tex(x=>{for(let i=0;i<4;i++){x.fillStyle=['#8a5a32','#7d4f2b','#93633a','#85552f'][i];x.fillRect(i*64,0,64,256);x.fillStyle='#0005';x.fillRect(i*64,0,2,256);for(let k=0;k<20;k++){x.fillStyle='#0002';x.fillRect(i*64+4+R()*56,R()*256,1,20+R()*50)}}},7,5);
const roofT=tex(x=>{for(let r=0;r<8;r++)for(let c=-1;c<5;c++){x.fillStyle=['#4a3426','#573d2b','#40291d'][(r+c+9)%3];x.fillRect(c*64+(r%2)*32,r*32,62,30)}},6,3);
const tm=(b,w,h)=>{const t=b.clone();t.needsUpdate=true;t.repeat.set(w/2.5,h/2.5);return std(0xffffff,{map:t,roughness:.85})};
const nt=tex(x=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=190+R()*65|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(i*32,j*32,32,32)}});nt.magFilter=nt.minFilter=T.NearestFilter;
const bm={},BK=(w,h,d,c,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),bm[c]||(bm[c]=std(c,{map:nt,roughness:.9})),x,y,z,p);
