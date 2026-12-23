
// controls.js: HUD, keyboard/mouse/touch input, collisions, interaction.

// ---------- UI, INPUT, COLLISIONS ----------
const keys = {}, pad = {};

let yaw = 0, pitch = 0, px = 0, pz = 34;
let vx = 0, vz = 0, gt = 0;
let started = false, cardOpen = false, locked = false;
let bob = 0, hintT, toastT;

// ---------- CAR STATE ----------
let driving = false;
let carSpeed = 0;

// ---------- UI FUNCTIONS ----------
function hint(s, ms = 6000) {
  const h = $('hint');
  h.textContent = s;
  h.style.opacity = 1;
  clearTimeout(hintT);
  hintT = setTimeout(() => h.style.opacity = 0, ms);
}

function toast(s) {
  const e = $('toast');
  e.textContent = s;
  e.style.opacity = 1;
  clearTimeout(toastT);
  toastT = setTimeout(() => e.style.opacity = 0, 3200);
}

function card(t, b, cls) {
  if (document.pointerLockElement) document.exitPointerLock();
  cardOpen = true;
  $('ct').textContent = t;
  $('cb').textContent = b;
  $('pane').className = 'pane l';
  $('card').hidden = false;
}

$('cx').onclick = () => {
  $('card').hidden = true;
  cardOpen = false;
  if (!touchy) renderer.domElement.requestPointerLock?.();
};

$('go').onclick = () => {
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {}

  started = true;
  $('addm').hidden = false;
  $('start').hidden = true;
  $('cross').style.display = touchy ? 'none' : 'block';

  if (touchy) $('pad').style.display = 'grid';
  else renderer.domElement.requestPointerLock?.();

  hint('Welcome. Walk up to the cottage.', 6000);
};

// ---------- MOUSE / POINTER LOCK ----------
const cv = renderer.domElement;

document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === cv;
});

// ---------- KEYBOARD CONTROLS ----------
addEventListener('keydown', e => {
  const k = e.code;

  // Exit the McLaren
  if (k === 'KeyE' && driving && window.mclaren) {
    driving = false;
    carSpeed = 0;

    px = window.mclaren.position.x + 2;
    pz = window.mclaren.position.z;
    yaw = window.mclaren.rotation.y;

    toast('You got out of the McLaren!');
  }

  // Movement
  if (k === 'KeyW' || k === 'ArrowUp') keys.f = 1;
  if (k === 'KeyS' || k === 'ArrowDown') keys.b = 1;
  if (k === 'KeyA' || k === 'ArrowLeft') keys.l = 1;
  if (k === 'KeyD' || k === 'ArrowRight') keys.r = 1;

  // Sprint
  if (e.shiftKey) keys.sh = 1;

  if (k.startsWith('Arrow')) e.preventDefault();
});

addEventListener('keyup', e => {
  const k = e.code;

  if (k === 'KeyW' || k === 'ArrowUp') keys.f = 0;
  if (k === 'KeyS' || k === 'ArrowDown') keys.b = 0;
  if (k === 'KeyA' || k === 'ArrowLeft') keys.l = 0;
  if (k === 'KeyD' || k === 'ArrowRight') keys.r = 0;

  if (!e.shiftKey) keys.sh = 0;
});

// ---------- TOUCH CONTROLS ----------
document.querySelectorAll('.pb').forEach(b => {
  const k = b.dataset.k;

  const on = e => {
    e.preventDefault();
    pad[k] = 1;
  };

  const off = () => pad[k] = 0;

  b.addEventListener('pointerdown', on);

  ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => {
    b.addEventListener(n, off);
  });
});

// ---------- MOUSE LOOK ----------
addEventListener('mousemove', e => {
  if (locked && !cardOpen) {
    yaw -= e.movementX * .0022;
    pitch = clamp(pitch - e.movementY * .0022, -1.2, 1.2);
  }
});

// ---------- OBJECT INTERACTION ----------
const ray = new T.Raycaster();
ray.far = 6.5;

function pickAt(nx, ny) {
  ray.setFromCamera({ x: nx, y: ny }, camera);

  const h = ray.intersectObjects(inter, true)[0];
  if (!h) return null;

  let o = h.object;

  while (o && !o.userData.act) {
    o = o.parent;
  }

  return o;
}

// ---------- TOUCH LOOK AND INTERACTION ----------
let drag = null;

cv.addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch') {
    drag = {
      x: e.clientX,
      y: e.clientY,
      sx: e.clientX,
      sy: e.clientY,
      t: performance.now()
    };
  }
});

cv.addEventListener('pointermove', e => {
  if (drag && e.pointerType === 'touch' && !cardOpen) {
    yaw -= (e.clientX - drag.x) * .005;

    pitch = clamp(
      pitch - (e.clientY - drag.y) * .005,
      -1.2,
      1.2
    );

    drag.x = e.clientX;
    drag.y = e.clientY;
  }
});

cv.addEventListener('pointerup', e => {
  if (e.pointerType === 'touch' && drag) {
    if (
      Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 10 &&
      performance.now() - drag.t < 450
    ) {
      const o = pickAt(
        e.clientX / innerWidth * 2 - 1,
        -(e.clientY / innerHeight) * 2 + 1
      );

      if (o) o.userData.act();
    }

    drag = null;
  }
});

// ---------- DESKTOP CLICK ----------
cv.addEventListener('click', e => {
  if (!started || cardOpen || e.pointerType === 'touch' || touchy) return;

  if (!locked) {
    cv.requestPointerLock?.();
    return;
  }

  const o = pickAt(0, 0);
  if (o) o.userData.act();
});

// ---------- COLLISIONS ----------
function blocked(x, z) {
  for (const r of solids) {
    if (
      x > r[0] - .35 &&
      x < r[2] + .35 &&
      z > r[1] - .35 &&
      z < r[3] + .35
    ) {
      return true;
    }
  }

  return false;
}

// ---------- RESIZE ----------
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 1 ? 78 : 65;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}

addEventListener('resize', resize);
resize();
