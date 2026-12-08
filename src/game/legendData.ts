import { KingdomId, Vec2 } from './types';

export interface LegendaryTrialDef {
  id: string;
  title: string;
  category: 'kingdom_trial' | 'guardian_trial';
  kingdom: KingdomId;
  subtitle: string;
  description: string;
  arenaCenter: Vec2;
  waves: number;
  guardianName: string;
  guardianTitle: string;
  hazardType: 'fire_burst' | 'frost_pulse' | 'shadow_rift' | 'lightning_arc' | 'aether_wave';
  recommendedLevel: number;
  goldTimeSec: number;
  rewardXp: number;
  rewardGold: number;
  rewardCosmeticId: string;
  rewardCosmeticName: string;
}

export interface SecretDiscoveryDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  category: 'waterfall_grotto' | 'observatory' | 'library' | 'tomb' | 'dragon_outpost' | 'underwater_ruin';
  pos: Vec2;
  requiresDive?: boolean;
  requiresSky?: boolean;
  clue: string;
  loreEntry: string;
  rewardXp: number;
  rewardGold: number;
}

export interface RareWildlifeDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  pos: Vec2;
  colorHex: number;
  accentHex: number;
  scale: number;
  flies?: boolean;
  notes: string;
  rewardXp: number;
}

export interface AchievementDef {
  id: string;
  title: string;
  category: 'story' | 'exploration' | 'dragon' | 'combat' | 'trials';
  description: string;
  rewardGold: number;
  rewardCosmeticId?: string;
}

export interface CosmeticItemDef {
  id: string;
  name: string;
  slot: 'outfit' | 'blade_style' | 'accessory';
  description: string;
  unlockHint: string;
  unlockedByDefault?: boolean;
  tunicColor?: number;
  trimColor?: number;
  bladeColor?: number;
  glowColor?: number;
  cloakHex?: string;
}

export interface WorldEventDef {
  id: string;
  title: string;
  kingdom: KingdomId;
  description: string;
  weatherOverride?: 'clear' | 'rain' | 'snow' | 'ash' | 'spores';
  bonusXpMultiplier: number;
}

export interface RegionalMerchantDeal {
  id: string;
  kingdom: KingdomId;
  merchantId: string;
  name: string;
  description: string;
  effectText: string;
  price: number;
  kind: 'health_bundle' | 'magic_bundle' | 'diving_charm' | 'dragon_treat';
}

export const TRIALS_OF_KINGDOMS: LegendaryTrialDef[] = [
  {
    id: 'trial_aurevian',
    title: 'Trial of Aurevian’s Golden Bastion',
    category: 'kingdom_trial',
    kingdom: 'aurevian',
    subtitle: 'Endurance of Honor & Balance',
    description:
      'Defend the ancient courtyard against disciplined royal vanguard waves and overcome the Echo Knight of the Bridge.',
    arenaCenter: { x: 24, z: 96 },
    waves: 3,
    guardianName: 'Ser Valen, Echo of the Bastion',
    guardianTitle: 'Aurevian Trial Guardian',
    hazardType: 'aether_wave',
    recommendedLevel: 4,
    goldTimeSec: 65,
    rewardXp: 320,
    rewardGold: 220,
    rewardCosmeticId: 'outfit_aurevian_regent',
    rewardCosmeticName: 'Regent of Aurevian Regalia',
  },
  {
    id: 'trial_silverwyn',
    title: 'Trial of Silverwyn’s Starlight Glade',
    category: 'kingdom_trial',
    kingdom: 'silverwyn',
    subtitle: 'Harmony Beneath the Canopy',
    description:
      'Outmaneuver swift sylvan constructs and arcane guardians amidst shifting starlight pulses beneath the Silver Tree.',
    arenaCenter: { x: -102, z: 54 },
    waves: 3,
    guardianName: 'Sylvaris, Elder Canopy Sentinel',
    guardianTitle: 'Silverwyn Trial Guardian',
    hazardType: 'lightning_arc',
    recommendedLevel: 5,
    goldTimeSec: 70,
    rewardXp: 360,
    rewardGold: 250,
    rewardCosmeticId: 'blade_starlight_edge',
    rewardCosmeticName: 'Starlight Edge Blade Style',
  },
  {
    id: 'trial_ebonreach',
    title: 'Trial of Ebonreach’s Shadow Eclipse',
    category: 'kingdom_trial',
    kingdom: 'ebonreach',
    subtitle: 'Clarity Within the Marsh',
    description:
      'Weather dark marsh apparitions and shadow rifts while countering the Dread Stalker of the Sunken Ruins.',
    arenaCenter: { x: -84, z: -72 },
    waves: 3,
    guardianName: 'Marrow-Wraith of the Fen',
    guardianTitle: 'Ebonreach Trial Guardian',
    hazardType: 'shadow_rift',
    recommendedLevel: 6,
    goldTimeSec: 75,
    rewardXp: 400,
    rewardGold: 280,
    rewardCosmeticId: 'outfit_shadow_walker',
    rewardCosmeticName: 'Ebonreach Veil Mantle',
  },
  {
    id: 'trial_thornhelm',
    title: 'Trial of Thornhelm’s Glacial Crucible',
    category: 'kingdom_trial',
    kingdom: 'thornhelm',
    subtitle: 'Resolve Against the Blizzard',
    description:
      'Withstand frost shockwaves and giant-forged champions atop the frozen citadel terrace.',
    arenaCenter: { x: -4, z: -124 },
    waves: 3,
    guardianName: 'Skjoldar, Frost-Born Titan',
    guardianTitle: 'Thornhelm Trial Guardian',
    hazardType: 'frost_pulse',
    recommendedLevel: 7,
    goldTimeSec: 80,
    rewardXp: 440,
    rewardGold: 310,
    rewardCosmeticId: 'accessory_frost_mantle',
    rewardCosmeticName: 'Glacial Crown Cloak Clasp',
  },
  {
    id: 'trial_drakemoor',
    title: 'Trial of Drakemoor’s Caldera Ascent',
    category: 'kingdom_trial',
    kingdom: 'drakemoor',
    subtitle: 'Mastery of Sky & Flame',
    description:
      'Confront volcanic vanguard beasts and sky drakes amid magma bursts before facing the Caldera Wyrm.',
    arenaCenter: { x: 110, z: -48 },
    waves: 3,
    guardianName: 'Ignis-Vex, Ashwing Sovereign',
    guardianTitle: 'Drakemoor Trial Guardian',
    hazardType: 'fire_burst',
    recommendedLevel: 8,
    goldTimeSec: 85,
    rewardXp: 500,
    rewardGold: 360,
    rewardCosmeticId: 'blade_obsidian_ember',
    rewardCosmeticName: 'Obsidian Ember Blade Style',
  },
];

export const GUARDIAN_TRIALS: LegendaryTrialDef[] = [
  {
    id: 'guardian_first_flame',
    title: 'Echo of the First Covenant',
    category: 'guardian_trial',
    kingdom: 'aurevian',
    subtitle: 'Ancient Covenant Guardian',
    description:
      'Challenge an astral projection of Eldoria’s First Keeper to prove mastery of timing, parrying, and Aetherion balance.',
    arenaCenter: { x: 14, z: 54 },
    waves: 1,
    guardianName: 'Aurelius, First Covenant Keeper',
    guardianTitle: 'Ancient Guardian of Light',
    hazardType: 'aether_wave',
    recommendedLevel: 8,
    goldTimeSec: 55,
    rewardXp: 560,
    rewardGold: 420,
    rewardCosmeticId: 'outfit_covenant_paragon',
    rewardCosmeticName: 'Covenant Paragon Armor Appearance',
  },
  {
    id: 'guardian_frost_ash',
    title: 'Sovereign of Frost & Ash',
    category: 'guardian_trial',
    kingdom: 'thornhelm',
    subtitle: 'Twin-Element Ancient Guardian',
    description:
      'Face a towering elemental colossus that alternates between glacial shockwaves and searing ember rings.',
    arenaCenter: { x: 12, z: -138 },
    waves: 1,
    guardianName: 'Kaelgor, Twin-Flame Colossus',
    guardianTitle: 'Ancient Guardian of Balance',
    hazardType: 'frost_pulse',
    recommendedLevel: 9,
    goldTimeSec: 65,
    rewardXp: 640,
    rewardGold: 480,
    rewardCosmeticId: 'blade_covenant_prism',
    rewardCosmeticName: 'Prismatic Aetherion Visual',
  },
  {
    id: 'guardian_broken_seal',
    title: 'Herald of the Broken Seal',
    category: 'guardian_trial',
    kingdom: 'drakemoor',
    subtitle: 'Apex Endgame Covenant Encounter',
    description:
      'The ultimate test of Jacky and Fermix’s legacy—an ancient obsidian sentinel forged from the shadow of the First Sundering.',
    arenaCenter: { x: 122, z: -86 },
    waves: 1,
    guardianName: 'Umbra-Sol, Herald of the Seal',
    guardianTitle: 'Apex Covenant Guardian',
    hazardType: 'fire_burst',
    recommendedLevel: 10,
    goldTimeSec: 75,
    rewardXp: 780,
    rewardGold: 600,
    rewardCosmeticId: 'outfit_living_legend',
    rewardCosmeticName: 'Living Legend Sovereign Mantle',
  },
];

export const ALL_TRIALS: LegendaryTrialDef[] = [...TRIALS_OF_KINGDOMS, ...GUARDIAN_TRIALS];

export const STORY_BOSS_REMATCHES = [
  { id: 'boss_malrik', name: 'Commander Malrik', kingdom: 'aurevian' as KingdomId, pos: { x: -42, z: 92 } },
  { id: 'boss_warden', name: 'Iron Warden', kingdom: 'ebonreach' as KingdomId, pos: { x: -102, z: -48 } },
  { id: 'boss_vexor', name: 'Lord Vexor', kingdom: 'ebonreach' as KingdomId, pos: { x: -66, z: -96 } },
  { id: 'boss_cindermaw', name: 'Cindermaw', kingdom: 'drakemoor' as KingdomId, pos: { x: 126, z: -26 } },
  { id: 'boss_vaelthar', name: 'King Vaelthar', kingdom: 'drakemoor' as KingdomId, pos: { x: 118, z: -112 } },
];

export const SECRET_DISCOVERIES: SecretDiscoveryDef[] = [
  {
    id: 'secret_waterfall_grotto',
    name: 'Veiled Grotto Behind Silver Falls',
    kingdom: 'silverwyn',
    category: 'waterfall_grotto',
    pos: { x: -112, z: 22 },
    clue: 'Listen for thunderous cascades along Silverwyn’s western cliff—a hidden alcove glows behind the falling curtain.',
    loreEntry:
      'Carved by ancient Silverwyn rangers, this moss-lit alcove sheltered the first treaty scrolls between humans and Elder Dragons.',
    rewardXp: 140,
    rewardGold: 110,
  },
  {
    id: 'secret_starlight_observatory',
    name: 'Shattered Starlight Observatory',
    kingdom: 'thornhelm',
    category: 'observatory',
    pos: { x: -34, z: -136 },
    requiresSky: true,
    clue: 'Soar high above Thornhelm’s western ridge to spot brass astrolabe rings catching the northern aurora.',
    loreEntry:
      'Giant astronomers and Silverwyn seers once aligned five crystal lenses here to track the harmony of the Five Flames.',
    rewardXp: 165,
    rewardGold: 130,
  },
  {
    id: 'secret_royal_library_crypt',
    name: 'Forgotten Royal Library Vault',
    kingdom: 'aurevian',
    category: 'library',
    pos: { x: 42, z: 122 },
    clue: 'Behind Aurevian’s white marble garden wall lies a quiet recessed arch leading to an unsealed archival chamber.',
    loreEntry:
      'Sealed before King Vaelthar’s rise, these gilded shelves preserve the true account of the Gleeful bloodline and Aetherion’s oath.',
    rewardXp: 150,
    rewardGold: 120,
  },
  {
    id: 'secret_ebonreach_tomb',
    name: 'Sealed Tomb of the Mire Watchers',
    kingdom: 'ebonreach',
    category: 'tomb',
    pos: { x: -124, z: -88 },
    clue: 'Deep in Ebonreach’s misty western edge, three rune braziers mark an overgrown obsidian crypt entrance.',
    loreEntry:
      'The Mire Watchers willingly guarded Ebonreach’s Flame of Truth so shadow magic could never corrupt the riverways.',
    rewardXp: 170,
    rewardGold: 140,
  },
  {
    id: 'secret_dragon_outpost',
    name: 'Abandoned Sky-Rider Outpost',
    kingdom: 'drakemoor',
    category: 'dragon_outpost',
    pos: { x: 146, z: -64 },
    requiresSky: true,
    clue: 'Fly east across Drakemoor’s lava fissures to discover an ancient stone aerie perched on a basalt spire.',
    loreEntry:
      'Here dragon-riders once crafted fire-forged harnesses not as chains, but as ceremonial tokens of mutual trust.',
    rewardXp: 185,
    rewardGold: 160,
  },
  {
    id: 'secret_submerged_temple',
    name: 'Submerged Moonlit Temple Chamber',
    kingdom: 'silverwyn',
    category: 'underwater_ruin',
    pos: { x: -82, z: 54 },
    requiresDive: true,
    clue: 'Dive beneath the deepest cerulean basin of Silverwyn’s Moonlit Lake—bioluminescent pillars guide you to an ancient vault.',
    loreEntry:
      'Built when the lake was still a valley, this crystal sanctum holds the Tide-Singer’s blessing and a pearl of eternal breath.',
    rewardXp: 210,
    rewardGold: 190,
  },
];

export const RARE_WILDLIFE: RareWildlifeDef[] = [
  {
    id: 'wildlife_golden_stag',
    name: 'Aurevian Sun-Antler Stag',
    kingdom: 'aurevian',
    pos: { x: -34, z: 126 },
    colorHex: 0xe6c88a,
    accentHex: 0xffdf78,
    scale: 1.35,
    notes: 'A luminous white-gold stag said to appear only when Aurevian’s riverlands remember peace.',
    rewardXp: 85,
  },
  {
    id: 'wildlife_moon_owl',
    name: 'Silverwyn Star-Wing Owl',
    kingdom: 'silverwyn',
    pos: { x: -96, z: 74 },
    colorHex: 0xdbeafe,
    accentHex: 0x5eead4,
    scale: 1.15,
    flies: true,
    notes: 'Glides silently between glowing Silverwyn boughs, trailing faint silver stardust.',
    rewardXp: 90,
  },
  {
    id: 'wildlife_frost_wolf',
    name: 'Thornhelm Aurora Dire-Wolf',
    kingdom: 'thornhelm',
    pos: { x: 28, z: -114 },
    colorHex: 0xcbd5e1,
    accentHex: 0x7dd3fc,
    scale: 1.25,
    notes: 'A solitary crystalline-pelted wolf that guides lost mountaineers toward warm hearths.',
    rewardXp: 95,
  },
  {
    id: 'wildlife_ember_fox',
    name: 'Drakemoor Cinder-Tail Fox',
    kingdom: 'drakemoor',
    pos: { x: 86, z: -22 },
    colorHex: 0x9a3412,
    accentHex: 0xf97316,
    scale: 1.05,
    notes: 'Darts effortlessly across warm basalt ledges, completely unharmed by volcanic ash.',
    rewardXp: 100,
  },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_first_flight',
    title: 'Wings of the Last Dragon',
    category: 'dragon',
    description: 'Soar at least 500 meters across Eldoria with Fermix or an Elder Dragon.',
    rewardGold: 80,
  },
  {
    id: 'ach_sky_voyager',
    title: 'Sovereign of the Clouds',
    category: 'dragon',
    description: 'Log 2,500 meters of total dragon flight distance across the five kingdoms.',
    rewardGold: 160,
    rewardCosmeticId: 'accessory_sky_crest',
  },
  {
    id: 'ach_deep_bond',
    title: 'Heart of Ash & Flame',
    category: 'dragon',
    description: 'Reach Dragon Bond Level 5 with Fermix through bonding, commands, and flight.',
    rewardGold: 140,
  },
  {
    id: 'ach_sky_champion',
    title: 'Sky-Ring Ace',
    category: 'dragon',
    description: 'Complete all 3 Timed Sky-Ring Flight Trials.',
    rewardGold: 180,
  },
  {
    id: 'ach_all_dragons',
    title: 'Speaker of Elder Wings',
    category: 'dragon',
    description: 'Bond with all 4 Elder Dragons across Eldoria.',
    rewardGold: 220,
  },
  {
    id: 'ach_five_flames',
    title: 'Keeper of the Five Flames',
    category: 'story',
    description: 'Awaken all Five Ancient Flames of Eldoria.',
    rewardGold: 240,
  },
  {
    id: 'ach_covenant_scholar',
    title: 'Voice of the Covenant',
    category: 'exploration',
    description: 'Harmonize all 5 Ancient Covenant Sanctuaries with Aetherion.',
    rewardGold: 220,
  },
  {
    id: 'ach_secret_finder',
    title: 'Seeker of Hidden Realms',
    category: 'exploration',
    description: 'Discover at least 3 Hidden Secret Locations (Grottos, Observatories, Ruins).',
    rewardGold: 160,
  },
  {
    id: 'ach_master_explorer',
    title: 'Cartographer of Eldoria',
    category: 'exploration',
    description: 'Uncover all 6 Hidden Secret Locations across the five kingdoms.',
    rewardGold: 300,
    rewardCosmeticId: 'outfit_grand_wayfarer',
  },
  {
    id: 'ach_deep_diver',
    title: 'Breath of the Moonlit Deep',
    category: 'exploration',
    description: 'Explore the Submerged Moonlit Temple and recover its underwater secret.',
    rewardGold: 180,
  },
  {
    id: 'ach_naturalist',
    title: 'Observer of Living Wonders',
    category: 'exploration',
    description: 'Observe at least 3 Rare Wildlife creatures in the wild.',
    rewardGold: 140,
  },
  {
    id: 'ach_trial_victor',
    title: 'Champion of the Trials',
    category: 'trials',
    description: 'Complete at least 2 Trials of the Five Kingdoms.',
    rewardGold: 200,
  },
  {
    id: 'ach_five_kingdom_master',
    title: 'Living Legend of Five Realms',
    category: 'trials',
    description: 'Complete all 5 Trials of the Five Kingdoms.',
    rewardGold: 400,
  },
  {
    id: 'ach_guardian_slayer',
    title: 'Worthy of the First Covenant',
    category: 'trials',
    description: 'Defeat an Ancient Covenant Guardian in the Guardian Trials.',
    rewardGold: 300,
  },
  {
    id: 'ach_endless_5',
    title: 'Unbroken Flame',
    category: 'combat',
    description: 'Survive to Wave 5 in Endless Challenge Mode.',
    rewardGold: 220,
    rewardCosmeticId: 'blade_eternal_dawn',
  },
  {
    id: 'ach_boss_slayer',
    title: 'Bane of Tyrants',
    category: 'combat',
    description: 'Defeat at least 3 major story bosses.',
    rewardGold: 200,
  },
];

export const COSMETIC_ITEMS: CosmeticItemDef[] = [
  {
    id: 'outfit_default',
    name: 'Equipped Armor Appearance',
    slot: 'outfit',
    description: 'Displays the authentic look of your currently equipped armor.',
    unlockHint: 'Available from the beginning.',
    unlockedByDefault: true,
  },
  {
    id: 'outfit_aurevian_regent',
    name: 'Regent of Aurevian Regalia',
    slot: 'outfit',
    description: 'Ivory-and-gold ceremonial plate honoring the defenders of the Silver River.',
    unlockHint: 'Complete Trial of Aurevian’s Golden Bastion.',
    tunicColor: 0xe6dfd1,
    trimColor: 0xe5b856,
  },
  {
    id: 'outfit_shadow_walker',
    name: 'Ebonreach Veil Mantle',
    slot: 'outfit',
    description: 'Midnight slate mail threaded with glowing emerald marsh runes.',
    unlockHint: 'Complete Trial of Ebonreach’s Shadow Eclipse.',
    tunicColor: 0x1d2330,
    trimColor: 0x34d399,
  },
  {
    id: 'outfit_grand_wayfarer',
    name: 'Cartographer’s Starlight Tunic',
    slot: 'outfit',
    description: 'Deep sapphire explorer’s coat trimmed in celestial silver.',
    unlockHint: 'Unlock the Cartographer of Eldoria achievement.',
    tunicColor: 0x1e3554,
    trimColor: 0x7dd3fc,
  },
  {
    id: 'outfit_covenant_paragon',
    name: 'Covenant Paragon Armor',
    slot: 'outfit',
    description: 'Radiant sun-forged armor modeled on the First Keepers of Eldoria.',
    unlockHint: 'Defeat Aurelius in the Echo of the First Covenant Guardian Trial.',
    tunicColor: 0xf4ecd8,
    trimColor: 0xf59e0b,
  },
  {
    id: 'outfit_living_legend',
    name: 'Living Legend Sovereign Mantle',
    slot: 'outfit',
    description: 'Obsidian-and-gold masterwork armor worn by the defender of the Last Flame.',
    unlockHint: 'Defeat Umbra-Sol in the Herald of the Broken Seal Guardian Trial.',
    tunicColor: 0x151822,
    trimColor: 0xf5b942,
  },
  {
    id: 'blade_default',
    name: 'Equipped Weapon Appearance',
    slot: 'blade_style',
    description: 'Displays the authentic blade of your currently equipped sword.',
    unlockHint: 'Available from the beginning.',
    unlockedByDefault: true,
  },
  {
    id: 'blade_starlight_edge',
    name: 'Starlight Edge Visual',
    slot: 'blade_style',
    description: 'Imbues any sword with Silverwyn’s cool cyan starlight edge.',
    unlockHint: 'Complete Trial of Silverwyn’s Starlight Glade.',
    bladeColor: 0xdcf7ff,
    glowColor: 0x5eead4,
  },
  {
    id: 'blade_obsidian_ember',
    name: 'Obsidian Ember Visual',
    slot: 'blade_style',
    description: 'Volcanic black steel veined with living Drakemoor dragonfire.',
    unlockHint: 'Complete Trial of Drakemoor’s Caldera Ascent.',
    bladeColor: 0x221d24,
    glowColor: 0xff5a1f,
  },
  {
    id: 'blade_eternal_dawn',
    name: 'Eternal Dawn Visual',
    slot: 'blade_style',
    description: 'Sun-gold forged steel gleaming with unbroken dawnlight.',
    unlockHint: 'Reach Wave 5 in Endless Challenge Mode.',
    bladeColor: 0xfef3c7,
    glowColor: 0xf5b942,
  },
  {
    id: 'blade_covenant_prism',
    name: 'Prismatic Aetherion Visual',
    slot: 'blade_style',
    description: 'Luminous violet-gold covenant resonance radiating along the blade.',
    unlockHint: 'Defeat Kaelgor in Sovereign of Frost & Ash Guardian Trial.',
    bladeColor: 0xf5e9ff,
    glowColor: 0xc084fc,
  },
  {
    id: 'accessory_none',
    name: 'Standard Cloak Clasp',
    slot: 'accessory',
    description: 'Classic iron traveller’s clasp from Briar Glen.',
    unlockHint: 'Available from the beginning.',
    unlockedByDefault: true,
  },
  {
    id: 'accessory_frost_mantle',
    name: 'Glacial Crown Cloak Clasp',
    slot: 'accessory',
    description: 'Tints Jacky’s cape with Thornhelm’s crystalline aurora blue.',
    unlockHint: 'Complete Trial of Thornhelm’s Glacial Crucible.',
    cloakHex: '#25638a',
  },
  {
    id: 'accessory_sky_crest',
    name: 'Fermix Sky-Rider Crest',
    slot: 'accessory',
    description: 'Royal crimson-and-gold dragonrider cloak weave.',
    unlockHint: 'Unlock the Sovereign of the Clouds achievement.',
    cloakHex: '#922626',
  },
];

export const WORLD_EVENTS: WorldEventDef[] = [
  {
    id: 'event_aurevian_festival',
    title: 'Silver River Harvest Lanterns',
    kingdom: 'aurevian',
    description: 'Aurevian villages raise celebration lanterns along the riverbanks (+20% XP nearby).',
    weatherOverride: 'clear',
    bonusXpMultiplier: 1.2,
  },
  {
    id: 'event_silverwyn_meteors',
    title: 'Starlight Spore Convergence',
    kingdom: 'silverwyn',
    description: 'Luminous pollen drifts through Silverwyn’s Moonlit Lake, revealing hidden glades.',
    weatherOverride: 'spores',
    bonusXpMultiplier: 1.25,
  },
  {
    id: 'event_thornhelm_aurora',
    title: 'Northern Aurora Crown',
    kingdom: 'thornhelm',
    description: 'Shimmering curtains of frostlight sweep across Thornhelm’s peaks.',
    weatherOverride: 'snow',
    bonusXpMultiplier: 1.2,
  },
  {
    id: 'event_drakemoor_updraft',
    title: 'Drakemoor Thermal Updrafts',
    kingdom: 'drakemoor',
    description: 'Warm caldera updrafts empower dragon flight stamina regeneration.',
    weatherOverride: 'ash',
    bonusXpMultiplier: 1.25,
  },
  {
    id: 'event_ebonreach_mist',
    title: 'Whispering Marsh Lanterns',
    kingdom: 'ebonreach',
    description: 'Ancient guiding wisps illuminate Ebonreach’s sunken paths.',
    weatherOverride: 'rain',
    bonusXpMultiplier: 1.2,
  },
];

export const REGIONAL_MERCHANT_DEALS: RegionalMerchantDeal[] = [
  {
    id: 'deal_aurevian_bundle',
    kingdom: 'aurevian',
    merchantId: 'merchant_bram',
    name: 'Aurevian Apothecary Satchel',
    description: 'Regional merchant special: 3 Vitality Draughts at a discounted market rate.',
    effectText: '+3 Crimson Vitality Draughts',
    price: 55,
    kind: 'health_bundle',
  },
  {
    id: 'deal_silverwyn_diving_charm',
    kingdom: 'silverwyn',
    merchantId: 'merchant_lyra',
    name: 'Tide-Singer’s Diving Charm',
    description: 'Enchanted Silverwyn pearl that doubles deep-diving underwater breath capacity.',
    effectText: 'Permanently doubles Underwater Deep-Dive Oxygen',
    price: 110,
    kind: 'diving_charm',
  },
  {
    id: 'deal_royal_bridge_treat',
    kingdom: 'aurevian',
    merchantId: 'merchant_torin',
    name: 'Sun-Roasted Dragon Feast',
    description: 'A prized Drakemoor spice delicacy that delights Fermix and deepens your Dragon Bond.',
    effectText: '+15 Fermix Trust & +20 Dragon Bond XP',
    price: 70,
    kind: 'dragon_treat',
  },
  {
    id: 'deal_silverwyn_aether_bundle',
    kingdom: 'silverwyn',
    merchantId: 'merchant_lyra',
    name: 'Moon-Dew Aether Flask Pack',
    description: 'Regional Silverwyn special: 3 Aether Elixirs distilled by canopy herbalists.',
    effectText: '+3 Silverwyn Aether Elixirs',
    price: 68,
    kind: 'magic_bundle',
  },
];

export function computeDragonBondLevel(bondXp: number): {
  level: number;
  currentXp: number;
  nextLevelXp: number;
  title: string;
  perkSummary: string;
  unlockedCommandHint: string;
} {
  const thresholds = [0, 60, 140, 240, 360, 500, 680, 880, 1120, 1400, 1780, 2240];
  const titles = [
    'Awakened Kinship',
    'Wingmate',
    'Sky-Sworn',
    'Ember Confidant',
    'Heart of Flame',
    'Storm-Rider',
    'Covenant Wing',
    'Elder Bond',
    'Sovereign Companion',
    'Eternal Twin Flame',
    'Sky-Sovereign of Eldoria',
    'Legend Beyond Limits',
  ];
  const perks = [
    'Summon Dragon, Follow, Stay, Defend, Roar & Fire Assist',
    '+10% Flight Stamina & Sweeping Flame Arc unlocked',
    '+12% Dragon Fire Damage & Faster Summon Recovery',
    '+15% Boost Regen & Aegis Flame Ward shield unlocked',
    'Faster Sovereign Roar Stagger Pulse & Heavy Claw Swipes',
    '+10% Flight Speed & Ash & Flame Coordinated Team Finisher',
    '+18% Aerial Combat Armor & Faster Synergy Charge',
    'Reduced Dragon Special Cooldown & Extended Aegis Shield',
    'Autonomous Elite Counter-Assists & Sovereign Aerial Fury',
    'Auto-Intercepts Unblockable Boss Strikes with Counter-Roar',
    '+15% Aerial Roll Speed & Faster Twin-Flame Synergy Surge',
    'Peak Eternal Bond: Golden Ember Wing-Trails & +20% Dragon Power',
  ];
  const commandHints = [
    'Call Fermix [X], Defend Mode, Fire Assist & Roar',
    'Unlocked: Sweeping Flame Arc (5-flame crowd sweep)',
    'Unlocked: Rapid Summon Recovery (-1.5s Call cooldown)',
    'Unlocked: Aegis Flame Ward (45% damage shield + knockback)',
    'Unlocked: Autonomous Ground Claw & Tail Counter-Swipes',
    'Unlocked: Ash & Flame Team Finisher [Z]',
    'Unlocked: Accelerated Dragon Synergy Meter (+25% charge)',
    'Unlocked: Sovereign Boss Interrupt Roar (extended stagger)',
    'Unlocked: Dual Sky-Assist Fire Barrage in Boss Fights',
    'Unlocked: Reactive Counter-Roar vs Unblockable Boss Attacks',
    'Unlocked: Master Sky-Glide Dive Boost & Rapid Barrel-Roll',
    'Peak Mastery: Eternal Twin-Flame Aura & Sovereign Battle Unity',
  ];
  let level = 1;
  for (let i = 1; i < thresholds.length; i++) {
    if (bondXp >= thresholds[i]) level = i + 1;
  }
  const curFloor = thresholds[level - 1] ?? 0;
  const nextCeil = thresholds[level] ?? thresholds[thresholds.length - 1] + 500;
  return {
    level,
    currentXp: Math.max(0, bondXp - curFloor),
    nextLevelXp: Math.max(1, nextCeil - curFloor),
    title: titles[level - 1] ?? titles[titles.length - 1],
    perkSummary: perks[level - 1] ?? perks[perks.length - 1],
    unlockedCommandHint: commandHints[level - 1] ?? commandHints[commandHints.length - 1],
  };
}

export interface CombatDifficultyProfile {
  id: 'story' | 'normal' | 'hard' | 'legendary';
  label: string;
  tagline: string;
  description: string;
  enemyDamageMult: number;
  enemyHpMult: number;
  aggressionMult: number;
  blockChance: number;
  dodgeChance: number;
  telegraphDurationMult: number;
  parryWindowBonusSec: number;
  bossAdaptHits: number;
  antiAirRateMult: number;
}

export const DIFFICULTY_PROFILES: Record<CombatDifficultyProfile['id'], CombatDifficultyProfile> = {
  story: {
    id: 'story',
    label: 'Story',
    tagline: 'Cinematic adventure with generous parry & dodge timing',
    description:
      'Enemies strike less frequently with long readable telegraphs and rare blocks. Ideal for exploring Eldoria and enjoying the campaign.',
    enemyDamageMult: 0.65,
    enemyHpMult: 0.82,
    aggressionMult: 0.72,
    blockChance: 0.08,
    dodgeChance: 0.04,
    telegraphDurationMult: 1.32,
    parryWindowBonusSec: 0.16,
    bossAdaptHits: 7,
    antiAirRateMult: 0.6,
  },
  normal: {
    id: 'normal',
    label: 'Normal',
    tagline: 'Balanced tactical action with smart flanking and dragon teamwork',
    description:
      'Villains flank in groups, guard against reckless light spam, and react to Fermix. Rewards parries, heavy guard-breaks, and dragon assists.',
    enemyDamageMult: 1.0,
    enemyHpMult: 1.0,
    aggressionMult: 1.0,
    blockChance: 0.24,
    dodgeChance: 0.14,
    telegraphDurationMult: 1.0,
    parryWindowBonusSec: 0.05,
    bossAdaptHits: 5,
    antiAirRateMult: 1.0,
  },
  hard: {
    id: 'hard',
    label: 'Hard',
    tagline: 'Relentless foes, tactical counters, and demanding boss phases',
    description:
      'Enemies coordinate flanking assaults, actively block and counter light spam, fire accurate anti-air volleys, and punish poor positioning.',
    enemyDamageMult: 1.32,
    enemyHpMult: 1.16,
    aggressionMult: 1.24,
    blockChance: 0.42,
    dodgeChance: 0.28,
    telegraphDurationMult: 0.86,
    parryWindowBonusSec: 0.0,
    bossAdaptHits: 4,
    antiAirRateMult: 1.35,
  },
  legendary: {
    id: 'legendary',
    label: 'Legendary',
    tagline: 'Master-level adaptive AI, lethal combos, and apex dragon warfare',
    description:
      'Villains and bosses rapidly adapt to your tactics, chain counters, coordinate aerial suppression, and demand mastery of Perfect Dodge, Parry, and Fermix synergy.',
    enemyDamageMult: 1.62,
    enemyHpMult: 1.28,
    aggressionMult: 1.42,
    blockChance: 0.56,
    dodgeChance: 0.4,
    telegraphDurationMult: 0.76,
    parryWindowBonusSec: -0.04,
    bossAdaptHits: 3,
    antiAirRateMult: 1.65,
  },
};

export interface DragonCombatUpgradeDef {
  id: 'flameBreath' | 'clawTail' | 'aegisWard' | 'teamSynergy';
  name: string;
  subtitle: string;
  description: string;
  maxRank: number;
  goldCosts: [number, number, number, number, number];
  shardCosts: [number, number, number, number, number];
  dragonsteelCosts: [number, number, number, number, number];
  emberCoreCosts: [number, number, number, number, number];
  perRankText: string;
  tier4Perk: string;
  tier5Perk: string;
}

export const DRAGON_COMBAT_UPGRADES: DragonCombatUpgradeDef[] = [
  {
    id: 'flameBreath',
    name: 'Inferno Breath Mastery',
    subtitle: 'Fireball, Sweeping Flame & Aerial Support',
    description:
      'Intensifies dragon breath heat, widens Sweeping Flame arcs, propagates battlefield fire across dry zones, and upgrades Aerial Support bombing runs.',
    maxRank: 5,
    goldCosts: [120, 240, 420, 620, 860],
    shardCosts: [1, 2, 3, 4, 5],
    dragonsteelCosts: [0, 0, 0, 1, 2],
    emberCoreCosts: [0, 0, 0, 1, 2],
    perRankText: '+18% Flame Breath, Sweep & Aerial Support damage + wider fire propagation',
    tier4Perk: 'Rank 4: 7-Orb Sovereign Flame Sweep & Siege-Breaker Heat (+35% vs Siege Devices)',
    tier5Perk: 'Rank 5: Eternal Cataclysm Aerial Support (Twin Meteor Volley + Burning Ring)',
  },
  {
    id: 'clawTail',
    name: 'Sovereign Claw & Tail',
    subtitle: 'Target Selection, Focus Strikes & Elite Breaks',
    description:
      'Sharpens Fermix’s attack timing, autonomous target prioritization, Focus Target diving strikes, and shield-breaking strikes against elite commanders.',
    maxRank: 5,
    goldCosts: [110, 220, 390, 580, 820],
    shardCosts: [1, 2, 3, 4, 5],
    dragonsteelCosts: [0, 0, 0, 1, 2],
    emberCoreCosts: [0, 0, 0, 1, 1],
    perRankText: '+22% Companion claw/tail damage, faster strikes & heavier stagger break',
    tier4Perk: 'Rank 4: Elite Combo-Breaker (Focus Target shatters Shieldbearers & staggers Commanders)',
    tier5Perk: 'Rank 5: Apex Predation (Rapid autonomous counter-swipes + Shockwave Tail Slam)',
  },
  {
    id: 'aegisWard',
    name: 'Aegis Flame Ward',
    subtitle: 'Surround Defense, Ally Protection & Roar',
    description:
      'Strengthens Fermix’s protective fire barrier, improves defensive reactions when Jacky or allies are surrounded, and empowers Sovereign Roar interrupts.',
    maxRank: 5,
    goldCosts: [130, 250, 430, 640, 880],
    shardCosts: [1, 2, 3, 4, 5],
    dragonsteelCosts: [0, 0, 0, 1, 2],
    emberCoreCosts: [0, 0, 0, 1, 2],
    perRankText: '+2s Shield duration, +8% mitigation & wider Sovereign Roar stagger',
    tier4Perk: 'Rank 4: Surround Auto-Ward (Auto-triggers protective knockback dome when 3+ foes close in)',
    tier5Perk: 'Rank 5: Radiant Bastion (Protect Ally heals companions & Roar shatters enemy formations)',
  },
  {
    id: 'teamSynergy',
    name: 'Ash & Flame Synergy',
    subtitle: 'Team Finishers, Sky Watch & Rapid Commands',
    description:
      'Accelerates Dragon Synergy charge during combos, lowers all tactical command cooldowns, and amplifies coordinated Ash & Flame Team Finishers.',
    maxRank: 5,
    goldCosts: [140, 270, 460, 680, 920],
    shardCosts: [1, 2, 3, 4, 5],
    dragonsteelCosts: [0, 0, 0, 2, 3],
    emberCoreCosts: [0, 0, 0, 1, 2],
    perRankText: '+25% Synergy speed, -15% tactical cooldowns & +22% Finisher burst',
    tier4Perk: 'Rank 4: Trinity Covenant Surge (Zevurika & Kael empower Team Finishers with radiant blasts)',
    tier5Perk: 'Rank 5: Eternal Champion Finisher (Twin Golden-Flame Nova + Full Stamina Restore)',
  },
];


