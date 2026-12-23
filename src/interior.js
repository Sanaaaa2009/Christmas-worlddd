
// interior.js: Inside the house: fireplace, furniture, tree, presents, radio and kitchen.

// ---------- FIREPLACE + STOCKINGS ----------
let fireOn = true;
const fire = new T.Group();
fire.position.set(-6.6, 0, -1.5);
scene.add(fire);

[[-1.1], [1.1]].forEach(a =>
  BX(.55, 2.2, .5, stone, 0, 1.1, a[0], fire)
);
BX(.55, .55, 2.7, stone, 0, 1.95, 0, fire);
BX(.9, .12, 3, wood, .08, 2.28, 0, fire);
BX(.9, .15, 2.4, stone, .15, .08, 0, fire);
BX(.2, 1.6, 1.7, std(0x120c0a), -.25, .85, 0, fire);

[-.3, .3].forEach(z =>
  CY(.1, .1, 1, std(0x3a2414), .1, .3, z, fire, 8).rotation.x = PI / 2
);

const flames = [0, 1, 2].map(i => {
  const f = new T.Mesh(
    new T.BoxGeometry(.26, .7, .26),
    new T.MeshBasicMaterial({ color: i === 1 ? 0xffd23f : 0xff7a1c })
  );
  f.position.set(.05, .65, (i - 1) * .35);
  fire.add(f);
  return f;
});

const fireL = PL(0xff8030, 1.8, 9, -5.9, .9, -1.5);
fireL.castShadow = true;
fireL.shadow.mapSize.set(512, 512);

proxy(fire, 1.1, .2, .8, 0);
mk(fire, 'Warm the fire', () => {
  fireOn = !fireOn;
  toast(fireOn ? 'The fire crackles again.' : 'The fire dies down to embers.');
});

const stk = new T.Group();
stk.position.set(-6.02, 1.93, -1.5);
scene.add(stk);

[-.9, -.3, .3, .9].forEach((z, i) => {
  BX(.14, .62, .24, i % 2 ? std(0x1d6a38) : redM, 0, 0, z, stk);
  BX(.16, .14, .27, white, 0, .3, z, stk);
  SP(.13, i % 2 ? std(0x1d6a38) : redM, .1, -.3, z, stk);
});

[-.9, 0, .9].forEach(z => {
  CY(.05, .05, .3, cream, -6.45, 2.5, -1.5 + z, scene, 8);
  SP(.035, new T.MeshBasicMaterial({ color: 0xffd98a }), -6.45, 2.72, -1.5 + z);
});

// ---------- SOFA, TABLE, ARMCHAIR, BOOKSHELF, LAMP ----------
const fab = std(0x2f5a46, { roughness: .95 });

function sofa(x, z, ry) {
  const g = new T.Group();
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  scene.add(g);

  BX(2.7, .45, 1, fab, 0, .4, 0, g);
  BX(2.7, .8, .28, fab, 0, .95, -.4, g);

  [-1, 1].forEach(s => BX(.28, .65, 1, fab, s * 1.3, .65, 0, g));
  [-.6, .6].forEach(s => BX(1.05, .2, .8, std(0x3a6f58), s, .72, .05, g));
  [-1, 1].forEach(s => BX(.4, .4, .15, redM, s * .95, .95, -.15, g).rotation.z = s * .3);
}

sofa(-3.6, -1.5, -PI / 2);
solid(-4.2, -2.9, -2.9, -.1);

BX(1.2, .4, .7, wood, -5.2, .25, -1.5);
solid(-5.8, -1.9, -4.6, -1.1);
BX(2.6, .02, 1.8, std(0xb4262f), -5, .01, -1.5);

function chair(x, z, ry) {
  const g = new T.Group();
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  scene.add(g);

  BX(1.1, .45, 1, std(0x8a3a3a, { roughness: .95 }), 0, .4, 0, g);
  BX(1.1, .95, .25, std(0x8a3a3a), 0, .95, -.4, g);
  [-1, 1].forEach(s => BX(.2, .65, 1, std(0x8a3a3a), s * .55, .65, 0, g));
}

chair(-5.6, 2.9, PI / 2);
solid(-6.4, 2.1, -4.8, 3.7);

CY(.35, .35, .06, wood, -5.7, .7, 4.3, scene, 18);
CY(.05, .05, .7, wood, -5.7, .35, 4.3, scene, 8);
solid(-6.1, 3.9, -5.3, 4.7);

const shade = new T.Mesh(
  new T.BoxGeometry(.5, .34, .5),
  new T.MeshStandardMaterial({
    color: 0xffe6b0,
    emissive: 0xffb050,
    emissiveIntensity: .9,
    side: T.DoubleSide
  })
);
shade.position.set(-5.7, 1.1, 4.3);
scene.add(shade);

CY(.03, .03, .4, gold, -5.7, .93, 4.3, scene, 8);
PL(0xffc070, 1.4, 8, -5.7, 1.3, 4.3);

SP(.1, std(0xc9302c), -5.9, .78, 4.3);
BX(.25, .05, .18, std(0x3a86ff), -5.5, .76, 4.3);

{
  const g = new T.Group();
  g.position.set(-2, 0, 4.7);
  g.rotation.y = PI;
  scene.add(g);

  BX(1.8, 2.3, .4, wood, 0, 1.15, 0, g);

  for (let r = 0; r < 4; r++) {
    BX(1.7, .04, .38, std(0x3d2814), 0, .4 + r * .55, .01, g);

    for (let k = 0; k < 8; k++) {
      BX(
        .1 + R() * .08,
        .38,
        .28,
        std([0xb4262f, 0x2f5a46, 0xd9a441, 0x3a5a9a, 0x8a5a32][(r + k) % 5]),
        -.75 + k * .21,
        .62 + r * .55,
        .01,
        g
      );
    }
  }

  solid(-2.95, 4.2, -1.05, 5);
}

// ---------- MINECRAFT-STYLE TREE + PRESENTS ----------
let treeOn = true;
const tree = new T.Group();
tree.position.set(-1, 0, -3.3);
scene.add(tree);

const bulbs = [];

BK(.4, .5, .4, 0x5a3b1c, 0, .25, 0, tree);

[2.5, 2.1, 1.7, 1.3, .9, .5].forEach((s, i) => {
  const y = .5 + i * .45 + .225;
  BK(s, .45, s, i % 2 ? 0x1f7a3e : 0x17692f, 0, y, 0, tree);

  for (let k = 0; k < 3; k++) {
    const a = R() < .5 ? 1 : -1;
    const b = (R() - .5) * s * .8;
    const c = [0xffd23f, 0xd62839, 0xfff1dc, 0x3a86ff][(i + k) % 4];

    const o = BK(
      .13, .13, .13, c,
      k % 2 ? b : a * (s / 2 + .04),
      y - .1 + R() * .2,
      k % 2 ? a * (s / 2 + .04) : b,
      tree
    );

    o.material = new T.MeshStandardMaterial({
      color: c,
      emissive: c,
      emissiveIntensity: .3,
      map: nt,
      roughness: .3
    });
  }

  for (let k = 0; k < 4; k++) {
    const m = new T.Mesh(
      new T.BoxGeometry(.07, .07, .07),
      new T.MeshBasicMaterial({ color: 0xffe9a0 })
    );

    m.position.set((R() - .5) * s, y + .23, (R() - .5) * s);
    tree.add(m);
    bulbs.push([m, R() * 6]);
  }
});

const star = new T.Group();
star.position.y = 3.38;
tree.add(star);

[[.3, .3, .3], [.55, .12, .12], [.12, .55, .12]].forEach(a => {
  star.add(new T.Mesh(
    new T.BoxGeometry(...a),
    new T.MeshBasicMaterial({ color: 0xffd23f })
  ));
});

const treeL = PL(0xffc880, 1.5, 9, -1, 2.2, -3.3);
solid(-2.4, -4.7, .4, -1.9);
proxy(tree, 1.6, 0, 1.5, 0);

mk(tree, 'Tree lights', () => {
  treeOn = !treeOn;
  chime();
  toast(treeOn ? 'The tree lights twinkle on.' : 'The tree lights go dark.');
});

function present(x, z, c, rc, s, ry, pick) {
  const g = new T.Group();
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  scene.add(g);

  BK(s, s, s, c, 0, s / 2, 0, g);
  BK(s * .2, s * 1.02, s * 1.02, rc, 0, s / 2, 0, g);
  BK(s * 1.02, s * 1.02, s * .2, rc, 0, s / 2, 0, g);
  BK(s * .3, s * .2, s * .3, rc, 0, s + .08, 0, g);

  solid(x - s * .7, z - s * .7, x + s * .7, z + s * .7);

  if (pick) {
    proxy(g, s, 0, s / 2, 0);

    mk(g, 'Open the present', () => {
      // Pink present: climbing shoes
      if (pick === GIFT_B) {
        if (!climbingShoes) {
          toast('Climbing shoes are still loading!');
          return;
        }

        g.visible = false;
        climbingShoes.position.set(g.position.x, 0, g.position.z);
        climbingShoes.rotation.y = g.rotation.y;
        climbingShoes.visible = true;
        return;
      }

      // Blue present: socks
      if (pick === GIFT_A) {
        if (!pairOfSocks) {
          toast('Socks are still loading!');
          return;
        }

        g.visible = false;
        pairOfSocks.position.set(g.position.x, 0, g.position.z);
        pairOfSocks.rotation.y = g.rotation.y;
        pairOfSocks.visible = true;
        return;
      }

      bounce = [g, 0];
      card(pick[0], pick[1], 'c');
    });
  }

  return g;
}

present(-2.1, -.8, 0x3a86ff, 0xffd23f, .7, .3, GIFT_A);
present(-.3, -1.7, 0xff7ab8, 0xffffff, .7, -.2, GIFT_B);
present(.5, -2.5, 0xd62839, 0xffd23f, .5, .5);
present(-2.5, -2.8, 0xffc300, 0xd62839, .45, .1);

let bounce = null;

// ---------- RADIO ----------
const radio = new T.Group();
radio.position.set(1.3, 0, -4.5);
scene.add(radio);

BX(1.4, .8, .6, wood, 0, .4, 0, radio);
BX(.95, .5, .4, std(0xd94f3d, { roughness: .4 }), 0, 1.05, 0, radio);
BX(.4, .34, .04, std(0x2a1a10), -.2, 1.05, .21, radio);
BX(.3, .18, .04, cream, .22, 1.15, .21, radio);

const needle = BX(.02, .16, .05, redM, .22, 1.15, .23, radio);

[.15, .35].forEach(x =>
  CY(.05, .05, .06, gold, x, .95, .22, radio, 12).rotation.x = PI / 2
);

const lamp = add(
  new T.SphereGeometry(.03, 8, 8),
  new T.MeshBasicMaterial({ color: 0x552222 }),
  .38, .95, .22, radio
);

BX(.02, .6, .02, std(0xd8d8e0), .35, 1.55, -.1, radio).rotation.z = -.4;

solid(.55, -4.9, 2.1, -4.1);
proxy(radio, .7, 0, 1, 0);


// Radio audio
let ac, music = false;
let radioAudio = null;

const RADIO_SONG = "assets/audio/Toddys%20song.mp3";

mk(radio, 'Turn the radio on or off', async () => {
  if (!radioAudio) {
    radioAudio = new Audio(RADIO_SONG);
    radioAudio.loop = true;
    radioAudio.volume = 0.8;
    radioAudio.preload = "auto";
  }

  if (!music) {
    try {
      await radioAudio.play();
      music = true;
      toast('Now playing!');
    } catch (err) {
      music = false;
      console.error('Radio playback error:', err);
      toast('Playback failed: ' + err.name);
    }
  } else {
    radioAudio.pause();
    music = false;
    toast('Radio paused.');
  }
});


// ---------- SOUND EFFECTS ----------
function chime() {
  if (!ac) return;

  const t = ac.currentTime;

  [1047, 1319, 1568].forEach((f, i) => {
    const o = ac.createOscillator();
    const g = ac.createGain();

    o.frequency.value = f;
    g.gain.setValueAtTime(0, t + i * .1);
    g.gain.linearRampToValueAtTime(.1, t + i * .1 + .01);
    g.gain.exponentialRampToValueAtTime(.001, t + i * .1 + .7);

    o.connect(g);
    g.connect(ac.destination);

    o.start(t + i * .1);
    o.stop(t + i * .1 + .75);
  });
}

function knockSound() {
  if (!ac) return;

  const t = ac.currentTime;
  const o = ac.createOscillator();
  const g = ac.createGain();

  o.frequency.setValueAtTime(170, t);
  o.frequency.exponentialRampToValueAtTime(55, t + .12);

  g.gain.setValueAtTime(.8, t);
  g.gain.exponentialRampToValueAtTime(.001, t + .14);

  o.connect(g);
  g.connect(ac.destination);

  o.start(t);
  o.stop(t + .15);
}

// ---------- KITCHEN ----------
BX(3.9, .95, .85, wood, 5, .475, -4.55);
BX(4, .06, .95, std(0xeae6df, { roughness: .3 }), 5, .98, -4.55);
BX(1, .02, .7, std(0x222226), 6.1, 1.02, -4.55);

[-.25, .25].forEach(x =>
  [-.2, .2].forEach(z =>
    CY(.12, .12, .02, std(0x111114), 6.1 + x, 1.04, -4.55 + z, scene, 16)
  )
);

BX(3, .08, .35, wood, 4.6, 1.9, -4.8);

[0, 1, 2, 3].forEach(i =>
  CY(.1, .1, .2, std([0xb4262f, 0x2f5a46, 0xfff1dc, 0xd9a441][i]), 3.5 + i * .45, 2.05, -4.8, scene, 12)
);

solid(2.9, -5, 7, -4.1);

const cookies = new T.Group();
cookies.position.set(4.1, 1.01, -4.5);
scene.add(cookies);

CY(.3, .26, .04, cream, 0, .02, 0, cookies, 24);

for (let i = 0; i < 6; i++) {
  const a = i / 6 * PI * 2;
  const c = CY(.09, .09, .035, std(0x9a6330), Math.cos(a) * .16, .06, Math.sin(a) * .16, cookies, 16);
  SP(.015, std(0x2a1608), c.position.x + .02, .085, c.position.z, cookies);
}

const cocoa = new T.Group();
cocoa.position.set(5.4, 1.01, -4.5);
scene.add(cocoa);

CY(.1, .08, .16, white, 0, .08, 0, cocoa);
add(new T.TorusGeometry(.065, .016, 8, 14), white, .12, .09, 0, cocoa);
CY(.085, .085, .01, std(0x4a2512), 0, .155, 0, cocoa, 16);

[[-.03, .02], [.03, -.02], [0, .04]].forEach(a =>
  BX(.045, .045, .045, white, a[0], .18, a[1], cocoa)
);

const kt = new T.Group();
kt.position.set(5, 0, 1.2);
scene.add(kt);

BX(1.9, .08, 1.1, wood, 0, .8, 0, kt);

[[-.8, -.4], [.8, -.4], [-.8, .4], [.8, .4]].forEach(a =>
  BX(.08, .8, .08, wood, a[0], .4, a[1], kt)
);

solid(3.9, .5, 6.1, 1.9);

[[-.9, 2.3], [.9, 2.3]].forEach(a => {
  CY(.25, .25, .06, wood, 5 + a[0], .5, a[1], scene, 14);
  CY(.04, .04, .5, wood, 5 + a[0], .25, a[1], scene, 6);
  solid(5 + a[0] - .3, a[1] - .3, 5 + a[0] + .3, a[1] + .3);
});

const gb = new T.Group();
gb.position.set(5.2, .84, 1.2);
kt.parent.add(gb);

const gm = std(0x9a5a2a);

BX(.55, .3, .45, gm, 0, .15, 0, gb);

[-1, 1].forEach(s => {
  BX(.62, .04, .3, gm, 0, .38, s * .12, gb).rotation.x = s * .7;
  BX(.64, .03, .1, white, 0, .45, s * .06, gb);
});

BX(.1, .18, .04, redM, 0, .09, .23, gb);

[0xc9302c, 0x2f9e57, 0xffc300].forEach((c, i) =>
  SP(.035, std(c), -.2 + i * .2, .33, .24, gb)
);

// ---------- KITCHEN WALL LIGHTS ----------
for (let i = 0; i < 14; i++) {
  const m = new T.Mesh(
    new T.SphereGeometry(.05, 8, 6),
    new T.MeshBasicMaterial({ color: 0xffe9a0 })
  );

  m.position.set(3 + i * .28, 3.3 - .18 * Math.sin(i / 13 * PI * 2), -4.8);
  scene.add(m);
  bulbs.push([m, R() * 6]);
}

PL(0xffcf90, 1.2, 9, 4.8, 2.6, -.5);
