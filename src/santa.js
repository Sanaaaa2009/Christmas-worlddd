// santa.js: Santa, reindeer and the sparkle trail (rare event across the moon).
// ---------- Santa and the reindeer (rare, crossing the moon) ----------
const santa=new T.Group();santa.visible=false;scene.add(santa);
{const m=new T.MeshBasicMaterial({color:0x070b1a,fog:false}),A=(p,geo,x,y,z,rz=0,sx=1,sy=1,sz=1)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.z=rz;o.scale.set(sx,sy,sz);p.add(o);return o};
  A(santa,new T.BoxGeometry(3,.9,1.3),0,.6,0);A(santa,new T.BoxGeometry(.4,1.4,1.3),-1.55,1.15,0,.2);A(santa,new T.TorusGeometry(.6,.1,6,14,PI),1.6,.7,0,PI/2*3);[-.5,.5].forEach(z=>A(santa,new T.BoxGeometry(3.8,.1,.1),0,0,z));
  A(santa,new T.SphereGeometry(.55,10,8),-.2,1.5,0,0,1,1.1,1);A(santa,new T.SphereGeometry(.3,10,8),0,2.2,0);A(santa,new T.ConeGeometry(.3,.7,8),-.2,2.7,0,.5);A(santa,new T.SphereGeometry(.1,8,6),-.55,3,0);A(santa,new T.SphereGeometry(.7,10,8),-1.3,1.6,0);
  A(santa,new T.CylinderGeometry(.03,.03,10,4),6,.95,0,PI/2);
  for(let i=0;i<4;i++){const d=new T.Group();d.position.set(4+i*2.7,.5+(i%2)*.3,0);santa.add(d);A(d,new T.SphereGeometry(.5,10,8),0,0,0,0,1.5,.75,.75);A(d,new T.CylinderGeometry(.14,.2,.8,6),.75,.45,0,-.6);A(d,new T.SphereGeometry(.26,10,8),1.15,.85,0,0,1.3,.9,.9);
    [.95,1.2].forEach((x,k)=>{A(d,new T.CylinderGeometry(.03,.03,.8,4),x,1.4,0,k?-.5:.4);A(d,new T.CylinderGeometry(.025,.025,.35,4),x+(k?.2:-.2),1.65,0,k?.4:-.5)});
    [[.55,-.45,.8],[.4,-.45,.5],[-.5,-.45,-.7],[-.65,-.45,-.9]].forEach(l=>A(d,new T.CylinderGeometry(.06,.05,.9,5),l[0],l[1],0,l[2]));
    if(i===3)A(d,new T.SphereGeometry(.1,8,6),1.45,.8,0).material=new T.MeshBasicMaterial({color:0xff3030,fog:false})}
  santa.scale.setScalar(.8)}
const TR=300,trp=new Float32Array(TR*3),trc=new Float32Array(TR*3),trl=new Float32Array(TR);let tri=0;
const trail=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({size:.7,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));
trail.geometry.setAttribute('position',new T.BufferAttribute(trp,3));trail.geometry.setAttribute('color',new T.BufferAttribute(trc,3));trail.frustumCulled=false;scene.add(trail);
let santaT=-1,santaNext=55;
function updSanta(dt,t){if(santaT<0&&gt>santaNext){santaT=0;santaNext=gt+150;santa.visible=true;hint('Look up! Something is crossing the moon...',9000)}
  if(santaT>=0){santaT+=dt;const u=santaT/24,x=-60+u*105;santa.position.set(x,MOON.y-.5+Math.sin(u*PI*3)*1.1,-47);
    for(let k=0;k<2;k++){const i=tri++%TR;trp[i*3]=x-3.5+R()*.6;trp[i*3+1]=santa.position.y+.5+(R()-.5)*1.2;trp[i*3+2]=-47+(R()-.5);trl[i]=1}
    if(u>=1){santaT=-1;santa.visible=false}}
  for(let i=0;i<TR;i++){trl[i]=Math.max(0,trl[i]-dt*.45);trp[i*3+1]-=dt*.5;const l=trl[i];trc[i*3]=l;trc[i*3+1]=l*.85;trc[i*3+2]=l*.45}trail.geometry.attributes.position.needsUpdate=trail.geometry.attributes.color.needsUpdate=true}
