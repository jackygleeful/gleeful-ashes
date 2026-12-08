import { AchievementDef, CosmeticItemDef } from './legendData';
import type {
  CompanionQuestlineDef,
  DynamicWorldEventTemplate,
  SettlementProjectDef,
} from './legacyData';
import type { TrainingDrillDef } from './warData';
import {
  AscendedFermixAbilityId,
  CovenantTrialModifierId,
  EternalImprintId,
  FightingStyleId,
  KingdomId,
  LegendaryEnemyArchetypeId,
  PlayerProgress,
  Vec2,
} from './types';

// ============================================================================
// ULTIMATE EXPANSION XII — THE ASCENSION OF THE FIVE FLAMES
// Additive data registries for Ancient Covenant Trials, Eternal Crucible
// Gauntlets, Ascended Fermix Mastery, Sky Exploration, 5 Elite Archetypes,
// Eternal Imprints, Kingdom Restoration/Festivals & Companion Adventures.
// ============================================================================

// ----------------------------------------------------------------------------
// 1. Five Flames Mastery — Ancient Covenant Challenges (Living Promises)
// ----------------------------------------------------------------------------

export interface CovenantTrialModifierDef {
  id: CovenantTrialModifierId;
  name: string;
  shortTag: string;
  description: string;
  bonusGoldPct: number;
  bonusEssence: number;
  accentHex: string;
}

export const COVENANT_TRIAL_MODIFIERS: CovenantTrialModifierDef[] = [
  {
    id: 'cmod_oath_of_silence',
    name: 'Oath of Vigilance',
    shortTag: 'Vigilance',
    description: 'Ancient arena pulse hazards cycle 35% faster and require agile positioning.',
    bonusGoldPct: 30,
    bonusEssence: 1,
    accentHex: '#38bdf8',
  },
  {
    id: 'cmod_unyielding_foes',
    name: 'Unyielding Guardians',
    shortTag: 'Unyielding',
    description: 'Trial adversaries gain +35% vitality and stronger posture resilience.',
    bonusGoldPct: 35,
    bonusEssence: 1,
    accentHex: '#f59e0b',
  },
  {
    id: 'cmod_ember_eclipse',
    name: 'Ember Eclipse',
    shortTag: 'Eclipse',
    description: 'Stamina regenerates 25% slower, rewarding Perfect Parries and clean timing.',
    bonusGoldPct: 40,
    bonusEssence: 1,
    accentHex: '#a855f7',
  },
  {
    id: 'cmod_guardian_fury',
    name: 'Sovereign Guardian’s Resolve',
    shortTag: 'Resolve',
    description: 'The final Covenant Guardian enters battle flanked by two legendary elites.',
    bonusGoldPct: 45,
    bonusEssence: 2,
    accentHex: '#ef4444',
  },
];

export interface AncientCovenantTrialDef {
  id: string;
  kingdom: KingdomId;
  title: string;
  promiseName: string;
  promiseQuote: string;
  environmentSummary: string;
  puzzleDescription: string;
  arenaCenter: Vec2;
  pylonOffsets: Vec2[];
  hazardType: 'aether_wave' | 'lightning_arc' | 'shadow_rift' | 'frost_pulse' | 'fire_burst';
  eliteArchetypes: LegendaryEnemyArchetypeId[];
  guardianName: string;
  guardianTitle: string;
  guardianArchetype: LegendaryEnemyArchetypeId;
  recommendedLevel: number;
  sRankTimeSec: number;
  rewardXp: number;
  rewardGold: number;
  rewardEssence: number;
  rewardEternalEmbers: number;
  rewardTitle: string;
  rewardCosmeticId: string;
  rewardCosmeticName: string;
  journalLoreEntry: string;
  accentHex: string;
}

export const ANCIENT_COVENANT_TRIALS: AncientCovenantTrialDef[] = [
  {
    id: 'cov_aurevian_vow',
    kingdom: 'aurevian',
    title: 'Ancient Trial of the Golden Vow',
    promiseName: 'The Promise of Honor & Mercy',
    promiseQuote:
      '“The Flame of Aurevian is not a crown to seize—it is the oath to shield the weak when iron fails.”',
    environmentSummary: 'Sunlit Covenant Courtyard ringed by three dormant golden oath-pylons.',
    puzzleDescription:
      'Step near all 3 Oath Pylons to harmonize Aurevian’s living vow before the Guardian’s duel begins.',
    arenaCenter: { x: 48, z: 108 },
    pylonOffsets: [
      { x: 0, z: -13 },
      { x: -12, z: 9 },
      { x: 12, z: 9 },
    ],
    hazardType: 'aether_wave',
    eliteArchetypes: ['elite_covenant_sentinel', 'elite_dread_commander'],
    guardianName: 'Ser Aurelian, Keeper of the Golden Vow',
    guardianTitle: 'Ancient Covenant Sentinel',
    guardianArchetype: 'elite_covenant_sentinel',
    recommendedLevel: 8,
    sRankTimeSec: 85,
    rewardXp: 640,
    rewardGold: 480,
    rewardEssence: 2,
    rewardEternalEmbers: 1,
    rewardTitle: 'Keeper of the Golden Vow',
    rewardCosmeticId: 'outfit_five_flames_sovereign',
    rewardCosmeticName: 'Five Flames Sovereign Regalia',
    journalLoreEntry:
      'Harmonizing the Golden Vow confirmed that Aurevian’s Flame endures only when rulers answer to mercy.',
    accentHex: '#f5b942',
  },
  {
    id: 'cov_silverwyn_canopy',
    kingdom: 'silverwyn',
    title: 'Ancient Trial of the Living Canopy',
    promiseName: 'The Promise of Harmony & Memory',
    promiseQuote:
      '“The Flame of Silverwyn cannot be caged; it lives wherever leaf, tide, and starlight share one breath.”',
    environmentSummary: 'Moonlit Silver-Root Amphitheatre lit by floating starlight lanterns.',
    puzzleDescription:
      'Awaken the 3 Starlight Root Stones amid shifting lightning arcs to reveal the Canopy Warden.',
    arenaCenter: { x: -136, z: 74 },
    pylonOffsets: [
      { x: -13, z: -6 },
      { x: 13, z: -6 },
      { x: 0, z: 13 },
    ],
    hazardType: 'lightning_arc',
    eliteArchetypes: ['elite_void_stalker', 'elite_covenant_sentinel'],
    guardianName: 'Lyraen, Voice of the Living Canopy',
    guardianTitle: 'Elder Sylvan Guardian',
    guardianArchetype: 'elite_void_stalker',
    recommendedLevel: 9,
    sRankTimeSec: 90,
    rewardXp: 680,
    rewardGold: 520,
    rewardEssence: 2,
    rewardEternalEmbers: 1,
    rewardTitle: 'Voice of the Living Canopy',
    rewardCosmeticId: 'blade_starlight_covenant',
    rewardCosmeticName: 'Starlight Covenant Blade Aura',
    journalLoreEntry:
      'Silverwyn’s ancient trees remember every quiet promise kept between mortals and dragons across the ages.',
    accentHex: '#2dd4bf',
  },
  {
    id: 'cov_ebonreach_lantern',
    kingdom: 'ebonreach',
    title: 'Ancient Trial of the Quiet Lantern',
    promiseName: 'The Promise of Truth Through Shadow',
    promiseQuote:
      '“The Flame of Ebonreach asks no glory—only a steady lamp held high for those lost in the dark.”',
    environmentSummary: 'Sunken Marsh Lantern Causeway veiled in drifting violet mist.',
    puzzleDescription:
      'Kindle 3 Dusk Lantern Obelisks while evading Void Stalkers and marsh shadow rifts.',
    arenaCenter: { x: -74, z: -102 },
    pylonOffsets: [
      { x: -11, z: -10 },
      { x: 11, z: -10 },
      { x: 0, z: 12 },
    ],
    hazardType: 'shadow_rift',
    eliteArchetypes: ['elite_void_stalker', 'elite_dread_commander'],
    guardianName: 'Vespera, Warden of the Quiet Lantern',
    guardianTitle: 'Ancient Shadow-Bane Sentinel',
    guardianArchetype: 'elite_dread_commander',
    recommendedLevel: 10,
    sRankTimeSec: 95,
    rewardXp: 720,
    rewardGold: 560,
    rewardEssence: 2,
    rewardEternalEmbers: 2,
    rewardTitle: 'Bearer of the Quiet Lantern',
    rewardCosmeticId: 'accessory_covenant_halo',
    rewardCosmeticName: 'Five Flames Lantern Crest',
    journalLoreEntry:
      'In Ebonreach’s deepest fen, truth shines brightest not by erasing shadow, but by refusing to abandon the lost.',
    accentHex: '#c084fc',
  },
  {
    id: 'cov_thornhelm_oath',
    kingdom: 'thornhelm',
    title: 'Ancient Trial of the Mountain Oath',
    promiseName: 'The Promise of Steadfast Endurance',
    promiseQuote:
      '“The Flame of Thornhelm is forged like stone under snow—unbroken not by wrath, but by patience.”',
    environmentSummary: 'Glacial Summit Terrace surrounded by runic giant monoliths.',
    puzzleDescription:
      'Strike and attune 3 Frost-Rune Anvils amid glacial shockwaves before confronting the Mountain Titan.',
    arenaCenter: { x: -38, z: -158 },
    pylonOffsets: [
      { x: -12, z: 0 },
      { x: 12, z: 0 },
      { x: 0, z: -13 },
    ],
    hazardType: 'frost_pulse',
    eliteArchetypes: ['elite_flamebreaker', 'elite_covenant_sentinel'],
    guardianName: 'Haldor Iron-Heart, First Mountain Witness',
    guardianTitle: 'Ascended Flamebreaker Warden',
    guardianArchetype: 'elite_flamebreaker',
    recommendedLevel: 11,
    sRankTimeSec: 100,
    rewardXp: 780,
    rewardGold: 610,
    rewardEssence: 3,
    rewardEternalEmbers: 2,
    rewardTitle: 'Witness of the Mountain Oath',
    rewardCosmeticId: 'outfit_dragonscale_ascended',
    rewardCosmeticName: 'Ascended Dragonscale Warplate',
    journalLoreEntry:
      'Elder Giants carved the Mountain Oath to remind kings that true strength shelters hearth and traveler alike.',
    accentHex: '#38bdf8',
  },
  {
    id: 'cov_drakemoor_ember',
    kingdom: 'drakemoor',
    title: 'Ancient Trial of the First Ember',
    promiseName: 'The Promise of Shared Sky & Flame',
    promiseQuote:
      '“The Flame of Drakemoor belongs to neither rider nor dragon alone—it burns only when both choose freedom.”',
    environmentSummary: 'Volcanic Basalt Crown overlooking Drakemoor’s glowing caldera sky-ring.',
    puzzleDescription:
      'Attune 3 Elder Dragon Braziers while coordinating with Fermix against Sky Reavers and Flamebreakers.',
    arenaCenter: { x: 146, z: -76 },
    pylonOffsets: [
      { x: 0, z: -13 },
      { x: -12, z: 10 },
      { x: 12, z: 10 },
    ],
    hazardType: 'fire_burst',
    eliteArchetypes: ['elite_flamebreaker', 'elite_sky_reaver'],
    guardianName: 'Pyrrhos, Echo of the First Ember',
    guardianTitle: 'Ancient Twin-Flame Sovereign',
    guardianArchetype: 'elite_flamebreaker',
    recommendedLevel: 12,
    sRankTimeSec: 105,
    rewardXp: 860,
    rewardGold: 700,
    rewardEssence: 3,
    rewardEternalEmbers: 2,
    rewardTitle: 'Custodian of the Five Promises',
    rewardCosmeticId: 'blade_twin_flame_ascended',
    rewardCosmeticName: 'Twin-Flame Ascension Blade',
    journalLoreEntry:
      'At the caldera’s crest, Fermix’s flame echoed the First Covenant: five living promises renewed by choice, never dominion.',
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 2. Legendary Endgame — The Eternal Crucible (Multi-Stage Gauntlets)
// ----------------------------------------------------------------------------

export interface EternalCrucibleStageDef {
  stageNum: number;
  label: string;
  archetypes: LegendaryEnemyArchetypeId[];
  includeCommander?: boolean;
  includeBossId?: string;
}

export interface EternalCrucibleGauntletDef {
  id: string;
  title: string;
  subtitle: string;
  modeTag: 'Multi-Stage' | 'Style Mastery' | 'Dragon Co-op' | 'Survival' | 'Ascension Apex';
  kingdom: KingdomId;
  arenaCenter: Vec2;
  description: string;
  styleConditionStyle?: FightingStyleId;
  styleConditionLabel: string;
  recommendedLevel: number;
  sRankTimeSec: number;
  aRankTimeSec: number;
  bRankTimeSec: number;
  stages: EternalCrucibleStageDef[];
  rewardXp: number;
  rewardGold: number;
  rewardEssence: number;
  rewardEternalEmbers: number;
  rewardTitle: string;
  rewardCosmeticId?: string;
  rewardCosmeticName?: string;
  accentHex: string;
}

export const ETERNAL_CRUCIBLE_GAUNTLETS: EternalCrucibleGauntletDef[] = [
  {
    id: 'ec_five_vanguards',
    title: 'Gauntlet of the Five Vanguards',
    subtitle: '3-Stage Elite & Commander Clash',
    modeTag: 'Multi-Stage',
    kingdom: 'aurevian',
    arenaCenter: { x: 24, z: 72 },
    description:
      'Face escalating combinations of Flamebreakers, Void Stalkers, and Covenant Sentinels led by a Dread Commander and an Echo Boss finale.',
    styleConditionLabel: 'Clear using any Fighting Style with 6+ Combo Streak',
    recommendedLevel: 8,
    sRankTimeSec: 95,
    aRankTimeSec: 130,
    bRankTimeSec: 175,
    stages: [
      { stageNum: 1, label: 'Stage I · Vanguard Skirmish', archetypes: ['elite_flamebreaker', 'elite_void_stalker'] },
      { stageNum: 2, label: 'Stage II · Dread Formation', archetypes: ['elite_covenant_sentinel', 'elite_dread_commander'], includeCommander: true },
      { stageNum: 3, label: 'Stage III · Crucible Warden Finale', archetypes: ['elite_flamebreaker', 'elite_void_stalker'], includeBossId: 'boss_malrik' },
    ],
    rewardXp: 700,
    rewardGold: 540,
    rewardEssence: 2,
    rewardEternalEmbers: 2,
    rewardTitle: 'Crucible Vanguard',
    accentHex: '#f5b942',
  },
  {
    id: 'ec_blade_dancer_tempest',
    title: 'Blade-Dancer’s Style Crucible',
    subtitle: 'Style Mastery & Precision Flow',
    modeTag: 'Style Mastery',
    kingdom: 'silverwyn',
    arenaCenter: { x: -116, z: 46 },
    description:
      'Agile Void Stalkers and Covenant Sentinels test dodge precision, Perfect Parries, and swift Signature Move chains.',
    styleConditionStyle: 'swift_blade',
    styleConditionLabel: 'Style Bonus: Complete while attuned to Swift Blade or Arcane Warrior',
    recommendedLevel: 9,
    sRankTimeSec: 90,
    aRankTimeSec: 125,
    bRankTimeSec: 165,
    stages: [
      { stageNum: 1, label: 'Stage I · Shadow Flankers', archetypes: ['elite_void_stalker', 'elite_void_stalker'] },
      { stageNum: 2, label: 'Stage II · Arcane Bulwark', archetypes: ['elite_covenant_sentinel', 'elite_void_stalker'] },
      { stageNum: 3, label: 'Stage III · Sovereign Duelist', archetypes: ['elite_covenant_sentinel', 'elite_dread_commander'], includeBossId: 'boss_warden' },
    ],
    rewardXp: 760,
    rewardGold: 590,
    rewardEssence: 2,
    rewardEternalEmbers: 2,
    rewardTitle: 'Master of Flowing Steel',
    rewardCosmeticId: 'blade_starlight_covenant',
    rewardCosmeticName: 'Starlight Covenant Blade Aura',
    accentHex: '#38bdf8',
  },
  {
    id: 'ec_twin_flame_sky_earth',
    title: 'Twin-Flame Sky & Earth Crucible',
    subtitle: 'Dragon Cooperation & Aerial Intercepts',
    modeTag: 'Dragon Co-op',
    kingdom: 'drakemoor',
    arenaCenter: { x: 128, z: -64 },
    description:
      'Coordinate ground steel with Fermix’s Inferno Wing Guard, Celestial Flame Dive, and Elder Dragon Roar against Sky Reavers and Flamebreakers.',
    styleConditionStyle: 'dragon_guardian',
    styleConditionLabel: 'Style Bonus: Fight beside Fermix (Dragon Guardian bonus)',
    recommendedLevel: 10,
    sRankTimeSec: 105,
    aRankTimeSec: 145,
    bRankTimeSec: 190,
    stages: [
      { stageNum: 1, label: 'Stage I · Sky Reaver Dive', archetypes: ['elite_sky_reaver', 'elite_flamebreaker'] },
      { stageNum: 2, label: 'Stage II · Caldera Legion', archetypes: ['elite_sky_reaver', 'elite_dread_commander', 'elite_flamebreaker'], includeCommander: true },
      { stageNum: 3, label: 'Stage III · Cindermaw Ascendant', archetypes: ['elite_sky_reaver'], includeBossId: 'boss_cindermaw' },
    ],
    rewardXp: 840,
    rewardGold: 660,
    rewardEssence: 3,
    rewardEternalEmbers: 2,
    rewardTitle: 'Twin-Flame Sky Commander',
    rewardCosmeticId: 'accessory_fermix_crown',
    rewardCosmeticName: 'Ascended Fermix Wing Crest',
    accentHex: '#f97316',
  },
  {
    id: 'ec_bastion_survival',
    title: 'Bastion of the Unbroken',
    subtitle: '4-Stage Endurance Survival Gauntlet',
    modeTag: 'Survival',
    kingdom: 'thornhelm',
    arenaCenter: { x: -16, z: -136 },
    description:
      'Endure four consecutive waves of heavy Flamebreakers, Covenant Sentinels, and Dread Commanders with limited breathing room.',
    styleConditionStyle: 'heavy_vanguard',
    styleConditionLabel: 'Style Bonus: Endure with Heavy Vanguard or 0 defeats',
    recommendedLevel: 11,
    sRankTimeSec: 120,
    aRankTimeSec: 165,
    bRankTimeSec: 215,
    stages: [
      { stageNum: 1, label: 'Wave I · Iron Breakers', archetypes: ['elite_flamebreaker', 'elite_flamebreaker'] },
      { stageNum: 2, label: 'Wave II · Frost Sentinels', archetypes: ['elite_covenant_sentinel', 'elite_void_stalker'] },
      { stageNum: 3, label: 'Wave III · Warhorn Surge', archetypes: ['elite_dread_commander', 'elite_flamebreaker', 'elite_void_stalker'], includeCommander: true },
      { stageNum: 4, label: 'Wave IV · Unbroken Apex', archetypes: ['elite_covenant_sentinel', 'elite_flamebreaker'], includeBossId: 'boss_vexor' },
    ],
    rewardXp: 920,
    rewardGold: 740,
    rewardEssence: 3,
    rewardEternalEmbers: 3,
    rewardTitle: 'The Unbroken Bastion',
    accentHex: '#60a5fa',
  },
  {
    id: 'ec_ascension_apex',
    title: 'The Eternal Crucible: Ascension Apex',
    subtitle: '4-Stage Ultimate Legendary Gauntlet',
    modeTag: 'Ascension Apex',
    kingdom: 'drakemoor',
    arenaCenter: { x: 158, z: -92 },
    description:
      'Eldoria’s pinnacle optional combat trial: every legendary archetype unites before an Ascended Vaelthar Sovereign confrontation.',
    styleConditionLabel: 'Style Bonus: Master all combat tools — Parries, Signatures & Fermix',
    recommendedLevel: 13,
    sRankTimeSec: 135,
    aRankTimeSec: 185,
    bRankTimeSec: 240,
    stages: [
      { stageNum: 1, label: 'Stage I · Shadow & Iron', archetypes: ['elite_flamebreaker', 'elite_void_stalker', 'elite_covenant_sentinel'] },
      { stageNum: 2, label: 'Stage II · Sky & Warhorn', archetypes: ['elite_sky_reaver', 'elite_dread_commander', 'elite_sky_reaver'], includeCommander: true },
      { stageNum: 3, label: 'Stage III · Five Flames Mirror', archetypes: ['elite_covenant_sentinel', 'elite_flamebreaker', 'elite_void_stalker'] },
      { stageNum: 4, label: 'Stage IV · Ascended Sovereign Finale', archetypes: ['elite_dread_commander'], includeBossId: 'boss_vaelthar' },
    ],
    rewardXp: 1200,
    rewardGold: 980,
    rewardEssence: 4,
    rewardEternalEmbers: 4,
    rewardTitle: 'Ascended Champion of the Five Flames',
    rewardCosmeticId: 'outfit_ascension_apex',
    rewardCosmeticName: 'Ascension Apex Eternal Armor',
    accentHex: '#fde047',
  },
];

export function computeCrucibleGauntletRank(
  gauntlet: EternalCrucibleGauntletDef,
  elapsedSec: number,
  styleBonusMet: boolean
): 'S' | 'A' | 'B' | 'C' {
  const effectiveSec = styleBonusMet ? elapsedSec * 0.9 : elapsedSec;
  if (effectiveSec <= gauntlet.sRankTimeSec) return 'S';
  if (effectiveSec <= gauntlet.aRankTimeSec) return 'A';
  if (effectiveSec <= gauntlet.bRankTimeSec) return 'B';
  return 'C';
}

// ----------------------------------------------------------------------------
// 3. Fermix — Ascended Dragon Mastery (Beyond Bond Level 12)
// ----------------------------------------------------------------------------

export interface AscendedBondInfo {
  isAscendedUnlocked: boolean;
  ascendedTier: number; // 0..6
  tierRoman: string;
  tierTitle: string;
  currentXp: number;
  nextTierXp: number;
  bonusFirePct: number;
  bonusWardSec: number;
  bonusSynergyPct: number;
}

export function computeAscendedDragonBond(dragonBondXp: number): AscendedBondInfo {
  // Bond Level 12 threshold in legendData is 2600 XP
  const baseFloor = 2600;
  const romans = ['—', 'I', 'II', 'III', 'IV', 'V', 'VI'];
  const titles = [
    'Approaching Ascension (Reach Bond Lv 12)',
    'Ascended Spark',
    'Winged Covenant Keeper',
    'Celestial Ember Partner',
    'Sovereign of the Twin Flame',
    'Elder Sky-Guardian',
    'Ascended Legend of Five Flames',
  ];
  const stepXp = 450;
  if (dragonBondXp < baseFloor) {
    return {
      isAscendedUnlocked: false,
      ascendedTier: 0,
      tierRoman: '—',
      tierTitle: titles[0],
      currentXp: Math.max(0, dragonBondXp),
      nextTierXp: baseFloor,
      bonusFirePct: 0,
      bonusWardSec: 0,
      bonusSynergyPct: 0,
    };
  }
  const excess = dragonBondXp - baseFloor;
  const tier = Math.min(6, Math.floor(excess / stepXp) + 1);
  const tierFloor = (tier - 1) * stepXp;
  return {
    isAscendedUnlocked: true,
    ascendedTier: tier,
    tierRoman: romans[tier] ?? 'VI',
    tierTitle: titles[tier] ?? titles[6],
    currentXp: tier >= 6 ? stepXp : excess - tierFloor,
    nextTierXp: stepXp,
    bonusFirePct: tier * 8,
    bonusWardSec: Number((tier * 0.6).toFixed(1)),
    bonusSynergyPct: tier * 7,
  };
}

export interface AscendedFermixAbilityDef {
  id: AscendedFermixAbilityId;
  name: string;
  hotkey: string;
  category: 'Defensive' | 'Aerial Strike' | 'Co-op Follow-Up' | 'Emergency' | 'Control' | 'Passive Sync';
  cooldownSec: number;
  requiredAscendedTier: number;
  unlockCostGold: number;
  unlockCostEssence: number;
  summary: string;
  effectText: string;
  accentHex: string;
}

export const ASCENDED_FERMIX_ABILITIES: AscendedFermixAbilityDef[] = [
  {
    id: 'inferno_wing_guard',
    name: 'Inferno Wing Guard',
    hotkey: 'Shift+1 / Touch',
    category: 'Defensive',
    cooldownSec: 16,
    requiredAscendedTier: 0,
    unlockCostGold: 220,
    unlockCostEssence: 0,
    summary:
      'Fermix sweeps his wings around Jacky, weaving a radiant flame barrier that absorbs incoming damage and scorches attackers.',
    effectText: '7s Radiant Flame Barrier (-42% damage taken + counter-burn)',
    accentHex: '#f97316',
  },
  {
    id: 'celestial_flame_dive',
    name: 'Celestial Flame Dive',
    hotkey: 'Shift+2 / Touch',
    category: 'Aerial Strike',
    cooldownSec: 18,
    requiredAscendedTier: 0,
    unlockCostGold: 260,
    unlockCostEssence: 1,
    summary:
      'Fermix vaults skyward and plunges down in a blazing golden comet against ground targets, shattering enemy guards.',
    effectText: 'Massive AoE Comet Impact · Shatters Shields & Staggers Elites',
    accentHex: '#f5b942',
  },
  {
    id: 'twin_flame_pursuit',
    name: 'Twin-Flame Pursuit',
    hotkey: 'Auto on Heavy/Sig',
    category: 'Co-op Follow-Up',
    cooldownSec: 7,
    requiredAscendedTier: 0,
    unlockCostGold: 240,
    unlockCostEssence: 1,
    summary:
      'Whenever Jacky lands a Charged Heavy or Signature Move, Fermix streaks forward with a synchronized flame-claw pursuit strike.',
    effectText: 'Automatic Coordinated Follow-Up Strike (+65% Flame Damage)',
    accentHex: '#fb923c',
  },
  {
    id: 'guardians_last_stand',
    name: 'Guardian’s Last Stand',
    hotkey: 'Auto Emergency',
    category: 'Emergency',
    cooldownSec: 55,
    requiredAscendedTier: 0,
    unlockCostGold: 300,
    unlockCostEssence: 1,
    summary:
      'When Jacky falls below 28% Vitality in battle, Fermix intervenes with a protective shockwave, temporary ward, and vitality surge.',
    effectText: 'Emergency Rescue: Knockback Shockwave + 38% HP Restore + 5s Shield',
    accentHex: '#ef4444',
  },
  {
    id: 'elder_dragon_roar',
    name: 'Elder Dragon Roar',
    hotkey: 'Shift+3 / Touch',
    category: 'Control',
    cooldownSec: 20,
    requiredAscendedTier: 0,
    unlockCostGold: 280,
    unlockCostEssence: 1,
    summary:
      'Fermix unleashes an ancient Elder Dragon bellow that staggers surrounding enemies, cancels Dread Commander rallies, and opens ripostes.',
    effectText: 'Wide-Area 3.2s Stagger · Cancels Boss/Commander Rallies',
    accentHex: '#fde047',
  },
  {
    id: 'flamebound_sync',
    name: 'Flamebound Synchronization',
    hotkey: 'Passive Bond',
    category: 'Passive Sync',
    cooldownSec: 0,
    requiredAscendedTier: 0,
    unlockCostGold: 340,
    unlockCostEssence: 2,
    summary:
      'Deepens Jacky and Fermix’s shared battle rhythm, boosting all combination finishers, signature assists, and synergy generation.',
    effectText: '+28% Team Finisher & Signature Assist Power · +22% Synergy Gain',
    accentHex: '#c084fc',
  },
];

// ----------------------------------------------------------------------------
// 4. Advanced Dragon Flight & Sky Exploration
// ----------------------------------------------------------------------------

export interface MasterFlightCourseDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  difficulty: 'Master' | 'Ascended';
  goldTimeSec: number;
  points: [number, number, number][];
}

export const EXPANSION_XII_FLIGHT_COURSES: MasterFlightCourseDef[] = [
  {
    id: 'course_ascended_skyborne',
    name: 'Skyborne Citadel Zenith Slalom',
    kingdom: 'aurevian',
    difficulty: 'Master',
    goldTimeSec: 29,
    points: [
      [18, 38, -74],
      [42, 46, -92],
      [26, 52, -118],
      [-8, 48, -112],
      [-22, 42, -84],
      [14, 44, -64],
    ],
  },
  {
    id: 'course_aurora_shear',
    name: 'Thornhelm Aurora Jetstream Run',
    kingdom: 'thornhelm',
    difficulty: 'Master',
    goldTimeSec: 31,
    points: [
      [-12, 34, -138],
      [-48, 44, -162],
      [-88, 50, -172],
      [-126, 46, -148],
      [-74, 40, -124],
      [-28, 38, -134],
    ],
  },
  {
    id: 'course_five_flames_grand',
    name: 'Grand Ascension Ring Circuit',
    kingdom: 'drakemoor',
    difficulty: 'Ascended',
    goldTimeSec: 34,
    points: [
      [112, 36, -42],
      [154, 48, -68],
      [176, 54, -102],
      [134, 52, -132],
      [96, 42, -104],
      [118, 38, -58],
    ],
  },
];

export interface SkyCurrentDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  kind: 'tailwind_updraft' | 'storm_shear';
  pos: Vec2;
  altitude: number;
  radius: number;
  pushX: number;
  pushZ: number;
  liftY: number;
  accentHex: string;
  description: string;
}

export const SKY_CURRENTS_AND_ROUTES: SkyCurrentDef[] = [
  {
    id: 'route_aurevian_sunstream',
    name: 'Aurevian Golden Updraft',
    kingdom: 'aurevian',
    kind: 'tailwind_updraft',
    pos: { x: 24, z: 36 },
    altitude: 30,
    radius: 24,
    pushX: 4,
    pushZ: -10,
    liftY: 6.5,
    accentHex: '#f5b942',
    description: 'Warm rising Covenant current connecting Briar Glen spires to the Skyborne Ruins.',
  },
  {
    id: 'route_silverwyn_gale',
    name: 'Silverwyn Starlight Slipstream',
    kingdom: 'silverwyn',
    kind: 'tailwind_updraft',
    pos: { x: -146, z: 108 },
    altitude: 32,
    radius: 24,
    pushX: -8,
    pushZ: 7,
    liftY: 5.5,
    accentHex: '#2dd4bf',
    description: 'Luminous emerald wind ribbon sweeping out toward the Whispering Isles.',
  },
  {
    id: 'route_ebonreach_squall',
    name: 'Ebonreach Shadow Crosswind',
    kingdom: 'ebonreach',
    kind: 'storm_shear',
    pos: { x: -64, z: -64 },
    altitude: 34,
    radius: 22,
    pushX: 11,
    pushZ: -6,
    liftY: -2.2,
    accentHex: '#a855f7',
    description: 'Turbulent crosswind above the dark fen — use Aerial Wind Roll [E] to cut cleanly through.',
  },
  {
    id: 'route_thornhelm_blizzard',
    name: 'Thornhelm Polar Jetstream',
    kingdom: 'thornhelm',
    kind: 'storm_shear',
    pos: { x: -86, z: -156 },
    altitude: 42,
    radius: 24,
    pushX: -10,
    pushZ: -8,
    liftY: 2.5,
    accentHex: '#38bdf8',
    description: 'High-altitude glacial wind shear rewarding expert banking between frost monoliths.',
  },
  {
    id: 'route_drakemoor_thermal',
    name: 'Caldera Volcanic Thermal Pillar',
    kingdom: 'drakemoor',
    kind: 'tailwind_updraft',
    pos: { x: 148, z: -84 },
    altitude: 34,
    radius: 26,
    pushX: 6,
    pushZ: -5,
    liftY: 9.0,
    accentHex: '#f97316',
    description: 'Mighty caldera thermal lifting riders rapidly toward the highest floating aerie vaults.',
  },
];

export interface FloatingSkyChamberDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  pos: Vec2;
  altitude: number;
  clue: string;
  loreEntry: string;
  rewardXp: number;
  rewardGold: number;
  rewardShards: number;
  rewardEssence: number;
  accentHex: string;
}

export const FLOATING_SKY_CHAMBERS: FloatingSkyChamberDef[] = [
  {
    id: 'skychamber_aurevian_vault',
    name: 'Gilded Cloud-Arch Treasury',
    kingdom: 'aurevian',
    pos: { x: 64, z: 32 },
    altitude: 46,
    clue: 'A suspended marble arch glittering high northeast of Aurevian Citadel.',
    loreEntry:
      'Ancient sky-riders stored Covenant treaties and golden compasses here beyond the reach of warring kings.',
    rewardXp: 320,
    rewardGold: 260,
    rewardShards: 2,
    rewardEssence: 1,
    accentHex: '#f5b942',
  },
  {
    id: 'skychamber_silverwyn_astrolabe',
    name: 'Floating Moon-Astrolabe',
    kingdom: 'silverwyn',
    pos: { x: -168, z: 112 },
    altitude: 48,
    clue: 'Rotating silver rings hang above the coastal mist between Silverwyn and the Whispering Isles.',
    loreEntry:
      'Elven navigators aligned these floating crystal rings with Elder Dragon migrations across five centuries.',
    rewardXp: 340,
    rewardGold: 280,
    rewardShards: 2,
    rewardEssence: 1,
    accentHex: '#2dd4bf',
  },
  {
    id: 'skychamber_thornhelm_prism',
    name: 'Aurora Prism Sanctuary',
    kingdom: 'thornhelm',
    pos: { x: -118, z: -172 },
    altitude: 52,
    clue: 'A crystal-cut glacial platform drifting high above the northern pass.',
    loreEntry:
      'Light refracted through this zenith prism once signaled truce across every frozen valley of Thornhelm.',
    rewardXp: 370,
    rewardGold: 310,
    rewardShards: 3,
    rewardEssence: 1,
    accentHex: '#38bdf8',
  },
  {
    id: 'skychamber_drakemoor_crown',
    name: 'Elder Dragon Obsidian Vault',
    kingdom: 'drakemoor',
    pos: { x: 178, z: -112 },
    altitude: 50,
    clue: 'Follow the volcanic thermal pillar above Drakemoor’s eastern basalt spires.',
    loreEntry:
      'Sealed with ancient flame-mechanisms, this aerial vault holds Covenant Essence forged by the First Dragons.',
    rewardXp: 420,
    rewardGold: 350,
    rewardShards: 3,
    rewardEssence: 2,
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 5. Legendary Enemy Evolution — 5 Elite Archetype Profiles
// ----------------------------------------------------------------------------

export interface LegendaryEnemyCodexDef {
  id: LegendaryEnemyArchetypeId;
  name: string;
  title: string;
  personality: string;
  signatureAttack: string;
  telegraphCue: string;
  weakness: string;
  homeKingdom: KingdomId;
  accentHex: string;
  primaryColorHex: number;
  secondaryColorHex: number;
  isFlying?: boolean;
}

export const LEGENDARY_ENEMY_CODEX: LegendaryEnemyCodexDef[] = [
  {
    id: 'elite_flamebreaker',
    name: 'Flamebreaker Juggernaut',
    title: 'Guard-Shattering Heavy Vanguard',
    personality: 'Relentless breaker that crushes static shields and disrupts formations.',
    signatureAttack: 'Molten Sundering Slam — wide radial shockwave that breaks standard blocks.',
    telegraphCue: 'Blazing crimson-orange seismic ring expands before impact.',
    weakness: 'Perfect Dodge flank strikes & Heavy rear counters.',
    homeKingdom: 'drakemoor',
    accentHex: '#f97316',
    primaryColorHex: 0x3a1c16,
    secondaryColorHex: 0xf97316,
  },
  {
    id: 'elite_void_stalker',
    name: 'Void Stalker',
    title: 'Deceptive Shadow Assassin',
    personality: 'Hyper-agile predator that blink-steps behind targets for sudden twin slashes.',
    signatureAttack: 'Eclipse Blink Ambush — vanishes in violet mist and lunges from your blind spot.',
    telegraphCue: 'Violet shimmer pulse & blade glint 0.65s before lunge.',
    weakness: 'Perfect Parry Riposte & Aether Wave crowd-control.',
    homeKingdom: 'ebonreach',
    accentHex: '#c084fc',
    primaryColorHex: 0x1c142c,
    secondaryColorHex: 0xc084fc,
  },
  {
    id: 'elite_covenant_sentinel',
    name: 'Covenant Sentinel',
    title: 'Ancient Runic Arcane Guardian',
    personality: 'Disciplined construct alternating impenetrable rune-wards with starlight bursts.',
    signatureAttack: 'Aether Bastion Beam — channels an expanding arcane discharge while shielded.',
    telegraphCue: 'Rotating cyan glyph halo charges around its core.',
    weakness: 'Charged Heavy Guard-Break & Arcane Interrupt spells.',
    homeKingdom: 'silverwyn',
    accentHex: '#2dd4bf',
    primaryColorHex: 0x162b33,
    secondaryColorHex: 0x2dd4bf,
  },
  {
    id: 'elite_sky_reaver',
    name: 'Sky Reaver',
    title: 'Winged Aerial Hunter',
    personality: 'Aggressive winged raider built to contest dragon riders and dive-bomb ground heroes.',
    signatureAttack: 'Crimson Talon Swoop — high-speed aerial dive-bomb across the battlefield.',
    telegraphCue: 'Scarlet wing-trail flare & shrill screech before swoop.',
    weakness: 'Aerial Wind Roll counter, Dragon Flame Breath & Celestial Flame Dive.',
    homeKingdom: 'thornhelm',
    accentHex: '#ef4444',
    primaryColorHex: 0x261a24,
    secondaryColorHex: 0xef4444,
    isFlying: true,
  },
  {
    id: 'elite_dread_commander',
    name: 'Dread Commander',
    title: 'Tactical Battlefield Officer',
    personality: 'Strategic leader who rallies nearby squads into coordinated flank pincers.',
    signatureAttack: 'Iron Warhorn Rally — grants nearby allies heightened speed and synchronized strikes.',
    telegraphCue: 'Crimson war-banner shockwave & horn blast.',
    weakness: 'Interrupt Rally with Elder Dragon Roar or Signature Move.',
    homeKingdom: 'aurevian',
    accentHex: '#f59e0b',
    primaryColorHex: 0x2a1b1f,
    secondaryColorHex: 0xf59e0b,
  },
];

// ----------------------------------------------------------------------------
// 6. Advanced Combat Techniques & Legendary Drills
// ----------------------------------------------------------------------------

export const EXPANSION_XII_DRILLS: TrainingDrillDef[] = [
  {
    id: 'drill_parry_ascension',
    tier: 'Legendary',
    title: 'Parry Ascension Counter-Chain',
    subtitle: 'Perfect Parry → Riposte → Signature Burst',
    description:
      'Master the advanced Perfect Parry follow-up sequence: deflect incoming elite strikes, trigger Sovereign Riposte, and chain into a Signature Counter.',
    goalLabel: 'Land 4 Perfect Parries or Riposte Counters',
    targetCount: 4,
    rewardXp: 280,
    rewardGold: 220,
    unlockTechniqueId: 'parry_ascension_chain',
  },
  {
    id: 'drill_aerial_crescent',
    tier: 'Advanced',
    title: 'Aerial Crescent & Plunge Mastery',
    subtitle: 'Airborne Sword Chains & Guard Shatter',
    description:
      'Launch into the air, chain extended mid-air Crescent Sword strikes, and slam down with a shockwave plunge against armored sentinels.',
    goalLabel: 'Land 5 Aerial Slashes or Plunge Strikes',
    targetCount: 5,
    rewardXp: 270,
    rewardGold: 210,
    unlockTechniqueId: 'aerial_crescent_chain',
  },
  {
    id: 'drill_spell_sword_sync',
    tier: 'Legendary',
    title: 'Aether-Flame Synchronization',
    subtitle: 'Spell-to-Sword & Fermix Combo Flow',
    description:
      'Weave elemental spells seamlessly between sword strikes and coordinate with Fermix’s Twin-Flame Pursuit for unstoppable combat momentum.',
    goalLabel: 'Trigger 4 Spell-Sword Syncs or Ascended Dragon Assists',
    targetCount: 4,
    rewardXp: 300,
    rewardGold: 240,
    unlockTechniqueId: 'spell_sword_sync',
  },
];

// ----------------------------------------------------------------------------
// 7. Legendary Equipment — Eternal Imprints & 6 Loadout Slots
// ----------------------------------------------------------------------------

export const MAX_LOADOUT_SLOTS = 6;

export interface EternalImprintDef {
  id: EternalImprintId;
  name: string;
  kingdom: KingdomId;
  preferredStyle: FightingStyleId;
  weaponBonus: string;
  armorBonus: string;
  damagePct: number;
  defenseBonus: number;
  synergyBonusPct: number;
  costGold: number;
  costEssence: number;
  costEternalEmbers: number;
  accentHex: string;
  glowColorHex: number;
}

export const ETERNAL_IMPRINTS: EternalImprintDef[] = [
  {
    id: 'imprint_aurevian_dawn',
    name: 'Eternal Imprint of Aurevian Dawn',
    kingdom: 'aurevian',
    preferredStyle: 'swift_blade',
    weaponBonus: '+10% Crit Precision · +12% Riposte Counter Damage',
    armorBonus: '+14 Defense · +15% Stamina Recovery on Dodge',
    damagePct: 10,
    defenseBonus: 14,
    synergyBonusPct: 8,
    costGold: 380,
    costEssence: 1,
    costEternalEmbers: 1,
    accentHex: '#f5b942',
    glowColorHex: 0xf5b942,
  },
  {
    id: 'imprint_silverwyn_starlight',
    name: 'Eternal Imprint of Silverwyn Starlight',
    kingdom: 'silverwyn',
    preferredStyle: 'arcane_warrior',
    weaponBonus: '+14% Spell-Sword Sync · +20% Arcane Interrupt Power',
    armorBonus: '+26 Max Magic · +12 Defense · Faster Skill Cooldown',
    damagePct: 12,
    defenseBonus: 12,
    synergyBonusPct: 10,
    costGold: 380,
    costEssence: 1,
    costEternalEmbers: 1,
    accentHex: '#2dd4bf',
    glowColorHex: 0x2dd4bf,
  },
  {
    id: 'imprint_ebonreach_veil',
    name: 'Eternal Imprint of Ebonreach Veil',
    kingdom: 'ebonreach',
    preferredStyle: 'swift_blade',
    weaponBonus: '+16% Flank & Void-Step Strike Damage · +10% Momentum',
    armorBonus: '-16% Dodge Stamina · +12 Defense · Extended Dodge I-Frames',
    damagePct: 11,
    defenseBonus: 12,
    synergyBonusPct: 8,
    costGold: 380,
    costEssence: 1,
    costEternalEmbers: 1,
    accentHex: '#c084fc',
    glowColorHex: 0xc084fc,
  },
  {
    id: 'imprint_thornhelm_bastion',
    name: 'Eternal Imprint of Thornhelm Bastion',
    kingdom: 'thornhelm',
    preferredStyle: 'heavy_vanguard',
    weaponBonus: '+18% Guard Shatter & Stagger vs Heavy Elites',
    armorBonus: '+32 Max Vitality · +18 Defense · -10% Heavy Damage Taken',
    damagePct: 9,
    defenseBonus: 18,
    synergyBonusPct: 8,
    costGold: 400,
    costEssence: 2,
    costEternalEmbers: 1,
    accentHex: '#38bdf8',
    glowColorHex: 0x38bdf8,
  },
  {
    id: 'imprint_drakemoor_twinflame',
    name: 'Eternal Imprint of Drakemoor Twin-Flame',
    kingdom: 'drakemoor',
    preferredStyle: 'dragon_guardian',
    weaponBonus: '+16% Ascended Fermix Sync · Ignites Scorched Foes',
    armorBonus: '+24 Max Vitality · +15 Defense · +1.5s Inferno Wing Guard',
    damagePct: 12,
    defenseBonus: 15,
    synergyBonusPct: 18,
    costGold: 420,
    costEssence: 2,
    costEternalEmbers: 1,
    accentHex: '#f97316',
    glowColorHex: 0xf97316,
  },
];

// ----------------------------------------------------------------------------
// 8. Kingdom Restoration, Rebuilding Projects, Festivals & Caravans
// ----------------------------------------------------------------------------

export const EXPANSION_XII_SETTLEMENT_PROJECTS: SettlementProjectDef[] = [
  {
    id: 'ebonreach_lantern_bridge',
    name: 'Ebonreach Lantern Causeway',
    settlementName: 'Ebonreach Fen Crossing',
    kingdom: 'ebonreach',
    pos: { x: -64, z: -76 },
    costGold: 320,
    costShards: 2,
    description:
      'Construct illuminated violet stone lanterns across the dark marsh so merchants and travelers can cross safely.',
    benefitText: 'Calms Ebonreach fog & unlocks the Traveling Lantern Caravan deals',
    rewardXp: 280,
  },
  {
    id: 'aurevian_covenant_plaza',
    name: 'Aurevian Covenant Festival Plaza',
    settlementName: 'Briar Glen Commons',
    kingdom: 'aurevian',
    pos: { x: -6, z: 96 },
    costGold: 360,
    costShards: 2,
    description:
      'Restore Briar Glen’s central plaza with golden banners, lanterns, and a Covenant pavilion celebrating peace.',
    benefitText: 'Unlocks the Golden Dawn Festival (+15% XP & Gold blessing)',
    rewardXp: 300,
  },
  {
    id: 'silverwyn_starlight_observatory',
    name: 'Silverwyn Starlight Sky-Sanctuary',
    settlementName: 'Moonlit Lake Terrace',
    kingdom: 'silverwyn',
    pos: { x: -112, z: 62 },
    costGold: 380,
    costShards: 3,
    description:
      'Rebuild the elevated crystal observatory overlooking Moonlit Lake to guide sky-riders and scholars.',
    benefitText: 'Boosts Magic Regen +18% & unlocks the Starlight Tide Festival',
    rewardXp: 320,
  },
  {
    id: 'drakemoor_ember_foundry',
    name: 'Drakemoor Covenant Foundry',
    settlementName: 'Ashbourne Ridge',
    kingdom: 'drakemoor',
    pos: { x: 88, z: -48 },
    costGold: 420,
    costShards: 3,
    description:
      'Establish an open-air dragonsteel smithy powered by safe caldera vents for master armorers and caravans.',
    benefitText: 'Unlocks Dragonsteel Caravan trades & the Festival of the First Ember',
    rewardXp: 350,
  },
];

export interface KingdomFestivalDef {
  kingdom: KingdomId;
  name: string;
  subtitle: string;
  requiredProjectId: SettlementProjectDef['id'];
  pos: Vec2;
  blessingText: string;
  npcQuote: string;
  rewardXp: number;
  rewardGold: number;
  accentHex: string;
}

export const KINGDOM_FESTIVALS: KingdomFestivalDef[] = [
  {
    kingdom: 'aurevian',
    name: 'Festival of the Golden Dawn',
    subtitle: 'Briar Glen Lantern Celebration',
    requiredProjectId: 'aurevian_covenant_plaza',
    pos: { x: -6, z: 96 },
    blessingText: 'Full Vitality & Magic Restore + 180 Festival Gold Gift',
    npcQuote: 'Villagers raise golden lanterns in honor of Jacky, Zevurika, and the living promise of Aurevian.',
    rewardXp: 200,
    rewardGold: 180,
    accentHex: '#f5b942',
  },
  {
    kingdom: 'silverwyn',
    name: 'Starlight Canopy Vigil',
    subtitle: 'Moonlit Lake Music & Floating Lights',
    requiredProjectId: 'silverwyn_starlight_observatory',
    pos: { x: -112, z: 62 },
    blessingText: 'Full Magic Overflow + 65 Dragon Bond XP + 180 Gold',
    npcQuote: 'Eryndor’s chimes ring across Moonlit Lake while silver fireflies dance around Fermix’s wings.',
    rewardXp: 210,
    rewardGold: 180,
    accentHex: '#2dd4bf',
  },
  {
    kingdom: 'ebonreach',
    name: 'Night of a Thousand Dusk Lanterns',
    subtitle: 'Ebonreach Safe-Passage Celebration',
    requiredProjectId: 'ebonreach_lantern_bridge',
    pos: { x: -64, z: -76 },
    blessingText: 'Full Recovery + 1 Aether Shard + 190 Gold',
    npcQuote: 'For the first time in a generation, travelers share warm cider beside bright lanterns along the fen.',
    rewardXp: 220,
    rewardGold: 190,
    accentHex: '#c084fc',
  },
  {
    kingdom: 'thornhelm',
    name: 'Feast of the Aurora Hearth',
    subtitle: 'Thornhelm Giant-Forged Celebration',
    requiredProjectId: 'thornhelm_beacon',
    pos: { x: -16, z: -134 },
    blessingText: 'Full Recovery + 1 Dragonsteel + 200 Gold',
    npcQuote: 'Gorthak raises a steaming bronze horn beneath the northern aurora as drums echo through the pass.',
    rewardXp: 230,
    rewardGold: 200,
    accentHex: '#38bdf8',
  },
  {
    kingdom: 'drakemoor',
    name: 'Ascension of the First Ember',
    subtitle: 'Ashbourne Sky-Lantern & Dragon Flight Gala',
    requiredProjectId: 'drakemoor_ember_foundry',
    pos: { x: 88, z: -48 },
    blessingText: 'Full Recovery + 1 Ember Core + 80 Dragon Bond XP + 220 Gold',
    npcQuote: 'Elder Dragons circle harmlessly above Ashbourne’s glowing torches, proving flame and peace can coexist.',
    rewardXp: 260,
    rewardGold: 220,
    accentHex: '#f97316',
  },
];

export const EXPANSION_XII_WORLD_EVENTS: DynamicWorldEventTemplate[] = [
  {
    id: 'dwe_xii_caravan_escort',
    title: 'Protection Mission: Five-Flames Merchant Caravan',
    kingdom: 'aurevian',
    kind: 'traveller_rescue',
    pos: { x: 34, z: 68 },
    description:
      'A regional trade caravan carrying Dragonsteel and festival lanterns is pinned down by Flamebreaker raiders.',
    objectiveText: 'Defend the caravan and break the Flamebreaker blockade',
    rewardXp: 240,
    rewardGold: 210,
    rewardShards: 1,
  },
  {
    id: 'dwe_xii_sky_reaver_raid',
    title: 'Aerial Rescue: Silverwyn Sky-Watchers',
    kingdom: 'silverwyn',
    kind: 'dragon_sighting',
    pos: { x: -128, z: 88 },
    description:
      'Hostile Sky Reavers are circling above the Starlight Observatory — summon Fermix to drive them off!',
    objectiveText: 'Intercept the Sky Reaver flight beside Fermix',
    rewardXp: 260,
    rewardGold: 230,
    rewardShards: 2,
  },
  {
    id: 'dwe_xii_ebonreach_rescue',
    title: 'Rescue Mission: Stranded Fen Pilgrims',
    kingdom: 'ebonreach',
    kind: 'traveller_rescue',
    pos: { x: -78, z: -88 },
    description:
      'Void Stalkers have encircled lantern-bearers restoring the Ebonreach causeway.',
    objectiveText: 'Clear the Void Stalkers and guide the pilgrims to safety',
    rewardXp: 270,
    rewardGold: 240,
    rewardShards: 2,
  },
  {
    id: 'dwe_xii_foundry_siege',
    title: 'Settlement Defense: Ashbourne Covenant Foundry',
    kingdom: 'drakemoor',
    kind: 'settlement_defense',
    pos: { x: 102, z: -54 },
    description:
      'A Dread Commander leads elite vanguard troops against the new Drakemoor dragonsteel smithy.',
    objectiveText: 'Defeat the Dread Commander to secure Ashbourne’s artisans',
    rewardXp: 310,
    rewardGold: 280,
    rewardShards: 2,
  },
];

// ----------------------------------------------------------------------------
// 9. Companion Adventures — Eryndor & Gorthak Questlines + Stage 4 Bonds + Camp
// ----------------------------------------------------------------------------

export const EXPANSION_XII_COMPANION_QUESTLINES: CompanionQuestlineDef[] = [
  {
    id: 'cq_eryndor',
    companionId: 'eryndor',
    companionName: 'Eryndor',
    companionTitle: 'Elder Seer of Silverwyn',
    themeColor: '#a855f7',
    assistPerkName: 'Astral Harmony',
    assistPerkDesc: '+15% Spell-Sword Sync damage & +12% Covenant Trial XP.',
    stages: [
      {
        stage: 1,
        title: 'Echoes of the Ancient Observatory',
        summary: 'Meet Eryndor beneath Silverwyn’s tallest silver boughs to chart the drifting sky mechanisms.',
        objectiveText: 'Visit Silverwyn’s Starlight Sanctuary or Sky Beacon',
        targetPos: { x: -112, z: 62 },
        kingdom: 'silverwyn',
        dialogueQuote: '“Look upward, Jacky—the sky remembers alliances the ground forgot.”',
        rewardXp: 200,
        rewardGold: 160,
      },
      {
        stage: 2,
        title: 'The Living Canopy’s Witness',
        summary: 'Stand with Eryndor near the Ancient Trial of the Living Canopy to decipher the First Promise.',
        objectiveText: 'Journey to Silverwyn’s Ancient Covenant Trial glade',
        targetPos: { x: -136, z: 74 },
        kingdom: 'silverwyn',
        dialogueQuote: '“A promise held in the heart weighs nothing, yet it holds entire kingdoms together.”',
        rewardXp: 260,
        rewardGold: 210,
      },
      {
        stage: 3,
        title: 'Constellation of the Five Promises',
        summary: 'Share your discoveries from the Floating Sky Chambers and Ancient Covenant Trials with Eryndor.',
        objectiveText: 'Complete at least 1 Ancient Covenant Trial or Floating Sky Chamber',
        targetPos: { x: -168, z: 112 },
        kingdom: 'silverwyn',
        dialogueQuote: '“Every flame now burns cleanly—not as a weapon, but as a beacon for generations to come.”',
        rewardXp: 360,
        rewardGold: 300,
        unlockPerk: 'Astral Harmony (+15% Spell-Sword Sync & +12% Trial XP)',
      },
    ],
  },
  {
    id: 'cq_gorthak',
    companionId: 'gorthak',
    companionName: 'Gorthak',
    companionTitle: 'Giant Chieftain of Thornhelm',
    themeColor: '#60a5fa',
    assistPerkName: 'Mountain Oath Fortitude',
    assistPerkDesc: '+25 Max Vitality & +15% Guard-Break Stagger vs Heavy Elites.',
    stages: [
      {
        stage: 1,
        title: 'Anvils of the Northern Pass',
        summary: 'Inspect the ancient Elder Giant Rune-Forge beside Gorthak to examine Dragonsteel craftsmanship.',
        objectiveText: 'Visit Thornhelm’s Elder Giant Rune-Forge',
        targetPos: { x: -94, z: -154 },
        kingdom: 'thornhelm',
        dialogueQuote: '“Small hands or giant hammers—true steel only answers a steady heart.”',
        rewardXp: 210,
        rewardGold: 170,
      },
      {
        stage: 2,
        title: 'Standing Against the Avalanche',
        summary: 'Test your footing with Gorthak at Thornhelm’s glacial pass against heavy vanguard threats.',
        objectiveText: 'Reach Thornhelm’s Ancient Mountain Oath Summit',
        targetPos: { x: -38, z: -158 },
        kingdom: 'thornhelm',
        dialogueQuote: '“When a Flamebreaker charges, do not meet thunder with panic—turn its weight aside!”',
        rewardXp: 280,
        rewardGold: 230,
      },
      {
        stage: 3,
        title: 'Horn of the Eternal Hearth',
        summary: 'Celebrate the enduring alliance between Thornhelm’s giants and the free kingdoms.',
        objectiveText: 'Light Thornhelm’s Beacon or clear a Thornhelm Trial / Crucible',
        targetPos: { x: -16, z: -134 },
        kingdom: 'thornhelm',
        dialogueQuote: '“Walk tall, Jacky Gleeful. Thornhelm’s gates and hearths are yours for all our days.”',
        rewardXp: 380,
        rewardGold: 320,
        unlockPerk: 'Mountain Oath Fortitude (+25 Max Vitality & +15% Guard-Break)',
      },
    ],
  },
];

export interface CampInteractionDef {
  id: string;
  companionId: string;
  companionName: string;
  title: string;
  setting: string;
  quote: string;
  followUpLine: string;
  rewardXp: number;
  rewardBondXp: number;
  accentHex: string;
}

export const CAMP_INTERACTIONS: CampInteractionDef[] = [
  {
    id: 'camp_zevurika_lanterns',
    companionId: 'zevurika',
    companionName: 'Zevurika Valerienne',
    title: 'Quiet Ember Watch',
    setting: 'By the evening hearth after a long journey',
    quote:
      '“Sometimes I still look at Briar Glen’s lights and marvel that a village boy and a runaway noblewoman helped teach five kingdoms how to breathe again.”',
    followUpLine: 'Zevurika steadies your cloak clasp with a warm smile. (+40 Trust & Full Magic Restored)',
    rewardXp: 120,
    rewardBondXp: 30,
    accentHex: '#fbbf24',
  },
  {
    id: 'camp_fermix_stars',
    companionId: 'fermix',
    companionName: 'Fermix',
    title: 'Listening to the High Winds',
    setting: 'Under open stars beside Fermix’s warm obsidian wing',
    quote:
      'Fermix exhales a gentle ribbon of harmless golden sparks into the night sky, curling one massive wing around the campfire to shelter you from the breeze.',
    followUpLine: 'Your shared Ascended Bond deepens effortlessly. (+85 Dragon Bond XP)',
    rewardXp: 140,
    rewardBondXp: 85,
    accentHex: '#f97316',
  },
  {
    id: 'camp_kael_sparring',
    companionId: 'kael',
    companionName: 'Kael Draven',
    title: 'Dawn Blade Maintenance',
    setting: 'Sharpening steel along the river road',
    quote:
      '“Void Stalkers hate patience, Flamebreakers hate side-steps, and Dread Commanders panic the second their horn is interrupted. Keep your blade singing, Jacky.”',
    followUpLine: 'Kael demonstrates a clean parry angle. (+120 XP & +35 Mastery XP)',
    rewardXp: 120,
    rewardBondXp: 25,
    accentHex: '#38bdf8',
  },
  {
    id: 'camp_seraphina_memory',
    companionId: 'seraphina',
    companionName: 'Seraphina Vey',
    title: 'Whispers of the Five Promises',
    setting: 'Beneath shimmering Silverwyn leaves',
    quote:
      '“Never forget what the Ancient Covenant Trials teach: the Five Flames are not treasures to lock in a vault. They live in every mercy you choose.”',
    followUpLine: 'A soft teal breeze restores your focus. (+130 XP & +40 Mastery XP)',
    rewardXp: 130,
    rewardBondXp: 35,
    accentHex: '#2dd4bf',
  },
  {
    id: 'camp_eryndor_skychart',
    companionId: 'eryndor',
    companionName: 'Eryndor',
    title: 'Charting the Sky Currents',
    setting: 'Sketching silver constellations on parchment',
    quote:
      '“Drakemoor’s caldera thermals lift highest at dusk, while Ebonreach’s crosswinds yield to a swift dragon roll. The sky rewards riders who listen.”',
    followUpLine: 'Eryndor marks floating sky vaults onto your journal. (+135 XP & +45 Bond XP)',
    rewardXp: 135,
    rewardBondXp: 45,
    accentHex: '#a855f7',
  },
  {
    id: 'camp_gorthak_hearth',
    companionId: 'gorthak',
    companionName: 'Gorthak',
    title: 'Songs of Stone & Flame',
    setting: 'Sharing roasted pine-bread beside a mountain bonfire',
    quote:
      '“My grandfathers feared dragons until they watched you and Fermix defend Thornhelm side by side. Now our children carve dragon wings onto their sleds!”',
    followUpLine: 'Gorthak’s booming laugh fills the valley with warmth. (+150 XP & +45 Mastery XP)',
    rewardXp: 150,
    rewardBondXp: 40,
    accentHex: '#60a5fa',
  },
];

// ----------------------------------------------------------------------------
// 10. Expansion XII Cosmetics & Achievements
// ----------------------------------------------------------------------------

export const EXPANSION_XII_COSMETICS: CosmeticItemDef[] = [
  {
    id: 'outfit_five_flames_sovereign',
    name: 'Five Flames Sovereign Regalia',
    slot: 'outfit',
    description:
      'Ceremonial obsidian-and-gold raiment woven with emblems of all five living Covenant promises.',
    unlockHint: 'Complete the Ancient Trial of the Golden Vow in Aurevian',
    tunicColor: 0x1b1826,
    trimColor: 0xf5b942,
    cloakHex: '#991b1b',
  },
  {
    id: 'outfit_dragonscale_ascended',
    name: 'Ascended Dragonscale Warplate',
    slot: 'outfit',
    description:
      'Frost-tempered dragonsteel battleplate blessed by Thornhelm’s giant smiths and Elder Dragons.',
    unlockHint: 'Complete the Ancient Trial of the Mountain Oath in Thornhelm',
    tunicColor: 0x142636,
    trimColor: 0x38bdf8,
    cloakHex: '#1e3a5f',
  },
  {
    id: 'outfit_ascension_apex',
    name: 'Ascension Apex Eternal Armor',
    slot: 'outfit',
    description:
      'Radiant starlight-and-ember sovereign plate awarded to champions who conquer the Eternal Crucible Apex.',
    unlockHint: 'Conquer The Eternal Crucible: Ascension Apex',
    tunicColor: 0x111524,
    trimColor: 0xfde047,
    cloakHex: '#c2410c',
  },
  {
    id: 'blade_starlight_covenant',
    name: 'Starlight Covenant Blade Aura',
    slot: 'blade_style',
    description: 'Shimmering silver-teal starlight threads trail every swing of your sword.',
    unlockHint: 'Complete the Ancient Trial of the Living Canopy or Blade-Dancer’s Crucible',
    bladeColor: 0xd1fae5,
    glowColor: 0x2dd4bf,
  },
  {
    id: 'blade_twin_flame_ascended',
    name: 'Twin-Flame Ascension Blade',
    slot: 'blade_style',
    description: 'Intertwined golden dawnfire and Fermix’s obsidian ember spiral along the blade.',
    unlockHint: 'Complete the Ancient Trial of the First Ember in Drakemoor',
    bladeColor: 0xfef08a,
    glowColor: 0xf97316,
  },
  {
    id: 'accessory_covenant_halo',
    name: 'Five Flames Lantern Crest',
    slot: 'accessory',
    description: 'Luminous Covenant shoulder lanterns honoring Ebonreach’s Promise of Truth.',
    unlockHint: 'Complete the Ancient Trial of the Quiet Lantern in Ebonreach',
  },
  {
    id: 'accessory_fermix_crown',
    name: 'Ascended Fermix Wing Crest',
    slot: 'accessory',
    description: 'Sculpted twin-dragon mantle celebrating an Ascended Bond with Fermix.',
    unlockHint: 'Complete the Twin-Flame Sky & Earth Crucible',
  },
];

export const EXPANSION_XII_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_five_promises_kept',
    title: 'Keeper of the Five Promises',
    category: 'trials',
    description: 'Complete all 5 Ancient Covenant Trials across the five kingdoms.',
    rewardGold: 750,
    rewardCosmeticId: 'outfit_five_flames_sovereign',
  },
  {
    id: 'ach_eternal_crucible_victor',
    title: 'Conqueror of the Eternal Crucible',
    category: 'trials',
    description: 'Clear 3 or more multi-stage Eternal Crucible Gauntlets.',
    rewardGold: 680,
  },
  {
    id: 'ach_ascended_fermix_bond',
    title: 'Ascended Twin-Flame Sovereign',
    category: 'dragon',
    description: 'Unlock 4 or more Ascended Fermix Mastery abilities.',
    rewardGold: 620,
    rewardCosmeticId: 'accessory_fermix_crown',
  },
  {
    id: 'ach_sky_sovereign_xii',
    title: 'Sovereign of Cloud & Current',
    category: 'exploration',
    description: 'Discover all 4 Floating Sky Chambers and chart 3 Sky Currents.',
    rewardGold: 560,
  },
  {
    id: 'ach_legendary_hunter',
    title: 'Bane of the Five Elites',
    category: 'combat',
    description: 'Encounter and defeat all 5 Legendary Enemy Archetypes across Eldoria.',
    rewardGold: 600,
  },
  {
    id: 'ach_eternal_imprint_smith',
    title: 'Artisan of the Living Flame',
    category: 'combat',
    description: 'Imprint an Eternal Covenant Imprint onto any weapon or armor.',
    rewardGold: 500,
    rewardCosmeticId: 'blade_twin_flame_ascended',
  },
  {
    id: 'ach_kingdom_restorer',
    title: 'Restorer of Eldoria',
    category: 'story',
    description: 'Rebuild 5 or more Settlement Projects and celebrate 2 Kingdom Festivals.',
    rewardGold: 640,
  },
];

export function computeCompleteLegendPct(p: PlayerProgress): {
  overallPct: number;
  covenantDone: number;
  crucibleDone: number;
  ascendedAbilities: number;
  skyChambersDone: number;
  elitesDefeatedTypes: number;
  eternalImprintsCount: number;
  festivalsDone: number;
  campDone: number;
} {
  const covenantDone = ANCIENT_COVENANT_TRIALS.filter(
    (t) => p.covenantTrialRecords?.[t.id]?.standardCleared || p.covenantTrialRecords?.[t.id]?.ascendedCleared
  ).length;
  const crucibleDone = ETERNAL_CRUCIBLE_GAUNTLETS.filter(
    (g) => (p.eternalCrucibleRecords?.[g.id]?.clears ?? 0) > 0
  ).length;
  const ascendedAbilities = (p.unlockedAscendedDragonAbilities ?? []).length;
  const skyChambersDone = (p.discoveredSkyChambers ?? []).length;
  const elitesDefeatedTypes = LEGENDARY_ENEMY_CODEX.filter(
    (e) => (p.defeatedLegendaryEnemies?.[e.id] ?? 0) > 0
  ).length;
  const eternalImprintsCount =
    Object.keys(p.weaponEternalImprints ?? {}).length +
    Object.keys(p.armorEternalImprints ?? {}).length;
  const festivalsDone = (p.celebratedFestivals ?? []).length;
  const campDone = (p.completedCampInteractions ?? []).length;

  const ratios = [
    covenantDone / ANCIENT_COVENANT_TRIALS.length,
    crucibleDone / ETERNAL_CRUCIBLE_GAUNTLETS.length,
    ascendedAbilities / ASCENDED_FERMIX_ABILITIES.length,
    skyChambersDone / FLOATING_SKY_CHAMBERS.length,
    elitesDefeatedTypes / LEGENDARY_ENEMY_CODEX.length,
    Math.min(1, eternalImprintsCount / 2),
    festivalsDone / KINGDOM_FESTIVALS.length,
    campDone / CAMP_INTERACTIONS.length,
  ];
  const overallPct = Math.round((ratios.reduce((a, b) => a + b, 0) / ratios.length) * 100);
  return {
    overallPct,
    covenantDone,
    crucibleDone,
    ascendedAbilities,
    skyChambersDone,
    elitesDefeatedTypes,
    eternalImprintsCount,
    festivalsDone,
    campDone,
  };
}
