import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type Expr =
  | "smile"
  | "happy"
  | "neutral"
  | "sad"
  | "worried"
  | "shock"
  | "sleep"
  | "determined"
  | "cough"
  | "cry";

export type Anim =
  | "idle"
  | "walk"
  | "run"
  | "cheer"
  | "wave"
  | "cough"
  | "sit"
  | "hold"
  | "look"
  | "hunch"
  | "sleep";

export interface Spec {
  name: string;
  role: string;
  skin: number;
  shirt: number;
  pants: number;
  shoes?: number;
  sleeve?: number;
  hair: "messy" | "long" | "braids" | "tidy" | "bun" | "none";
  hairColor: number;
  hat?: "chef" | "tophat" | "party";
  scarf?: number;
  apron?: boolean;
  mustache?: boolean;
  bow?: number;
  dress?: boolean;
  hoodie?: boolean;
  stripe?: number;
  scale: number;
  width?: number;
  braids?: number;
}

export interface Character {
  spec: Spec;
  root: THREE.Group;
  upper: THREE.Group;
  head: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  handR: THREE.Object3D;
  shoeL: THREE.Mesh;
  shoeR: THREE.Mesh;
  hairMat: THREE.MeshStandardMaterial;
  cane: THREE.Group;
  expr: Expr;
  S: number; // world scale of one "stud"
  setExpr(e: Expr): void;
  setHairColor(c: THREE.ColorRepresentation): void;
  setCoverage(sleeve: number, pants: number): void;
  setBraids(n: number): void;
  setScale(s: number): void;
}

const geoCache = new Map<string, THREE.BufferGeometry>();
export const rb = (w: number, h: number, d: number, r = 0.1) => {
  const k = `${w},${h},${d},${r}`;
  let g = geoCache.get(k);
  if (!g) {
    g = new RoundedBoxGeometry(w, h, d, 3, r);
    geoCache.set(k, g);
  }
  return g;
};

/* ---------------------------------------------------------------- faces */
const faceCache = new Map<Expr, THREE.CanvasTexture>();
export function faceTexture(e: Expr): THREE.CanvasTexture {
  const hit = faceCache.get(e);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const ink = "#2a1a14";
  g.lineCap = "round";
  g.lineJoin = "round";
  g.strokeStyle = ink;
  g.fillStyle = ink;
  g.lineWidth = 9;
  const eye = (x: number, y: number, rx = 11, ry = 17) => {
    g.fillStyle = ink;
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(x + 3.5, y - ry * 0.35, 4.5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = ink;
  };
  const arc = (cx: number, cy: number, r: number, a: number, b: number) => {
    g.beginPath();
    g.arc(cx, cy, r, a * Math.PI, b * Math.PI);
    g.stroke();
  };
  const line = (x1: number, y1: number, x2: number, y2: number) => {
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
  };
  const blush = () => {
    g.fillStyle = "rgba(255,110,120,0.35)";
    g.beginPath();
    g.ellipse(56, 150, 18, 11, 0, 0, 7);
    g.ellipse(200, 150, 18, 11, 0, 0, 7);
    g.fill();
    g.fillStyle = ink;
  };
  const LX = 86,
    RX = 170;
  switch (e) {
    case "smile":
      eye(LX, 112);
      eye(RX, 112);
      arc(128, 138, 44, 0.18, 0.82);
      break;
    case "happy":
      blush();
      arc(LX, 124, 17, 1.1, 1.9);
      arc(RX, 124, 17, 1.1, 1.9);
      g.fillStyle = ink;
      g.beginPath();
      g.arc(128, 146, 40, 0, Math.PI);
      g.closePath();
      g.fill();
      g.fillStyle = "#e5566b";
      g.beginPath();
      g.ellipse(128, 176, 20, 10, 0, 0, Math.PI);
      g.fill();
      break;
    case "neutral":
      eye(LX, 112);
      eye(RX, 112);
      line(108, 168, 148, 168);
      break;
    case "sad":
      eye(LX, 116, 10, 15);
      eye(RX, 116, 10, 15);
      line(62, 94, 106, 78);
      line(150, 78, 194, 94);
      arc(128, 196, 34, 1.17, 1.83);
      break;
    case "worried":
      eye(LX, 116, 10, 16);
      eye(RX, 116, 10, 16);
      line(62, 92, 106, 76);
      line(150, 76, 194, 92);
      arc(128, 186, 20, 1.15, 1.85);
      break;
    case "shock":
      eye(LX, 108, 14, 22);
      eye(RX, 108, 14, 22);
      line(62, 66, 106, 66);
      line(150, 66, 194, 66);
      g.beginPath();
      g.ellipse(128, 172, 17, 24, 0, 0, 7);
      g.fill();
      break;
    case "sleep":
      arc(LX, 106, 17, 0.12, 0.88);
      arc(RX, 106, 17, 0.12, 0.88);
      arc(128, 160, 14, 0.1, 0.9);
      break;
    case "determined":
      eye(LX, 118, 10, 14);
      eye(RX, 118, 10, 14);
      line(60, 78, 108, 96);
      line(148, 96, 196, 78);
      line(106, 170, 150, 170);
      break;
    case "cough":
      g.lineWidth = 10;
      line(66, 94, 104, 112);
      line(104, 112, 66, 130);
      line(190, 94, 152, 112);
      line(152, 112, 190, 130);
      g.beginPath();
      g.ellipse(128, 174, 18, 22, 0, 0, 7);
      g.fill();
      break;
    case "cry":
      eye(LX, 116, 10, 15);
      eye(RX, 116, 10, 15);
      line(62, 94, 106, 78);
      line(150, 78, 194, 94);
      arc(128, 198, 32, 1.17, 1.83);
      g.fillStyle = "rgba(90,180,255,0.9)";
      g.beginPath();
      g.ellipse(76, 160, 8, 22, 0, 0, 7);
      g.ellipse(180, 160, 8, 22, 0, 0, 7);
      g.fill();
      break;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  faceCache.set(e, t);
  return t;
}

/* ---------------------------------------------------------------- builder */
export function makeCharacter(spec: Spec): Character {
  const std = (c: number, rough = 0.6) =>
    new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0.02 });
  const skinM = std(spec.skin, 0.7);
  const shirtM = std(spec.shirt, 0.65);
  const sleeveM = spec.sleeve !== undefined ? std(spec.sleeve, 0.65) : shirtM;
  const pantsM = std(spec.pants, 0.7);
  const shoeM = std(spec.shoes ?? 0xf2f2f2, 0.5);
  const hairM = std(spec.hairColor, 0.5);

  const mesh = (
    g: THREE.BufferGeometry,
    m: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    parent?: THREE.Object3D
  ) => {
    const me = new THREE.Mesh(g, m);
    me.position.set(x, y, z);
    me.castShadow = true;
    me.receiveShadow = true;
    parent?.add(me);
    return me;
  };

  const root = new THREE.Group();
  root.name = spec.name;
  const upper = new THREE.Group();
  upper.position.y = 2;
  root.add(upper);

  /* legs */
  const pantsMeshes: THREE.Mesh[] = [];
  const mkLeg = (x: number) => {
    const p = new THREE.Group();
    p.position.set(x, 2, 0);
    mesh(rb(1, 2, 1, 0.12), skinM, 0, -1, 0, p);
    const pm = mesh(rb(1.07, 2, 1.07, 0.12), pantsM, 0, -1, 0, p);
    pantsMeshes.push(pm);
    const sh = mesh(rb(1.1, 0.55, 1.28, 0.16), shoeM, 0, -1.74, 0.1, p);
    root.add(p);
    return { p, sh };
  };
  const L = mkLeg(-0.5);
  const R = mkLeg(0.5);

  /* torso */
  mesh(rb(2, 2, 1, 0.14), shirtM, 0, 1, 0, upper);
  if (spec.stripe !== undefined) {
    mesh(rb(2.05, 0.4, 1.05, 0.1), std(spec.stripe), 0, 1.35, 0, upper);
  }
  if (spec.dress) {
    const skirt = mesh(new THREE.CylinderGeometry(1.15, 1.65, 1.7, 18), shirtM, 0, -0.35, 0, upper);
    skirt.scale.z = 0.85;
  }
  if (spec.hoodie) {
    mesh(rb(1.5, 0.6, 0.12, 0.05), std(0xc94f2a), 0, 0.45, 0.55, upper);
    mesh(rb(1.7, 0.75, 0.55, 0.25), shirtM, 0, 2.1, -0.5, upper);
  }
  if (spec.apron) {
    const ap = std(0xfafafa, 0.8);
    mesh(rb(1.6, 1.7, 0.1, 0.04), ap, 0, 0.95, 0.54, upper);
    mesh(rb(1.1, 0.5, 0.12, 0.04), std(0xe8e0d0), 0, 0.5, 0.6, upper);
    mesh(rb(0.18, 0.5, 0.1, 0.03), ap, -0.62, 1.95, 0.52, upper);
    mesh(rb(0.18, 0.5, 0.1, 0.03), ap, 0.62, 1.95, 0.52, upper);
  }
  if (spec.scarf !== undefined) {
    const sc = std(spec.scarf, 0.9);
    mesh(rb(1.6, 0.42, 1.35, 0.15), sc, 0, 2.05, 0, upper);
    mesh(rb(0.5, 1.4, 0.14, 0.05), sc, 0.55, 1.35, 0.62, upper);
  }

  /* arms */
  const sleeveMeshes: THREE.Mesh[] = [];
  const mkArm = (x: number) => {
    const p = new THREE.Group();
    p.position.set(x, 2, 0);
    mesh(rb(1, 2, 1, 0.12), skinM, 0, -1, 0, p);
    const sm = mesh(rb(1.08, 2, 1.08, 0.12), sleeveM, 0, -1, 0, p);
    sleeveMeshes.push(sm);
    upper.add(p);
    return p;
  };
  const armL = mkArm(-1.55);
  const armR = mkArm(1.55);
  const handR = new THREE.Object3D();
  handR.position.set(0, -2, 0.1);
  armR.add(handR);

  /* cane (hidden by default) */
  const cane = new THREE.Group();
  {
    const wood = std(0x5a3418, 0.5);
    mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.6, 8), wood, 0, -0.9, 0.2, cane);
    const hook = mesh(new THREE.TorusGeometry(0.3, 0.1, 8, 14, Math.PI), std(0xd8b24a, 0.3), 0, 0.4, 0.2, cane);
    hook.rotation.z = 0;
    cane.visible = false;
    handR.add(cane);
  }

  /* head */
  const head = new THREE.Group();
  head.position.set(0, 2, 0);
  upper.add(head);
  mesh(rb(1.3, 1.2, 1.2, 0.22), skinM, 0, 0.62, 0, head);
  const faceMat = new THREE.MeshLambertMaterial({
    map: faceTexture("smile"),
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 1.12), faceMat);
  face.position.set(0, 0.62, 0.612);
  head.add(face);
  if (spec.mustache) {
    mesh(rb(0.78, 0.15, 0.1, 0.04), std(spec.hairColor), 0, 0.5, 0.64, head);
  }

  /* hair */
  const hairG = new THREE.Group();
  head.add(hairG);
  const hm = hairM;
  const mk = (w: number, h: number, d: number, x: number, y: number, z: number, r = 0.15) =>
    mesh(rb(w, h, d, r), hm, x, y, z, hairG);
  if (spec.hair !== "none") {
    mk(1.42, 0.5, 1.42, 0, 1.15, 0, 0.2);
    if (spec.hair === "messy") {
      mk(1.42, 1.0, 0.38, 0, 0.75, -0.55);
      mk(0.22, 0.8, 1.2, -0.67, 0.8, 0);
      mk(0.22, 0.8, 1.2, 0.67, 0.8, 0);
      const t1 = mk(0.42, 0.34, 0.3, -0.45, 1.04, 0.62);
      t1.rotation.z = 0.25;
      const t2 = mk(0.42, 0.38, 0.3, 0.0, 1.07, 0.64);
      t2.rotation.z = -0.1;
      const t3 = mk(0.42, 0.32, 0.3, 0.45, 1.03, 0.62);
      t3.rotation.z = -0.3;
      const s1 = mk(0.35, 0.4, 0.35, -0.4, 1.5, 0.1);
      s1.rotation.z = 0.5;
      const s2 = mk(0.35, 0.5, 0.35, 0.15, 1.58, -0.1);
      s2.rotation.z = -0.3;
      const s3 = mk(0.3, 0.35, 0.3, 0.5, 1.45, 0.2);
      s3.rotation.z = -0.6;
    } else if (spec.hair === "tidy") {
      mk(1.42, 0.8, 0.38, 0, 0.85, -0.55);
      mk(0.22, 0.6, 1.1, -0.67, 0.85, -0.05);
      mk(0.22, 0.6, 1.1, 0.67, 0.85, -0.05);
      mk(1.42, 0.2, 0.3, 0, 1.0, 0.62);
    } else if (spec.hair === "long") {
      mk(1.5, 2.2, 0.4, 0, 0.1, -0.58);
      mk(0.24, 1.9, 1.2, -0.7, 0.25, -0.05);
      mk(0.24, 1.9, 1.2, 0.7, 0.25, -0.05);
      mk(1.45, 0.3, 0.3, 0, 1.0, 0.62);
    } else if (spec.hair === "bun") {
      mk(1.42, 1.0, 0.38, 0, 0.8, -0.55);
      mk(0.22, 0.9, 1.1, -0.67, 0.8, -0.05);
      mk(0.22, 0.9, 1.1, 0.67, 0.8, -0.05);
      mk(1.42, 0.25, 0.3, 0, 1.0, 0.62);
      const bun = mesh(new THREE.SphereGeometry(0.46, 14, 12), hm, 0, 1.55, -0.35, hairG);
      bun.scale.y = 0.85;
    } else if (spec.hair === "braids") {
      mk(1.42, 1.0, 0.38, 0, 0.8, -0.55);
      mk(0.22, 0.8, 1.2, -0.67, 0.82, -0.02);
      mk(0.22, 0.8, 1.2, 0.67, 0.82, -0.02);
      mk(1.42, 0.3, 0.3, 0, 1.02, 0.62);
    }
  }
  if (spec.bow !== undefined) {
    const bm = std(spec.bow, 0.4);
    const bx = spec.hair === "long" ? 0.55 : 0;
    mesh(rb(0.35, 0.3, 0.2, 0.08), bm, bx - 0.28, 1.35, 0.35, hairG).rotation.z = 0.5;
    mesh(rb(0.35, 0.3, 0.2, 0.08), bm, bx + 0.28, 1.35, 0.35, hairG).rotation.z = -0.5;
    mesh(rb(0.18, 0.18, 0.2, 0.06), bm, bx, 1.35, 0.36, hairG);
  }

  /* braids */
  const braidSegs: THREE.Mesh[][] = [[], []];
  const ties: THREE.Mesh[] = [];
  const tieM = std(0xe5384f, 0.4);
  if (spec.hair === "braids") {
    [-1, 1].forEach((s, si) => {
      for (let i = 0; i < 10; i++) {
        const z = 0.12 + Math.min(i * 0.3, 0.58);
        const seg = mesh(
          rb(0.36, 0.44, 0.36, 0.12),
          hm,
          s * (0.88 + (i % 2) * 0.04),
          2.15 - i * 0.4,
          z,
          upper
        );
        seg.scale.x = i % 2 ? 0.88 : 1;
        braidSegs[si].push(seg);
      }
      const tie = mesh(rb(0.46, 0.2, 0.46, 0.06), tieM, 0, 0, 0, upper);
      ties.push(tie);
    });
  }

  /* hats */
  if (spec.hat === "chef") {
    const w = std(0xffffff, 0.8);
    mesh(rb(1.5, 0.4, 1.5, 0.12), w, 0, 1.25, 0, head);
    const puff = mesh(new THREE.SphereGeometry(0.85, 16, 12), w, 0, 1.85, 0, head);
    puff.scale.set(1, 0.8, 1);
    [-0.5, 0.5].forEach((x) => mesh(new THREE.SphereGeometry(0.4, 12, 10), w, x, 2.15, 0.2, head));
  } else if (spec.hat === "tophat") {
    const b = std(0x1c1c22, 0.5);
    mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.12, 20), b, 0, 1.25, 0, head);
    mesh(new THREE.CylinderGeometry(0.62, 0.66, 1.0, 20), b, 0, 1.78, 0, head);
    mesh(new THREE.CylinderGeometry(0.67, 0.67, 0.22, 20), std(0xb8322d, 0.5), 0, 1.45, 0, head);
  } else if (spec.hat === "party") {
    const cone = mesh(new THREE.ConeGeometry(0.5, 1.2, 14), std(0xff4fa3, 0.5), 0.1, 1.85, 0, head);
    cone.rotation.z = -0.18;
    mesh(new THREE.SphereGeometry(0.15, 10, 8), std(0xffe14a, 0.4), 0.22, 2.5, 0, head);
    mesh(new THREE.TorusGeometry(0.4, 0.05, 6, 16), std(0xffe14a, 0.4), 0.02, 1.45, 0, head).rotation.x = Math.PI / 2;
  }

  /* state fns */
  const ch: Character = {
    spec,
    root,
    upper,
    head,
    armL,
    armR,
    legL: L.p,
    legR: R.p,
    handR,
    shoeL: L.sh,
    shoeR: R.sh,
    hairMat: hairM,
    cane,
    expr: "smile",
    S: 0.5 * spec.scale,
    setExpr(e) {
      if (ch.expr === e) return;
      ch.expr = e;
      faceMat.map = faceTexture(e);
    },
    setHairColor(c) {
      hairM.color.set(c);
    },
    setCoverage(sl, pn) {
      sleeveMeshes.forEach((m) => {
        m.scale.y = sl;
        m.position.y = -sl;
      });
      pantsMeshes.forEach((m) => {
        m.scale.y = pn;
        m.position.y = -pn;
      });
    },
    setBraids(n) {
      braidSegs.forEach((arr, si) => {
        arr.forEach((s, i) => (s.visible = i < n));
        const last = arr[Math.max(0, Math.min(n, arr.length) - 1)];
        const tie = ties[si];
        if (tie && last) {
          tie.position.set(last.position.x, last.position.y - 0.28, last.position.z);
        }
      });
    },
    setScale(s) {
      ch.S = 0.5 * s;
      const w = spec.width ?? 1;
      root.scale.set(ch.S * w, ch.S, ch.S * w);
    },
  };
  ch.setScale(spec.scale);
  ch.setCoverage(0.8, 1);
  if (spec.hair === "braids") ch.setBraids(spec.braids ?? 3);
  return ch;
}

/* ---------------------------------------------------------------- animation */
export function animate(
  c: Character,
  anim: Anim,
  t: number,
  o: { lift?: number; phase?: number } = {}
) {
  const { armL, armR, legL, legR, upper, head } = c;
  armL.rotation.set(0, 0, 0);
  armR.rotation.set(0, 0, 0);
  legL.rotation.set(0, 0, 0);
  legR.rotation.set(0, 0, 0);
  upper.rotation.set(0, 0, 0);
  upper.position.set(0, 2, 0);
  head.rotation.set(0, 0, 0);
  const s = Math.sin;
  const ph = o.phase ?? 0;

  const idle = () => {
    const br = s(t * 2 + ph) * 0.025;
    armL.rotation.z = -0.07 - br;
    armR.rotation.z = 0.07 + br;
    head.rotation.y = s(t * 0.7 + ph) * 0.15;
    head.rotation.x = s(t * 0.9 + ph) * 0.03;
  };

  switch (anim) {
    case "idle":
      idle();
      break;
    case "walk": {
      const p = t * 7 + ph;
      legL.rotation.x = s(p) * 0.7;
      legR.rotation.x = -s(p) * 0.7;
      armL.rotation.x = -s(p) * 0.6;
      armR.rotation.x = s(p) * 0.6;
      armL.rotation.z = -0.06;
      armR.rotation.z = 0.06;
      upper.position.y = 2 + Math.abs(s(p)) * 0.1;
      upper.rotation.y = s(p) * 0.06;
      break;
    }
    case "run": {
      const p = t * 12 + ph;
      legL.rotation.x = s(p) * 1.15;
      legR.rotation.x = -s(p) * 1.15;
      armL.rotation.x = -s(p) * 1.2;
      armR.rotation.x = s(p) * 1.2;
      armL.rotation.z = -0.15;
      armR.rotation.z = 0.15;
      upper.rotation.x = 0.28;
      upper.rotation.y = s(p) * 0.15;
      upper.position.y = 2 + Math.abs(s(p)) * 0.28;
      head.rotation.x = -0.15;
      break;
    }
    case "cheer": {
      const p = t * 10 + ph;
      armL.rotation.z = -(2.65 + s(p) * 0.15);
      armR.rotation.z = 2.65 + s(p + 1) * 0.15;
      upper.position.y = 2 + Math.abs(s(t * 6 + ph)) * 0.18;
      head.rotation.x = -0.15;
      break;
    }
    case "wave": {
      idle();
      armR.rotation.z = 2.35 + s(t * 9 + ph) * 0.28;
      armR.rotation.x = 0;
      head.rotation.z = -0.08;
      break;
    }
    case "cough": {
      const cyc = 1.7;
      const phs = ((((t + ph) % cyc) + cyc) % cyc) / cyc;
      const burst = phs < 0.35 ? Math.sin((phs / 0.35) * Math.PI) : 0;
      upper.rotation.x = 0.08 + burst * 0.4 + s(t * 38) * 0.05 * burst;
      head.rotation.x = burst * 0.3;
      armL.rotation.z = -0.15;
      armR.rotation.x = -0.9 * burst;
      armR.rotation.z = 0.2 - 0.3 * burst;
      upper.position.y = 2 - burst * 0.08;
      break;
    }
    case "sit": {
      legL.rotation.x = -1.5;
      legR.rotation.x = -1.5;
      armL.rotation.z = -0.1;
      armR.rotation.z = 0.1;
      armL.rotation.x = -0.25;
      armR.rotation.x = -0.25;
      head.rotation.y = s(t * 0.6 + ph) * 0.12;
      break;
    }
    case "hold": {
      const lift = o.lift ?? 0;
      armL.rotation.x = -1.15 - lift * 1.0;
      armR.rotation.x = -1.15 - lift * 1.0;
      armL.rotation.z = 0.28;
      armR.rotation.z = -0.28;
      head.rotation.y = s(t * 0.7 + ph) * 0.08;
      head.rotation.x = -lift * 0.25;
      break;
    }
    case "look": {
      armL.rotation.x = -1.25;
      armR.rotation.x = -1.25;
      armL.rotation.z = 0.12;
      armR.rotation.z = -0.12;
      head.rotation.x = 0.5;
      upper.rotation.x = 0.05;
      break;
    }
    case "hunch": {
      upper.rotation.x = 0.32;
      head.rotation.x = -0.12;
      armL.rotation.z = -0.1;
      armR.rotation.z = 0.08;
      armR.rotation.x = 0.1;
      legL.rotation.x = 0.06;
      legR.rotation.x = -0.04;
      break;
    }
    case "sleep": {
      armL.rotation.z = -0.1;
      armR.rotation.z = 0.1;
      upper.scale.z = 1 + s(t * 1.6) * 0.03;
      break;
    }
  }
  if (anim !== "sleep") upper.scale.z = 1;
}

/* ---------------------------------------------------------------- cast */
export const CAST: Record<string, Spec> = {
  wren: {
    name: "Wren",
    role: "The narrator, turning 12",
    skin: 0xf0be85,
    shirt: 0xe2603a,
    pants: 0x2f3a5a,
    shoes: 0xf4f4f4,
    hair: "messy",
    hairColor: 0x4b2a18,
    scarf: 0x28b5a5,
    hoodie: true,
    scale: 0.92,
  },
  pip: {
    name: "Pip",
    role: "Age 7, braids and a cough",
    skin: 0xf6d2ae,
    shirt: 0xf2b84b,
    pants: 0x6b4c8a,
    shoes: 0xd9d9e8,
    hair: "braids",
    hairColor: 0xa0592a,
    stripe: 0xfff2c9,
    scale: 0.72,
    braids: 3,
  },
  pipPJ: {
    name: "Pip (pajamas)",
    role: "Asleep",
    skin: 0xf6d2ae,
    shirt: 0x9ad0ff,
    pants: 0x9ad0ff,
    shoes: 0xffb6d2,
    stripe: 0xffffff,
    hair: "braids",
    hairColor: 0xa0592a,
    scale: 0.72,
    braids: 3,
  },
  baker: {
    name: "The Baker",
    role: "Wished for a golden oven",
    skin: 0xe8b894,
    shirt: 0x8a5a3c,
    pants: 0x4a4a55,
    shoes: 0x3b2a22,
    hair: "none",
    hairColor: 0x3a2a20,
    hat: "chef",
    apron: true,
    mustache: true,
    scale: 1.0,
    width: 1.15,
  },
  wife: {
    name: "Baker's Wife",
    role: "Woke up with white hair",
    skin: 0xf0c8a0,
    shirt: 0x3f8f6b,
    pants: 0xf0c8a0,
    shoes: 0x7a4a2a,
    hair: "bun",
    hairColor: 0x6b3f23,
    dress: true,
    scale: 0.96,
  },
  mayor: {
    name: "The Mayor",
    role: "Needed a cane by morning",
    skin: 0xe0b090,
    shirt: 0x2d3e63,
    pants: 0x2a2a35,
    shoes: 0x2a1f1a,
    hair: "tidy",
    hairColor: 0x3a3a3a,
    hat: "tophat",
    mustache: true,
    stripe: 0xd8b24a,
    scale: 1.02,
  },
  daughter: {
    name: "Mayor's Daughter",
    role: "Wished for a pony",
    skin: 0xf2c9a0,
    shirt: 0xff8fc0,
    pants: 0xffffff,
    shoes: 0xb8322d,
    hair: "long",
    hairColor: 0x2b1b12,
    bow: 0xe5384f,
    dress: true,
    scale: 0.82,
  },
  mom: {
    name: "A Mother",
    role: "Pays for her child's wish",
    skin: 0xc98f68,
    shirt: 0x7b5ea7,
    pants: 0x2d2d3a,
    shoes: 0x2d2d3a,
    hair: "long",
    hairColor: 0x2a2a2a,
    scale: 0.97,
  },
  kid1: {
    name: "Birthday Kid",
    role: "Makes a wish",
    skin: 0xc98f68,
    shirt: 0xffd23f,
    pants: 0x3b6fb6,
    shoes: 0xffffff,
    hair: "messy",
    hairColor: 0x1f1f1f,
    hat: "party",
    scale: 0.75,
  },
  kid2: {
    name: "Kid 2",
    role: "Wishes for a pencil",
    skin: 0xf3cfa8,
    shirt: 0x4caf6a,
    pants: 0x3c3c4a,
    shoes: 0xffffff,
    hair: "messy",
    hairColor: 0xd9a441,
    scale: 0.8,
  },
  kid3: {
    name: "Kid 3",
    role: "Wishes for a kite",
    skin: 0xd9a37a,
    shirt: 0xd9433b,
    pants: 0x2e4a7a,
    shoes: 0xffffff,
    hair: "long",
    hairColor: 0x201510,
    scale: 0.78,
  },
  kid4: {
    name: "Kid 4",
    role: "Wishes for a sandwich",
    skin: 0xf0be85,
    shirt: 0x3fa3d9,
    pants: 0x6a4a2a,
    shoes: 0xf4f4f4,
    hair: "tidy",
    hairColor: 0x7a3a1a,
    scale: 0.84,
  },
};
