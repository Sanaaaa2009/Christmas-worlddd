// weather.js: Falling snow.
// ---------- falling snow (never spawns inside the house) ----------
const SN=1800,sn=new Float32Array(SN*3);function flake(i){let x,z;do{x=(R()-.5)*70;z=-25+R()*70}while(Math.abs(x)<7.8&&Math.abs(z)<5.8);sn[i*3]=x;sn[i*3+2]=z}
for(let i=0;i<SN;i++){flake(i);sn[i*3+1]=R()*18}
const snow=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0xffffff,size:.14,transparent:true,opacity:.9,depthWrite:false}));snow.geometry.setAttribute('position',new T.BufferAttribute(sn,3));snow.frustumCulled=false;scene.add(snow);
