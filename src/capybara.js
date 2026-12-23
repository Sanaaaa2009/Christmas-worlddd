// capybara.js: The chibi capybara and its walk, knock, envelope delivery.
// ---------- chibi capybara ----------
function makeCapy(){vox=false;const g=new T.Group(),fur=std(0xb98048,{roughness:.9}),dk=std(0x9a6a3a,{roughness:.9}),lt=std(0xdcae78,{roughness:.9}),blk=std(0x120a08,{roughness:.15,metalness:.2}),wh=new T.MeshBasicMaterial({color:0xffffff}),pk=new T.MeshBasicMaterial({color:0xff9aa2,transparent:true,opacity:.7});
  const body=new T.Group();g.add(body);SP(.5,fur,0,.62,0,body,1,.85,1.2);SP(.4,lt,0,.5,.12,body,.95,.6,1.05);
  const head=new T.Group();head.position.set(0,1,.36);body.add(head);SP(.5,fur,0,.12,.12,head,1.12,.95,1);SP(.2,lt,0,-.02,.52,head,1.25,.85,1);SP(.06,blk,0,.08,.7,head);
  [-1,1].forEach(s=>{SP(.085,blk,s*.2,.2,.47,head,1,1.2,.7);SP(.03,wh,s*.18,.26,.54,head);SP(.09,pk,s*.33,.04,.4,head,1,.7,.5);SP(.11,dk,s*.32,.58,.08,head,1,1,.6)});
  const legs=[[-.3,.45],[.3,.45],[-.3,-.4],[.3,-.4]].map(([x,z])=>{const l=new T.Group();l.position.set(x,.4,z);body.add(l);CY(.11,.1,.3,dk,0,-.15,0,l,12);SP(.12,dk,0,-.3,.03,l,1,.6,1.2);return l});
  const scarf=add(new T.TorusGeometry(.42,.1,12,28),redM,0,.86,.3,body);scarf.rotation.x=PI/2;BX(.16,.5,.06,redM,.28,.62,.62,body).rotation.z=.15;BX(.16,.4,.06,std(0xfff1dc),.28,.6,.63,body).scale.set(.3,.3,1);
  const env=new T.Group();env.position.set(0,.55,.85);env.rotation.x=PI/2;body.add(env);BX(.5,.03,.36,cream,0,0,0,env);BX(.1,.04,.1,redM,0,0,0,env);
  g.scale.setScalar(.9);scene.add(g);vox=true;return{g,body,head,legs,env}}
const cp=makeCapy();cp.g.position.set(15,0,10);cp.g.rotation.y=PI*1.1;cp.g.visible=false;proxy(cp.g,.9,0,.8,.2);mk(cp.g,'Say hi',()=>toast('The capybara blinks happily and wiggles its little scarf.'));
const envW=new T.Group();envW.visible=false;scene.add(envW);BX(.5,.03,.36,cream,0,0,0,envW);BX(.1,.04,.1,redM,0,0,0,envW);proxy(envW,.45,0,.1,0);
const envRing=add(new T.TorusGeometry(.3,.015,6,28),new T.MeshBasicMaterial({color:0xffd98a}),0,.03,0,envW);envRing.rotation.x=PI/2;const envL=PL(0xffd98a,0,3,0,.5,0,envW);
let envReady=false;mk(envW,'Open the letter',()=>{if(envReady)card(LETTER_TITLE,LETTER)});
const path=[[15,10],[6,8.8],[.5,6.3]];let seg=1,cs='wait',ct=0,prevP=0,envT=0,envFrom=new T.Vector3();
const angD=(a,b)=>((a-b+PI)%(PI*2)+PI*2)%(PI*2)-PI;
function updCapy(dt,t){const {g,body,head,legs,env}=cp;
  if(cs==='wait'){ct+=dt;if(ct>1.5){cs='walk';cp.g.visible=true;hint('Something is coming up the snowy path...',6000)}return}
  if(cs==='walk'){const p=path[seg],dx=p[0]-g.position.x,dz=p[1]-g.position.z,d=Math.hypot(dx,dz),st=1.5*dt;
    if(d<st){seg++;if(seg>=path.length){cs='turn';ct=0}}else{g.position.x+=dx/d*st;g.position.z+=dz/d*st;g.rotation.y+=angD(Math.atan2(dx,dz),g.rotation.y)*Math.min(1,dt*6)}
    legs.forEach((l,i)=>l.rotation.x=Math.sin(t*9+(i%2)*PI)*.6);body.position.y=Math.abs(Math.sin(t*9))*.06;head.rotation.x=Math.sin(t*9)*.05;g.position.y=clamp((7.6-g.position.z)/.6,0,1)*.2}
  else if(cs==='turn'){ct+=dt;g.rotation.y+=angD(PI,g.rotation.y)*Math.min(1,dt*6);legs.forEach(l=>l.rotation.x*=.8);body.position.y*=.8;if(ct>.7){cs='knock';ct=0;prevP=0}}
  else if(cs==='knock'){ct+=dt;const p=(ct%.6)/.6,k=Math.floor(ct/.6);legs[1].rotation.x=k<3?-1.4*Math.sin(p*PI):0;body.position.y=k<3?.03*Math.sin(p*PI):0;if(k<3&&prevP<.5&&p>=.5){knockSound();shake=.5}prevP=p;if(ct>2.9){cs='place';ct=0;g.updateMatrixWorld(true);env.getWorldPosition(envFrom);envW.position.copy(envFrom);envW.rotation.set(0,g.rotation.y,0);env.visible=false;envW.visible=true;envRing.visible=false}}
  else if(cs==='place'){ct+=dt;const u=clamp(ct/1,0,1);envW.position.set(envFrom.x+(.55-envFrom.x)*u,envFrom.y+(.25-envFrom.y)*u+Math.sin(u*PI)*.3,envFrom.z+(5.6-envFrom.z)*u);envW.rotation.y=g.rotation.y*(1-u);body.position.y=-.1*Math.sin(u*PI);head.rotation.x=.3*Math.sin(u*PI);if(u>=1&&ct>1.3){cs='look';ct=0}}
  else if(cs==='look'){ct+=dt;head.rotation.y=Math.sin(ct*2.2)*.9;head.rotation.x=Math.sin(ct*1.3)*.1;if(ct>3.2){cs='aside';envReady=true;envRing.visible=true;hint('The bear left an envelope by the door. Click it to read.',9000)}}
  else if(cs==='aside'){const dx=2.4-g.position.x,dz=6.6-g.position.z,d=Math.hypot(dx,dz),st=1.2*dt;head.rotation.y*=.9;if(d<st)cs='idle';else{g.position.x+=dx/d*st;g.position.z+=dz/d*st;g.rotation.y+=angD(Math.atan2(dx,dz),g.rotation.y)*Math.min(1,dt*6)}legs.forEach((l,i)=>l.rotation.x=Math.sin(t*9+(i%2)*PI)*.6);body.position.y=Math.abs(Math.sin(t*9))*.06}
  else{head.rotation.y*=.95;body.scale.y=1+.01*Math.sin(t*2);const dx=camera.position.x-g.position.x,dz=camera.position.z-g.position.z;if(Math.hypot(dx,dz)<9)head.rotation.y=clamp(angD(Math.atan2(dx,dz),g.rotation.y),-.9,.9)*.8}
  if(envReady){envRing.scale.setScalar(1+.15*Math.sin(t*3));envL.intensity=1.2+.8*Math.sin(t*3)}}
