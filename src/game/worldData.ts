import {
  CovenantSanctuaryDef,
  DragonSpeciesDef,
  KingdomId,
  KingdomInfo,
  Landmark,
  QuestBoardDef,
  RelicDef,
  Vec2,
} from './types';

export const WORLD_HALF_SIZE = 280; // 560 x 560 seamless open world

export const KINGDOMS: Record<KingdomId, KingdomInfo> = {
  aurevian: {
    id: 'aurevian',
    name: 'Aurevian',
    subtitle: 'Kingdom of White Stone & Golden Rivers',
    description:
      'Heartland of Eldoria, crowned by the white-stone citadel of King Vaelthar, lush river valleys, Ashbourne, battlefields, and Briar Glen.',
    center: { x: 0, z: 35 },
    radius: 115,
    fogColor: 0x8ea4b8,
    skyTint: 0xd9c7a6,
    accentHex: '#D4A359',
    defaultWeather: 'clear',
    flameName: 'Flame of Sovereignty',
    flamePrinciple: 'Justice tempered by restraint',
    flameColor: 0xf5b942,
    flamePos: { x: 0, z: -22 },
  },
  silverwyn: {
    id: 'silverwyn',
    name: 'Silverwyn',
    subtitle: 'The Ancient Enchanted Forest',
    description:
      'An ageless woodland of luminous silver-barked trees, magical waterfalls, moonlit lakes, and hidden sanctuaries watched over by Seraphina Vey.',
    center: { x: -135, z: 25 },
    radius: 105,
    fogColor: 0x3b585c,
    skyTint: 0x7cb8b0,
    accentHex: '#5CC9B3',
    defaultWeather: 'spores',
    flameName: 'Flame of Balance',
    flamePrinciple: 'Harmony among all living kin',
    flameColor: 0x4be3b8,
    flamePos: { x: -155, z: 10 },
  },
  ebonreach: {
    id: 'ebonreach',
    name: 'Ebonreach',
    subtitle: 'Black Marshes & Dark Rivers',
    description:
      'A haunted expanse of dark forests, black rivers, sunken obsidian ruins, and underground vaults where the Army of the Dead gathers.',
    center: { x: 138, z: 45 },
    radius: 105,
    fogColor: 0x26293a,
    skyTint: 0x5c5b7d,
    accentHex: '#8E7CE8',
    defaultWeather: 'rain',
    flameName: 'Flame of Memory',
    flamePrinciple: 'Truth that outlives shadow',
    flameColor: 0x9b72ff,
    flamePos: { x: 162, z: 35 },
  },
  thornhelm: {
    id: 'thornhelm',
    name: 'Thornhelm',
    subtitle: 'Frozen Peaks of the Northern Giants',
    description:
      'Towering snowbound summits, frozen lakes, icy caves, and giant fortresses carved by the northern giants.',
    center: { x: -72, z: -148 },
    radius: 112,
    fogColor: 0x89a6bd,
    skyTint: 0xc2def0,
    accentHex: '#7CC6F2',
    defaultWeather: 'snow',
    flameName: 'Flame of Endurance',
    flamePrinciple: 'Strength pledged to protect',
    flameColor: 0x6fd4ff,
    flamePos: { x: -90, z: -170 },
  },
  drakemoor: {
    id: 'drakemoor',
    name: 'Drakemoor',
    subtitle: 'Volcanic Caldera of the Dragons',
    description:
      'Jagged basalt spires, lava caves, and molten rivers encircling the ancestral dragon sanctuaries where Fermix keeps his vigil.',
    center: { x: 118, z: -138 },
    radius: 112,
    fogColor: 0x4a2924,
    skyTint: 0xd96b38,
    accentHex: '#E86A33',
    defaultWeather: 'ash',
    flameName: 'Flame of Rebirth',
    flamePrinciple: 'Freedom forged through ash',
    flameColor: 0xff5a26,
    flamePos: { x: 138, z: -158 },
  },
};

export const KINGDOM_LIST: KingdomInfo[] = Object.values(KINGDOMS);

export const DRAGON_SPECIES: DragonSpeciesDef[] = [
  {
    id: 'fermix',
    name: 'Fermix',
    title: 'Ancient Guardian of Golden Eyes',
    kingdom: 'drakemoor',
    scaleColor: 0x151720,
    bellyColor: 0x2a2520,
    membraneColor: 0x1e1918,
    eyeColor: 0xffc83b,
    fireColor: 0xffaa2b,
    speedRating: 92,
    firePower: 96,
    armorRating: 90,
    specialName: 'Black Flame Cataclysm',
    specialDesc: 'Unleashes a sweeping obsidian-gold shockwave that scorches all nearby enemies.',
    description:
      'Jacky Gleeful’s fated dragon companion. Gigantic, obsidian-scaled, with glowing golden eyes and sacred black fire.',
    roostPos: { x: -4, z: 120 }, // Perched right beside Briar Glen so players can fly immediately!
    unlockedByDefault: true,
  },
  {
    id: 'sylvawing',
    name: 'Sylvawing',
    title: 'Emerald Warden of Silverwyn',
    kingdom: 'silverwyn',
    scaleColor: 0x1e4f47,
    bellyColor: 0x74b5a4,
    membraneColor: 0x265e55,
    eyeColor: 0x6ff5d2,
    fireColor: 0x4be3b8,
    speedRating: 98,
    firePower: 82,
    armorRating: 78,
    specialName: 'Emerald Gale',
    specialDesc: 'A luminous forest tempest that restores vitality while hurling foes backward.',
    description:
      'An agile, silver-emerald dragon nesting beside Silverwyn’s Enchanted Waterfall.',
    roostPos: { x: -162, z: 66 },
  },
  {
    id: 'glacieron',
    name: 'Glacieron',
    title: 'Frost Sovereign of Thornhelm',
    kingdom: 'thornhelm',
    scaleColor: 0x89a9bf,
    bellyColor: 0xdbeaf5,
    membraneColor: 0x4e7491,
    eyeColor: 0x7dd3fc,
    fireColor: 0x7dd3fc,
    speedRating: 82,
    firePower: 90,
    armorRating: 98,
    specialName: 'Glacial Tempest',
    specialDesc: 'Crystalline frost storm that slows and shatters armored foes across a wide radius.',
    description:
      'An armored ice dragon guarding the frozen lake and glacial caverns of northern Thornhelm.',
    roostPos: { x: -124, z: -162 },
  },
  {
    id: 'pyreborn',
    name: 'Pyreborn',
    title: 'Caldera Sovereign of Drakemoor',
    kingdom: 'drakemoor',
    scaleColor: 0x5c1a16,
    bellyColor: 0x8f341b,
    membraneColor: 0x3b1210,
    eyeColor: 0xff6b2b,
    fireColor: 0xff451a,
    speedRating: 96,
    firePower: 100,
    armorRating: 86,
    specialName: 'Magma Meteor',
    specialDesc: 'Rains incandescent volcanic meteors onto ground armies and enemy wyrms.',
    description:
      'A volcanic dragon born in Drakemoor’s deepest magma cave, sworn to those who master the caldera.',
    roostPos: { x: 164, z: -142 },
  },
];

export const LANDMARKS: Landmark[] = [
  {
    id: 'briar_glen',
    name: 'Briar Glen',
    kingdom: 'aurevian',
    pos: { x: -18, z: 112 },
    description: 'Jacky Gleeful’s hillside village with a warm resting hearth and Fermix’s landing ridge.',
    type: 'village',
    fastTravel: true,
  },
  {
    id: 'ashbourne',
    name: 'Village of Ashbourne',
    kingdom: 'aurevian',
    pos: { x: 24, z: 66 },
    description: 'Crossroads town with merchant Bram the Wayfarer, Zevurika, and royal rumors.',
    type: 'village',
    fastTravel: true,
  },
  {
    id: 'aurevian_citadel',
    name: 'Aurevian Royal Citadel',
    kingdom: 'aurevian',
    pos: { x: 0, z: -12 },
    description: 'King Vaelthar’s white-stone castle with grand courtyard and enterable throne hall.',
    type: 'castle',
    fastTravel: true,
  },
  {
    id: 'hidden_prison',
    name: 'The King’s Hidden Prison',
    kingdom: 'aurevian',
    pos: { x: -46, z: -38 },
    description: 'Iron-gated subterranean vault carved into Aurevian’s northern cliffs.',
    type: 'prison',
    fastTravel: true,
  },
  {
    id: 'silverwyn_sanctuary',
    name: 'Sanctuary of Silverwyn',
    kingdom: 'silverwyn',
    pos: { x: -132, z: 32 },
    description: 'Seraphina Vey’s moonlit archive beside the enchanted lake.',
    type: 'sanctuary',
    fastTravel: true,
  },
  {
    id: 'silverwyn_waterfall',
    name: 'Whispering Falls',
    kingdom: 'silverwyn',
    pos: { x: -162, z: 66 },
    description: 'Luminous enchanted waterfall where the emerald dragon Sylvawing nests.',
    type: 'waterfall',
    fastTravel: true,
  },
  {
    id: 'ebonreach_marshes',
    name: 'Ebonreach Black Marshes',
    kingdom: 'ebonreach',
    pos: { x: 132, z: 58 },
    description: 'Mist-choked dark waters and sunken ruins overrun by undead legions.',
    type: 'ruin',
    fastTravel: true,
  },
  {
    id: 'ebonreach_crypt',
    name: 'Vault of Drowned Kings',
    kingdom: 'ebonreach',
    pos: { x: 170, z: 86 },
    description: 'Hidden underground dungeon beneath Ebonreach’s twisted deadwood.',
    type: 'cave',
    fastTravel: true,
  },
  {
    id: 'mountain_forgotten',
    name: 'Mountain of the Forgotten',
    kingdom: 'thornhelm',
    pos: { x: -24, z: -118 },
    description: 'Ancient cliffside steps where Eryndor guards the dragon chronicles.',
    type: 'ruin',
    fastTravel: true,
  },
  {
    id: 'gorthak_hall',
    name: 'Gorthak’s Hall of Stone',
    kingdom: 'thornhelm',
    pos: { x: -86, z: -150 },
    description: 'Monolithic northern fortress of the frost giants overlooking the frozen lake.',
    type: 'hall',
    fastTravel: true,
  },
  {
    id: 'thornhelm_ice_cave',
    name: 'Glacier Cavern',
    kingdom: 'thornhelm',
    pos: { x: -124, z: -162 },
    description: 'Crystalline icy cave overlooking Glacieron’s northern roost.',
    type: 'cave',
    fastTravel: true,
  },
  {
    id: 'fermix_aerie',
    name: 'Fermix’s Volcanic Aerie',
    kingdom: 'drakemoor',
    pos: { x: 112, z: -130 },
    description: 'Obsidian peak overlooking Drakemoor’s glowing magma caldera.',
    type: 'aerie',
    fastTravel: true,
  },
  {
    id: 'royal_bridge',
    name: 'Aurevian Royal Bridge',
    kingdom: 'aurevian',
    pos: { x: -58, z: 66 },
    description: 'Grand arched white-stone crossing over the Silver River with royal lanterns, riverboats, and scenic viewpoints.',
    type: 'bridge',
    fastTravel: true,
  },
  {
    id: 'royal_market',
    name: 'Aurevian Royal Marketplace',
    kingdom: 'aurevian',
    pos: { x: 18, z: 24 },
    description: 'Bustling merchant plaza south of the Citadel featuring Torin’s Royal Forge, cloth stalls, and travellers.',
    type: 'market',
    fastTravel: true,
  },
  {
    id: 'covenant_vault',
    name: 'Sealed Covenant Vault',
    kingdom: 'aurevian',
    pos: { x: -24, z: -98 },
    description: 'Ancient subterranean passage guarded by Covenant seals that answer only to the sword Aetherion.',
    type: 'sanctuary',
    fastTravel: true,
  },
  {
    id: 'silverwyn_glade',
    name: 'Moonlit Firefly Glade',
    kingdom: 'silverwyn',
    pos: { x: -144, z: 62 },
    description: 'Bioluminescent lakeside shore and underwater covenant ruin shimmering beneath Moonlit Lake.',
    type: 'sanctuary',
    fastTravel: true,
  },
  {
    id: 'ebonreach_hamlet',
    name: 'Hollowreed Marsh Hamlet',
    kingdom: 'ebonreach',
    pos: { x: 108, z: 76 },
    description: 'Mist-shrouded abandoned village along Ebonreach’s black water channels.',
    type: 'village',
    fastTravel: true,
  },
  {
    id: 'thornhelm_mines',
    name: 'Frostvein Ancient Mines',
    kingdom: 'thornhelm',
    pos: { x: -58, z: -124 },
    description: 'Carved northern glacier shafts where giants once forged Covenant iron.',
    type: 'cave',
    fastTravel: true,
  },
  {
    id: 'drakemoor_fortress',
    name: 'Obsidian Watch Fortress',
    kingdom: 'drakemoor',
    pos: { x: 86, z: -96 },
    description: 'Abandoned volcanic watchtower guarding Drakemoor’s dragon nesting routes.',
    type: 'ruin',
    fastTravel: true,
  },
  {
    id: 'drakemoor_lava_cave',
    name: 'Cinderheart Lava Cave',
    kingdom: 'drakemoor',
    pos: { x: 164, z: -142 },
    description: 'Molten basalt cavern housing ancient dragon treasures and Pyreborn’s roost.',
    type: 'cave',
    fastTravel: true,
  },
];

export const COVENANT_SANCTUARIES: CovenantSanctuaryDef[] = [
  {
    id: 'sanc_aurevian',
    kingdom: 'aurevian',
    name: 'Sanctuary of Restraint',
    pos: { x: -34, z: 16 },
    puzzleHint: 'Attune Aetherion at the Golden Pillar to harmonize Sovereignty without domination.',
    covenantRevelation: '“A crown exists to shelter the realm, never to cage the flame that lights it.”',
    rewardXp: 140,
    rewardGold: 110,
  },
  {
    id: 'sanc_silverwyn',
    kingdom: 'silverwyn',
    name: 'Sanctuary of Living Boughs',
    pos: { x: -152, z: -12 },
    puzzleHint: 'Resonate with Aetherion amidst the luminous willow arches of Silverwyn.',
    covenantRevelation: '“Balance is not silence; it is every voice breathing free in the same wood.”',
    rewardXp: 155,
    rewardGold: 125,
  },
  {
    id: 'sanc_ebonreach',
    kingdom: 'ebonreach',
    name: 'Sanctuary of Unforgotten Truth',
    pos: { x: 154, z: 10 },
    puzzleHint: 'Illuminate the dark marsh obelisk with Aetherion to quiet restless echoes.',
    covenantRevelation: '“Memory honors the fallen only when the living refuse to repeat their tyranny.”',
    rewardXp: 170,
    rewardGold: 140,
  },
  {
    id: 'sanc_thornhelm',
    kingdom: 'thornhelm',
    name: 'Sanctuary of the Unbroken Oath',
    pos: { x: -58, z: -168 },
    puzzleHint: 'Strike the glacial oath-stone with Aetherion to renew the pact with the giants.',
    covenantRevelation: '“True strength kneels freely to protect; it never bends to fear.”',
    rewardXp: 185,
    rewardGold: 155,
  },
  {
    id: 'sanc_drakemoor',
    kingdom: 'drakemoor',
    name: 'Sanctuary of Free Ash',
    pos: { x: 118, z: -168 },
    puzzleHint: 'Channel Aetherion over the obsidian hearth to honor the dragons’ willing flight.',
    covenantRevelation: '“No rider owns a dragon; fire and wing fly together only by consent.”',
    rewardXp: 210,
    rewardGold: 180,
  },
];

export const QUEST_BOARDS: QuestBoardDef[] = [
  { id: 'board_briar', name: 'Briar Glen Notice Board', kingdom: 'aurevian', pos: { x: -14, z: 108 } },
  { id: 'board_market', name: 'Aurevian Market Contract Board', kingdom: 'aurevian', pos: { x: 20, z: 26 } },
  { id: 'board_silverwyn', name: 'Silverwyn Sanctuary Chronicle Board', kingdom: 'silverwyn', pos: { x: -128, z: 34 } },
  { id: 'board_thornhelm', name: 'Thornhelm Giant Hall Board', kingdom: 'thornhelm', pos: { x: -82, z: -146 } },
];

export const RESTING_HEARTHS: Array<{ id: string; name: string; pos: Vec2 }> = [
  { id: 'hearth_briar', name: 'Briar Glen Hearth', pos: { x: -18, z: 112 } },
  { id: 'hearth_ashbourne', name: 'Ashbourne Tavern Fire', pos: { x: 24, z: 62 } },
  { id: 'hearth_silverwyn', name: 'Silverwyn Sanctuary Lantern', pos: { x: -126, z: 36 } },
  { id: 'hearth_thornhelm', name: 'Thornhelm Giant Brazier', pos: { x: -82, z: -142 } },
  { id: 'hearth_drakemoor', name: 'Drakemoor Watchfire', pos: { x: 104, z: -126 } },
];

export const ANCIENT_MECHANISMS: Array<{
  id: string;
  name: string;
  kingdom: KingdomId;
  pos: Vec2;
  rewardGold: number;
  rewardXp: number;
}> = [
  { id: 'mech_aurevian', name: 'Covenant Dial of Aurevian', kingdom: 'aurevian', pos: { x: 46, z: 32 }, rewardGold: 85, rewardXp: 65 },
  { id: 'mech_silverwyn', name: 'Moonstone Seal of Silverwyn', kingdom: 'silverwyn', pos: { x: -150, z: 42 }, rewardGold: 110, rewardXp: 80 },
  { id: 'mech_ebonreach', name: 'Obsidian Obelisk of Ebonreach', kingdom: 'ebonreach', pos: { x: 168, z: 82 }, rewardGold: 130, rewardXp: 95 },
  { id: 'mech_thornhelm', name: 'Frost Runestone of Thornhelm', kingdom: 'thornhelm', pos: { x: -116, z: -156 }, rewardGold: 145, rewardXp: 105 },
  { id: 'mech_drakemoor', name: 'Caldera Seal of Drakemoor', kingdom: 'drakemoor', pos: { x: 158, z: -138 }, rewardGold: 160, rewardXp: 120 },
];

export const RELICS: RelicDef[] = [
  {
    id: 'relic_briar_locket',
    name: 'Guardian’s Hearth Locket',
    kingdom: 'aurevian',
    pos: { x: -34, z: 122 },
    lore: 'An heirloom bearing the sigil of Jacky’s ancestors who once tended the Covenant.',
    bonusText: '+10 Max Vitality · +60 Gold',
    goldValue: 60,
  },
  {
    id: 'relic_royal_seal',
    name: 'Broken Seal of Theron',
    kingdom: 'aurevian',
    pos: { x: 42, z: 14 },
    lore: 'Lord Theron’s shattered signet discarded after Vaelthar’s coup.',
    bonusText: '+8 Magic Energy · +75 Gold',
    goldValue: 75,
  },
  {
    id: 'relic_silver_leaf',
    name: 'Silverwyn Covenant Leaf',
    kingdom: 'silverwyn',
    pos: { x: -110, z: 68 },
    lore: 'A crystallised leaf that hums softly when held near Aetherion.',
    bonusText: '+10 Max Stamina · +80 Gold',
    goldValue: 80,
  },
  {
    id: 'relic_moon_chalice',
    name: 'Chalice of the Moonlit Lake',
    kingdom: 'silverwyn',
    pos: { x: -170, z: -18 },
    lore: 'Used by the five first kings to swear the oath of peace with dragons and giants.',
    bonusText: '+10 Magic Energy · +95 Gold',
    goldValue: 95,
  },
  {
    id: 'relic_drowned_crown',
    name: 'Crown of the Drowned Marshal',
    kingdom: 'ebonreach',
    pos: { x: 118, z: 95 },
    lore: 'Salvaged from Ebonreach’s black river, etched with cautionary wards.',
    bonusText: '+5 Blade Power · +110 Gold',
    goldValue: 110,
  },
  {
    id: 'relic_shadow_lantern',
    name: 'Obsidian Marsh Lantern',
    kingdom: 'ebonreach',
    pos: { x: 174, z: -4 },
    lore: 'Burns with cold violet fire that reveals concealed spirit paths.',
    bonusText: '+10 Magic Energy · +110 Gold',
    goldValue: 110,
  },
  {
    id: 'relic_giant_rune',
    name: 'Thornhelm Oathstone',
    kingdom: 'thornhelm',
    pos: { x: -135, z: -125 },
    lore: 'Carved by Gorthak’s forebears to commemorate the First Alliance.',
    bonusText: '+15 Max Vitality · +125 Gold',
    goldValue: 125,
  },
  {
    id: 'relic_frost_horn',
    name: 'Horn of the Northern Ridge',
    kingdom: 'thornhelm',
    pos: { x: -45, z: -178 },
    lore: 'Its resonance carries across glacial valleys to summon distant allies.',
    bonusText: '+10 Max Stamina · +125 Gold',
    goldValue: 125,
  },
  {
    id: 'relic_dragon_scale',
    name: 'Gilded Scale of the First Wyrm',
    kingdom: 'drakemoor',
    pos: { x: 82, z: -102 },
    lore: 'Shed by an elder guardian of Drakemoor centuries before Vaelthar’s reign.',
    bonusText: '+6 Blade Power · +140 Gold',
    goldValue: 140,
  },
  {
    id: 'relic_ash_ember',
    name: 'Eternal Ember of Rebirth',
    kingdom: 'drakemoor',
    pos: { x: 166, z: -124 },
    lore: 'Warm to the touch even in Thornhelm’s blizzards, pulsing with ancient covenant light.',
    bonusText: '+15 Max Vitality · +150 Gold',
    goldValue: 150,
  },
];

function smoothNoise(x: number, z: number): number {
  const s1 = Math.sin(x * 0.022 + z * 0.017) * Math.cos(z * 0.024 - x * 0.013);
  const s2 = Math.sin(x * 0.055 - z * 0.048 + 1.4) * 0.42;
  const s3 = Math.cos(x * 0.11 + z * 0.095 + 2.7) * 0.16;
  return s1 + s2 + s3;
}

export function getKingdomWeights(x: number, z: number): Record<KingdomId, number> {
  const ids: KingdomId[] = ['aurevian', 'silverwyn', 'ebonreach', 'thornhelm', 'drakemoor'];
  const raw: Record<KingdomId, number> = {
    aurevian: 0,
    silverwyn: 0,
    ebonreach: 0,
    thornhelm: 0,
    drakemoor: 0,
  };
  let total = 0;
  for (const id of ids) {
    const k = KINGDOMS[id];
    const dx = x - k.center.x;
    const dz = z - k.center.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    const w = 1 / Math.pow(Math.max(dist, 14) / k.radius, 3.2);
    raw[id] = w;
    total += w;
  }
  for (const id of ids) {
    raw[id] /= total;
  }
  return raw;
}

export function getKingdomAt(x: number, z: number): KingdomId {
  const weights = getKingdomWeights(x, z);
  let best: KingdomId = 'aurevian';
  let bestW = -1;
  for (const id of Object.keys(weights) as KingdomId[]) {
    if (weights[id] > bestW) {
      bestW = weights[id];
      best = id;
    }
  }
  return best;
}

export function getSilverRiverCenterZ(x: number): number {
  return 58 + Math.sin(x * 0.045) * 14;
}

export function groundHeightAt(x: number, z: number): number {
  const w = getKingdomWeights(x, z);
  const n = smoothNoise(x, z);

  const aurevianH = 2.4 + n * 2.1;
  const silverwynH = 2.8 + n * 2.8;
  const ebonreachH = 0.65 + n * 1.1;
  const thornhelmH =
    10.5 + Math.abs(n) * 9.5 + Math.max(0, Math.sin(x * 0.04) * Math.cos(z * 0.04)) * 7;
  const drakemoorH =
    8.2 + Math.abs(n) * 8.5 + Math.sin(x * 0.055 + z * 0.055) * 3.5;

  let h =
    w.aurevian * aurevianH +
    w.silverwyn * silverwynH +
    w.ebonreach * ebonreachH +
    w.thornhelm * thornhelmH +
    w.drakemoor * drakemoorH;

  const flatPads: Array<{ x: number; z: number; r: number; target: number }> = [
    { x: -18, z: 112, r: 26, target: 3.0 }, // Briar Glen & Fermix landing ridge
    { x: 24, z: 66, r: 22, target: 2.8 }, // Ashbourne
    { x: 0, z: -12, r: 34, target: 5.5 }, // Aurevian Citadel plateau
    { x: -46, z: -38, r: 16, target: 4.0 }, // Hidden Prison
    { x: -132, z: 32, r: 22, target: 2.4 }, // Silverwyn Sanctuary
    { x: -162, z: 66, r: 18, target: 2.2 }, // Silverwyn Waterfall & Sylvawing roost
    { x: -155, z: 10, r: 16, target: 2.2 }, // Silverwyn Flame
    { x: 132, z: 58, r: 22, target: 1.2 }, // Ebonreach Marshes
    { x: 170, z: 86, r: 16, target: 2.0 }, // Ebonreach Crypt
    { x: 162, z: 35, r: 16, target: 1.6 }, // Ebonreach Flame
    { x: -24, z: -118, r: 20, target: 10.5 }, // Mountain of the Forgotten
    { x: -86, z: -150, r: 24, target: 13.5 }, // Gorthak's Hall
    { x: -124, z: -162, r: 18, target: 13.0 }, // Thornhelm Ice Cave & Glacieron
    { x: -90, z: -170, r: 16, target: 14.2 }, // Thornhelm Flame
    { x: 112, z: -130, r: 24, target: 11.8 }, // Fermix Aerie
    { x: 164, z: -142, r: 18, target: 12.2 }, // Drakemoor Lava Cave & Pyreborn
    { x: 138, z: -158, r: 16, target: 12.5 }, // Drakemoor Flame
  ];

  for (const pad of flatPads) {
    const dx = x - pad.x;
    const dz = z - pad.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    if (dist < pad.r * 1.6) {
      const t = Math.max(0, Math.min(1, 1 - (dist - pad.r * 0.55) / (pad.r * 1.05)));
      const smooth = t * t * (3 - 2 * t);
      h = h * (1 - smooth) + pad.target * smooth;
    }
  }

  // Carve Silverwyn Moonlit Lake deep basin for full swimming
  const lakeDist = Math.hypot(x + 142, z - 58);
  if (lakeDist < 30) {
    const t = Math.max(0, Math.min(1, 1 - (lakeDist - 12) / 18));
    const smooth = t * t * (3 - 2 * t);
    h = h * (1 - smooth) + 0.35 * smooth;
  }

  // Carve flowing Silver River channel between Aurevian valley and Silverwyn Moonlit Lake
  if (x >= -132 && x <= -32) {
    const rz = getSilverRiverCenterZ(x);
    const rDist = Math.abs(z - rz);
    if (rDist < 12) {
      const endFade = Math.min(1, (x + 132) / 10, (-32 - x) / 10);
      const t = Math.max(0, Math.min(1, 1 - (rDist - 4.5) / 7.5)) * endFade;
      const smooth = t * t * (3 - 2 * t);
      h = h * (1 - smooth) + 0.42 * smooth;
    }
  }

  const edgeDist = Math.max(Math.abs(x), Math.abs(z));
  if (edgeDist > WORLD_HALF_SIZE - 48) {
    const t = Math.min(1, (edgeDist - (WORLD_HALF_SIZE - 48)) / 48);
    h += t * t * 34 + Math.abs(Math.sin(x * 0.08) * Math.cos(z * 0.08)) * t * 12;
  }

  return h;
}
