import { AchievementDef, CosmeticItemDef, RareWildlifeDef } from './legendData';
import { DynamicWorldEventTemplate } from './legacyData';
import {
  BossModifierId,
  FightingStyleId,
  KingdomId,
  PlayerProgress,
  StyleSignatureId,
  Vec2,
} from './types';

// ---------------------------------------------------------------------------
// 1. Unlockable Signature Moves (One per Fighting Style — Consumes Momentum)
// ---------------------------------------------------------------------------

export interface StyleSignatureDef {
  id: StyleSignatureId;
  styleId: FightingStyleId;
  name: string;
  subtitle: string;
  description: string;
  momentumCost: number;
  cooldownSec: number;
  unlockCostGold: number;
  unlockCostShards: number;
  accentHex: string;
  damageMult: number;
  staggerMult: number;
  radius: number;
  effectSummary: string;
}

export const STYLE_SIGNATURES: StyleSignatureDef[] = [
  {
    id: 'sig_zephyr_flurry',
    styleId: 'swift_blade',
    name: 'Zephyr Phantom Flurry',
    subtitle: 'Swift Blade Signature',
    description:
      'Dashes through nearby enemies in a razor-quick triple-arc flurry that bypasses frontal shields and leaves foes off-balance for aerial follow-ups.',
    momentumCost: 45,
    cooldownSec: 8,
    unlockCostGold: 140,
    unlockCostShards: 1,
    accentHex: '#38bdf8',
    damageMult: 2.35,
    staggerMult: 1.5,
    radius: 5.8,
    effectSummary: '3-hit bypass flurry · Ignores frontal guard · High crit chance',
  },
  {
    id: 'sig_sunder_quake',
    styleId: 'heavy_vanguard',
    name: 'Bastion Sunder Quake',
    subtitle: 'Heavy Vanguard Signature',
    description:
      'Drives a molten shockwave through the ground in front of Jacky, shattering every enemy guard, breaking elite poise, and staggering bosses.',
    momentumCost: 50,
    cooldownSec: 10,
    unlockCostGold: 180,
    unlockCostShards: 2,
    accentHex: '#f59e0b',
    damageMult: 2.65,
    staggerMult: 2.6,
    radius: 6.8,
    effectSummary: 'Instant guard-break · Heavy AoE stagger · Poise shatter',
  },
  {
    id: 'sig_aether_converge',
    styleId: 'arcane_warrior',
    name: 'Aether Convergence Nova',
    subtitle: 'Arcane Warrior Signature',
    description:
      'Collapses surrounding Aether currents into a resonant ring detonation, restoring 30 Magic and empowering Jacky’s blade with 10s of Spell-Blade surge.',
    momentumCost: 45,
    cooldownSec: 9,
    unlockCostGold: 200,
    unlockCostShards: 2,
    accentHex: '#a855f7',
    damageMult: 2.45,
    staggerMult: 1.85,
    radius: 7.4,
    effectSummary: 'Arcane ring blast · Restores +30 Magic · 10s Blade Infusion',
  },
  {
    id: 'sig_draconic_ascension',
    styleId: 'dragon_guardian',
    name: 'Draconic Ascension Dive',
    subtitle: 'Dragon Guardian Signature',
    description:
      'Vaults skyward on Fermix’s ember updraft and slams down in a blazing shockwave, igniting scorched targets and surging Dragon Synergy by +28%.',
    momentumCost: 50,
    cooldownSec: 10,
    unlockCostGold: 220,
    unlockCostShards: 2,
    accentHex: '#f97316',
    damageMult: 2.7,
    staggerMult: 2.1,
    radius: 7.2,
    effectSummary: 'Aerial slam · Detonates scorch · +28% Dragon Synergy',
  },
];

export function getStyleSignatureForStyle(styleId: FightingStyleId): StyleSignatureDef {
  return STYLE_SIGNATURES.find((s) => s.styleId === styleId) ?? STYLE_SIGNATURES[0];
}

export function getStyleSignatureById(id: StyleSignatureId): StyleSignatureDef {
  return STYLE_SIGNATURES.find((s) => s.id === id) ?? STYLE_SIGNATURES[0];
}

// ---------------------------------------------------------------------------
// 2. Boss Tactical Profiles & Optional Rematch Modifiers
// ---------------------------------------------------------------------------

export interface BossTacticalProfile {
  bossId: string;
  identity: string;
  weaknessType: 'flank' | 'heavy_break' | 'magic' | 'dragon_fire' | 'parry';
  weaknessLabel: string;
  strengthType: 'light' | 'heavy' | 'magic' | 'dragon_fire';
  strengthLabel: string;
  fermixCoopTip: string;
  phase2Callout: string;
  phase3Callout: string;
}

export const BOSS_TACTICAL_PROFILES: Record<string, BossTacticalProfile> = {
  boss_malrik: {
    bossId: 'boss_malrik',
    identity: 'Disciplined Royal Duelist',
    weaknessType: 'parry',
    weaknessLabel: 'Weak to Perfect Parries',
    strengthType: 'light',
    strengthLabel: 'Resists Frontal Light Spam',
    fermixCoopTip: 'Use Fermix Roar to interrupt Malrik’s Royal Guard stance.',
    phase2Callout: 'Malrik shifts to Twin-Edge Riposte Stance!',
    phase3Callout: 'Malrik unleashes Sovereign’s Judgment!',
  },
  boss_warden: {
    bossId: 'boss_warden',
    identity: 'Armored Bastion Juggernaut',
    weaknessType: 'heavy_break',
    weaknessLabel: 'Weak to Charged Heavies & Sunder',
    strengthType: 'light',
    strengthLabel: 'Heavy Plate Resists Light Cuts',
    fermixCoopTip: 'Scorch the Warden with Fermix before landing a Heavy Cleave.',
    phase2Callout: 'The Iron Warden fortifies his Citadel Plating!',
    phase3Callout: 'The Iron Warden enters Unbreakable Siege Frenzy!',
  },
  boss_vexor: {
    bossId: 'boss_vexor',
    identity: 'Shadow-Weaving Tactician',
    weaknessType: 'flank',
    weaknessLabel: 'Weak to Flank & Dodge Counters',
    strengthType: 'heavy',
    strengthLabel: 'Evades Slow Frontal Heavies',
    fermixCoopTip: 'Command Fermix Sweeping Flame Arc to flush Vexor from shadow mist.',
    phase2Callout: 'General Vexor fractures the battlefield in Shadow Mist!',
    phase3Callout: 'General Vexor invokes Eclipse Execution!',
  },
  boss_cindermaw: {
    bossId: 'boss_cindermaw',
    identity: 'Volcanic Apex Wyrm',
    weaknessType: 'magic',
    weaknessLabel: 'Weak to Aether Magic & Plunge Strikes',
    strengthType: 'dragon_fire',
    strengthLabel: 'Molten Scales Resist Fire',
    fermixCoopTip: 'Trigger Aegis Flame Ward when Cindermaw inhales for Magma Nova.',
    phase2Callout: 'Cindermaw ignites the Caldera Rim!',
    phase3Callout: 'Cindermaw enters Molten Cataclysm!',
  },
  boss_vaelthar: {
    bossId: 'boss_vaelthar',
    identity: 'Sovereign of the Broken Covenant',
    weaknessType: 'dragon_fire',
    weaknessLabel: 'Weak to Dragon Synergy & Aetherion',
    strengthType: 'magic',
    strengthLabel: 'Covenant Ward Dampens Raw Spells',
    fermixCoopTip: 'Chain Ash & Flame Finishers during Vaelthar’s staggered phase breaks.',
    phase2Callout: 'Vaelthar awakens the Twilight Covenant Blade!',
    phase3Callout: 'Vaelthar summons the Ashen Eclipse — Stand with Fermix!',
  },
  boss_ash_colossus: {
    bossId: 'boss_ash_colossus',
    identity: 'Ancient War-Forged Titan',
    weaknessType: 'heavy_break',
    weaknessLabel: 'Weak to Heavy Stagger & Flanks',
    strengthType: 'light',
    strengthLabel: 'Basalt Core Shrugs Light Hits',
    fermixCoopTip: 'Use Fermix Aerial Strike to crack the Colossus’s molten core.',
    phase2Callout: 'The Ash Colossus vents superheated caldera steam!',
    phase3Callout: 'The Ash Colossus enters Seismic Rampage!',
  },
  boss_borealis_wyrm: {
    bossId: 'boss_borealis_wyrm',
    identity: 'Glacial Aurora Sovereign',
    weaknessType: 'dragon_fire',
    weaknessLabel: 'Weak to Fermix Flame & Ember Ignition',
    strengthType: 'magic',
    strengthLabel: 'Crystalline Scales Reflect Raw Aether',
    fermixCoopTip: 'Ignite the Wyrm with Fermix’s breath to shatter its frost barrier.',
    phase2Callout: 'Borealis Wyrm conjures an Aurora Froststorm!',
    phase3Callout: 'Borealis Wyrm ascends in Absolute Zero Fury!',
  },
  boss_tempest_archon: {
    bossId: 'boss_tempest_archon',
    identity: 'Skyborne Storm Sentinel',
    weaknessType: 'parry',
    weaknessLabel: 'Weak to Aerial Interception & Parries',
    strengthType: 'heavy',
    strengthLabel: 'Wind Veil Evades Slow Swings',
    fermixCoopTip: 'Call Fermix Sky Watch & Aerial Support to ground the Archon.',
    phase2Callout: 'Tempest Archon supercharges the Skyborne Spire!',
    phase3Callout: 'Tempest Archon unleashes the Sovereign Maelstrom!',
  },
};

export function getBossTacticalProfile(bossId: string): BossTacticalProfile | null {
  return BOSS_TACTICAL_PROFILES[bossId] ?? null;
}

export interface BossRematchModifierDef {
  id: BossModifierId;
  name: string;
  shortTag: string;
  description: string;
  accentHex: string;
  bonusGoldPct: number;
  bonusShards: number;
  bossHpMult: number;
  bossSpeedMult: number;
  playerDmgMult: number;
  incomingDmgMult: number;
  synergyGainMult: number;
}

export const BOSS_REMATCH_MODIFIERS: BossRematchModifierDef[] = [
  {
    id: 'mod_iron_will',
    name: 'Iron Resolve',
    shortTag: '+30% Boss HP',
    description: 'Boss gains +30% vitality and steadier stagger poise for a true endurance duel.',
    accentHex: '#94a3b8',
    bonusGoldPct: 35,
    bonusShards: 1,
    bossHpMult: 1.3,
    bossSpeedMult: 1.0,
    playerDmgMult: 1.0,
    incomingDmgMult: 1.05,
    synergyGainMult: 1.0,
  },
  {
    id: 'mod_relentless',
    name: 'Relentless Tempo',
    shortTag: 'Faster Boss AI',
    description: 'Boss recovers 22% faster between sequences and adapts quicker to repeated combos.',
    accentHex: '#f59e0b',
    bonusGoldPct: 40,
    bonusShards: 1,
    bossHpMult: 1.05,
    bossSpeedMult: 1.22,
    playerDmgMult: 1.0,
    incomingDmgMult: 1.15,
    synergyGainMult: 1.05,
  },
  {
    id: 'mod_fragile_edge',
    name: 'Glass Sovereign',
    shortTag: 'High Risk · High Damage',
    description: 'Jacky deals +35% damage, but enemy strikes hit 45% harder. Master parries & dodges.',
    accentHex: '#ef4444',
    bonusGoldPct: 45,
    bonusShards: 2,
    bossHpMult: 1.0,
    bossSpeedMult: 1.08,
    playerDmgMult: 1.35,
    incomingDmgMult: 1.45,
    synergyGainMult: 1.15,
  },
  {
    id: 'mod_flame_bond',
    name: 'Draconic Crucible',
    shortTag: 'Arena Hazards · +40% Synergy',
    description: 'Elemental battlefield surges occur frequently while Dragon Synergy builds 40% faster.',
    accentHex: '#f97316',
    bonusGoldPct: 50,
    bonusShards: 2,
    bossHpMult: 1.15,
    bossSpeedMult: 1.1,
    playerDmgMult: 1.05,
    incomingDmgMult: 1.15,
    synergyGainMult: 1.4,
  },
];

// ---------------------------------------------------------------------------
// 3. Expanded Dynamic Battlefield Events (Appended to World Events Pool)
// ---------------------------------------------------------------------------

export interface BattlefieldEventMeta {
  difficulty: 'Skirmish' | 'Tactical' | 'Heroic';
  spawnArchetype: 'royal_soldier' | 'dark_knight' | 'masked_rider' | 'undead_warrior' | 'sky_drake' | 'giant_warrior';
  enemyCount: number;
  hasCommander?: boolean;
  hasCaptive?: boolean;
}

export const EXPANSION_X_BATTLEFIELD_EVENTS: Array<DynamicWorldEventTemplate & BattlefieldEventMeta> = [
  {
    id: 'dwe_royal_convoy_ambush',
    title: 'Royal Convoy Ambush',
    kingdom: 'aurevian',
    kind: 'settlement_defense',
    pos: { x: 46, z: 76 },
    description: 'Masked raiders have cornered a royal supply wagon along the Golden Bridge road.',
    objectiveText: 'Defeat the ambushers and protect the convoy escorts',
    rewardXp: 210,
    rewardGold: 165,
    rewardShards: 1,
    difficulty: 'Tactical',
    spawnArchetype: 'masked_rider',
    enemyCount: 3,
    hasCommander: true,
  },
  {
    id: 'dwe_silverwyn_caravan_guard',
    title: 'Merchant Caravan Protection',
    kingdom: 'silverwyn',
    kind: 'traveller_rescue',
    pos: { x: -82, z: 26 },
    description: 'A traveling Silverwyn alchemy caravan is besieged by marsh stalkers near the forest ford.',
    objectiveText: 'Drive back the raiders and free the trapped merchants',
    rewardXp: 225,
    rewardGold: 185,
    rewardShards: 1,
    difficulty: 'Tactical',
    spawnArchetype: 'dark_knight',
    enemyCount: 3,
    hasCaptive: true,
  },
  {
    id: 'dwe_ebonreach_shadow_patrol',
    title: 'Traveling Dread Patrol',
    kingdom: 'ebonreach',
    kind: 'wandering_elite',
    pos: { x: -64, z: -58 },
    description: 'An armored commander leads a roving undead patrol across the misty causeway.',
    objectiveText: 'Intercept the traveling patrol and shatter their commander',
    rewardXp: 260,
    rewardGold: 210,
    rewardShards: 2,
    difficulty: 'Heroic',
    spawnArchetype: 'undead_warrior',
    enemyCount: 4,
    hasCommander: true,
  },
  {
    id: 'dwe_thornhelm_guardian_wake',
    title: 'Ancient Guardian Awakening',
    kingdom: 'thornhelm',
    kind: 'ancient_ruin',
    pos: { x: -46, z: -136 },
    description: 'Frost-forged sentinels have awakened near the northern rune cairns.',
    objectiveText: 'Subdue the awakened guardians before they march on the village',
    rewardXp: 280,
    rewardGold: 230,
    rewardShards: 2,
    difficulty: 'Heroic',
    spawnArchetype: 'giant_warrior',
    enemyCount: 3,
    hasCommander: true,
  },
  {
    id: 'dwe_drakemoor_sky_sighting',
    title: 'Corrupted Sky-Drake Raid',
    kingdom: 'drakemoor',
    kind: 'dragon_sighting',
    pos: { x: 118, z: -34 },
    description: 'Corrupted sky drakes are circling the caldera lookout towers with Fermix roaring a challenge.',
    objectiveText: 'Join Fermix to drive off the aerial raiding drakes',
    rewardXp: 300,
    rewardGold: 250,
    rewardShards: 2,
    difficulty: 'Heroic',
    spawnArchetype: 'sky_drake',
    enemyCount: 3,
  },
  {
    id: 'dwe_wandering_blade_duel',
    title: 'Wandering Elite Champion',
    kingdom: 'aurevian',
    kind: 'wandering_elite',
    pos: { x: -16, z: 34 },
    description: 'A legendary wandering duelist awaits a worthy opponent to test their fighting style.',
    objectiveText: 'Best the wandering champion in an honorable clash of steel',
    rewardXp: 240,
    rewardGold: 195,
    rewardShards: 1,
    difficulty: 'Skirmish',
    spawnArchetype: 'royal_soldier',
    enemyCount: 2,
    hasCommander: true,
  },
];

// ---------------------------------------------------------------------------
// 4. Hidden Exploration Chambers, Dragon Perches & Rare Wildlife (Expansion X)
// ---------------------------------------------------------------------------

export interface HiddenChamberDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  kind: 'hidden_vault' | 'dragon_perch' | 'relic_investigation' | 'puzzle_chamber';
  pos: Vec2;
  altitude?: number;
  requiresFlight?: boolean;
  clue: string;
  loreEntry: string;
  rewardXp: number;
  rewardGold: number;
  rewardShards: number;
  accentHex: string;
}

export const HIDDEN_CHAMBERS: HiddenChamberDef[] = [
  {
    id: 'chamber_sun_king_vault',
    name: 'Vault of the Sun-King',
    kingdom: 'aurevian',
    kind: 'hidden_vault',
    pos: { x: 64, z: 122 },
    clue: 'A sealed sandstone archway hidden behind Aurevian’s terraced gardens.',
    loreEntry:
      'Before the palace bridge stood, Aurevian’s founders stored treaties of peace between riders and crowns within this gilded chamber.',
    rewardXp: 220,
    rewardGold: 180,
    rewardShards: 2,
    accentHex: '#f5b942',
  },
  {
    id: 'chamber_starlight_mirror',
    name: 'Starlight Mirror Grotto',
    kingdom: 'silverwyn',
    kind: 'puzzle_chamber',
    pos: { x: -146, z: 86 },
    clue: 'Follow the luminous silver fireflies west of the Silver Tree.',
    loreEntry:
      'Ancient Sylvan scholars aligned quartz prisms here to read the constellations and chart safe migration paths for Elder Dragons.',
    rewardXp: 240,
    rewardGold: 195,
    rewardShards: 2,
    accentHex: '#2dd4bf',
  },
  {
    id: 'chamber_mire_crown_crypt',
    name: 'Mire-Crown Relic Crypt',
    kingdom: 'ebonreach',
    kind: 'relic_investigation',
    pos: { x: -132, z: -108 },
    clue: 'Sunken lantern pillars mark a forgotten reliquary in the deep fen.',
    loreEntry:
      'Inscriptions on the obsidian dais prove Ebonreach was once a lush river-haven before the First Sundering darkened its waters.',
    rewardXp: 260,
    rewardGold: 215,
    rewardShards: 2,
    accentHex: '#a855f7',
  },
  {
    id: 'chamber_frostgiant_perch',
    name: 'Frostgiant Sky-Spire Perch',
    kingdom: 'thornhelm',
    kind: 'dragon_perch',
    pos: { x: 48, z: -176 },
    altitude: 16,
    requiresFlight: true,
    clue: 'A towering snow-carved dragon roost overlooking Thornhelm’s glacial peaks.',
    loreEntry:
      'Elder Giants carved wind-sheltered ledges high on the ridge so weary dragons could rest above the blizzard line.',
    rewardXp: 280,
    rewardGold: 230,
    rewardShards: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'chamber_obsidian_egg_vault',
    name: 'Obsidian Ember Reliquary',
    kingdom: 'drakemoor',
    kind: 'dragon_perch',
    pos: { x: 174, z: -112 },
    altitude: 14,
    requiresFlight: true,
    clue: 'Fly east above the basalt spires where magma rivers converge.',
    loreEntry:
      'Warm volcanic vents cradle ancient draconic memory-stones that echo Fermix’s ancestral songs across the caldera.',
    rewardXp: 310,
    rewardGold: 260,
    rewardShards: 3,
    accentHex: '#f97316',
  },
];

export const EXPANSION_X_RARE_WILDLIFE: RareWildlifeDef[] = [
  {
    id: 'wild_suncrest_falcon',
    name: 'Suncrest Golden Falcon',
    kingdom: 'aurevian',
    pos: { x: 34, z: 128 },
    colorHex: 0xf5b942,
    accentHex: 0xfef3c7,
    scale: 1.05,
    flies: true,
    notes: 'A regal golden raptor said to circle above riders who carry the Last Flame.',
    rewardXp: 110,
  },
  {
    id: 'wild_aurora_lynx',
    name: 'Aurora Frost-Lynx',
    kingdom: 'thornhelm',
    pos: { x: -62, z: -162 },
    colorHex: 0x7dd3fc,
    accentHex: 0xe0f2fe,
    scale: 1.15,
    flies: false,
    notes: 'Its silver fur shimmers with faint northern light as it prowls silent snowdrifts.',
    rewardXp: 125,
  },
  {
    id: 'wild_ember_phoenix_finch',
    name: 'Caldera Ember-Plume',
    kingdom: 'drakemoor',
    pos: { x: 144, z: -96 },
    colorHex: 0xf97316,
    accentHex: 0xfde047,
    scale: 1.0,
    flies: true,
    notes: 'A luminous volcanic songbird that nests safely near Elder Dragon roosts.',
    rewardXp: 135,
  },
];

// ---------------------------------------------------------------------------
// 5. Kingdom Reputation Milestones (Trusted -> Honored -> Living Legend)
// ---------------------------------------------------------------------------

export interface KingdomReputationTier {
  tier: 1 | 2 | 3;
  label: 'Trusted' | 'Honored' | 'Living Legend';
  requiredScore: number;
  rewardGold: number;
  rewardShards: number;
  merchantDiscountPct: number;
  titleReward?: string;
  perkSummary: string;
}

export const KINGDOM_REPUTATION_TIERS: KingdomReputationTier[] = [
  {
    tier: 1,
    label: 'Trusted',
    requiredScore: 30,
    rewardGold: 140,
    rewardShards: 1,
    merchantDiscountPct: 5,
    perkSummary: '5% regional merchant discount & villagers greet Jacky by name',
  },
  {
    tier: 2,
    label: 'Honored',
    requiredScore: 65,
    rewardGold: 260,
    rewardShards: 2,
    merchantDiscountPct: 10,
    perkSummary: '10% regional merchant discount & guards actively rally near you',
  },
  {
    tier: 3,
    label: 'Living Legend',
    requiredScore: 100,
    rewardGold: 420,
    rewardShards: 3,
    merchantDiscountPct: 15,
    perkSummary: '15% regional merchant discount & Sovereign Kingdom Title unlocked',
  },
];

export const KINGDOM_LEGEND_TITLES: Record<KingdomId, string> = {
  aurevian: 'Golden Protector of Aurevian',
  silverwyn: 'Starlight Warden of Silverwyn',
  ebonreach: 'Dawnbringer of Ebonreach',
  thornhelm: 'Frost-Sworn Champion of Thornhelm',
  drakemoor: 'Sovereign Flame of Drakemoor',
};

export function computeKingdomReputationScore(progress: PlayerProgress, kingdom: KingdomId): number {
  let score = 10; // Base traveler standing
  if (progress.awakenedFlames.includes(kingdom)) score += 28;
  if ((progress.completedSanctuaries ?? []).includes(kingdom)) score += 18;
  if ((progress.claimedKingdomMastery ?? []).includes(kingdom)) score += 15;

  // Settlement upgrades tied to kingdom
  const kingdomSettlementMap: Record<KingdomId, string[]> = {
    aurevian: ['briar_watchtower'],
    drakemoor: ['ashbourne_bazaar'],
    silverwyn: ['silverwyn_pier'],
    thornhelm: ['thornhelm_beacon'],
    ebonreach: [],
  };
  for (const sId of kingdomSettlementMap[kingdom]) {
    if ((progress.settlementUpgrades ?? []).includes(sId as PlayerProgress['settlementUpgrades'][number])) {
      score += 18;
    }
  }

  // Hidden chambers in kingdom
  const chambersInKingdom = HIDDEN_CHAMBERS.filter(
    (c) => c.kingdom === kingdom && (progress.discoveredChambers ?? []).includes(c.id)
  ).length;
  score += chambersInKingdom * 18;

  // Dynamic world events completed overall contribute regional renown
  const worldEventsDone = (progress.completedWorldEvents ?? []).length;
  score += Math.min(20, worldEventsDone * 5);

  // War encounters completed contribute kingdom glory
  const warClears = Object.values(progress.completedWarEncounters ?? {}).filter(
    (r) => (r?.completions ?? 0) > 0
  ).length;
  score += Math.min(18, warClears * 6);

  return Math.min(100, score);
}

// ---------------------------------------------------------------------------
// 6. Advanced Equipment Ascension (+6 to +8)
// ---------------------------------------------------------------------------

export function getAscensionCost(currentRank: number): {
  gold: number;
  shards: number;
  dragonsteel: number;
  emberCores: number;
} {
  const tier = Math.max(1, currentRank - 4); // rank 5->6 is tier 1, 6->7 tier 2, 7->8 tier 3
  return {
    gold: 240 + tier * 140,
    shards: 2 + tier,
    dragonsteel: tier,
    emberCores: Math.max(1, tier - 1),
  };
}

// ---------------------------------------------------------------------------
// 7. Expansion X Achievements & Cosmetics
// ---------------------------------------------------------------------------

export const EXPANSION_X_COSMETICS: CosmeticItemDef[] = [
  {
    id: 'outfit_living_sovereign',
    name: 'Living Legend Sovereign Plate',
    slot: 'outfit',
    description: 'Royal obsidian-and-gold armor etched with the sigils of all five kingdoms.',
    unlockHint: 'Reach Living Legend reputation in 3 kingdoms or unlock all 4 Signature Moves',
    tunicColor: 0x1e2230,
    trimColor: 0xf5b942,
    cloakHex: '#d4a359',
  },
  {
    id: 'blade_astral_dawn',
    name: 'Astral Dawn Edge',
    slot: 'blade_style',
    description: 'A luminous celestial blade aura forged from starlight and ancient dragonfire.',
    unlockHint: 'Clear a Boss Rematch with at least 2 active Modifiers',
    bladeColor: 0xfef3c7,
    glowColor: 0x38bdf8,
  },
];

export const EXPANSION_X_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_signature_master',
    title: 'Master of Signature Arts',
    category: 'combat',
    description: 'Unlock all 4 Fighting Style Signature Moves.',
    rewardGold: 420,
    rewardCosmeticId: 'outfit_living_sovereign',
  },
  {
    id: 'ach_modifier_victor',
    title: 'Crucible Challenger',
    category: 'trials',
    description: 'Defeat a Boss Rematch with 2 or more active Rematch Modifiers.',
    rewardGold: 450,
    rewardCosmeticId: 'blade_astral_dawn',
  },
  {
    id: 'ach_chamber_seeker',
    title: 'Keeper of Hidden Vaults',
    category: 'exploration',
    description: 'Discover all 5 Hidden Chambers and Dragon Perches across Eldoria.',
    rewardGold: 380,
  },
  {
    id: 'ach_living_legend_renown',
    title: 'Living Legend of the Five Kingdoms',
    category: 'story',
    description: 'Claim Tier 3 (Living Legend) reputation in at least 3 kingdoms.',
    rewardGold: 520,
  },
  {
    id: 'ach_ascendant_smith',
    title: 'Ascendant Forge Master',
    category: 'combat',
    description: 'Ascend any weapon or armor past +5 to Ascendant Rank (+6 or higher).',
    rewardGold: 340,
  },
];
