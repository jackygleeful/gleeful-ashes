import * as THREE from 'three';
import { SecretDungeonDef } from './legacyData';
import { ProceduralTextureSet } from './proceduralTextures';
import {
  AncientCivRegionId,
  CampState,
  CovenantSanctuaryDef,
  ForgottenRealmId,
  SettlementProjectId,
} from './types';
import { RelicShapeKind } from './infiniteLegendsData';
import { KINGDOMS } from './worldData';

/**
 * Composite 3–12 part PBR builders for the Ultimate World Expansion:
 * - Aurevian Royal Marketplace stalls & forge
 * - Aurevian Palace Courtyard Gardens & Fountains
 * - Moored wooden Silver River boats
 * - Settlement Notice / Quest Boards
 * - Five Ancient Covenant Sanctuary Altars (Aetherion-interactive)
 * - Bioluminescent Silverwyn Flora & Underwater Aquatic Fish
 * - Drakemoor Obsidian Fortress, Thornhelm Ancient Mine Gate, Ebonreach Hamlet
 */

export function buildMarketStall(textures: ProceduralTextureSet, awningHex: number): THREE.Group {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x6b4b32,
    roughness: 0.85,
  });
  const clothMat = new THREE.MeshStandardMaterial({
    color: awningHex,
    roughness: 0.72,
    metalness: 0.05,
  });
  const crateMat = new THREE.MeshStandardMaterial({
    color: 0x87623d,
    roughness: 0.88,
  });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffe8a8,
    emissive: 0xf5b942,
    emissiveIntensity: 1.8,
  });

  // Counter base
  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.15, 1.4), woodMat);
  counter.position.set(0, 0.58, 0);
  counter.castShadow = true;
  counter.receiveShadow = true;
  group.add(counter);

  // 4 corner posts
  for (const px of [-1.65, 1.65]) {
    for (const pz of [-0.6, 0.6]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 2.8, 6), woodMat);
      post.position.set(px, 1.4, pz);
      group.add(post);
    }
  }

  // Sloped woven cloth canopy
  const awning = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.14, 2.1), clothMat);
  awning.position.set(0, 2.75, 0.05);
  awning.rotation.x = 0.16;
  awning.castShadow = true;
  group.add(awning);

  // Trade crates & hanging lantern
  const crate1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 0.55), crateMat);
  crate1.position.set(-1.0, 1.42, 0.1);
  const crate2 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.65, 8), crateMat);
  crate2.position.set(1.05, 1.45, -0.1);
  const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), lanternMat);
  lantern.position.set(1.55, 2.35, 0.72);
  group.add(crate1, crate2, lantern);

  return group;
}

export function buildRoyalGardenFountain(textures: ProceduralTextureSet): THREE.Group {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.06,
    color: 0xe8e4d8,
    roughness: 0.55,
    metalness: 0.12,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x3eb5c4,
    roughness: 0.12,
    metalness: 0.35,
    transparent: true,
    opacity: 0.85,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd9a84e,
    metalness: 0.82,
    roughness: 0.25,
  });

  const outerBasin = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, 0.75, 16), stoneMat);
  outerBasin.position.y = 0.38;
  outerBasin.castShadow = true;
  outerBasin.receiveShadow = true;

  const waterPool = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.25, 0.2, 16), waterMat);
  waterPool.position.y = 0.68;

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.7, 2.2, 10), stoneMat);
  pedestal.position.y = 1.4;

  const upperBowl = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 0.45, 0.4, 12), stoneMat);
  upperBowl.position.y = 2.4;

  const spire = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), goldMat);
  spire.position.y = 2.95;

  group.add(outerBasin, waterPool, pedestal, upperBowl, spire);
  return group;
}

export function buildRiverBoat(textures: ProceduralTextureSet): THREE.Group {
  const group = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x6e472b,
    roughness: 0.82,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xd4a359,
    metalness: 0.45,
    roughness: 0.4,
  });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xf5b942,
    emissiveIntensity: 1.6,
  });

  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 4.2), hullMat);
  hull.position.y = 0.22;
  const prow = new THREE.Mesh(new THREE.ConeGeometry(0.88, 1.4, 4), hullMat);
  prow.rotation.x = Math.PI / 2;
  prow.rotation.y = Math.PI / 4;
  prow.position.set(0, 0.24, 2.65);

  const bench1 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.42), trimMat);
  bench1.position.set(0, 0.48, -0.7);
  const bench2 = bench1.clone();
  bench2.position.z = 0.7;

  const bowLamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), lanternMat);
  bowLamp.position.set(0, 0.82, 2.35);

  group.add(hull, prow, bench1, bench2, bowLamp);
  return group;
}

export function buildQuestBoardModel(textures: ProceduralTextureSet): THREE.Group {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x5c3e26,
    roughness: 0.86,
  });
  const boardMat = new THREE.MeshStandardMaterial({
    color: 0x3b2819,
    roughness: 0.9,
  });
  const paperMat = new THREE.MeshStandardMaterial({
    color: 0xede2c6,
    roughness: 0.85,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5b942,
    emissive: 0xd98a18,
    emissiveIntensity: 1.5,
  });

  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.6, 0.22), woodMat);
  postL.position.set(-1.1, 1.3, 0);
  const postR = postL.clone();
  postR.position.x = 1.1;

  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.45, 0.16), boardMat);
  frame.position.set(0, 1.78, 0);
  frame.castShadow = true;

  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.2, 0.72), woodMat);
  roof.position.set(0, 2.62, 0);
  roof.castShadow = true;

  // Pinned parchment contracts on front
  for (let i = 0; i < 3; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.56, 0.03), paperMat);
    p.position.set(-0.62 + i * 0.62, 1.78 + (i % 2 === 0 ? 0.08 : -0.1), 0.1);
    p.rotation.z = (i - 1) * 0.07;
    group.add(p);
  }

  const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), goldMat);
  lantern.position.set(0, 2.88, 0.25);

  group.add(postL, postR, frame, roof, lantern);
  return group;
}

export function buildCovenantSanctuaryAltar(
  textures: ProceduralTextureSet,
  def: CovenantSanctuaryDef
): { group: THREE.Group; crystal: THREE.Mesh; ring: THREE.Mesh; light: THREE.PointLight } {
  const kInfo = KINGDOMS[def.kingdom];
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.09,
    color: def.kingdom === 'ebonreach' || def.kingdom === 'drakemoor' ? 0x3b3d4a : 0xd8d3c8,
    roughness: 0.68,
    metalness: 0.15,
  });
  const crystalMat = new THREE.MeshStandardMaterial({
    color: kInfo.flameColor,
    emissive: kInfo.flameColor,
    emissiveIntensity: 1.6,
    roughness: 0.2,
    metalness: 0.5,
  });
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xf5b942,
    emissive: 0xd98a18,
    emissiveIntensity: 0.9,
    metalness: 0.85,
    roughness: 0.25,
  });

  // Circular terraced Covenant sanctuary dais
  const dais = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.9, 0.65, 12), stoneMat);
  dais.position.y = 0.32;
  dais.receiveShadow = true;
  group.add(dais);

  // 4 surrounding Covenant pillars
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.46, 4.6, 8), stoneMat);
    pillar.position.set(Math.cos(a) * 3.4, 2.6, Math.sin(a) * 3.4);
    pillar.castShadow = true;
    group.add(pillar);
  }

  // Central Aetherion resonance altar + floating covenant crystal & halo ring
  const altar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.4), stoneMat);
  altar.position.y = 1.25;
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), crystalMat);
  crystal.position.y = 2.9;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.08, 8, 24), ringMat);
  ring.position.y = 2.9;
  const light = new THREE.PointLight(kInfo.flameColor, 3.8, 20);
  light.position.y = 3.2;

  group.add(altar, crystal, ring, light);
  return { group, crystal, ring, light };
}

export function buildObsidianFortress(textures: ProceduralTextureSet): THREE.Group {
  const group = new THREE.Group();
  const basaltMat = new THREE.MeshStandardMaterial({
    map: textures.darkBasalt,
    bumpMap: textures.stoneBump,
    bumpScale: 0.12,
    color: 0x2b282e,
    roughness: 0.82,
  });
  const emberMat = new THREE.MeshStandardMaterial({
    color: 0xff6b2b,
    emissive: 0xff451a,
    emissiveIntensity: 2.0,
  });

  // Main jagged volcanic bastion with walkable arch doorway
  const leftKeep = new THREE.Mesh(new THREE.BoxGeometry(5.5, 11.5, 8), basaltMat);
  leftKeep.position.set(-5.2, 5.75, 0);
  leftKeep.castShadow = true;
  const rightKeep = leftKeep.clone();
  rightKeep.position.x = 5.2;
  const bridgeWall = new THREE.Mesh(new THREE.BoxGeometry(5.6, 5.2, 6), basaltMat);
  bridgeWall.position.set(0, 8.8, 0);

  for (const bx of [-5.2, 5.2]) {
    const brazier = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), emberMat);
    brazier.position.set(bx, 12.1, 2.8);
    group.add(brazier);
  }

  group.add(leftKeep, rightKeep, bridgeWall);
  return group;
}

export function buildFrostMineEntrance(textures: ProceduralTextureSet): THREE.Group {
  const group = new THREE.Group();
  const iceRockMat = new THREE.MeshStandardMaterial({
    map: textures.darkBasalt,
    color: 0x5c758a,
    roughness: 0.72,
  });
  const timberMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x4f3a28,
    roughness: 0.88,
  });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.8,
  });

  const archL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 5.8, 5.5), iceRockMat);
  archL.position.set(-3.1, 2.9, 0);
  const archR = archL.clone();
  archR.position.x = 3.1;
  const archTop = new THREE.Mesh(new THREE.BoxGeometry(8.6, 2.1, 5.8), iceRockMat);
  archTop.position.set(0, 6.2, 0);

  const beamL = new THREE.Mesh(new THREE.BoxGeometry(0.38, 4.8, 0.38), timberMat);
  beamL.position.set(-1.9, 2.4, 2.8);
  const beamR = beamL.clone();
  beamR.position.x = 1.9;
  const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.42, 0.42), timberMat);
  crossBeam.position.set(0, 4.9, 2.8);

  const frostCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), lanternMat);
  frostCrystal.position.set(0, 5.35, 3.05);

  group.add(archL, archR, archTop, beamL, beamR, crossBeam, frostCrystal);
  return group;
}

export function buildAquaticFish(colorHex: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.3,
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), mat);
  body.scale.set(0.65, 0.85, 1.85);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.35, 4), mat);
  tail.rotation.x = Math.PI / 2;
  tail.position.z = -0.45;
  group.add(body, tail);
  return group;
}

export function buildSecretSiteModel(
  textures: ProceduralTextureSet,
  category:
    | 'waterfall_grotto'
    | 'observatory'
    | 'library'
    | 'tomb'
    | 'dragon_outpost'
    | 'underwater_ruin'
): { group: THREE.Group; orb: THREE.Mesh; light: THREE.PointLight } {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: category === 'tomb' || category === 'dragon_outpost' ? textures.darkBasalt : textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.08,
    color:
      category === 'tomb' || category === 'dragon_outpost'
        ? 0x3b3842
        : category === 'underwater_ruin'
        ? 0x7cb8c9
        : 0xddd7c8,
    roughness: 0.65,
    metalness: 0.15,
  });
  const accentColor =
    category === 'observatory'
      ? 0x7dd3fc
      : category === 'underwater_ruin'
      ? 0x2dd4bf
      : category === 'dragon_outpost'
      ? 0xff7b29
      : category === 'tomb'
      ? 0xc084fc
      : 0xf5b942;

  const glowMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.75,
    roughness: 0.2,
    metalness: 0.45,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xd4a359,
    metalness: 0.82,
    roughness: 0.26,
  });

  // Grounded stone platform
  const base = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4.1, 0.55, 10), stoneMat);
  base.position.y = 0.28;
  base.receiveShadow = true;
  group.add(base);

  if (category === 'observatory') {
    // Rotating celestial astrolabe rings
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.0, 2.6, 10), stoneMat);
    pedestal.position.y = 1.6;
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.11, 8, 28), metalMat);
    ring1.position.y = 3.8;
    ring1.rotation.x = 0.6;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.09, 8, 24), metalMat);
    ring2.position.y = 3.8;
    ring2.rotation.y = 0.8;
    group.add(pedestal, ring1, ring2);
  } else if (category === 'underwater_ruin') {
    // Submerged Moonlit Temple arches & bioluminescent air-crystal pillars
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 3.6, 8), stoneMat);
      col.position.set(Math.cos(a) * 2.5, 2.0, Math.sin(a) * 2.5);
      const vent = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), glowMat);
      vent.position.set(Math.cos(a) * 2.5, 4.0, Math.sin(a) * 2.5);
      group.add(col, vent);
    }
    const lintel = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.22, 6, 16), stoneMat);
    lintel.rotation.x = Math.PI / 2;
    lintel.position.y = 3.7;
    group.add(lintel);
  } else {
    // Archway / Library / Tomb / Grotto / Outpost twin pillars + pediment
    for (const sx of [-2.0, 2.0]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.75, 4.2, 0.75), stoneMat);
      col.position.set(sx, 2.35, 0);
      col.castShadow = true;
      group.add(col);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.65, 1.1), stoneMat);
    lintel.position.set(0, 4.6, 0);
    lintel.castShadow = true;
    const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), metalMat);
    crest.position.set(0, 5.25, 0);
    group.add(lintel, crest);
  }

  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), glowMat);
  orb.position.set(0, 2.35, 0);
  const light = new THREE.PointLight(accentColor, 3.6, 20);
  light.position.set(0, 2.8, 0);
  group.add(orb, light);

  return { group, orb, light };
}

export function buildRareWildlifeModel(
  colorHex: number,
  accentHex: number,
  flies = false
): THREE.Group {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.58,
    metalness: 0.1,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.4,
    roughness: 0.25,
  });

  if (flies) {
    // Star-Wing Owl composite
    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 8), bodyMat);
    torso.scale.set(0.85, 1.25, 0.9);
    torso.position.y = 0.55;
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.45), glowMat);
    wingL.position.set(-0.72, 0.62, 0);
    const wingR = wingL.clone();
    wingR.position.x = 0.72;
    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.35, 6), glowMat);
    crest.position.set(0, 1.05, 0.15);
    group.add(torso, wingL, wingR, crest);
  } else {
    // Luminous Stag / Dire-Wolf / Cinder-Fox composite
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.55, 1.35), bodyMat);
    torso.position.set(0, 0.92, 0);
    torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.52), bodyMat);
    head.position.set(0, 1.38, 0.78);
    const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), glowMat);
    crest.position.set(0, 1.72, 0.74);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.6, 6), glowMat);
    tail.rotation.x = -Math.PI * 0.42;
    tail.position.set(0, 1.05, -0.82);
    group.add(torso, head, crest, tail);

    for (const lx of [-0.2, 0.2]) {
      for (const lz of [-0.45, 0.45]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.72, 6), bodyMat);
        leg.position.set(lx, 0.36, lz);
        group.add(leg);
      }
    }
  }
  return group;
}

export function buildCelebrationLanternArch(textures: ProceduralTextureSet): THREE.Group {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x6b4728,
    roughness: 0.82,
  });
  const bannerMat = new THREE.MeshStandardMaterial({
    color: 0xd4a359,
    emissive: 0xb8731a,
    emissiveIntensity: 0.65,
    roughness: 0.45,
  });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xfff3c4,
    emissive: 0xffb732,
    emissiveIntensity: 2.0,
  });

  for (const px of [-3.2, 3.2]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 4.4, 8), woodMat);
    post.position.set(px, 2.2, 0);
    group.add(post);
  }
  const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.2, 0.22), woodMat);
  crossBeam.position.set(0, 4.3, 0);
  const banner = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.55, 0.06), bannerMat);
  banner.position.set(0, 3.85, 0);
  group.add(crossBeam, banner);

  for (let i = -2; i <= 2; i++) {
    const bulb = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), lanternMat);
    bulb.position.set(i * 1.2, 3.35 - Math.abs(i) * 0.08, 0);
    group.add(bulb);
  }
  return group;
}

export function buildTrialArenaShrine(textures: ProceduralTextureSet): THREE.Group {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.1,
    color: 0xd9d2c4,
    roughness: 0.58,
    metalness: 0.18,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5b942,
    emissive: 0xd98a18,
    emissiveIntensity: 1.5,
    metalness: 0.8,
    roughness: 0.22,
  });
  const dais = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 0.55, 12), stoneMat);
  dais.position.y = 0.28;
  const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 4.4, 6), stoneMat);
  obelisk.position.y = 2.6;
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.1, 8, 24), goldMat);
  halo.position.y = 4.6;
  const light = new THREE.PointLight(0xf5b942, 4.2, 24);
  light.position.y = 4.6;
  group.add(dais, obelisk, halo, light);
  return group;
}

export function buildForgottenRealmSetpiece(
  textures: ProceduralTextureSet,
  realmId: ForgottenRealmId
): THREE.Group {
  const group = new THREE.Group();
  const basaltMat = new THREE.MeshStandardMaterial({
    map: textures.darkBasalt,
    bumpMap: textures.stoneBump,
    bumpScale: 0.12,
    color: 0x2d2628,
    roughness: 0.85,
  });
  const whiteStoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.08,
    color: 0xe6e0d2,
    roughness: 0.56,
    metalness: 0.14,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5b942,
    emissive: 0xd98a18,
    emissiveIntensity: 1.25,
    metalness: 0.82,
    roughness: 0.24,
  });

  if (realmId === 'ashen_expanse') {
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0xff6b2b,
      emissive: 0xff451a,
      emissiveIntensity: 2.1,
    });
    // Shattered ancient battlefield ramparts & petrified war-banners
    const dais = new THREE.Mesh(new THREE.CylinderGeometry(14, 16.5, 1.4, 12), basaltMat);
    dais.position.y = 0.7;
    dais.receiveShadow = true;
    group.add(dais);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const h = 7.5 + (i % 2) * 3.8;
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.1, h, 2.1), basaltMat);
      pillar.position.set(Math.cos(a) * 12, h * 0.5 + 0.6, Math.sin(a) * 12);
      pillar.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.08;
      pillar.castShadow = true;
      group.add(pillar);
      const brazier = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), emberMat);
      brazier.position.set(Math.cos(a) * 12, h + 1.2, Math.sin(a) * 12);
      group.add(brazier);
    }
    const fissure = new THREE.Mesh(new THREE.RingGeometry(4.2, 6.2, 24), emberMat);
    fissure.rotation.x = -Math.PI / 2;
    fissure.position.y = 1.46;
    group.add(fissure);
  } else if (realmId === 'frostbound_reach') {
    const iceMat = new THREE.MeshStandardMaterial({
      color: 0x9bd7f8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.25,
    });
    const dais = new THREE.Mesh(new THREE.CylinderGeometry(13, 15.5, 1.2, 10), whiteStoneMat);
    dais.position.y = 0.6;
    dais.receiveShadow = true;
    group.add(dais);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const spireH = 8 + (i % 3) * 4.2;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(1.8, spireH, 6), iceMat);
      spire.position.set(Math.cos(a) * 12.5, spireH * 0.5 + 0.5, Math.sin(a) * 12.5);
      spire.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.12;
      spire.castShadow = true;
      group.add(spire);
    }
    const arch = new THREE.Mesh(new THREE.TorusGeometry(6.5, 0.72, 8, 22, Math.PI), iceMat);
    arch.position.set(0, 1.2, 0);
    group.add(arch);
  } else if (realmId === 'whispering_isles') {
    const sandMat = new THREE.MeshStandardMaterial({
      color: 0xdccaa4,
      roughness: 0.88,
    });
    const coralMat = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x14b8a6,
      emissiveIntensity: 1.5,
      roughness: 0.25,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      map: textures.cottageTimber,
      color: 0x6f4a2e,
      roughness: 0.84,
    });
    // Coastal island sandbar, wooden cove pier, turquoise coral cove & sunken temple arch
    const islet = new THREE.Mesh(new THREE.CylinderGeometry(15, 19, 1.8, 16), sandMat);
    islet.position.set(-10, 0.6, -8);
    islet.receiveShadow = true;
    group.add(islet);

    const pier = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.45, 13), woodMat);
    pier.position.set(-2, 1.35, 3);
    pier.castShadow = true;
    group.add(pier);

    // Sunken Coral Sanctum archway + bioluminescent air-crystal vents
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 5.2, 8), whiteStoneMat);
      col.position.set(8 + Math.cos(a) * 5.2, 1.8, 8 + Math.sin(a) * 5.2);
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), coralMat);
      crystal.position.set(8 + Math.cos(a) * 5.2, 4.9, 8 + Math.sin(a) * 5.2);
      group.add(col, crystal);
    }
    const seaArch = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.36, 8, 22), coralMat);
    seaArch.rotation.x = Math.PI / 2;
    seaArch.position.set(8, 4.4, 8);
    group.add(seaArch);
  } else {
    // Skyborne Ruins — floating sky citadel deck, temple arches & golden updraft halo rings
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(19, 13, 3.6, 12), whiteStoneMat);
    deck.position.y = -1.8;
    deck.receiveShadow = true;
    deck.castShadow = true;
    group.add(deck);

    const undersideCrystal = new THREE.Mesh(new THREE.ConeGeometry(7.2, 9.5, 8), goldMat);
    undersideCrystal.rotation.x = Math.PI;
    undersideCrystal.position.y = -8.2;
    group.add(undersideCrystal);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 8.8, 8), whiteStoneMat);
      col.position.set(Math.cos(a) * 14.5, 4.4, Math.sin(a) * 14.5);
      col.castShadow = true;
      group.add(col);
    }
    const skyCrown = new THREE.Mesh(new THREE.TorusGeometry(14.5, 0.48, 8, 32), goldMat);
    skyCrown.rotation.x = Math.PI / 2;
    skyCrown.position.y = 9.0;
    group.add(skyCrown);

    // Floating side stepping islands
    for (const off of [
      { x: -24, y: -3, z: 10 },
      { x: 24, y: 2, z: -12 },
    ]) {
      const mini = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 3.4, 2.2, 8), whiteStoneMat);
      mini.position.set(off.x, off.y, off.z);
      group.add(mini);
    }
  }

  return group;
}

export function buildSecretDungeonSetpiece(
  textures: ProceduralTextureSet,
  def: SecretDungeonDef
): {
  group: THREE.Group;
  runeMeshes: THREE.Mesh[];
  vaultOrb: THREE.Mesh;
  vaultLight: THREE.PointLight;
} {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: def.realmId === 'ashen_expanse' ? textures.darkBasalt : textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.1,
    color:
      def.realmId === 'ashen_expanse'
        ? 0x352c2e
        : def.realmId === 'frostbound_reach'
        ? 0xb8d9ee
        : 0xe7dfd1,
    roughness: 0.65,
  });
  const accentHex =
    def.realmId === 'ashen_expanse'
      ? 0xff6b2b
      : def.realmId === 'frostbound_reach'
      ? 0x38bdf8
      : 0xf5b942;

  const dais = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 5.0, 0.7, 10), stoneMat);
  dais.position.y = 0.35;
  dais.receiveShadow = true;
  group.add(dais);

  // Vault archway
  for (const sx of [-2.4, 2.4]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.2, 0.95), stoneMat);
    pillar.position.set(sx, 2.8, 0);
    pillar.castShadow = true;
    group.add(pillar);
  }
  const archTop = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.9, 1.3), stoneMat);
  archTop.position.set(0, 5.5, 0);
  group.add(archTop);

  const vaultOrbMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.85,
    roughness: 0.2,
    metalness: 0.5,
  });
  const vaultOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.72, 0), vaultOrbMat);
  vaultOrb.position.set(0, 2.7, 0);
  const vaultLight = new THREE.PointLight(accentHex, 3.2, 22);
  vaultLight.position.set(0, 3.2, 0);
  group.add(vaultOrb, vaultLight);

  // 3 Interactive Rune Obelisks around the vault
  const runeMeshes: THREE.Mesh[] = [];
  for (const off of def.runeOffsets) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.5, 2.6, 6), stoneMat);
    col.position.set(off.x, 1.3, off.z);
    col.castShadow = true;
    const runeMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      emissive: accentHex,
      emissiveIntensity: 0.25,
      roughness: 0.3,
    });
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), runeMat);
    crystal.position.set(off.x, 3.05, off.z);
    group.add(col, crystal);
    runeMeshes.push(crystal);
  }

  return { group, runeMeshes, vaultOrb, vaultLight };
}

export function buildSettlementUpgradeModel(
  textures: ProceduralTextureSet,
  projectId: SettlementProjectId
): THREE.Group {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x6f4a2e,
    roughness: 0.84,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.08,
    color: 0xded8ca,
    roughness: 0.62,
  });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xfff0b3,
    emissive: 0xf5b942,
    emissiveIntensity: 2.0,
  });

  if (projectId === 'briar_watchtower') {
    const base = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.5, 4.2), stoneMat);
    base.position.y = 1.75;
    base.castShadow = true;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(3.2, 6.2, 3.2), woodMat);
    tower.position.y = 6.2;
    tower.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.9, 2.5, 4), stoneMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 10.6;
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), lanternMat);
    beacon.position.y = 8.9;
    const light = new THREE.PointLight(0xf5b942, 4.5, 28);
    light.position.y = 9.0;
    group.add(base, tower, roof, beacon, light);
  } else if (projectId === 'ashbourne_bazaar') {
    const clothMat = new THREE.MeshStandardMaterial({ color: 0x9d2b2b, roughness: 0.7 });
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.0, 0.5, 10), stoneMat);
    floor.position.y = 0.25;
    group.add(floor);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 4.2, 8), woodMat);
      post.position.set(Math.cos(a) * 4.5, 2.3, Math.sin(a) * 4.5);
      group.add(post);
    }
    const dome = new THREE.Mesh(new THREE.ConeGeometry(5.6, 2.6, 10), clothMat);
    dome.position.y = 5.4;
    dome.castShadow = true;
    const spire = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), lanternMat);
    spire.position.y = 7.0;
    group.add(dome, spire);
  } else if (projectId === 'silverwyn_pier') {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.4, 11), woodMat);
    deck.position.y = 0.9;
    const lampMat = new THREE.MeshStandardMaterial({
      color: 0x5eead4,
      emissive: 0x2dd4bf,
      emissiveIntensity: 1.9,
    });
    group.add(deck);
    for (const pz of [-4.5, 0, 4.5]) {
      for (const px of [-1.6, 1.6]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.4, 6), woodMat);
        post.position.set(px, 1.2, pz);
        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), lampMat);
        orb.position.set(px, 2.55, pz);
        group.add(post, orb);
      }
    }
  } else if (projectId === 'ebonreach_lantern_bridge') {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.45, 13.5), stoneMat);
    deck.position.y = 1.1;
    deck.castShadow = true;
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.9, 13.5), woodMat);
    railL.position.set(-2.0, 1.75, 0);
    const railR = railL.clone();
    railR.position.x = 2.0;
    group.add(deck, railL, railR);
    for (const pz of [-5.2, 0, 5.2]) {
      for (const px of [-2.0, 2.0]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.8, 6), woodMat);
        post.position.set(px, 2.4, pz);
        const lamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), lanternMat);
        lamp.position.set(px, 4.0, pz);
        group.add(post, lamp);
      }
    }
    const bridgeLight = new THREE.PointLight(0xf5b942, 4.2, 32);
    bridgeLight.position.y = 4.4;
    group.add(bridgeLight);
  } else if (projectId === 'aurevian_covenant_plaza') {
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf5b942,
      emissive: 0xd97706,
      emissiveIntensity: 0.75,
      metalness: 0.85,
      roughness: 0.22,
    });
    const dais = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.8, 0.6, 12), stoneMat);
    dais.position.y = 0.3;
    dais.receiveShadow = true;
    const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.15, 7.6, 4), stoneMat);
    obelisk.position.y = 4.4;
    obelisk.castShadow = true;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.12, 8, 28), goldMat);
    halo.position.y = 6.2;
    const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.8, 0), lanternMat);
    crown.position.y = 8.6;
    const plazaLight = new THREE.PointLight(0xfde68a, 5.0, 36);
    plazaLight.position.y = 8.4;
    group.add(dais, obelisk, halo, crown, plazaLight);
  } else if (projectId === 'silverwyn_starlight_observatory') {
    const cyanMat = new THREE.MeshStandardMaterial({
      color: 0x5eead4,
      emissive: 0x14b8a6,
      emissiveIntensity: 1.7,
      roughness: 0.2,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.4, 4.2, 12), stoneMat);
    base.position.y = 2.1;
    base.castShadow = true;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(3.6, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
      stoneMat
    );
    dome.position.y = 4.2;
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.1, 8, 24), cyanMat);
    ring1.position.y = 8.1;
    ring1.rotation.x = 0.55;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.09, 8, 24), lanternMat);
    ring2.position.y = 8.1;
    ring2.rotation.y = 0.7;
    const obsLight = new THREE.PointLight(0x5eead4, 4.6, 34);
    obsLight.position.y = 8.4;
    group.add(base, dome, ring1, ring2, obsLight);
  } else if (projectId === 'drakemoor_ember_foundry') {
    const obsidianMat = new THREE.MeshStandardMaterial({
      map: textures.darkBasalt,
      color: 0x2c2429,
      roughness: 0.65,
      metalness: 0.35,
    });
    const magmaMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 2.2,
    });
    const hearth = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.4, 5.2), obsidianMat);
    hearth.position.y = 1.2;
    hearth.castShadow = true;
    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.9, 6.2, 8), obsidianMat);
    chimney.position.set(0, 5.1, -1.2);
    const anvil = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 1.0), obsidianMat);
    anvil.position.set(0, 2.9, 1.1);
    const crucible = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), magmaMat);
    crucible.position.set(0, 4.1, 0.1);
    const forgeLight = new THREE.PointLight(0xf97316, 6.2, 36);
    forgeLight.position.set(0, 4.5, 0.4);
    group.add(hearth, chimney, anvil, crucible, forgeLight);
  } else {
    // Thornhelm Warm Hearth Beacon
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.8, 2.4, 8), stoneMat);
    plinth.position.y = 1.2;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 1.4, 1.2, 10), stoneMat);
    bowl.position.y = 2.9;
    const flame = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), lanternMat);
    flame.position.y = 4.3;
    const light = new THREE.PointLight(0xff8c32, 6.0, 36);
    light.position.y = 4.6;
    group.add(plinth, bowl, flame, light);
  }
  return group;
}

export function buildDynamicEventBeacon(accentHex = 0xf5b942): {
  group: THREE.Group;
  ring: THREE.Mesh;
  orb: THREE.Mesh;
} {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.85,
    transparent: true,
    opacity: 0.9,
  });
  const beamMat = new THREE.MeshBasicMaterial({
    color: accentHex,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.14, 8, 28), mat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.6;
  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.72, 0), mat);
  orb.position.y = 3.2;
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.1, 26, 10, 1, true), beamMat);
  beam.position.y = 13;
  group.add(ring, orb, beam);
  return { group, ring, orb };
}

// ============================================================================
// EXPANSION XIII — ETERNAL FRONTIER, ADVENTURER'S HAVEN CAMP & CARAVANS
// ============================================================================

export function buildFrontierLandmarkModel(
  textures: ProceduralTextureSet,
  zoneKind:
    | 'mountain_pass'
    | 'underground_cavern'
    | 'abandoned_fortress'
    | 'astronomy_observatory'
    | 'wilderness_village'
    | 'volcanic_ridge',
  accentHex: number,
  covenantReactiveRings = 0
): { group: THREE.Group; orb: THREE.Mesh; ring: THREE.Mesh } {
  const group = new THREE.Group();
  const darkStone = zoneKind === 'abandoned_fortress' || zoneKind === 'volcanic_ridge';
  const stoneMat = new THREE.MeshStandardMaterial({
    map: darkStone ? textures.darkBasalt : textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.1,
    color: darkStone ? 0x36323d : zoneKind === 'mountain_pass' ? 0xcfe2f3 : 0xe3dcd0,
    roughness: 0.66,
    metalness: 0.14,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x6b472b,
    roughness: 0.84,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xd9a84e,
    metalness: 0.84,
    roughness: 0.24,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.65,
    roughness: 0.22,
    metalness: 0.4,
  });

  // Grounded terraced stone plinth
  const base = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 5.4, 0.72, 12), stoneMat);
  base.position.y = 0.36;
  base.receiveShadow = true;
  base.castShadow = true;
  group.add(base);

  if (zoneKind === 'mountain_pass') {
    // Frost-carved twin archway + suspended glacial prism
    for (const sx of [-2.8, 2.8]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.15, 5.8, 1.35), stoneMat);
      col.position.set(sx, 3.1, 0);
      col.castShadow = true;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.6, 6), accentMat);
      cap.position.set(sx, 6.7, 0);
      group.add(col, cap);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.9, 1.5), stoneMat);
    lintel.position.set(0, 5.9, 0);
    lintel.castShadow = true;
    group.add(lintel);
  } else if (zoneKind === 'underground_cavern') {
    // Sunken Aqueduct arched conduit + twin bioluminescent sluice pillars
    const arch = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.52, 8, 20, Math.PI), stoneMat);
    arch.position.set(0, 0.9, 0);
    arch.castShadow = true;
    group.add(arch);
    for (const sx of [-3.4, 3.4]) {
      const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 1.8, 8), stoneMat);
      basin.position.set(sx, 1.2, 0.6);
      const glow = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), accentMat);
      glow.position.set(sx, 2.4, 0.6);
      group.add(basin, glow);
    }
  } else if (zoneKind === 'abandoned_fortress') {
    // Hollow Bastion watchtower keep + crenelated parapet + lantern beacon
    const tower = new THREE.Mesh(new THREE.BoxGeometry(4.4, 6.8, 4.4), stoneMat);
    tower.position.y = 3.6;
    tower.castShadow = true;
    group.add(tower);
    for (const bx of [-1.8, 1.8]) {
      for (const bz of [-1.8, 1.8]) {
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), stoneMat);
        merlon.position.set(bx, 7.4, bz);
        group.add(merlon);
      }
    }
    const banner = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.6, 0.08), accentMat);
    banner.position.set(0, 4.4, 2.28);
    group.add(banner);
  } else if (zoneKind === 'astronomy_observatory') {
    // Starfall Observatory brass orrery tower
    const rotunda = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.6, 4.2, 14), stoneMat);
    rotunda.position.y = 2.4;
    rotunda.castShadow = true;
    const brassRingA = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.14, 8, 28), metalMat);
    brassRingA.position.y = 6.2;
    brassRingA.rotation.x = 0.55;
    const brassRingB = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.11, 8, 24), metalMat);
    brassRingB.position.y = 6.2;
    brassRingB.rotation.y = 0.85;
    group.add(rotunda, brassRingA, brassRingB);
  } else if (zoneKind === 'wilderness_village') {
    // Whispering Hollow timber gathering pavilion + herb awning + hanging bell
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 3.8, 8), woodMat);
      post.position.set(Math.cos(a) * 2.8, 2.2, Math.sin(a) * 2.8);
      post.castShadow = true;
      group.add(post);
    }
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.1, 4), woodMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 5.0;
    roof.castShadow = true;
    const chime = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 0.65, 8), metalMat);
    chime.position.set(0, 3.55, 0);
    group.add(roof, chime);
  } else {
    // Volcanic Caldera Forge-Paths obsidian arch + molten thermal conduit
    for (const sx of [-2.9, 2.9]) {
      const fang = new THREE.Mesh(new THREE.ConeGeometry(1.1, 6.4, 5), stoneMat);
      fang.position.set(sx, 3.4, 0);
      fang.rotation.z = sx < 0 ? -0.16 : 0.16;
      fang.castShadow = true;
      group.add(fang);
    }
    const forgeHeart = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, 1.1, 8), stoneMat);
    forgeHeart.position.y = 1.05;
    group.add(forgeHeart);
  }

  // Optional Covenant-reactive halo rings reflecting completed Ancient Covenant Trials
  const ringCount = Math.min(5, Math.max(0, covenantReactiveRings));
  for (let i = 0; i < ringCount; i++) {
    const covRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.4 + i * 0.32, 0.06, 6, 22),
      metalMat
    );
    covRing.position.y = 5.6 + i * 0.42;
    covRing.rotation.x = Math.PI / 2 + (i % 2 === 0 ? 0.18 : -0.18);
    group.add(covRing);
  }

  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), accentMat);
  orb.position.set(0, 3.1, 0);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.09, 8, 24), metalMat);
  ring.position.set(0, 3.1, 0);
  const light = new THREE.PointLight(accentHex, 3.4, 20);
  light.position.set(0, 3.4, 0);
  group.add(orb, ring, light);

  return { group, orb, ring };
}

export function buildFrontierMechanismModel(
  textures: ProceduralTextureSet,
  kind: 'switch' | 'breakable_barrier' | 'pressure_plate' | 'magic_platform' | 'covenant_seal',
  accentHex: number
): { group: THREE.Group; core: THREE.Mesh; ring: THREE.Mesh } {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.08,
    color: 0xbcb8b0,
    roughness: 0.72,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xd4a359,
    metalness: 0.8,
    roughness: 0.28,
  });
  const coreMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.5,
    roughness: 0.22,
    metalness: 0.35,
  });

  if (kind === 'breakable_barrier') {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.5, 0.85), stoneMat);
    wall.position.y = 1.25;
    wall.castShadow = true;
    const shardL = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.5, 5), coreMat);
    shardL.position.set(-0.65, 1.6, 0.42);
    shardL.rotation.z = 0.24;
    const shardR = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.35, 5), coreMat);
    shardR.position.set(0.65, 1.5, 0.42);
    shardR.rotation.z = -0.22;
    group.add(wall, shardL, shardR);
  } else if (kind === 'pressure_plate') {
    const slab = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.75, 0.26, 8), stoneMat);
    slab.position.y = 0.13;
    slab.receiveShadow = true;
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.15, 0.34, 8), metalMat);
    inner.position.y = 0.2;
    group.add(slab, inner);
  } else if (kind === 'magic_platform') {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.35, 0.36, 10), stoneMat);
    disc.position.y = 0.65;
    const underside = new THREE.Mesh(new THREE.ConeGeometry(1.1, 0.85, 6), coreMat);
    underside.rotation.x = Math.PI;
    underside.position.y = 0.22;
    group.add(disc, underside);
  } else {
    // Switch or Covenant Seal pedestal
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.82, 1.45, 8), stoneMat);
    pedestal.position.y = 0.72;
    pedestal.castShadow = true;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.08, 6, 18), metalMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.42;
    group.add(pedestal, collar);
  }

  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), coreMat);
  core.position.y = kind === 'pressure_plate' ? 0.92 : 2.05;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.06, 6, 20), metalMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = kind === 'pressure_plate' ? 0.42 : 1.9;
  group.add(core, ring);

  return { group, core, ring };
}

export function buildAdventurerCampModel(
  textures: ProceduralTextureSet,
  campState: CampState
): { group: THREE.Group; fireFlame: THREE.Mesh; fireLight: THREE.PointLight } {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x6f4a2d,
    roughness: 0.84,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.08,
    color: 0xa8a29e,
    roughness: 0.78,
  });
  const clothMat = new THREE.MeshStandardMaterial({
    color: 0x7c2d12,
    roughness: 0.74,
    metalness: 0.05,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5b942,
    metalness: 0.82,
    roughness: 0.24,
  });
  const flameMat = new THREE.MeshStandardMaterial({
    color: 0xffb347,
    emissive: 0xff6b1a,
    emissiveIntensity: 2.3,
    roughness: 0.2,
  });

  // Central Hearth: stone fire ring, crossed timber logs, flickering flame & warm PointLight
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), stoneMat);
    stone.position.set(Math.cos(a) * 0.95, 0.2, Math.sin(a) * 0.95);
    stone.scale.set(1.15, 0.72, 1.0);
    group.add(stone);
  }
  const logA = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.35, 6), woodMat);
  logA.rotation.z = Math.PI / 2;
  logA.rotation.y = 0.45;
  logA.position.y = 0.22;
  const logB = logA.clone();
  logB.rotation.y = -0.7;
  const fireFlame = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.08, 6), flameMat);
  fireFlame.position.y = 0.68;
  const fireLight = new THREE.PointLight(0xff8c32, 4.8, 22);
  fireLight.position.y = 1.45;
  group.add(logA, logB, fireFlame, fireLight);

  // Sleeping Pavilion Tent (starter camp tent or upgraded royal pavilion)
  const hasPavilion = campState.unlockedUpgrades.includes('camp_sleeping_pavilion');
  const tentGroup = new THREE.Group();
  tentGroup.position.set(-4.2, 0, -2.6);
  tentGroup.rotation.y = 0.55;
  const tentMat = new THREE.MeshStandardMaterial({
    color: hasPavilion ? 0x1e3a5f : 0x8c5a3c,
    roughness: 0.72,
  });
  const tentBody = new THREE.Mesh(
    new THREE.ConeGeometry(hasPavilion ? 2.8 : 2.1, hasPavilion ? 3.2 : 2.3, 4),
    tentMat
  );
  tentBody.rotation.y = Math.PI / 4;
  tentBody.position.y = hasPavilion ? 1.6 : 1.15;
  tentBody.castShadow = true;
  const ridgePole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, hasPavilion ? 3.5 : 2.5, 6), woodMat);
  ridgePole.position.y = hasPavilion ? 1.75 : 1.25;
  const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
  finial.position.y = hasPavilion ? 3.5 : 2.55;
  tentGroup.add(tentBody, ridgePole, finial);
  group.add(tentGroup);

  // Portable Field Forge upgrade (anvil, charcoal brazier & weapon rack)
  if (campState.unlockedUpgrades.includes('camp_field_forge')) {
    const forgeGroup = new THREE.Group();
    forgeGroup.position.set(4.1, 0, -1.8);
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.38 });
    const anvilBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 0.62), ironMat);
    anvilBase.position.y = 0.36;
    const anvilTop = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.32, 0.55), ironMat);
    anvilTop.position.y = 0.85;
    const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.38, 0.85, 8), stoneMat);
    brazier.position.set(1.2, 0.42, 0);
    const coals = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), flameMat);
    coals.position.set(1.2, 0.98, 0);
    forgeGroup.add(anvilBase, anvilTop, brazier, coals);
    group.add(forgeGroup);
  }

  // Fermix's Warm Ember Nest upgrade (sun-warmed obsidian resting ring)
  if (campState.unlockedUpgrades.includes('camp_fermix_nest')) {
    const nestMat = new THREE.MeshStandardMaterial({
      map: textures.darkBasalt,
      color: 0x332826,
      roughness: 0.72,
    });
    const nestRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.42, 8, 18), nestMat);
    nestRing.rotation.x = Math.PI / 2;
    nestRing.position.set(0.2, 0.34, -5.8);
    const nestCore = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 0.22, 14), flameMat);
    nestCore.position.set(0.2, 0.14, -5.8);
    group.add(nestRing, nestCore);
  }

  // Companions' Tea & Strategy Table upgrade
  if (campState.unlockedUpgrades.includes('camp_companion_table')) {
    const tableGroup = new THREE.Group();
    tableGroup.position.set(-3.4, 0, 2.8);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.14, 10), woodMat);
    top.position.y = 0.82;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 0.82, 8), woodMat);
    leg.position.y = 0.41;
    const teapot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), goldMat);
    teapot.position.set(0.2, 1.04, -0.1);
    tableGroup.add(top, leg, teapot);
    for (let s = 0; s < 3; s++) {
      const sa = (s / 3) * Math.PI * 2;
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.48, 8), woodMat);
      stool.position.set(Math.cos(sa) * 1.65, 0.24, Math.sin(sa) * 1.65);
      tableGroup.add(stool);
    }
    group.add(tableGroup);
  }

  // Chronicle Trophy Pedestals upgrade (displays unlocked & active trophies)
  if (campState.unlockedUpgrades.includes('camp_trophy_hall')) {
    const displayed = Math.max(1, Math.min(6, campState.displayedTrophies.length));
    for (let i = 0; i < displayed; i++) {
      const px = 2.6 + (i % 3) * 1.35;
      const pz = 2.4 + Math.floor(i / 3) * 1.5;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 1.05, 8), stoneMat);
      ped.position.set(px, 0.52, pz);
      const relic = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), goldMat);
      relic.position.set(px, 1.32, pz);
      group.add(ped, relic);
    }
  }

  // Starlight Wayfinder Arch upgrade
  if (campState.unlockedUpgrades.includes('camp_starlight_lantern')) {
    const archMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.5,
    });
    for (const ax of [-2.0, 2.0]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 3.6, 8), woodMat);
      post.position.set(ax, 1.8, 5.2);
      group.add(post);
    }
    const bar = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.22, 0.25), woodMat);
    bar.position.set(0, 3.6, 5.2);
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.35, 0), archMat);
    star.position.set(0, 3.05, 5.2);
    group.add(bar, star);
  }

  // Champion's Sparring & Combo Ground (Expansion XIV)
  if (campState.unlockedUpgrades.includes('camp_training_ground')) {
    const trainGroup = new THREE.Group();
    trainGroup.position.set(-5.4, 0, -2.2);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.14, 6, 16), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.08;
    trainGroup.add(ring);
    for (const dx of [-0.95, 0.95]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 2.05, 8), woodMat);
      post.position.set(dx, 1.02, 0);
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.95, 8), clothMat);
      torso.position.set(dx, 1.25, 0);
      const crossbar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.14), woodMat);
      crossbar.position.set(dx, 1.48, 0);
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), goldMat);
      helm.position.set(dx, 1.92, 0);
      trainGroup.add(post, torso, crossbar, helm);
    }
    group.add(trainGroup);
  }

  // Infinite Frontier Expedition Board (Expansion XIV)
  if (campState.unlockedUpgrades.includes('camp_expedition_board')) {
    const boardGroup = new THREE.Group();
    boardGroup.position.set(4.6, 0, 2.8);
    boardGroup.rotation.y = -0.55;
    for (const bx of [-0.95, 0.95]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 2.4, 8), woodMat);
      leg.position.set(bx, 1.2, 0);
      boardGroup.add(leg);
    }
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.35, 0.16), woodMat);
    frame.position.set(0, 1.78, 0);
    const mapSheet = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 1.05, 0.19),
      new THREE.MeshStandardMaterial({ color: 0xe7d7b4, roughness: 0.72 })
    );
    mapSheet.position.set(0, 1.78, 0.01);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.14, 0.65), woodMat);
    roof.position.set(0, 2.52, 0.05);
    roof.rotation.x = 0.2;
    const pin = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), goldMat);
    pin.position.set(0.3, 1.85, 0.14);
    boardGroup.add(frame, mapSheet, roof, pin);
    group.add(boardGroup);
  }

  // Active decorative camp ornaments (up to 6 placed cleanly around the perimeter)
  const themeAccentMap: Record<string, number> = {
    default_haven: 0xf5b942,
    aurevian_gold: 0xfbbf24,
    silverwyn_glade: 0x2dd4bf,
    ebonreach_lantern: 0xc084fc,
    thornhelm_hearth: 0x38bdf8,
    drakemoor_ember: 0xf97316,
    skyborne_astral: 0xfde047,
  };
  const themeAccent = themeAccentMap[campState.activeTheme ?? 'default_haven'] ?? 0xf5b942;
  const themeBannerMat = new THREE.MeshStandardMaterial({
    color: themeAccent,
    emissive: themeAccent,
    emissiveIntensity: 0.28,
    roughness: 0.55,
  });
  const activeDecors = campState.activeDecorations.slice(0, 6);
  activeDecors.forEach((_, idx) => {
    const a = (idx / Math.max(1, activeDecors.length)) * Math.PI * 2 + 0.35;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.3, 6), woodMat);
    pole.position.set(Math.cos(a) * 5.8, 1.15, Math.sin(a) * 5.8);
    const pennant = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.9, 0.05),
      idx % 2 === 0 ? themeBannerMat : goldMat
    );
    pennant.position.set(Math.cos(a) * 5.8 + 0.32, 1.75, Math.sin(a) * 5.8);
    group.add(pole, pennant);
  });

  return { group, fireFlame, fireLight };
}

export function buildCaravanMerchantModel(
  textures: ProceduralTextureSet,
  accentHex: number
): THREE.Group {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x6b4728,
    roughness: 0.84,
  });
  const canopyMat = new THREE.MeshStandardMaterial({
    color: 0xe7dcc6,
    roughness: 0.78,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.5,
    roughness: 0.42,
  });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xfff0b3,
    emissive: 0xf5b942,
    emissiveIntensity: 1.85,
  });

  // Wagon chassis
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.72, 4.1), woodMat);
  bed.position.y = 1.08;
  bed.castShadow = true;
  bed.receiveShadow = true;
  group.add(bed);

  // Arched canvas cover
  const canopy = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.18, 3.6, 10, 1, false, 0, Math.PI),
    canopyMat
  );
  canopy.rotation.z = Math.PI / 2;
  canopy.rotation.y = Math.PI / 2;
  canopy.position.set(0, 1.48, -0.15);
  canopy.castShadow = true;
  group.add(canopy);

  // Colored Kingdom trade trim stripe
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.24, 3.7), trimMat);
  stripe.position.set(0, 1.28, -0.15);
  group.add(stripe);

  // 4 Wooden wheels
  for (const wx of [-1.22, 1.22]) {
    for (const wz of [-1.25, 1.25]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.18, 12), woodMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.62, wz);
      group.add(wheel);
    }
  }

  // Hanging brass caravan lantern
  const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), lanternMat);
  lantern.position.set(0, 2.35, 1.95);
  group.add(lantern);

  return group;
}

// ============================================================================
// ULTIMATE EXPANSION XIV — INFINITE FRONTIER, WORLD RAIDS, SKY LANDMARKS & 3D RELICS
// ============================================================================

export function buildInfiniteRegionLandmarkModel(
  textures: ProceduralTextureSet,
  kind:
    | 'obsidian_chasm'
    | 'jade_labyrinth'
    | 'sunspire_cliffs'
    | 'drowned_sanctum'
    | 'frostveil_catacombs'
    | 'celestial_aerie',
  accentHex: number
): { group: THREE.Group; beacon: THREE.Mesh; ring: THREE.Mesh } {
  const group = new THREE.Group();
  const darkStone = new THREE.MeshStandardMaterial({
    map: textures.darkBasalt,
    bumpMap: textures.stoneBump,
    bumpScale: 0.1,
    color: kind === 'obsidian_chasm' ? 0x262024 : kind === 'drowned_sanctum' ? 0x2f2d3e : 0x454958,
    roughness: 0.78,
    metalness: 0.12,
  });
  const lightStone = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.08,
    color: kind === 'frostveil_catacombs' ? 0xbae6fd : kind === 'jade_labyrinth' ? 0xcfdcc8 : 0xe8dfd0,
    roughness: 0.56,
    metalness: 0.1,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.45,
    roughness: 0.2,
    metalness: 0.6,
  });

  // Grounded stepped plinth
  const base = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 6.4, 0.9, 10), kind === 'obsidian_chasm' || kind === 'drowned_sanctum' ? darkStone : lightStone);
  base.position.y = 0.45;
  base.receiveShadow = true;
  group.add(base);

  const upperPlinth = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4.4, 0.65, 10), lightStone);
  upperPlinth.position.y = 1.22;
  group.add(upperPlinth);

  // Distinct region silhouette pillars & arches
  const pillarCount = kind === 'celestial_aerie' ? 6 : 4;
  for (let i = 0; i < pillarCount; i++) {
    const a = (i / pillarCount) * Math.PI * 2 + Math.PI / 4;
    const rad = kind === 'jade_labyrinth' ? 4.3 : 3.9;
    const h = kind === 'sunspire_cliffs' ? 7.8 : kind === 'celestial_aerie' ? 8.6 : 6.2;
    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.54, h, 8),
      kind === 'obsidian_chasm' ? darkStone : lightStone
    );
    col.position.set(Math.cos(a) * rad, h * 0.5 + 0.8, Math.sin(a) * rad);
    col.castShadow = true;
    const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), glowMat);
    cap.position.set(Math.cos(a) * rad, h + 1.1, Math.sin(a) * rad);
    group.add(col, cap);
  }

  // Crown arch / orrery ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.24, 10, 28), glowMat);
  ring.rotation.x = kind === 'celestial_aerie' ? Math.PI / 3 : Math.PI / 2;
  ring.position.y = kind === 'sunspire_cliffs' ? 8.1 : 6.8;
  group.add(ring);

  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), glowMat);
  beacon.position.y = 4.2;
  group.add(beacon);

  return { group, beacon, ring };
}

export function buildWorldRaidArenaModel(
  textures: ProceduralTextureSet,
  accentHex: number
): {
  group: THREE.Group;
  structures: THREE.Mesh[];
  centralSeal: THREE.Mesh;
} {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.darkBasalt,
    bumpMap: textures.stoneBump,
    bumpScale: 0.12,
    color: 0x2d2934,
    roughness: 0.72,
    metalness: 0.18,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.35,
    roughness: 0.22,
    metalness: 0.65,
  });

  // Outer monolithic perimeter ring
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(18, 0.55, 8, 36), stoneMat);
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = 0.22;
  group.add(floorRing);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const monolith = new THREE.Mesh(new THREE.BoxGeometry(1.4, 5.4 + (i % 2) * 1.4, 1.1), stoneMat);
    monolith.position.set(Math.cos(a) * 18, 2.7, Math.sin(a) * 18);
    monolith.rotation.y = -a;
    monolith.castShadow = true;
    const band = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.26, 1.22), trimMat);
    band.position.set(Math.cos(a) * 18, 4.1, Math.sin(a) * 18);
    band.rotation.y = -a;
    group.add(monolith, band);
  }

  // Central Covenant Seal dais
  const dais = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 0.5, 12), stoneMat);
  dais.position.y = 0.25;
  const centralSeal = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.18, 8, 24), trimMat);
  centralSeal.rotation.x = Math.PI / 2;
  centralSeal.position.y = 0.62;
  group.add(dais, centralSeal);

  // 3 Interactive Raid Structures (corrupted pylons / ritual altars / protective wards)
  const structures: THREE.Mesh[] = [];
  for (let s = 0; s < 3; s++) {
    const a = (s / 3) * Math.PI * 2 + Math.PI / 6;
    const px = Math.cos(a) * 11.5;
    const pz = Math.sin(a) * 11.5;
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.2, 1.6, 8), stoneMat);
    ped.position.set(px, 0.8, pz);
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.92, 0),
      trimMat.clone()
    );
    crystal.position.set(px, 2.85, pz);
    group.add(ped, crystal);
    structures.push(crystal);
  }

  return { group, structures, centralSeal };
}

export function buildSkyLandmarkModel(accentHex: number): { group: THREE.Group; core: THREE.Mesh } {
  const group = new THREE.Group();
  const marbleMat = new THREE.MeshStandardMaterial({
    color: 0xeee8db,
    roughness: 0.48,
    metalness: 0.14,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.4,
    roughness: 0.22,
    metalness: 0.72,
  });

  const island = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 2.2, 2.8, 10), marbleMat);
  island.position.y = -1.4;
  const arch = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.42, 8, 24, Math.PI), marbleMat);
  arch.position.y = 0.4;
  const halo = new THREE.Mesh(new THREE.TorusGeometry(5.8, 0.16, 8, 32), goldMat);
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 1.6;
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), goldMat);
  core.position.y = 2.6;

  group.add(island, arch, halo, core);
  return { group, core };
}

export function buildRelic3DModel(
  shapeKind: RelicShapeKind,
  primaryHex: number,
  accentHex: number,
  restored: boolean
): THREE.Group {
  const group = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({
    color: restored ? primaryHex : 0x6b6862,
    metalness: restored ? 0.84 : 0.45,
    roughness: restored ? 0.2 : 0.62,
    emissive: restored ? primaryHex : 0x111116,
    emissiveIntensity: restored ? 0.18 : 0.04,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: restored ? accentHex : 0x8f8a80,
    emissive: restored ? accentHex : 0x000000,
    emissiveIntensity: restored ? 0.65 : 0.05,
    metalness: 0.55,
    roughness: 0.18,
  });
  const darkBaseMat = new THREE.MeshStandardMaterial({
    color: 0x262936,
    metalness: 0.35,
    roughness: 0.72,
  });

  if (shapeKind === 'chalice') {
    const pts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.55, 0),
      new THREE.Vector2(0.45, 0.16),
      new THREE.Vector2(0.14, 0.34),
      new THREE.Vector2(0.18, 0.85),
      new THREE.Vector2(0.68, 1.35),
      new THREE.Vector2(0.76, 1.82),
      new THREE.Vector2(0.64, 1.82),
      new THREE.Vector2(0.54, 1.38),
      new THREE.Vector2(0.01, 1.15),
    ];
    const cup = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), metalMat);
    cup.position.y = -0.85;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.05, 10, 28), accentMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.72;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), accentMat);
    gem.position.set(0, 0.08, 0.24);
    group.add(cup, band, gem);
  } else if (shapeKind === 'astrolabe' || shapeKind === 'compass') {
    const outer = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.075, 12, 36), metalMat);
    const mid = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.055, 12, 32), accentMat);
    mid.rotation.y = Math.PI / 3;
    const inner = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 10, 28), metalMat);
    inner.rotation.x = Math.PI / 2.5;
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), accentMat);
    const pointer = new THREE.Mesh(new THREE.ConeGeometry(0.09, 1.3, 6), accentMat);
    pointer.rotation.z = Math.PI / 4;
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.5, 0.25, 14), darkBaseMat);
    stand.position.y = -1.05;
    group.add(outer, mid, inner, core, pointer, stand);
  } else if (shapeKind === 'lantern') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.62, 0.24, 8), darkBaseMat);
    base.position.y = -0.78;
    const top = new THREE.Mesh(new THREE.ConeGeometry(0.64, 0.52, 8), metalMat);
    top.position.y = 0.78;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 8, 20), metalMat);
    handle.position.y = 1.12;
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 1), accentMat);
    group.add(base, top, handle, core);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.35, 6), metalMat);
      bar.position.set(Math.cos(a) * 0.44, 0, Math.sin(a) * 0.44);
      group.add(bar);
    }
  } else if (shapeKind === 'bell') {
    const pts = [
      new THREE.Vector2(0.01, 1.25),
      new THREE.Vector2(0.26, 1.18),
      new THREE.Vector2(0.42, 0.8),
      new THREE.Vector2(0.55, 0.35),
      new THREE.Vector2(0.76, 0),
      new THREE.Vector2(0.66, 0),
      new THREE.Vector2(0.46, 0.36),
      new THREE.Vector2(0.01, 1.05),
    ];
    const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), metalMat);
    body.position.y = -0.58;
    const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), accentMat);
    clapper.position.y = -0.62;
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 8, 20), accentMat);
    loop.position.y = 0.78;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.71, 0.045, 8, 28), accentMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.56;
    group.add(body, clapper, loop, rim);
  } else if (shapeKind === 'diadem') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.09, 10, 32), metalMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = -0.15;
    group.add(band);
    for (let i = 0; i < 5; i++) {
      const a = ((i - 2) / 5) * Math.PI * 0.9;
      const h = i === 2 ? 0.75 : i === 1 || i === 3 ? 0.56 : 0.4;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(0.16, h, 4), metalMat);
      peak.position.set(Math.sin(a) * 0.84, h * 0.5 - 0.12, Math.cos(a) * 0.84);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), accentMat);
      gem.position.set(Math.sin(a) * 0.88, h * 0.45 - 0.05, Math.cos(a) * 0.88);
      group.add(peak, gem);
    }
  } else if (shapeKind === 'anvil') {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.34, 0.72), darkBaseMat);
    foot.position.y = -0.52;
    const waist = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.44, 0.48), metalMat);
    waist.position.y = -0.12;
    const face = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.34, 0.62), metalMat);
    face.position.y = 0.28;
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.72, 10), metalMat);
    horn.rotation.z = -Math.PI / 2;
    horn.position.set(0.95, 0.28, 0);
    const inlay = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.06, 0.66), accentMat);
    inlay.position.y = 0.28;
    group.add(foot, waist, face, horn, inlay);
  } else if (shapeKind === 'scepter') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 1.95, 12), darkBaseMat);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.28, 12), metalMat);
    collar.position.y = 0.65;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.05, 10, 24), metalMat);
    halo.position.y = 1.05;
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), accentMat);
    crystal.position.y = 1.05;
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), metalMat);
    pommel.position.y = -0.98;
    group.add(shaft, collar, halo, crystal, pommel);
    group.rotation.z = -0.28;
  } else if (shapeKind === 'tablet' || shapeKind === 'runestone') {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.48, 0.24), darkBaseMat);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.58, 0.14), metalMat);
    const runeTop = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.04, 8, 20), accentMat);
    runeTop.position.set(0, 0.3, 0.13);
    const runeMid = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), accentMat);
    runeMid.position.set(0, -0.18, 0.14);
    const runeBar = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.05), accentMat);
    runeBar.position.set(0, -0.5, 0.14);
    group.add(slab, frame, runeTop, runeMid, runeBar);
  } else if (shapeKind === 'eclipse_mirror') {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.09, 12, 32), metalMat);
    rim.position.y = 0.28;
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 0.07, 28),
      new THREE.MeshStandardMaterial({
        color: restored ? accentHex : 0x3b3848,
        metalness: 0.92,
        roughness: 0.08,
      })
    );
    glass.rotation.x = Math.PI / 2;
    glass.position.y = 0.28;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.85, 10), metalMat);
    handle.position.y = -0.82;
    const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), accentMat);
    pommel.position.y = -1.26;
    group.add(rim, glass, handle, pommel);
  } else if (shapeKind === 'crown_fragment') {
    const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.11, 12, 32), metalMat);
    circlet.rotation.x = Math.PI / 2;
    circlet.position.y = -0.18;
    group.add(circlet);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 8, 16, Math.PI), metalMat);
      arch.position.set(Math.cos(a) * 0.82, 0.02, Math.sin(a) * 0.82);
      arch.rotation.y = -a + Math.PI / 2;
      const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), accentMat);
      flame.position.set(Math.cos(a) * 0.82, 0.34, Math.sin(a) * 0.82);
      group.add(arch, flame);
    }
  } else if (shapeKind === 'dragon_crest') {
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.52, 0.16, 6), darkBaseMat);
    shield.rotation.x = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.06, 10, 24), metalMat);
    const wingL = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.05, 4), metalMat);
    wingL.position.set(-0.62, 0.16, 0.06);
    wingL.rotation.z = 0.65;
    const wingR = wingL.clone();
    wingR.position.x = 0.62;
    wingR.rotation.z = -0.65;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), accentMat);
    gem.position.z = 0.14;
    group.add(shield, rim, wingL, wingR, gem);
  } else if (shapeKind === 'royal_seal') {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.86, 0.22, 24), metalMat);
    disc.rotation.x = Math.PI / 2;
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.055, 10, 28), accentMat);
    innerRing.position.z = 0.11;
    const boss = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), accentMat);
    boss.position.z = 0.16;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.56, 12), darkBaseMat);
    grip.rotation.x = Math.PI / 2;
    grip.position.z = -0.35;
    group.add(disc, innerRing, boss, grip);
  } else if (shapeKind === 'covenant_prism') {
    const crystal = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.58, 1.45, 5), accentMat);
    crystal.position.y = 0.22;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.68, 0.34, 5), metalMat);
    base.position.y = -0.66;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.05, 10, 28), metalMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -0.22;
    group.add(crystal, base, halo);
  } else if (shapeKind === 'star_chronicle') {
    const cover = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.42, 0.24), darkBaseMat);
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.44, 10), metalMat);
    spine.position.x = -0.55;
    const claspA = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.28), metalMat);
    claspA.position.set(0.54, 0.36, 0);
    const claspB = claspA.clone();
    claspB.position.y = -0.36;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), accentMat);
    star.position.z = 0.14;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 8, 24), metalMat);
    ring.position.z = 0.13;
    group.add(cover, spine, claspA, claspB, star, ring);
  } else if (shapeKind === 'obsidian_key') {
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 10, 24), darkBaseMat);
    bow.position.y = 0.62;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), accentMat);
    gem.position.y = 0.62;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 1.32, 10), metalMat);
    shaft.position.y = -0.38;
    const tooth1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.09), metalMat);
    tooth1.position.set(0.2, -0.78, 0);
    const tooth2 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.09), accentMat);
    tooth2.position.set(0.16, -0.56, 0);
    group.add(bow, gem, shaft, tooth1, tooth2);
  } else if (shapeKind === 'silver_lyre') {
    const soundbox = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.42, 0.26), darkBaseMat);
    soundbox.position.y = -0.66;
    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.32, 10), metalMat);
    armL.position.set(-0.44, 0.12, 0);
    armL.rotation.z = 0.18;
    const armR = armL.clone();
    armR.position.x = 0.44;
    armR.rotation.z = -0.18;
    const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.15, 10), metalMat);
    crossbar.rotation.z = Math.PI / 2;
    crossbar.position.y = 0.72;
    group.add(soundbox, armL, armR, crossbar);
    for (let i = -2; i <= 2; i++) {
      const str = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.16, 6), accentMat);
      str.position.set(i * 0.13, 0.12, 0);
      group.add(str);
    }
  } else if (shapeKind === 'frost_banner') {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.9, 10), metalMat);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.12, 10), metalMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.y = 0.74;
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.94, 1.24, 0.06), darkBaseMat);
    cloth.position.y = 0.08;
    const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), accentMat);
    emblem.position.set(0, 0.18, 0.06);
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 4), accentMat);
    finial.position.y = 1.06;
    group.add(pole, bar, cloth, emblem, finial);
  } else if (shapeKind === 'ember_urn') {
    const pts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.46, 0),
      new THREE.Vector2(0.68, 0.48),
      new THREE.Vector2(0.62, 1.05),
      new THREE.Vector2(0.36, 1.34),
      new THREE.Vector2(0.48, 1.56),
      new THREE.Vector2(0.01, 1.62),
    ];
    const vessel = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), darkBaseMat);
    vessel.position.y = -0.82;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.06, 10, 28), metalMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = -0.05;
    const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), accentMat);
    flame.position.y = 0.96;
    group.add(vessel, band, flame);
  } else if (shapeKind === 'sovereign_orb') {
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 18), metalMat);
    const eqRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.055, 10, 32), accentMat);
    eqRing.rotation.x = Math.PI / 2;
    const merRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.045, 10, 32), accentMat);
    const crownTop = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), accentMat);
    crownTop.position.y = 0.96;
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 0.28, 12), darkBaseMat);
    stand.position.y = -0.96;
    group.add(sphere, eqRing, merRing, crownTop, stand);
  } else {
    // sun_seal, signet, emerald_seed, heartstone — multi-faceted crest & halo
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, shapeKind === 'heartstone' ? 1 : 0), accentMat);
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.075, 12, 32), metalMat);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.05, 10, 28), metalMat);
    ringB.rotation.y = Math.PI / 2;
    group.add(core, ringA, ringB);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 4), metalMat);
      petal.position.set(Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0);
      petal.rotation.z = a - Math.PI / 2;
      group.add(petal);
    }
  }

  return group;
}

// ============================================================================
// EXPANSION XV — ANCIENT CIVILIZATIONS, DRAGON SANCTUARIES, REGIONAL PROJECTS
// & HALL OF MEMORIES 3D BUILDERS
// ============================================================================

export function buildAncientCivilizationModel(
  textures: ProceduralTextureSet,
  regionId: AncientCivRegionId,
  accentHex: number
): { group: THREE.Group; orb: THREE.Mesh; ring: THREE.Mesh } {
  const group = new THREE.Group();
  const isDark = regionId === 'civ_umbral_dynasty' || regionId === 'civ_draconic_sanctum';
  const stoneMat = new THREE.MeshStandardMaterial({
    map: isDark ? textures.darkBasalt : textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.12,
    color:
      regionId === 'civ_solari_citadel'
        ? 0xf0e6d2
        : regionId === 'civ_sylvan_archives'
        ? 0xd9eee7
        : regionId === 'civ_ironcrown_vaults'
        ? 0xc8dce8
        : isDark
        ? 0x2d2938
        : 0xe3dcd0,
    roughness: 0.58,
    metalness: 0.16,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.45,
    metalness: 0.65,
    roughness: 0.22,
  });

  // Stepped ancient sovereign terrace
  const lowerDais = new THREE.Mesh(new THREE.CylinderGeometry(7.6, 8.8, 0.9, 12), stoneMat);
  lowerDais.position.y = 0.45;
  lowerDais.receiveShadow = true;
  lowerDais.castShadow = true;
  const upperDais = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.9, 0.7, 12), stoneMat);
  upperDais.position.y = 1.25;
  upperDais.receiveShadow = true;
  group.add(lowerDais, upperDais);

  // Six fluted ancient colonnade pillars
  const colHeight = regionId === 'civ_draconic_sanctum' ? 7.8 : 6.4;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.6, colHeight, 8),
      stoneMat
    );
    col.position.set(Math.cos(a) * 6.4, colHeight * 0.5 + 0.85, Math.sin(a) * 6.4);
    col.castShadow = true;
    const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), trimMat);
    cap.position.set(Math.cos(a) * 6.4, colHeight + 1.2, Math.sin(a) * 6.4);
    group.add(col, cap);
  }

  // Crown ring arch overhead
  const crownArch = new THREE.Mesh(new THREE.TorusGeometry(6.4, 0.34, 8, 32), stoneMat);
  crownArch.rotation.x = Math.PI / 2;
  crownArch.position.y = colHeight + 0.85;
  group.add(crownArch);

  // Centerpiece orb & rotating Meridian ring
  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), trimMat);
  orb.position.y = 3.8;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.12, 8, 28), trimMat);
  ring.position.y = 3.8;
  const light = new THREE.PointLight(accentHex, 4.4, 28);
  light.position.y = 4.2;
  group.add(orb, ring, light);

  return { group, orb, ring };
}

export function buildDragonSanctuaryModel(
  textures: ProceduralTextureSet,
  accentHex: number
): { group: THREE.Group; crystal: THREE.Mesh; ring: THREE.Mesh } {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.darkBasalt,
    bumpMap: textures.stoneBump,
    bumpScale: 0.1,
    color: 0x383444,
    roughness: 0.62,
    metalness: 0.25,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.7,
    roughness: 0.2,
    metalness: 0.5,
  });

  const perch = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 5.4, 1.1, 10), stoneMat);
  perch.position.y = 0.55;
  perch.receiveShadow = true;
  group.add(perch);

  // Twin curved dragon-wing stone fins
  for (const sx of [-3.4, 3.4]) {
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.95, 5.8, 5), stoneMat);
    fin.position.set(sx, 3.4, -0.5);
    fin.rotation.z = sx < 0 ? 0.28 : -0.28;
    fin.castShadow = true;
    group.add(fin);
  }

  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.82, 0), glowMat);
  crystal.position.y = 3.1;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.1, 8, 26), glowMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 1.65;
  const light = new THREE.PointLight(accentHex, 4.0, 24);
  light.position.y = 3.2;
  group.add(crystal, ring, light);

  return { group, crystal, ring };
}

export function buildRegionalDevelopmentModel(
  textures: ProceduralTextureSet,
  structureKind: 'road' | 'bridge' | 'watchtower' | 'plaza' | 'landmark',
  accentHex: number
): THREE.Group {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.08,
    color: 0xe2dcd0,
    roughness: 0.62,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    map: textures.cottageTimber,
    color: 0x6f4a2e,
    roughness: 0.82,
  });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.85,
    roughness: 0.22,
  });

  if (structureKind === 'road') {
    const pave = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.28, 12), stoneMat);
    pave.position.y = 0.14;
    pave.receiveShadow = true;
    group.add(pave);
    for (const pz of [-4.5, 4.5]) {
      for (const px of [-2.3, 2.3]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 3.2, 8), stoneMat);
        post.position.set(px, 1.6, pz);
        const lamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), lanternMat);
        lamp.position.set(px, 3.45, pz);
        group.add(post, lamp);
      }
    }
  } else if (structureKind === 'bridge') {
    const span = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.45, 13.5), woodMat);
    span.position.y = 1.25;
    span.castShadow = true;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.32, 8, 22, Math.PI), stoneMat);
    arch.rotation.y = Math.PI / 2;
    arch.position.y = 0.2;
    group.add(span, arch);
    for (const pz of [-5.2, 0, 5.2]) {
      const lamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), lanternMat);
      lamp.position.set(1.9, 2.8, pz);
      const lamp2 = lamp.clone();
      lamp2.position.x = -1.9;
      group.add(lamp, lamp2);
    }
  } else if (structureKind === 'watchtower') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.9, 6.8, 8), stoneMat);
    base.position.y = 3.4;
    base.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.9, 2.4, 8), woodMat);
    roof.position.y = 8.0;
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), lanternMat);
    beacon.position.y = 9.7;
    const light = new THREE.PointLight(accentHex, 4.8, 32);
    light.position.y = 9.8;
    group.add(base, roof, beacon, light);
  } else if (structureKind === 'plaza') {
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.4, 0.45, 12), stoneMat);
    floor.position.y = 0.22;
    floor.receiveShadow = true;
    const fountain = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.3, 1.4, 10), stoneMat);
    fountain.position.y = 1.1;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.55, 3.8, 8), stoneMat);
    spire.position.y = 3.2;
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), lanternMat);
    orb.position.y = 5.5;
    group.add(floor, fountain, spire, orb);
  } else {
    // landmark obelisk & five-flame crown ring
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 5.4, 0.8, 10), stoneMat);
    plinth.position.y = 0.4;
    const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 1.25, 8.2, 4), stoneMat);
    obelisk.position.y = 4.9;
    obelisk.castShadow = true;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.14, 8, 28), lanternMat);
    halo.position.y = 6.8;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), lanternMat);
    star.position.y = 9.6;
    const light = new THREE.PointLight(accentHex, 5.2, 34);
    light.position.y = 9.2;
    group.add(plinth, obelisk, halo, star, light);
  }

  return group;
}

export function buildHallOfMemoriesModel(
  textures: ProceduralTextureSet,
  hasHall: boolean,
  hasFermixSanctuary: boolean,
  displayedRelicCount: number
): THREE.Group {
  const group = new THREE.Group();
  const marbleMat = new THREE.MeshStandardMaterial({
    map: textures.whiteStone,
    color: 0xf1ece1,
    roughness: 0.52,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5b942,
    emissive: 0xd97706,
    emissiveIntensity: 0.65,
    metalness: 0.82,
    roughness: 0.22,
  });
  const emberMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 1.5,
  });

  if (hasHall) {
    const pavilion = new THREE.Group();
    pavilion.position.set(7.5, 0, -4.5);
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 0.45, 10), marbleMat);
    floor.position.y = 0.22;
    pavilion.add(floor);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 4.0, 8), marbleMat);
      col.position.set(Math.cos(a) * 3.1, 2.2, Math.sin(a) * 3.1);
      pavilion.add(col);
    }
    const roofRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.2, 8, 24), goldMat);
    roofRing.rotation.x = Math.PI / 2;
    roofRing.position.y = 4.25;
    pavilion.add(roofRing);

    const pedCount = Math.min(6, Math.max(1, displayedRelicCount));
    for (let p = 0; p < pedCount; p++) {
      const a = (p / Math.max(1, pedCount)) * Math.PI * 2;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 1.05, 8), marbleMat);
      ped.position.set(Math.cos(a) * 1.75, 0.95, Math.sin(a) * 1.75);
      const relicGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
      relicGem.position.set(Math.cos(a) * 1.75, 1.78, Math.sin(a) * 1.75);
      pavilion.add(ped, relicGem);
    }
    group.add(pavilion);
  }

  if (hasFermixSanctuary) {
    const roost = new THREE.Group();
    roost.position.set(-7.5, 0, -5.2);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.9, 0.5, 10), marbleMat);
    pad.position.y = 0.25;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.22, 8, 22, Math.PI), marbleMat);
    arch.position.y = 0.6;
    const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), emberMat);
    flame.position.y = 3.55;
    roost.add(pad, arch, flame);
    group.add(roost);
  }

  return group;
}



