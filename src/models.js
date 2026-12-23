// models.js: your own 3D models (.glb). Placed from config.js, or uploaded live with "+ Add 3D model" / drag and drop.
const glb=THREE.GLTFLoader?new THREE.GLTFLoader():null;
let sel=null;
function loadGLB(src,done){
  if(!glb)return toast('The GLB loader is missing (vendor/GLTFLoader.js).');
  glb.load(src,g=>done(g.scene),undefined,()=>toast('Could not load that model. Models inside assets/ need a local web server such as VS Code Live Server.'));
}
// Fit a loaded model to a height, stand it on the floor, and make it clickable.
function place(scn,o){
  const h=new T.Group(),size=new T.Box3().setFromObject(scn).getSize(new T.Vector3());
  scn.scale.setScalar((o.height||1.5)/(size.y||1));
  const b=new T.Box3().setFromObject(scn),c=b.getCenter(new T.Vector3());
  scn.position.set(-c.x,-b.min.y,-c.z);
  scn.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});
  h.add(scn);h.position.set(...o.pos);h.rotation.y=(o.rot||0)*PI/180;h.scale.setScalar(o.scale||1);h.userData.o=o;scene.add(h);
  if(o.solid){const q=new T.Box3().setFromObject(h);solid(q.min.x,q.min.z,q.max.x,q.max.z)}
  mk(h,o.label||'Look closer',()=>o.editable?select(h):(o.message&&toast(o.message)));
  return h;
}
CUSTOM_MODELS.forEach(o=>loadGLB(o.file,scn=>place(scn,Object.assign({pos:[0,0,0]},o))));

// ---- live uploader ----
function addFile(f){
  if(!/\.glb$/i.test(f.name))return toast('Please choose a .glb file.');
  toast('Loading '+f.name+'...');
  loadGLB(URL.createObjectURL(f),scn=>{
    const o={file:f.name,pos:[px-Math.sin(yaw)*3,0,pz-Math.cos(yaw)*3],rot:0,scale:1,height:1.5,label:f.name.replace(/\.glb$/i,''),editable:true};
    select(place(scn,o));
  });
}
function openPicker(){if(document.pointerLockElement)document.exitPointerLock();$('file').click()}
$('addm').onclick=openPicker;
addEventListener('keydown',e=>{if(started&&!cardOpen&&e.code==='KeyM')openPicker()});
$('file').onchange=e=>{[...e.target.files].forEach(addFile);e.target.value=''};
addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',e=>{e.preventDefault();[...e.dataTransfer.files].forEach(addFile)});

// ---- placement panel ----
function select(h){sel=h;$('en').textContent=h.userData.o.label;$('edit').hidden=false;if(document.pointerLockElement)document.exitPointerLock()}
const nudge={
  rl:h=>h.rotation.y+=PI/12, rr:h=>h.rotation.y-=PI/12,
  sm:h=>h.scale.multiplyScalar(.9), bg:h=>h.scale.multiplyScalar(1.1),
  up:h=>h.position.y+=.1, dn:h=>h.position.y-=.1,
  fw:h=>{h.position.x-=Math.sin(yaw)*.25;h.position.z-=Math.cos(yaw)*.25},
  bk:h=>{h.position.x+=Math.sin(yaw)*.25;h.position.z+=Math.cos(yaw)*.25},
  l:h=>{h.position.x-=Math.cos(yaw)*.25;h.position.z+=Math.sin(yaw)*.25},
  r:h=>{h.position.x+=Math.cos(yaw)*.25;h.position.z-=Math.sin(yaw)*.25}
};
$('edit').onclick=e=>{
  const a=e.target.dataset.a;if(!a||!sel)return;
  if(nudge[a])nudge[a](sel);
  else if(a==='done')$('edit').hidden=true;
  else if(a==='del'){scene.remove(sel);inter.splice(inter.indexOf(sel),1);sel=null;$('edit').hidden=true}
  else if(a==='copy'){
    const p=sel.position,o=sel.userData.o,s=`{file:"assets/models/${o.file}", pos:[${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)}], rot:${Math.round(sel.rotation.y*180/PI)}, scale:${sel.scale.x.toFixed(2)}, height:${o.height}, label:"${o.label}"},`;
    (navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>toast('Copied! Paste it into CUSTOM_MODELS in src/config.js and keep the file in assets/models/.'),()=>prompt('Copy this into CUSTOM_MODELS in src/config.js:',s));
  }
};
// ---------- CLIMBING SHOES GIFT ----------

let climbingShoes = null;

loadGLB('assets/models/climbing-shoes.glb', scn => {
  climbingShoes = new T.Group();

  const size = new T.Box3().setFromObject(scn).getSize(new T.Vector3());

  // Normalize the model so it fits the gift.
  scn.scale.setScalar(0.9 / Math.max(size.x, size.y, size.z));

  const box = new T.Box3().setFromObject(scn);
  const center = box.getCenter(new T.Vector3());

  scn.position.set(-center.x, -box.min.y, -center.z);

  scn.traverse(m => {
    if (m.isMesh) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });

  climbingShoes.add(scn);
  climbingShoes.visible = false;
  scene.add(climbingShoes);
});

let pairOfSocks = null;

loadGLB('assets/models/pair-of-socks.glb', scn => {
  console.log('SOCKS MODEL LOADED');
  pairOfSocks = new T.Group();

  const size = new T.Box3().setFromObject(scn).getSize(new T.Vector3());

  scn.scale.setScalar(0.9 / Math.max(size.x, size.y, size.z));

  const box = new T.Box3().setFromObject(scn);
  const center = box.getCenter(new T.Vector3());

  scn.position.set(-center.x, -box.min.y, -center.z);

  scn.traverse(m => {
    if (m.isMesh) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });

  pairOfSocks.add(scn);
  pairOfSocks.visible = false;
  scene.add(pairOfSocks);
});

// ---------- MCLAREN ----------
loadGLB('assets/models/mclaren.glb', scn => {
  const car = place(scn, {
    file: 'mclaren.glb',
    pos: [10.49, 0, 29],
    rot: 0,
    scale: 1,
    height: 1.5,
    label: 'McLaren',
    editable: false,
    solid: false
  });

  window.mclaren = car;

  car.userData.act = () => {
    if (!started || driving) return;

    driving = true;
    carSpeed = 0;
    toast('You are driving! WASD to move. E to exit.');
  };
});