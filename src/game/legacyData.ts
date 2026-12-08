import { AchievementDef, CosmeticItemDef, RareWildlifeDef } from './legendData';
import {
  EXPANSION_XII_COMPANION_QUESTLINES,
  EXPANSION_XII_SETTLEMENT_PROJECTS,
} from './ascensionData';
import { ForgottenRealmId, KingdomId, SettlementProjectId, Vec2 } from './types';

export interface ForgottenRealmDef {
  id: ForgottenRealmId;
  name: string;
  subtitle: string;
  kingdom: KingdomId;
  pos: Vec2;
  altitude: number;
  radius: number;
  requiresFlight?: boolean;
  description: string;
  loreEntry: string;
  rewardXp: number;
  rewardGold: number;
  accentHex: string;
}

export interface DynamicWorldEventTemplate {
  id: string;
  title: string;
  kingdom: KingdomId;
  kind:
    | 'settlement_defense'
    | 'wandering_elite'
    | 'rare_merchant'
    | 'dragon_sighting'
    | 'traveller_rescue'
    | 'treasure_expedition'
    | 'magical_disturbance'
    | 'wildlife_sighting'
    | 'ancient_ruin'
    | 'kingdom_festival';
  pos: Vec2;
  description: string;
  objectiveText: string;
  rewardXp: number;
  rewardGold: number;
  rewardShards?: number;
}

export interface CompanionQuestStage {
  stage: number;
  title: string;
  summary: string;
  objectiveText: string;
  targetPos: Vec2;
  kingdom: KingdomId;
  dialogueQuote: string;
  rewardXp: number;
  rewardGold: number;
  unlockPerk?: string;
}

export interface CompanionQuestlineDef {
  id: string;
  companionId: string;
  companionName: string;
  companionTitle: string;
  themeColor: string;
  assistPerkName: string;
  assistPerkDesc: string;
  stages: CompanionQuestStage[];
}

export interface DragonArenaDef {
  id: string;
  title: string;
  modeLabel: 'Aerial Duel' | 'Sky Gauntlet' | 'Hybrid Covenant';
  kingdom: KingdomId;
  description: string;
  arenaCenter: Vec2;
  mountRequired: boolean;
  waves: number;
  goldTimeSec: number;
  recommendedLevel: number;
  rewardXp: number;
  rewardGold: number;
  rewardCosmeticId: string;
  rewardCosmeticName: string;
}

export interface WorldBossDef {
  id: 'boss_ash_colossus' | 'boss_borealis_wyrm' | 'boss_tempest_archon';
  name: string;
  title: string;
  kingdom: KingdomId;
  realmId: ForgottenRealmId;
  pos: Vec2;
  altitude?: number;
  maxHp: number;
  attackDamage: number;
  colorHex: number;
  accentHex: number;
  lore: string;
  phasesNote: string;
  rewardXp: number;
  rewardGold: number;
  rewardShards: number;
  rewardTitle: string;
}

export interface BossCodexDef {
  id: string;
  name: string;
  title: string;
  kingdom: KingdomId;
  pos: Vec2;
  isWorldBoss?: boolean;
  lore: string;
  tactics: string;
  mythicRewardGold: number;
}

export interface SecretDungeonDef {
  id: string;
  name: string;
  realmId: ForgottenRealmId;
  kingdom: KingdomId;
  pos: Vec2;
  altitude: number;
  description: string;
  loreScroll: string;
  runeOffsets: Vec2[];
  rewardXp: number;
  rewardGold: number;
  rewardShards: number;
  rewardRecipeId: string;
}

export interface CraftingRecipeDef {
  id: string;
  name: string;
  category: 'upgrade_kit' | 'consumable' | 'relic_charm' | 'cosmetic';
  description: string;
  effectText: string;
  goldCost: number;
  shardCost: number;
  unlockedByDefault?: boolean;
  unlockHint: string;
  cosmeticId?: string;
}

export interface EquipmentSetDef {
  id: string;
  name: string;
  weaponIds: string[];
  armorIds: string[];
  bonusSummary: string;
  damageBonusPct: number;
  defenseBonus: number;
  magicRegenBonus: number;
}

export interface SettlementProjectDef {
  id: SettlementProjectId;
  name: string;
  settlementName: string;
  kingdom: KingdomId;
  pos: Vec2;
  costGold: number;
  costShards: number;
  description: string;
  benefitText: string;
  rewardXp: number;
}

export interface KingdomMasteryRewardDef {
  kingdom: KingdomId;
  title: string;
  cosmeticId: string;
  cosmeticName: string;
  rewardGold: number;
  rewardShards: number;
  dragonScaleHint: string;
}

export const FORGOTTEN_REALMS: ForgottenRealmDef[] = [
  {
    id: 'ashen_expanse',
    name: 'The Ashen Expanse',
    subtitle: 'Shattered Volcanic Battlefield',
    kingdom: 'drakemoor',
    pos: { x: 205, z: -65 },
    altitude: 0,
    radius: 44,
    description:
      'A charred frontier south of Drakemoor’s caldera where ancient war banners stand petrified in basalt ash.',
    loreEntry:
      'Before the Five Flames were sworn, tyrant lords clashed with free dragons across this ember-strewn plain. Now the Ash-Forged Colossus prowls its shattered ramparts.',
    rewardXp: 240,
    rewardGold: 180,
    accentHex: '#f97316',
  },
  {
    id: 'frostbound_reach',
    name: 'The Frostbound Reach',
    subtitle: 'Glacial Frontier & Frozen Basin',
    kingdom: 'thornhelm',
    pos: { x: -195, z: -190 },
    altitude: 0,
    radius: 46,
    description:
      'Far beyond Thornhelm’s northern passes lies a silent sapphire expanse of sheer ice monoliths and aurora-lit ruins.',
    loreEntry:
      'Carved by Elder Giants as a sanctuary against blizzards, the Frostbound Reach shelters the Borealis Wyrm and a vault sealed beneath glacial runes.',
    rewardXp: 260,
    rewardGold: 200,
    accentHex: '#38bdf8',
  },
  {
    id: 'whispering_isles',
    name: 'The Whispering Isles',
    subtitle: 'Coastal Archipelago & Sunken Sanctum',
    kingdom: 'silverwyn',
    pos: { x: -205, z: 165 },
    altitude: 0,
    radius: 48,
    description:
      'Emerald coastal islets linked by tide-washed arches, lantern piers, and a deep coral cove teeming with luminous marine life.',
    loreEntry:
      'Seafarers of ancient Silverwyn sang hymns to the tide from these sandy coves. Beneath its deepest turquoise pool rests the Sunken Coral Sanctum.',
    rewardXp: 240,
    rewardGold: 190,
    accentHex: '#2dd4bf',
  },
  {
    id: 'skyborne_ruins',
    name: 'The Skyborne Ruins',
    subtitle: 'Floating Citadel Above the Clouds',
    kingdom: 'aurevian',
    pos: { x: 18, z: -96 },
    altitude: 36,
    radius: 42,
    requiresFlight: true,
    description:
      'Suspended high above the central valley on Covenant updrafts, these white-stone floating terraces can only be reached by dragon wing.',
    loreEntry:
      'Built when riders and Elder Dragons first sealed the Sky Covenant, the floating observatory still channels golden wind-rings and guards the Tempest Archon.',
    rewardXp: 320,
    rewardGold: 260,
    accentHex: '#f5b942',
  },
];

export const DYNAMIC_WORLD_EVENTS: DynamicWorldEventTemplate[] = [
  {
    id: 'dwe_briar_defense',
    title: 'Settlement Defence: Briar Glen Road',
    kingdom: 'aurevian',
    kind: 'settlement_defense',
    pos: { x: -42, z: 102 },
    description: 'Shadow vanguard scouts are probing the outskirts of Briar Glen.',
    objectiveText: 'Reach the skirmish site and drive off the raiders',
    rewardXp: 160,
    rewardGold: 130,
    rewardShards: 1,
  },
  {
    id: 'dwe_ash_elite',
    title: 'Wandering Elite: Obsidian Marauder',
    kingdom: 'drakemoor',
    kind: 'wandering_elite',
    pos: { x: 184, z: -78 },
    description: 'A heavily armored volcanic marauder has been sighted near the Ashen Expanse.',
    objectiveText: 'Confront and defeat the roaming elite champion',
    rewardXp: 210,
    rewardGold: 175,
    rewardShards: 2,
  },
  {
    id: 'dwe_rare_merchant',
    title: 'Rare Travelling Curio Caravan',
    kingdom: 'aurevian',
    kind: 'rare_merchant',
    pos: { x: 48, z: 54 },
    description: 'An exotic relic broker has paused beside the Silver River crossing.',
    objectiveText: 'Visit the caravan beacon to claim rare supplies & Aether Shards',
    rewardXp: 110,
    rewardGold: 140,
    rewardShards: 2,
  },
  {
    id: 'dwe_sky_duel',
    title: 'Dragon Sighting: Rogue Sky Drake',
    kingdom: 'drakemoor',
    kind: 'dragon_sighting',
    pos: { x: 136, z: -84 },
    description: 'A fierce corrupted Sky Drake is circling the volcanic spires.',
    objectiveText: 'Take flight with Fermix and clear the skies above Drakemoor',
    rewardXp: 220,
    rewardGold: 185,
    rewardShards: 2,
  },
  {
    id: 'dwe_traveller_rescue',
    title: 'Traveller Rescue in the Marsh',
    kingdom: 'ebonreach',
    kind: 'traveller_rescue',
    pos: { x: 122, z: 62 },
    description: 'A Silverwyn messenger is stranded near Hollowreed Marsh.',
    objectiveText: 'Reach the lantern flare and escort the traveller to safety',
    rewardXp: 150,
    rewardGold: 125,
    rewardShards: 1,
  },
  {
    id: 'dwe_treasure_expedition',
    title: 'Coastal Treasure Expedition',
    kingdom: 'silverwyn',
    kind: 'treasure_expedition',
    pos: { x: -188, z: 148 },
    description: 'Low tide has uncovered a glittering chest along the Whispering Isles shoals.',
    objectiveText: 'Recover the tide-swept treasure cache before high water',
    rewardXp: 165,
    rewardGold: 210,
    rewardShards: 1,
  },
  {
    id: 'dwe_magic_disturbance',
    title: 'Aether Convergence Disturbance',
    kingdom: 'silverwyn',
    kind: 'magical_disturbance',
    pos: { x: -124, z: -24 },
    description: 'Wild starlight arcs are surging around Silverwyn’s western monoliths.',
    objectiveText: 'Stabilize the surging Aether rift with Jacky’s resonance',
    rewardXp: 180,
    rewardGold: 150,
    rewardShards: 2,
  },
  {
    id: 'dwe_wildlife_migration',
    title: 'Aurora Herd Migration',
    kingdom: 'thornhelm',
    kind: 'wildlife_sighting',
    pos: { x: -164, z: -168 },
    description: 'Rare northern creatures have gathered under a shimmering Frostbound aurora.',
    objectiveText: 'Approach quietly to witness the migration (+XP & Bond)',
    rewardXp: 145,
    rewardGold: 115,
    rewardShards: 1,
  },
  {
    id: 'dwe_awakening_ruin',
    title: 'Awakening Sky-Seal Mechanism',
    kingdom: 'aurevian',
    kind: 'ancient_ruin',
    pos: { x: 24, z: -88 },
    description: 'Ancient Covenant runes are pulsing atop the floating Skyborne Ruins.',
    objectiveText: 'Fly to the Skyborne Ruins and harmonize the awakening seal',
    rewardXp: 230,
    rewardGold: 195,
    rewardShards: 2,
  },
  {
    id: 'dwe_kingdom_festival',
    title: 'Aurevian Lantern Festival',
    kingdom: 'aurevian',
    kind: 'kingdom_festival',
    pos: { x: 18, z: 28 },
    description: 'Citizens gather in the Royal Marketplace to celebrate Eldoria’s renewal.',
    objectiveText: 'Join the festival square to receive the townsfolk’s blessing',
    rewardXp: 130,
    rewardGold: 160,
    rewardShards: 1,
  },
];

export const COMPANION_QUESTLINES: CompanionQuestlineDef[] = [
  {
    id: 'cq_zevurika',
    companionId: 'zevurika',
    companionName: 'Zevurika Valerienne',
    companionTitle: 'Heir of Covenant Light',
    themeColor: '#f5b942',
    assistPerkName: 'Radiant Aegis Aura',
    assistPerkDesc: '+15% Zevurika’s Light healing & +10 Max Magic passively.',
    stages: [
      {
        stage: 1,
        title: 'Letters Left Behind',
        summary: 'Visit the Royal Bridge to recover Zevurika’s family crest dropped during her flight from the Citadel.',
        objectiveText: 'Visit the Aurevian Royal Bridge and speak with Zevurika',
        targetPos: { x: -58, z: 66 },
        kingdom: 'aurevian',
        dialogueQuote: '“Even before the flames awakened, I knew Aurevian deserved mercy instead of iron.”',
        rewardXp: 150,
        rewardGold: 120,
      },
      {
        stage: 2,
        title: 'Echoes of the Moonlit Shore',
        summary: 'Stand with Zevurika at the Whispering Isles to reflect on the covenant oaths that bind the realms.',
        objectiveText: 'Journey to the Whispering Isles archipelago',
        targetPos: { x: -205, z: 165 },
        kingdom: 'silverwyn',
        dialogueQuote: '“Listen to the tide, Jacky. Every kingdom carries its own song—none meant to drown another.”',
        rewardXp: 220,
        rewardGold: 180,
      },
      {
        stage: 3,
        title: 'Vow Above the Clouds',
        summary: 'Ascend to the Skyborne Ruins to light a shared promise of enduring peace for Eldoria.',
        objectiveText: 'Reach the Skyborne Ruins high above the central valley',
        targetPos: { x: 18, z: -96 },
        kingdom: 'aurevian',
        dialogueQuote: '“Whatever trials return to Eldoria, we face them together—sword, flame, and dawnlight.”',
        rewardXp: 320,
        rewardGold: 260,
        unlockPerk: 'Radiant Aegis Aura (+15% Light Healing & +10 Max Magic)',
      },
    ],
  },
  {
    id: 'cq_fermix',
    companionId: 'fermix',
    companionName: 'Fermix',
    companionTitle: 'The Last Dragon of Ash',
    themeColor: '#f97316',
    assistPerkName: 'Sovereign Flame Bond',
    assistPerkDesc: '+20% Dragon Fire power & faster aerial stamina recovery.',
    stages: [
      {
        stage: 1,
        title: 'Embers of the First Roost',
        summary: 'Fly alongside Fermix to Drakemoor’s Volcanic Aerie to remember the old dragon songs.',
        objectiveText: 'Fly to Fermix’s Volcanic Aerie in Drakemoor',
        targetPos: { x: 112, z: -130 },
        kingdom: 'drakemoor',
        dialogueQuote: 'Fermix lets out a warm, resonant rumble—recognizing the ashes of his elders without sorrow.',
        rewardXp: 170,
        rewardGold: 130,
      },
      {
        stage: 2,
        title: 'Scars of the Ashen Expanse',
        summary: 'Survey the Ashen Expanse where ancient dragons stood against tyranny.',
        objectiveText: 'Discover the Ashen Expanse frontier in southeastern Drakemoor',
        targetPos: { x: 205, z: -65 },
        kingdom: 'drakemoor',
        dialogueQuote: 'Fermix banks low over the scorched ridge, wings flared wide in silent tribute to the fallen.',
        rewardXp: 240,
        rewardGold: 190,
      },
      {
        stage: 3,
        title: 'Crown of the Open Sky',
        summary: 'Soar into the Skyborne Ruins and complete a Dragon Arena trial with Fermix.',
        objectiveText: 'Reach the Skyborne Ruins & strengthen your Dragon Bond',
        targetPos: { x: 18, z: -96 },
        kingdom: 'aurevian',
        dialogueQuote: 'Fermix bows his horned head—not as a steed, but as an equal sovereign of the open sky.',
        rewardXp: 340,
        rewardGold: 280,
        unlockPerk: 'Sovereign Flame Bond (+20% Dragon Fire & Stamina Recovery)',
      },
    ],
  },
  {
    id: 'cq_kael',
    companionId: 'kael',
    companionName: 'Kael Draven',
    companionTitle: 'Sworn Knight of the Riverlands',
    themeColor: '#38bdf8',
    assistPerkName: 'Vanguard Riposte',
    assistPerkDesc: '+18% Parry Counterattack damage & +10% Armor Defense.',
    stages: [
      {
        stage: 1,
        title: 'Oath of the Vanguard',
        summary: 'Inspect the Aurevian Royal Marketplace defenses with Kael to protect returning villagers.',
        objectiveText: 'Visit the Aurevian Royal Marketplace',
        targetPos: { x: 18, z: 24 },
        kingdom: 'aurevian',
        dialogueQuote: '“A sword means nothing in a marble hall unless the baker and farmer walk safe outside.”',
        rewardXp: 150,
        rewardGold: 120,
      },
      {
        stage: 2,
        title: 'Watch on the Northern Pass',
        summary: 'Scout Thornhelm’s Frostbound Reach to secure the northern trade paths.',
        objectiveText: 'Explore the Frostbound Reach beyond Thornhelm',
        targetPos: { x: -195, z: -190 },
        kingdom: 'thornhelm',
        dialogueQuote: '“Cold steel, steady footing—the giants taught me patience works better than fury.”',
        rewardXp: 230,
        rewardGold: 185,
      },
      {
        stage: 3,
        title: 'Brotherhood of the Flame',
        summary: 'Stand beside Kael after proving your steel against a Legendary Trial or Boss Rematch.',
        objectiveText: 'Complete any Kingdom Trial or World Boss encounter',
        targetPos: { x: 24, z: 96 },
        kingdom: 'aurevian',
        dialogueQuote: '“From Briar Glen to the edge of the world, Jacky—my shield stays at your flank.”',
        rewardXp: 300,
        rewardGold: 240,
        unlockPerk: 'Vanguard Riposte (+18% Counterattack Damage & +10% Defense)',
      },
    ],
  },
  {
    id: 'cq_seraphina',
    companionId: 'seraphina',
    companionName: 'Seraphina Vey',
    companionTitle: 'Seer of Silverwyn',
    themeColor: '#34d399',
    assistPerkName: 'Starlight Insight',
    assistPerkDesc: '+15% XP from exploration discoveries & faster Aether regeneration.',
    stages: [
      {
        stage: 1,
        title: 'Lanterns Beneath the Willow',
        summary: 'Meet Seraphina’s spirit echo near Silverwyn’s Moonlit Firefly Glade.',
        objectiveText: 'Visit the Moonlit Firefly Glade in Silverwyn',
        targetPos: { x: -144, z: 62 },
        kingdom: 'silverwyn',
        dialogueQuote: '“The forest remembers footsteps long after empires turn to dust.”',
        rewardXp: 160,
        rewardGold: 130,
      },
      {
        stage: 2,
        title: 'The Sunken Song',
        summary: 'Dive beneath the Whispering Isles to witness the ancient coral lanterns.',
        objectiveText: 'Explore the Whispering Isles coastal sanctum',
        targetPos: { x: -205, z: 165 },
        kingdom: 'silverwyn',
        dialogueQuote: '“Water holds memory just as fire holds promise. Breathe deep and listen.”',
        rewardXp: 230,
        rewardGold: 190,
      },
      {
        stage: 3,
        title: 'Constellation of Five Flames',
        summary: 'Harmonize ancient secrets and chart Eldoria’s hidden observatories.',
        objectiveText: 'Uncover at least 2 Secret Locations or Forgotten Realms',
        targetPos: { x: -34, z: -136 },
        kingdom: 'thornhelm',
        dialogueQuote: '“You have turned forgotten legends into living hope, Jacky Gleeful.”',
        rewardXp: 310,
        rewardGold: 250,
        unlockPerk: 'Starlight Insight (+15% Discovery XP & Aether Regen)',
      },
    ],
  },
  ...EXPANSION_XII_COMPANION_QUESTLINES,
];

export const DRAGON_ARENA_CHALLENGES: DragonArenaDef[] = [
  {
    id: 'arena_sky_duel',
    title: 'Caldera Sky-Wyrm Duel',
    modeLabel: 'Aerial Duel',
    kingdom: 'drakemoor',
    description:
      'Take flight on Fermix above Drakemoor’s volcanic spires to outfly and defeat hostile Sky Drakes in open aerial combat.',
    arenaCenter: { x: 140, z: -80 },
    mountRequired: true,
    waves: 3,
    goldTimeSec: 75,
    recommendedLevel: 5,
    rewardXp: 380,
    rewardGold: 290,
    rewardCosmeticId: 'accessory_drake_banner',
    rewardCosmeticName: 'Sovereign Sky-Rider Mantle',
  },
  {
    id: 'arena_skyborne_gauntlet',
    title: 'Skyborne Citadel Gauntlet',
    modeLabel: 'Sky Gauntlet',
    kingdom: 'aurevian',
    description:
      'Battle corrupted sky dragons and astral guardians soaring around the floating Skyborne Ruins.',
    arenaCenter: { x: 18, z: -96 },
    mountRequired: true,
    waves: 4,
    goldTimeSec: 95,
    recommendedLevel: 8,
    rewardXp: 520,
    rewardGold: 410,
    rewardCosmeticId: 'blade_tempest_sky',
    rewardCosmeticName: 'Tempest Sky-Edge Blade Visual',
  },
  {
    id: 'arena_ashen_colosseum',
    title: 'Ashen Expanse Steel & Flame',
    modeLabel: 'Hybrid Covenant',
    kingdom: 'drakemoor',
    description:
      'Switch seamlessly between sword combat and dragon fire strafes against elite Ash-Forged vanguard waves.',
    arenaCenter: { x: 205, z: -65 },
    mountRequired: false,
    waves: 4,
    goldTimeSec: 90,
    recommendedLevel: 7,
    rewardXp: 460,
    rewardGold: 360,
    rewardCosmeticId: 'outfit_ashen_champion',
    rewardCosmeticName: 'Ashen Sovereign Battlegear',
  },
  {
    id: 'arena_frost_crown',
    title: 'Glacial Crown Endurance',
    modeLabel: 'Hybrid Covenant',
    kingdom: 'thornhelm',
    description:
      'Survive relentless frost-giant champions and swooping ice drakes across the Frostbound Reach.',
    arenaCenter: { x: -195, z: -190 },
    mountRequired: false,
    waves: 4,
    goldTimeSec: 100,
    recommendedLevel: 9,
    rewardXp: 580,
    rewardGold: 460,
    rewardCosmeticId: 'outfit_frostbound_warden',
    rewardCosmeticName: 'Frostbound Eternal Regalia',
  },
];

export const LEGENDARY_WORLD_BOSSES: WorldBossDef[] = [
  {
    id: 'boss_ash_colossus',
    name: 'Krag-Vorn, Ash-Forged Colossus',
    title: 'Titan of the Ashen Expanse',
    kingdom: 'drakemoor',
    realmId: 'ashen_expanse',
    pos: { x: 214, z: -56 },
    maxHp: 560,
    attackDamage: 24,
    colorHex: 0x3b241d,
    accentHex: 0xff5a1f,
    lore: 'An ancient siege-golem animated by stray volcanic embers from the War of Ashes. Its obsidian plates crack under timed parries and Covenant Flare.',
    phasesNote: 'Phase 1: Seismic Slams · Phase 2 (<55% HP): Molten Shockwave Rings & Magma Charge.',
    rewardXp: 650,
    rewardGold: 520,
    rewardShards: 4,
    rewardTitle: 'Breaker of the Ash Titan',
  },
  {
    id: 'boss_borealis_wyrm',
    name: 'Skadi-Vel, Borealis Wyrm',
    title: 'Ancient Sovereign of Frostbound Reach',
    kingdom: 'thornhelm',
    realmId: 'frostbound_reach',
    pos: { x: -204, z: -198 },
    maxHp: 620,
    attackDamage: 26,
    colorHex: 0x60a5fa,
    accentHex: 0xe0f2fe,
    lore: 'A colossal frost-winged ancient wyrm sleeping beneath the northern glaciers since the First Covenant. Only worthy riders earn its respect.',
    phasesNote: 'Phase 1: Glacial Breath Sweeps · Phase 2 (<55% HP): Aurora Dive & Blizzard Nova.',
    rewardXp: 720,
    rewardGold: 580,
    rewardShards: 5,
    rewardTitle: 'Tamer of the Northern Aurora',
  },
  {
    id: 'boss_tempest_archon',
    name: 'Aurexion, Tempest Archon',
    title: 'Sentinel of the Skyborne Ruins',
    kingdom: 'aurevian',
    realmId: 'skyborne_ruins',
    pos: { x: 24, z: -102 },
    altitude: 36,
    maxHp: 680,
    attackDamage: 28,
    colorHex: 0xe5e7eb,
    accentHex: 0xf5b942,
    lore: 'The celestial guardian forged to keep unworthy conquerors from the floating Skyborne Citadel. Rewards mastery of both blade and dragon wing.',
    phasesNote: 'Phase 1: Starlight Lances · Phase 2 (<50% HP): Sky Tempest Vortex & Golden Judgment.',
    rewardXp: 820,
    rewardGold: 660,
    rewardShards: 6,
    rewardTitle: 'Ascendant of the Sky Citadel',
  },
];

export const BOSS_CODEX_ENTRIES: BossCodexDef[] = [
  {
    id: 'boss_malrik',
    name: 'Commander Malrik',
    title: 'Vaelthar’s Iron Vanguard',
    kingdom: 'aurevian',
    pos: { x: -42, z: 92 },
    lore: 'A ruthless royal captain who marched on Briar Glen to seize the Last Flame.',
    tactics: 'Watch his telegraphed heavy cleave—parry (Q) to trigger a devastating Counterattack.',
    mythicRewardGold: 320,
  },
  {
    id: 'boss_warden',
    name: 'The Iron Warden',
    title: 'Jailer of Ebonreach',
    kingdom: 'ebonreach',
    pos: { x: -102, z: -48 },
    lore: 'Towering sentinel of the black marsh prison who broke countless rebellions.',
    tactics: 'Dodge his ground slam and combine Aether Wave (2) + Rebirth Burst (4) for Covenant Flare.',
    mythicRewardGold: 380,
  },
  {
    id: 'boss_vexor',
    name: 'Lord Vexor',
    title: 'High Shadow Inquisitor',
    kingdom: 'ebonreach',
    pos: { x: -66, z: -96 },
    lore: 'Master of forbidden dark runes who poisoned Ebonreach’s ancient shrines.',
    tactics: 'Interrupt his shadow storm channel with Charged Heavy attacks or Fermix’s Roar.',
    mythicRewardGold: 430,
  },
  {
    id: 'boss_cindermaw',
    name: 'Cindermaw',
    title: 'Corrupted Caldera Wyrm',
    kingdom: 'drakemoor',
    pos: { x: 126, z: -26 },
    lore: 'An elder drake twisted by Vaelthar’s iron chains inside Drakemoor’s volcanic crater.',
    tactics: 'Meet it in the sky on Fermix or use Dragon Shield (3) when it breathes volcanic fire.',
    mythicRewardGold: 480,
  },
  {
    id: 'boss_vaelthar',
    name: 'King Vaelthar',
    title: 'Usurper of the Five Flames',
    kingdom: 'drakemoor',
    pos: { x: 118, z: -112 },
    lore: 'The tyrant who tried to bend the Five Flames into weapons of absolute control.',
    tactics: 'Stay mobile during his Phase 2 ember arcs and counter with Aetherion’s full 4-hit combo.',
    mythicRewardGold: 560,
  },
  ...LEGENDARY_WORLD_BOSSES.map((b) => ({
    id: b.id,
    name: b.name,
    title: b.title,
    kingdom: b.kingdom,
    pos: b.pos,
    isWorldBoss: true,
    lore: b.lore,
    tactics: b.phasesNote,
    mythicRewardGold: Math.round(b.rewardGold * 1.4),
  })),
];

export const SECRET_DUNGEONS: SecretDungeonDef[] = [
  {
    id: 'dungeon_ashen_vault',
    name: 'Vault of the Scorched Oath',
    realmId: 'ashen_expanse',
    kingdom: 'drakemoor',
    pos: { x: 194, z: -76 },
    altitude: 0,
    description: 'Ignite the 3 ancient ember obelisks around the basalt vault to unseal its guardian treasury.',
    loreScroll:
      '“Here we buried the tyrant’s war-forges, swearing that no Flame of Eldoria shall ever again be hammered into a weapon.”',
    runeOffsets: [
      { x: -7, z: 5 },
      { x: 7, z: 5 },
      { x: 0, z: -7 },
    ],
    rewardXp: 300,
    rewardGold: 260,
    rewardShards: 3,
    rewardRecipeId: 'recipe_ember_infusion',
  },
  {
    id: 'dungeon_glacial_crypt',
    name: 'Chamber of the Frozen Choir',
    realmId: 'frostbound_reach',
    kingdom: 'thornhelm',
    pos: { x: -186, z: -182 },
    altitude: 0,
    description: 'Align the 3 resonant frost pillars in the glacier basin to unlock the Elder Giants’ archive.',
    loreScroll:
      '“Long before stone walls rose in Aurevian, giant and dragon sang beneath the aurora to welcome the First Keepers.”',
    runeOffsets: [
      { x: -6.5, z: 4.5 },
      { x: 6.5, z: 4.5 },
      { x: 0, z: -6.5 },
    ],
    rewardXp: 340,
    rewardGold: 290,
    rewardShards: 4,
    rewardRecipeId: 'recipe_aurora_plating',
  },
  {
    id: 'dungeon_sky_sanctum',
    name: 'Observatory Vault of Aether',
    realmId: 'skyborne_ruins',
    kingdom: 'aurevian',
    pos: { x: 8, z: -92 },
    altitude: 36,
    description: 'Activate the 3 floating starlight pylons atop the Skyborne Ruins to open the celestial vault.',
    loreScroll:
      '“The Five Flames are promises kept in living hearts: Sovereignty, Balance, Truth, Strength, and Rebirth.”',
    runeOffsets: [
      { x: -6, z: 4 },
      { x: 6, z: 4 },
      { x: 0, z: -6 },
    ],
    rewardXp: 400,
    rewardGold: 350,
    rewardShards: 5,
    rewardRecipeId: 'recipe_celestial_cloak',
  },
];

export const EXTRA_RARE_WILDLIFE: RareWildlifeDef[] = [
  {
    id: 'wildlife_ash_phoenix',
    name: 'Ashen Expanse Ember-Hawk',
    kingdom: 'drakemoor',
    pos: { x: 196, z: -50 },
    colorHex: 0x7c2d12,
    accentHex: 0xfb923c,
    scale: 1.2,
    flies: true,
    notes: 'Rides thermal drafts above the Ashen Expanse, leaving gentle arcs of golden sparks.',
    rewardXp: 115,
  },
  {
    id: 'wildlife_glacier_elk',
    name: 'Frostbound Crystal Elk',
    kingdom: 'thornhelm',
    pos: { x: -180, z: -202 },
    colorHex: 0xe0f2fe,
    accentHex: 0x38bdf8,
    scale: 1.45,
    notes: 'Its translucent antlers chime softly whenever the northern aurora brightens.',
    rewardXp: 120,
  },
  {
    id: 'wildlife_coral_ray',
    name: 'Whispering Isles Tide-Manta',
    kingdom: 'silverwyn',
    pos: { x: -200, z: 172 },
    colorHex: 0x14b8a6,
    accentHex: 0x99f6e4,
    scale: 1.3,
    flies: true,
    notes: 'Skims gracefully above the luminous turquoise shoals of the Whispering Isles.',
    rewardXp: 115,
  },
  {
    id: 'wildlife_sky_griffon',
    name: 'Skyborne Cloud-Falcon',
    kingdom: 'aurevian',
    pos: { x: 26, z: -86 },
    colorHex: 0xfef3c7,
    accentHex: 0xf59e0b,
    scale: 1.25,
    flies: true,
    notes: 'Nests exclusively along the golden arches of the floating Skyborne Ruins.',
    rewardXp: 130,
  },
];

export const ALL_RARE_WILDLIFE_COMBINED = (base: RareWildlifeDef[]): RareWildlifeDef[] => [
  ...base,
  ...EXTRA_RARE_WILDLIFE,
];

export const CRAFTING_RECIPES: CraftingRecipeDef[] = [
  {
    id: 'recipe_aether_elixir_pack',
    name: 'Distilled Covenant Draught Pack',
    category: 'consumable',
    description: 'Synthesize high-potency healing and magic flasks using Aether Shards.',
    effectText: '+3 Vitality Draughts & +3 Aether Elixirs',
    goldCost: 60,
    shardCost: 1,
    unlockedByDefault: true,
    unlockHint: 'Available at the Crafting Forge.',
  },
  {
    id: 'recipe_diving_charm_t2',
    name: 'Abyssal Tide-Singer Charm (Tier II)',
    category: 'relic_charm',
    description: 'Reinforce your Diving Charm with Whispering Isles coral resonance for near-limitless underwater exploration.',
    effectText: 'Triples Underwater Oxygen & Boosts Swim Speed',
    goldCost: 180,
    shardCost: 2,
    unlockedByDefault: true,
    unlockHint: 'Available at the Crafting Forge & Specialist Merchants.',
  },
  {
    id: 'recipe_dragon_elixir',
    name: 'Elder Flame Resonance Tonic',
    category: 'upgrade_kit',
    description: 'A ceremonial ember-brew that deepens Jacky’s bond and Dragon Mastery XP.',
    effectText: '+80 Dragon Bond / Mastery XP & +20 Fermix Trust',
    goldCost: 120,
    shardCost: 2,
    unlockedByDefault: true,
    unlockHint: 'Available at the Crafting Forge.',
  },
  {
    id: 'recipe_ember_infusion',
    name: 'Ashen Sovereign Blade Style',
    category: 'cosmetic',
    description: 'Forge an eternal ash-and-gold blade aura discovered inside the Vault of the Scorched Oath.',
    effectText: 'Unlocks “Ashen Sovereign Flame” Blade Style',
    goldCost: 160,
    shardCost: 3,
    unlockHint: 'Clear the Vault of the Scorched Oath dungeon in the Ashen Expanse.',
    cosmeticId: 'blade_ashen_sovereign',
  },
  {
    id: 'recipe_aurora_plating',
    name: 'Aurora Eternal Armor Appearance',
    category: 'cosmetic',
    description: 'Weave glacial aurora thread discovered in the Chamber of the Frozen Choir.',
    effectText: 'Unlocks “Aurora Eternal Plate” Outfit',
    goldCost: 190,
    shardCost: 3,
    unlockHint: 'Clear the Chamber of the Frozen Choir dungeon in Frostbound Reach.',
    cosmeticId: 'outfit_aurora_eternal',
  },
  {
    id: 'recipe_celestial_cloak',
    name: 'Celestial Sky-Keeper Clasp',
    category: 'cosmetic',
    description: 'Craft a radiant golden cloak weave recovered from the Skyborne Ruins.',
    effectText: 'Unlocks “Sky-Keeper Golden Weave” Cloak Accessory',
    goldCost: 210,
    shardCost: 4,
    unlockHint: 'Clear the Observatory Vault of Aether atop the Skyborne Ruins.',
    cosmeticId: 'accessory_sky_keeper',
  },
];

export const EQUIPMENT_SETS: EquipmentSetDef[] = [
  {
    id: 'set_silverwyn_warden',
    name: 'Silverwyn Starlight Set',
    weaponIds: ['silverwyn_edge'],
    armorIds: ['silverwyn_mantle'],
    bonusSummary: '+12% Blade Power · +12% Aether Regen · +8 Defense',
    damageBonusPct: 0.12,
    defenseBonus: 8,
    magicRegenBonus: 0.12,
  },
  {
    id: 'set_aurevian_sentinel',
    name: 'Aurevian Royal Sentinel Set',
    weaponIds: ['royal_vanguard'],
    armorIds: ['aurevian_plate'],
    bonusSummary: '+15% Blade Power · +14 Defense · Stronger Parry Window',
    damageBonusPct: 0.15,
    defenseBonus: 14,
    magicRegenBonus: 0.08,
  },
  {
    id: 'set_covenant_paragon',
    name: 'Eternal Covenant Set',
    weaponIds: ['aetherion'],
    armorIds: ['covenant_guardian'],
    bonusSummary: '+20% Blade & Magic Power · +18 Defense · +25% Aether Regen',
    damageBonusPct: 0.2,
    defenseBonus: 18,
    magicRegenBonus: 0.25,
  },
];

export function getActiveEquipmentSet(weaponId: string, armorId: string): EquipmentSetDef | null {
  return (
    EQUIPMENT_SETS.find(
      (s) => s.weaponIds.includes(weaponId) && s.armorIds.includes(armorId)
    ) ?? null
  );
}

export const SETTLEMENT_PROJECTS: SettlementProjectDef[] = [
  {
    id: 'briar_watchtower',
    name: 'Briar Glen Lantern Watchtower',
    settlementName: 'Briar Glen',
    kingdom: 'aurevian',
    pos: { x: -28, z: 106 },
    costGold: 220,
    costShards: 1,
    description: 'Raise a timber-and-stone beacon tower overlooking Briar Glen to shelter travellers.',
    benefitText: 'Visual 3D Watchtower in Briar Glen + Rest Hearths grant +20% Bonus Stamina',
    rewardXp: 180,
  },
  {
    id: 'ashbourne_bazaar',
    name: 'Aurevian Grand Bazaar Pavilion',
    settlementName: 'Aurevian Royal Marketplace',
    kingdom: 'aurevian',
    pos: { x: 28, z: 22 },
    costGold: 280,
    costShards: 2,
    description: 'Expand the Royal Marketplace with a gilded trade pavilion attracting master artisans.',
    benefitText: 'Visual 3D Pavilion + 15% Merchant Discount on Potions & Crafting Kits',
    rewardXp: 210,
  },
  {
    id: 'silverwyn_pier',
    name: 'Silverwyn Starlight Harbor Pier',
    settlementName: 'Moonlit Lake Shore',
    kingdom: 'silverwyn',
    pos: { x: -136, z: 54 },
    costGold: 260,
    costShards: 2,
    description: 'Build a bioluminescent timber pier with lantern boats welcoming explorers to Moonlit Lake.',
    benefitText: 'Visual 3D Lantern Pier + Faster Oxygen Recovery near Silverwyn Waters',
    rewardXp: 200,
  },
  {
    id: 'thornhelm_beacon',
    name: 'Thornhelm Warm Hearth Beacon',
    settlementName: 'Gorthak’s Hall Approach',
    kingdom: 'thornhelm',
    pos: { x: -74, z: -138 },
    costGold: 300,
    costShards: 2,
    description: 'Kindle a towering giant-forged brazier guiding mountain riders through northern snowstorms.',
    benefitText: 'Visual 3D Mountain Beacon + +10% Global XP from Exploration',
    rewardXp: 240,
  },
  ...EXPANSION_XII_SETTLEMENT_PROJECTS,
];

export const KINGDOM_MASTERY_REWARDS: KingdomMasteryRewardDef[] = [
  {
    kingdom: 'aurevian',
    title: 'Sovereign Shield of Aurevian',
    cosmeticId: 'outfit_eternal_aurevian',
    cosmeticName: 'Golden Sovereign Mantle',
    rewardGold: 400,
    rewardShards: 3,
    dragonScaleHint: 'Aurevian Sun-Gold Dragon Crest',
  },
  {
    kingdom: 'silverwyn',
    title: 'Voice of the Moonlit Boughs',
    cosmeticId: 'blade_moonlit_tide',
    cosmeticName: 'Moonlit Tide Blade Style',
    rewardGold: 400,
    rewardShards: 3,
    dragonScaleHint: 'Silverwyn Starlight Wing Aura',
  },
  {
    kingdom: 'ebonreach',
    title: 'Lantern-Bearer of Ebonreach',
    cosmeticId: 'accessory_marsh_lantern',
    cosmeticName: 'Mire-Watcher Emerald Cloak',
    rewardGold: 420,
    rewardShards: 3,
    dragonScaleHint: 'Ebonreach Shadow-Jade Tint',
  },
  {
    kingdom: 'thornhelm',
    title: 'Oath-Brother of the Giants',
    cosmeticId: 'outfit_frostbound_warden',
    cosmeticName: 'Frostbound Eternal Regalia',
    rewardGold: 450,
    rewardShards: 4,
    dragonScaleHint: 'Thornhelm Aurora Ice Scales',
  },
  {
    kingdom: 'drakemoor',
    title: 'Lord of the Free Skies',
    cosmeticId: 'blade_ashen_sovereign',
    cosmeticName: 'Ashen Sovereign Flame Blade',
    rewardGold: 500,
    rewardShards: 4,
    dragonScaleHint: 'Drakemoor Solar Ember Wings',
  },
];

export const EXPANSION_IV_COSMETICS: CosmeticItemDef[] = [
  {
    id: 'outfit_ashen_champion',
    name: 'Ashen Sovereign Battlegear',
    slot: 'outfit',
    description: 'Volcanic bronze-and-charcoal warplate won in the Ashen Expanse Dragon Arena.',
    unlockHint: 'Complete the Ashen Expanse Steel & Flame Dragon Arena.',
    tunicColor: 0x2a1f1d,
    trimColor: 0xf97316,
  },
  {
    id: 'outfit_frostbound_warden',
    name: 'Frostbound Eternal Regalia',
    slot: 'outfit',
    description: 'Glacial sapphire mail edged in northern aurora silver.',
    unlockHint: 'Complete Glacial Crown Arena or Thornhelm Kingdom Mastery.',
    tunicColor: 0x16314a,
    trimColor: 0x7dd3fc,
  },
  {
    id: 'outfit_aurora_eternal',
    name: 'Aurora Eternal Plate',
    slot: 'outfit',
    description: 'Crafted from crystalline thread recovered in the Chamber of the Frozen Choir.',
    unlockHint: 'Craft at the Forge after clearing the Chamber of the Frozen Choir.',
    tunicColor: 0xdbeafe,
    trimColor: 0x38bdf8,
  },
  {
    id: 'outfit_eternal_aurevian',
    name: 'Golden Sovereign Mantle',
    slot: 'outfit',
    description: 'Grand ceremonial armor honoring full mastery of Aurevian.',
    unlockHint: 'Claim Aurevian Kingdom Mastery.',
    tunicColor: 0xf5ecd6,
    trimColor: 0xd97706,
  },
  {
    id: 'blade_tempest_sky',
    name: 'Tempest Sky-Edge Visual',
    slot: 'blade_style',
    description: 'Crackling sky-gold lightning trails along your blade.',
    unlockHint: 'Complete the Skyborne Citadel Dragon Arena Gauntlet.',
    bladeColor: 0xfef9c3,
    glowColor: 0x38bdf8,
  },
  {
    id: 'blade_ashen_sovereign',
    name: 'Ashen Sovereign Flame Visual',
    slot: 'blade_style',
    description: 'Forged from eternal Drakemoor embers without malice or corruption.',
    unlockHint: 'Craft after clearing Vault of the Scorched Oath or Drakemoor Mastery.',
    bladeColor: 0x36241f,
    glowColor: 0xf97316,
  },
  {
    id: 'blade_moonlit_tide',
    name: 'Moonlit Tide Blade Style',
    slot: 'blade_style',
    description: 'Luminous sea-glass edge reflecting the Whispering Isles.',
    unlockHint: 'Claim Silverwyn Kingdom Mastery.',
    bladeColor: 0xccfbf1,
    glowColor: 0x14b8a6,
  },
  {
    id: 'accessory_drake_banner',
    name: 'Sovereign Sky-Rider Mantle',
    slot: 'accessory',
    description: 'Flame-trimmed crimson cape fluttering behind high-altitude riders.',
    unlockHint: 'Complete the Caldera Sky-Wyrm Duel in the Dragon Arena.',
    cloakHex: '#b43222',
  },
  {
    id: 'accessory_sky_keeper',
    name: 'Sky-Keeper Golden Weave',
    slot: 'accessory',
    description: 'Radiant gilded cloak woven from Skyborne Observatory threads.',
    unlockHint: 'Craft after clearing the Observatory Vault of Aether.',
    cloakHex: '#b47d1e',
  },
  {
    id: 'accessory_marsh_lantern',
    name: 'Mire-Watcher Emerald Cloak',
    slot: 'accessory',
    description: 'Deep forest-emerald cape honoring Ebonreach’s restored guardians.',
    unlockHint: 'Claim Ebonreach Kingdom Mastery.',
    cloakHex: '#156b53',
  },
];

export const EXPANSION_IV_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_forgotten_explorer',
    title: 'Voyager of Forgotten Realms',
    category: 'exploration',
    description: 'Discover all 4 Forgotten Realms: Ashen Expanse, Frostbound Reach, Whispering Isles, and Skyborne Ruins.',
    rewardGold: 380,
  },
  {
    id: 'ach_dragon_arena_victor',
    title: 'Champion of the Sky Arena',
    category: 'dragon',
    description: 'Complete at least 2 Legendary Dragon Arena challenges.',
    rewardGold: 300,
  },
  {
    id: 'ach_dragon_mastery',
    title: 'Eternal Sky Sovereign',
    category: 'dragon',
    description: 'Advance past Dragon Bond Level 10 into Dragon Mastery Tier I.',
    rewardGold: 350,
  },
  {
    id: 'ach_world_boss_slayer',
    title: 'Bane of Forgotten Titans',
    category: 'combat',
    description: 'Defeat at least 2 Legendary World Bosses across the Forgotten Realms.',
    rewardGold: 420,
  },
  {
    id: 'ach_dungeon_delver',
    title: 'Keeper of Secret Vaults',
    category: 'exploration',
    description: 'Unseal and clear all 3 Secret Dungeons across the Forgotten Realms.',
    rewardGold: 360,
  },
  {
    id: 'ach_wildlife_photographer',
    title: 'Chronicler of Wild Grace',
    category: 'exploration',
    description: 'Photograph at least 3 Rare Wildlife species using Photo Mode.',
    rewardGold: 220,
  },
  {
    id: 'ach_master_smith',
    title: 'Artisan of Aetherion',
    category: 'combat',
    description: 'Upgrade a weapon or armor piece to +3 or higher at the Crafting Forge.',
    rewardGold: 240,
  },
  {
    id: 'ach_settlement_builder',
    title: 'Architect of Eldoria',
    category: 'story',
    description: 'Complete at least 2 Settlement Development projects across the kingdoms.',
    rewardGold: 280,
  },
  {
    id: 'ach_world_protector',
    title: 'Defender of the Living Realm',
    category: 'combat',
    description: 'Complete at least 3 Dynamic World Events across Eldoria.',
    rewardGold: 260,
  },
  {
    id: 'ach_eternal_legacy_ngp',
    title: 'The Eternal Legacy',
    category: 'story',
    description: 'Begin a New Game Plus journey carrying forward your legend.',
    rewardGold: 500,
  },
];

export function computeDragonMastery(bondXp: number): {
  isMasteryUnlocked: boolean;
  tier: number; // 0..5
  tierRoman: string;
  tierXp: number;
  nextTierXp: number;
  perkLabel: string;
} {
  const MAX_BOND_XP = 1400;
  if (bondXp < MAX_BOND_XP) {
    return {
      isMasteryUnlocked: false,
      tier: 0,
      tierRoman: '—',
      tierXp: 0,
      nextTierXp: MAX_BOND_XP - bondXp,
      perkLabel: 'Reach Dragon Bond Lv. 10 (1,400 XP) to unlock Dragon Mastery Tiers I–V.',
    };
  }
  const masteryXp = bondXp - MAX_BOND_XP;
  const tierStep = 350;
  const tier = Math.min(5, Math.floor(masteryXp / tierStep) + 1);
  const romans = ['—', 'I', 'II', 'III', 'IV', 'V'];
  const perks = [
    '',
    'Mastery I: +12% Dive Acceleration & Glide Stability',
    'Mastery II: +18% Dragon Fire Radius & Aerial Armor',
    'Mastery III: -20% Dragon Special Cooldown',
    'Mastery IV: Sovereign Thermal Updraft Stamina Regen',
    'Mastery V: Eternal Wing Paragon (+25% All Dragon Stats)',
  ];
  const currentFloor = (tier - 1) * tierStep;
  return {
    isMasteryUnlocked: true,
    tier,
    tierRoman: romans[tier] ?? 'V',
    tierXp: tier >= 5 ? tierStep : masteryXp - currentFloor,
    nextTierXp: tierStep,
    perkLabel: perks[tier] ?? perks[5],
  };
}
