import * as THREE from 'three';
import { EXPANSION_IV_COSMETICS } from './legacyData';
import { COSMETIC_ITEMS } from './legendData';
import { ARMORS, WEAPONS } from './storyData';
import { ProceduralTextureSet } from './proceduralTextures';
import {
  CharacterCustomization,
  DragonSpeciesDef,
  EnemyArchetype,
  KingdomInfo,
  NpcDef,
} from './types';

export interface JackyRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  cloak: THREE.Mesh;
  swordGroup: THREE.Group;
  slashArc: THREE.Mesh;
  shieldDome: THREE.Mesh;
  blockAura: THREE.Mesh;
  tunicMat: THREE.MeshStandardMaterial;
  trimMat: THREE.MeshStandardMaterial;
  cloakMat: THREE.MeshStandardMaterial;
  hairMat: THREE.MeshStandardMaterial;
  bladeMat: THREE.MeshStandardMaterial;
  runeMat: THREE.MeshStandardMaterial;
  applyCustomization: (c: CharacterCustomization) => void;
}

export interface DragonRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  neckGroup: THREE.Group;
  jaw: THREE.Mesh;
  leftWing: THREE.Group;
  rightWing: THREE.Group;
  tailGroup: THREE.Group;
  saddleAnchor: THREE.Object3D;
  mouthAnchor: THREE.Object3D;
  fireLight: THREE.PointLight;
  scaleMat: THREE.MeshStandardMaterial;
  bellyMat: THREE.MeshStandardMaterial;
  membraneMat: THREE.MeshStandardMaterial;
  eyeMat: THREE.MeshStandardMaterial;
  applySpecies: (species: DragonSpeciesDef) => void;
}

export interface HumanoidRig {
  root: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  body: THREE.Group;
  staffOrb?: THREE.Mesh;
}

export interface DeerRig {
  root: THREE.Group;
  legs: THREE.Mesh[];
}

function createContactShadow(textures: ProceduralTextureSet, radius: number): THREE.Mesh {
  const mat = new THREE.MeshBasicMaterial({
    map: textures.contactShadow,
    transparent: true,
    depthWrite: false,
    opacity: 0.52,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.04;
  return mesh;
}

export function buildJackyModel(
  textures: ProceduralTextureSet,
  initial: CharacterCustomization
): JackyRig {
  const root = new THREE.Group();
  root.add(createContactShadow(textures, 0.85));

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const tunicMat = new THREE.MeshStandardMaterial({ color: 0x3b4d3e, roughness: 0.72, metalness: 0.15 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x9b7a4b, roughness: 0.3, metalness: 0.78 });
  const cloakMat = new THREE.MeshStandardMaterial({
    color: initial.cloakColor,
    roughness: 0.85,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xdcb494, roughness: 0.65, metalness: 0.02 });
  const hairMat = new THREE.MeshStandardMaterial({ color: initial.hairColor, roughness: 0.75, metalness: 0.05 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x261e1a, roughness: 0.82, metalness: 0.1 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.82, 12), tunicMat);
  torso.position.y = 1.24;
  torso.castShadow = true;
  bodyGroup.add(torso);

  // Golden Covenant chest crest & twin cloak collar clasps
  const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), trimMat);
  crest.scale.set(1.0, 1.35, 0.35);
  crest.position.set(0, 1.38, 0.3);
  bodyGroup.add(crest);

  const collarClaspL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), trimMat);
  collarClaspL.position.set(-0.18, 1.56, 0.22);
  const collarClaspR = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), trimMat);
  collarClaspR.position.set(0.18, 1.56, 0.22);
  bodyGroup.add(collarClaspL, collarClaspR);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.285, 0.11, 12), trimMat);
  belt.position.y = 0.9;
  bodyGroup.add(belt);

  const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.13, 0.06), trimMat);
  beltBuckle.position.set(0, 0.9, 0.28);
  bodyGroup.add(beltBuckle);

  const pauldronGeo = new THREE.SphereGeometry(0.18, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.65);
  const leftPauldron = new THREE.Mesh(pauldronGeo, trimMat);
  leftPauldron.position.set(-0.36, 1.58, 0);
  leftPauldron.castShadow = true;
  bodyGroup.add(leftPauldron);

  const rightPauldron = new THREE.Mesh(pauldronGeo, trimMat);
  rightPauldron.position.set(0.36, 1.58, 0);
  rightPauldron.castShadow = true;
  bodyGroup.add(rightPauldron);

  // Sculpted head & expressive face
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 14), skinMat);
  head.position.y = 1.84;
  head.castShadow = true;
  bodyGroup.add(head);

  const scleraMat = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.25 });
  const irisMat = new THREE.MeshStandardMaterial({ color: 0x3b6e8c, roughness: 0.15, metalness: 0.1 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.1 });

  for (const side of [-1, 1] as const) {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), scleraMat);
    sclera.scale.set(1.15, 0.8, 0.55);
    sclera.position.set(side * 0.075, 1.86, 0.195);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), irisMat);
    iris.scale.set(1, 1, 0.45);
    iris.position.set(side * 0.075, 1.86, 0.212);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), pupilMat);
    pupil.position.set(side * 0.075, 1.86, 0.221);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.018, 0.024), hairMat);
    brow.position.set(side * 0.078, 1.91, 0.2);
    brow.rotation.z = side * -0.14;

    bodyGroup.add(sclera, iris, pupil, brow);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.068, 5), skinMat);
  nose.rotation.x = Math.PI * 0.42;
  nose.position.set(0, 1.825, 0.22);
  bodyGroup.add(nose);

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.236, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hairCap.position.set(0, 1.88, -0.02);
  hairCap.rotation.x = -0.2;
  bodyGroup.add(hairCap);

  // Tousled adventurer front hair bangs
  for (let i = -2; i <= 2; i++) {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.12, 5), hairMat);
    lock.position.set(i * 0.052, 1.96 - Math.abs(i) * 0.015, 0.18 - Math.abs(i) * 0.022);
    lock.rotation.x = 2.65;
    lock.rotation.z = i * 0.14;
    bodyGroup.add(lock);
  }

  const cloakGeo = new THREE.PlaneGeometry(0.68, 1.18, 2, 4);
  cloakGeo.translate(0, -0.58, 0);
  const cloak = new THREE.Mesh(cloakGeo, cloakMat);
  cloak.position.set(0, 1.6, -0.25);
  cloak.rotation.x = 0.16;
  cloak.castShadow = true;
  bodyGroup.add(cloak);

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.14, 0.84, 0);
  const lThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.48, 8), tunicMat);
  lThigh.position.y = -0.24;
  const lBoot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.42, 8), bootMat);
  lBoot.position.y = -0.63;
  lBoot.castShadow = true;
  leftLeg.add(lThigh, lBoot);
  bodyGroup.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.14, 0.84, 0);
  const rThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.48, 8), tunicMat);
  rThigh.position.y = -0.24;
  const rBoot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.42, 8), bootMat);
  rBoot.position.y = -0.63;
  rBoot.castShadow = true;
  rightLeg.add(rThigh, rBoot);
  bodyGroup.add(rightLeg);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.37, 1.52, 0);
  const lSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.62, 8), tunicMat);
  lSleeve.position.y = -0.3;
  lSleeve.castShadow = true;
  const lGauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.074, 0.24, 8), trimMat);
  lGauntlet.position.y = -0.49;
  leftArm.add(lSleeve, lGauntlet);
  bodyGroup.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.37, 1.52, 0);
  const rSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.62, 8), tunicMat);
  rSleeve.position.y = -0.3;
  rSleeve.castShadow = true;
  const rGauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.074, 0.24, 8), trimMat);
  rGauntlet.position.y = -0.49;
  rightArm.add(rSleeve, rGauntlet);
  bodyGroup.add(rightArm);

  const swordGroup = new THREE.Group();
  swordGroup.position.set(0, -0.58, 0.14);
  swordGroup.rotation.x = Math.PI * 0.42;

  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0xd0d6df,
    metalness: 0.92,
    roughness: 0.16,
  });
  const runeMat = new THREE.MeshStandardMaterial({
    color: 0xf5b942,
    emissive: 0xf5b942,
    emissiveIntensity: 0,
    roughness: 0.2,
    metalness: 0.6,
  });

  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, 0.28, 8), bootMat);
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.055, 0.08), trimMat);
  guard.position.y = 0.15;
  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), trimMat);
  pommel.position.y = -0.16;

  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.085, 1.18, 0.025), bladeMat);
  blade.position.y = 0.76;
  blade.castShadow = true;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.24, 4), bladeMat);
  tip.rotation.y = Math.PI / 4;
  tip.position.y = 1.47;

  const runeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.92, 0.032), runeMat);
  runeStrip.position.y = 0.74;

  swordGroup.add(hilt, guard, pommel, blade, tip, runeStrip);
  rightArm.add(swordGroup);

  const slashGeo = new THREE.RingGeometry(1.15, 2.25, 22, 1, -Math.PI * 0.48, Math.PI * 0.96);
  const slashMat = new THREE.MeshBasicMaterial({
    color: 0xf5c86b,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const slashArc = new THREE.Mesh(slashGeo, slashMat);
  slashArc.rotation.x = -Math.PI / 2;
  slashArc.position.set(0, 1.15, 0.4);
  root.add(slashArc);

  const shieldDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.45, 20, 16),
    new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  shieldDome.position.y = 1.15;
  root.add(shieldDome);

  // Guard / Parry Shield Arc in front of Jacky when blocking
  const blockAura = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 0.95, 1.65, 12, 1, true, -Math.PI * 0.35, Math.PI * 0.7),
    new THREE.MeshBasicMaterial({
      color: 0xf5c86b,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  blockAura.position.set(0, 1.2, 0.35);
  root.add(blockAura);

  const applyCustomization = (c: CharacterCustomization) => {
    const armor = ARMORS.find((a) => a.id === c.armorId) ?? ARMORS[0];
    const weapon = WEAPONS.find((w) => w.id === c.weaponId) ?? WEAPONS[0];
    const allCosmetics = [...COSMETIC_ITEMS, ...EXPANSION_IV_COSMETICS];
    const outfitCos = allCosmetics.find((item) => item.id === c.cosmeticOutfitId);
    const bladeCos = allCosmetics.find((item) => item.id === c.cosmeticBladeId);
    const accCos = allCosmetics.find((item) => item.id === c.cosmeticAccessoryId);

    tunicMat.color.setHex(outfitCos?.tunicColor ?? armor.tunicColor);
    trimMat.color.setHex(outfitCos?.trimColor ?? armor.trimColor);
    cloakMat.color.set(accCos?.cloakHex ?? c.cloakColor);
    hairMat.color.set(c.hairColor);

    const bladeHex = bladeCos?.bladeColor ?? weapon.bladeColor;
    const glowHex = bladeCos?.glowColor ?? weapon.glowColor;
    bladeMat.color.setHex(bladeHex);
    if (glowHex !== 0) {
      runeMat.color.setHex(glowHex);
      runeMat.emissive.setHex(glowHex);
      runeMat.emissiveIntensity = weapon.isAetherion || bladeCos?.glowColor ? 2.2 : 0.85;
      swordGroup.scale.setScalar(weapon.isAetherion ? 1.18 : 1.04);
    } else {
      runeMat.emissiveIntensity = 0;
      swordGroup.scale.setScalar(0.96);
    }
  };

  applyCustomization(initial);

  return {
    root,
    bodyGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    cloak,
    swordGroup,
    slashArc,
    shieldDome,
    blockAura,
    tunicMat,
    trimMat,
    cloakMat,
    hairMat,
    bladeMat,
    runeMat,
    applyCustomization,
  };
}

/**
 * Articulated 14-part Dragon Rig supporting Fermix, Sylvawing, Glacieron, Pyreborn,
 * and hostile Corrupted Sky Drakes.
 */
export function buildFermixDragon(
  textures: ProceduralTextureSet,
  corrupted = false,
  species?: DragonSpeciesDef
): DragonRig {
  const root = new THREE.Group();
  root.add(createContactShadow(textures, corrupted ? 3.1 : 4.8));

  const bodyGroup = new THREE.Group();
  bodyGroup.position.y = corrupted ? 2.4 : 3.2;
  root.add(bodyGroup);

  const scaleMat = new THREE.MeshPhysicalMaterial({
    color: species ? species.scaleColor : corrupted ? 0x3b1719 : 0x151720,
    map: textures.dragonScales,
    normalMap: textures.scaleNormal,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughness: 0.34,
    metalness: 0.45,
    clearcoat: 0.45,
    clearcoatRoughness: 0.24,
  });
  const bellyMat = new THREE.MeshStandardMaterial({
    color: species ? species.bellyColor : corrupted ? 0x5c261c : 0x2a2520,
    roughness: 0.62,
    metalness: 0.18,
  });
  const membraneMat = new THREE.MeshStandardMaterial({
    color: species ? species.membraneColor : corrupted ? 0x5c1919 : 0x1e1918,
    roughness: 0.72,
    metalness: 0.1,
    side: THREE.DoubleSide,
  });
  const hornMat = new THREE.MeshStandardMaterial({
    color: corrupted ? 0x2a1414 : 0x35312a,
    roughness: 0.32,
    metalness: 0.54,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: species ? species.eyeColor : corrupted ? 0xff3b1f : 0xffc83b,
    emissive: species ? species.eyeColor : corrupted ? 0xff2a00 : 0xffb71c,
    emissiveIntensity: 3.2,
    roughness: 0.08,
  });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(1.35, 3.6, 10, 16), scaleMat);
  torso.rotation.x = Math.PI / 2;
  torso.castShadow = true;
  bodyGroup.add(torso);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(1.42, 12, 10), bellyMat);
  chest.position.set(0, -0.25, 1.3);
  chest.scale.set(0.95, 0.85, 1.3);
  bodyGroup.add(chest);

  for (let i = 0; i < 6; i++) {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.78, 5), hornMat);
    spike.position.set(0, 1.45 - i * 0.06, 1.7 - i * 0.8);
    spike.rotation.x = -0.35;
    bodyGroup.add(spike);
  }

  const saddleAnchor = new THREE.Object3D();
  saddleAnchor.position.set(0, 1.42, 0.85);
  bodyGroup.add(saddleAnchor);

  const neckGroup = new THREE.Group();
  neckGroup.position.set(0, 0.65, 2.35);
  bodyGroup.add(neckGroup);

  const neck1 = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.88, 2.3, 12), scaleMat);
  neck1.position.set(0, 0.75, 0.85);
  neck1.rotation.x = 0.62;
  neck1.castShadow = true;
  neckGroup.add(neck1);

  // Dorsal neck crest spikes
  for (let i = 0; i < 3; i++) {
    const nSpike = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.48, 5), hornMat);
    nSpike.position.set(0, 0.72 + i * 0.38, 0.15 + i * 0.36);
    nSpike.rotation.x = -0.6;
    neckGroup.add(nSpike);
  }

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.65, 1.85);
  neckGroup.add(headGroup);

  const skull = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.78, 1.85), scaleMat);
  skull.position.set(0, 0.1, 0.45);
  skull.castShadow = true;
  headGroup.add(skull);

  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.35, 6), scaleMat);
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, 0.05, 1.75);
  headGroup.add(snout);

  // Glowing ember nostrils & inner throat ember sac
  for (const side of [-1, 1] as const) {
    const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), eyeMat);
    nostril.position.set(side * 0.17, 0.18, 2.15);
    headGroup.add(nostril);
  }
  const throatSac = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), eyeMat);
  throatSac.scale.set(1.0, 0.55, 1.5);
  throatSac.position.set(0, -0.18, 1.15);
  headGroup.add(throatSac);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.28, 1.55), bellyMat);
  jaw.position.set(0, -0.35, 0.75);
  headGroup.add(jaw);

  // Fierce eyes with sculpted brow ridges
  for (const side of [-1, 1] as const) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), eyeMat);
    eye.position.set(side * 0.56, 0.22, 0.95);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.52), hornMat);
    brow.position.set(side * 0.52, 0.37, 0.92);
    brow.rotation.z = side * -0.24;
    brow.rotation.y = side * 0.12;
    headGroup.add(eye, brow);
  }

  const hornGeo = new THREE.ConeGeometry(0.16, 1.75, 6);
  const lHorn = new THREE.Mesh(hornGeo, hornMat);
  lHorn.position.set(-0.48, 0.62, -0.35);
  lHorn.rotation.set(-0.95, 0, 0.25);
  const rHorn = new THREE.Mesh(hornGeo, hornMat);
  rHorn.position.set(0.48, 0.62, -0.35);
  rHorn.rotation.set(-0.95, 0, -0.25);
  headGroup.add(lHorn, rHorn);

  // Secondary swept cheek horns
  const cheekHornGeo = new THREE.ConeGeometry(0.09, 0.85, 5);
  const lCheek = new THREE.Mesh(cheekHornGeo, hornMat);
  lCheek.position.set(-0.62, -0.04, -0.15);
  lCheek.rotation.set(-1.3, 0, 0.48);
  const rCheek = new THREE.Mesh(cheekHornGeo, hornMat);
  rCheek.position.set(0.62, -0.04, -0.15);
  rCheek.rotation.set(-1.3, 0, -0.48);
  headGroup.add(lCheek, rCheek);

  const mouthAnchor = new THREE.Object3D();
  mouthAnchor.position.set(0, -0.15, 2.3);
  headGroup.add(mouthAnchor);

  const fireLight = new THREE.PointLight(
    species ? species.fireColor : corrupted ? 0xff451a : 0xffaa2b,
    0,
    24
  );
  mouthAnchor.add(fireLight);

  const buildWing = (side: 1 | -1): THREE.Group => {
    const wing = new THREE.Group();
    wing.position.set(side * 1.15, 0.75, 0.9);

    const armBone = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 4.4, 8), scaleMat);
    armBone.rotation.z = side * -Math.PI * 0.44;
    armBone.position.set(side * 2.1, 0.4, 0.2);
    armBone.castShadow = true;
    wing.add(armBone);

    // Curved wing-thumb claw at wing elbow joint
    const wingClaw = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.75, 5), hornMat);
    wingClaw.position.set(side * 4.05, 0.75, 0.82);
    wingClaw.rotation.x = 0.72;
    wing.add(wingClaw);

    const outerBone = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 4.8, 8), scaleMat);
    outerBone.rotation.z = side * -Math.PI * 0.56;
    outerBone.position.set(side * 6.2, 0.25, -0.5);
    outerBone.castShadow = true;
    wing.add(outerBone);

    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0.3);
    wingShape.lineTo(side * 4.1, 0.7);
    wingShape.lineTo(side * 8.4, -0.5);
    wingShape.lineTo(side * 6.2, -3.4);
    wingShape.lineTo(side * 3.4, -2.5);
    wingShape.lineTo(side * 1.4, -3.2);
    wingShape.lineTo(0, -2.2);
    wingShape.closePath();

    const mem = new THREE.Mesh(new THREE.ShapeGeometry(wingShape), membraneMat);
    mem.rotation.x = -Math.PI / 2;
    mem.position.set(0, 0.3, 0.4);
    mem.castShadow = true;
    wing.add(mem);

    return wing;
  };

  const leftWing = buildWing(-1);
  const rightWing = buildWing(1);
  bodyGroup.add(leftWing, rightWing);

  const legOffsets: Array<[number, number]> = [
    [-1.15, 1.2],
    [1.15, 1.2],
    [-1.15, -1.6],
    [1.15, -1.6],
  ];
  for (const [lx, lz] of legOffsets) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 2.7, 8), scaleMat);
    leg.position.set(lx, -1.6, lz);
    leg.castShadow = true;
    bodyGroup.add(leg);

    // Three sharp talons on each dragon foot
    for (let t = -1; t <= 1; t++) {
      const talon = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.42, 5), hornMat);
      talon.position.set(lx + t * 0.16, -2.92, lz + 0.26);
      talon.rotation.x = Math.PI * 0.42;
      bodyGroup.add(talon);
    }
  }

  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.1, -2.4);
  bodyGroup.add(tailGroup);

  const tail1 = new THREE.Mesh(new THREE.ConeGeometry(0.75, 5.8, 8), scaleMat);
  tail1.rotation.x = -Math.PI / 2;
  tail1.position.set(0, -0.1, -2.9);
  tail1.castShadow = true;
  tailGroup.add(tail1);

  const tailBlade = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), hornMat);
  tailBlade.scale.set(1.4, 0.3, 1.6);
  tailBlade.position.set(0, -0.1, -5.8);
  tailGroup.add(tailBlade);

  if (corrupted) {
    root.scale.setScalar(0.75);
  }

  const applySpecies = (sp: DragonSpeciesDef) => {
    scaleMat.color.setHex(sp.scaleColor);
    bellyMat.color.setHex(sp.bellyColor);
    membraneMat.color.setHex(sp.membraneColor);
    eyeMat.color.setHex(sp.eyeColor);
    eyeMat.emissive.setHex(sp.eyeColor);
    fireLight.color.setHex(sp.fireColor);
  };

  return {
    root,
    bodyGroup,
    neckGroup,
    jaw,
    leftWing,
    rightWing,
    tailGroup,
    saddleAnchor,
    mouthAnchor,
    fireLight,
    scaleMat,
    bellyMat,
    membraneMat,
    eyeMat,
    applySpecies,
  };
}

export function buildHumanoidModel(
  textures: ProceduralTextureSet,
  opts: {
    primaryColor: number;
    secondaryColor: number;
    scale?: number;
    hasStaff?: boolean;
    hasCrown?: boolean;
    hasSword?: boolean;
    hasShield?: boolean;
    hasPack?: boolean;
    emissiveOrbColor?: number;
    isShadowWraith?: boolean;
    isUndead?: boolean;
  }
): HumanoidRig {
  const scale = opts.scale ?? 1;
  const root = new THREE.Group();
  root.add(createContactShadow(textures, 0.85 * scale));

  const body = new THREE.Group();
  root.add(body);

  const primaryMat = new THREE.MeshStandardMaterial({
    color: opts.primaryColor,
    roughness: opts.isShadowWraith ? 0.9 : 0.58,
    metalness: opts.hasCrown ? 0.55 : 0.25,
    transparent: Boolean(opts.isShadowWraith),
    opacity: opts.isShadowWraith ? 0.84 : 1,
  });
  const secondaryMat = new THREE.MeshStandardMaterial({
    color: opts.secondaryColor,
    roughness: 0.3,
    metalness: 0.72,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: opts.isUndead ? 0xb5b8ae : opts.isShadowWraith ? 0x161224 : 0xdcb494,
    roughness: 0.65,
  });

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, opts.hasStaff ? 0.48 : 0.28, 0.92, 10),
    primaryMat
  );
  torso.position.y = 1.2;
  torso.castShadow = true;
  body.add(torso);

  const mantle = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.085, 8, 14), secondaryMat);
  mantle.rotation.x = Math.PI / 2;
  mantle.position.y = 1.62;
  body.add(mantle);

  if (opts.hasPack) {
    const pack = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.68, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x5c3c22, roughness: 0.85 })
    );
    pack.position.set(0, 1.32, -0.34);
    body.add(pack);
  }

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), skinMat);
  head.position.y = 1.88;
  head.castShadow = true;
  body.add(head);

  // Expressive eyes for NPCs, guardians, and bosses
  const eyeColor = opts.isShadowWraith
    ? 0xb58cff
    : opts.isUndead
    ? 0x7df5c4
    : opts.hasCrown
    ? 0xff7a2e
    : 0x1e293b;
  const npcEyeMat = new THREE.MeshStandardMaterial({
    color: eyeColor,
    emissive: opts.isShadowWraith || opts.isUndead || opts.hasCrown ? eyeColor : 0x000000,
    emissiveIntensity: opts.isShadowWraith || opts.isUndead || opts.hasCrown ? 2.2 : 0,
    roughness: 0.15,
  });
  for (const side of [-1, 1] as const) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), npcEyeMat);
    eye.position.set(side * 0.072, 1.9, 0.2);
    body.add(eye);
  }

  if (opts.hasCrown) {
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.21, 0.18, 8), secondaryMat);
    crown.position.y = 2.1;
    body.add(crown);
  }

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.14, 0.76, 0);
  const ll = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.76, 8), primaryMat);
  ll.position.y = -0.38;
  leftLeg.add(ll);
  body.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.14, 0.76, 0);
  const rl = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.76, 8), primaryMat);
  rl.position.y = -0.38;
  rightLeg.add(rl);
  body.add(rightLeg);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.4, 1.54, 0);
  const la = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.65, 8), primaryMat);
  la.position.y = -0.32;
  leftArm.add(la);
  body.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.4, 1.54, 0);
  const ra = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.65, 8), primaryMat);
  ra.position.y = -0.32;
  rightArm.add(ra);
  body.add(rightArm);

  let staffOrb: THREE.Mesh | undefined;
  if (opts.hasStaff) {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.1, 8), secondaryMat);
    shaft.position.set(0, -0.1, 0.2);
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 1),
      new THREE.MeshStandardMaterial({
        color: opts.emissiveOrbColor ?? 0x8be2ff,
        emissive: opts.emissiveOrbColor ?? 0x67d3ff,
        emissiveIntensity: 2.2,
        roughness: 0.1,
      })
    );
    orb.position.set(0, 1.0, 0.2);
    rightArm.add(shaft, orb);
    staffOrb = orb;
  }

  if (opts.hasSword) {
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 1.25, 0.03),
      new THREE.MeshStandardMaterial({
        color: opts.emissiveOrbColor ?? 0xd8dce3,
        emissive: opts.emissiveOrbColor ? opts.emissiveOrbColor : 0x000000,
        emissiveIntensity: opts.emissiveOrbColor ? 1.2 : 0,
        metalness: 0.88,
        roughness: 0.2,
      })
    );
    blade.position.set(0, -0.58, 0.62);
    blade.rotation.x = Math.PI * 0.45;
    rightArm.add(blade);
  }

  if (opts.hasShield) {
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.32, 0.08, 6), secondaryMat);
    shield.rotation.x = Math.PI / 2;
    shield.position.set(-0.08, -0.42, 0.22);
    leftArm.add(shield);
  }

  body.scale.setScalar(scale);

  return { root, leftArm, rightArm, leftLeg, rightLeg, body, staffOrb };
}

export function buildNpcFromDef(textures: ProceduralTextureSet, npc: NpcDef): HumanoidRig {
  return buildHumanoidModel(textures, {
    primaryColor: npc.primaryColor,
    secondaryColor: npc.secondaryColor,
    scale: npc.scale ?? 1.0,
    hasStaff: npc.id === 'zevurika' || npc.id === 'seraphina' || npc.id === 'eryndor',
    hasCrown: npc.id === 'vaelthar_npc',
    hasSword: npc.id === 'kael' || npc.id === 'vaelthar_npc' || npc.id === 'gorthak',
    hasShield: npc.id === 'kael',
    hasPack: npc.role === 'merchant',
    emissiveOrbColor:
      npc.id === 'zevurika'
        ? 0x7dd3fc
        : npc.id === 'seraphina'
        ? 0x5eead4
        : npc.id === 'vaelthar_npc'
        ? 0xff5a26
        : 0xf5b942,
  });
}

export function buildEnemyModel(textures: ProceduralTextureSet, archetype: EnemyArchetype): HumanoidRig {
  switch (archetype) {
    case 'royal_soldier':
      return buildHumanoidModel(textures, {
        primaryColor: 0xc9c4b8,
        secondaryColor: 0xc29848,
        hasSword: true,
        hasShield: true,
      });
    case 'dark_knight':
      return buildHumanoidModel(textures, {
        primaryColor: 0x1a1c26,
        secondaryColor: 0x5e6880,
        scale: 1.18,
        hasSword: true,
        hasShield: true,
        emissiveOrbColor: 0xc44b3b,
      });
    case 'masked_rider':
    case 'boss_malrik':
      return buildHumanoidModel(textures, {
        primaryColor: 0x1e1d26,
        secondaryColor: 0x8f2929,
        scale: archetype === 'boss_malrik' ? 1.38 : 1.05,
        hasSword: true,
        emissiveOrbColor: archetype === 'boss_malrik' ? 0xd93829 : undefined,
      });
    case 'dark_creature':
      return buildHumanoidModel(textures, {
        primaryColor: 0x1a152e,
        secondaryColor: 0x7a52d4,
        isShadowWraith: true,
        hasStaff: true,
        emissiveOrbColor: 0x9b72ff,
      });
    case 'undead_warrior':
    case 'boss_vexor':
      return buildHumanoidModel(textures, {
        primaryColor: 0x2d323b,
        secondaryColor: 0x7c8a78,
        isUndead: true,
        scale: archetype === 'boss_vexor' ? 1.55 : 1.04,
        hasCrown: archetype === 'boss_vexor',
        hasSword: true,
        hasShield: true,
        emissiveOrbColor: archetype === 'boss_vexor' ? 0x8e7ce8 : undefined,
      });
    case 'giant_warrior':
      return buildHumanoidModel(textures, {
        primaryColor: 0x4b5f6e,
        secondaryColor: 0x9cd2ed,
        scale: 2.0,
        hasSword: true,
      });
    case 'magical_guardian':
    case 'boss_warden':
      return buildHumanoidModel(textures, {
        primaryColor: 0x3b3d47,
        secondaryColor: 0xd4a359,
        scale: archetype === 'boss_warden' ? 1.6 : 1.35,
        hasSword: true,
        hasShield: true,
        emissiveOrbColor: 0xf5b942,
      });
    case 'boss_vaelthar':
      return buildHumanoidModel(textures, {
        primaryColor: 0x241016,
        secondaryColor: 0xf5b942,
        scale: 1.5,
        hasCrown: true,
        hasSword: true,
        emissiveOrbColor: 0xff5a26,
      });
    case 'boss_ash_colossus':
      return buildHumanoidModel(textures, {
        primaryColor: 0x2a1b18,
        secondaryColor: 0xf97316,
        scale: 2.25,
        hasSword: true,
        hasShield: true,
        emissiveOrbColor: 0xff5a1f,
      });
    case 'boss_borealis_wyrm':
      return buildHumanoidModel(textures, {
        primaryColor: 0x1e3a5f,
        secondaryColor: 0x7dd3fc,
        scale: 2.1,
        hasCrown: true,
        hasStaff: true,
        emissiveOrbColor: 0x38bdf8,
      });
    case 'boss_tempest_archon':
      return buildHumanoidModel(textures, {
        primaryColor: 0xe2e8f0,
        secondaryColor: 0xf5b942,
        scale: 1.95,
        hasCrown: true,
        hasSword: true,
        hasShield: true,
        emissiveOrbColor: 0xf5b942,
      });
    case 'elite_flamebreaker':
      return buildHumanoidModel(textures, {
        primaryColor: 0x331915,
        secondaryColor: 0xf97316,
        scale: 1.52,
        hasSword: true,
        hasShield: true,
        emissiveOrbColor: 0xff5a1f,
      });
    case 'elite_void_stalker':
      return buildHumanoidModel(textures, {
        primaryColor: 0x160f28,
        secondaryColor: 0xc084fc,
        isShadowWraith: true,
        scale: 1.16,
        hasSword: true,
        emissiveOrbColor: 0xa855f7,
      });
    case 'elite_covenant_sentinel':
      return buildHumanoidModel(textures, {
        primaryColor: 0x142c34,
        secondaryColor: 0x2dd4bf,
        scale: 1.44,
        hasCrown: true,
        hasStaff: true,
        hasShield: true,
        emissiveOrbColor: 0x2dd4bf,
      });
    case 'elite_sky_reaver':
      return buildHumanoidModel(textures, {
        primaryColor: 0x2a141c,
        secondaryColor: 0xef4444,
        scale: 1.32,
        hasSword: true,
        emissiveOrbColor: 0xef4444,
      });
    case 'elite_dread_commander':
      return buildHumanoidModel(textures, {
        primaryColor: 0x24161b,
        secondaryColor: 0xf5b942,
        scale: 1.42,
        hasCrown: true,
        hasSword: true,
        hasShield: true,
        emissiveOrbColor: 0xf59e0b,
      });
    default:
      return buildHumanoidModel(textures, {
        primaryColor: 0x5c2222,
        secondaryColor: 0xe86a33,
        scale: 1.35,
        hasSword: true,
        emissiveOrbColor: 0xff6b2b,
      });
  }
}

/**
 * Aurevian White-Stone Royal Citadel with open walk-in Throne Hall gallery and golden spires.
 */
export function buildAurevianCitadel(textures: ProceduralTextureSet): THREE.Group {
  const castle = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.12,
    color: 0xf0ece2,
    roughness: 0.72,
    metalness: 0.08,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd9a74a,
    roughness: 0.24,
    metalness: 0.88,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0x31435c,
    roughness: 0.6,
    metalness: 0.2,
  });
  const carpetMat = new THREE.MeshStandardMaterial({
    color: 0x7a1f24,
    roughness: 0.9,
  });

  // Open colonnaded Great Throne Hall (players can walk straight inside!)
  const hallFloor = new THREE.Mesh(new THREE.BoxGeometry(18, 0.4, 18), stoneMat);
  hallFloor.position.set(0, 0.2, -30);
  hallFloor.receiveShadow = true;
  castle.add(hallFloor);

  const carpet = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.08, 22), carpetMat);
  carpet.position.set(0, 0.44, -24);
  castle.add(carpet);

  const hallRoof = new THREE.Mesh(new THREE.BoxGeometry(20, 2.2, 18), stoneMat);
  hallRoof.position.set(0, 12.2, -30);
  hallRoof.castShadow = true;
  castle.add(hallRoof);

  for (let i = -1; i <= 1; i += 2) {
    for (let j = 0; j < 3; j++) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.0, 12, 10), stoneMat);
      pillar.position.set(i * 8.2, 6, -23 - j * 7);
      pillar.castShadow = true;
      castle.add(pillar);
    }
  }

  // Golden Royal Throne inside the open hall
  const throneBase = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.9, 3.6), stoneMat);
  throneBase.position.set(0, 0.85, -35);
  const throneSeat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.6, 1.5), goldMat);
  throneSeat.position.set(0, 2.8, -35.8);
  castle.add(throneBase, throneSeat);

  const centralSpire = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.4, 22, 12), stoneMat);
  centralSpire.position.set(0, 24, -31);
  centralSpire.castShadow = true;
  castle.add(centralSpire);

  const spireRoof = new THREE.Mesh(new THREE.ConeGeometry(4.3, 11, 12), goldMat);
  spireRoof.position.set(0, 40.5, -31);
  castle.add(spireRoof);

  const towers: Array<[number, number, number]> = [
    [-19, 11, -34],
    [19, 11, -34],
    [-19, 9.5, -4],
    [19, 9.5, -4],
  ];
  for (const [tx, th, tz] of towers) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, th * 2, 12), stoneMat);
    t.position.set(tx, th, tz);
    t.castShadow = true;
    t.receiveShadow = true;
    castle.add(t);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.9, 7.5, 12), roofMat);
    roof.position.set(tx, th * 2 + 3.6, tz);
    castle.add(roof);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 8), goldMat);
    finial.position.set(tx, th * 2 + 7.6, tz);
    castle.add(finial);
  }

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 9, 30), stoneMat);
  leftWall.position.set(-19, 4.5, -19);
  leftWall.castShadow = true;
  castle.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 9, 30), stoneMat);
  rightWall.position.set(19, 4.5, -19);
  rightWall.castShadow = true;
  castle.add(rightWall);

  const gateL = new THREE.Mesh(new THREE.BoxGeometry(11, 9, 2.6), stoneMat);
  gateL.position.set(-12, 4.5, -4);
  castle.add(gateL);

  const gateR = new THREE.Mesh(new THREE.BoxGeometry(11, 9, 2.6), stoneMat);
  gateR.position.set(12, 4.5, -4);
  castle.add(gateR);

  const gateArch = new THREE.Mesh(new THREE.BoxGeometry(13, 3.2, 3.2), stoneMat);
  gateArch.position.set(0, 8.8, -4);
  castle.add(gateArch);

  const royalCrest = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), goldMat);
  royalCrest.position.set(0, 11.4, -3.5);
  castle.add(royalCrest);

  return castle;
}

export function buildCottage(textures: ProceduralTextureSet, roofColor = 0x6b3528): THREE.Group {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    roughness: 0.82,
    metalness: 0.05,
  });
  const roofMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.78 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6d6a63, roughness: 0.9 });
  const winMat = new THREE.MeshStandardMaterial({
    color: 0xffd27d,
    emissive: 0xf5a631,
    emissiveIntensity: 0.95,
  });

  const base = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.9, 5.2), stoneMat);
  base.position.y = 0.45;
  base.receiveShadow = true;
  g.add(base);

  const walls = new THREE.Mesh(new THREE.BoxGeometry(5.5, 3.4, 4.9), wallMat);
  walls.position.y = 2.5;
  walls.castShadow = true;
  walls.receiveShadow = true;
  g.add(walls);

  const roof = new THREE.Mesh(new THREE.ConeGeometry(4.6, 3.0, 4), roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 5.6;
  roof.castShadow = true;
  g.add(roof);

  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.5, 0.9), stoneMat);
  chimney.position.set(1.6, 5.6, -1.0);
  g.add(chimney);

  const win1 = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.95), winMat);
  win1.position.set(-1.2, 2.6, 2.48);
  const win2 = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.95), winMat);
  win2.position.set(1.2, 2.6, 2.48);
  g.add(win1, win2);

  return g;
}

/**
 * Walk-in Cave & Underground Dungeon Chamber (Lava Cave, Ice Cave, Undead Crypt)
 */
export function buildCaveChamber(
  textures: ProceduralTextureSet,
  theme: 'lava' | 'ice' | 'crypt'
): THREE.Group {
  const g = new THREE.Group();
  const rockColor = theme === 'ice' ? 0x8eb8d4 : theme === 'lava' ? 0x2a1d1c : 0x262836;
  const glowColor = theme === 'ice' ? 0x7dd3fc : theme === 'lava' ? 0xff5a1f : 0x8e7ce8;

  const rockMat = new THREE.MeshStandardMaterial({
    map: textures.darkBasalt,
    normalMap: textures.stoneNormal,
    normalScale: new THREE.Vector2(0.95, 0.95),
    color: rockColor,
    roughness: theme === 'ice' ? 0.32 : 0.82,
    metalness: theme === 'ice' ? 0.28 : 0.12,
  });
  const crystalMat = new THREE.MeshStandardMaterial({
    color: glowColor,
    emissive: glowColor,
    emissiveIntensity: 1.9,
    roughness: 0.15,
  });

  // Walk-in rocky cavern arch & deep chamber
  const arch = new THREE.Mesh(new THREE.TorusGeometry(6.2, 2.2, 8, 16, Math.PI), rockMat);
  arch.position.set(0, 0.6, 0);
  arch.castShadow = true;
  g.add(arch);

  const backArch = new THREE.Mesh(new THREE.TorusGeometry(6.0, 2.4, 8, 14, Math.PI), rockMat);
  backArch.position.set(0, 0.5, -7.5);
  g.add(backArch);

  const backWall = new THREE.Mesh(new THREE.SphereGeometry(6.6, 10, 8), rockMat);
  backWall.position.set(0, 2.4, -12.5);
  backWall.scale.set(1.2, 0.95, 0.7);
  g.add(backWall);

  for (let i = -2; i <= 2; i++) {
    const crystal = new THREE.Mesh(new THREE.ConeGeometry(0.42, 2.2 + Math.abs(i) * 0.4, 5), crystalMat);
    crystal.position.set(i * 2.2, 1.1, -6.5 - Math.abs(i));
    crystal.rotation.z = i * 0.15;
    g.add(crystal);
  }

  const light = new THREE.PointLight(glowColor, 5.5, 26);
  light.position.set(0, 3.8, -5.5);
  g.add(light);

  return g;
}

/**
 * Silverwyn Enchanted Waterfall & Plunge Pool
 */
export function buildEnchantedWaterfall(textures: ProceduralTextureSet): {
  group: THREE.Group;
  cascade: THREE.Mesh;
} {
  const group = new THREE.Group();
  const cliffMat = new THREE.MeshStandardMaterial({
    map: textures.darkBasalt,
    color: 0x4b6360,
    roughness: 0.85,
  });

  const cliff = new THREE.Mesh(new THREE.BoxGeometry(16, 18, 9), cliffMat);
  cliff.position.set(0, 8.5, -7);
  cliff.castShadow = true;
  group.add(cliff);

  const sideCliffL = new THREE.Mesh(new THREE.DodecahedronGeometry(6.5, 0), cliffMat);
  sideCliffL.position.set(-9, 6, -5);
  const sideCliffR = new THREE.Mesh(new THREE.DodecahedronGeometry(6.5, 0), cliffMat);
  sideCliffR.position.set(9, 6, -5);
  group.add(sideCliffL, sideCliffR);

  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x67e8d9,
    emissive: 0x2aa89c,
    emissiveIntensity: 0.85,
    roughness: 0.12,
    metalness: 0.3,
    transparent: true,
    opacity: 0.82,
  });

  const cascade = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 17.5, 4, 8), waterMat);
  cascade.position.set(0, 8.8, -2.2);
  group.add(cascade);

  const pool = new THREE.Mesh(new THREE.CircleGeometry(10.5, 24), waterMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0, 0.12, 3.5);
  group.add(pool);

  const mistLight = new THREE.PointLight(0x5eead4, 4.2, 24);
  mistLight.position.set(0, 3.5, 1.5);
  group.add(mistLight);

  return { group, cascade };
}

/**
 * Resting Hearth / Campfire Ring for healing & passing time
 */
export function buildRestingHearth(): { group: THREE.Group; flame: THREE.Mesh; light: THREE.PointLight } {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x575550, roughness: 0.9 });
  const logMat = new THREE.MeshStandardMaterial({ color: 0x4a2e1b, roughness: 0.88 });

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), stoneMat);
    s.position.set(Math.cos(a) * 1.15, 0.22, Math.sin(a) * 1.15);
    group.add(s);
  }

  for (let i = 0; i < 3; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.4, 6), logMat);
    log.rotation.z = Math.PI / 2;
    log.rotation.y = (i / 3) * Math.PI;
    log.position.y = 0.2;
    group.add(log);
  }

  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 1.25, 6),
    new THREE.MeshBasicMaterial({ color: 0xffa73b })
  );
  flame.position.y = 0.85;
  group.add(flame);

  const light = new THREE.PointLight(0xff9b38, 4.2, 18);
  light.position.y = 1.6;
  group.add(light);

  return { group, flame, light };
}

/**
 * Interactive Ancient Covenant Mechanism Pedestal
 */
export function buildAncientMechanism(textures: ProceduralTextureSet): {
  group: THREE.Group;
  ring: THREE.Mesh;
  orb: THREE.Mesh;
} {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    color: 0x7b7f8c,
    roughness: 0.65,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4a359,
    emissive: 0xd4a359,
    emissiveIntensity: 0.35,
    metalness: 0.85,
    roughness: 0.25,
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, 1.3, 6), stoneMat);
  base.position.y = 0.65;
  base.castShadow = true;
  group.add(base);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.1, 8, 24), goldMat);
  ring.position.y = 2.3;
  group.add(ring);

  const orb = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.45, 0),
    new THREE.MeshStandardMaterial({
      color: 0x67d3ff,
      emissive: 0x67d3ff,
      emissiveIntensity: 1.0,
    })
  );
  orb.position.y = 2.3;
  group.add(orb);

  return { group, ring, orb };
}

/**
 * Living Woodland Wildlife (Stag / Deer)
 */
export function buildWoodlandDeer(textures: ProceduralTextureSet): DeerRig {
  const root = new THREE.Group();
  root.add(createContactShadow(textures, 0.7));

  const coat = new THREE.MeshStandardMaterial({ color: 0x8a6443, roughness: 0.82 });
  const antlerMat = new THREE.MeshStandardMaterial({ color: 0xd9cdb8, roughness: 0.6 });

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.85, 6, 8), coat);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 1.05, 0);
  body.castShadow = true;
  root.add(body);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.62, 6), coat);
  neck.position.set(0, 1.4, 0.5);
  neck.rotation.x = 0.38;
  root.add(neck);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.42), coat);
  head.position.set(0, 1.66, 0.74);
  root.add(head);

  const lAntler = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.48, 5), antlerMat);
  lAntler.position.set(-0.12, 1.94, 0.65);
  lAntler.rotation.z = 0.32;
  const rAntler = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.48, 5), antlerMat);
  rAntler.position.set(0.12, 1.94, 0.65);
  rAntler.rotation.z = -0.32;
  root.add(lAntler, rAntler);

  const legs: THREE.Mesh[] = [];
  const offsets: Array<[number, number]> = [
    [-0.18, 0.35],
    [0.18, 0.35],
    [-0.18, -0.35],
    [0.18, -0.35],
  ];
  for (const [lx, lz] of offsets) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.9, 6), coat);
    leg.position.set(lx, 0.45, lz);
    root.add(leg);
    legs.push(leg);
  }

  return { root, legs };
}

/**
 * High-Altitude Drifting Volumetric Cloud Cluster for Dragon Flying Immersion
 */
export function buildCloudCluster(): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xf4f0e8,
    roughness: 1.0,
    metalness: 0.0,
    transparent: true,
    opacity: 0.68,
  });
  const puffs: Array<[number, number, number, number]> = [
    [0, 0, 0, 7.5],
    [-6, -1, 1.5, 5.8],
    [6.5, -0.8, -1, 6.2],
    [1.5, 1.8, -2.5, 5.4],
  ];
  for (const [px, py, pz, r] of puffs) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat);
    m.position.set(px, py, pz);
    m.scale.set(1.35, 0.55, 1.0);
    g.add(m);
  }
  return g;
}

export function buildFlameShrine(
  textures: ProceduralTextureSet,
  kingdom: KingdomInfo
): {
  group: THREE.Group;
  coreFlame: THREE.Mesh;
  ring: THREE.Mesh;
  light: THREE.PointLight;
} {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: kingdom.id === 'aurevian' ? textures.whiteStone : textures.darkBasalt,
    bumpMap: textures.stoneBump,
    bumpScale: 0.12,
    color: kingdom.id === 'aurevian' ? 0xe8e2d5 : 0x5c5e69,
    roughness: 0.65,
    metalness: 0.2,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4a359,
    roughness: 0.28,
    metalness: 0.85,
  });

  const dais = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 5.2, 0.8, 8), stoneMat);
  dais.position.y = 0.4;
  dais.receiveShadow = true;
  group.add(dais);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.0, 1.5, 8), stoneMat);
  pedestal.position.y = 1.5;
  pedestal.castShadow = true;
  group.add(pedestal);

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 5.6, 6), stoneMat);
    pillar.position.set(Math.cos(a) * 3.8, 3.0, Math.sin(a) * 3.8);
    pillar.castShadow = true;
    group.add(pillar);

    const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), goldMat);
    cap.position.set(Math.cos(a) * 3.8, 6.1, Math.sin(a) * 3.8);
    group.add(cap);
  }

  const coreFlame = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.95, 1),
    new THREE.MeshStandardMaterial({
      color: kingdom.flameColor,
      emissive: kingdom.flameColor,
      emissiveIntensity: 2.8,
      roughness: 0.1,
    })
  );
  coreFlame.position.y = 3.4;
  group.add(coreFlame);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.9, 0.08, 10, 32),
    new THREE.MeshStandardMaterial({
      color: kingdom.flameColor,
      emissive: kingdom.flameColor,
      emissiveIntensity: 1.6,
      metalness: 0.6,
      roughness: 0.2,
    })
  );
  ring.position.y = 3.4;
  group.add(ring);

  const light = new THREE.PointLight(kingdom.flameColor, 4.5, 28);
  light.position.y = 4.2;
  group.add(light);

  return { group, coreFlame, ring, light };
}

export function buildRelicChest(): THREE.Group {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: 0.78 });
  const gold = new THREE.MeshStandardMaterial({
    color: 0xe6b553,
    emissive: 0xd49635,
    emissiveIntensity: 0.65,
    metalness: 0.85,
    roughness: 0.25,
  });

  const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.75), wood);
  box.position.y = 0.35;
  box.castShadow = true;
  const lid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.38, 1.12, 8, 1, false, 0, Math.PI),
    wood
  );
  lid.rotation.z = Math.PI / 2;
  lid.position.y = 0.7;
  const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.82), gold);
  clasp.position.y = 0.66;
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), gold);
  beacon.position.y = 1.45;

  g.add(box, lid, clasp, beacon);
  return g;
}
