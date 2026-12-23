
// main.js: Main game loop + McLaren driving.

// ---------- DRIVING SETTINGS ----------
const CAR_MAX_SPEED = 12;
const CAR_REVERSE_SPEED = 5;
const CAR_ACCELERATION = 8;
const CAR_BRAKING = 12;
const CAR_TURN_SPEED = 1.8;
const CAMERA_DISTANCE = 7;
const CAMERA_HEIGHT = 3.2;

let last = performance.now();

function tick(now) {
  requestAnimationFrame(tick);

  const dt = Math.min((now - last) / 1000, 0.05);
  const t = now / 1000;
  last = now;

  if (started) {
    gt += dt;

    if (driving && window.mclaren) {
      // ---------- MCLAREN DRIVING ----------
      const car = window.mclaren;

      const forward = keys.b || pad.b;
      const backward = keys.f || pad.f;
      const left = keys.l || pad.l;
      const right = keys.r || pad.r;

      // Acceleration and braking
      if (forward) {
        carSpeed = Math.min(
          CAR_MAX_SPEED,
          carSpeed + CAR_ACCELERATION * dt
        );
      } else if (backward) {
        if (carSpeed > 0) {
          carSpeed = Math.max(0, carSpeed - CAR_BRAKING * dt);
        } else {
          carSpeed = Math.max(
            -CAR_REVERSE_SPEED,
            carSpeed - CAR_ACCELERATION * dt
          );
        }
      } else {
        // Natural rolling slowdown
        carSpeed *= Math.pow(0.94, dt * 60);
        if (Math.abs(carSpeed) < 0.05) carSpeed = 0;
      }

      // Steering
      if (Math.abs(carSpeed) > 0.15) {
        const steering = (right ? 1 : 0) - (left ? 1 : 0);
        const reverseFactor = carSpeed >= 0 ? 1 : -1;

        car.rotation.y +=
          steering * CAR_TURN_SPEED * dt * reverseFactor *
          Math.min(1, Math.abs(carSpeed) / 3);
      }

      // Move in the direction the car faces
      const nextX = car.position.x - Math.sin(car.rotation.y) * carSpeed * dt;
      const nextZ = car.position.z - Math.cos(car.rotation.y) * carSpeed * dt;

      if (!blocked(nextX, car.position.z)) {
        car.position.x = nextX;
      } else {
        carSpeed = 0;
      }

      if (!blocked(car.position.x, nextZ)) {
        car.position.z = nextZ;
      } else {
        carSpeed = 0;
      }

      // Keep the car inside the outdoor area
      car.position.x = clamp(car.position.x, -40, 40);
      car.position.z = clamp(car.position.z, -28, 40);

      // Third-person follow camera
      const angle = car.rotation.y;

     const cameraX = car.position.x - Math.sin(angle) * CAMERA_DISTANCE;
const cameraZ = car.position.z - Math.cos(angle) * CAMERA_DISTANCE;

      camera.position.set(
        cameraX,
        car.position.y + CAMERA_HEIGHT,
        cameraZ
      );

      camera.lookAt(
        car.position.x,
        car.position.y + 1,
        car.position.z
      );

    } else {
      // ---------- WALKING ----------
      const ix =
        (keys.r || pad.r ? 1 : 0) -
        (keys.l || pad.l ? 1 : 0);

      const iz =
        (keys.f || pad.f ? 1 : 0) -
        (keys.b || pad.b ? 1 : 0);

      const sp = keys.sh ? 4.8 : 3;
      const n = Math.hypot(ix, iz) || 1;
      const s = Math.sin(yaw);
      const c = Math.cos(yaw);

      const tx = cardOpen ? 0 : (-s * iz + c * ix) / n * sp * (ix || iz ? 1 : 0);
      const tz = cardOpen ? 0 : (-c * iz - s * ix) / n * sp * (ix || iz ? 1 : 0);

      const k = Math.min(1, dt * 10);
      vx += (tx - vx) * k;
      vz += (tz - vz) * k;

      let nx = px + vx * dt;
      if (!blocked(nx, pz)) px = nx;
      else vx = 0;

      let nz = pz + vz * dt;
      if (!blocked(px, nz)) pz = nz;
      else vz = 0;

      px = clamp(px, -40, 40);
      pz = clamp(pz, -28, 40);

      bob += Math.hypot(vx, vz) * dt * 2.6;

      const dd = Math.hypot(px, pz - 5.3);
      const open = dd < 3.4 ? 1 : 0;

      doorA += (open * 1.75 - doorA) * Math.min(1, dt * 3);
      doorR[0] = doorA > .35 ? 1e3 : -.85;
      doorR[2] = doorA > .35 ? 1e3 : .85;

      updCapy(dt, t);
      updSanta(dt, t);
    }
  }

  // ---------- CAMERA WHEN WALKING ----------
  if (!driving) {
    camera.position.set(
      px,
      1.62 + Math.sin(bob) * .03,
      pz
    );

    camera.rotation.set(pitch, yaw, 0);
  }

  // ---------- WORLD ANIMATIONS ----------
  shake = Math.max(0, shake - dt);

  door.rotation.y =
    doorA + Math.sin(t * 70) * .015 * Math.min(1, shake * 4);

  for (let i = 0; i < SN; i++) {
    sn[i * 3 + 1] -= dt * (1.1 + (i % 5) * .1);
    sn[i * 3] += Math.sin(t + i) * dt * .2;

    if (sn[i * 3 + 1] < 0) {
      sn[i * 3 + 1] = 18;
      flake(i);
    }
  }

  snow.geometry.attributes.position.needsUpdate = true;

  flames.forEach((f, i) => {
    f.visible = fireOn;
    f.scale.set(1, .8 + .5 * Math.abs(Math.sin(t * 7 + i * 2)), 1);
  });

  fireL.intensity = fireOn
    ? 1.6 + .4 * Math.sin(t * 9) + .2 * Math.sin(t * 23)
    : .12;

  bulbs.forEach(([m, p]) =>
    m.material.color.setHSL(
      .12,
      .9,
      treeOn ? .5 + .3 * Math.sin(t * 3 + p) : .05
    )
  );

  treeL.intensity = treeOn ? 1.5 : .2;
  star.rotation.y = t;

  star.children.forEach(m =>
    m.material.color.setHex(treeOn ? 0xffd23f : 0x6a5a20)
  );

  lamp.material.color.setHex(music ? 0xff4040 : 0x552222);
  needle.position.x = .22 + (music ? Math.sin(t * .6) * .1 : 0);

  if (bounce) {
    bounce[1] += dt;
    const u = bounce[1];

    bounce[0].position.y =
      Math.max(0, Math.sin(u * 10) * .35 * Math.exp(-u * 3));

    if (u > 1.2) {
      bounce[0].position.y = 0;
      bounce = null;
    }
  }

  // ---------- INTERACTION CROSSHAIR ----------
  if (!touchy && locked && !cardOpen && started && !driving) {
    const o = pickAt(0, 0);
    $('cross').classList.toggle('on', !!o);
    $('tip').textContent = o ? o.userData.label : '';
  } else if (!touchy) {
    $('tip').textContent = '';
    $('cross').classList.remove('on');
  }

  renderer.render(scene, camera);
}

requestAnimationFrame(tick);
