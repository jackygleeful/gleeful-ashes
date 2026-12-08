import { AchievementDef, CosmeticItemDef, RareWildlifeDef } from './legendData';
import {
  BOSS_REMATCH_MODIFIERS,
  BossRematchModifierDef,
  HIDDEN_CHAMBERS,
  HiddenChamberDef,
  STYLE_SIGNATURES,
  StyleSignatureDef,
  EXPANSION_X_RARE_WILDLIFE,
} from './livingLegendData';
import type { TrainingDrillDef } from './warData';
import {
  FightingStyleId,
  KingdomId,
  MasterySpecializationId,
  PlayerProgress,
  StyleSignatureId,
  Vec2,
} from './types';

// ---------------------------------------------------------------------------
// 1. Legendary Hero Progression — Mastery Track, Passive Perks & Challenges
// ---------------------------------------------------------------------------

export interface LegendaryMasteryNodeDef {
  id: string;
  specialization: MasterySpecializationId;
  tier: 1 | 2;
  name: string;
  summary: string;
  effectText: string;
  requiredRank: number;
  pointCost: number;
  accentHex: string;
}

export const MASTERY_SPECIALIZATIONS: Array<{
  id: MasterySpecializationId;
  name: string;
  subtitle: string;
  accentHex: string;
}> = [
  {
    id: 'sword',
    name: 'Blade Sovereignty',
    subtitle: 'Combo flow, critical precision & guard break',
    accentHex: '#f5b942',
  },
  {
    id: 'magic',
    name: 'Aether Conduit',
    subtitle: 'Spell-blade power, arcane interrupts & regen',
    accentHex: '#a855f7',
  },
  {
    id: 'defense',
    name: 'Eternal Bulwark',
    subtitle: 'Parry windows, vitality & poise endurance',
    accentHex: '#38bdf8',
  },
  {
    id: 'mobility',
    name: 'Gale Stride',
    subtitle: 'Dodge speed, aerial strikes & stamina economy',
    accentHex: '#2dd4bf',
  },
  {
    id: 'dragon_coop',
    name: 'Twin-Flame Bond',
    subtitle: 'Fermix synergy, aerial fire & ward duration',
    accentHex: '#f97316',
  },
];

export const LEGENDARY_MASTERY_NODES: LegendaryMasteryNodeDef[] = [
  {
    id: 'mast_sword_1',
    specialization: 'sword',
    tier: 1,
    name: 'Keen Edge Cadence',
    summary: 'Sharpens light & heavy blade arcs with crisp impact precision.',
    effectText: '+10% Sword Damage · +8% Momentum Gain',
    requiredRank: 1,
    pointCost: 1,
    accentHex: '#f5b942',
  },
  {
    id: 'mast_sword_2',
    specialization: 'sword',
    tier: 2,
    name: 'Sovereign Executioner',
    summary: 'Devastates staggered enemies and boosts Signature follow-up branches.',
    effectText: '+22% Damage vs Staggered · +18% Signature Branch Power',
    requiredRank: 3,
    pointCost: 2,
    accentHex: '#f5b942',
  },
  {
    id: 'mast_magic_1',
    specialization: 'magic',
    tier: 1,
    name: 'Starlight Resonance',
    summary: 'Draws ambient Aether during melee combos to sustain spell weaving.',
    effectText: '+15% Magic Damage · +25% Passive Magic Regen',
    requiredRank: 1,
    pointCost: 1,
    accentHex: '#a855f7',
  },
  {
    id: 'mast_magic_2',
    specialization: 'magic',
    tier: 2,
    name: 'Arcane Rupture',
    summary: 'Empowers Spell-Blade Infusion and deepens boss Arcane Interrupts.',
    effectText: '+3s Spell-Blade Duration · +20% Boss Weakness Damage',
    requiredRank: 3,
    pointCost: 2,
    accentHex: '#a855f7',
  },
  {
    id: 'mast_defense_1',
    specialization: 'defense',
    tier: 1,
    name: 'Vanguard Resolve',
    summary: 'Fortifies Jacky against elite combos and extends Perfect Parry timing.',
    effectText: '+25 Max Vitality · +0.05s Perfect Parry Window',
    requiredRank: 1,
    pointCost: 1,
    accentHex: '#38bdf8',
  },
  {
    id: 'mast_defense_2',
    specialization: 'defense',
    tier: 2,
    name: 'Unbroken Champion',
    summary: 'Reduces incoming damage and restores vitality on Perfect Parries.',
    effectText: '-12% Incoming Damage · +12 HP on Perfect Parry',
    requiredRank: 4,
    pointCost: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'mast_mobility_1',
    specialization: 'mobility',
    tier: 1,
    name: 'Zephyr Footwork',
    summary: 'Lightens dodges, sprints, and mid-air plunges for seamless movement.',
    effectText: '-18% Dodge Stamina Cost · +10% Sprint Speed',
    requiredRank: 1,
    pointCost: 1,
    accentHex: '#2dd4bf',
  },
  {
    id: 'mast_mobility_2',
    specialization: 'mobility',
    tier: 2,
    name: 'Skybreaker Acrobat',
    summary: 'Amplifies aerial combos, plunge slams, and flank critical strikes.',
    effectText: '+24% Aerial & Flank Damage · Faster Dodge Recovery',
    requiredRank: 3,
    pointCost: 2,
    accentHex: '#2dd4bf',
  },
  {
    id: 'mast_dragon_1',
    specialization: 'dragon_coop',
    tier: 1,
    name: 'Ember Synchronization',
    summary: 'Deepens combat rhythm between Jacky and Fermix across land and sky.',
    effectText: '+20% Dragon Synergy Charge · -15% Dragon Command Cooldown',
    requiredRank: 1,
    pointCost: 1,
    accentHex: '#f97316',
  },
  {
    id: 'mast_dragon_2',
    specialization: 'dragon_coop',
    tier: 2,
    name: 'Eternal Twin-Flame Pact',
    summary: 'Unlocks peak dragon protection, blazing aerial rolls, and stronger finishers.',
    effectText: '+22% Dragon & Team Finisher Damage · +2s Aegis Ward',
    requiredRank: 4,
    pointCost: 2,
    accentHex: '#f97316',
  },
];

export function computeMasteryRank(progress: PlayerProgress): {
  rank: number;
  totalPointsEarned: number;
  pointsSpent: number;
  availablePoints: number;
  totalMasteryXp: number;
  currentRankXp: number;
  nextRankXp: number;
  rankTitle: string;
} {
  // Derive natural mastery XP from stored masteryXp + player milestones so returning heroes immediately benefit
  const derivedXp =
    (progress.masteryXp ?? 0) +
    Math.max(0, progress.level - 1) * 45 +
    progress.defeatedBosses.length * 90 +
    (progress.unlockedAchievements?.length ?? 0) * 35 +
    (progress.discoveredChambers?.length ?? 0) * 60 +
    (progress.discoveredSkyMonoliths?.length ?? 0) * 70 +
    Object.values(progress.crucibleRecords ?? {}).reduce((acc, r) => acc + (r?.clears ?? 0) * 110, 0);

  const thresholds = [0, 120, 280, 480, 740, 1060, 1440, 1900, 2450, 3100, 3900];
  const titles = [
    'Aspirant of the Flame',
    'Tempered Vanguard',
    'Covenant Duelist',
    'Starlight Tactician',
    'Dragon-Sworn Knight',
    'Realm Protector',
    'Crucible Conqueror',
    'Sovereign of Five Flames',
    'Living Legend',
    'Eternal Champion',
    'Legend Beyond Limits',
  ];

  let rank = 1;
  for (let i = 1; i < thresholds.length; i++) {
    if (derivedXp >= thresholds[i]) rank = i + 1;
  }

  const curFloor = thresholds[rank - 1] ?? 0;
  const nextCeil = thresholds[rank] ?? thresholds[thresholds.length - 1] + 900;
  const totalPointsEarned = rank + 1; // Starts with 2 points so players can test immediately
  const unlockedSet = new Set(progress.unlockedMasteryNodes ?? []);
  let pointsSpent = 0;
  for (const node of LEGENDARY_MASTERY_NODES) {
    if (unlockedSet.has(node.id)) pointsSpent += node.pointCost;
  }

  return {
    rank,
    totalPointsEarned,
    pointsSpent,
    availablePoints: Math.max(0, totalPointsEarned - pointsSpent),
    totalMasteryXp: derivedXp,
    currentRankXp: Math.max(0, derivedXp - curFloor),
    nextRankXp: Math.max(1, nextCeil - curFloor),
    rankTitle: titles[rank - 1] ?? titles[titles.length - 1],
  };
}

export interface MasteryChallengeDef {
  id: string;
  title: string;
  category: 'combat' | 'dragon' | 'crucible' | 'exploration' | 'forging';
  description: string;
  goalLabel: string;
  rewardGold: number;
  rewardShards: number;
  rewardEternalEmbers: number;
  rewardTitle: string;
  rewardCosmeticId?: string;
  check: (p: PlayerProgress) => { current: number; target: number; completed: boolean };
}

export const MASTERY_CHALLENGES: MasteryChallengeDef[] = [
  {
    id: 'mc_signature_virtuoso',
    title: 'Art of the Signature Blade',
    category: 'combat',
    description: 'Unleash Signature Moves 8 times in battle and master at least 4 Signature Arts.',
    goalLabel: '8 Signature Uses & 4 Arts Unlocked',
    rewardGold: 420,
    rewardShards: 2,
    rewardEternalEmbers: 2,
    rewardTitle: 'Virtuoso of the Eternal Edge',
    check: (p) => {
      const uses = p.combatRecords?.signatureMovesUsed ?? 0;
      const arts = p.unlockedSignatures?.length ?? 0;
      const cur = Math.min(8, uses) + Math.min(4, arts);
      return { current: cur, target: 12, completed: uses >= 8 && arts >= 4 };
    },
  },
  {
    id: 'mc_weakness_scholar',
    title: 'Tactician of the Five Flames',
    category: 'combat',
    description: 'Discover and exploit tactical weaknesses on at least 3 legendary bosses.',
    goalLabel: '3 Boss Weaknesses Discovered',
    rewardGold: 460,
    rewardShards: 2,
    rewardEternalEmbers: 2,
    rewardTitle: 'Grand Tactician of Eldoria',
    check: (p) => {
      const cur = p.discoveredBossWeaknesses?.length ?? 0;
      return { current: Math.min(3, cur), target: 3, completed: cur >= 3 };
    },
  },
  {
    id: 'mc_sky_navigator',
    title: 'Sovereign of the High Skies',
    category: 'dragon',
    description: 'Discover all 4 floating Sky Monoliths and complete 4 Dragon Flight Courses.',
    goalLabel: '4 Sky Monoliths & 4 Flight Courses',
    rewardGold: 500,
    rewardShards: 3,
    rewardEternalEmbers: 2,
    rewardTitle: 'Sky-Sovereign of Eldoria',
    rewardCosmeticId: 'accessory_eternal_wings',
    check: (p) => {
      const mono = p.discoveredSkyMonoliths?.length ?? 0;
      const courses = p.completedFlightCourses?.length ?? 0;
      return {
        current: Math.min(4, mono) + Math.min(4, courses),
        target: 8,
        completed: mono >= 4 && courses >= 4,
      };
    },
  },
  {
    id: 'mc_crucible_immortal',
    title: 'Crucible Legend',
    category: 'crucible',
    description: 'Achieve an A or S Rank in a Crucible Boss Rematch with at least 3 active Modifiers.',
    goalLabel: '3+ Modifier Crucible Victory (Rank A/S)',
    rewardGold: 620,
    rewardShards: 3,
    rewardEternalEmbers: 3,
    rewardTitle: 'Immortal of the Crucible',
    rewardCosmeticId: 'outfit_eternal_sovereign',
    check: (p) => {
      const recs = Object.values(p.crucibleRecords ?? {});
      const bestMods = recs.reduce((m, r) => Math.max(m, r?.maxModifiers ?? 0), 0);
      const qualified = recs.some(
        (r) => (r?.maxModifiers ?? 0) >= 3 && (r.bestRank === 'S' || r.bestRank === 'A')
      );
      return { current: Math.min(3, bestMods), target: 3, completed: qualified };
    },
  },
  {
    id: 'mc_eternal_artisan',
    title: 'Master of Eternal Forging',
    category: 'forging',
    description: 'Forge any weapon or armor to Eternal Rank +9 and imprint a Style Specialization.',
    goalLabel: 'Eternal +9 Gear & Style Imprint',
    rewardGold: 540,
    rewardShards: 3,
    rewardEternalEmbers: 2,
    rewardTitle: 'Artisan of the Last Flame',
    rewardCosmeticId: 'blade_eternal_eclipse',
    check: (p) => {
      const maxRank = Math.max(
        0,
        ...Object.values(p.weaponUpgrades ?? {}),
        ...Object.values(p.armorUpgrades ?? {})
      );
      const specs =
        Object.keys(p.weaponSpecializations ?? {}).length +
        Object.keys(p.armorSpecializations ?? {}).length;
      const done = maxRank >= 9 && specs >= 1;
      return { current: (maxRank >= 9 ? 1 : 0) + (specs >= 1 ? 1 : 0), target: 2, completed: done };
    },
  },
];

// ---------------------------------------------------------------------------
// 2. Ultimate Signature Moves (4 New Tier-II Signature Arts — Total 8)
// ---------------------------------------------------------------------------

export interface ExtendedStyleSignatureDef extends StyleSignatureDef {
  tier: 1 | 2;
  branchLabel: string;
  branchSummary: string;
  supportsAerial?: boolean;
  parryCounterBonus?: boolean;
  fermixAssisted?: boolean;
  interruptsBoss?: boolean;
}

export const EXPANSION_XI_SIGNATURES: ExtendedStyleSignatureDef[] = [
  {
    id: 'sig_tempest_counter',
    styleId: 'swift_blade',
    tier: 2,
    name: 'Tempest Counter-Dance',
    subtitle: 'Swift Blade · Parry-Counter Signature',
    description:
      'Slices through targets in a four-directional wind vortex. Triggering within 2.5s of a Perfect Parry unleashes +55% damage and guaranteed stagger.',
    momentumCost: 45,
    cooldownSec: 8,
    unlockCostGold: 260,
    unlockCostShards: 2,
    accentHex: '#0ea5e9',
    damageMult: 2.55,
    staggerMult: 1.85,
    radius: 6.4,
    effectSummary: 'Parry-empowered (+55%) · 4-arc wind flurry · Branches into Phantom Cross',
    branchLabel: 'Phantom Cross',
    branchSummary: 'Follow up within 2.5s for a piercing dash-cross slash',
    parryCounterBonus: true,
  },
  {
    id: 'sig_titan_cataclysm',
    styleId: 'heavy_vanguard',
    tier: 2,
    name: 'Titan Skybreaker Cleave',
    subtitle: 'Heavy Vanguard · Aerial & Ground Signature',
    description:
      'Can be triggered mid-air for a meteoric sky-cleave or on the ground for a twin fissure slam that shatters elite shields and knocks back squads.',
    momentumCost: 50,
    cooldownSec: 9.5,
    unlockCostGold: 280,
    unlockCostShards: 2,
    accentHex: '#eab308',
    damageMult: 2.9,
    staggerMult: 2.9,
    radius: 7.4,
    effectSummary: 'Aerial or Ground cast · Twin shockwave · Branches into Molten Aftershock',
    branchLabel: 'Molten Aftershock',
    branchSummary: 'Follow up within 2.5s to detonate a second tremor ring',
    supportsAerial: true,
  },
  {
    id: 'sig_astral_judgment',
    styleId: 'arcane_warrior',
    tier: 2,
    name: 'Astral Starfall Judgment',
    subtitle: 'Arcane Warrior · Boss-Interrupt Signature',
    description:
      'Calls down convergent starlight lances that interrupt channeling bosses, strip arcane shields, restore +25 Magic, and expose weaknesses.',
    momentumCost: 45,
    cooldownSec: 9,
    unlockCostGold: 300,
    unlockCostShards: 3,
    accentHex: '#c084fc',
    damageMult: 2.65,
    staggerMult: 2.2,
    radius: 8.0,
    effectSummary: 'Interrupts boss telegraphs · Exposes weakness · Branches into Aether Echo',
    branchLabel: 'Aether Echo',
    branchSummary: 'Follow up within 2.5s to release a homing starlight lance',
    interruptsBoss: true,
  },
  {
    id: 'sig_fermix_cataclysm',
    styleId: 'dragon_guardian',
    tier: 2,
    name: 'Fermix Twin-Flame Spiral',
    subtitle: 'Dragon Guardian · Fermix-Assisted Signature',
    description:
      'Jacky and Fermix strike in unison—Fermix sweeps across the battlefield in twin obsidian-and-gold flames while Jacky drives a blazing spiral slash.',
    momentumCost: 50,
    cooldownSec: 10,
    unlockCostGold: 320,
    unlockCostShards: 3,
    accentHex: '#fb923c',
    damageMult: 2.95,
    staggerMult: 2.4,
    radius: 8.6,
    effectSummary: 'Fermix coordinated dive · +35% Synergy · Branches into Ember Ascent',
    branchLabel: 'Ember Ascent',
    branchSummary: 'Follow up within 2.5s for a synchronized dragon-fire burst',
    fermixAssisted: true,
    supportsAerial: true,
  },
];

export const SIGNATURE_BRANCH_LABELS: Record<string, string> = {
  sig_zephyr_flurry: 'Gale Sever',
  sig_sunder_quake: 'Earthshaker Follow-Up',
  sig_aether_converge: 'Starlight Pulse',
  sig_draconic_ascension: 'Scorch Detonation',
  sig_tempest_counter: 'Phantom Cross',
  sig_titan_cataclysm: 'Molten Aftershock',
  sig_astral_judgment: 'Aether Echo',
  sig_fermix_cataclysm: 'Ember Ascent',
};

// ---------------------------------------------------------------------------
// 3. Expanded Crucible Modifiers (4 New Modifiers — Total 8)
// ---------------------------------------------------------------------------

export const EXPANSION_XI_CRUCIBLE_MODIFIERS: BossRematchModifierDef[] = [
  {
    id: 'mod_scarce_flasks',
    name: 'Scarce Flasks',
    shortTag: 'Max 2 Potions',
    description: 'Limits restorative potions to 2 uses during the Crucible clash. Rewards +1 Eternal Ember.',
    accentHex: '#fb7185',
    bonusGoldPct: 40,
    bonusShards: 1,
    bossHpMult: 1.0,
    bossSpeedMult: 1.05,
    playerDmgMult: 1.0,
    incomingDmgMult: 1.1,
    synergyGainMult: 1.0,
  },
  {
    id: 'mod_aegis_bastion',
    name: 'Fortified Aegis',
    shortTag: 'Boss Guard & Poise',
    description: 'Boss adopts armored stances more frequently and recovers stagger poise 35% faster.',
    accentHex: '#60a5fa',
    bonusGoldPct: 45,
    bonusShards: 2,
    bossHpMult: 1.18,
    bossSpeedMult: 1.05,
    playerDmgMult: 0.95,
    incomingDmgMult: 1.1,
    synergyGainMult: 1.05,
  },
  {
    id: 'mod_vanguard_reinforcements',
    name: 'Warband Support',
    shortTag: 'Phase 2 & 3 Elites',
    description: 'Boss summons elite vanguard reinforcements at Phase 2 and Phase 3 transitions.',
    accentHex: '#c084fc',
    bonusGoldPct: 50,
    bonusShards: 2,
    bossHpMult: 1.05,
    bossSpeedMult: 1.05,
    playerDmgMult: 1.0,
    incomingDmgMult: 1.12,
    synergyGainMult: 1.15,
  },
  {
    id: 'mod_lone_blade',
    name: 'Lone Champion',
    shortTag: 'No Dragon Assists',
    description: 'Fermix watches from the skies—prove pure solo mastery of blade, magic, and parries.',
    accentHex: '#fde047',
    bonusGoldPct: 60,
    bonusShards: 2,
    bossHpMult: 1.0,
    bossSpeedMult: 1.08,
    playerDmgMult: 1.1,
    incomingDmgMult: 1.15,
    synergyGainMult: 0.0,
  },
];

export function computeCrucibleEmberReward(modifierCount: number, isMythic: boolean): number {
  if (modifierCount <= 0) return isMythic ? 1 : 0;
  return Math.min(5, Math.ceil(modifierCount * 0.75) + (isMythic ? 1 : 0));
}

// ---------------------------------------------------------------------------
// 4. Dragon Flight Mastery — 3 New Sky Courses & 4 Floating Sky Monoliths
// ---------------------------------------------------------------------------

export interface FlightCourseBlueprint {
  id: string;
  name: string;
  difficulty: 'Beginner' | 'Advanced' | 'Expert';
  kingdom: KingdomId;
  goldTimeSec: number;
  silverTimeSec: number;
  rewardXp: number;
  rewardGold: number;
  colorHex: number;
  points: Array<[number, number, number]>; // [x, altitudeAboveGround, z]
  hasWindObstacles?: boolean;
}

export const EXPANSION_XI_FLIGHT_COURSES: FlightCourseBlueprint[] = [
  {
    id: 'course_drakemoor_magma',
    name: 'Drakemoor Caldera Precision Slalom',
    difficulty: 'Advanced',
    kingdom: 'drakemoor',
    goldTimeSec: 36,
    silverTimeSec: 52,
    rewardXp: 340,
    rewardGold: 260,
    colorHex: 0xf97316,
    hasWindObstacles: true,
    points: [
      [88, 22, -16],
      [114, 28, -34],
      [138, 19, -58],
      [152, 30, -86],
      [126, 24, -104],
      [98, 26, -74],
    ],
  },
  {
    id: 'course_thornhelm_spire',
    name: 'Thornhelm Glacial Spire Dive',
    difficulty: 'Advanced',
    kingdom: 'thornhelm',
    goldTimeSec: 38,
    silverTimeSec: 54,
    rewardXp: 360,
    rewardGold: 280,
    colorHex: 0x38bdf8,
    hasWindObstacles: true,
    points: [
      [-12, 26, -106],
      [18, 36, -126],
      [42, 24, -152],
      [14, 34, -172],
      [-26, 20, -164],
      [-48, 28, -134],
    ],
  },
  {
    id: 'course_five_kingdoms_grand',
    name: 'Five Kingdoms Grand Sky-Circuit',
    difficulty: 'Expert',
    kingdom: 'aurevian',
    goldTimeSec: 58,
    silverTimeSec: 82,
    rewardXp: 520,
    rewardGold: 420,
    colorHex: 0xf5b942,
    hasWindObstacles: true,
    points: [
      [18, 30, 84],
      [-64, 34, 48],
      [-86, 28, -42],
      [-12, 38, -118],
      [94, 34, -64],
      [68, 28, 32],
      [22, 24, 96],
    ],
  },
];

export interface SkyMonolithDef {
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
  accentHex: string;
}

export const SKY_MONOLITHS: SkyMonolithDef[] = [
  {
    id: 'sky_aurevian_spire',
    name: 'Aurevian Sun-Crown Spire',
    kingdom: 'aurevian',
    pos: { x: 46, z: 96 },
    altitude: 34,
    clue: 'Soar high above Aurevian’s eastern golden viaduct.',
    loreEntry:
      'Suspended by dormant Covenant ley-lines, this gilded obelisk once guided dragon couriers between royal citadels.',
    rewardXp: 240,
    rewardGold: 180,
    rewardShards: 2,
    accentHex: '#f5b942',
  },
  {
    id: 'sky_silverwyn_canopy',
    name: 'Starlight Canopy Beacon',
    kingdom: 'silverwyn',
    pos: { x: -118, z: 68 },
    altitude: 36,
    clue: 'Climb above the tallest silver boughs of Silverwyn.',
    loreEntry:
      'Elven sky-watchers tuned these crystal chimes so Sylvawing and her kin could navigate dense forest fog at midnight.',
    rewardXp: 260,
    rewardGold: 195,
    rewardShards: 2,
    accentHex: '#2dd4bf',
  },
  {
    id: 'sky_thornhelm_zenith',
    name: 'Glacieron’s Aurora Crown',
    kingdom: 'thornhelm',
    pos: { x: -24, z: -158 },
    altitude: 42,
    clue: 'Ascend into the freezing zenith currents north of Thornhelm Citadel.',
    loreEntry:
      'A frost-carved ring floating in silent stillness where northern auroras pool like liquid starlight.',
    rewardXp: 290,
    rewardGold: 220,
    rewardShards: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'sky_drakemoor_aerie',
    name: 'First Flame Sky-Aerie',
    kingdom: 'drakemoor',
    pos: { x: 136, z: -72 },
    altitude: 40,
    clue: 'Ride the volcanic updrafts high above Drakemoor’s central caldera.',
    loreEntry:
      'Ancient basalt rings forged by Elder Dragons during the First Age—Fermix’s own wing-mark rests in the center stone.',
    rewardXp: 320,
    rewardGold: 250,
    rewardShards: 3,
    accentHex: '#f97316',
  },
];

// ---------------------------------------------------------------------------
// 5. Expansion XI Living World — 5 New Hidden Chambers, 3 Rare Wildlife & 5 Kingdom Challenges
// ---------------------------------------------------------------------------

export const EXPANSION_XI_CHAMBERS: HiddenChamberDef[] = [
  {
    id: 'chamber_aurevian_hall_oaths',
    name: 'Hall of Forgotten Oaths',
    kingdom: 'aurevian',
    kind: 'hidden_vault',
    pos: { x: -42, z: 138 },
    clue: 'An overgrown colonnade tucked into the western cliffs of Briar Glen.',
    loreEntry:
      'Carved into marble pillars are the original vows sworn by Briar Glen’s wardens to shelter the Last Flame in silence.',
    rewardXp: 250,
    rewardGold: 200,
    rewardShards: 2,
    accentHex: '#fbbf24',
  },
  {
    id: 'chamber_silverwyn_moonwell',
    name: 'Sunken Moonwell Sanctum',
    kingdom: 'silverwyn',
    kind: 'puzzle_chamber',
    pos: { x: -162, z: 14 },
    clue: 'A pale teal glow shines beneath the roots at Silverwyn’s western cove.',
    loreEntry:
      'Mirror-still water reflects constellations from a thousand years ago when humans and dragons shared one sky.',
    rewardXp: 270,
    rewardGold: 215,
    rewardShards: 2,
    accentHex: '#34d399',
  },
  {
    id: 'chamber_ebonreach_lantern_vault',
    name: 'Vault of the Dusk Lanterns',
    kingdom: 'ebonreach',
    kind: 'relic_investigation',
    pos: { x: -44, z: -98 },
    clue: 'Three violet braziers burn steadily on a forgotten islet in the marsh.',
    loreEntry:
      'Ebonreach scouts maintained these eternal braziers so lost travelers could always find safe footing out of the mire.',
    rewardXp: 290,
    rewardGold: 235,
    rewardShards: 2,
    accentHex: '#c084fc',
  },
  {
    id: 'chamber_thornhelm_rune_forge',
    name: 'Elder Giant Rune-Forge',
    kingdom: 'thornhelm',
    kind: 'hidden_vault',
    pos: { x: -94, z: -154 },
    clue: 'Follow the echoing anvil chimes west of Thornhelm’s frozen pass.',
    loreEntry:
      'Massive obsidian anvils warmed by geothermal vents—here the first Dragonsteel blades were folded for the Five Flames.',
    rewardXp: 310,
    rewardGold: 255,
    rewardShards: 3,
    accentHex: '#60a5fa',
  },
  {
    id: 'chamber_drakemoor_covenant_hearth',
    name: 'Inner Caldera Ember-Shrine',
    kingdom: 'drakemoor',
    kind: 'dragon_perch',
    pos: { x: 162, z: -28 },
    altitude: 10,
    requiresFlight: true,
    clue: 'A secluded volcanic ledge overlooking the eastern lava waterfalls.',
    loreEntry:
      'Warm embers drift lazily around an ancient draconic cradle where Fermix’s ancestors first kindled the flame of Eldoria.',
    rewardXp: 340,
    rewardGold: 280,
    rewardShards: 3,
    accentHex: '#fb923c',
  },
];

export const EXPANSION_XI_WILDLIFE: RareWildlifeDef[] = [
  {
    id: 'wild_starlight_owl',
    name: 'Silverwyn Astral Owl',
    kingdom: 'silverwyn',
    pos: { x: -138, z: 54 },
    colorHex: 0x5eead4,
    accentHex: 0xfef9c3,
    scale: 1.05,
    flies: true,
    notes: 'Glides silently between silver boughs, trailing faint turquoise starlight motes.',
    rewardXp: 130,
  },
  {
    id: 'wild_marsh_stag',
    name: 'Ebonreach Mist-Antler Stag',
    kingdom: 'ebonreach',
    pos: { x: -96, z: -84 },
    colorHex: 0xa78bfa,
    accentHex: 0xe9d5ff,
    scale: 1.35,
    flies: false,
    notes: 'A phantom-horned marsh guardian whose antlers glow softly when danger nears.',
    rewardXp: 140,
  },
  {
    id: 'wild_cinder_drakelet',
    name: 'Caldera Ruby Drakelet',
    kingdom: 'drakemoor',
    pos: { x: 156, z: -56 },
    colorHex: 0xfb7185,
    accentHex: 0xfde047,
    scale: 0.95,
    flies: true,
    notes: 'A playful wild ember-drakelet that mimics Fermix’s wing-loops from afar.',
    rewardXp: 150,
  },
];

export interface KingdomChallengeDef {
  id: string;
  kingdom: KingdomId;
  title: string;
  description: string;
  rewardGold: number;
  rewardShards: number;
  rewardEternalEmbers: number;
  check: (p: PlayerProgress) => { current: number; target: number; completed: boolean };
}

export const KINGDOM_EXPLORATION_CHALLENGES: KingdomChallengeDef[] = [
  {
    id: 'kc_aurevian_vigil',
    kingdom: 'aurevian',
    title: 'Aurevian Royal Survey',
    description: 'Awaken Aurevian’s Flame, build Briar Watchtower, and discover 1 Aurevian Chamber or Sky Spire.',
    rewardGold: 260,
    rewardShards: 2,
    rewardEternalEmbers: 1,
    check: (p) => {
      const f = p.awakenedFlames.includes('aurevian') ? 1 : 0;
      const s = (p.settlementUpgrades ?? []).includes('briar_watchtower') ? 1 : 0;
      const d =
        (p.discoveredChambers ?? []).some((id) =>
          ['chamber_sun_king_vault', 'chamber_aurevian_hall_oaths'].includes(id)
        ) || (p.discoveredSkyMonoliths ?? []).includes('sky_aurevian_spire')
          ? 1
          : 0;
      return { current: f + s + d, target: 3, completed: f + s + d >= 3 };
    },
  },
  {
    id: 'kc_silverwyn_pilgrimage',
    kingdom: 'silverwyn',
    title: 'Silverwyn Starlight Pilgrimage',
    description: 'Awaken Silverwyn’s Flame, complete its Sanctuary, and discover a Silverwyn Chamber or Sky Beacon.',
    rewardGold: 280,
    rewardShards: 2,
    rewardEternalEmbers: 1,
    check: (p) => {
      const f = p.awakenedFlames.includes('silverwyn') ? 1 : 0;
      const s = (p.completedSanctuaries ?? []).includes('silverwyn') ? 1 : 0;
      const d =
        (p.discoveredChambers ?? []).some((id) =>
          ['chamber_starlight_mirror', 'chamber_silverwyn_moonwell'].includes(id)
        ) || (p.discoveredSkyMonoliths ?? []).includes('sky_silverwyn_canopy')
          ? 1
          : 0;
      return { current: f + s + d, target: 3, completed: f + s + d >= 3 };
    },
  },
  {
    id: 'kc_ebonreach_lanterns',
    kingdom: 'ebonreach',
    title: 'Ebonreach Lantern Rite',
    description: 'Awaken Ebonreach’s Flame, clear its Sanctuary, and uncover an Ebonreach Hidden Chamber.',
    rewardGold: 300,
    rewardShards: 2,
    rewardEternalEmbers: 1,
    check: (p) => {
      const f = p.awakenedFlames.includes('ebonreach') ? 1 : 0;
      const s = (p.completedSanctuaries ?? []).includes('ebonreach') ? 1 : 0;
      const d = (p.discoveredChambers ?? []).some((id) =>
        ['chamber_mire_crown_crypt', 'chamber_ebonreach_lantern_vault'].includes(id)
      )
        ? 1
        : 0;
      return { current: f + s + d, target: 3, completed: f + s + d >= 3 };
    },
  },
  {
    id: 'kc_thornhelm_summit',
    kingdom: 'thornhelm',
    title: 'Thornhelm Summit Vigil',
    description: 'Awaken Thornhelm’s Flame, light Thornhelm Beacon, and uncover a Thornhelm Perch or Sky Crown.',
    rewardGold: 320,
    rewardShards: 2,
    rewardEternalEmbers: 1,
    check: (p) => {
      const f = p.awakenedFlames.includes('thornhelm') ? 1 : 0;
      const s = (p.settlementUpgrades ?? []).includes('thornhelm_beacon') ? 1 : 0;
      const d =
        (p.discoveredChambers ?? []).some((id) =>
          ['chamber_frostgiant_perch', 'chamber_thornhelm_rune_forge'].includes(id)
        ) || (p.discoveredSkyMonoliths ?? []).includes('sky_thornhelm_zenith')
          ? 1
          : 0;
      return { current: f + s + d, target: 3, completed: f + s + d >= 3 };
    },
  },
  {
    id: 'kc_drakemoor_caldera',
    kingdom: 'drakemoor',
    title: 'Drakemoor Caldera Mastery',
    description: 'Awaken Drakemoor’s Flame, expand Ashbourne Bazaar, and reach a Drakemoor Sky-Aerie or Perch.',
    rewardGold: 360,
    rewardShards: 3,
    rewardEternalEmbers: 2,
    check: (p) => {
      const f = p.awakenedFlames.includes('drakemoor') ? 1 : 0;
      const s = (p.settlementUpgrades ?? []).includes('ashbourne_bazaar') ? 1 : 0;
      const d =
        (p.discoveredChambers ?? []).some((id) =>
          ['chamber_obsidian_egg_vault', 'chamber_drakemoor_covenant_hearth'].includes(id)
        ) || (p.discoveredSkyMonoliths ?? []).includes('sky_drakemoor_aerie')
          ? 1
          : 0;
      return { current: f + s + d, target: 3, completed: f + s + d >= 3 };
    },
  },
];

// ---------------------------------------------------------------------------
// 6. Advanced Gear Forging (+9 & +10 Eternal Forging) & Style Specializations
// ---------------------------------------------------------------------------

export function getEternalForgeCost(currentRank: number): {
  gold: number;
  shards: number;
  dragonsteel: number;
  emberCores: number;
  eternalEmbers: number;
} {
  const step = Math.max(1, currentRank - 7); // rank 8->9 is step 1, 9->10 is step 2
  return {
    gold: 520 + step * 260,
    shards: 4 + step * 2,
    dragonsteel: 2 + step,
    emberCores: 2 + step,
    eternalEmbers: step,
  };
}

export interface EquipmentSpecializationDef {
  styleId: FightingStyleId;
  label: string;
  shortTag: string;
  weaponBonus: string;
  armorBonus: string;
  accentHex: string;
  trailColorHex: number;
  goldCost: number;
  shardCost: number;
}

export const EQUIPMENT_SPECIALIZATIONS: EquipmentSpecializationDef[] = [
  {
    styleId: 'swift_blade',
    label: 'Gale-Edge Imprint',
    shortTag: 'Swift',
    weaponBonus: '+12% Crit Chance & Faster Combo Flow',
    armorBonus: '-12% Dodge Stamina & +8% Move Speed',
    accentHex: '#38bdf8',
    trailColorHex: 0x38bdf8,
    goldCost: 160,
    shardCost: 1,
  },
  {
    styleId: 'heavy_vanguard',
    label: 'Bastion-Breaker Imprint',
    shortTag: 'Vanguard',
    weaponBonus: '+18% Stagger & Heavy Guard-Shatter',
    armorBonus: '+12% Poise & -8% Incoming Heavy Damage',
    accentHex: '#f59e0b',
    trailColorHex: 0xf59e0b,
    goldCost: 160,
    shardCost: 1,
  },
  {
    styleId: 'arcane_warrior',
    label: 'Starlight-Weave Imprint',
    shortTag: 'Arcane',
    weaponBonus: '+16% Spell-Blade & Magic Damage',
    armorBonus: '+20 Max Magic & +18% Magic Regen',
    accentHex: '#a855f7',
    trailColorHex: 0xc084fc,
    goldCost: 160,
    shardCost: 1,
  },
  {
    styleId: 'dragon_guardian',
    label: 'Twin-Flame Imprint',
    shortTag: 'Dragon',
    weaponBonus: '+18% Dragon Synergy & Scorch Detonation',
    armorBonus: '+25 Max Vitality & +1.5s Aegis Ward',
    accentHex: '#f97316',
    trailColorHex: 0xf97316,
    goldCost: 160,
    shardCost: 1,
  },
];

// ---------------------------------------------------------------------------
// 7. Optional Dragon Training Challenges (Appended to TRAINING_DRILLS)
// ---------------------------------------------------------------------------

export const EXPANSION_XI_DRAGON_DRILLS: TrainingDrillDef[] = [
  {
    id: 'drill_dragon_intercept',
    tier: 'Advanced',
    title: 'Fermix Counter-Intercept Drill',
    subtitle: 'Dragon Bond & Tactical Command Mastery',
    description:
      'Practice calling Fermix’s Roar, Sweeping Flame Arc, and Aegis Ward to interrupt charging elites and protect Jacky in coordinated combat.',
    goalLabel: 'Execute 4 Tactical Dragon Commands or Intercepts',
    targetCount: 4,
    rewardXp: 240,
    rewardGold: 180,
    unlockTechniqueId: 'dragon_counter_pulse',
  },
  {
    id: 'drill_signature_branching',
    tier: 'Legendary',
    title: 'Signature Art & Branch Mastery',
    subtitle: 'Momentum Flow & Follow-Up Chains',
    description:
      'Build Combat Momentum, unleash a Fighting Style Signature Move [R], and chain directly into its follow-up Branch Attack.',
    goalLabel: 'Trigger 3 Signature Moves or Follow-Up Branches',
    targetCount: 3,
    rewardXp: 260,
    rewardGold: 200,
    unlockTechniqueId: 'signature_overdrive',
  },
];

// Combined Expansion X + XI Registries (zero circular dependencies)
export const ALL_STYLE_SIGNATURES: StyleSignatureDef[] = [
  ...STYLE_SIGNATURES,
  ...EXPANSION_XI_SIGNATURES,
];

export function getAnyStyleSignatureById(id: StyleSignatureId): StyleSignatureDef {
  return ALL_STYLE_SIGNATURES.find((s) => s.id === id) ?? ALL_STYLE_SIGNATURES[0];
}

export function getStyleSignaturesForStyle(styleId: FightingStyleId): StyleSignatureDef[] {
  return ALL_STYLE_SIGNATURES.filter((s) => s.styleId === styleId);
}

export const ALL_CRUCIBLE_MODIFIERS: BossRematchModifierDef[] = [
  ...BOSS_REMATCH_MODIFIERS,
  ...EXPANSION_XI_CRUCIBLE_MODIFIERS,
];

export const ALL_HIDDEN_CHAMBERS: HiddenChamberDef[] = [
  ...HIDDEN_CHAMBERS,
  ...EXPANSION_XI_CHAMBERS,
];

export const ALL_EXTENDED_WILDLIFE: RareWildlifeDef[] = [
  ...EXPANSION_X_RARE_WILDLIFE,
  ...EXPANSION_XI_WILDLIFE,
];

// ---------------------------------------------------------------------------
// 8. Expansion XI Cosmetics & Achievements
// ---------------------------------------------------------------------------

export const EXPANSION_XI_COSMETICS: CosmeticItemDef[] = [
  {
    id: 'outfit_eternal_sovereign',
    name: 'Eternal Champion Regalia',
    slot: 'outfit',
    description:
      'Radiant starlight-and-obsidian battleplate forged for the defender of all five kingdoms.',
    unlockHint: 'Complete the Crucible Legend Mastery Challenge (3+ Modifiers, Rank A/S)',
    tunicColor: 0x161b2e,
    trimColor: 0xfde047,
    cloakHex: '#b45309',
  },
  {
    id: 'blade_eternal_eclipse',
    name: 'Eternal Eclipse Aura',
    slot: 'blade_style',
    description: 'Twin golden-and-violet flames spiral down the edge of Jacky’s weapon.',
    unlockHint: 'Forge any weapon or armor to Eternal Rank +9 and imprint a Style Specialization',
    bladeColor: 0xfef08a,
    glowColor: 0xc084fc,
  },
  {
    id: 'accessory_eternal_wings',
    name: 'Twin-Flame Shoulder Crest',
    slot: 'accessory',
    description: 'Sculpted dragon-wing pauldrons honoring an unbreakable bond with Fermix.',
    unlockHint: 'Complete the Sovereign of the High Skies Mastery Challenge',
  },
];

export const EXPANSION_XI_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_eternal_mastery',
    title: 'Beyond All Limits',
    category: 'combat',
    description: 'Unlock at least 5 Legendary Mastery passive specializations.',
    rewardGold: 480,
  },
  {
    id: 'ach_ultimate_signatures',
    title: 'Sovereign of Eight Arts',
    category: 'combat',
    description: 'Unlock 6 or more Fighting Style Signature Moves.',
    rewardGold: 500,
  },
  {
    id: 'ach_dragon_bond_12',
    title: 'Eternal Twin-Flame Bond',
    category: 'dragon',
    description: 'Reach Dragon Bond Level 10 or higher with Fermix.',
    rewardGold: 520,
    rewardCosmeticId: 'accessory_eternal_wings',
  },
  {
    id: 'ach_sky_monoliths',
    title: 'Archivist of the High Skies',
    category: 'exploration',
    description: 'Discover all 4 floating Sky Monoliths across Eldoria.',
    rewardGold: 440,
  },
  {
    id: 'ach_crucible_grandmaster',
    title: 'Eternal Crucible Sovereign',
    category: 'trials',
    description: 'Clear a Boss Rematch with 4 or more active Crucible Modifiers.',
    rewardGold: 680,
    rewardCosmeticId: 'outfit_eternal_sovereign',
  },
  {
    id: 'ach_eternal_forge_10',
    title: 'Forge of the Last Flame',
    category: 'combat',
    description: 'Ascend any weapon or armor to maximum Eternal Rank +10.',
    rewardGold: 600,
    rewardCosmeticId: 'blade_eternal_eclipse',
  },
];
