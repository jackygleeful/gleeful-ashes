import { AchievementDef, CosmeticItemDef } from './legendData';
import { EnemyArchetype, FightingStyleId } from './types';

export interface FightingStyleDef {
  id: FightingStyleId;
  name: string;
  subtitle: string;
  accentHex: string;
  description: string;
  signaturePerk: string;
  unlockCostGold: number;
  unlockCostShards: number;
  maxRank: number;
  baseBonuses: {
    attackSpeedMult: number;
    lightDamageMult: number;
    heavyDamageMult: number;
    staggerMult: number;
    magicCostMult: number;
    magicDamageMult: number;
    guardStabilityMult: number;
    dodgeRecoveryMult: number;
    synergyGainMult: number;
    parryWindowBonusSec: number;
  };
  perRankScaling: {
    attackSpeedAdd: number;
    damageAdd: number;
    staggerAdd: number;
    magicCostReduce: number;
    synergyGainAdd: number;
    guardStabilityAdd: number;
  };
}

export const FIGHTING_STYLES: FightingStyleDef[] = [
  {
    id: 'swift_blade',
    name: 'Swift Blade',
    subtitle: 'Tempo · Precision · Rapid Follow-Ups',
    accentHex: '#38bdf8',
    description:
      'Fluid diagonal footwork and razor-fast sword cadence designed to outpace heavy foes, slip behind shields, and chain rapid directional follow-ups.',
    signaturePerk:
      'Faster combo swings, brisker dodge recovery, and +20% flank & counter-slash momentum gain.',
    unlockCostGold: 0,
    unlockCostShards: 0,
    maxRank: 5,
    baseBonuses: {
      attackSpeedMult: 1.16,
      lightDamageMult: 1.08,
      heavyDamageMult: 0.98,
      staggerMult: 0.96,
      magicCostMult: 1.0,
      magicDamageMult: 1.0,
      guardStabilityMult: 0.95,
      dodgeRecoveryMult: 1.18,
      synergyGainMult: 1.05,
      parryWindowBonusSec: 0.04,
    },
    perRankScaling: {
      attackSpeedAdd: 0.03,
      damageAdd: 0.035,
      staggerAdd: 0.02,
      magicCostReduce: 0.01,
      synergyGainAdd: 0.03,
      guardStabilityAdd: 0.02,
    },
  },
  {
    id: 'heavy_vanguard',
    name: 'Heavy Vanguard',
    subtitle: 'Poise · Guard Break · Crushing Cleaves',
    accentHex: '#f59e0b',
    description:
      'Disciplined knightly stance emphasizing unyielding guard, shield-shattering charged cleaves, and devastating stagger damage against armored elites.',
    signaturePerk:
      'Charged heavies deal heightened stagger & guard break, while blocking absorbs far less stamina.',
    unlockCostGold: 160,
    unlockCostShards: 1,
    maxRank: 5,
    baseBonuses: {
      attackSpeedMult: 0.95,
      lightDamageMult: 1.04,
      heavyDamageMult: 1.24,
      staggerMult: 1.28,
      magicCostMult: 1.0,
      magicDamageMult: 1.0,
      guardStabilityMult: 1.28,
      dodgeRecoveryMult: 0.95,
      synergyGainMult: 1.04,
      parryWindowBonusSec: 0.03,
    },
    perRankScaling: {
      attackSpeedAdd: 0.015,
      damageAdd: 0.045,
      staggerAdd: 0.06,
      magicCostReduce: 0.0,
      synergyGainAdd: 0.02,
      guardStabilityAdd: 0.05,
    },
  },
  {
    id: 'arcane_warrior',
    name: 'Arcane Warrior',
    subtitle: 'Spell-Blade Flow · Aether Surge',
    accentHex: '#a855f7',
    description:
      'Channels covenant Aether directly through sword combos, seamlessly cancelling heavy swings into spells and sustaining elemental blade infusions.',
    signaturePerk:
      'Reduced magic costs, amplified Sword-to-Spell surge, and +25% wider infused elemental cleave.',
    unlockCostGold: 220,
    unlockCostShards: 2,
    maxRank: 5,
    baseBonuses: {
      attackSpeedMult: 1.05,
      lightDamageMult: 1.04,
      heavyDamageMult: 1.08,
      staggerMult: 1.06,
      magicCostMult: 0.82,
      magicDamageMult: 1.2,
      guardStabilityMult: 1.02,
      dodgeRecoveryMult: 1.06,
      synergyGainMult: 1.1,
      parryWindowBonusSec: 0.02,
    },
    perRankScaling: {
      attackSpeedAdd: 0.02,
      damageAdd: 0.04,
      staggerAdd: 0.03,
      magicCostReduce: 0.035,
      synergyGainAdd: 0.04,
      guardStabilityAdd: 0.02,
    },
  },
  {
    id: 'dragon_guardian',
    name: 'Dragon Guardian',
    subtitle: 'Fermix Bond · Ember Ignition · Aegis',
    accentHex: '#f97316',
    description:
      'Fights as one synchronized unit with Fermix, rapidly building Dragon Synergy, igniting scorched targets, and inspiring protective dragon intercepts.',
    signaturePerk:
      'Rapid Synergy buildup, stronger Ember Ignition bursts, and longer Aegis Flame Ward protection.',
    unlockCostGold: 260,
    unlockCostShards: 2,
    maxRank: 5,
    baseBonuses: {
      attackSpeedMult: 1.04,
      lightDamageMult: 1.06,
      heavyDamageMult: 1.12,
      staggerMult: 1.12,
      magicCostMult: 0.92,
      magicDamageMult: 1.1,
      guardStabilityMult: 1.16,
      dodgeRecoveryMult: 1.05,
      synergyGainMult: 1.32,
      parryWindowBonusSec: 0.03,
    },
    perRankScaling: {
      attackSpeedAdd: 0.02,
      damageAdd: 0.035,
      staggerAdd: 0.04,
      magicCostReduce: 0.02,
      synergyGainAdd: 0.08,
      guardStabilityAdd: 0.04,
    },
  },
];

export interface ResolvedStyleBonuses {
  id: FightingStyleId;
  name: string;
  rank: number;
  attackSpeedMult: number;
  lightDamageMult: number;
  heavyDamageMult: number;
  staggerMult: number;
  magicCostMult: number;
  magicDamageMult: number;
  guardStabilityMult: number;
  dodgeRecoveryMult: number;
  synergyGainMult: number;
  parryWindowBonusSec: number;
}

export function getFightingStyleDef(id: FightingStyleId): FightingStyleDef {
  return FIGHTING_STYLES.find((s) => s.id === id) ?? FIGHTING_STYLES[0];
}

export function getFightingStyleBonuses(
  id: FightingStyleId,
  rank = 1
): ResolvedStyleBonuses {
  const def = getFightingStyleDef(id);
  const extra = Math.max(0, Math.min(def.maxRank - 1, rank - 1));
  return {
    id: def.id,
    name: def.name,
    rank: Math.max(1, Math.min(def.maxRank, rank)),
    attackSpeedMult: Number((def.baseBonuses.attackSpeedMult + extra * def.perRankScaling.attackSpeedAdd).toFixed(3)),
    lightDamageMult: Number((def.baseBonuses.lightDamageMult + extra * def.perRankScaling.damageAdd).toFixed(3)),
    heavyDamageMult: Number((def.baseBonuses.heavyDamageMult + extra * def.perRankScaling.damageAdd).toFixed(3)),
    staggerMult: Number((def.baseBonuses.staggerMult + extra * def.perRankScaling.staggerAdd).toFixed(3)),
    magicCostMult: Math.max(0.62, Number((def.baseBonuses.magicCostMult - extra * def.perRankScaling.magicCostReduce).toFixed(3))),
    magicDamageMult: Number((def.baseBonuses.magicDamageMult + extra * def.perRankScaling.damageAdd).toFixed(3)),
    guardStabilityMult: Number((def.baseBonuses.guardStabilityMult + extra * def.perRankScaling.guardStabilityAdd).toFixed(3)),
    dodgeRecoveryMult: Number((def.baseBonuses.dodgeRecoveryMult + extra * 0.02).toFixed(3)),
    synergyGainMult: Number((def.baseBonuses.synergyGainMult + extra * def.perRankScaling.synergyGainAdd).toFixed(3)),
    parryWindowBonusSec: Number((def.baseBonuses.parryWindowBonusSec + extra * 0.008).toFixed(3)),
  };
}

export function getStyleUpgradeCost(currentRank: number): { gold: number; shards: number } {
  const next = Math.max(1, currentRank);
  return {
    gold: 140 + next * 110,
    shards: Math.max(1, Math.ceil(next * 0.75)),
  };
}

// ---------------------------------------------------------------------------
// Distinct Equipment Combat Build Attributes (Weapons & Armors)
// ---------------------------------------------------------------------------

export interface WeaponCombatAttrs {
  attackSpeedMult: number;     // 0.88 .. 1.18
  staggerPower: number;        // 0.85 .. 1.45
  counterBonusPct: number;     // +10 .. +42%
  magicEfficiencyPct: number;  // 0 .. +30%
  archetypeLabel: string;
}

export interface ArmorCombatAttrs {
  guardStabilityPct: number;   // +6 .. +42%
  dodgeEfficiencyPct: number;  // +4 .. +28%
  elementalWardPct: number;    // +5 .. +30%
  archetypeLabel: string;
}

const WEAPON_ATTR_MAP: Record<string, WeaponCombatAttrs> = {
  briar_blade: {
    attackSpeedMult: 1.12,
    staggerPower: 0.95,
    counterBonusPct: 24,
    magicEfficiencyPct: 6,
    archetypeLabel: 'Agile Duelist',
  },
  silverwyn_edge: {
    attackSpeedMult: 1.15,
    staggerPower: 1.0,
    counterBonusPct: 28,
    magicEfficiencyPct: 22,
    archetypeLabel: 'Spell-Ranger',
  },
  royal_vanguard: {
    attackSpeedMult: 0.98,
    staggerPower: 1.24,
    counterBonusPct: 20,
    magicEfficiencyPct: 12,
    archetypeLabel: 'Vanguard Knight',
  },
  frost_cleaver: {
    attackSpeedMult: 0.92,
    staggerPower: 1.38,
    counterBonusPct: 18,
    magicEfficiencyPct: 16,
    archetypeLabel: 'Glacial Breaker',
  },
  aetherion: {
    attackSpeedMult: 1.1,
    staggerPower: 1.32,
    counterBonusPct: 36,
    magicEfficiencyPct: 28,
    archetypeLabel: 'Covenant Legend',
  },
};

const ARMOR_ATTR_MAP: Record<string, ArmorCombatAttrs> = {
  briar_tunic: {
    guardStabilityPct: 8,
    dodgeEfficiencyPct: 20,
    elementalWardPct: 6,
    archetypeLabel: 'Light Skirmisher',
  },
  silverwyn_mantle: {
    guardStabilityPct: 16,
    dodgeEfficiencyPct: 26,
    elementalWardPct: 18,
    archetypeLabel: 'Mist Warden',
  },
  aurevian_plate: {
    guardStabilityPct: 34,
    dodgeEfficiencyPct: 10,
    elementalWardPct: 16,
    archetypeLabel: 'Bulwark Plate',
  },
  covenant_guardian: {
    guardStabilityPct: 38,
    dodgeEfficiencyPct: 22,
    elementalWardPct: 28,
    archetypeLabel: 'Dragon Guardian',
  },
};

export function getWeaponCombatAttrs(weaponId: string, upgradeRank = 0): WeaponCombatAttrs {
  const base = WEAPON_ATTR_MAP[weaponId] ?? WEAPON_ATTR_MAP.briar_blade;
  const r = Math.max(0, Math.min(5, upgradeRank));
  return {
    attackSpeedMult: Number((base.attackSpeedMult + r * 0.012).toFixed(2)),
    staggerPower: Number((base.staggerPower + r * 0.04).toFixed(2)),
    counterBonusPct: Math.round(base.counterBonusPct + r * 3),
    magicEfficiencyPct: Math.round(base.magicEfficiencyPct + r * 2),
    archetypeLabel: base.archetypeLabel,
  };
}

export function getArmorCombatAttrs(armorId: string, upgradeRank = 0): ArmorCombatAttrs {
  const base = ARMOR_ATTR_MAP[armorId] ?? ARMOR_ATTR_MAP.briar_tunic;
  const r = Math.max(0, Math.min(5, upgradeRank));
  return {
    guardStabilityPct: Math.round(base.guardStabilityPct + r * 3),
    dodgeEfficiencyPct: Math.round(base.dodgeEfficiencyPct + r * 2),
    elementalWardPct: Math.round(base.elementalWardPct + r * 2.5),
    archetypeLabel: base.archetypeLabel,
  };
}

// ---------------------------------------------------------------------------
// Adaptive Enemy Personalities
// ---------------------------------------------------------------------------

export type EnemyPersonalityId =
  | 'disciplined_shield'
  | 'heavy_counter'
  | 'agile_duelist'
  | 'relentless_undead'
  | 'colossal_crusher'
  | 'arcane_sentinel'
  | 'sky_predator';

export interface EnemyPersonalityProfile {
  id: EnemyPersonalityId;
  label: string;
  adaptHintLight: string;
  adaptHintHeavy: string;
  adaptHintMagic: string;
  frontalShieldArcDot: number; // dot product threshold for frontal block
  canCounterHeavy: boolean;
  canEvadeSlowAttack: boolean;
  fearsDragonRoar: boolean;
}

export const ENEMY_PERSONALITIES: Record<EnemyPersonalityId, EnemyPersonalityProfile> = {
  disciplined_shield: {
    id: 'disciplined_shield',
    label: 'Shield Tactician',
    adaptHintLight: 'Shield raised — FLANK or use HEAVY BREAK!',
    adaptHintHeavy: 'Bracing against heavies — mix LIGHT or MAGIC!',
    adaptHintMagic: 'Closing distance fast — PARRY or DODGE!',
    frontalShieldArcDot: 0.22,
    canCounterHeavy: false,
    canEvadeSlowAttack: false,
    fearsDragonRoar: true,
  },
  heavy_counter: {
    id: 'heavy_counter',
    label: 'Riposte Specialist',
    adaptHintLight: 'Guarding combos — HEAVY BREAK or FLANK!',
    adaptHintHeavy: 'Reading heavy windups — use SWIFT or PARRY!',
    adaptHintMagic: 'Dispersing spells — close in with BLADE!',
    frontalShieldArcDot: 0.26,
    canCounterHeavy: true,
    canEvadeSlowAttack: false,
    fearsDragonRoar: true,
  },
  agile_duelist: {
    id: 'agile_duelist',
    label: 'Agile Skirmisher',
    adaptHintLight: 'Weaving combos — PARRY their lunge!',
    adaptHintHeavy: 'Evading slow swings — SWIFT or AETHER!',
    adaptHintMagic: 'Dashing through spells — COUNTER-SLASH!',
    frontalShieldArcDot: 0.4,
    canCounterHeavy: false,
    canEvadeSlowAttack: true,
    fearsDragonRoar: true,
  },
  relentless_undead: {
    id: 'relentless_undead',
    label: 'Relentless Thrall',
    adaptHintLight: 'Pressing through light blows — STAGGER or FIRE!',
    adaptHintHeavy: 'Surging as a pack — SWEEP or DRAGON ROAR!',
    adaptHintMagic: 'Shrugging chill — use FLAME or HEAVY!',
    frontalShieldArcDot: 0.5,
    canCounterHeavy: false,
    canEvadeSlowAttack: false,
    fearsDragonRoar: true,
  },
  colossal_crusher: {
    id: 'colossal_crusher',
    label: 'Colossal Breaker',
    adaptHintLight: 'Sweeping wide — PERFECT DODGE into flank!',
    adaptHintHeavy: 'Trading poise — PARRY or DRAGON SLAM!',
    adaptHintMagic: 'Advancing through Aether — keep moving!',
    frontalShieldArcDot: 0.45,
    canCounterHeavy: false,
    canEvadeSlowAttack: false,
    fearsDragonRoar: false,
  },
  arcane_sentinel: {
    id: 'arcane_sentinel',
    label: 'Arcane Tactician',
    adaptHintLight: 'Warding close strikes — BREAK with HEAVY!',
    adaptHintHeavy: 'Shifting away — DASH-SLASH to close!',
    adaptHintMagic: 'Absorbing raw Aether — use STEEL or FLAME!',
    frontalShieldArcDot: 0.25,
    canCounterHeavy: true,
    canEvadeSlowAttack: true,
    fearsDragonRoar: false,
  },
  sky_predator: {
    id: 'sky_predator',
    label: 'Sky Apex',
    adaptHintLight: 'Aloft — call FERMIX or AETHER WAVE!',
    adaptHintHeavy: 'Swooping — DODGE and PUNISH landing!',
    adaptHintMagic: 'Banking wide — use FERMIX SKY STRIKE!',
    frontalShieldArcDot: 0.5,
    canCounterHeavy: false,
    canEvadeSlowAttack: true,
    fearsDragonRoar: false,
  },
};

export function getEnemyPersonalityForArchetype(archetype: EnemyArchetype): EnemyPersonalityId {
  switch (archetype) {
    case 'royal_soldier':
      return 'disciplined_shield';
    case 'dark_knight':
    case 'boss_malrik':
    case 'boss_warden':
    case 'boss_vaelthar':
      return 'heavy_counter';
    case 'masked_rider':
    case 'dark_creature':
      return 'agile_duelist';
    case 'undead_warrior':
      return 'relentless_undead';
    case 'giant_warrior':
    case 'boss_ash_colossus':
      return 'colossal_crusher';
    case 'magical_guardian':
    case 'boss_vexor':
    case 'boss_tempest_archon':
      return 'arcane_sentinel';
    case 'corrupted_dragon':
    case 'sky_drake':
    case 'boss_cindermaw':
    case 'boss_borealis_wyrm':
      return 'sky_predator';
    default:
      return 'disciplined_shield';
  }
}

// ---------------------------------------------------------------------------
// Expansion IX Cosmetics & Achievements
// ---------------------------------------------------------------------------

export const EXPANSION_IX_COSMETICS: CosmeticItemDef[] = [
  {
    id: 'blade_unbroken_covenant',
    name: 'Blade of the Unbroken Covenant',
    slot: 'blade_style',
    description: 'Prismatic gold-and-azure legend blade forged for masters of Momentum Flow.',
    unlockHint: 'Reach Legendary Flow (90%+ Momentum) or clear the Boss Pattern Training Challenge.',
    bladeColor: 0xe0f2fe,
    glowColor: 0x38bdf8,
  },
  {
    id: 'outfit_grandmaster_vanguard',
    name: 'Grandmaster Vanguard Regalia',
    slot: 'outfit',
    description: 'Ceremonial ivory-and-ember duelist coat honoring masters of Eldoria’s four fighting styles.',
    unlockHint: 'Unlock at least 3 Fighting Styles or clear 6 Training Arena Challenges.',
    tunicColor: 0x242636,
    trimColor: 0x38bdf8,
  },
  {
    id: 'accessory_momentum_mantle',
    name: 'Mantle of Eternal Momentum',
    slot: 'accessory',
    description: 'Flowing cerulean-gold tactical mantle prized by swordmasters and dragon riders.',
    unlockHint: 'Achieve a 15-hit combo or 12+ Flank Strikes in live combat.',
    cloakHex: '#1d4ed8',
  },
];

export const EXPANSION_IX_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_four_styles',
    title: 'Grandmaster of the Four Styles',
    category: 'combat',
    description: 'Unlock all four Legendary Fighting Styles (Swift Blade, Heavy Vanguard, Arcane Warrior, Dragon Guardian).',
    rewardGold: 480,
    rewardCosmeticId: 'outfit_grandmaster_vanguard',
  },
  {
    id: 'ach_momentum_sovereign',
    title: 'Momentum Sovereign',
    category: 'combat',
    description: 'Trigger 5 Momentum Surges or reach Legendary Flow with varied combat techniques.',
    rewardGold: 360,
    rewardCosmeticId: 'blade_unbroken_covenant',
  },
  {
    id: 'ach_flank_tactician',
    title: 'Shadow Behind the Shield',
    category: 'combat',
    description: 'Outmaneuver shielding foes and land 10 Flank Strikes in live combat.',
    rewardGold: 320,
    rewardCosmeticId: 'accessory_momentum_mantle',
  },
  {
    id: 'ach_arena_grandmaster',
    title: 'Arena Grandmaster',
    category: 'combat',
    description: 'Complete at least 6 Training Arena Challenges including a Legendary tier drill.',
    rewardGold: 450,
  },
  {
    id: 'ach_combo_virtuoso',
    title: 'Unbroken Rhythm',
    category: 'combat',
    description: 'Reach a 15-hit combo chain in battle without losing momentum.',
    rewardGold: 300,
  },
];
