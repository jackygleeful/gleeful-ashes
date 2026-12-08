import {
  EXPANSION_IX_ACHIEVEMENTS,
  EXPANSION_IX_COSMETICS,
} from './combatMasteryData';
import { AchievementDef, CosmeticItemDef } from './legendData';
import {
  EXPANSION_X_ACHIEVEMENTS,
  EXPANSION_X_COSMETICS,
} from './livingLegendData';
import {
  EXPANSION_XI_ACHIEVEMENTS,
  EXPANSION_XI_COSMETICS,
  EXPANSION_XI_DRAGON_DRILLS,
} from './eternalChampionData';
import {
  EXPANSION_XII_ACHIEVEMENTS,
  EXPANSION_XII_COSMETICS,
  EXPANSION_XII_DRILLS,
} from './ascensionData';
import {
  EXPANSION_XIII_ACHIEVEMENTS,
  EXPANSION_XIII_COSMETICS,
} from './eternalWorldData';
import {
  EXPANSION_XIV_ACHIEVEMENTS,
  EXPANSION_XIV_COSMETICS,
} from './infiniteLegendsData';
import {
  ETERNAL_CROWN_ACHIEVEMENTS,
  ETERNAL_CROWN_COSMETICS,
} from './eternalCrownData';
import { KingdomId, Vec2 } from './types';

export interface WarEncounterDef {
  id: string;
  title: string;
  subtitle: string;
  kingdom: KingdomId;
  pos: Vec2;
  recommendedLevel: number;
  commanderName: string;
  commanderTitle: string;
  factionName: string;
  formationStyle: 'shield_wall' | 'arcane_ambush' | 'siege_vanguard' | 'mountain_pack' | 'drake_legion';
  allies: Array<{ id: string; name: string; role: 'zevurika' | 'kael' | 'gorthak' | 'guard' | 'ranger' }>;
  siegeTargets: number;
  siegeLabel: string;
  captivesToRescue: number;
  description: string;
  primaryObjectiveText: string;
  optionalObjectiveText: string;
  optionalObjectiveKind: 'allies_healthy' | 'fast_commander' | 'hazard_kill' | 'rescue_first' | 'dragon_finisher';
  goldTimeSec: number;
  rewardXp: number;
  rewardGold: number;
  rewardDragonsteel: number;
  rewardEmberCores: number;
  rewardTitle: string;
  rewardCosmeticId: string;
  rewardCosmeticName: string;
  unlockTechniqueId?: string;
}

export interface CombatTechniqueDef {
  id:
    | 'tempest_chain'
    | 'riposte_flash'
    | 'aether_infusion'
    | 'sky_plunge'
    | 'executioner_cleave'
    | 'crimson_cross_slash'
    | 'aether_tempest_burst'
    | 'sovereign_dragon_plunge'
    | 'dragon_counter_pulse'
    | 'signature_overdrive'
    | 'parry_ascension_chain'
    | 'aerial_crescent_chain'
    | 'spell_sword_sync'
    | 'fermix_ascended_finisher';
  name: string;
  category:
    | 'Sword Chain'
    | 'Parry Counter'
    | 'Spell-Blade'
    | 'Aerial Sword'
    | 'Stagger Finisher'
    | 'Directional Branch'
    | 'Momentum Surge'
    | 'Dragon Combo';
  inputHint: string;
  description: string;
  unlockHint: string;
}

export type TrainingDrillTier = 'Beginner' | 'Intermediate' | 'Advanced' | 'Legendary';

export interface TrainingDrillDef {
  id:
    | 'drill_free'
    | 'drill_parry'
    | 'drill_dodge'
    | 'drill_combo'
    | 'drill_dragon'
    | 'drill_branch_combo'
    | 'drill_arcane_flow'
    | 'drill_survival_gauntlet'
    | 'drill_boss_patterns'
    | 'drill_dragon_intercept'
    | 'drill_signature_branching'
    | 'drill_parry_ascension'
    | 'drill_aerial_crescent'
    | 'drill_spell_sword_sync';
  tier: TrainingDrillTier;
  title: string;
  subtitle: string;
  description: string;
  goalLabel: string;
  targetCount: number;
  rewardXp: number;
  rewardGold: number;
  unlockTechniqueId?: CombatTechniqueDef['id'];
}

export interface CommanderTacticProfile {
  factionName: string;
  hornCallout: string;
  formationCallout: string;
  brokenCallout: string;
  bannerColorHex: number;
  accentColorHex: number;
}

export const COMMANDER_TACTICS: Record<WarEncounterDef['formationStyle'], CommanderTacticProfile> = {
  shield_wall: {
    factionName: 'Vaelthar Iron Vanguard',
    hornCallout: 'Commander sounds the Iron Horn — Shieldbearers & Archers advancing!',
    formationCallout: 'Iron Vanguard locks shields in front of longbow volleys!',
    brokenCallout: 'Commander fallen! Iron Vanguard formation shattered (+30% Vulnerability)!',
    bannerColorHex: 0x991b1b,
    accentColorHex: 0xf59e0b,
  },
  arcane_ambush: {
    factionName: 'Shadow Inquisitor Coven',
    hornCallout: 'Inquisitor summons dark acolytes through a rift!',
    formationCallout: 'Shadow Shieldbearers screen arcane casters — flank or break their guard!',
    brokenCallout: 'Inquisitor defeated! Shadow wards collapse across the clearing!',
    bannerColorHex: 0x581c87,
    accentColorHex: 0xc084fc,
  },
  siege_vanguard: {
    factionName: 'Obsidian Siege Legion',
    hornCallout: 'Dread Commander signals harpoon drake-hunters & siege reinforcements!',
    formationCallout: 'Obsidian harpooners target Fermix while heavy knights guard the obelisks!',
    brokenCallout: 'Obsidian Commander slain! Remaining legionaries stagger in disarray!',
    bannerColorHex: 0x1f2937,
    accentColorHex: 0xef4444,
  },
  mountain_pack: {
    factionName: 'Frost-Iron Raiders',
    hornCallout: 'War-Captain blows the Frost Horn — Mountain crushers charging!',
    formationCallout: 'Raiders encircle the pass — shatter unstable cliff boulders to break them!',
    brokenCallout: 'War-Captain defeated! Frost-Iron raiders lose their battle cadence!',
    bannerColorHex: 0x0f3b5c,
    accentColorHex: 0x38bdf8,
  },
  drake_legion: {
    factionName: 'Ashen Dragonlord Host',
    hornCallout: 'Dragonlord Ignar calls Corrupted Sky Drakes & Caldera Champions!',
    formationCallout: 'Ground heavy shields & aerial Sky Drakes coordinate — command Fermix to dominate!',
    brokenCallout: 'Dragonlord Ignar overthrown! The Caldera warband breaks ranks!',
    bannerColorHex: 0x7c2d12,
    accentColorHex: 0xf97316,
  },
};

export const WAR_ENCOUNTERS: WarEncounterDef[] = [
  {
    id: 'war_aurevian_bridge',
    title: 'Siege of the Royal Bridge',
    subtitle: 'Aurevian Settlement Defense · Shield-Wall & Siege Engines',
    kingdom: 'aurevian',
    pos: { x: -58, z: 64 },
    recommendedLevel: 4,
    commanderName: 'Commander Vance',
    commanderTitle: 'Iron Vanguard Tactician',
    factionName: 'Vaelthar Iron Vanguard',
    formationStyle: 'shield_wall',
    allies: [
      { id: 'ally_kael', name: 'Kael Draven', role: 'kael' },
      { id: 'ally_guard_1', name: 'Royal Vanguard', role: 'guard' },
      { id: 'ally_guard_2', name: 'Bridge Sentinel', role: 'guard' },
    ],
    siegeTargets: 2,
    siegeLabel: 'Obsidian Siege Trebuchets',
    captivesToRescue: 0,
    description:
      'Vaelthar’s Iron Vanguard has rolled twin siege trebuchets toward the Aurevian Royal Bridge. Fight beside Kael Draven and the bridge guards to shatter their shield wall and silence the engines.',
    primaryObjectiveText: 'Destroy 2 Siege Trebuchets & defeat Commander Vance’s warband',
    optionalObjectiveText: 'Keep Kael & allied guards above 50% combined vitality',
    optionalObjectiveKind: 'allies_healthy',
    goldTimeSec: 95,
    rewardXp: 440,
    rewardGold: 360,
    rewardDragonsteel: 2,
    rewardEmberCores: 1,
    rewardTitle: 'Bulwark of the Royal Bridge',
    rewardCosmeticId: 'outfit_eternal_champion',
    rewardCosmeticName: 'Eternal Champion Dragonplate',
    unlockTechniqueId: 'tempest_chain',
  },
  {
    id: 'war_silverwyn_sanctum',
    title: 'Starlight Ambush at Moonlit Shores',
    subtitle: 'Silverwyn Captive Rescue · Arcane Screen & Inquisitors',
    kingdom: 'silverwyn',
    pos: { x: -124, z: 42 },
    recommendedLevel: 5,
    commanderName: 'Inquisitor Mora',
    commanderTitle: 'Mistress of Shadow Wards',
    factionName: 'Shadow Inquisitor Coven',
    formationStyle: 'arcane_ambush',
    allies: [
      { id: 'ally_zevurika', name: 'Zevurika Valerienne', role: 'zevurika' },
      { id: 'ally_ranger_1', name: 'Silverwyn Ranger', role: 'ranger' },
    ],
    siegeTargets: 0,
    siegeLabel: 'Arcane Cages',
    captivesToRescue: 3,
    description:
      'Shadow inquisitors have trapped three Silverwyn scouts inside runic cages beside Moonlit Lake. Fight alongside Zevurika, break the enemy shield screen, and free every captive.',
    primaryObjectiveText: 'Rescue 3 Captured Silverwyn Rangers & defeat Inquisitor Mora',
    optionalObjectiveText: 'Free all 3 captives before defeating Inquisitor Mora',
    optionalObjectiveKind: 'rescue_first',
    goldTimeSec: 100,
    rewardXp: 490,
    rewardGold: 400,
    rewardDragonsteel: 2,
    rewardEmberCores: 2,
    rewardTitle: 'Liberator of Moonlit Shores',
    rewardCosmeticId: 'blade_dawn_crest',
    rewardCosmeticName: 'Zevurika Dawn-Crest Blade',
    unlockTechniqueId: 'aether_infusion',
  },
  {
    id: 'war_ebonreach_citadel',
    title: 'March on the Obsidian Bastion',
    subtitle: 'Ebonreach Battlefield Advance · Obelisks & Anti-Air Harpoons',
    kingdom: 'ebonreach',
    pos: { x: -82, z: -64 },
    recommendedLevel: 6,
    commanderName: 'Dread-Captain Korr',
    commanderTitle: 'Drake-Bane Commander',
    factionName: 'Obsidian Siege Legion',
    formationStyle: 'siege_vanguard',
    allies: [
      { id: 'ally_zevurika', name: 'Zevurika Valerienne', role: 'zevurika' },
      { id: 'ally_kael', name: 'Kael Draven', role: 'kael' },
    ],
    siegeTargets: 3,
    siegeLabel: 'Shadow Runestone Obelisks',
    captivesToRescue: 0,
    description:
      'Advance through Ebonreach’s black marsh beside Zevurika and Kael. Dread-Captain Korr’s harpooners seek to isolate Fermix while dark obelisks empower the legion—interrupt his horn and topple the spires.',
    primaryObjectiveText: 'Shatter 3 Shadow Obelisks & defeat Dread-Captain Korr',
    optionalObjectiveText: 'Interrupt or slay Korr before reinforcements overwhelm the field',
    optionalObjectiveKind: 'fast_commander',
    goldTimeSec: 110,
    rewardXp: 560,
    rewardGold: 460,
    rewardDragonsteel: 3,
    rewardEmberCores: 2,
    rewardTitle: 'Breaker of the Obsidian Legion',
    rewardCosmeticId: 'accessory_war_sovereign',
    rewardCosmeticName: 'Sovereign War-Commander Mantle',
    unlockTechniqueId: 'executioner_cleave',
  },
  {
    id: 'war_thornhelm_pass',
    title: 'Avalanche of the Iron Horns',
    subtitle: 'Thornhelm Pass Defense · Dynamic Traps & Giant Allies',
    kingdom: 'thornhelm',
    pos: { x: -58, z: -146 },
    recommendedLevel: 7,
    commanderName: 'War-Captain Skar',
    commanderTitle: 'Iron-Horn Reaver',
    factionName: 'Frost-Iron Raiders',
    formationStyle: 'mountain_pack',
    allies: [
      { id: 'ally_gorthak', name: 'Elder Giant Vanguard', role: 'gorthak' },
      { id: 'ally_kael', name: 'Kael Draven', role: 'kael' },
    ],
    siegeTargets: 2,
    siegeLabel: 'Frost-Iron Battering Rams',
    captivesToRescue: 1,
    description:
      'Frost-Iron warbands are battering the northern road toward Gorthak’s Hall. Stand beside Thornhelm’s giant warriors, collapse unstable cliff rocks onto enemy formations, and rescue the trapped scout.',
    primaryObjectiveText: 'Destroy 2 Battering Rams, rescue the Scout & defeat War-Captain Skar',
    optionalObjectiveText: 'Trigger an environmental hazard explosion or rockfall during combat',
    optionalObjectiveKind: 'hazard_kill',
    goldTimeSec: 115,
    rewardXp: 620,
    rewardGold: 520,
    rewardDragonsteel: 3,
    rewardEmberCores: 3,
    rewardTitle: 'Warden of the Northern Pass',
    rewardCosmeticId: 'outfit_dragonscale_warlord',
    rewardCosmeticName: 'War of Dragons Scale Armor',
    unlockTechniqueId: 'sky_plunge',
  },
  {
    id: 'war_drakemoor_caldera',
    title: 'The War of Dragons: Caldera Sky-Front',
    subtitle: 'Drakemoor Grand Battle · Combined Ground & Aerial Warfare',
    kingdom: 'drakemoor',
    pos: { x: 132, z: -58 },
    recommendedLevel: 9,
    commanderName: 'Dragonlord Ignar',
    commanderTitle: 'Scourge of the Caldera',
    factionName: 'Ashen Dragonlord Host',
    formationStyle: 'drake_legion',
    allies: [
      { id: 'ally_zevurika', name: 'Zevurika Valerienne', role: 'zevurika' },
      { id: 'ally_kael', name: 'Kael Draven', role: 'kael' },
      { id: 'ally_guard_1', name: 'Covenant Champion', role: 'guard' },
    ],
    siegeTargets: 2,
    siegeLabel: 'Molten Siege Cannons',
    captivesToRescue: 0,
    description:
      'The decisive clash of the War of Dragons. Fight alongside Zevurika, Kael, and Fermix across Drakemoor’s volcanic floor while corrupted Sky Drakes wheel overhead and Molten Siege Cannons rain ash.',
    primaryObjectiveText: 'Destroy 2 Molten Cannons & defeat Dragonlord Ignar’s Host',
    optionalObjectiveText: 'Unleash an Ash & Flame Finisher or Fermix Aerial Support strike',
    optionalObjectiveKind: 'dragon_finisher',
    goldTimeSec: 125,
    rewardXp: 780,
    rewardGold: 680,
    rewardDragonsteel: 4,
    rewardEmberCores: 4,
    rewardTitle: 'Eternal Champion of Eldoria',
    rewardCosmeticId: 'blade_dragon_fang',
    rewardCosmeticName: 'Drakemoor War-Fang Blade',
    unlockTechniqueId: 'riposte_flash',
  },
];

export const COMBAT_TECHNIQUES: CombatTechniqueDef[] = [
  {
    id: 'tempest_chain',
    name: '5-Hit Tempest Blade Chain',
    category: 'Sword Chain',
    inputHint: 'LMB × 5',
    description:
      'Extends Jacky’s 4-hit sword combo into a 5th whirling crescent finale that cleaves surrounding foes and generates +12% Dragon Synergy.',
    unlockHint: 'Clear Siege of the Royal Bridge or complete the Spell-Blade & Combo Training Drill.',
  },
  {
    id: 'riposte_flash',
    name: 'Sovereign Parry Riposte',
    category: 'Parry Counter',
    inputHint: 'Perfect Parry (Q) → LMB',
    description:
      'Following any Perfect Parry, Jacky’s immediate counterattack surges forward as a golden Riposte Flash dealing 2.4× damage and massive stagger.',
    unlockHint: 'Complete the Parry & Riposte Training Drill or land 5 Perfect Parries.',
  },
  {
    id: 'aether_infusion',
    name: 'Spell-Blade Elemental Infusion',
    category: 'Spell-Blade',
    inputHint: 'Cast Skill (1 / 3 / 4) → Sword Strikes',
    description:
      'Channeling Aether Wave, Rebirth Burst, or Covenant Nova infuses your sword for 8 seconds with radiant elemental arcs (+25% cleave damage & burn).',
    unlockHint: 'Clear Starlight Ambush at Moonlit Shores or complete the Spell-Blade Training Drill.',
  },
  {
    id: 'sky_plunge',
    name: 'Aerial Sword Combo & Plunge Smash',
    category: 'Aerial Sword',
    inputHint: 'Jump (Space) → LMB / RMB',
    description:
      'Chain crisp mid-air sword slashes and trigger a downward shockwave Plunge Smash with Heavy Attack that shatters enemy shields on landing.',
    unlockHint: 'Clear Avalanche of the Iron Horns or complete the Dodge & Counter Training Drill.',
  },
  {
    id: 'executioner_cleave',
    name: 'Stagger Execution Strike',
    category: 'Stagger Finisher',
    inputHint: 'Heavy (RMB) or Finisher [Z] vs Staggered Foe',
    description:
      'Unleashes a devastating crimson-gold execution blow against staggered enemies or commanders, restoring +30 Stamina and +20% Synergy.',
    unlockHint: 'Clear March on the Obsidian Bastion or complete the Fermix Command Training Drill.',
  },
  {
    id: 'crimson_cross_slash',
    name: 'Directional Cross-Slash Finisher',
    category: 'Directional Branch',
    inputHint: 'Move + LMB × 2 → Heavy (RMB)',
    description:
      'Branches Light chains into Forward Piercing Thrust, Side Sweeping Arc, or Back Counter-Cut—culminating in a high-stagger Crimson Cross-Slash.',
    unlockHint: 'Complete the Combo Variety & Branching Mastery Challenge in the Training Arena.',
  },
  {
    id: 'aether_tempest_burst',
    name: 'Heavy-to-Magic Aether Tempest',
    category: 'Momentum Surge',
    inputHint: 'Heavy (RMB) → Instant Skill (1 / 3 / 4)',
    description:
      'Cancels Heavy Attack recovery directly into an empowered Aether Spell (+22% damage, bonus Momentum) that deters adapting foes.',
    unlockHint: 'Complete the Arcane Spell-Blade Mastery Challenge in the Training Arena.',
  },
  {
    id: 'sovereign_dragon_plunge',
    name: 'Sovereign Sky-Plunge Dismount',
    category: 'Dragon Combo',
    inputHint: 'Dismount Fermix Mid-Air [F] Above Foes',
    description:
      'Leaping from Fermix above battle triggers a blazing shockwave plunge that breaks enemy guards and ignites scorched targets.',
    unlockHint: 'Complete the Sovereign Sentinel Boss Pattern Challenge or reach 10 Dragon Finishers.',
  },
  {
    id: 'dragon_counter_pulse',
    name: 'Fermix Counter-Roar Intercept',
    category: 'Dragon Combo',
    inputHint: 'Bond Lv 10+ Auto-Intercept or Dragon Roar',
    description:
      'Fermix senses unblockable boss telegraphs and intercepts with a staggering Flame Roar while shielding Jacky.',
    unlockHint: 'Complete the Fermix Counter-Intercept Drill in the Training Arena.',
  },
  {
    id: 'signature_overdrive',
    name: 'Signature Follow-Up Branch',
    category: 'Momentum Surge',
    inputHint: 'Signature [R] → Follow-Up [R / RMB] within 2.5s',
    description:
      'Chains any Style Signature Move directly into a high-impact Branch Follow-Up strike with bonus stagger and arcane burst.',
    unlockHint: 'Complete the Signature Art & Branch Mastery Drill in the Training Arena.',
  },
  {
    id: 'parry_ascension_chain',
    name: 'Parry Ascension Counter-Chain',
    category: 'Parry Counter',
    inputHint: 'Perfect Parry (Q) → Riposte (LMB) → Signature [R]',
    description:
      'Elevates Perfect Parry Ripostes into a golden two-stage counter sequence that supercharges Momentum and breaks elite posture.',
    unlockHint: 'Complete the Parry Ascension Counter-Chain Drill in the Training Arena.',
  },
  {
    id: 'aerial_crescent_chain',
    name: 'Aerial Crescent 3-Hit Combo',
    category: 'Aerial Sword',
    inputHint: 'Jump → LMB × 3 → Heavy Plunge (RMB)',
    description:
      'Extends mid-air sword combos with buoyant crescent slashes culminating in a high-stagger shockwave plunge.',
    unlockHint: 'Complete the Aerial Crescent & Plunge Mastery Drill in the Training Arena.',
  },
  {
    id: 'spell_sword_sync',
    name: 'Aether-Flame Synchronization',
    category: 'Spell-Blade',
    inputHint: 'Sword Combo → Skill (1 / 3 / 4) → LMB',
    description:
      'Synchronizes elemental spells directly into sword momentum, unleashing a resonant arc pulse and bonus stagger.',
    unlockHint: 'Complete the Aether-Flame Synchronization Drill in the Training Arena.',
  },
  {
    id: 'fermix_ascended_finisher',
    name: 'Twin-Flame Ascended Execution',
    category: 'Dragon Combo',
    inputHint: 'Ascended Fermix Ability + Finisher [Z]',
    description:
      'Amplifies Jacky & Fermix dual executions with an Inferno Wing shockwave that sweeps surrounding elites.',
    unlockHint: 'Unlock Flamebound Synchronization in Ascended Dragon Mastery.',
  },
];

export const TRAINING_DRILLS: TrainingDrillDef[] = [
  {
    id: 'drill_free',
    tier: 'Beginner',
    title: 'Open Sparring Grounds',
    subtitle: 'Risk-Free Practice · Infinite Recovery',
    description:
      'Test every sword chain, charged heavy cleave, spell-blade combo, and Fermix tactical command against armored sparring knights with zero risk to campaign progress.',
    goalLabel: 'Defeat 3 Sparring Knights',
    targetCount: 3,
    rewardXp: 120,
    rewardGold: 100,
  },
  {
    id: 'drill_parry',
    tier: 'Beginner',
    title: 'Parry & Riposte Mastery',
    subtitle: 'Defensive Timing & Counter-Slash',
    description:
      'Read telegraphed strikes from the Sparring Captain and tap Guard (Q / Block) at the last instant to stagger him and unleash a Riposte Flash.',
    goalLabel: 'Land 3 Perfect Parries',
    targetCount: 3,
    rewardXp: 180,
    rewardGold: 150,
    unlockTechniqueId: 'riposte_flash',
  },
  {
    id: 'drill_dodge',
    tier: 'Beginner',
    title: 'Perfect Dodge & Counter',
    subtitle: 'Evasive Footwork & Slow-Mo Counters',
    description:
      'Evade sweeping attacks just before impact to trigger Perfect Dodge slow-motion and chain directly into a counter-slash.',
    goalLabel: 'Execute 3 Perfect Dodges',
    targetCount: 3,
    rewardXp: 180,
    rewardGold: 150,
    unlockTechniqueId: 'sky_plunge',
  },
  {
    id: 'drill_combo',
    tier: 'Intermediate',
    title: 'Spell-Blade & Aerial Combo Drill',
    subtitle: 'Magic-Sword Synergy & Shield Breaking',
    description:
      'Weave offensive Aether magic with charged heavy cleaves and mid-air slashes to break through Shieldbearer sparring formations.',
    goalLabel: 'Land 4 Guard-Break / Spell-Infused Strikes',
    targetCount: 4,
    rewardXp: 210,
    rewardGold: 180,
    unlockTechniqueId: 'tempest_chain',
  },
  {
    id: 'drill_branch_combo',
    tier: 'Intermediate',
    title: 'Combo Variety & Branching Mastery',
    subtitle: 'Directional Strikes, Flanking & Momentum',
    description:
      'Chain varied directional strikes, Light-to-Heavy transitions, and Flank attacks against adapting shield knights to sustain Rising & Unstoppable Momentum.',
    goalLabel: 'Land 6 Varied Branch / Flank Strikes',
    targetCount: 6,
    rewardXp: 230,
    rewardGold: 210,
    unlockTechniqueId: 'crimson_cross_slash',
  },
  {
    id: 'drill_arcane_flow',
    tier: 'Intermediate',
    title: 'Arcane Spell-Blade Flow',
    subtitle: 'Heavy-to-Magic Cancels & Elemental Infusion',
    description:
      'Flow seamlessly between heavy sword cleaves and Aether skills to overwhelm warding sparring sentinels without exhausting stamina.',
    goalLabel: 'Trigger 5 Heavy-to-Magic / Infused Combos',
    targetCount: 5,
    rewardXp: 240,
    rewardGold: 220,
    unlockTechniqueId: 'aether_tempest_burst',
  },
  {
    id: 'drill_dragon',
    tier: 'Advanced',
    title: 'Fermix Tactical Command Drill',
    subtitle: 'Focus Target, Aerial Support & Team Finisher',
    description:
      'Practice commanding Fermix in live battle: direct Focus Target, request Aerial Support, cast Aegis Ward, and trigger an Ash & Flame Finisher.',
    goalLabel: 'Issue 4 Tactical Dragon Commands / Finishers',
    targetCount: 4,
    rewardXp: 260,
    rewardGold: 240,
    unlockTechniqueId: 'executioner_cleave',
  },
  {
    id: 'drill_survival_gauntlet',
    tier: 'Advanced',
    title: 'Multi-Enemy Survival Gauntlet',
    subtitle: 'Crowd Control · Adaptive Squad Tactics',
    description:
      'Face coordinated squads combining Shield Tacticians, Agile Duelists, and Arcane Sentinels. Use sweeping arcs, flanking, and Fermix crowd control to prevail.',
    goalLabel: 'Defeat 6 Adaptive Arena Challengers',
    targetCount: 6,
    rewardXp: 310,
    rewardGold: 290,
  },
  {
    id: 'drill_boss_patterns',
    tier: 'Legendary',
    title: 'Boss Pattern Practice: Sovereign Sentinel',
    subtitle: 'Adaptive Elite Duel · Ripostes & Finishers',
    description:
      'Duel an adaptive Sovereign Champion that reads repetitive spam, shifts stances, and tests Perfect Parries, Heavy Breaks, Momentum Surges, and Legendary Finishers.',
    goalLabel: 'Defeat the Sovereign Sentinel',
    targetCount: 1,
    rewardXp: 380,
    rewardGold: 360,
    unlockTechniqueId: 'sovereign_dragon_plunge',
  },
  ...EXPANSION_XI_DRAGON_DRILLS,
  ...EXPANSION_XII_DRILLS,
];

export const WAR_COSMETICS: CosmeticItemDef[] = [
  {
    id: 'outfit_eternal_champion',
    name: 'Eternal Champion Dragonplate',
    slot: 'outfit',
    description: 'Gilded obsidian dragon-crested plate awarded to defenders of the Royal Bridge.',
    unlockHint: 'Complete Siege of the Royal Bridge (War of Dragons).',
    tunicColor: 0x1e202b,
    trimColor: 0xf5b942,
  },
  {
    id: 'outfit_dragonscale_warlord',
    name: 'War of Dragons Scale Armor',
    slot: 'outfit',
    description: 'Forged from tempered Dragonsteel and frost-iron scales after defending Thornhelm.',
    unlockHint: 'Complete Avalanche of the Iron Horns (War of Dragons).',
    tunicColor: 0x2c1b18,
    trimColor: 0xf97316,
  },
  {
    id: 'blade_dawn_crest',
    name: 'Zevurika Dawn-Crest Blade',
    slot: 'blade_style',
    description: 'Radiant silver-gold blade trailing warm covenant starlight.',
    unlockHint: 'Complete Starlight Ambush at Moonlit Shores (War of Dragons).',
    bladeColor: 0xfef3c7,
    glowColor: 0xf5b942,
  },
  {
    id: 'blade_dragon_fang',
    name: 'Drakemoor War-Fang Blade',
    slot: 'blade_style',
    description: 'Serrated obsidian-ember greatsword aura worthy of the Eternal Champion.',
    unlockHint: 'Complete The War of Dragons: Caldera Sky-Front.',
    bladeColor: 0x261816,
    glowColor: 0xff5a1f,
  },
  {
    id: 'accessory_war_sovereign',
    name: 'Sovereign War-Commander Mantle',
    slot: 'accessory',
    description: 'Battle-honored crimson and gold war mantle worn by champions of all five kingdoms.',
    unlockHint: 'Complete March on the Obsidian Bastion (War of Dragons).',
    cloakHex: '#8f1d1d',
  },
  ...EXPANSION_IX_COSMETICS,
  ...EXPANSION_X_COSMETICS,
  ...EXPANSION_XI_COSMETICS,
  ...EXPANSION_XII_COSMETICS,
  ...EXPANSION_XIII_COSMETICS,
  ...EXPANSION_XIV_COSMETICS,
  ...ETERNAL_CROWN_COSMETICS,
];

export const WAR_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_war_vanguard',
    title: 'Commander of the Five Banners',
    category: 'combat',
    description: 'Win at least 2 Legendary War Encounters across the kingdoms of Eldoria.',
    rewardGold: 320,
  },
  {
    id: 'ach_eternal_champion',
    title: 'Eternal Champion of the War of Dragons',
    category: 'combat',
    description: 'Achieve victory in all 5 Legendary War Encounters across Eldoria.',
    rewardGold: 600,
    rewardCosmeticId: 'blade_dragon_fang',
  },
  {
    id: 'ach_tactician_dragon',
    title: 'Tactician of Ash & Sky',
    category: 'dragon',
    description: 'Upgrade any Dragon Combat Cooperation path to Master Rank 5.',
    rewardGold: 380,
  },
  {
    id: 'ach_parry_virtuoso',
    title: 'Unbreakable Steel',
    category: 'combat',
    description: 'Execute 10 Perfect Parries or Perfect Dodges in live combat or the Training Arena.',
    rewardGold: 280,
  },
  {
    id: 'ach_master_of_arms',
    title: 'Master of Five Techniques',
    category: 'combat',
    description: 'Unlock all 5 Hero Combat Mastery techniques.',
    rewardGold: 420,
  },
  ...EXPANSION_IX_ACHIEVEMENTS,
  ...EXPANSION_X_ACHIEVEMENTS,
  ...EXPANSION_XI_ACHIEVEMENTS,
  ...EXPANSION_XII_ACHIEVEMENTS,
  ...EXPANSION_XIII_ACHIEVEMENTS,
  ...EXPANSION_XIV_ACHIEVEMENTS,
  ...ETERNAL_CROWN_ACHIEVEMENTS,
];
