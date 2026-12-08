import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { EldoriaAudioEngine } from './audioEngine';
import {
  buildAncientMechanism,
  buildAurevianCitadel,
  buildCaveChamber,
  buildCloudCluster,
  buildCottage,
  buildEnchantedWaterfall,
  buildEnemyModel,
  buildFermixDragon,
  buildFlameShrine,
  buildJackyModel,
  buildNpcFromDef,
  buildRelicChest,
  buildRestingHearth,
  buildWoodlandDeer,
  DeerRig,
  DragonRig,
  HumanoidRig,
  JackyRig,
} from './proceduralModels';
import { createProceduralTextures, ProceduralTextureSet } from './proceduralTextures';
import { ARMORS, CAMPAIGN_CHAPTERS, NPCS, WEAPONS } from './storyData';
import {
  ALL_TRIALS,
  computeDragonBondLevel,
  DIFFICULTY_PROFILES,
  LegendaryTrialDef,
  RARE_WILDLIFE,
  SECRET_DISCOVERIES,
} from './legendData';
import {
  BOSS_CODEX_ENTRIES,
  computeDragonMastery,
  DRAGON_ARENA_CHALLENGES,
  DragonArenaDef,
  DYNAMIC_WORLD_EVENTS,
  EXTRA_RARE_WILDLIFE,
  FORGOTTEN_REALMS,
  getActiveEquipmentSet,
  LEGENDARY_WORLD_BOSSES,
  SECRET_DUNGEONS,
  SETTLEMENT_PROJECTS,
} from './legacyData';
import {
  COMMANDER_TACTICS,
  TRAINING_DRILLS,
  TrainingDrillDef,
  WAR_ENCOUNTERS,
  WarEncounterDef,
} from './warData';
import {
  ENEMY_PERSONALITIES,
  EnemyPersonalityId,
  getArmorCombatAttrs,
  getEnemyPersonalityForArchetype,
  getFightingStyleBonuses,
  getWeaponCombatAttrs,
} from './combatMasteryData';
import {
  EXPANSION_X_BATTLEFIELD_EVENTS,
  getBossTacticalProfile,
  getStyleSignatureForStyle,
  HiddenChamberDef,
} from './livingLegendData';
import {
  ALL_CRUCIBLE_MODIFIERS,
  ALL_EXTENDED_WILDLIFE,
  ALL_HIDDEN_CHAMBERS,
  computeCrucibleEmberReward,
  computeMasteryRank,
  EQUIPMENT_SPECIALIZATIONS,
  EXPANSION_XI_FLIGHT_COURSES,
  getAnyStyleSignatureById,
  SIGNATURE_BRANCH_LABELS,
  SKY_MONOLITHS,
  SkyMonolithDef,
} from './eternalChampionData';
import {
  ANCIENT_COVENANT_TRIALS,
  AncientCovenantTrialDef,
  computeAscendedDragonBond,
  computeCrucibleGauntletRank,
  ETERNAL_CRUCIBLE_GAUNTLETS,
  EternalCrucibleGauntletDef,
  ETERNAL_IMPRINTS,
  EXPANSION_XII_FLIGHT_COURSES,
  EXPANSION_XII_WORLD_EVENTS,
  FLOATING_SKY_CHAMBERS,
  FloatingSkyChamberDef,
  KINGDOM_FESTIVALS,
  LEGENDARY_ENEMY_CODEX,
  SKY_CURRENTS_AND_ROUTES,
  SkyCurrentDef,
} from './ascensionData';
import {
  CAMP_SITES,
  COMPANION_EXPEDITIONS,
  DRAGON_COOP_TRIALS,
  DragonCoopTrialDef,
  ETERNAL_FRONTIER_ZONES,
  EternalFrontierZoneDef,
  GRANDMASTER_EXAMS,
  GrandmasterExamDef,
  HIDDEN_TREASURE_ROUTES,
  HiddenTreasureRouteDef,
  HORIZONTAL_EQUIPMENT_TRAITS,
  IMPRINT_VISUAL_STYLES,
  TRAVELING_CARAVANS,
  TravelingCaravanDef,
} from './eternalWorldData';
import {
  computeChampionEvaluation,
  EXPANSION_XIV_FLIGHT_COURSES,
  FERMIX_CAMP_MOMENTS,
  HALL_OF_CHAMPIONS_CHALLENGES,
  HallOfChampionsChallengeDef,
  HIDDEN_SKY_LANDMARKS,
  HiddenSkyLandmarkDef,
  INFINITE_EXPEDITION_REGIONS,
  InfiniteExpeditionRegionDef,
  LEGENDARY_WORLD_RAIDS,
  LegendaryWorldRaidDef,
  LIVING_THREAT_EVENTS,
  LivingThreatEventDef,
  PHOTO_LIGHTING_PRESETS,
  RAID_DIFFICULTY_MODIFIERS,
  RELIC_CODEX_ARTIFACTS,
  RelicCodexArtifactDef,
} from './infiniteLegendsData';
import {
  ANCIENT_CIV_REGIONS,
  ANCIENT_RELIC_CODEX_ARTIFACTS,
  AncientCivRegionDef,
  COMPANION_ALLIANCE_PROFILES,
  CROWN_TRIAL_MODIFIERS,
  CROWN_TRIALS,
  CrownTrialDef,
  ETERNAL_ARENA_FORMATS,
  EternalArenaFormatDef,
  evaluateCrownTrialGrade,
  FERMIX_ANCIENT_MEMORIES,
  FERMIX_LEGACY_TRIALS,
  FermixAncientMemoryDef,
  FermixLegacyTrialDef,
  REGIONAL_DEVELOPMENT_PROJECTS,
  SIEGE_OPERATIONS,
  SiegeOperationDef,
} from './eternalCrownData';
import {
  AncientCivRegionId,
  ArenaDivisionId,
  BossModifierId,
  CameraViewMode,
  ChampionDifficultyTier,
  ChampionMetricsBreakdown,
  CharacterCustomization,
  CovenantTrialModifierId,
  CrownTrialId,
  CrownTrialModifierId,
  DragonActionCommand,
  DragonCommandMode,
  DragonSpeciesDef,
  EnemyArchetype,
  EternalArenaFormatId,
  EternalFrontierZoneId,
  FermixLegacyTrialId,
  FermixMemoryId,
  FloatingDamageNumber,
  ForgottenRealmId,
  GameSettings,
  InfiniteExpeditionRegionId,
  KingdomId,
  LegendaryEnemyArchetypeId,
  LiveHUDState,
  MinimapBlip,
  PhotoAtmosphereId,
  PhotoCameraPathId,
  PhotoLightingPresetId,
  PhotoPoseId,
  PlayerProgress,
  RaidDifficultyModifierId,
  RegionalProjectId,
  SettlementProjectId,
  SiegeOperationId,
  StyleSignatureId,
  WeatherType,
  WorldRaidId,
} from './types';
import {
  ANCIENT_MECHANISMS,
  COVENANT_SANCTUARIES,
  DRAGON_SPECIES,
  getKingdomAt,
  getKingdomWeights,
  getSilverRiverCenterZ,
  groundHeightAt,
  KINGDOM_LIST,
  KINGDOMS,
  LANDMARKS,
  QUEST_BOARDS,
  RELICS,
  RESTING_HEARTHS,
  WORLD_HALF_SIZE,
} from './worldData';
import {
  buildAdventurerCampModel,
  buildAncientCivilizationModel,
  buildAquaticFish,
  buildCaravanMerchantModel,
  buildCelebrationLanternArch,
  buildCovenantSanctuaryAltar,
  buildDragonSanctuaryModel,
  buildDynamicEventBeacon,
  buildForgottenRealmSetpiece,
  buildFrontierLandmarkModel,
  buildFrontierMechanismModel,
  buildFrostMineEntrance,
  buildHallOfMemoriesModel,
  buildInfiniteRegionLandmarkModel,
  buildMarketStall,
  buildObsidianFortress,
  buildQuestBoardModel,
  buildRareWildlifeModel,
  buildRegionalDevelopmentModel,
  buildRiverBoat,
  buildRoyalGardenFountain,
  buildSecretDungeonSetpiece,
  buildSecretSiteModel,
  buildSettlementUpgradeModel,
  buildSkyLandmarkModel,
  buildTrialArenaShrine,
  buildWorldRaidArenaModel,
} from './worldExpansionBuilders';

// Module-scope reusable scratch vectors (zero GC in render loop)
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _camDesired = new THREE.Vector3();
const _lookDesired = new THREE.Vector3();
const _colorA = new THREE.Color();
const _colorB = new THREE.Color();
const ALL_DYNAMIC_EVENTS = [
  ...DYNAMIC_WORLD_EVENTS,
  ...EXPANSION_X_BATTLEFIELD_EVENTS,
  ...EXPANSION_XII_WORLD_EVENTS,
];

interface EnemyEntity {
  id: string;
  archetype: EnemyArchetype;
  name: string;
  title: string;
  isBoss: boolean;
  isFlying: boolean;
  kingdom: KingdomId;
  homePos: THREE.Vector3;
  pos: THREE.Vector3;
  yaw: number;
  hp: number;
  maxHp: number;
  damage: number;
  aggroRange: number;
  attackRange: number;
  attackCooldown: number;
  stunTimer: number;
  blockingTimer: number;
  hitFlash: number;
  alive: boolean;
  respawnTimer: number;
  rig?: HumanoidRig;
  dragonRig?: DragonRig;
  root: THREE.Group;
  phase: number;
  xpReward: number;
  goldReward: number;
  telegraphTimer: number;
  bossCheckpointSaved?: boolean;
  isTrialEnemy?: boolean;
  // Expansion VI — Smarter Tactical AI & Boss Adaptation
  dodgeTimer?: number;
  dodgeCooldown?: number;
  dodgeDirX?: number;
  dodgeDirZ?: number;
  flankAngle?: number;
  recentLightHits?: number;
  adaptCooldown?: number;
  introShown?: boolean;
  antiAirCooldown?: number;
  counterWindow?: number;
  // Expansion VII — Enemy Commanders, Squad Roles, Siege Engines & Training Dummies
  enemyRole?: 'commander' | 'shieldbearer' | 'archer' | 'caster' | 'elite_knight' | 'dragon_hunter' | 'standard';
  hornCalled?: boolean;
  hornTelegraph?: number;
  formationBrokenTimer?: number;
  isSiegeEngine?: boolean;
  isTrainingDummy?: boolean;
  warFaction?: WarEncounterDef['formationStyle'];
  aiSkipParity?: number;
  // Expansion VIII — Fluid Combat Reactions, Unblockables & Fair Pacing
  isUnblockable?: boolean;
  recoilVelX?: number;
  recoilVelZ?: number;
  recoilTilt?: number;
  recoveryTimer?: number;
  hitRadius?: number;
  // Expansion IX — Adaptive Enemy Intelligence, Personalities & Ember Scorch
  personality?: EnemyPersonalityId;
  patternHistory?: Array<'light' | 'heavy' | 'magic'>;
  adaptedAgainst?: 'light' | 'heavy' | 'magic' | null;
  adaptedTimer?: number;
  formationShiftDone?: boolean;
  scorchBurnTimer?: number;
  // Expansion X — Living Legend Tactical AI & Boss Modifiers
  retreatTimer?: number;
  lastOrderTimer?: number;
  rematchModifiers?: BossModifierId[];
}

interface BattlefieldAllyEntity {
  id: string;
  name: string;
  role: 'zevurika' | 'kael' | 'gorthak' | 'guard' | 'ranger';
  pos: THREE.Vector3;
  homePos: THREE.Vector3;
  yaw: number;
  hp: number;
  maxHp: number;
  rig: HumanoidRig;
  root: THREE.Group;
  attackCd: number;
  healCd: number;
  stuckTimer: number;
  lastPos: THREE.Vector3;
}

interface CaptiveCageEntity {
  id: string;
  pos: THREE.Vector3;
  group: THREE.Group;
  rescued: boolean;
}

interface CombatHazardEntity {
  id: string;
  kind: 'ember_barrel' | 'aether_crystal' | 'barricade' | 'rockfall';
  pos: THREE.Vector3;
  group: THREE.Group;
  active: boolean;
  respawnTimer: number;
  radius: number;
  isTemporary?: boolean;
}

interface FireScorchEntity {
  mesh: THREE.Mesh;
  light: THREE.PointLight | null;
  life: number;
  maxLife: number;
}

interface ProjectileEntity {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  damage: number;
  fromPlayer: boolean;
  radius: number;
  stuns?: boolean;
  isDragonFire?: boolean;
  isAntiAir?: boolean;
  targetId?: string;
  homingStrength?: number;
}

interface PooledParticle {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  active: boolean;
}

interface SkyBirdEntity {
  group: THREE.Group;
  lWing: THREE.Mesh;
  rWing: THREE.Mesh;
  center: THREE.Vector3;
  radius: number;
  speed: number;
  phase: number;
  altitude: number;
}

interface FlightRingCourse {
  id: string;
  name: string;
  difficulty: 'Beginner' | 'Advanced' | 'Expert';
  goldTimeSec: number;
  silverTimeSec: number;
  rewardXp: number;
  rewardGold: number;
  colorHex: number;
  rings: Array<{ mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; pos: THREE.Vector3; passed: boolean }>;
  resetTimer: number;
  elapsedSec: number;
  multiplier: number;
  score: number;
  started: boolean;
}

interface WildlifeEntity {
  rig: DeerRig;
  pos: THREE.Vector3;
  target: THREE.Vector3;
  home: THREE.Vector3;
  yaw: number;
  waitTimer: number;
}

export interface EngineCallbacks {
  onHudUpdate: (hud: LiveHUDState) => void;
  onOpenDialogue: (npcId: string) => void;
  onOpenShop: (merchantId: string) => void;
  onOpenQuestBoard: (boardId: string) => void;
  onChapterCompleted: (chapterIndex: number, rewardXp: number, rewardGold?: number) => void;
  onAwakenFlame: (kingdom: KingdomId) => void;
  onCompleteSanctuary: (
    kingdom: KingdomId,
    name: string,
    revelation: string,
    rewardXp: number,
    rewardGold: number
  ) => void;
  onCollectRelic: (relicId: string) => void;
  onActivateMechanism: (mechId: string, gold: number, xp: number) => void;
  onUnlockDragon: (dragonId: DragonSpeciesDef['id']) => void;
  onBondDragon: () => void;
  onDiscoverUnderwater: (discoveryId: string, rewardXp: number, rewardGold: number) => void;
  onEnemyDefeated: (
    enemyId: string,
    isBoss: boolean,
    xp: number,
    gold: number,
    isAerial?: boolean
  ) => void;
  onDiscoverLandmark: (landmarkId: string) => void;
  onDiscoverSecret: (secretId: string, name: string, rewardXp: number, rewardGold: number) => void;
  onObserveWildlife: (wildlifeId: string, name: string, rewardXp: number) => void;
  onFlightDistanceDelta: (meters: number) => void;
  onOpenTrials: () => void;
  onCompleteTrial: (
    trialId: string,
    elapsedSec: number,
    medal: 'bronze' | 'silver' | 'gold',
    rewardXp: number,
    rewardGold: number,
    rewardCosmeticId: string
  ) => void;
  onUpdateEndlessRecord: (wave: number, score: number) => void;
  onFirstDragonFlight: () => void;
  onUseQuickPotion: (kind: 'health' | 'magic') => void;
  onPlayerDefeated: () => void;
  onCompleteFlightCourse: (
    courseId: string,
    courseName: string,
    rewardXp: number,
    rewardGold: number,
    elapsedSec: number,
    score: number,
    medal: 'bronze' | 'silver' | 'gold'
  ) => void;
  onBossCheckpoint: (bossName: string) => void;
  // Expansion IV Callbacks
  onDiscoverRealm: (realmId: ForgottenRealmId, name: string, xp: number, gold: number) => void;
  onCompleteWorldEvent: (
    eventId: string,
    title: string,
    xp: number,
    gold: number,
    shards: number
  ) => void;
  onCompleteDungeon: (
    dungeonId: string,
    name: string,
    xp: number,
    gold: number,
    shards: number,
    recipeId: string
  ) => void;
  onCompleteDragonArena: (
    arenaId: string,
    elapsedSec: number,
    medal: 'bronze' | 'silver' | 'gold',
    xp: number,
    gold: number,
    cosmeticId: string
  ) => void;
  onMythicBossDefeated: (bossId: string, name: string, rewardGold: number) => void;
  onFlightSingleRecord: (meters: number) => void;
  // Expansion VII Callbacks
  onCompleteWarEncounter?: (warId: string, elapsedSec: number, bonusCleared: boolean) => void;
  onCompleteTrainingDrill?: (drillId: string, elapsedSec: number) => void;
  onCombatRecordEvent?: (
    event: 'perfect_parry' | 'perfect_dodge' | 'commander_defeated' | 'team_finisher' | 'aerial_support'
  ) => void;
  // Expansion IX — Combat Mastery Records & Tiered Training Best Tracking
  onCombatMasteryEvent?: (ev: {
    kind:
      | 'enemy_defeated'
      | 'boss_victory'
      | 'combo_record'
      | 'accuracy_record'
      | 'momentum_surge'
      | 'flank_strike'
      | 'training_record'
      | 'signature_used'
      | 'signature_branch'
      | 'boss_weakness'
      | 'arcane_interrupt'
      | 'aerial_barrel_roll'
      | 'ascended_dragon_assist'
      | 'parry_ascension_chain'
      | 'aerial_crescent_combo'
      | 'spell_sword_sync';
    value?: number;
    drillId?: string;
    accuracyPct?: number;
    varietyScore?: number;
    elapsedSec?: number;
  }) => void;
  // Expansion X & XI — Hidden Chambers, Sky Monoliths, Boss Weakness & Crucible Victory Callbacks
  onDiscoverChamber?: (chamberId: string, name: string, xp: number, gold: number, shards: number) => void;
  onDiscoverSkyMonolith?: (monolithId: string, name: string, xp: number, gold: number, shards: number) => void;
  onBossWeaknessDiscovered?: (bossId: string, weaknessLabel: string) => void;
  onBossModifiersCleared?: (
    bossId: string,
    modifiers: BossModifierId[],
    bonusGold: number,
    bonusShards: number,
    elapsedSec?: number,
    isMythic?: boolean,
    eternalEmbers?: number
  ) => void;
  // Expansion XII — Covenant Trials, Eternal Crucible, Floating Sky Chambers, Sky Currents & Elite Codex
  onCompleteCovenantTrial?: (
    trialId: string,
    ascended: boolean,
    elapsedSec: number,
    rank: 'S' | 'A' | 'B' | 'C',
    modifiers: CovenantTrialModifierId[]
  ) => void;
  onCompleteEternalCrucible?: (
    gauntletId: string,
    elapsedSec: number,
    rank: 'S' | 'A' | 'B' | 'C',
    styleBonusMet: boolean
  ) => void;
  onDiscoverSkyChamber?: (
    chamberId: string,
    name: string,
    xp: number,
    gold: number,
    shards: number,
    essence: number
  ) => void;
  onDiscoverSkyRoute?: (routeId: string, name: string) => void;
  onLegendaryEnemyEvent?: (
    archetype: LegendaryEnemyArchetypeId,
    kind: 'encounter' | 'defeat'
  ) => void;
  // Expansion XIII — Eternal Frontier, Adventurer's Haven Camp, Grandmaster & Dragon Co-op Trials
  onDiscoverFrontierZone?: (zoneId: EternalFrontierZoneId, name: string) => void;
  onActivateFrontierMechanism?: (mechId: string, label: string, xp: number, gold: number) => void;
  onDiscoverTreasureRoute?: (
    treasureId: string,
    name: string,
    gold: number,
    shards: number,
    essence: number,
    decorId?: string
  ) => void;
  onCompleteGrandmasterExam?: (
    examId: string,
    score: number,
    rank: 'S' | 'A' | 'B' | 'C',
    objectiveBonusMet: boolean
  ) => void;
  onCompleteDragonCoopTrial?: (
    trialId: string,
    elapsedSec: number,
    rank: 'S' | 'A' | 'B'
  ) => void;
  onOpenCamp?: () => void;
  // Expansion XIV — The Age of Infinite Legends
  onDiscoverInfiniteRegion?: (regionId: InfiniteExpeditionRegionId, name: string) => void;
  onSolveInfinitePuzzle?: (puzzleId: string, label: string, xp: number, gold: number) => void;
  onDiscoverSecretClue?: (clueId: string, title: string, gold: number, shards: number) => void;
  onDiscoverSkyLandmark?: (landmarkId: string, name: string, xp: number, gold: number, shards: number) => void;
  onDiscoverCodexRelic?: (relicId: string, name: string) => void;
  onCompleteWorldRaid?: (
    raidId: WorldRaidId,
    elapsedSec: number,
    rank: 'S' | 'A' | 'B',
    modifiers: RaidDifficultyModifierId[]
  ) => void;
  onCompleteChampionTrial?: (
    challengeId: string,
    tier: ChampionDifficultyTier,
    evaluation: {
      metrics: ChampionMetricsBreakdown;
      totalScore: number;
      medal: 'bronze' | 'silver' | 'gold' | 'platinum';
    }
  ) => void;
  onCompleteLivingThreat?: (eventId: string, title: string, bonusMet: boolean) => void;
  // Expansion XV — The Eternal Crown Callbacks
  onDiscoverAncientRegion?: (regionId: AncientCivRegionId, name: string) => void;
  onSolveAncientPuzzle?: (puzzleId: string, label: string, xp: number, gold: number) => void;
  onReadAncientInscription?: (inscriptionId: string, title: string, excerpt: string) => void;
  onCompleteCrownTrial?: (
    trialId: CrownTrialId,
    score: number,
    elapsedSec: number,
    grade: 'bronze' | 'silver' | 'gold' | 'platinum',
    modifiers: CrownTrialModifierId[]
  ) => void;
  onCompleteSiegeOperation?: (
    siegeId: SiegeOperationId,
    victory: boolean,
    elapsedSec: number,
    bonusMet: boolean
  ) => void;
  onDiscoverFermixMemory?: (memoryId: FermixMemoryId, title: string, bondXp: number, gold: number, relicId?: string) => void;
  onCompleteFermixLegacyTrial?: (
    trialId: FermixLegacyTrialId,
    elapsedSec: number,
    grade: 'S' | 'A' | 'B'
  ) => void;
  onCompleteEternalArena?: (result: {
    formatId: EternalArenaFormatId;
    difficulty: ChampionDifficultyTier;
    score: number;
    elapsedSec: number;
    parries: number;
    accuracyPct: number;
    comboVariety: number;
    damageAvoidedPct: number;
    optionalCleared: boolean;
  }) => void;
  onCompanionTeamEvent?: (companionId: string, kind: 'assist' | 'mechanism' | 'objective') => void;
  onWorldReady?: () => void;
}

export class EldoriaGameEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private isSoftwareGl: boolean;
  private textures: ProceduralTextureSet;
  public audio: EldoriaAudioEngine;

  private sunLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private fog: THREE.FogExp2;
  private skyDomeMesh: THREE.Mesh;
  private skyDomeMat: THREE.ShaderMaterial;
  private waterMaterials: THREE.ShaderMaterial[] = [];
  private magmaMat: THREE.ShaderMaterial | null = null;
  private windTimeUniform = { value: 0 };
  private grassMesh: THREE.InstancedMesh | null = null;
  private grassMaxCount = 0;
  private flowerMesh: THREE.InstancedMesh | null = null;
  private flowerMaxCount = 0;
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private usePostProcessing = false;
  private thermalState: 'Optimal' | 'Adapting' | 'Cooling' = 'Optimal';
  private thermalPressure = 0;
  private viewCullScale = 1.0;
  private footstepAccum = 0;
  private wingbeatAccum = 0;

  private jacky: JackyRig;
  private fermix: DragonRig;
  private zevurikaCompanion: HumanoidRig;
  private zevurikaPos = new THREE.Vector3(20, 3, 68);
  private zevurikaCooldown = 0;

  private npcMeshes = new Map<string, { root: THREE.Group; pos: THREE.Vector3; homePos: THREE.Vector3; role: string; rig?: HumanoidRig }>();
  private wildDragonRoosts = new Map<DragonSpeciesDef['id'], { rig: DragonRig; pos: THREE.Vector3 }>();
  private flameShrines = new Map<
    KingdomId,
    { group: THREE.Group; coreFlame: THREE.Mesh; ring: THREE.Mesh; light: THREE.PointLight; pos: THREE.Vector3 }
  >();
  private sanctuaryAltars = new Map<
    KingdomId,
    {
      id: string;
      name: string;
      pos: THREE.Vector3;
      crystal: THREE.Mesh;
      ring: THREE.Mesh;
      light: THREE.PointLight;
      revelation: string;
      rewardXp: number;
      rewardGold: number;
      completed: boolean;
    }
  >();
  private questBoardMeshes: Array<{ id: string; name: string; pos: THREE.Vector3 }> = [];
  private riverBoats: Array<{ group: THREE.Group; baseY: number; phase: number }> = [];
  private aquaticFish: Array<{
    group: THREE.Group;
    center: THREE.Vector3;
    radius: number;
    speed: number;
    phase: number;
    depthY: number;
  }> = [];
  private fireflies: Array<{ mesh: THREE.Mesh; base: THREE.Vector3; phase: number }> = [];
  private sunkenChest: { group: THREE.Group; pos: THREE.Vector3; collected: boolean } | null = null;
  private relicMeshes = new Map<string, { group: THREE.Group; pos: THREE.Vector3; collected: boolean }>();
  private hearthMeshes: Array<{ id: string; name: string; pos: THREE.Vector3; flame: THREE.Mesh; light: THREE.PointLight }> = [];
  private mechanismMeshes = new Map<
    string,
    { id: string; name: string; pos: THREE.Vector3; ring: THREE.Mesh; orb: THREE.Mesh; activated: boolean; gold: number; xp: number }
  >();
  private wildlife: WildlifeEntity[] = [];
  private skyBirds: SkyBirdEntity[] = [];
  private secretSites = new Map<
    string,
    {
      id: string;
      name: string;
      pos: THREE.Vector3;
      orb: THREE.Mesh;
      light: THREE.PointLight;
      requiresDive?: boolean;
      rewardXp: number;
      rewardGold: number;
      discovered: boolean;
    }
  >();
  private rareWildlifeMeshes: Array<{
    id: string;
    name: string;
    group: THREE.Group;
    home: THREE.Vector3;
    pos: THREE.Vector3;
    flies: boolean;
    rewardXp: number;
    observed: boolean;
  }> = [];
  private celebrationArches = new Map<KingdomId, THREE.Group>();
  private trialShrinePos = new THREE.Vector3(24, 0, 96);

  // Fermix Companion AI & Dragon Commands
  private dragonCommandMode: DragonCommandMode = 'stay';
  private flightDistanceAccum = 0;
  private dragonRoarAnimTimer = 0;

  // Underwater Deep-Dive Oxygen (active ONLY in Submerged Moonlit Temple basin)
  private oxygen = 100;
  private maxOxygen = 100;
  private inDeepDiveZone = false;

  // Legendary Trials, Ancient Guardians, Boss Rematches, Dragon Arena, Ancient Covenant Trials, Eternal Crucible, Grandmaster Exams, World Raids & Hall of Champions
  private activeTrialState: {
    id: string;
    title: string;
    mode:
      | 'trial'
      | 'endless'
      | 'rematch'
      | 'dragon_arena'
      | 'covenant_trial'
      | 'eternal_crucible'
      | 'grandmaster_exam'
      | 'world_raid'
      | 'champion_trial'
      | 'crown_trial'
      | 'siege_op'
      | 'eternal_arena'
      | 'fermix_legacy';
    trialDef?: LegendaryTrialDef;
    arenaDef?: DragonArenaDef;
    covenantDef?: AncientCovenantTrialDef;
    covenantAscended?: boolean;
    covenantModifiers?: CovenantTrialModifierId[];
    covenantPylons?: Array<{
      group: THREE.Group;
      orb: THREE.Mesh;
      light: THREE.PointLight;
      pos: THREE.Vector3;
      lit: boolean;
    }>;
    crucibleDef?: EternalCrucibleGauntletDef;
    crucibleStyleBonusMet?: boolean;
    grandmasterDef?: GrandmasterExamDef;
    gmParryCount?: number;
    gmSpellSyncCount?: number;
    gmDragonAssistCount?: number;
    // Expansion XIV — World Raids & Hall of Champions
    raidDef?: LegendaryWorldRaidDef;
    raidModifiers?: RaidDifficultyModifierId[];
    raidPhase?: number;
    raidStructures?: Array<{
      id: string;
      group: THREE.Group;
      orb: THREE.Mesh;
      pos: THREE.Vector3;
      cleared: boolean;
    }>;
    raidSealIntegrity?: number;
    raidFermixAssist?: string;
    championDef?: HallOfChampionsChallengeDef;
    championTier?: ChampionDifficultyTier;
    championHitsTaken?: number;
    championParries?: number;
    championDodges?: number;
    championCombos?: number;
    championDragonAssists?: number;
    championStartSwings?: number;
    championStartLanded?: number;
    livingThreatDef?: LivingThreatEventDef;
    // Expansion XV — Crown Trials, Kingdoms Under Siege, Eternal Arena & Fermix Legacy
    crownTrialDef?: CrownTrialDef;
    crownTrialModifiers?: CrownTrialModifierId[];
    siegeDef?: SiegeOperationDef;
    siegeCiviliansPct?: number;
    siegeChained?: boolean;
    eternalArenaDef?: EternalArenaFormatDef;
    eternalArenaDifficulty?: ChampionDifficultyTier;
    fermixLegacyDef?: FermixLegacyTrialDef;
    stageLabel?: string;
    rematchBossId?: string;
    isMythic?: boolean;
    mythicRewardGold?: number;
    rematchModifiers?: BossModifierId[];
    center: THREE.Vector3;
    wave: number;
    totalWaves: number;
    elapsedSec: number;
    score: number;
    hazardTimer: number;
  } | null = null;
  private trialEnemies: EnemyEntity[] = [];

  // Expansion XIV — Infinite Frontier, World Raid Monoliths, Hidden Sky Landmarks, Relic Codex Shrines & Photo Storytelling
  private infiniteRegionMeshes = new Map<
    InfiniteExpeditionRegionId,
    { def: InfiniteExpeditionRegionDef; group: THREE.Group; crystal: THREE.Mesh; ring: THREE.Mesh; pos: THREE.Vector3; discovered: boolean }
  >();
  private infinitePuzzleMeshes = new Map<
    string,
    { id: string; regionId: InfiniteExpeditionRegionId; label: string; group: THREE.Group; core: THREE.Mesh; ring: THREE.Mesh; pos: THREE.Vector3; rewardXp: number; rewardGold: number; solved: boolean }
  >();
  private infiniteClueMeshes = new Map<
    string,
    { id: string; regionId: InfiniteExpeditionRegionId; title: string; group: THREE.Group; pos: THREE.Vector3; rewardGold: number; rewardShards: number; found: boolean }
  >();
  private raidArenaMeshes = new Map<
    WorldRaidId,
    { def: LegendaryWorldRaidDef; group: THREE.Group; core: THREE.Mesh; pos: THREE.Vector3 }
  >();
  private skyLandmarkMeshes = new Map<
    string,
    { def: HiddenSkyLandmarkDef; group: THREE.Group; crystal: THREE.Mesh; pos: THREE.Vector3; discovered: boolean }
  >();
  private codexRelicMeshes = new Map<
    string,
    { def: RelicCodexArtifactDef; group: THREE.Group; pos: THREE.Vector3; discovered: boolean }
  >();
  private activeWindCondition: { label: string; strength: number; gustDirX: number; gustDirZ: number } | null = null;
  private photoLightingPreset: PhotoLightingPresetId = 'natural';
  private photoCameraPath: PhotoCameraPathId = 'none';
  private photoPathPhase = 0;
  private photoGroupFocus: 'jacky' | 'fermix' | 'group' = 'jacky';

  // Expansion XV — Ancient Civilizations, Dragon Sanctuaries, Regional Projects, Hall of Memories & Touch Timing Hint
  private ancientRegionMeshes = new Map<
    AncientCivRegionId,
    { def: AncientCivRegionDef; group: THREE.Group; orb: THREE.Mesh; ring: THREE.Mesh; pos: THREE.Vector3; discovered: boolean }
  >();
  private ancientPuzzleMeshes = new Map<
    string,
    { id: string; regionId: AncientCivRegionId; label: string; group: THREE.Group; core: THREE.Mesh; ring: THREE.Mesh; pos: THREE.Vector3; rewardXp: number; rewardGold: number; solved: boolean }
  >();
  private ancientInscriptionMeshes = new Map<
    string,
    { id: string; regionId: AncientCivRegionId; title: string; excerpt: string; group: THREE.Group; pos: THREE.Vector3; read: boolean }
  >();
  private dragonSanctuaryMeshes = new Map<
    FermixMemoryId,
    { def: FermixAncientMemoryDef; group: THREE.Group; crystal: THREE.Mesh; ring: THREE.Mesh; pos: THREE.Vector3; discovered: boolean }
  >();
  private regionalProjectMeshes = new Map<RegionalProjectId, THREE.Group>();
  private hallOfMemoriesGroup: THREE.Group | null = null;
  private touchTimingHint: { action: string; quality: 'perfect' | 'good' | 'early' | 'late'; msDelta: number } | null = null;
  private touchTimingHintTimer = 0;

  // Expansion XIII — Eternal Frontier, Adventurer's Haven 3D Camp, Caravans, Co-op Dragon Trials & Photo Atmospheres
  private frontierZoneMeshes = new Map<
    EternalFrontierZoneId,
    { def: EternalFrontierZoneDef; group: THREE.Group; orb: THREE.Mesh; ring: THREE.Mesh; pos: THREE.Vector3; discovered: boolean }
  >();
  private frontierMechanismMeshes = new Map<
    string,
    {
      id: string;
      zoneId: EternalFrontierZoneId;
      label: string;
      kind: 'switch' | 'breakable_barrier' | 'pressure_plate' | 'magic_platform' | 'covenant_seal';
      group: THREE.Group;
      core: THREE.Mesh;
      ring: THREE.Mesh;
      pos: THREE.Vector3;
      rewardXp: number;
      rewardGold: number;
      activated: boolean;
    }
  >();
  private frontierTreasureMeshes = new Map<
    string,
    { def: HiddenTreasureRouteDef; group: THREE.Group; pos: THREE.Vector3; collected: boolean }
  >();
  private travelingCaravanMeshes: Array<{
    def: TravelingCaravanDef;
    group: THREE.Group;
    pos: THREE.Vector3;
  }> = [];
  private adventurerCampObj: {
    group: THREE.Group;
    fireFlame: THREE.Mesh;
    fireLight: THREE.PointLight;
    pos: THREE.Vector3;
    signature: string;
  } | null = null;
  private activeDragonCoopTrial: {
    def: DragonCoopTrialDef;
    rings: Array<{ group: THREE.Group; pos: THREE.Vector3; passed: boolean }>;
    elapsedSec: number;
  } | null = null;
  private companionSupportCd = 14;
  private livingWorldCallout: string | null = null;
  private livingWorldCalloutTimer = 0;
  private livingWorldAmbientCd = 18;
  private photoHideNpcs = false;
  private photoAtmosphere: PhotoAtmosphereId = 'none';
  private photoAtmosphereGroup: THREE.Group | null = null;
  private baseExposure = 1.05;

  // Dynamic Environmental & Interactive World Events + Expansion IV, X, XI & XII World Structures
  private worldEventIndex = 0;
  private worldEventTimer = 110;
  private activeDynamicEventCompleted = false;
  private dynamicEventBeacon: { group: THREE.Group; ring: THREE.Mesh; orb: THREE.Mesh } | null = null;
  private aerialAttackWarning: string | null = null;
  private aerialWarningTimer = 0;
  // Expansion X & XI — Signature Moves, Branching, Crucible Modifiers, Sky Monoliths, Mastery Aura & Boss Opportunity
  private signatureCooldown = 0;
  private signatureBranchTimer = 0;
  private signatureBranchId: StyleSignatureId | null = null;
  private activeRematchModifiers: BossModifierId[] = [];
  private crucibleFlasksRemaining: number | null = null;
  private emergencyWardCooldown = 0;
  private dragonCounterInterceptCd = 0;
  private barrelRollCooldown = 0;
  private cameraFovPunch = 0;
  private fermixBehaviorLabel = 'Vanguard Watch';
  private npcBanterTimer = 38;
  private hiddenChamberMeshes = new Map<
    string,
    { def: HiddenChamberDef; group: THREE.Group; orb: THREE.Mesh; light: THREE.PointLight; discovered: boolean }
  >();
  private skyMonolithMeshes = new Map<
    string,
    { def: SkyMonolithDef; group: THREE.Group; ring: THREE.Mesh; orb: THREE.Mesh; light: THREE.PointLight; discovered: boolean }
  >();
  // Expansion XII — Floating Sky Chambers, Sky Currents, Ascended Fermix Abilities & Kingdom Festivals
  private floatingSkyChambers = new Map<
    string,
    { def: FloatingSkyChamberDef; group: THREE.Group; ring: THREE.Mesh; orb: THREE.Mesh; light: THREE.PointLight; discovered: boolean }
  >();
  private skyCurrentMeshes: Array<{
    def: SkyCurrentDef;
    group: THREE.Group;
    ringA: THREE.Mesh;
    ringB: THREE.Mesh;
    discovered: boolean;
  }> = [];
  private infernoWingGuardTimer = 0;
  private infernoWingGuardCd = 0;
  private celestialDiveCd = 0;
  private elderRoarCd = 0;
  private lastStandCd = 0;
  private twinFlamePursuitCd = 0;
  private activeSkyCurrentLabel: string | null = null;
  private activeFestivalName: string | null = null;
  private activeFestivalTimer = 0;
  private festivalSparkAccum = 0;
  private bossArenaOpportunity: {
    group: THREE.Group;
    crystal: THREE.Mesh;
    pos: THREE.Vector3;
    label: string;
    active: boolean;
    cooldown: number;
  } | null = null;
  private masteryAuraRing: THREE.Mesh | null = null;

  // Expansion IV: Secret Dungeons, Settlement Upgrades, Combat Evolution, Flight Records
  private secretDungeons = new Map<
    string,
    {
      id: string;
      name: string;
      pos: THREE.Vector3;
      runePositions: THREE.Vector3[];
      runeMeshes: THREE.Mesh[];
      runesLit: boolean[];
      vaultOrb: THREE.Mesh;
      vaultLight: THREE.PointLight;
      completed: boolean;
      rewardXp: number;
      rewardGold: number;
      rewardShards: number;
      rewardRecipeId: string;
    }
  >();
  private settlementUpgradeMeshes = new Map<SettlementProjectId, THREE.Group>();
  private parryCounterTimer = 0;
  private lastSpellSlot = -1;
  private lastSpellTimer = 0;
  private combatCallout: string | null = null;
  private combatCalloutTimer = 0;
  private currentSingleFlightMeters = 0;
  private dragonGlideActive = false;
  private dragonAutoGlide = false;

  // Expansion VI: Dragon Call, Team Synergy, Adaptive Bosses & Interactive Combat Hazards
  private combatHazards: CombatHazardEntity[] = [];
  private fireScorches: FireScorchEntity[] = [];
  private dragonSummonAnimTimer = 0;
  private dragonSummonCooldown = 0;
  private dragonSummonStartPos = new THREE.Vector3();
  private dragonSummonTargetPos = new THREE.Vector3();
  private dragonRecallAnimTimer = 0;
  private dragonSynergy = 30;
  private dragonShieldTimer = 0;
  private dragonShieldCd = 0;
  private dragonSweepCd = 0;
  private dragonCompanionAttackCd = 0;
  private dragonTailWhipTimer = 0;
  private summonCamPullTimer = 0;
  private perfectDodgeWindowTimer = 0;
  private bossIntroState: {
    name: string;
    title: string;
    subtitle: string;
    isAerial: boolean;
  } | null = null;
  private bossIntroTimer = 0;
  private bossAdaptedHintTimer = 0;
  private bossAdaptedName = '';
  private heavyHoldStartTime = 0;
  private isHoldingHeavy = false;
  private chargedHeavyPct = 0;

  // Expansion VII: War of Dragons — Tactical Commands, War Encounters, Training Arena, Mastery & Allies
  private dragonFocusEnemyId: string | null = null;
  private dragonHoldPos = new THREE.Vector3();
  private dragonRoarCd = 0;
  private dragonAerialSupportCd = 0;
  private dragonSkyWatchCd = 0;
  private dragonFocusCd = 0;
  private dragonAerialRunTimer = 0;
  private dragonAerialRunTarget = new THREE.Vector3();
  private dragonAerialBombAccum = 0;
  private battlefieldAllies: BattlefieldAllyEntity[] = [];
  private captiveCages: CaptiveCageEntity[] = [];
  private activeWarState: {
    def: WarEncounterDef;
    center: THREE.Vector3;
    elapsedSec: number;
    siegeDestroyed: number;
    captivesRescued: number;
    commanderDefeated: boolean;
    commanderDefeatedBeforeCaptives: boolean;
    hazardTriggered: boolean;
    dragonFinisherUsed: boolean;
    hornInterrupted: boolean;
    dialogueStage: number;
  } | null = null;
  private activeTrainingState: {
    def: TrainingDrillDef;
    center: THREE.Vector3;
    elapsedSec: number;
    currentCount: number;
    completed: boolean;
  } | null = null;
  private spellBladeInfusionTimer = 0;
  private aerialSlashCount = 0;
  private battlefieldDialogue: { speaker: string; text: string; accentHex: string } | null = null;
  private battlefieldDialogueTimer = 0;
  private skyWatchReport: LiveHUDState['skyWatchReport'] = null;
  private skyWatchReportTimer = 0;
  private victoryCelebration: LiveHUDState['victoryCelebration'] = null;
  private victoryCelebrationTimer = 0;
  private aiFrameCounter = 0;

  // Expansion VIII: Fluid Combat Evolution — Input Buffer, Swept Hitboxes, Parry Timing & Motion Blending
  private bufferedAction:
    | 'light'
    | 'heavy'
    | 'dodge'
    | 'jump'
    | 'finisher'
    | 'skill0'
    | 'skill1'
    | 'skill2'
    | 'skill3'
    | 'skill4'
    | null = null;
  private bufferedActionTimer = 0;
  private bufferedChargeMult = 1.0;
  private activeSwing: {
    timer: number;
    duration: number;
    reach: number;
    minDot: number;
    baseDmg: number;
    heavy: boolean;
    isGuardBreak: boolean;
    stuns: boolean;
    source: 'light' | 'heavy' | 'magic';
    isParryCounter: boolean;
    isPlungeSmash: boolean;
    isAerial: boolean;
    isInfused: boolean;
    isDashSlash: boolean;
    chargeMult: number;
    comboStep: number;
    branchKind?: 'lunge' | 'sweep' | 'counter_cut' | 'cross_slash' | 'standard';
    hitEnemyIds: Set<string>;
    landedAny: boolean;
  } | null = null;
  private parryWindowTimer = 0;
  private dodgeAttackTimer = 0;
  private magicFlowTimer = 0;
  private heavyFlowTimer = 0;
  private swordToMagicCharge = 0;
  private spellCastAnimTimer = 0;
  private attackDuration = 0.3;
  private attackStepSpeed = 0;
  private landingImpactTimer = 0;
  private hitStopTimer = 0;
  private bodyTwistYaw = 0;
  private isSprintingOnFoot = false;
  private quickComboHolding = false;
  private mountTransitionTimer = 0;
  private swingsAttempted = 0;
  private swingsLanded = 0;
  private lastTimingLabel: string | null = null;
  private lastTimingQuality: 'perfect' | 'good' | 'flow' | 'warn' | null = null;
  private lastTimingTimer = 0;
  private unblockableWarningActive = false;
  private dynamicCamPull = 0;
  // Expansion IX — Combat Momentum, Variety Streak, Fermix Intercept & Pooled Damage Numbers
  private momentum = 0;
  private momentumDecayDelay = 0;
  private recentMoveHistory: string[] = [];
  private varietyStreak = 0;
  private liveComboHits = 0;
  private liveComboTimer = 0;
  private trainingVarietyPoints = 0;
  private trainingStartSwingsAttempted = 0;
  private trainingStartSwingsLanded = 0;
  private dragonInterceptCooldown = 0;
  private finisherBanner: { title: string; subtitle: string; accentHex: string } | null = null;
  private finisherBannerTimer = 0;
  private nextDamageNumberId = 1;
  private floatingDamages: Array<{
    id: number;
    wx: number;
    wy: number;
    wz: number;
    value: number;
    kind: FloatingDamageNumber['kind'];
    label?: string;
    life: number;
    maxLife: number;
  }> = [];
  private projScratch = new THREE.Vector3();

  // Photo Mode isolated camera state
  private photoModeActive = false;
  private photoOrbitYaw = 0;
  private photoOrbitPitch = 0.22;
  private photoDistance = 8.5;
  private photoFov = 54;
  private photoPanX = 0;
  private photoPanY = 0;
  private photoFocusTarget: 'jacky' | 'fermix' = 'jacky';
  private photoPose: PhotoPoseId = 'idle';
  private clouds: THREE.Group[] = [];
  private flightCourses: FlightRingCourse[] = [];
  private activeFlightCourseId: string | null = null;
  private activeFlightCourseTimer = 0;
  private sealGatePos = new THREE.Vector3(-24, 0, -98);
  private sealGateSlab: THREE.Mesh | null = null;
  private sealGateSigil: THREE.Mesh | null = null;
  private sealGateUnlocked = false;
  private sealGateOpenProgress = 0;
  private bridgeCenterX = -58;
  private bridgeCenterZ = getSilverRiverCenterZ(-58);
  private waterfallCascade: THREE.Mesh | null = null;
  private lockOnRing!: THREE.Mesh;
  private bossTelegraphRing!: THREE.Mesh;

  private enemies: EnemyEntity[] = [];
  private projectiles: ProjectileEntity[] = [];
  private particleGeo = new THREE.OctahedronGeometry(0.18, 0);
  private particlePool: PooledParticle[] = [];
  private particlePoolCursor = 0;
  private shockwaves: Array<{ mesh: THREE.Mesh; life: number; maxLife: number; maxScale: number }> = [];
  private waterfallMistAccum = 0;
  private volcanicAshAccum = 0;
  private weatherPoints!: THREE.Points;
  private weatherPositions!: Float32Array;
  private waypointBeacon!: THREE.Group;
  private customMarkerBeacon!: THREE.Group;

  // Player & physics state
  private playerPos = new THREE.Vector3(-18, 3.1, 112);
  private playerYaw = Math.PI;
  private playerVel = new THREE.Vector3();
  private playerVelY = 0;
  private isAirborne = false;
  private isSwimming = false;
  private isDiving = false;
  private swimSplashAccum = 0;
  private diveBubbleAccum = 0;
  private hp = 140;
  private maxHp = 140;
  private stamina = 110;
  private maxStamina = 110;
  private magic = 100;
  private maxMagic = 100;

  // Dragon flight state
  private isRidingDragon = false;
  private dragonSummoned = true;
  private fermixPos = new THREE.Vector3(-4, 3.0, 120); // Starts right by Briar Glen!
  private fermixYaw = -Math.PI * 0.75;
  private fermixPitch = 0;
  private fermixRoll = 0;
  private dragonBarrelRollTimer = 0;
  private dragonBondAnimTimer = 0;
  private dragonSpeed = 0;
  private dragonStamina = 100;
  private dragonMaxStamina = 100;
  private dragonFireCd = 0;
  private dragonPulseCd = 0;
  private dragonFlightNotified = false;
  private currentFps = 60;

  // Combat, Lock-on, Blocking & 5-Flame Skills
  private attackTimer = 0;
  private attackCooldown = 0;
  private isHeavySwing = false;
  private comboStep = 0;
  private comboResetTimer = 0;
  private dodgeTimer = 0;
  private dodgeCooldown = 0;
  private dodgeDir = new THREE.Vector3();
  private isBlocking = false;
  private lockedEnemyId: string | null = null;
  private skillCooldowns: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  private shieldTimer = 0;
  private resonanceTimer = 0;

  // Camera
  private camMode: CameraViewMode = 'third_person';
  private camYaw = 0;
  private camPitch = 0.32;
  private camDist = 9.5;
  private currentCamPos = new THREE.Vector3(-18, 8, 122);
  private currentLookAt = new THREE.Vector3(-18, 4.5, 112);
  private isDraggingCamera = false;
  private dragMoved = false;
  private dragButton = 0;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private screenShake = 0;

  // Virtual touch controls & multi-touch camera
  private virtualMoveX = 0;
  private virtualMoveZ = 0;
  private virtualAscend = 0;
  private virtualSprint = false;
  private cameraTouchId: number | null = null;
  private lastTouchX = 0;
  private lastTouchY = 0;
  private finisherSlowMoTimer = 0;

  // Input & Loop
  private keys = new Set<string>();
  private paused = false;
  private disposed = false;
  private frameId = 0;
  private lastTime = performance.now();
  private lastRenderTime = performance.now();
  private avgFrameMs = 16.6;
  private dynamicScaleMult = 1.0;
  private dynResCheckAccum = 0;
  private elapsed = 0;
  private timeOfDay = 0.38;
  private hudEmitAccum = 0;
  private toastMessage: string | null = null;
  private toastTimer = 0;

  private progress: PlayerProgress;
  private settings: GameSettings;
  private callbacks: EngineCallbacks;

  constructor(
    container: HTMLElement,
    initialProgress: PlayerProgress,
    initialSettings: GameSettings,
    callbacks: EngineCallbacks
  ) {
    this.container = container;
    this.progress = initialProgress;
    this.settings = initialSettings;
    this.camMode = initialSettings.cameraMode;
    this.callbacks = callbacks;
    this.audio = new EldoriaAudioEngine();
    this.audio.setVolumes(
      initialSettings.masterVolume,
      initialSettings.musicVolume,
      initialSettings.sfxVolume
    );

    // Software-WebGL detection strictly from GPU renderer string
    this.isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl && (initialSettings.antiAliasing ?? true),
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight
    );
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.touchAction = 'none';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x8ea4b8);
    this.fog = new THREE.FogExp2(0x8ea4b8, 0.0046);
    this.scene.fog = this.fog;

    // Mandatory Studio PBR environment map
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(
      60,
      (container.clientWidth || window.innerWidth) /
        Math.max(1, container.clientHeight || window.innerHeight),
      0.25,
      580
    );

    this.textures = createProceduralTextures(this.renderer);

    this.hemiLight = new THREE.HemisphereLight(0xbcd9f5, 0x3b3528, 0.8);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xffe7c2, 1.85);
    this.sunLight.position.set(65, 95, 55);
    this.sunLight.castShadow = !this.isSoftwareGl;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 230;
    const d = 64;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.025;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Subtle cool sky rim-backlight for crisp 3D character, dragon & castle silhouette separation
    this.rimLight = new THREE.DirectionalLight(0x8ec5fc, 0.42);
    this.rimLight.position.set(-55, 48, -65);
    this.rimLight.castShadow = false;
    this.scene.add(this.rimLight);

    // Optional hardware-GPU half-res UnrealBloom post-processing composer (skipped on software WebGL)
    if (!this.isSoftwareGl) {
      try {
        const initW = container.clientWidth || window.innerWidth;
        const initH = Math.max(1, container.clientHeight || window.innerHeight);
        this.composer = new EffectComposer(this.renderer);
        this.composer.addPass(new RenderPass(this.scene, this.camera));
        this.bloomPass = new UnrealBloomPass(
          new THREE.Vector2(Math.max(1, Math.floor(initW * 0.5)), Math.max(1, Math.floor(initH * 0.5))),
          0.34,
          0.52,
          0.86
        );
        this.composer.addPass(this.bloomPass);
        this.composer.addPass(new OutputPass());
      } catch {
        this.composer = null;
        this.bloomPass = null;
      }
    }

    this.skyDomeMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uZenithColor: { value: new THREE.Color(0x28548a) },
        uHorizonColor: { value: new THREE.Color(0xa6c4de) },
        uSunsetColor: { value: new THREE.Color(0xf29f58) },
        uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.4).normalize() },
        uSunColor: { value: new THREE.Color(0xfff1cc) },
        uNightFactor: { value: 0.0 },
        uSunsetFactor: { value: 0.0 },
        uAuroraIntensity: { value: 0.0 },
        uSkyDetail: { value: 1.0 },
        uTime: { value: 0.0 },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uZenithColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunsetColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uNightFactor;
        uniform float uSunsetFactor;
        uniform float uAuroraIntensity;
        uniform float uSkyDetail;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash31(vec3 p) {
          p = fract(p * 0.1031);
          p += dot(p, p.yzx + 33.33);
          return fract((p.x + p.y) * p.z);
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uZenithColor, pow(h, 0.52));

          // Warm sunrise / sunset atmospheric Rayleigh scattering band
          float horizonBand = exp(-abs(dir.y) * 5.2);
          float sunAlign = max(0.0, dot(dir, normalize(uSunDir)));
          col = mix(col, uSunsetColor, horizonBand * uSunsetFactor * (0.45 + 0.55 * sunAlign));

          // Procedural moving high-altitude wispy clouds (lightweight for mobile GPUs)
          if (uSkyDetail > 0.3 && dir.y > 0.04) {
            vec2 cloudUv = dir.xz / (dir.y + 0.18) * 1.45 + vec2(uTime * 0.012, uTime * 0.005);
            float c1 = sin(cloudUv.x * 2.1 + cos(cloudUv.y * 1.7)) * 0.5 + 0.5;
            float c2 = sin(cloudUv.y * 3.4 - cloudUv.x * 1.9 + uTime * 0.04) * 0.5 + 0.5;
            float cloudMask = smoothstep(0.56, 0.88, c1 * c2) * smoothstep(0.04, 0.24, dir.y) * (1.0 - smoothstep(0.75, 0.98, dir.y));
            vec3 cloudCol = mix(vec3(0.95, 0.96, 1.0), uSunsetColor * 1.12, uSunsetFactor * 0.72);
            cloudCol = mix(cloudCol, vec3(0.18, 0.24, 0.36), uNightFactor * 0.85);
            col = mix(col, cloudCol, cloudMask * 0.34 * uSkyDetail);
          }

          // Volumetric solar halo & crisp sun disk
          float sunDisk = smoothstep(0.9975, 0.9992, sunAlign);
          float sunHalo = pow(sunAlign, 18.0) * 0.42 + pow(sunAlign, 64.0) * 0.55;
          col += uSunColor * (sunHalo + sunDisk * 1.8) * (1.0 - uNightFactor * 0.85);

          // Silver crescent moon & twinkling starfield at night
          vec3 moonDir = normalize(-uSunDir);
          float moonAlign = max(0.0, dot(dir, moonDir));
          float moonDisk = smoothstep(0.998, 0.9992, moonAlign);
          float moonHalo = pow(moonAlign, 36.0) * 0.28;
          col += vec3(0.78, 0.88, 1.0) * (moonHalo + moonDisk * 1.3) * uNightFactor;

          if (uNightFactor > 0.05 && dir.y > 0.06) {
            vec3 starCell = floor(dir * 190.0);
            float rnd = hash31(starCell);
            if (rnd > 0.993) {
              float twinkle = 0.55 + 0.45 * sin(uTime * 2.5 + rnd * 60.0);
              col += vec3(0.85, 0.92, 1.0) * twinkle * uNightFactor * smoothstep(0.06, 0.25, dir.y);
            }
          }

          // Shimmering Northern Auroras (Thornhelm, Frostbound Reach, Silverwyn & Skyborne nights)
          if (uAuroraIntensity > 0.02 && dir.y > 0.12 && dir.y < 0.78) {
            float waveA = sin(dir.x * 7.0 + uTime * 0.45 + sin(dir.z * 5.0 - uTime * 0.3));
            float waveB = cos(dir.z * 9.0 - uTime * 0.35 + dir.x * 4.0);
            float ribbon = smoothstep(0.25, 0.95, (waveA * 0.5 + 0.5) * (waveB * 0.5 + 0.5));
            float vertFade = smoothstep(0.12, 0.3, dir.y) * (1.0 - smoothstep(0.45, 0.78, dir.y));
            vec3 auroraCol = mix(vec3(0.16, 0.92, 0.68), vec3(0.56, 0.34, 0.96), clamp(dir.y * 1.6, 0.0, 1.0));
            col += auroraCol * ribbon * vertFade * uAuroraIntensity * 0.65;
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyDomeMesh = new THREE.Mesh(new THREE.SphereGeometry(520, 28, 18), this.skyDomeMat);
    this.skyDomeMesh.frustumCulled = false;
    this.scene.add(this.skyDomeMesh);

    // Build Seamless Living Open World
    this.buildTerrain();
    this.buildWaterAndMagma();
    this.buildLandmarksAndArchitecture();
    this.buildInstancedFoliageAndRocks();
    this.buildFlameShrines();
    this.buildRelics();
    this.buildHearthsAndMechanisms();
    this.buildWildlifeAndClouds();
    this.buildFlightChallengeRings();
    this.initParticlePool();
    this.buildWaypointBeacon();
    this.buildLockOnReticle();
    this.buildWeatherSystem();

    // Build Jacky Gleeful
    this.jacky = buildJackyModel(this.textures, initialProgress.customization);
    this.playerPos.set(
      initialProgress.playerPos.x,
      groundHeightAt(initialProgress.playerPos.x, initialProgress.playerPos.z),
      initialProgress.playerPos.z
    );
    this.jacky.root.position.copy(this.playerPos);
    this.scene.add(this.jacky.root);

    // Build Active Companion Dragon (Fermix perched right by Briar Glen for immediate flight!)
    const activeSpecies =
      DRAGON_SPECIES.find((sp) => sp.id === initialProgress.activeDragonId) ?? DRAGON_SPECIES[0];
    this.fermix = buildFermixDragon(this.textures, false, activeSpecies);
    this.fermixPos.set(-4, groundHeightAt(-4, 120), 120);
    this.fermix.root.position.copy(this.fermixPos);
    this.fermix.root.rotation.y = this.fermixYaw;
    this.scene.add(this.fermix.root);

    // Build Discoverable Elder Dragons nesting across Silverwyn, Thornhelm & Drakemoor
    for (const sp of DRAGON_SPECIES) {
      if (sp.id === 'fermix') continue;
      const rig = buildFermixDragon(this.textures, false, sp);
      const ry = groundHeightAt(sp.roostPos.x, sp.roostPos.z);
      rig.root.position.set(sp.roostPos.x, ry, sp.roostPos.z);
      rig.root.rotation.y = Math.PI * 0.25;
      this.scene.add(rig.root);
      this.wildDragonRoosts.set(sp.id, {
        rig,
        pos: new THREE.Vector3(sp.roostPos.x, ry, sp.roostPos.z),
      });
    }

    // Build Zevurika Companion
    const zevDef = NPCS.find((n) => n.id === 'zevurika')!;
    this.zevurikaCompanion = buildNpcFromDef(this.textures, zevDef);
    this.zevurikaPos.set(zevDef.pos.x, groundHeightAt(zevDef.pos.x, zevDef.pos.z), zevDef.pos.z);
    this.zevurikaCompanion.root.position.copy(this.zevurikaPos);
    this.scene.add(this.zevurikaCompanion.root);

    this.buildNpcs();
    this.buildExpansionIIIWorld();
    this.buildExpansionIVWorld();
    this.buildExpansionXIIIWorld();
    this.buildExpansionXIVWorld();
    this.buildCombatHazards();
    this.spawnWorldEnemies();
    this.syncProgress(initialProgress);
    this.applyGraphicsSettings(initialSettings);

    this.currentCamPos.set(this.playerPos.x, this.playerPos.y + 6, this.playerPos.z + 10);
    this.currentLookAt.set(this.playerPos.x, this.playerPos.y + 2, this.playerPos.z);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.attachEvents();
    this.callbacks.onWorldReady?.();
    this.tick();
  }

  private buildTerrain(): void {
    const size = WORLD_HALF_SIZE * 2;
    const segments = 128;
    const geo = new THREE.PlaneGeometry(size, size, segments, segments);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const cAurevian = new THREE.Color(0x5d7a46);
    const cSilverwyn = new THREE.Color(0x2d544c);
    const cEbonreach = new THREE.Color(0x2a2b36);
    const cThornhelm = new THREE.Color(0xd5e2ec);
    const cDrakemoor = new THREE.Color(0x362724);
    const cRock = new THREE.Color(0x525257);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = groundHeightAt(x, z);
      pos.setY(i, y);

      const w = getKingdomWeights(x, z);
      _colorA.setRGB(
        w.aurevian * cAurevian.r +
          w.silverwyn * cSilverwyn.r +
          w.ebonreach * cEbonreach.r +
          w.thornhelm * cThornhelm.r +
          w.drakemoor * cDrakemoor.r,
        w.aurevian * cAurevian.g +
          w.silverwyn * cSilverwyn.g +
          w.ebonreach * cEbonreach.g +
          w.thornhelm * cThornhelm.g +
          w.drakemoor * cDrakemoor.g,
        w.aurevian * cAurevian.b +
          w.silverwyn * cSilverwyn.b +
          w.ebonreach * cEbonreach.b +
          w.thornhelm * cThornhelm.b +
          w.drakemoor * cDrakemoor.b
      );

      if (y > 22) {
        _colorA.lerp(cRock, Math.min(0.65, (y - 22) / 18));
      }
      const roadDist = Math.abs(x - z * -0.18);
      if (z > -5 && z < 118 && roadDist < 4.5) {
        _colorA.lerp(_colorB.setHex(0x9a896d), 0.55);
      }

      colors[i * 3] = _colorA.r;
      colors[i * 3 + 1] = _colorA.g;
      colors[i * 3 + 2] = _colorA.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const terrain = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: this.textures.terrainDetail,
        normalMap: this.textures.terrainNormal,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughness: 0.9,
        metalness: 0.04,
      })
    );
    terrain.receiveShadow = true;
    this.scene.add(terrain);
  }

  private createReflectiveWaterMaterial(
    deepHex: number,
    shallowHex: number,
    opacity = 0.88
  ): THREE.ShaderMaterial {
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uDeepColor: { value: new THREE.Color(deepHex) },
        uShallowColor: { value: new THREE.Color(shallowHex) },
        uSkyColor: { value: new THREE.Color(0x9ec5e6) },
        uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.4).normalize() },
        uOpacity: { value: opacity },
        uReflectionStrength: { value: 0.85 },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec3 pos = position;
          vec4 wp = modelMatrix * vec4(pos, 1.0);
          float wave = sin(wp.x * 0.42 + uTime * 1.9) * 0.08 + cos(wp.z * 0.38 - uTime * 1.5) * 0.07;
          wp.y += wave;
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uDeepColor;
        uniform vec3 uShallowColor;
        uniform vec3 uSkyColor;
        uniform vec3 uSunDir;
        uniform float uOpacity;
        uniform float uReflectionStrength;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vec2 p = vWorldPos.xz;
          float n1 = sin(p.x * 0.75 + uTime * 2.1) * cos(p.y * 0.68 - uTime * 1.6);
          float n2 = sin((p.x + p.y) * 1.15 - uTime * 2.7);
          vec3 norm = normalize(vec3((n1 + n2) * 0.09, 1.0, (n1 - n2) * 0.09));

          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(0.0, dot(viewDir, norm)), 3.0);

          float radial = length(vUv - vec2(0.5)) * 2.0;
          vec3 baseCol = mix(uDeepColor, uShallowColor, clamp(radial * 0.85 + n1 * 0.1, 0.0, 1.0));
          vec3 col = mix(baseCol, uSkyColor, clamp(fresnel * 0.78 * uReflectionStrength + 0.08, 0.0, 0.88));

          vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
          float spec = pow(max(0.0, dot(norm, halfVec)), 72.0);
          col += vec3(1.0, 0.96, 0.84) * spec * (0.65 + 0.65 * uReflectionStrength);

          float foam = smoothstep(0.84, 0.99, radial + n2 * 0.03) * 0.35;
          col += vec3(0.88, 0.96, 0.98) * foam;

          gl_FragColor = vec4(col, uOpacity);
        }
      `,
    });
    this.waterMaterials.push(mat);
    return mat;
  }

  private buildWaterAndMagma(): void {
    // Silverwyn Moonlit Lake (Animated Fresnel Reflective Water)
    const moonLakeMat = this.createReflectiveWaterMaterial(0x16545a, 0x3da8a3, 0.88);
    const moonLake = new THREE.Mesh(new THREE.CircleGeometry(28, 40), moonLakeMat);
    moonLake.rotation.x = -Math.PI / 2;
    moonLake.position.set(-142, 1.55, 58);
    this.scene.add(moonLake);

    // Flowing Silver River connecting Aurevian Valley to Silverwyn Moonlit Lake
    const riverSegs = 40;
    const riverGeo = new THREE.PlaneGeometry(98, 16, riverSegs, 4);
    riverGeo.rotateX(-Math.PI / 2);
    const rPos = riverGeo.attributes.position;
    for (let i = 0; i < rPos.count; i++) {
      const localX = rPos.getX(i); // -49 .. +49
      const localZ = rPos.getZ(i); // -8 .. +8
      const worldX = -82 + localX; // -131 .. -33
      const worldZ = getSilverRiverCenterZ(worldX) + localZ;
      rPos.setXYZ(i, worldX, 1.52, worldZ);
    }
    riverGeo.computeVertexNormals();
    const riverMat = this.createReflectiveWaterMaterial(0x1b6570, 0x4bc2be, 0.86);
    const silverRiver = new THREE.Mesh(riverGeo, riverMat);
    this.scene.add(silverRiver);

    // Thornhelm Frozen Glacial Lake
    const iceLake = new THREE.Mesh(
      new THREE.CircleGeometry(24, 32),
      new THREE.MeshStandardMaterial({
        color: 0xb6e2f7,
        roughness: 0.09,
        metalness: 0.62,
        transparent: true,
        opacity: 0.88,
      })
    );
    iceLake.rotation.x = -Math.PI / 2;
    iceLake.position.set(-72, 12.1, -132);
    this.scene.add(iceLake);

    // Ebonreach Black River Marsh (Animated Dark Reflective Water)
    const marshMat = this.createReflectiveWaterMaterial(0x121324, 0x2a2346, 0.9);
    const marsh = new THREE.Mesh(new THREE.CircleGeometry(42, 40), marshMat);
    marsh.rotation.x = -Math.PI / 2;
    marsh.position.set(138, 0.72, 48);
    this.scene.add(marsh);

    // Drakemoor Glowing Molten Magma Caldera Pool (Animated Lava Convection Shader)
    this.magmaMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vec2 p = vWorldPos.xz * 0.24;
          float v1 = sin(p.x + uTime * 0.7) * cos(p.y - uTime * 0.6);
          float v2 = sin(p.x * 2.1 - p.y * 1.7 + uTime * 1.1);
          float heat = smoothstep(-0.35, 0.85, (v1 + v2 * 0.6) * 0.65 + 0.35);
          vec3 crust = vec3(0.16, 0.08, 0.08);
          vec3 lava = vec3(1.0, 0.32, 0.05);
          vec3 core = vec3(1.0, 0.82, 0.28);
          vec3 col = mix(crust, lava, smoothstep(0.18, 0.65, heat));
          col = mix(col, core, smoothstep(0.68, 0.96, heat));
          gl_FragColor = vec4(col * 1.25, 1.0);
        }
      `,
    });
    const magma = new THREE.Mesh(new THREE.CircleGeometry(22, 32), this.magmaMat);
    magma.rotation.x = -Math.PI / 2;
    magma.position.set(148, 8.8, -118);
    this.scene.add(magma);

    const magmaLight = new THREE.PointLight(0xff5a1f, 6, 48);
    magmaLight.position.set(148, 12, -118);
    this.scene.add(magmaLight);
  }

  private buildAurevianBridge(): void {
    const bx = this.bridgeCenterX;
    const bz = this.bridgeCenterZ;
    const bridgeGroup = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({
      map: this.textures.whiteStone,
      bumpMap: this.textures.stoneBump,
      bumpScale: 0.08,
      color: 0xe6e1d3,
      roughness: 0.72,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xd4a448,
      metalness: 0.65,
      roughness: 0.35,
    });
    const lanternMat = new THREE.MeshStandardMaterial({
      color: 0xffe4a0,
      emissive: 0xf5b942,
      emissiveIntensity: 2.2,
    });

    // Arched stone roadway segments spanning Silver River (Z from -10 to +10)
    const segCount = 11;
    for (let i = 0; i < segCount; i++) {
      const zLocal = -10 + (i / (segCount - 1)) * 20;
      const t = zLocal / 10.2;
      const archY = 2.55 + Math.cos(t * Math.PI * 0.5) * 2.2;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.75, 2.25), stoneMat);
      deck.position.set(0, archY - 0.38, zLocal);
      deck.castShadow = true;
      deck.receiveShadow = true;
      bridgeGroup.add(deck);

      // Stone parapets along both edges
      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.95, 2.2), stoneMat);
      leftWall.position.set(-3.36, archY + 0.45, zLocal);
      const rightWall = leftWall.clone();
      rightWall.position.x = 3.36;
      bridgeGroup.add(leftWall, rightWall);
    }

    // Twin heavy stone bridge piers anchoring into the riverbanks
    for (const pierZ of [-9.4, 9.4]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(7.8, 4.6, 2.6), stoneMat);
      pier.position.set(0, 0.6, pierZ);
      pier.castShadow = true;
      pier.receiveShadow = true;
      bridgeGroup.add(pier);

      // Royal golden bridge lanterns at each entrance
      for (const lx of [-3.35, 3.35]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 1.9, 8), stoneMat);
        post.position.set(lx, 3.55, pierZ);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.56), trimMat);
        cap.position.set(lx, 4.55, pierZ);
        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), lanternMat);
        orb.position.set(lx, 4.9, pierZ);
        bridgeGroup.add(post, cap, orb);
      }
    }

    bridgeGroup.position.set(bx, 0, bz);
    this.scene.add(bridgeGroup);
  }

  private bridgeDeckHeightAt(x: number, z: number): number | null {
    const dx = Math.abs(x - this.bridgeCenterX);
    const dz = z - this.bridgeCenterZ;
    if (dx <= 3.7 && Math.abs(dz) <= 10.2) {
      const t = dz / 10.2;
      return 2.55 + Math.cos(t * Math.PI * 0.5) * 2.2;
    }
    return null;
  }

  private buildLandmarksAndArchitecture(): void {
    // 0. Aurevian Royal Stone Arch Bridge over Silver River
    this.buildAurevianBridge();

    // 1. Aurevian Citadel (walk-in open Throne Hall!)
    const citadel = buildAurevianCitadel(this.textures);
    citadel.position.set(0, groundHeightAt(0, -12), -12);
    this.scene.add(citadel);

    // 2. Briar Glen Village
    const briarCottages: Array<[number, number, number]> = [
      [-26, 108, 0.5],
      [-10, 118, -0.4],
      [-24, 122, 1.1],
      [-4, 105, -0.9],
    ];
    for (const [x, z, rot] of briarCottages) {
      const c = buildCottage(this.textures, 0x6b3a29);
      c.position.set(x, groundHeightAt(x, z), z);
      c.rotation.y = rot;
      this.scene.add(c);
    }

    // 3. Village of Ashbourne
    const ashCottages: Array<[number, number, number]> = [
      [18, 60, 0.3],
      [34, 64, -0.7],
      [26, 75, 2.2],
      [14, 73, 0.9],
    ];
    for (const [x, z, rot] of ashCottages) {
      const c = buildCottage(this.textures, 0x3b485c);
      c.position.set(x, groundHeightAt(x, z), z);
      c.rotation.y = rot;
      this.scene.add(c);
    }

    // 4. King's Hidden Prison
    const prisonGroup = new THREE.Group();
    const darkStone = new THREE.MeshStandardMaterial({
      map: this.textures.darkBasalt,
      color: 0x383a42,
      roughness: 0.8,
    });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x1d1e24, metalness: 0.85, roughness: 0.35 });
    const vault = new THREE.Mesh(new THREE.BoxGeometry(12, 7.5, 9), darkStone);
    vault.position.y = 3.75;
    vault.castShadow = true;
    prisonGroup.add(vault);
    for (let i = -2; i <= 2; i++) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 5.2, 6), ironMat);
      bar.position.set(i * 0.75, 2.6, 4.65);
      prisonGroup.add(bar);
    }
    prisonGroup.position.set(-46, groundHeightAt(-46, -42), -42);
    this.scene.add(prisonGroup);

    // 5. Silverwyn Sanctuary & Enchanted Waterfall
    const sanct = new THREE.Group();
    const silverStone = new THREE.MeshStandardMaterial({
      map: this.textures.whiteStone,
      color: 0xc8ded9,
      roughness: 0.55,
      metalness: 0.15,
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 7.5, 8), silverStone);
      col.position.set(Math.cos(a) * 8.5, 3.75, Math.sin(a) * 8.5);
      col.castShadow = true;
      sanct.add(col);
    }
    const sanctArch = new THREE.Mesh(new THREE.TorusGeometry(8.5, 0.45, 8, 28), silverStone);
    sanctArch.rotation.x = Math.PI / 2;
    sanctArch.position.y = 7.4;
    sanct.add(sanctArch);
    sanct.position.set(-132, groundHeightAt(-132, 32), 32);
    this.scene.add(sanct);

    const wf = buildEnchantedWaterfall(this.textures);
    wf.group.position.set(-164, groundHeightAt(-164, 72), 72);
    wf.group.rotation.y = Math.PI * 0.25;
    this.scene.add(wf.group);
    this.waterfallCascade = wf.cascade;

    // 6. Thornhelm Giant Hall of Stone
    const giantHall = new THREE.Group();
    const frostStone = new THREE.MeshStandardMaterial({ color: 0x8ea4b5, roughness: 0.72, metalness: 0.12 });
    for (let i = -1; i <= 1; i += 2) {
      for (let j = 0; j < 3; j++) {
        const mono = new THREE.Mesh(new THREE.BoxGeometry(2.6, 13, 2.6), frostStone);
        mono.position.set(i * 9.5, 6.5, -j * 7.5);
        mono.castShadow = true;
        giantHall.add(mono);
      }
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(23, 2.6, 3.5), frostStone);
    lintel.position.set(0, 13.8, 0);
    giantHall.add(lintel);
    giantHall.position.set(-86, groundHeightAt(-86, -152), -152);
    this.scene.add(giantHall);

    // 7. Three Walk-In Caves & Underground Dungeons
    const lavaCave = buildCaveChamber(this.textures, 'lava');
    lavaCave.position.set(164, groundHeightAt(164, -148), -148);
    this.scene.add(lavaCave);

    const iceCave = buildCaveChamber(this.textures, 'ice');
    iceCave.position.set(-124, groundHeightAt(-124, -168), -168);
    this.scene.add(iceCave);

    const cryptCave = buildCaveChamber(this.textures, 'crypt');
    cryptCave.position.set(170, groundHeightAt(170, 92), 92);
    cryptCave.rotation.y = Math.PI;
    this.scene.add(cryptCave);

    // 8. Drakemoor Obsidian Spires
    const spireMat = new THREE.MeshStandardMaterial({
      map: this.textures.darkBasalt,
      color: 0x221c1d,
      roughness: 0.65,
      metalness: 0.28,
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const sx = 112 + Math.cos(a) * 18;
      const sz = -130 + Math.sin(a) * 18;
      const h = 11 + (i % 3) * 5;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(2.6, h, 5), spireMat);
      spire.position.set(sx, groundHeightAt(sx, sz) + h * 0.45, sz);
      spire.castShadow = true;
      this.scene.add(spire);
    }

    // 9. Aurevian Royal Marketplace Stalls & Palace Courtyard Gardens
    const stalls: Array<[number, number, number, number]> = [
      [13, 21, 0.3, 0xb8382e],
      [22, 20, -0.35, 0x2a6f82],
      [19, 28, Math.PI * 0.85, 0xc78d2c],
      [12, 27, Math.PI * 0.5, 0x5c3e7d],
    ];
    for (const [sx, sz, rot, awningHex] of stalls) {
      const stall = buildMarketStall(this.textures, awningHex);
      stall.position.set(sx, groundHeightAt(sx, sz), sz);
      stall.rotation.y = rot;
      this.scene.add(stall);
    }
    for (const fx of [-12, 12]) {
      const fountain = buildRoyalGardenFountain(this.textures);
      fountain.position.set(fx, groundHeightAt(fx, 12), 12);
      this.scene.add(fountain);
    }

    // 10. Moored Wooden Silver River Boats beside the Royal Bridge
    const boatSpots: Array<[number, number, number]> = [
      [-48, getSilverRiverCenterZ(-48) + 3.4, 0.25],
      [-68, getSilverRiverCenterZ(-68) - 3.2, -0.35],
      [-80, getSilverRiverCenterZ(-80) + 2.8, 0.15],
    ];
    boatSpots.forEach(([bx, bz, rot], idx) => {
      const boat = buildRiverBoat(this.textures);
      boat.position.set(bx, 1.38, bz);
      boat.rotation.y = rot;
      this.scene.add(boat);
      this.riverBoats.push({ group: boat, baseY: 1.38, phase: idx * 2.1 });
    });

    // 11. Drakemoor Obsidian Watch Fortress, Thornhelm Frostvein Mines & Ebonreach Marsh Hamlet
    const obsFort = buildObsidianFortress(this.textures);
    obsFort.position.set(86, groundHeightAt(86, -96), -96);
    obsFort.rotation.y = -0.45;
    this.scene.add(obsFort);

    const frostMine = buildFrostMineEntrance(this.textures);
    frostMine.position.set(-58, groundHeightAt(-58, -124), -124);
    frostMine.rotation.y = 0.28;
    this.scene.add(frostMine);

    const marshHamlet: Array<[number, number, number]> = [
      [102, 74, 0.4],
      [114, 78, -0.6],
      [108, 84, 1.9],
    ];
    for (const [mx, mz, rot] of marshHamlet) {
      const hut = buildCottage(this.textures, 0x35324a);
      hut.position.set(mx, groundHeightAt(mx, mz), mz);
      hut.rotation.y = rot;
      this.scene.add(hut);
    }
  }

  private buildInstancedFoliageAndRocks(): void {
    const trunkGeo = new THREE.CylinderGeometry(0.28, 0.46, 4.4, 7);
    trunkGeo.translate(0, 2.2, 0);
    const canopyGeo = new THREE.ConeGeometry(2.5, 5.6, 7);
    canopyGeo.translate(0, 6.1, 0);
    const rockGeo = new THREE.DodecahedronGeometry(1.6, 0);
    rockGeo.translate(0, 0.85, 0);

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b3828, roughness: 0.9 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82 });
    const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, metalness: 0.08 });

    const treeCount = 340;
    const rockCount = 190;
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
    const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCount);
    const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
    trunks.castShadow = !this.isSoftwareGl;
    canopies.castShadow = !this.isSoftwareGl;
    rocks.castShadow = !this.isSoftwareGl;
    rocks.receiveShadow = true;

    const dummy = new THREE.Object3D();
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const isClearOfLandmark = (x: number, z: number): boolean => {
      for (const lm of LANDMARKS) {
        const dx = x - lm.pos.x;
        const dz = z - lm.pos.z;
        if (dx * dx + dz * dz < 22 * 22) return false;
      }
      for (const k of KINGDOM_LIST) {
        const dx = x - k.flamePos.x;
        const dz = z - k.flamePos.z;
        if (dx * dx + dz * dz < 14 * 14) return false;
      }
      return true;
    };

    let placedTrees = 0;
    let guard = 0;
    while (placedTrees < treeCount && guard < 2400) {
      guard++;
      const x = (rand() * 2 - 1) * (WORLD_HALF_SIZE - 26);
      const z = (rand() * 2 - 1) * (WORLD_HALF_SIZE - 26);
      if (!isClearOfLandmark(x, z)) continue;
      const kingdom = getKingdomAt(x, z);
      if (kingdom === 'drakemoor' && rand() > 0.12) continue;

      const y = groundHeightAt(x, z);
      const s = 0.85 + rand() * 0.42;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(s, s * (0.9 + rand() * 0.35), s);
      dummy.updateMatrix();
      trunks.setMatrixAt(placedTrees, dummy.matrix);
      canopies.setMatrixAt(placedTrees, dummy.matrix);

      const jitter = (rand() - 0.5) * 0.08;
      if (kingdom === 'silverwyn') _colorA.setRGB(0.24 + jitter, 0.58 + jitter, 0.54 + jitter);
      else if (kingdom === 'thornhelm') _colorA.setRGB(0.52 + jitter, 0.66 + jitter, 0.72 + jitter);
      else if (kingdom === 'ebonreach') _colorA.setRGB(0.21 + jitter, 0.2 + jitter, 0.29 + jitter);
      else if (kingdom === 'drakemoor') _colorA.setRGB(0.24 + jitter, 0.18 + jitter, 0.16 + jitter);
      else _colorA.setRGB(0.27 + jitter, 0.48 + jitter, 0.22 + jitter);
      canopies.setColorAt(placedTrees, _colorA);
      placedTrees++;
    }

    trunks.count = placedTrees;
    canopies.count = placedTrees;
    trunks.instanceMatrix.needsUpdate = true;
    canopies.instanceMatrix.needsUpdate = true;
    if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;
    trunks.computeBoundingSphere();
    canopies.computeBoundingSphere();
    this.scene.add(trunks, canopies);

    let placedRocks = 0;
    guard = 0;
    while (placedRocks < rockCount && guard < 1600) {
      guard++;
      const x = (rand() * 2 - 1) * (WORLD_HALF_SIZE - 20);
      const z = (rand() * 2 - 1) * (WORLD_HALF_SIZE - 20);
      if (!isClearOfLandmark(x, z)) continue;

      const kingdom = getKingdomAt(x, z);
      const y = groundHeightAt(x, z);
      dummy.position.set(x, y - 0.3, z);
      dummy.rotation.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4);
      dummy.scale.set(0.8 + rand() * 2.1, 0.7 + rand() * 2.4, 0.8 + rand() * 2.1);
      dummy.updateMatrix();
      rocks.setMatrixAt(placedRocks, dummy.matrix);

      if (kingdom === 'drakemoor') _colorA.setHex(0x282124);
      else if (kingdom === 'thornhelm') _colorA.setHex(0x9fb2c2);
      else if (kingdom === 'ebonreach') _colorA.setHex(0x2f2f3d);
      else _colorA.setHex(0x6e6c66);
      rocks.setColorAt(placedRocks, _colorA);
      placedRocks++;
    }
    rocks.count = placedRocks;
    rocks.instanceMatrix.needsUpdate = true;
    if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
    rocks.computeBoundingSphere();
    this.scene.add(rocks);

    // Instanced wind-swaying meadow grass tufts & wildflowers across Aurevian & Silverwyn
    const grassGeo = new THREE.ConeGeometry(0.16, 0.95, 3);
    grassGeo.translate(0, 0.45, 0);
    const grassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.85,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    grassMat.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = this.windTimeUniform;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uWindTime;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float windW = max(0.0, position.y);
          vec4 instOrigin = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          transformed.x += sin(uWindTime * 2.2 + instOrigin.x * 0.28 + instOrigin.z * 0.22) * 0.18 * windW;
          transformed.z += cos(uWindTime * 1.8 + instOrigin.z * 0.26) * 0.12 * windW;`
        );
    };

    const maxGrass = 1200;
    const grass = new THREE.InstancedMesh(grassGeo, grassMat, maxGrass);
    let placedGrass = 0;
    guard = 0;
    while (placedGrass < maxGrass && guard < 4200) {
      guard++;
      const x = (rand() * 2 - 1) * (WORLD_HALF_SIZE - 34);
      const z = (rand() * 2 - 1) * (WORLD_HALF_SIZE - 34);
      const kingdom = getKingdomAt(x, z);
      if (kingdom === 'drakemoor' || kingdom === 'thornhelm') continue;
      if (this.getWaterSurfaceAt(x, z) !== null) continue;
      const y = groundHeightAt(x, z);
      if (y > 14 || y < 1.2) continue;

      const s = 0.65 + rand() * 0.85;
      dummy.position.set(x, y - 0.04, z);
      dummy.rotation.set(0, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
      dummy.scale.set(s, s * (0.8 + rand() * 0.6), s);
      dummy.updateMatrix();
      grass.setMatrixAt(placedGrass, dummy.matrix);

      const j = (rand() - 0.5) * 0.09;
      if (kingdom === 'silverwyn') _colorA.setRGB(0.24 + j, 0.64 + j, 0.56 + j);
      else if (kingdom === 'ebonreach') _colorA.setRGB(0.24 + j, 0.26 + j, 0.34 + j);
      else _colorA.setRGB(0.36 + j, 0.58 + j, 0.24 + j);
      grass.setColorAt(placedGrass, _colorA);
      placedGrass++;
    }
    grass.count = placedGrass;
    grass.instanceMatrix.needsUpdate = true;
    if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
    grass.computeBoundingSphere();
    this.grassMesh = grass;
    this.grassMaxCount = placedGrass;
    this.scene.add(grass);

    // Wildflower blossoms swaying gently in meadows
    const flowerGeo = new THREE.OctahedronGeometry(0.14, 0);
    flowerGeo.translate(0, 0.55, 0);
    const flowerMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.45,
      emissive: 0x222222,
      emissiveIntensity: 0.25,
    });
    flowerMat.onBeforeCompile = grassMat.onBeforeCompile;
    const maxFlowers = 280;
    const flowers = new THREE.InstancedMesh(flowerGeo, flowerMat, maxFlowers);
    const flowerPalette = [0xf5c86b, 0x7dd3fc, 0xf472b6, 0xfff3c4, 0x5eead4];
    let placedFlowers = 0;
    guard = 0;
    while (placedFlowers < maxFlowers && guard < 1800) {
      guard++;
      const x = (rand() * 2 - 1) * (WORLD_HALF_SIZE - 45);
      const z = (rand() * 2 - 1) * (WORLD_HALF_SIZE - 45);
      const kingdom = getKingdomAt(x, z);
      if (kingdom !== 'aurevian' && kingdom !== 'silverwyn') continue;
      if (this.getWaterSurfaceAt(x, z) !== null) continue;
      const y = groundHeightAt(x, z);
      if (y > 12 || y < 1.3) continue;

      dummy.position.set(x, y, z);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      const fs = 0.7 + rand() * 0.7;
      dummy.scale.setScalar(fs);
      dummy.updateMatrix();
      flowers.setMatrixAt(placedFlowers, dummy.matrix);
      const hex =
        kingdom === 'silverwyn'
          ? rand() > 0.4
            ? 0x5eead4
            : 0x93c5fd
          : flowerPalette[Math.floor(rand() * flowerPalette.length)];
      _colorA.setHex(hex);
      flowers.setColorAt(placedFlowers, _colorA);
      placedFlowers++;
    }
    flowers.count = placedFlowers;
    flowers.instanceMatrix.needsUpdate = true;
    if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
    flowers.computeBoundingSphere();
    this.flowerMesh = flowers;
    this.flowerMaxCount = placedFlowers;
    this.scene.add(flowers);
  }

  private getWaterSurfaceAt(x: number, z: number): number | null {
    // Silverwyn Moonlit Lake
    const dx1 = x + 142;
    const dz1 = z - 58;
    if (dx1 * dx1 + dz1 * dz1 < 27.2 * 27.2) return 1.55;

    // Flowing Silver River
    if (x >= -130 && x <= -34 && Math.abs(z - getSilverRiverCenterZ(x)) < 7.8) {
      return 1.52;
    }

    // Ebonreach Black River Marsh
    const dx2 = x - 138;
    const dz2 = z - 48;
    if (dx2 * dx2 + dz2 * dz2 < 40.5 * 40.5) return 0.72;

    // Silverwyn Enchanted Waterfall Plunge Pool
    const dx3 = x + 161.5;
    const dz3 = z - 74.5;
    if (dx3 * dx3 + dz3 * dz3 < 10.2 * 10.2) return groundHeightAt(-164, 72) + 0.14;

    return null;
  }

  private buildFlameShrines(): void {
    for (const k of KINGDOM_LIST) {
      const shrine = buildFlameShrine(this.textures, k);
      const y = groundHeightAt(k.flamePos.x, k.flamePos.z);
      shrine.group.position.set(k.flamePos.x, y, k.flamePos.z);
      this.scene.add(shrine.group);
      this.flameShrines.set(k.id, {
        ...shrine,
        pos: new THREE.Vector3(k.flamePos.x, y, k.flamePos.z),
      });
    }
  }

  private buildRelics(): void {
    for (const r of RELICS) {
      const chest = buildRelicChest();
      const y = groundHeightAt(r.pos.x, r.pos.z);
      chest.position.set(r.pos.x, y, r.pos.z);
      const collected = this.progress.collectedRelics.includes(r.id);
      chest.visible = !collected;
      this.scene.add(chest);
      this.relicMeshes.set(r.id, {
        group: chest,
        pos: new THREE.Vector3(r.pos.x, y, r.pos.z),
        collected,
      });
    }
  }

  private buildHearthsAndMechanisms(): void {
    for (const h of RESTING_HEARTHS) {
      const built = buildRestingHearth();
      const y = groundHeightAt(h.pos.x, h.pos.z);
      built.group.position.set(h.pos.x, y, h.pos.z);
      this.scene.add(built.group);
      this.hearthMeshes.push({
        id: h.id,
        name: h.name,
        pos: new THREE.Vector3(h.pos.x, y, h.pos.z),
        flame: built.flame,
        light: built.light,
      });
    }

    for (const m of ANCIENT_MECHANISMS) {
      const built = buildAncientMechanism(this.textures);
      const y = groundHeightAt(m.pos.x, m.pos.z);
      built.group.position.set(m.pos.x, y, m.pos.z);
      this.scene.add(built.group);
      const activated = this.progress.activatedMechanisms.includes(m.id);
      this.mechanismMeshes.set(m.id, {
        id: m.id,
        name: m.name,
        pos: new THREE.Vector3(m.pos.x, y, m.pos.z),
        ring: built.ring,
        orb: built.orb,
        activated,
        gold: m.rewardGold,
        xp: m.rewardXp,
      });
    }

    // Hidden Aetherion Sealed Covenant Gate north of Aurevian Citadel
    this.buildAetherionSealGate();

    // 5 Ancient Covenant Sanctuary Altars (Aetherion-interactive across all 5 Kingdoms)
    for (const sDef of COVENANT_SANCTUARIES) {
      const built = buildCovenantSanctuaryAltar(this.textures, sDef);
      const y = groundHeightAt(sDef.pos.x, sDef.pos.z);
      built.group.position.set(sDef.pos.x, y, sDef.pos.z);
      this.scene.add(built.group);
      this.sanctuaryAltars.set(sDef.kingdom, {
        id: sDef.id,
        name: sDef.name,
        pos: new THREE.Vector3(sDef.pos.x, y, sDef.pos.z),
        crystal: built.crystal,
        ring: built.ring,
        light: built.light,
        revelation: sDef.covenantRevelation,
        rewardXp: sDef.rewardXp,
        rewardGold: sDef.rewardGold,
        completed: this.progress.completedSanctuaries.includes(sDef.kingdom),
      });
    }

    // 4 Interactive Settlement Quest Boards
    for (const qb of QUEST_BOARDS) {
      const board = buildQuestBoardModel(this.textures);
      const y = groundHeightAt(qb.pos.x, qb.pos.z);
      board.position.set(qb.pos.x, y, qb.pos.z);
      this.scene.add(board);
      this.questBoardMeshes.push({
        id: qb.id,
        name: qb.name,
        pos: new THREE.Vector3(qb.pos.x, y, qb.pos.z),
      });
    }

    // Sunken Moonlit Covenant Chest on the Silverwyn Lakebed (discoverable via Underwater Diving!)
    const sunken = buildRelicChest();
    const sx = -144;
    const sz = 62;
    const sy = groundHeightAt(sx, sz) + 0.05;
    sunken.position.set(sx, sy, sz);
    const alreadyFound = this.progress.underwaterDiscoveries.includes('sunken_moonlit_chest');
    sunken.visible = !alreadyFound;
    this.scene.add(sunken);
    this.sunkenChest = {
      group: sunken,
      pos: new THREE.Vector3(sx, sy, sz),
      collected: alreadyFound,
    };
  }

  private buildAetherionSealGate(): void {
    const gx = this.sealGatePos.x;
    const gz = this.sealGatePos.z;
    const gy = groundHeightAt(gx, gz);
    this.sealGatePos.set(gx, gy, gz);
    this.sealGateUnlocked = this.progress.activatedMechanisms.includes('aetherion_seal_gate');
    this.sealGateOpenProgress = this.sealGateUnlocked ? 1 : 0;

    const gateGroup = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({
      map: this.textures.darkBasalt,
      bumpMap: this.textures.stoneBump,
      bumpScale: 0.1,
      color: 0x3b4052,
      roughness: 0.72,
      metalness: 0.2,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf5b942,
      emissive: 0xd98a18,
      emissiveIntensity: 1.4,
      metalness: 0.8,
      roughness: 0.25,
    });

    // Twin monolithic pillars + lintel arch
    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(1.8, 7.6, 2.2), stoneMat);
    leftPillar.position.set(-3.2, 3.8, 0);
    leftPillar.castShadow = true;
    const rightPillar = leftPillar.clone();
    rightPillar.position.x = 3.2;
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.5, 2.6), stoneMat);
    lintel.position.set(0, 7.9, 0);
    lintel.castShadow = true;

    // Sliding carved stone slab
    const slab = new THREE.Mesh(new THREE.BoxGeometry(4.8, 6.6, 0.85), stoneMat);
    slab.position.set(0, 3.3 + this.sealGateOpenProgress * 5.2, 0);
    slab.castShadow = true;
    this.sealGateSlab = slab;

    // Glowing Aetherion Covenant Seal Sigil on the gate
    const sigil = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), goldMat);
    sigil.position.set(0, 4.1 + this.sealGateOpenProgress * 5.2, 0.62);
    this.sealGateSigil = sigil;

    // Secret vault shrine chest right behind the gate
    const vaultChest = buildRelicChest();
    vaultChest.position.set(0, 0, -4.6);

    gateGroup.add(leftPillar, rightPillar, lintel, slab, sigil, vaultChest);
    gateGroup.position.set(gx, gy, gz);
    this.scene.add(gateGroup);
  }

  private buildWildlifeAndClouds(): void {
    // Living woodland deer grazing across Briar Glen, Ashbourne & Silverwyn
    const deerSpawns: Array<[number, number]> = [
      [-32, 92],
      [-6, 82],
      [40, 88],
      [-92, 54],
      [-118, 12],
      [-146, 48],
      [-55, 70],
      [52, 46],
    ];
    for (const [x, z] of deerSpawns) {
      const rig = buildWoodlandDeer(this.textures);
      const y = groundHeightAt(x, z);
      rig.root.position.set(x, y, z);
      this.scene.add(rig.root);
      this.wildlife.push({
        rig,
        pos: new THREE.Vector3(x, y, z),
        home: new THREE.Vector3(x, y, z),
        target: new THREE.Vector3(x + 8, y, z + 5),
        yaw: 0,
        waitTimer: Math.random() * 4,
      });
    }

    // High-altitude drifting clouds for thrilling dragon flight above & through clouds
    for (let i = 0; i < 14; i++) {
      const c = buildCloudCluster();
      const angle = (i / 14) * Math.PI * 2;
      const rad = 60 + (i % 3) * 75;
      c.position.set(Math.cos(angle) * rad, 56 + (i % 4) * 11, Math.sin(angle) * rad);
      c.scale.setScalar(1.2 + (i % 3) * 0.45);
      this.scene.add(c);
      this.clouds.push(c);
    }

    // Soaring Golden & Silver Sky Birds circling above Aurevian and Silverwyn
    const birdBodyGeo = new THREE.ConeGeometry(0.18, 0.95, 5);
    birdBodyGeo.rotateX(Math.PI / 2);
    const wingGeo = new THREE.BoxGeometry(0.95, 0.05, 0.36);
    const birdFlocks: Array<{ cx: number; cz: number; alt: number; count: number; color: number }> = [
      { cx: -14, cz: 78, alt: 24, count: 4, color: 0xf4e3b2 },
      { cx: 4, cz: -10, alt: 34, count: 3, color: 0xfff5d6 },
      { cx: -135, cz: 55, alt: 26, count: 3, color: 0xbae6fd },
    ];
    for (const flock of birdFlocks) {
      const mat = new THREE.MeshStandardMaterial({ color: flock.color, roughness: 0.6 });
      for (let i = 0; i < flock.count; i++) {
        const group = new THREE.Group();
        const body = new THREE.Mesh(birdBodyGeo, mat);
        const lWing = new THREE.Mesh(wingGeo, mat);
        lWing.position.set(-0.48, 0.04, 0);
        const rWing = new THREE.Mesh(wingGeo, mat);
        rWing.position.set(0.48, 0.04, 0);
        group.add(body, lWing, rWing);
        this.scene.add(group);
        this.skyBirds.push({
          group,
          lWing,
          rWing,
          center: new THREE.Vector3(flock.cx, 0, flock.cz),
          radius: 18 + i * 7,
          speed: 0.28 + (i % 3) * 0.07,
          phase: i * 1.9,
          altitude: flock.alt + (i % 3) * 3.5,
        });
      }
    }

    // Swimming Aquatic Fish Schools beneath Moonlit Lake & Silver River
    const fishColors = [0x5eead4, 0xf5c86b, 0x7dd3fc, 0xfda4af];
    const fishPools: Array<{ cx: number; cz: number; count: number; radius: number }> = [
      { cx: -142, cz: 58, count: 7, radius: 12 },
      { cx: -75, cz: getSilverRiverCenterZ(-75), count: 5, radius: 5.2 },
    ];
    for (const pool of fishPools) {
      for (let i = 0; i < pool.count; i++) {
        const fish = buildAquaticFish(fishColors[i % fishColors.length]);
        this.scene.add(fish);
        this.aquaticFish.push({
          group: fish,
          center: new THREE.Vector3(pool.cx, 0, pool.cz),
          radius: pool.radius * (0.45 + (i % 4) * 0.16),
          speed: 0.45 + (i % 3) * 0.18,
          phase: i * 1.35,
          depthY: 0.72 + (i % 3) * 0.16,
        });
      }
    }

    // Glowing Bioluminescent Silverwyn Fireflies around Moonlit Glade & Sanctuary
    const flyGeo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x6ff5d2 : 0xfff3a8,
        transparent: true,
        opacity: 0.85,
      });
      const mesh = new THREE.Mesh(flyGeo, mat);
      const anchorX = i < 10 ? -144 : -132;
      const anchorZ = i < 10 ? 62 : 32;
      const fx = anchorX + Math.cos(i * 1.7) * (6 + (i % 5) * 3.5);
      const fz = anchorZ + Math.sin(i * 1.3) * (6 + (i % 4) * 3.5);
      const fy = groundHeightAt(fx, fz) + 1.4 + (i % 4) * 0.7;
      mesh.position.set(fx, fy, fz);
      this.scene.add(mesh);
      this.fireflies.push({ mesh, base: new THREE.Vector3(fx, fy, fz), phase: i * 0.9 });
    }
  }

  private buildFlightChallengeRings(): void {
    const courseDefs: Array<{
      id: string;
      name: string;
      difficulty: 'Beginner' | 'Advanced' | 'Expert';
      goldTimeSec: number;
      silverTimeSec: number;
      rewardXp: number;
      rewardGold: number;
      colorHex: number;
      points: Array<[number, number, number]>; // [x, altitudeAboveGround, z]
    }> = [
      {
        id: 'course_aurevian',
        name: 'Aurevian Spire Slalom',
        difficulty: 'Beginner',
        goldTimeSec: 22,
        silverTimeSec: 32,
        rewardXp: 160,
        rewardGold: 120,
        colorHex: 0xf5b942,
        points: [
          [-16, 22, 86],
          [-24, 27, 48],
          [-12, 32, 12],
          [22, 34, -18],
          [32, 26, 24],
        ],
      },
      {
        id: 'course_silverwyn',
        name: 'Silverwyn Canopy Dive',
        difficulty: 'Advanced',
        goldTimeSec: 24,
        silverTimeSec: 35,
        rewardXp: 200,
        rewardGold: 150,
        colorHex: 0x34d399,
        points: [
          [-64, 22, 68],
          [-98, 26, 62],
          [-132, 24, 58],
          [-152, 28, 74],
          [-122, 30, 32],
        ],
      },
      {
        id: 'course_drakemoor',
        name: 'Drakemoor Caldera Run',
        difficulty: 'Expert',
        goldTimeSec: 26,
        silverTimeSec: 38,
        rewardXp: 260,
        rewardGold: 200,
        colorHex: 0xf97316,
        points: [
          [92, 28, -56],
          [124, 34, -84],
          [148, 38, -116],
          [116, 36, -138],
          [82, 30, -104],
        ],
      },
      // Expansion XI — Three Dragon Flight Mastery Sky-Courses
      ...EXPANSION_XI_FLIGHT_COURSES.map((fc) => ({
        id: fc.id,
        name: fc.name,
        difficulty: fc.difficulty,
        goldTimeSec: fc.goldTimeSec,
        silverTimeSec: fc.silverTimeSec,
        rewardXp: fc.rewardXp,
        rewardGold: fc.rewardGold,
        colorHex: fc.colorHex,
        points: fc.points,
      })),
      // Expansion XII — Three Master & Ascended Sky-Ring Courses
      ...EXPANSION_XII_FLIGHT_COURSES.map((fc) => ({
        id: fc.id,
        name: fc.name,
        difficulty: 'Expert' as const,
        goldTimeSec: fc.goldTimeSec,
        silverTimeSec: fc.goldTimeSec + 12,
        rewardXp: fc.difficulty === 'Ascended' ? 380 : 310,
        rewardGold: fc.difficulty === 'Ascended' ? 320 : 250,
        colorHex: fc.difficulty === 'Ascended' ? 0xfde047 : 0x38bdf8,
        points: fc.points,
      })),
      // Expansion XIV — Four Dragonflight Mastery Sky-Ring Courses (Courses 10–13)
      ...EXPANSION_XIV_FLIGHT_COURSES.map((fc) => ({
        id: fc.id,
        name: fc.name,
        difficulty: 'Expert' as const,
        goldTimeSec: fc.goldTimeSec,
        silverTimeSec: fc.silverTimeSec,
        rewardXp: fc.rewardXp,
        rewardGold: fc.rewardGold,
        colorHex: new THREE.Color(fc.accentHex).getHex(),
        points: fc.ringPositions.map((p) => [p.x, p.y, p.z] as [number, number, number]),
      })),
    ];

    const ringGeo = new THREE.TorusGeometry(4.9, 0.34, 10, 28);
    for (const def of courseDefs) {
      const rings: FlightRingCourse['rings'] = [];
      for (let i = 0; i < def.points.length; i++) {
        const [x, alt, z] = def.points[i];
        const y = groundHeightAt(x, z) + alt;
        const mat = new THREE.MeshStandardMaterial({
          color: def.colorHex,
          emissive: def.colorHex,
          emissiveIntensity: 1.5,
          metalness: 0.75,
          roughness: 0.25,
          transparent: true,
          opacity: 0.9,
        });
        const mesh = new THREE.Mesh(ringGeo, mat);
        mesh.position.set(x, y, z);
        const nextPt = def.points[(i + 1) % def.points.length];
        mesh.lookAt(nextPt[0], groundHeightAt(nextPt[0], nextPt[2]) + nextPt[1], nextPt[2]);
        this.scene.add(mesh);
        rings.push({ mesh, mat, pos: new THREE.Vector3(x, y, z), passed: false });
      }
      this.flightCourses.push({
        id: def.id,
        name: def.name,
        difficulty: def.difficulty,
        goldTimeSec: def.goldTimeSec,
        silverTimeSec: def.silverTimeSec,
        rewardXp: def.rewardXp,
        rewardGold: def.rewardGold,
        colorHex: def.colorHex,
        rings,
        resetTimer: 0,
        elapsedSec: 0,
        multiplier: 1,
        score: 0,
        started: false,
      });
    }
  }

  private initParticlePool(): void {
    const poolSize = 110;
    for (let i = 0; i < poolSize; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.particlePool.push({
        mesh,
        mat,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.8,
        active: false,
      });
    }
  }

  private buildNpcs(): void {
    for (const npc of NPCS) {
      if (npc.id === 'zevurika' || npc.id === 'fermix_npc') continue;
      const rig = buildNpcFromDef(this.textures, npc);
      const y = groundHeightAt(npc.pos.x, npc.pos.z);
      rig.root.position.set(npc.pos.x, y, npc.pos.z);
      this.scene.add(rig.root);
      this.npcMeshes.set(npc.id, {
        root: rig.root,
        pos: new THREE.Vector3(npc.pos.x, y, npc.pos.z),
        homePos: new THREE.Vector3(npc.pos.x, y, npc.pos.z),
        role: npc.role,
        rig,
      });
    }
  }

  private buildWaypointBeacon(): void {
    this.waypointBeacon = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.9, 54, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xf5c86b,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    beam.position.y = 27;
    const diamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.75, 0),
      new THREE.MeshBasicMaterial({ color: 0xffe49e })
    );
    diamond.position.y = 4.6;
    this.waypointBeacon.add(beam, diamond);
    this.scene.add(this.waypointBeacon);

    // Custom player-placed World Map Pin 3D beacon (emerald/teal)
    this.customMarkerBeacon = new THREE.Group();
    const cBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.72, 48, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x2dd4bf,
        transparent: true,
        opacity: 0.26,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    cBeam.position.y = 24;
    const cGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.65, 0),
      new THREE.MeshBasicMaterial({ color: 0x5eead4 })
    );
    cGem.position.y = 4.2;
    this.customMarkerBeacon.add(cBeam, cGem);
    this.customMarkerBeacon.visible = false;
    this.scene.add(this.customMarkerBeacon);
  }

  private buildLockOnReticle(): void {
    this.lockOnRing = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.45, 24),
      new THREE.MeshBasicMaterial({
        color: 0xf5b942,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      })
    );
    this.lockOnRing.rotation.x = -Math.PI / 2;
    this.lockOnRing.visible = false;
    this.scene.add(this.lockOnRing);

    // Boss heavy attack warning telegraph ring on the ground
    this.bossTelegraphRing = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.8, 32),
      new THREE.MeshBasicMaterial({
        color: 0xef4444,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      })
    );
    this.bossTelegraphRing.rotation.x = -Math.PI / 2;
    this.bossTelegraphRing.visible = false;
    this.scene.add(this.bossTelegraphRing);
  }

  private buildWeatherSystem(): void {
    const count = 420;
    this.weatherPositions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      this.weatherPositions[i * 3] = (Math.random() - 0.5) * 90;
      this.weatherPositions[i * 3 + 1] = Math.random() * 36;
      this.weatherPositions[i * 3 + 2] = (Math.random() - 0.5) * 90;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.weatherPositions, 3));
    this.weatherPoints = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.35,
        transparent: true,
        opacity: 0.72,
        map: this.textures.softGlow,
        depthWrite: false,
      })
    );
    this.weatherPoints.frustumCulled = false;
    this.scene.add(this.weatherPoints);
  }

  private spawnWorldEnemies(): void {
    const spawns: Array<{
      id: string;
      archetype: EnemyArchetype;
      name: string;
      title: string;
      isBoss: boolean;
      isFlying?: boolean;
      x: number;
      z: number;
      hp: number;
      dmg: number;
      xp: number;
      gold: number;
    }> = [
      // Ground Factions across all 5 Kingdoms
      { id: 'rs_1', archetype: 'royal_soldier', name: 'Royal Soldier', title: 'Aurevian Garrison', isBoss: false, x: 10, z: 42, hp: 75, dmg: 10, xp: 35, gold: 22 },
      { id: 'rs_2', archetype: 'royal_soldier', name: 'Royal Halberdier', title: 'Aurevian Garrison', isBoss: false, x: -12, z: 22, hp: 85, dmg: 12, xp: 40, gold: 25 },
      { id: 'dk_1', archetype: 'dark_knight', name: 'Aurevian Dark Knight', title: 'Vaelthar’s Elite', isBoss: false, x: 18, z: 12, hp: 135, dmg: 16, xp: 65, gold: 45 },
      { id: 'mr_1', archetype: 'masked_rider', name: 'Masked Rider', title: 'Vaelthar’s Hunter', isBoss: false, x: -58, z: 40, hp: 105, dmg: 14, xp: 55, gold: 35 },
      { id: 'dc_1', archetype: 'dark_creature', name: 'Shadow Wraith', title: 'Ebonreach Specter', isBoss: false, x: 112, z: 68, hp: 115, dmg: 16, xp: 65, gold: 40 },
      { id: 'uw_1', archetype: 'undead_warrior', name: 'Undead Legionnaire', title: 'Army of the Dead', isBoss: false, x: 136, z: 40, hp: 130, dmg: 17, xp: 70, gold: 42 },
      { id: 'uw_2', archetype: 'undead_warrior', name: 'Crypt Vanguard', title: 'Army of the Dead', isBoss: false, x: 160, z: 78, hp: 140, dmg: 18, xp: 75, gold: 48 },
      { id: 'gw_1', archetype: 'giant_warrior', name: 'Frost Giant Sentinel', title: 'Thornhelm Watch', isBoss: false, x: -64, z: -136, hp: 195, dmg: 22, xp: 95, gold: 65 },
      { id: 'mg_1', archetype: 'magical_guardian', name: 'Covenant Golem', title: 'Ancient Seal Guardian', isBoss: false, x: 90, z: -122, hp: 180, dmg: 20, xp: 90, gold: 60 },

      // Aerial Enemy Dragons for real Dragon-vs-Dragon Sky Battles!
      { id: 'sky_drake_1', archetype: 'sky_drake', name: 'Ashwing Corrupted Drake', title: 'Aerial Predator', isBoss: false, isFlying: true, x: 74, z: -68, hp: 210, dmg: 20, xp: 120, gold: 80 },
      { id: 'sky_drake_2', archetype: 'sky_drake', name: 'Dreadscale Sky Wyrm', title: 'Ebonreach Aerial Guard', isBoss: false, isFlying: true, x: 110, z: 10, hp: 220, dmg: 22, xp: 130, gold: 85 },
      { id: 'sky_drake_3', archetype: 'sky_drake', name: 'Crimson Talon Drake', title: 'Citadel Sky Patrol', isBoss: false, isFlying: true, x: -42, z: -64, hp: 230, dmg: 22, xp: 135, gold: 90 },

      // 5 Major Story Bosses
      { id: 'boss_malrik', archetype: 'boss_malrik', name: 'Commander Malrik', title: 'Captain of the Masked Riders', isBoss: true, x: -98, z: 34, hp: 280, dmg: 18, xp: 140, gold: 120 },
      { id: 'boss_warden', archetype: 'boss_warden', name: 'The Iron Warden', title: 'Jailer of the Hidden Prison', isBoss: true, x: -46, z: -38, hp: 340, dmg: 21, xp: 175, gold: 145 },
      { id: 'boss_cindermaw', archetype: 'corrupted_dragon', name: 'Cindermaw', title: 'Corrupted Wyrm of Drakemoor', isBoss: true, isFlying: true, x: 145, z: -96, hp: 460, dmg: 25, xp: 240, gold: 200 },
      { id: 'boss_vexor', archetype: 'boss_vexor', name: 'Marrow King Vexor', title: 'General of the Army of the Dead', isBoss: true, x: 146, z: 48, hp: 480, dmg: 26, xp: 260, gold: 220 },
      { id: 'boss_vaelthar', archetype: 'boss_vaelthar', name: 'King Vaelthar', title: 'Usurper of the Five Flames', isBoss: true, x: 0, z: -14, hp: 640, dmg: 30, xp: 400, gold: 350 },

      // Expansion XII — 5 Roaming Legendary Elite Archetypes across the Five Kingdoms
      { id: 'world_flamebreaker', archetype: 'elite_flamebreaker', name: 'Flamebreaker Juggernaut', title: 'Guard-Shattering Vanguard', isBoss: false, x: 132, z: -42, hp: 290, dmg: 24, xp: 155, gold: 115 },
      { id: 'world_void_stalker', archetype: 'elite_void_stalker', name: 'Void Stalker', title: 'Shadow-Blink Assassin', isBoss: false, x: -72, z: -78, hp: 240, dmg: 22, xp: 145, gold: 110 },
      { id: 'world_covenant_sentinel', archetype: 'elite_covenant_sentinel', name: 'Covenant Sentinel', title: 'Ancient Runic Guardian', isBoss: false, x: -124, z: 62, hp: 280, dmg: 21, xp: 150, gold: 112 },
      { id: 'world_sky_reaver', archetype: 'elite_sky_reaver', name: 'Sky Reaver', title: 'Aerial Wing-Raider', isBoss: false, isFlying: true, x: -34, z: -144, hp: 270, dmg: 23, xp: 165, gold: 125 },
      { id: 'world_dread_commander', archetype: 'elite_dread_commander', name: 'Dread Commander', title: 'Tactical Warhorn Captain', isBoss: false, x: 42, z: 76, hp: 310, dmg: 23, xp: 170, gold: 130 },
    ];

    for (const s of spawns) {
      const baseY = groundHeightAt(s.x, s.z);
      const y = s.isFlying ? baseY + 18 : baseY;
      let rig: HumanoidRig | undefined;
      let dragonRig: DragonRig | undefined;
      let root: THREE.Group;

      if (s.archetype === 'corrupted_dragon' || s.archetype === 'sky_drake') {
        dragonRig = buildFermixDragon(this.textures, true);
        root = dragonRig.root;
      } else {
        rig = buildEnemyModel(this.textures, s.archetype);
        root = rig.root;
      }

      root.position.set(s.x, y, s.z);
      const alreadyDefeatedBoss = s.isBoss && this.progress.defeatedBosses.includes(s.id);
      root.visible = !alreadyDefeatedBoss;
      this.scene.add(root);

      this.enemies.push({
        id: s.id,
        archetype: s.archetype,
        name: s.name,
        title: s.title,
        isBoss: s.isBoss,
        isFlying: Boolean(s.isFlying),
        kingdom: getKingdomAt(s.x, s.z),
        homePos: new THREE.Vector3(s.x, y, s.z),
        pos: new THREE.Vector3(s.x, y, s.z),
        yaw: 0,
        hp: s.hp,
        maxHp: s.hp,
        damage: s.dmg,
        aggroRange: s.isFlying ? 44 : s.isBoss ? 24 : 18,
        attackRange: s.isFlying ? 18 : s.isBoss ? 4.4 : 3.2,
        attackCooldown: 1.0,
        stunTimer: 0,
        blockingTimer: 0,
        hitFlash: 0,
        alive: !alreadyDefeatedBoss,
        respawnTimer: 0,
        rig,
        dragonRig,
        root,
        phase: 1,
        xpReward: s.xp,
        goldReward: s.gold,
        telegraphTimer: 0,
      });
    }
  }

  private getActiveDragonSpecies(): DragonSpeciesDef {
    const base =
      DRAGON_SPECIES.find((d) => d.id === this.progress.activeDragonId) ?? DRAGON_SPECIES[0];
    const cust = this.progress.dragonCustomizations?.[base.id];
    if (!cust) return base;
    const parseHex = (h: string | null, fallback: number) =>
      h ? parseInt(h.replace('#', ''), 16) : fallback;
    const rankBonus = (cust.upgradeRank ?? 0) * 5;
    return {
      ...base,
      scaleColor: parseHex(cust.scaleColorHex, base.scaleColor),
      fireColor: parseHex(cust.fireColorHex, base.fireColor),
      eyeColor: cust.fireColorHex ? parseHex(cust.fireColorHex, base.eyeColor) : base.eyeColor,
      speedRating: Math.min(120, base.speedRating + rankBonus),
      firePower: Math.min(125, base.firePower + rankBonus),
      armorRating: Math.min(120, base.armorRating + rankBonus),
    };
  }

  private applyGraphicsSettings(settings: GameSettings): void {
    const dpr = window.devicePixelRatio || 1;
    const resScale = THREE.MathUtils.clamp(settings.resolutionScale ?? 1.0, 0.5, 2.0);
    const effectiveRatio = this.isSoftwareGl
      ? 1
      : THREE.MathUtils.clamp(dpr * resScale * this.dynamicScaleMult, 0.55, 2.2);
    this.renderer.setPixelRatio(effectiveRatio);

    // Shadow Quality (automatically disabled if cooling thermally on Battery Saver / Low)
    const shadowQ =
      this.isSoftwareGl || this.thermalState === 'Cooling'
        ? 'off'
        : settings.shadowQuality ?? 'medium';
    const shadowsEnabled = shadowQ !== 'off';
    this.renderer.shadowMap.enabled = shadowsEnabled;
    this.sunLight.castShadow = shadowsEnabled;
    if (shadowsEnabled) {
      const targetSize = shadowQ === 'high' ? 2048 : shadowQ === 'medium' ? 1024 : 512;
      if (this.sunLight.shadow.mapSize.x !== targetSize) {
        this.sunLight.shadow.mapSize.set(targetSize, targetSize);
        if (this.sunLight.shadow.map) {
          this.sunLight.shadow.map.dispose();
          this.sunLight.shadow.map = null;
        }
      }
    }

    // Texture Quality (Anisotropic Filtering & Mipmaps)
    this.textures.setAnisotropyQuality(settings.textureQuality ?? 'medium');

    // Lighting Quality & Ambient Occlusion Contrast
    const lightQ = settings.lightingQuality ?? 'medium';
    this.rimLight.visible = lightQ !== 'low';
    this.rimLight.intensity = lightQ === 'high' ? 0.52 : 0.32;
    this.renderer.toneMappingExposure = settings.ambientOcclusion ? 1.06 : 1.12;
    this.hemiLight.groundColor.setHex(settings.ambientOcclusion ? 0x262118 : 0x453e30);

    // Toggle secondary point lights on low lighting quality for mobile GPU speed
    const enablePointLights = lightQ !== 'low';
    for (const h of this.hearthMeshes) {
      h.light.visible = enablePointLights;
    }

    // Reflection Quality (IBL Environment & Water Shader Fresnel Specular)
    const reflQ = settings.reflectionQuality ?? 'medium';
    const envStrength = reflQ === 'high' ? 1.15 : reflQ === 'medium' ? 0.85 : 0.48;
    if ('environmentIntensity' in this.scene) {
      (this.scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity = envStrength;
    }
    const waterRefl = reflQ === 'high' ? 1.1 : reflQ === 'medium' ? 0.8 : 0.38;
    for (const wMat of this.waterMaterials) {
      if (wMat.uniforms.uReflectionStrength) {
        wMat.uniforms.uReflectionStrength.value = waterRefl;
      }
    }

    // Post-Processing Bloom (Hardware GPUs only; pauses automatically if Cooling or Reduced Effects)
    this.usePostProcessing = Boolean(
      !this.isSoftwareGl &&
        this.composer &&
        this.bloomPass &&
        settings.bloomEnabled &&
        !settings.reducedEffects &&
        this.thermalState !== 'Cooling'
    );
    if (this.composer && this.bloomPass) {
      const w = this.container.clientWidth || window.innerWidth;
      const h = Math.max(1, this.container.clientHeight || window.innerHeight);
      this.composer.setPixelRatio(effectiveRatio);
      this.composer.setSize(w, h);
      this.bloomPass.strength = lightQ === 'high' ? 0.38 : 0.28;
      this.bloomPass.resolution.set(Math.max(1, Math.floor(w * 0.5)), Math.max(1, Math.floor(h * 0.5)));
    }

    // View Distance & World Partitioning Cull Factor
    const viewDist = settings.viewDistance ?? 'medium';
    this.camera.far =
      viewDist === 'ultra' ? 680 : viewDist === 'far' ? 560 : viewDist === 'medium' ? 430 : 300;
    this.viewCullScale =
      viewDist === 'ultra' ? 1.35 : viewDist === 'far' ? 1.1 : viewDist === 'medium' ? 0.92 : 0.68;
    this.fog.density =
      viewDist === 'ultra' ? 0.0031 : viewDist === 'far' ? 0.0039 : viewDist === 'medium' ? 0.0047 : 0.0061;
    this.camera.updateProjectionMatrix();

    // Sky Detail Uniform
    if (this.skyDomeMat.uniforms.uSkyDetail) {
      this.skyDomeMat.uniforms.uSkyDetail.value =
        settings.reducedEffects || settings.graphicsQuality === 'battery_saver'
          ? 0.0
          : lightQ === 'high'
          ? 1.0
          : 0.65;
    }

    // Visual Effects Quality (Clouds, Weather, Trails, Shockwaves)
    const fxQ = settings.reducedEffects ? 'low' : settings.effectsQuality ?? 'medium';
    this.clouds.forEach((c, idx) => {
      c.visible = fxQ === 'low' ? idx % 3 === 0 : fxQ === 'medium' ? idx % 2 === 0 : true;
    });

    // Separate Grass & Vegetation Density
    const vegQ = settings.vegetationQuality ?? fxQ;
    if (this.grassMesh) {
      this.grassMesh.visible = vegQ !== 'low';
      this.grassMesh.count =
        vegQ === 'high' ? this.grassMaxCount : vegQ === 'medium' ? Math.floor(this.grassMaxCount * 0.52) : 0;
    }
    if (this.flowerMesh) {
      this.flowerMesh.visible = vegQ !== 'low';
      this.flowerMesh.count =
        vegQ === 'high' ? this.flowerMaxCount : vegQ === 'medium' ? Math.floor(this.flowerMaxCount * 0.55) : 0;
    }
  }

  public syncProgress(progress: PlayerProgress): void {
    this.progress = progress;
    this.jacky.applyCustomization(progress.customization);
    this.fermix.applySpecies(this.getActiveDragonSpecies());

    const armor = ARMORS.find((a) => a.id === progress.customization.armorId) ?? ARMORS[0];
    const weapon = WEAPONS.find((w) => w.id === progress.customization.weaponId) ?? WEAPONS[0];
    const relicHp = progress.collectedRelics.length * 8;
    const bondInfo = computeDragonBondLevel(progress.dragonBondXp ?? 0);
    const masteryInfo = computeDragonMastery(progress.dragonBondXp ?? 0);
    const armorUp = progress.armorUpgrades?.[armor.id] ?? 0;
    const activeSet = getActiveEquipmentSet(weapon.id, armor.id);
    const zevComplete = (progress.completedCompanionStages?.zevurika ?? 0) >= 3;
    const briarWatchBuilt = (progress.settlementUpgrades ?? []).includes('briar_watchtower');
    const unlockedMastery = new Set(progress.unlockedMasteryNodes ?? []);
    const armorSpec = progress.armorSpecializations?.[armor.id];
    const masteryRank = computeMasteryRank(progress).rank;

    this.maxHp =
      135 +
      (progress.level - 1) * 18 +
      progress.skills.zevurikaLight * 16 +
      relicHp +
      armorUp * 12 +
      (activeSet ? activeSet.defenseBonus : 0) +
      (unlockedMastery.has('mast_defense_1') ? 25 : 0) +
      (armorSpec === 'dragon_guardian' ? 25 : 0);
    this.maxStamina =
      105 +
      armor.staminaBonus +
      progress.skills.bladeMastery * 12 +
      (progress.skills.explorationMastery ?? 0) * 10 +
      (briarWatchBuilt ? 20 : 0);
    this.maxMagic =
      100 +
      weapon.magicBonus +
      progress.skills.aetherResonance * 15 +
      (zevComplete ? 10 : 0) +
      (armorSpec === 'arcane_warrior' ? 20 : 0);
    this.dragonMaxStamina =
      100 +
      progress.skills.dragonBond * 12 +
      (bondInfo.level >= 2 ? 12 : 0) +
      (bondInfo.level >= 10 ? 18 : 0) +
      masteryInfo.tier * 10;
    const charmMult =
      progress.inventory.divingCharmTier === 2
        ? 3.0
        : progress.inventory.hasDivingCharm || progress.inventory.divingCharmTier === 1
        ? 2.0
        : 1.0;
    this.maxOxygen = Math.round(
      100 * charmMult * (1 + (progress.skills.explorationMastery ?? 0) * 0.15)
    );
    this.oxygen = Math.min(this.oxygen, this.maxOxygen);
    this.hp = Math.min(this.hp, this.maxHp);
    if (this.hp <= 0) this.hp = this.maxHp;

    // Visual progression aura under Jacky for Legendary Mastery Milestones (Rank 3+ / 6+)
    if (this.masteryAuraRing) {
      this.masteryAuraRing.visible = masteryRank >= 3;
      const mat = this.masteryAuraRing.material as THREE.MeshBasicMaterial;
      const specDef = EQUIPMENT_SPECIALIZATIONS.find(
        (s) => s.styleId === progress.weaponSpecializations?.[weapon.id]
      );
      mat.color.setHex(
        specDef ? specDef.trailColorHex : masteryRank >= 6 ? 0xfde047 : 0xf5b942
      );
      mat.opacity = masteryRank >= 6 ? 0.42 : 0.24;
    }

    for (const [id, r] of this.relicMeshes.entries()) {
      r.collected = progress.collectedRelics.includes(id);
      r.group.visible = !r.collected;
    }

    for (const [id, m] of this.mechanismMeshes.entries()) {
      m.activated = progress.activatedMechanisms.includes(id);
    }

    for (const [kId, sanct] of this.sanctuaryAltars.entries()) {
      sanct.completed = progress.completedSanctuaries.includes(kId);
    }

    for (const [sId, sec] of this.secretSites.entries()) {
      sec.discovered = (progress.discoveredSecrets ?? []).includes(sId);
    }

    for (const [mId, mono] of this.skyMonolithMeshes.entries()) {
      mono.discovered = (progress.discoveredSkyMonoliths ?? []).includes(mId);
      mono.light.intensity = mono.discovered ? 4.4 : 2.2;
    }
    for (const [cId, ch] of this.hiddenChamberMeshes.entries()) {
      ch.discovered = (progress.discoveredChambers ?? []).includes(cId);
      ch.light.intensity = ch.discovered ? 4.8 : 2.1;
    }
    for (const rw of this.rareWildlifeMeshes) {
      rw.observed = (progress.observedWildlife ?? []).includes(rw.id);
    }
    // Expansion IV: sync Secret Dungeons & persistent 3D Settlement Development structures
    for (const [dId, dung] of this.secretDungeons.entries()) {
      dung.completed = (progress.completedDungeons ?? []).includes(dId);
      if (dung.completed) {
        dung.runesLit = dung.runesLit.map(() => true);
        for (const rm of dung.runeMeshes) {
          (rm.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.6;
        }
        dung.vaultLight.intensity = 6.5;
      }
    }
    for (const [projId, mesh] of this.settlementUpgradeMeshes.entries()) {
      mesh.visible = (progress.settlementUpgrades ?? []).includes(projId);
    }
    // World That Remembers: light up celebration lantern arches when a kingdom's flame is awakened
    for (const [kId, arch] of this.celebrationArches.entries()) {
      arch.visible = progress.awakenedFlames.includes(kId) || progress.completedChapters.length >= 6;
    }

    if (this.sunkenChest) {
      this.sunkenChest.collected = progress.underwaterDiscoveries.includes('sunken_moonlit_chest');
      this.sunkenChest.group.visible = !this.sunkenChest.collected;
    }

    if (this.customMarkerBeacon) {
      if (progress.customMapMarker) {
        const cm = progress.customMapMarker;
        this.customMarkerBeacon.position.set(cm.x, groundHeightAt(cm.x, cm.z), cm.z);
        this.customMarkerBeacon.visible = true;
      } else {
        this.customMarkerBeacon.visible = false;
      }
    }

    for (const [spId, roost] of this.wildDragonRoosts.entries()) {
      roost.rig.root.visible = !progress.unlockedDragons.includes(spId);
    }

    for (const e of this.enemies) {
      if (e.isBoss && !e.isTrialEnemy && progress.defeatedBosses.includes(e.id)) {
        e.alive = false;
        e.root.visible = false;
      }
    }
    // Visual progression aura under Jacky for Legendary Mastery Milestones & Eternal Imprint Visual Style
    if (this.masteryAuraRing) {
      const imprintStyle = IMPRINT_VISUAL_STYLES.find(
        (s) => s.id === (progress.imprintVisualStyle ?? 'golden_covenant')
      );
      this.masteryAuraRing.visible = masteryRank >= 3 || Boolean(progress.imprintVisualStyle);
      const mat = this.masteryAuraRing.material as THREE.MeshBasicMaterial;
      const specDef = EQUIPMENT_SPECIALIZATIONS.find(
        (s) => s.styleId === progress.weaponSpecializations?.[weapon.id]
      );
      mat.color.setHex(
        imprintStyle
          ? new THREE.Color(imprintStyle.accentHex).getHex()
          : specDef
          ? specDef.trailColorHex
          : masteryRank >= 6
          ? 0xfde047
          : 0xf5b942
      );
      mat.opacity = masteryRank >= 6 ? 0.42 : 0.26;
    }

    // Expansion XIII — Sync Eternal Frontier zones, mechanisms, treasures & 3D Adventurer's Haven Camp
    for (const [zId, fz] of this.frontierZoneMeshes.entries()) {
      fz.discovered = (progress.discoveredFrontierZones ?? []).includes(zId);
    }
    for (const [mId, fm] of this.frontierMechanismMeshes.entries()) {
      fm.activated = (progress.activatedFrontierMechanisms ?? []).includes(mId);
      if (fm.activated) {
        (fm.core.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.6;
        if (fm.kind === 'breakable_barrier') {
          fm.group.scale.y = 0.22;
        }
      }
    }
    for (const [tId, ft] of this.frontierTreasureMeshes.entries()) {
      ft.collected = (progress.discoveredTreasureRoutes ?? []).includes(tId);
      ft.group.visible = !ft.collected;
    }
    this.refreshCamp3D();

    const vaeltharNpc = this.npcMeshes.get('vaelthar_npc');
    if (vaeltharNpc) {
      vaeltharNpc.root.visible =
        progress.currentChapterIndex >= 28 || progress.defeatedBosses.includes('boss_vaelthar');
    }
  }

  public updateSettings(settings: GameSettings): void {
    const camChanged = settings.cameraMode !== this.settings.cameraMode;
    const gfxChanged =
      settings.graphicsQuality !== this.settings.graphicsQuality ||
      settings.resolutionScale !== this.settings.resolutionScale ||
      settings.shadowQuality !== this.settings.shadowQuality ||
      settings.textureQuality !== this.settings.textureQuality ||
      settings.lightingQuality !== this.settings.lightingQuality ||
      settings.reflectionQuality !== this.settings.reflectionQuality ||
      settings.effectsQuality !== this.settings.effectsQuality ||
      settings.vegetationQuality !== this.settings.vegetationQuality ||
      settings.viewDistance !== this.settings.viewDistance ||
      settings.dynamicResolution !== this.settings.dynamicResolution ||
      settings.ambientOcclusion !== this.settings.ambientOcclusion ||
      settings.bloomEnabled !== this.settings.bloomEnabled ||
      settings.reducedEffects !== this.settings.reducedEffects ||
      settings.thermalScaling !== this.settings.thermalScaling;
    this.settings = settings;
    if (!settings.dynamicResolution) {
      this.dynamicScaleMult = 1.0;
    }
    if (!settings.thermalScaling) {
      this.thermalState = 'Optimal';
    }
    if (camChanged) {
      this.camMode = settings.cameraMode;
    }
    if (gfxChanged) {
      this.applyGraphicsSettings(settings);
    }
    this.audio.setSpatialAudio(settings.spatialAudio ?? true);
    this.audio.setVolumes(
      settings.masterVolume,
      settings.musicVolume,
      settings.sfxVolume,
      settings.dialogueVolume ?? 0.85,
      settings.ambientVolume ?? 0.55,
      settings.combatVolume ?? 0.85,
      settings.uiVolume ?? 0.75
    );
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    if (paused) {
      this.keys.clear();
      this.isDraggingCamera = false;
      this.cameraTouchId = null;
      this.isBlocking = false;
      this.virtualMoveX = 0;
      this.virtualMoveZ = 0;
      this.virtualAscend = 0;
      this.virtualSprint = false;
    }
  }

  public setAppBackgrounded(backgrounded: boolean): void {
    if (backgrounded) {
      this.setPaused(true);
      this.audio.suspend();
    } else {
      this.audio.resume();
    }
  }

  public cleanupTransientMemory(): void {
    for (const p of this.projectiles) {
      this.scene.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
      p.mesh.geometry.dispose();
    }
    this.projectiles = [];
    for (const sw of this.shockwaves) {
      this.scene.remove(sw.mesh);
      (sw.mesh.material as THREE.Material).dispose();
      sw.mesh.geometry.dispose();
    }
    this.shockwaves = [];
    for (const pt of this.particlePool) {
      pt.life = 0;
      pt.mesh.visible = false;
    }
    this.renderer.renderLists.dispose();
  }

  public applyCustomization(c: CharacterCustomization): void {
    this.jacky.applyCustomization(c);
  }

  public applyRestores(hpDelta: number, magicDelta: number, staminaDelta: number): boolean {
    if (this.crucibleFlasksRemaining !== null && (hpDelta > 0 || magicDelta > 0 || staminaDelta > 0)) {
      if (this.crucibleFlasksRemaining <= 0) {
        this.showToast('Scarce Flasks Modifier active — no restorative flasks remaining!', 2.4);
        return false;
      }
      this.crucibleFlasksRemaining = Math.max(0, this.crucibleFlasksRemaining - 1);
    }
    this.hp = Math.min(this.maxHp, this.hp + hpDelta);
    this.magic = Math.min(this.maxMagic, this.magic + magicDelta);
    this.stamina = Math.min(this.maxStamina, this.stamina + staminaDelta);
    this.audio.playMagicCast('light');
    this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.3, this.playerPos.z, 0x5eead4, 10);
    return true;
  }

  public showToast(msg: string, duration = 3.2): void {
    this.toastMessage = msg;
    this.toastTimer = duration;
  }

  public fastTravelTo(x: number, z: number, label: string): void {
    this.cleanupTransientMemory();
    const y = groundHeightAt(x, z);
    if (this.isRidingDragon) {
      this.fermixPos.set(x, y + 16, z);
      this.playerPos.copy(this.fermixPos);
    } else {
      this.playerPos.set(x, y, z);
      this.jacky.root.position.copy(this.playerPos);
      if (this.progress.currentChapterIndex >= 4) {
        this.zevurikaPos.set(x - 2.5, y, z + 2.5);
        this.zevurikaCompanion.root.position.copy(this.zevurikaPos);
      }
    }
    this.currentCamPos.set(x, y + 7, z + 11);
    this.showToast(`Arrived at ${label}`);
  }

  public getPlayerPosition(): { x: number; y: number; z: number } {
    return { x: this.playerPos.x, y: this.playerPos.y, z: this.playerPos.z };
  }

  public setVirtualInput(moveX: number, moveZ: number, ascend = 0, sprint = false): void {
    this.virtualMoveX = moveX;
    this.virtualMoveZ = moveZ;
    this.virtualAscend = ascend;
    this.virtualSprint = sprint;
  }

  public setTouchBlocking(blocking: boolean): void {
    if (!this.isRidingDragon) {
      if (blocking) this.beginBlock();
      else this.endBlock();
    }
  }

  public setTouchHeavyCharge(holding: boolean): void {
    if (this.paused) return;
    this.audio.unlock();
    if (this.isRidingDragon) {
      if (!holding) this.castDragonSpecial();
      return;
    }
    if (holding) {
      this.isHoldingHeavy = true;
      this.heavyHoldStartTime = performance.now();
    } else if (this.isHoldingHeavy) {
      const heldSec = (performance.now() - this.heavyHoldStartTime) / 1000;
      this.isHoldingHeavy = false;
      this.chargedHeavyPct = 0;
      const chargeMult = heldSec >= 0.32 ? 1 + Math.min(0.48, heldSec * 0.44) : 1.0;
      this.requestSwordAttack(true, chargeMult);
    }
  }

  public setQuickComboHold(holding: boolean): void {
    this.quickComboHolding = holding;
    if (holding && !this.paused) {
      this.audio.unlock();
      if (this.isRidingDragon) this.castDragonFire();
      else this.requestSwordAttack(false);
    }
  }

  private setTimingFeedback(
    label: string,
    quality: 'perfect' | 'good' | 'flow' | 'warn',
    duration = 1.6
  ): void {
    this.lastTimingLabel = label;
    this.lastTimingQuality = quality;
    this.lastTimingTimer = duration;
  }

  private beginBlock(): void {
    if (this.isRidingDragon || this.isSwimming) return;
    const wasBlocking = this.isBlocking;
    this.isBlocking = true;
    // Allow responsive Block/Parry cancel during attack recovery!
    if (this.attackTimer > 0 && this.attackTimer < this.attackDuration * 0.55) {
      this.attackTimer = 0;
      this.attackCooldown = Math.min(this.attackCooldown, 0.06);
      this.activeSwing = null;
    }
    if (!wasBlocking) {
      const diff = DIFFICULTY_PROFILES[this.settings.combatDifficulty] ?? DIFFICULTY_PROFILES.normal;
      const style = this.getActiveStyleBonuses();
      const assistBonus = this.settings.simplifiedCombatAssist ? 0.08 : 0;
      this.parryWindowTimer = Math.max(0.24, 0.34 + diff.parryWindowBonusSec + style.parryWindowBonusSec + assistBonus);
    }
  }

  private getActiveStyleBonuses() {
    const styleId = this.progress.activeFightingStyle ?? 'swift_blade';
    const rank = this.progress.fightingStyleRanks?.[styleId] ?? 1;
    return getFightingStyleBonuses(styleId, rank);
  }

  private getActiveWeaponAttrs() {
    const wId = this.progress.customization.weaponId;
    return getWeaponCombatAttrs(wId, this.progress.weaponUpgrades?.[wId] ?? 0);
  }

  private getActiveArmorAttrs() {
    const aId = this.progress.customization.armorId;
    return getArmorCombatAttrs(aId, this.progress.armorUpgrades?.[aId] ?? 0);
  }

  private getMomentumTier(): {
    tier: 'steady' | 'rising' | 'unstoppable' | 'legendary';
    label: string;
    dmgMult: number;
    staminaRegenMult: number;
    staggerMult: number;
  } {
    if (this.momentum >= 90) {
      return {
        tier: 'legendary',
        label: 'Legendary Flow',
        dmgMult: 1.2,
        staminaRegenMult: 1.24,
        staggerMult: 1.25,
      };
    }
    if (this.momentum >= 65) {
      return {
        tier: 'unstoppable',
        label: 'Unstoppable',
        dmgMult: 1.13,
        staminaRegenMult: 1.15,
        staggerMult: 1.15,
      };
    }
    if (this.momentum >= 30) {
      return {
        tier: 'rising',
        label: 'Rising',
        dmgMult: 1.07,
        staminaRegenMult: 1.08,
        staggerMult: 1.08,
      };
    }
    return {
      tier: 'steady',
      label: 'Steady',
      dmgMult: 1.0,
      staminaRegenMult: 1.0,
      staggerMult: 1.0,
    };
  }

  private addMomentum(baseGain: number, moveKey: string): void {
    const prevTier = this.getMomentumTier().tier;
    const recentSame = this.recentMoveHistory.filter((k) => k === moveKey).length;
    // Reward tactical variety; sharply diminish spamming the exact same move
    const varietyMult = recentSame === 0 ? 1.28 : recentSame === 1 ? 0.92 : recentSame === 2 ? 0.42 : 0.18;
    if (recentSame === 0) {
      this.varietyStreak = Math.min(20, this.varietyStreak + 1);
      this.trainingVarietyPoints += 1;
    } else if (recentSame >= 2) {
      this.varietyStreak = Math.max(0, this.varietyStreak - 1);
    }
    this.recentMoveHistory.push(moveKey);
    if (this.recentMoveHistory.length > 4) this.recentMoveHistory.shift();

    const style = this.getActiveStyleBonuses();
    const styleBonus = style.id === 'swift_blade' && (moveKey === 'flank' || moveKey === 'counter') ? 1.2 : 1.0;
    const gain = baseGain * varietyMult * styleBonus;
    this.momentum = Math.min(100, this.momentum + gain);
    this.momentumDecayDelay = 4.2;

    const nextTier = this.getMomentumTier().tier;
    if (nextTier === 'legendary' && prevTier !== 'legendary') {
      this.combatCallout = 'LEGENDARY FLOW — MOMENTUM SURGE READY!';
      this.combatCalloutTimer = 2.1;
      this.setTimingFeedback('LEGENDARY FLOW!', 'perfect', 1.9);
      this.audio.playRingChime(6);
      this.callbacks.onCombatMasteryEvent?.({ kind: 'momentum_surge' });
    } else if (nextTier === 'unstoppable' && prevTier !== 'unstoppable' && prevTier !== 'legendary') {
      this.setTimingFeedback('UNSTOPPABLE MOMENTUM!', 'flow', 1.5);
    }
  }

  private spawnDamageNumber(
    wx: number,
    wy: number,
    wz: number,
    value: number,
    kind: FloatingDamageNumber['kind'],
    label?: string
  ): void {
    if (!this.settings.showDamageNumbers) return;
    const rounded = Math.max(1, Math.round(value));
    const jitterX = (Math.random() - 0.5) * 0.7;
    const jitterZ = (Math.random() - 0.5) * 0.7;
    if (this.floatingDamages.length >= 14) {
      this.floatingDamages.shift();
    }
    this.floatingDamages.push({
      id: this.nextDamageNumberId++,
      wx: wx + jitterX,
      wy: wy + 1.5,
      wz: wz + jitterZ,
      value: rounded,
      kind,
      label,
      life: 0,
      maxLife: kind === 'crit' || kind === 'dragon' || kind === 'flank' ? 0.95 : 0.75,
    });
  }

  private endBlock(): void {
    this.isBlocking = false;
    this.parryWindowTimer = 0;
  }

  private queueCombatAction(
    action: NonNullable<EldoriaGameEngine['bufferedAction']>,
    chargeMult = 1.0
  ): void {
    this.bufferedAction = action;
    this.bufferedActionTimer = 0.24;
    this.bufferedChargeMult = chargeMult;
  }

  private requestSwordAttack(heavy: boolean, chargeMult = 1.0): void {
    if (this.isRidingDragon) {
      if (heavy) this.castDragonSpecial();
      else this.castDragonFire();
      return;
    }
    const cost = heavy ? 20 : 10;
    // Smooth dodge-to-attack transition in late dodge roll!
    if (this.dodgeTimer > 0.14) {
      this.queueCombatAction(heavy ? 'heavy' : 'light', chargeMult);
      return;
    }
    if (this.attackCooldown > 0.01) {
      // Queue smoothly during the combo cancel/buffer window — zero dropped inputs!
      this.queueCombatAction(heavy ? 'heavy' : 'light', chargeMult);
      return;
    }
    if (this.stamina < cost) {
      this.setTimingFeedback('LOW STAMINA', 'warn', 1.0);
      return;
    }
    this.performSwordAttack(heavy, chargeMult);
  }

  private requestDodgeRoll(): void {
    if (this.isRidingDragon) {
      this.startDragonBarrelRoll();
      return;
    }
    if (this.isSwimming) return;
    if (this.dodgeCooldown > 0.01 || this.stamina < 16) {
      if (this.dodgeCooldown <= 0.24 && this.stamina >= 16) {
        this.queueCombatAction('dodge');
      }
      return;
    }
    // Dodge-cancel out of sword swing or spell cast recovery!
    if (this.attackTimer > 0 && this.attackTimer < this.attackDuration * 0.62) {
      this.attackTimer = 0;
      this.attackCooldown = 0;
      this.activeSwing = null;
    }
    this.startDodgeRoll();
  }

  private consumeBufferedAction(): void {
    if (!this.bufferedAction || this.bufferedActionTimer <= 0 || this.isRidingDragon) return;
    const act = this.bufferedAction;
    if (act === 'dodge') {
      if (this.dodgeCooldown <= 0 && this.stamina >= 16 && !this.isSwimming) {
        this.bufferedAction = null;
        this.bufferedActionTimer = 0;
        this.startDodgeRoll();
      }
    } else if (act === 'light' || act === 'heavy') {
      const heavy = act === 'heavy';
      const cost = heavy ? 20 : 10;
      if (this.attackCooldown <= 0 && this.dodgeTimer <= 0.12 && this.stamina >= cost) {
        const cm = this.bufferedChargeMult;
        this.bufferedAction = null;
        this.bufferedActionTimer = 0;
        this.performSwordAttack(heavy, cm);
      }
    } else if (act === 'jump') {
      if (!this.isAirborne && this.dodgeTimer <= 0.08) {
        this.bufferedAction = null;
        this.bufferedActionTimer = 0;
        this.playerVelY = 10.8;
        this.isAirborne = true;
      }
    } else if (act === 'finisher') {
      if (this.dodgeTimer <= 0.1) {
        this.bufferedAction = null;
        this.bufferedActionTimer = 0;
        this.executeContextFinisher();
      }
    } else if (act.startsWith('skill')) {
      const slot = Number(act.slice(5));
      if (this.dodgeTimer <= 0.1 && this.skillCooldowns[slot] <= 0) {
        this.bufferedAction = null;
        this.bufferedActionTimer = 0;
        this.castSkill(slot);
      }
    }
  }

  public toggleCameraMode(): CameraViewMode {
    this.camMode = this.camMode === 'third_person' ? 'first_person' : 'third_person';
    this.showToast(
      this.camMode === 'first_person' ? 'First-Person Camera' : 'Third-Person Camera',
      2.0
    );
    return this.camMode;
  }

  public triggerSkillFromUI(slotIndex: number): void {
    this.audio.unlock();
    if (this.isRidingDragon) {
      if (slotIndex === 0) this.castDragonFire();
      if (slotIndex === 1) this.castDragonSpecial();
      if (slotIndex === 2) this.startDragonBarrelRoll();
      if (slotIndex === 3) {
        this.dragonAutoGlide = !this.dragonAutoGlide;
        this.showToast(this.dragonAutoGlide ? 'Sky Glide Cruise ON' : 'Sky Glide Cruise OFF', 1.8);
      }
      return;
    }
    if (this.dodgeTimer > 0.14) {
      this.queueCombatAction(`skill${slotIndex}` as NonNullable<EldoriaGameEngine['bufferedAction']>);
      return;
    }
    this.castSkill(slotIndex);
  }

  private triggerHaptic(pattern: number | number[]): void {
    if (!this.settings.hapticsEnabled) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore browser vibration restrictions
      }
    }
  }

  public bondWithDragon(): void {
    if (this.isRidingDragon) return;
    if (this.playerPos.distanceTo(this.fermixPos) > 12) {
      this.showToast(`Move closer to ${this.getActiveDragonSpecies().name} to bond`, 2.2);
      return;
    }
    this.dragonBondAnimTimer = 1.65;
    this.dragonStamina = this.dragonMaxStamina;
    this.stamina = this.maxStamina;
    this.audio.playRingChime(4);
    this.triggerHaptic([20, 40, 20]);
    this.spawnBurst(this.fermixPos.x, this.fermixPos.y + 2.8, this.fermixPos.z, 0xf5c86b, 16);
    this.showToast(
      `Bonded with ${this.getActiveDragonSpecies().name}! Dragon Trust & Flight Stamina restored.`,
      3.4
    );
    this.callbacks.onBondDragon();
  }

  // --- EXPANSION III & VI: DRAGON CALL, SUMMONING, RECALL & TEAM COMBAT COMMANDS ---
  private getDragonCombatUpgrades() {
    return (
      this.progress.dragonCombatUpgrades ?? {
        flameBreath: 0,
        clawTail: 0,
        aegisWard: 0,
        teamSynergy: 0,
      }
    );
  }

  private addDragonSynergy(baseAmount: number): void {
    const bondLvl = computeDragonBondLevel(this.progress.dragonBondXp ?? 0).level;
    const up = this.getDragonCombatUpgrades();
    const mult = (1 + up.teamSynergy * 0.25) * (bondLvl >= 7 ? 1.2 : 1.0);
    this.dragonSynergy = Math.min(100, this.dragonSynergy + baseAmount * mult);
  }

  private getDragonSummonRestriction(): string | null {
    if (this.isDiving || this.inDeepDiveZone) {
      return 'Surface from deep water to summon dragon';
    }
    for (const lm of LANDMARKS) {
      if (lm.type === 'cave') {
        const d = Math.hypot(this.playerPos.x - lm.pos.x, this.playerPos.z - lm.pos.z);
        if (d < 15) return 'Step outside cave to summon dragon';
      }
    }
    for (const dung of this.secretDungeons.values()) {
      if (dung.id !== 'dungeon_skyborne_citadel') {
        if (this.playerPos.distanceTo(dung.pos) < 13.5) {
          return 'Too enclosed inside dungeon';
        }
      }
    }
    return null;
  }

  public summonDragonToSide(): void {
    this.audio.unlock();
    const sp = this.getActiveDragonSpecies();
    if (this.isRidingDragon) {
      this.dismountDragon();
      return;
    }
    const restriction = this.getDragonSummonRestriction();
    if (restriction) {
      this.triggerHaptic(18);
      this.showToast(`Dragon Call blocked: ${restriction}`, 2.4);
      return;
    }
    if (this.dragonSummonAnimTimer > 0) {
      this.showToast(`${sp.name} is already swooping down!`, 1.4);
      return;
    }
    if (this.dragonSummonCooldown > 0) {
      this.showToast(`Dragon Call recharging (${this.dragonSummonCooldown.toFixed(1)}s)`, 1.6);
      return;
    }

    const bondLvl = computeDragonBondLevel(this.progress.dragonBondXp ?? 0).level;
    const up = this.getDragonCombatUpgrades();
    const landingX = this.playerPos.x - Math.sin(this.playerYaw) * 6.5 + Math.cos(this.playerYaw) * 2.5;
    const landingZ = this.playerPos.z - Math.cos(this.playerYaw) * 6.5 - Math.sin(this.playerYaw) * 2.5;
    const landingY = groundHeightAt(landingX, landingZ);

    this.dragonSummonStartPos.set(
      landingX - Math.sin(this.playerYaw) * 26 - Math.cos(this.playerYaw) * 14,
      landingY + 34,
      landingZ - Math.cos(this.playerYaw) * 26 + Math.sin(this.playerYaw) * 14
    );
    this.dragonSummonTargetPos.set(landingX, landingY, landingZ);
    this.fermixPos.copy(this.dragonSummonStartPos);
    this.fermixYaw = Math.atan2(
      landingX - this.dragonSummonStartPos.x,
      landingZ - this.dragonSummonStartPos.z
    );
    this.dragonSummonAnimTimer = 1.25;
    this.dragonRecallAnimTimer = 0;
    this.summonCamPullTimer = 1.45;
    this.dragonSummonCooldown = Math.max(3.2, 8.0 - (bondLvl >= 3 ? 1.5 : 0) - up.teamSynergy * 1.1);
    this.dragonSummoned = true;
    if (this.dragonCommandMode !== 'defend') {
      this.dragonCommandMode = 'follow';
    }

    this.audio.playDragonRoar();
    this.audio.playDragonWingbeat(true);
    this.screenShake = 0.24;
    this.triggerHaptic([24, 30, 36]);
    this.spawnShockwave(landingX, landingY + 0.35, landingZ, sp.fireColor, 10);
    this.spawnBurst(landingX, landingY + 1.8, landingZ, sp.fireColor, 18);
    this.combatCallout = `DRAGON CALL · ${sp.name.toUpperCase()} INBOUND!`;
    this.combatCalloutTimer = 1.8;
    this.showToast(`Dragon Call! ${sp.name} descends from the skies to fight beside you!`, 2.8);
  }

  public recallDragon(): void {
    this.audio.unlock();
    const sp = this.getActiveDragonSpecies();
    if (this.isRidingDragon) {
      this.dismountDragon();
    }
    this.dragonRecallAnimTimer = 1.1;
    this.dragonCommandMode = 'patrol';
    this.audio.playDragonWingbeat(true);
    this.spawnBurst(this.fermixPos.x, this.fermixPos.y + 2, this.fermixPos.z, sp.fireColor, 12);
    this.showToast(`${sp.name} ascends to high sky patrol`, 2.2);
  }

  public issueDragonCommand(cmd: DragonActionCommand): void {
    this.audio.unlock();
    const sp = this.getActiveDragonSpecies();
    const up = this.getDragonCombatUpgrades();
    const bondLvl = computeDragonBondLevel(this.progress.dragonBondXp ?? 0).level;
    const ascendedBond = computeAscendedDragonBond(this.progress.dragonBondXp ?? 0);
    const unlockedAsc = this.progress.unlockedAscendedDragonAbilities ?? [];
    const hasSync = unlockedAsc.includes('flamebound_sync');
    const synergyCdScale = Math.max(0.64, 1 - up.teamSynergy * 0.06);

    // Expansion XII — Ascended Fermix Mastery Abilities
    if (cmd === 'inferno_wing_guard') {
      if (!unlockedAsc.includes('inferno_wing_guard')) {
        this.showToast('Unlock Inferno Wing Guard in the Elder Dragons Mastery panel first!', 2.5);
        return;
      }
      if (this.infernoWingGuardCd > 0) {
        this.showToast(`Inferno Wing Guard recharging (${this.infernoWingGuardCd.toFixed(1)}s)`, 1.6);
        return;
      }
      const extraWard =
        ascendedBond.bonusWardSec +
        (this.progress.armorEternalImprints?.[this.progress.customization.armorId] === 'imprint_drakemoor_twinflame'
          ? 1.5
          : 0);
      this.infernoWingGuardTimer = 7.0 + extraWard;
      this.dragonShieldTimer = Math.max(this.dragonShieldTimer, this.infernoWingGuardTimer);
      this.infernoWingGuardCd = Math.max(11, 16 * synergyCdScale);
      this.dragonRoarAnimTimer = 0.85;
      this.audio.playMagicCast('aether');
      this.audio.playDragonRoar();
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0xf97316, 10.5);
      this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.4, this.playerPos.z, 0xf5b942, 16);
      for (const e of this.enemies) {
        if (!e.alive || e.pos.distanceTo(this.playerPos) > 10.5) continue;
        this.damageEnemy(e, 34 + ascendedBond.ascendedTier * 8, false, false, 'dragon');
        e.stunTimer = Math.max(e.stunTimer, 1.4);
      }
      this.addDragonSynergy(hasSync ? 20 : 14);
      this.combatCallout = 'INFERNO WING GUARD!';
      this.combatCalloutTimer = 2.2;
      this.fermixBehaviorLabel = 'Inferno Wing Guard';
      this.callbacks.onCombatMasteryEvent?.({ kind: 'ascended_dragon_assist' });
      this.showToast(`${sp.name} weaves an Inferno Wing Guard (-42% damage & scorch reflection)!`, 2.8);
      return;
    }

    if (cmd === 'celestial_flame_dive') {
      if (!unlockedAsc.includes('celestial_flame_dive')) {
        this.showToast('Unlock Celestial Flame Dive in the Elder Dragons Mastery panel first!', 2.5);
        return;
      }
      if (this.celestialDiveCd > 0) {
        this.showToast(`Celestial Flame Dive recharging (${this.celestialDiveCd.toFixed(1)}s)`, 1.6);
        return;
      }
      const target = this.findPriorityTarget(this.playerPos, 48);
      const impact = target
        ? target.pos.clone()
        : this.playerPos
            .clone()
            .add(new THREE.Vector3(Math.sin(this.playerYaw) * 10, 0, Math.cos(this.playerYaw) * 10));
      impact.y = groundHeightAt(impact.x, impact.z);
      this.celestialDiveCd = Math.max(12, 18 * synergyCdScale);
      this.dragonRoarAnimTimer = 1.25;
      this.screenShake = 0.44;
      this.cameraFovPunch = 5.5;
      this.audio.playDragonRoar();
      this.audio.playDragonFire();
      this.triggerHaptic([30, 35, 45]);
      this.spawnShockwave(impact.x, impact.y + 0.5, impact.z, 0xfde047, 16.5);
      this.spawnShockwave(impact.x, impact.y + 0.7, impact.z, 0xf97316, 12.0);
      this.spawnBurst(impact.x, impact.y + 2.2, impact.z, 0xfde047, 24);
      const diveDmg =
        (95 + up.flameBreath * 16 + ascendedBond.ascendedTier * 14) * (hasSync ? 1.28 : 1.0);
      let hits = 0;
      for (const e of this.enemies) {
        if (!e.alive || e.pos.distanceTo(impact) > 15.5) continue;
        e.blockingTimer = 0;
        e.stunTimer = Math.max(e.stunTimer, 2.4);
        this.damageEnemy(e, diveDmg, true, false, 'dragon');
        hits++;
      }
      this.addDragonSynergy(hasSync ? 26 : 18);
      this.combatCallout = 'CELESTIAL FLAME DIVE!';
      this.combatCalloutTimer = 2.4;
      this.fermixBehaviorLabel = 'Celestial Dive';
      this.callbacks.onCombatMasteryEvent?.({ kind: 'ascended_dragon_assist' });
      if (this.activeTrainingState?.def.id === 'drill_spell_sword_sync') {
        this.advanceTrainingDrill(1);
      }
      this.showToast(
        `${sp.name} executes Celestial Flame Dive (${hits} foe${hits === 1 ? '' : 's'} shattered)!`,
        2.9
      );
      return;
    }

    if (cmd === 'elder_dragon_roar') {
      if (!unlockedAsc.includes('elder_dragon_roar')) {
        this.showToast('Unlock Elder Dragon Roar in the Elder Dragons Mastery panel first!', 2.5);
        return;
      }
      if (this.elderRoarCd > 0) {
        this.showToast(`Elder Dragon Roar recharging (${this.elderRoarCd.toFixed(1)}s)`, 1.6);
        return;
      }
      this.elderRoarCd = Math.max(13, 20 * synergyCdScale);
      this.dragonRoarAnimTimer = 1.4;
      this.screenShake = 0.36;
      this.audio.playDragonRoar();
      this.triggerHaptic([26, 40, 26]);
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0xfde047, 19);
      let staggered = 0;
      for (const e of this.enemies) {
        if (!e.alive || e.pos.distanceTo(this.playerPos) > 19.5) continue;
        e.blockingTimer = 0;
        e.hornTelegraph = 0;
        e.telegraphTimer = 0;
        e.stunTimer = Math.max(e.stunTimer, e.isBoss ? 2.4 : 3.2);
        this.damageEnemy(e, 28 + ascendedBond.ascendedTier * 7, false, false, 'dragon');
        staggered++;
      }
      this.addDragonSynergy(hasSync ? 22 : 14);
      this.combatCallout = 'ELDER DRAGON ROAR!';
      this.combatCalloutTimer = 2.4;
      this.fermixBehaviorLabel = 'Elder Roar';
      this.callbacks.onCombatMasteryEvent?.({ kind: 'ascended_dragon_assist' });
      this.showToast(
        `${sp.name} unleashes Elder Dragon Roar — ${staggered} foe${staggered === 1 ? '' : 's'} staggered & rallies broken!`,
        3.0
      );
      return;
    }

    if (cmd === 'twin_flame_pursuit') {
      if (!unlockedAsc.includes('twin_flame_pursuit')) {
        this.showToast('Unlock Twin-Flame Pursuit in the Elder Dragons Mastery panel first!', 2.4);
        return;
      }
      const target = this.findPriorityTarget(this.playerPos, 30);
      if (!target) {
        this.showToast('No enemy in range for Twin-Flame Pursuit!', 1.6);
        return;
      }
      this.twinFlamePursuitCd = 7.0;
      const dmg = (62 + up.clawTail * 12 + ascendedBond.ascendedTier * 10) * (hasSync ? 1.28 : 1.0);
      this.audio.playDragonFire();
      this.spawnShockwave(target.pos.x, target.pos.y + 0.4, target.pos.z, 0xfb923c, 7.5);
      this.damageEnemy(target, dmg, true, false, 'dragon');
      this.addDragonSynergy(12);
      this.combatCallout = 'TWIN-FLAME PURSUIT!';
      this.combatCalloutTimer = 1.9;
      this.callbacks.onCombatMasteryEvent?.({ kind: 'ascended_dragon_assist' });
      return;
    }

    // Expansion XV — Six Tactical Fermix Commands (Ancient Guardian's Legacy)
    if (cmd === 'defend_location') {
      this.dragonCommandMode = 'defend';
      this.dragonShieldTimer = Math.max(this.dragonShieldTimer, 6.5);
      this.audio.playDragonVocalization('warcry');
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0x38bdf8, 11.5);
      for (const e of this.enemies) {
        if (!e.alive || e.pos.distanceTo(this.playerPos) > 11.5) continue;
        e.stunTimer = Math.max(e.stunTimer, 1.5);
        this.damageEnemy(e, 34 + up.aegisWard * 8, false, false, 'dragon');
      }
      this.fermixBehaviorLabel = 'Defending Location';
      if (this.activeTrialState) {
        this.activeTrialState.championDragonAssists = (this.activeTrialState.championDragonAssists ?? 0) + 1;
      }
      this.showToast(`${sp.name} anchors and defends your position with an Ember Bulwark!`, 2.6);
      return;
    }

    if (cmd === 'distract_enemy') {
      const target = this.findPriorityTarget(this.playerPos, 38);
      this.dragonCommandMode = 'focus';
      this.audio.playDragonVocalization('warcry');
      if (target) {
        this.dragonFocusEnemyId = target.id;
        target.blockingTimer = 0;
        target.stunTimer = Math.max(target.stunTimer, 2.0);
        this.spawnShockwave(target.pos.x, target.pos.y + 0.5, target.pos.z, 0xf59e0b, 8.0);
        this.damageEnemy(target, 38 + up.clawTail * 9, false, false, 'dragon');
        this.combatCallout = 'FLANK EXPOSED!';
        this.combatCalloutTimer = 1.8;
      }
      this.fermixBehaviorLabel = 'Distracting Threat';
      if (this.activeTrialState) {
        this.activeTrialState.championDragonAssists = (this.activeTrialState.championDragonAssists ?? 0) + 1;
      }
      this.showToast(`${sp.name} swoops in to distract ${target?.name ?? 'nearby foes'} and open their flank!`, 2.6);
      return;
    }

    if (cmd === 'assist_objective') {
      this.audio.playDragonVocalization('chime');
      let assisted = false;
      // Assist nearby ancient puzzles or active raid structures
      for (const pz of this.ancientPuzzleMeshes.values()) {
        if (!pz.solved && pz.pos.distanceTo(this.playerPos) < 28) {
          pz.solved = true;
          (pz.core.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.8;
          this.spawnShockwave(pz.pos.x, pz.pos.y + 0.6, pz.pos.z, 0x2dd4bf, 12);
          this.callbacks.onSolveAncientPuzzle?.(pz.id, pz.label, pz.rewardXp, pz.rewardGold);
          this.showToast(`${sp.name} channels dragonfire into ${pz.label}!`, 3.2);
          assisted = true;
          break;
        }
      }
      if (!assisted && this.activeTrialState?.raidStructures) {
        const rs = this.activeTrialState.raidStructures.find((s) => !s.cleared);
        if (rs) {
          rs.cleared = true;
          rs.group.scale.y = 0.22;
          this.spawnShockwave(rs.pos.x, rs.pos.y + 0.8, rs.pos.z, 0x2dd4bf, 13);
          this.showToast(`${sp.name} shatters an active Raid Structure!`, 3.0);
          assisted = true;
        }
      }
      if (!assisted) {
        this.addDragonSynergy(16);
        this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.8, this.playerPos.z, 0x2dd4bf, 16);
        this.showToast(`${sp.name} scans the objective area (+16% Synergy)!`, 2.4);
      }
      this.fermixBehaviorLabel = 'Assisting Objective';
      if (this.activeTrialState) {
        this.activeTrialState.championDragonAssists = (this.activeTrialState.championDragonAssists ?? 0) + 1;
      }
      return;
    }

    if (cmd === 'hold_aerial') {
      this.dragonCommandMode = 'patrol';
      this.audio.playDragonWingbeat(true);
      this.audio.playDragonFire();
      let hits = 0;
      for (const e of this.enemies) {
        if (!e.alive || e.pos.distanceTo(this.playerPos) > 26) continue;
        this.damageEnemy(e, 44 + up.flameBreath * 10, false, false, 'dragon');
        hits++;
      }
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 4.5, this.playerPos.z, 0xc084fc, 15);
      this.fermixBehaviorLabel = 'Aerial Overwatch';
      if (this.activeTrialState) {
        this.activeTrialState.championDragonAssists = (this.activeTrialState.championDragonAssists ?? 0) + 1;
      }
      this.showToast(`${sp.name} holds aerial overwatch — suppressing ${hits} threat${hits === 1 ? '' : 's'}!`, 2.6);
      return;
    }

    if (cmd === 'coop_strike') {
      const target = this.findPriorityTarget(this.playerPos, 32);
      const impact = target ? target.pos.clone() : this.playerPos.clone();
      this.audio.playDragonRoar();
      this.audio.playDragonFire();
      this.screenShake = 0.34;
      this.cameraFovPunch = 4.5;
      this.spawnShockwave(impact.x, impact.y + 0.5, impact.z, 0xf97316, 14.5);
      this.spawnBurst(impact.x, impact.y + 1.8, impact.z, 0xfde047, 22);
      let hits = 0;
      const dmg = 82 + up.flameBreath * 12 + up.teamSynergy * 10;
      for (const e of this.enemies) {
        if (!e.alive || e.pos.distanceTo(impact) > 13.5) continue;
        e.blockingTimer = 0;
        e.stunTimer = Math.max(e.stunTimer, 2.2);
        this.damageEnemy(e, dmg, true, false, 'dragon');
        hits++;
      }
      this.addDragonSynergy(20);
      this.combatCallout = 'TWIN-FLAME CO-OP STRIKE!';
      this.combatCalloutTimer = 2.2;
      this.fermixBehaviorLabel = 'Co-op Strike';
      if (this.activeTrialState) {
        this.activeTrialState.championDragonAssists = (this.activeTrialState.championDragonAssists ?? 0) + 1;
      }
      this.callbacks.onCombatRecordEvent?.('team_finisher');
      this.showToast(`Synchronized Co-op Strike with ${sp.name} (${hits} hit${hits === 1 ? '' : 's'})!`, 2.8);
      return;
    }

    if (cmd === 'summon' || cmd === 'return') {
      this.dragonFocusEnemyId = null;
      this.summonDragonToSide();
      return;
    }
    if (cmd === 'recall') {
      this.dragonFocusEnemyId = null;
      this.recallDragon();
      return;
    }
    if (cmd === 'follow' || cmd === 'stay' || cmd === 'patrol' || cmd === 'defend') {
      this.dragonCommandMode = cmd;
      this.dragonFocusEnemyId = null;
      this.audio.playRingChime(cmd === 'defend' ? 5 : cmd === 'follow' ? 2 : cmd === 'patrol' ? 4 : 1);
      this.showToast(
        cmd === 'defend'
          ? `${sp.name} guards your flank closely — intercepts attackers & shields Jacky`
          : cmd === 'follow'
          ? `${sp.name} will follow & fight beside you`
          : cmd === 'patrol'
          ? `${sp.name} rises to patrol the sky nearby`
          : `${sp.name} will wait safely at this location`,
        2.8
      );
      return;
    }
    if (cmd === 'hold_position') {
      this.dragonCommandMode = 'hold';
      this.dragonFocusEnemyId = null;
      this.dragonHoldPos.copy(this.fermixPos);
      this.audio.playRingChime(3);
      this.spawnShockwave(this.dragonHoldPos.x, this.dragonHoldPos.y + 0.35, this.dragonHoldPos.z, 0xf59e0b, 7.5);
      this.combatCallout = `${sp.name.toUpperCase()} HOLDING LINE!`;
      this.combatCalloutTimer = 1.8;
      this.showToast(`${sp.name} locks down this position and blasts any foe who approaches!`, 2.6);
      return;
    }
    if (cmd === 'focus_target') {
      if (this.dragonFocusCd > 0) {
        this.showToast(`Focus Target recharging (${this.dragonFocusCd.toFixed(1)}s)`, 1.5);
        return;
      }
      // Prioritize locked target, then commander / siege / boss, then nearest foe
      let target =
        this.enemies.find((e) => e.id === this.lockedEnemyId && e.alive && e.pos.distanceTo(this.playerPos) <= 60) ??
        null;
      if (!target) {
        let bestScore = -1e9;
        for (const e of this.enemies) {
          if (!e.alive) continue;
          const d = e.pos.distanceTo(this.playerPos);
          if (d > 58) continue;
          const priority =
            (e.enemyRole === 'commander' ? 45 : 0) +
            (e.isBoss ? 40 : 0) +
            (e.isSiegeEngine ? 36 : 0) +
            (e.enemyRole === 'dragon_hunter' ? 24 : 0) -
            d;
          if (priority > bestScore) {
            bestScore = priority;
            target = e;
          }
        }
      }
      if (!target) {
        this.showToast('No enemy in range for Fermix to focus!', 1.8);
        return;
      }
      this.dragonFocusEnemyId = target.id;
      this.dragonCommandMode = 'focus';
      this.dragonFocusCd = Math.max(3.5, 6.0 * synergyCdScale);
      this.dragonRoarAnimTimer = 0.9;
      this.audio.playDragonRoar();
      this.spawnShockwave(target.pos.x, target.pos.y + 0.4, target.pos.z, sp.fireColor, 6.5);
      // Immediate shield-breaker & stagger strike at Rank 4+ Claw & Tail!
      if (target.pos.distanceTo(this.fermixPos) < 28) {
        const focusDmg = (34 + up.clawTail * 10) * (target.isSiegeEngine && up.flameBreath >= 5 ? 1.35 : 1.0);
        if (up.clawTail >= 4) {
          target.blockingTimer = 0;
          target.hornTelegraph = 0;
        }
        this.damageEnemy(target, focusDmg, true, true, 'dragon');
        this.addDragonSynergy(10);
      }
      if (this.activeTrainingState?.def.id === 'drill_dragon') {
        this.advanceTrainingDrill(1);
      }
      this.combatCallout = `FOCUS TARGET: ${target.name.toUpperCase()}!`;
      this.combatCalloutTimer = 2.0;
      this.showToast(`${sp.name} locks onto ${target.name} with relentless focus!`, 2.6);
      return;
    }
    if (cmd === 'protect_ally') {
      this.dragonCommandMode = 'protect_ally';
      this.dragonFocusEnemyId = null;
      this.audio.playRingChime(5);
      const ally = this.battlefieldAllies.find((a) => a.hp > 0);
      const protectPos = ally ? ally.pos : this.zevurikaPos;
      const protectName = ally ? ally.name : 'Zevurika Valerienne';
      this.spawnShockwave(protectPos.x, protectPos.y + 0.4, protectPos.z, 0x38bdf8, 8.5);
      // Knockback foes threatening the ally and restore ally vitality at Aegis Ward Rank 5
      for (const e of this.enemies) {
        if (!e.alive || e.isFlying) continue;
        if (e.pos.distanceTo(protectPos) < 12) {
          const push = _v1.subVectors(e.pos, protectPos).setY(0).normalize();
          e.pos.addScaledVector(push, 4.5);
          e.pos.y = groundHeightAt(e.pos.x, e.pos.z);
          e.stunTimer = Math.max(e.stunTimer, 1.8);
        }
      }
      if (ally && up.aegisWard >= 5) {
        ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(ally.maxHp * 0.35));
      }
      this.combatCallout = `PROTECTING ${protectName.toUpperCase()}!`;
      this.combatCalloutTimer = 2.0;
      this.showToast(`${sp.name} sweeps to guard ${protectName} and repel attackers!`, 2.6);
      return;
    }
    if (cmd === 'aerial_support') {
      if (this.dragonAerialSupportCd > 0) {
        this.showToast(`Aerial Support recharging (${this.dragonAerialSupportCd.toFixed(1)}s)`, 1.6);
        return;
      }
      const restriction = this.getDragonSummonRestriction();
      if (restriction) {
        this.showToast(`Aerial Support unavailable: ${restriction}`, 2.4);
        return;
      }
      const target = this.findPriorityTarget(this.playerPos, 54);
      const strikePoint = target
        ? target.pos.clone()
        : this.playerPos.clone().add(new THREE.Vector3(Math.sin(this.playerYaw) * 14, 0, Math.cos(this.playerYaw) * 14));
      this.dragonAerialSupportCd = Math.max(9.5, 16.0 * synergyCdScale);
      this.dragonAerialRunTimer = 2.2;
      this.dragonAerialBombAccum = 0.05;
      this.dragonAerialRunTarget.copy(strikePoint);
      this.dragonRoarAnimTimer = 1.4;
      this.audio.playDragonRoar();
      this.audio.playDragonFire();
      this.screenShake = 0.32;
      this.triggerHaptic([24, 30, 36]);
      this.callbacks.onCombatRecordEvent?.('aerial_support');
      if (this.activeTrainingState?.def.id === 'drill_dragon') {
        this.advanceTrainingDrill(1);
      }
      this.combatCallout = up.flameBreath >= 5 ? 'TWIN METEOR AERIAL STRIKE!' : 'AERIAL DRAGON SUPPORT!';
      this.combatCalloutTimer = 2.4;
      this.showToast(
        `${sp.name} climbs high for a scorching Aerial Support run across the battlefield!`,
        2.8
      );
      return;
    }
    if (cmd === 'sky_watch') {
      if (this.dragonSkyWatchCd > 0) {
        this.showToast(`Sky Watch scouting recharging (${this.dragonSkyWatchCd.toFixed(1)}s)`, 1.5);
        return;
      }
      this.dragonSkyWatchCd = Math.max(8.0, 12.0 * synergyCdScale);
      if (!this.isRidingDragon) {
        this.dragonCommandMode = 'patrol';
      }
      this.audio.playDragonRoar();
      this.audio.playRingChime(6);
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0x38bdf8, 18);
      let enemiesCount = 0;
      let commandersCount = 0;
      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (e.pos.distanceTo(this.playerPos) <= 135) {
          enemiesCount++;
          if (e.enemyRole === 'commander' || e.isBoss || e.isSiegeEngine) commandersCount++;
        }
      }
      let hazardsCount = 0;
      for (const h of this.combatHazards) {
        if (h.active && h.pos.distanceTo(this.playerPos) <= 95) hazardsCount++;
      }
      let nearestPoi = 'Open Wilds';
      let bestPoiDist = 180;
      for (const lm of LANDMARKS) {
        const d = Math.hypot(this.playerPos.x - lm.pos.x, this.playerPos.z - lm.pos.z);
        if (d < bestPoiDist) {
          bestPoiDist = d;
          nearestPoi = `${lm.name} (${Math.round(d)}m)`;
        }
      }
      this.skyWatchReport = {
        summary:
          commandersCount > 0
            ? `${sp.name} spots ${commandersCount} high-value threat${commandersCount === 1 ? '' : 's'} & ${hazardsCount} tactical hazard${hazardsCount === 1 ? '' : 's'} nearby.`
            : `${sp.name} surveys ${enemiesCount} hostile${enemiesCount === 1 ? '' : 's'} across the valley.`,
        enemiesCount,
        commandersCount,
        hazardsCount,
        pointsOfInterest: nearestPoi,
      };
      this.skyWatchReportTimer = 7.5;
      this.combatCallout = 'SKY WATCH RECON ACTIVE!';
      this.combatCalloutTimer = 2.0;
      this.showToast(`${sp.name} sweeps the skies — Minimap radar & threat intel boosted!`, 2.8);
      return;
    }
    if (cmd === 'co_op_launch') {
      if (this.isRidingDragon) {
        this.fermixPos.y += 6.5;
        this.audio.playDragonWingbeat(true);
        this.spawnShockwave(this.fermixPos.x, this.fermixPos.y - 1.5, this.fermixPos.z, sp.fireColor, 9);
        this.showToast(`${sp.name} surges upward on a thermal co-op draft!`, 2.2);
        return;
      }
      this.playerVelY = 16.2;
      this.isAirborne = true;
      this.audio.playDragonWingbeat(true);
      this.audio.playRingChime(5);
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.3, this.playerPos.z, sp.fireColor, 8.5);
      this.combatCallout = 'FERMIX CO-OP SKY LAUNCH!';
      this.combatCalloutTimer = 2.0;
      if (this.activeTrialState?.mode === 'grandmaster_exam') {
        this.activeTrialState.gmDragonAssistCount = (this.activeTrialState.gmDragonAssistCount ?? 0) + 1;
      }
      this.showToast(`${sp.name} sweeps beneath you — strike mid-air or plunge with Heavy Attack!`, 2.6);
      return;
    }
    if (cmd === 'ember_beacon') {
      this.audio.playDragonRoar();
      this.audio.playRingChime(4);
      let bestLabel = 'All nearby Eternal Frontier secrets discovered!';
      let bestDist = Infinity;
      let bestPos: THREE.Vector3 | null = null;
      for (const fm of this.frontierMechanismMeshes.values()) {
        if (fm.activated) continue;
        const d = this.playerPos.distanceTo(fm.pos);
        if (d < bestDist) {
          bestDist = d;
          bestLabel = `Frontier Mechanism: ${fm.label} (${Math.round(d)}m)`;
          bestPos = fm.pos;
        }
      }
      for (const ft of this.frontierTreasureMeshes.values()) {
        if (ft.collected) continue;
        const d = this.playerPos.distanceTo(ft.pos);
        if (d < bestDist) {
          bestDist = d;
          bestLabel = `Hidden Treasure: ${ft.def.name} (${Math.round(d)}m)`;
          bestPos = ft.pos;
        }
      }
      if (bestPos) {
        this.spawnShockwave(bestPos.x, bestPos.y + 0.8, bestPos.z, 0xfde047, 14);
        this.spawnBurst(bestPos.x, bestPos.y + 2.2, bestPos.z, 0xf5b942, 18);
      } else {
        this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0xf5b942, 12);
      }
      this.livingWorldCallout = `${sp.name} Ember Beacon · ${bestLabel}`;
      this.livingWorldCalloutTimer = 6.5;
      this.showToast(`${sp.name} illuminates a path — ${bestLabel}`, 3.8);
      return;
    }
    if (cmd === 'guardian_perch') {
      if (this.isRidingDragon) {
        this.dismountDragon();
      }
      this.dragonCommandMode = 'stay';
      this.fermixBehaviorLabel = 'Warm Hearth Rest';
      const targetPos = this.adventurerCampObj && this.playerPos.distanceTo(this.adventurerCampObj.pos) < 35
        ? new THREE.Vector3(this.adventurerCampObj.pos.x + 0.2, groundHeightAt(this.adventurerCampObj.pos.x, this.adventurerCampObj.pos.z - 5.5), this.adventurerCampObj.pos.z - 5.5)
        : new THREE.Vector3(this.playerPos.x + 5.2, groundHeightAt(this.playerPos.x + 5.2, this.playerPos.z + 3.2), this.playerPos.z + 3.2);
      this.fermixPos.copy(targetPos);
      this.fermix.root.position.copy(this.fermixPos);
      this.audio.playDragonVocalization('purr');
      this.spawnBurst(this.fermixPos.x, this.fermixPos.y + 2.0, this.fermixPos.z, 0xf5b942, 16);
      this.showToast(`${sp.name} folds his wings gently beside you, humming with warm flame.`, 3.0);
      return;
    }
    // Expansion XIV — Fermix Legendary Guardian Tactical Commands
    if (cmd === 'taunt_aggro') {
      this.audio.playDragonVocalization('warcry');
      this.fermixBehaviorLabel = 'Guardian Taunt';
      let pulled = 0;
      const pool = [...this.enemies, ...this.trialEnemies];
      for (const foe of pool) {
        if (!foe.alive || foe.pos.distanceTo(this.playerPos) > 42) continue;
        foe.stunTimer = Math.max(foe.stunTimer, 1.3);
        foe.blockingTimer = 0;
        pulled++;
      }
      this.spawnShockwave(this.fermixPos.x, this.fermixPos.y + 1.0, this.fermixPos.z, 0xf97316, 15);
      if (this.activeTrialState?.mode === 'world_raid') {
        this.activeTrialState.raidFermixAssist = `${sp.name} draws Boss Aggro!`;
      }
      if (this.activeTrialState?.mode === 'champion_trial') {
        this.activeTrialState.championDragonAssists = (this.activeTrialState.championDragonAssists ?? 0) + 1;
      }
      this.combatCallout = `${sp.name.toUpperCase()} DRAWS ENEMY AGGRO!`;
      this.combatCalloutTimer = 2.4;
      this.showToast(`${sp.name} roars to pull ${pulled} threat${pulled === 1 ? '' : 's'} away from Jacky!`, 2.8);
      return;
    }
    if (cmd === 'guard_objective') {
      this.audio.playDragonVocalization('chime');
      this.fermixBehaviorLabel = 'Objective Shield';
      this.dragonShieldTimer = Math.max(this.dragonShieldTimer, 7.0);
      if (this.activeTrialState?.mode === 'world_raid') {
        this.activeTrialState.raidSealIntegrity = Math.min(100, (this.activeTrialState.raidSealIntegrity ?? 100) + 22);
        this.activeTrialState.raidFermixAssist = `${sp.name} fortifying Raid Seals (+22%)`;
      }
      if (this.activeTrialState?.mode === 'champion_trial') {
        this.activeTrialState.championDragonAssists = (this.activeTrialState.championDragonAssists ?? 0) + 1;
      }
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0x38bdf8, 12);
      this.showToast(`${sp.name} spreads an Aegis Flame Ward over your position & seals!`, 2.8);
      return;
    }
    if (cmd === 'mechanism_assist') {
      this.audio.playDragonVocalization('warcry');
      this.fermixBehaviorLabel = 'Flame Mechanism Assist';
      let triggered = false;
      if (this.activeTrialState?.mode === 'world_raid' && this.activeTrialState.raidStructures) {
        const nextStruct = this.activeTrialState.raidStructures.find((s) => !s.cleared);
        if (nextStruct) {
          nextStruct.cleared = true;
          nextStruct.group.scale.y = 0.2;
          (nextStruct.orb.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.15;
          this.spawnShockwave(nextStruct.pos.x, nextStruct.pos.y + 1.0, nextStruct.pos.z, 0xfde047, 13);
          this.activeTrialState.raidFermixAssist = `${sp.name} shattered a Raid Structure!`;
          triggered = true;
        }
      }
      if (!triggered) {
        for (const pz of this.infinitePuzzleMeshes.values()) {
          if (!pz.solved && pz.pos.distanceTo(this.playerPos) < 38) {
            pz.solved = true;
            (pz.core.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.8;
            this.spawnShockwave(pz.pos.x, pz.pos.y + 0.6, pz.pos.z, 0xf59e0b, 11);
            this.audio.playQuestComplete();
            this.callbacks.onSolveInfinitePuzzle?.(pz.id, pz.label, pz.rewardXp, pz.rewardGold);
            this.showToast(`${sp.name} ignited ${pz.label}! (+${pz.rewardXp} XP · +${pz.rewardGold} Gold)`, 4.0);
            triggered = true;
            break;
          }
        }
      }
      if (!triggered) {
        this.spawnBurst(this.fermixPos.x, this.fermixPos.y + 2.2, this.fermixPos.z, sp.fireColor, 18);
        this.showToast(`${sp.name} stands ready to shatter Raid Structures or Frontier Puzzles nearby!`, 2.6);
      } else if (this.activeTrialState?.mode === 'champion_trial') {
        this.activeTrialState.championDragonAssists = (this.activeTrialState.championDragonAssists ?? 0) + 1;
      }
      return;
    }
    if (cmd === 'roar') {
      if (this.dragonRoarCd > 0) {
        this.showToast(`Sovereign Roar recharging (${this.dragonRoarCd.toFixed(1)}s)`, 1.5);
        return;
      }
      this.dragonRoarCd = Math.max(5.5, 9.0 * synergyCdScale);
      this.dragonRoarAnimTimer = 1.4;
      this.audio.playDragonRoar();
      this.screenShake = 0.28;
      this.triggerHaptic([24, 30, 24]);
      const roarRadius = 19 + up.aegisWard * 3;
      this.spawnShockwave(this.fermixPos.x, this.fermixPos.y + 0.6, this.fermixPos.z, sp.fireColor, roarRadius * 0.72);
      let staggeredCount = 0;
      let interruptedSpecial = false;
      for (const e of this.enemies) {
        if (e.alive && e.pos.distanceTo(this.fermixPos) < roarRadius) {
          const wasBossTelegraph = e.isBoss && e.telegraphTimer > 0;
          const wasHorn = (e.hornTelegraph ?? 0) > 0;
          e.telegraphTimer = 0;
          e.hornTelegraph = 0;
          if (wasHorn && this.activeWarState) {
            this.activeWarState.hornInterrupted = true;
            e.hornCalled = true;
          }
          if (up.aegisWard >= 5 || e.enemyRole !== 'shieldbearer') {
            e.blockingTimer = 0;
          } else {
            e.blockingTimer = Math.min(e.blockingTimer, 0.3);
          }
          e.stunTimer = Math.max(e.stunTimer, wasBossTelegraph || wasHorn ? 3.4 : 2.3 + up.aegisWard * 0.35);
          if (wasBossTelegraph || wasHorn) interruptedSpecial = true;
          staggeredCount++;
        }
      }
      if (staggeredCount > 0) this.addDragonSynergy(12);
      if (this.activeTrainingState?.def.id === 'drill_dragon') {
        this.advanceTrainingDrill(1);
      }
      if (interruptedSpecial) {
        this.combatCallout = 'DRAGON INTERRUPT! COMMAND BROKEN!';
        this.combatCalloutTimer = 2.4;
        this.audio.playStaggerBell();
      }
      this.showToast(
        interruptedSpecial
          ? `${sp.name}’s Sovereign Roar shattered the enemy command! Strike now!`
          : staggeredCount > 0
          ? `${sp.name} unleashes a Sovereign Roar — staggered ${staggeredCount} foes!`
          : `${sp.name} unleashes an echoing Dragon Roar across the valley!`,
        2.6
      );
      return;
    }
    if (cmd === 'shield') {
      if (this.dragonShieldCd > 0) {
        this.showToast(`Aegis Flame Ward recharging (${this.dragonShieldCd.toFixed(1)}s)`, 1.6);
        return;
      }
      this.dragonShieldTimer = 6.5 + up.aegisWard * 1.8 + (bondLvl >= 8 ? 1.5 : 0);
      this.dragonShieldCd = Math.max(7.5, (13.0 - up.aegisWard * 1.0) * synergyCdScale);
      this.dragonRoarAnimTimer = 0.9;
      this.audio.playMagicCast('light');
      this.audio.playDragonRoar();
      this.screenShake = 0.24;
      this.triggerHaptic([20, 25, 35]);
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0xf5b942, 11);
      this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.5, this.playerPos.z, sp.fireColor, 20);
      // Knockback surrounding enemies to give Jacky breathing room!
      for (const e of this.enemies) {
        if (!e.alive || e.isFlying) continue;
        const d = e.pos.distanceTo(this.playerPos);
        if (d < 10.5) {
          const push = _v1.subVectors(e.pos, this.playerPos).setY(0).normalize();
          e.pos.addScaledVector(push, 4.2);
          e.pos.y = groundHeightAt(e.pos.x, e.pos.z);
          e.stunTimer = Math.max(e.stunTimer, 1.5);
        }
      }
      // Rank 5 Radiant Bastion also heals nearby allies
      if (up.aegisWard >= 5) {
        for (const a of this.battlefieldAllies) {
          if (a.hp > 0) a.hp = Math.min(a.maxHp, a.hp + Math.round(a.maxHp * 0.25));
        }
      }
      this.combatCallout = up.aegisWard >= 5 ? 'RADIANT BASTION WARD ACTIVE!' : 'AEGIS FLAME WARD ACTIVE!';
      this.combatCalloutTimer = 2.0;
      this.showToast(`${sp.name} surrounds you in Aegis Flame Ward (${Math.round(this.dragonShieldTimer)}s)!`, 2.6);
      return;
    }
    if (cmd === 'sweep') {
      if (this.dragonSweepCd > 0) {
        this.showToast(`Sweeping Flame recharging (${this.dragonSweepCd.toFixed(1)}s)`, 1.6);
        return;
      }
      if (!this.isRidingDragon && this.fermixPos.distanceTo(this.playerPos) > 48) {
        this.summonDragonToSide();
      }
      this.dragonSweepCd = Math.max(3.0, (5.8 - up.flameBreath * 0.42) * synergyCdScale);
      this.dragonRoarAnimTimer = 1.05;
      this.audio.playDragonFire();
      this.fermix.fireLight.intensity = 10;
      this.screenShake = 0.26;
      const origin = this.fermixPos.clone().add(new THREE.Vector3(0, 2.5, 0));
      let aimYaw = this.isRidingDragon ? this.fermixYaw : this.playerYaw;
      const target = this.findPriorityTarget(origin, 46);
      if (target) {
        aimYaw = Math.atan2(target.pos.x - origin.x, target.pos.z - origin.z);
        this.fermixYaw = aimYaw;
        this.fermix.root.rotation.y = aimYaw;
      }
      const flameMult = (1 + this.progress.skills.dragonBond * 0.2) * (1 + up.flameBreath * 0.16);
      const fanCount = up.flameBreath >= 4 ? 7 : 5;
      const halfFan = (fanCount - 1) / 2;
      for (let i = 0; i < fanCount; i++) {
        const spreadAngle = ((i - halfFan) / Math.max(1, halfFan)) * (up.flameBreath >= 4 ? 0.56 : 0.44);
        const yaw = aimYaw + spreadAngle;
        const dir = new THREE.Vector3(Math.sin(yaw), -0.06, Math.cos(yaw)).normalize();
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.68, 8, 8),
          new THREE.MeshBasicMaterial({ color: i === Math.floor(halfFan) && sp.id === 'fermix' ? 0x1a151c : sp.fireColor })
        );
        orb.position.copy(origin);
        this.scene.add(orb);
        this.projectiles.push({
          mesh: orb,
          vel: dir.multiplyScalar(36),
          life: 1.55,
          damage: 38 * flameMult,
          fromPlayer: true,
          radius: 3.8 + up.flameBreath * 0.35,
          stuns: true,
          isDragonFire: true,
        });
      }
      const scorchX = origin.x + Math.sin(aimYaw) * 9;
      const scorchZ = origin.z + Math.cos(aimYaw) * 9;
      this.spawnFireScorch(scorchX, scorchZ, sp.fireColor, 5.5 + up.flameBreath * 0.9);
      this.triggerHazardsNear(_v1.set(scorchX, groundHeightAt(scorchX, scorchZ), scorchZ), 7.5);
      this.addDragonSynergy(10);
      if (this.activeTrainingState?.def.id === 'drill_dragon') {
        this.advanceTrainingDrill(1);
      }
      this.combatCallout = up.flameBreath >= 4 ? 'SOLAR SWEEPING FLAME (7-ARC)!' : 'SWEEPING FLAME ARC!';
      this.combatCalloutTimer = 1.6;
      this.showToast(`${sp.name} sweeps a blazing fan of dragonfire across the battlefield!`, 2.4);
      return;
    }
    if (cmd === 'team_finisher') {
      this.triggerDragonTeamFinisher();
      return;
    }
    if (cmd === 'fire') {
      if (this.isRidingDragon) {
        this.castDragonFire();
        return;
      }
      if (this.dragonFireCd > 0) {
        this.showToast(`${sp.name}’s breath is recharging (${this.dragonFireCd.toFixed(1)}s)`, 1.6);
        return;
      }
      const target = this.findPriorityTarget(this.fermixPos, 46);
      this.dragonFireCd = Math.max(1.5, 2.2 * synergyCdScale);
      this.dragonRoarAnimTimer = 0.85;
      this.audio.playDragonFire();
      this.fermix.fireLight.intensity = 7;
      const origin = this.fermixPos.clone().add(new THREE.Vector3(0, 2.5, 0));
      const dir = target
        ? target.pos.clone().add(new THREE.Vector3(0, 1.2, 0)).sub(origin).normalize()
        : new THREE.Vector3(Math.sin(this.fermixYaw), -0.05, Math.cos(this.fermixYaw)).normalize();
      if (target) {
        this.fermixYaw = Math.atan2(dir.x, dir.z);
        this.fermix.root.rotation.y = this.fermixYaw;
      }
      const bolt = new THREE.Mesh(
        new THREE.SphereGeometry(0.66, 8, 8),
        new THREE.MeshBasicMaterial({ color: sp.fireColor })
      );
      bolt.position.copy(origin);
      this.scene.add(bolt);
      const bondDmg = 46 * (1 + this.progress.skills.dragonBond * 0.2) * (1 + up.flameBreath * 0.16);
      this.projectiles.push({
        mesh: bolt,
        vel: dir.multiplyScalar(40),
        life: 1.85,
        damage: bondDmg,
        fromPlayer: true,
        radius: 3.6,
        stuns: true,
        isDragonFire: true,
      });
      this.addDragonSynergy(8);
      this.spawnBurst(origin.x, origin.y, origin.z, sp.fireColor, 12);
      this.showToast(
        target
          ? `${sp.name} fires a blistering dragonfire lance at ${target.name}!`
          : `${sp.name} breathes dragonfire ahead!`,
        2.2
      );
    }
  }

  private findPriorityTarget(origin: THREE.Vector3, maxRange: number): EnemyEntity | null {
    const locked = this.enemies.find(
      (e) => e.id === this.lockedEnemyId && e.alive && e.pos.distanceTo(origin) <= maxRange + 8
    );
    if (locked) return locked;
    let bestScore = -Infinity;
    let target: EnemyEntity | null = null;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d = e.pos.distanceTo(origin);
      if (d >= maxRange) continue;
      const distToJacky = e.pos.distanceTo(this.playerPos);
      // Threat-scoring priority: foes telegraphing or pressing Jacky directly score highest!
      let score = (maxRange - d) * 1.1;
      if (e.telegraphTimer > 0) score += 28;
      if ((e.hornTelegraph ?? 0) > 0) score += 34;
      if (distToJacky < 8.5) score += 18;
      if (e.isBoss) score += 10;
      if (score > bestScore) {
        bestScore = score;
        target = e;
      }
    }
    return target;
  }

  public executeContextFinisher(): void {
    this.audio.unlock();
    if (this.dragonSynergy >= 70) {
      this.triggerDragonTeamFinisher();
      return;
    }
    // Check for staggered or low-HP target within 9.5m
    let target: EnemyEntity | null = null;
    let bestDist = 9.5;
    for (const e of this.enemies) {
      if (!e.alive || e.isFlying) continue;
      const d = e.pos.distanceTo(this.playerPos);
      const vulnerable = e.stunTimer > 0.2 || e.hp <= e.maxHp * 0.24;
      if (vulnerable && d < bestDist) {
        bestDist = d;
        target = e;
      }
    }
    if (!target) {
      this.showToast(
        `Dragon Synergy ${Math.round(this.dragonSynergy)}% — stagger a foe or reach 70% Synergy for Ash & Flame!`,
        2.4
      );
      return;
    }
    this.triggerDragonTeamFinisher(target);
  }

  private triggerDragonTeamFinisher(forcedTarget?: EnemyEntity): void {
    const sp = this.getActiveDragonSpecies();
    const up = this.getDragonCombatUpgrades();
    const canUseSynergy = this.dragonSynergy >= 70;
    const vulnerableTarget =
      forcedTarget ??
      this.enemies.find(
        (e) =>
          e.alive &&
          e.pos.distanceTo(this.playerPos) <= 13 &&
          (e.stunTimer > 0.2 || e.hp <= e.maxHp * 0.25)
      ) ??
      null;

    if (!canUseSynergy && !vulnerableTarget) {
      this.showToast(
        `Dragon Synergy ${Math.round(this.dragonSynergy)}% — land sword combos, parries, or dragon fire to reach 70%!`,
        2.6
      );
      return;
    }

    if (canUseSynergy) {
      this.dragonSynergy = Math.max(0, this.dragonSynergy - 70);
    }

    const focus = vulnerableTarget
      ? vulnerableTarget.pos.clone()
      : this.playerPos
          .clone()
          .add(new THREE.Vector3(Math.sin(this.playerYaw) * 5.5, 0, Math.cos(this.playerYaw) * 5.5));

    // Dash Jacky toward the strike point & sweep Fermix into flanking strike range if nearby
    if (!this.isRidingDragon && vulnerableTarget) {
      this.playerYaw = Math.atan2(focus.x - this.playerPos.x, focus.z - this.playerPos.z);
      this.jacky.root.rotation.y = this.playerYaw;
      this.attackTimer = 0.5;
      this.isHeavySwing = true;
    }
    if (!this.isRidingDragon && this.fermixPos.distanceTo(this.playerPos) > 18 && !this.getDragonSummonRestriction()) {
      const fx = focus.x - Math.sin(this.playerYaw) * 7 + Math.cos(this.playerYaw) * 4;
      const fz = focus.z - Math.cos(this.playerYaw) * 7 - Math.sin(this.playerYaw) * 4;
      this.fermixPos.set(fx, groundHeightAt(fx, fz), fz);
      this.fermixYaw = Math.atan2(focus.x - fx, focus.z - fz);
      this.fermix.root.position.copy(this.fermixPos);
      this.fermix.root.rotation.set(0, this.fermixYaw, 0);
    }

    const eternalNova = up.teamSynergy >= 5;
    // Enemy-class-specific Cinematic Finisher choreography & banner
    const finisherMeta = (() => {
      if (this.parryCounterTimer > 0) {
        this.parryCounterTimer = 0;
        return {
          title: 'SOVEREIGN RIPOSTE EXECUTION',
          subtitle: 'Parry-Counter Blade & Dragonfire Impact',
          accentHex: '#38bdf8',
        };
      }
      if (vulnerableTarget?.isBoss) {
        return {
          title: 'COORDINATED SKY-SLAM EXECUTION',
          subtitle: `${sp.name} & Jacky Strike in Unison`,
          accentHex: '#f59e0b',
        };
      }
      if (vulnerableTarget?.archetype === 'giant_warrior') {
        return {
          title: 'TITAN SKY-CLEAVE FINISHER',
          subtitle: 'Colossal Guard Shattered',
          accentHex: '#fb923c',
        };
      }
      if (vulnerableTarget?.archetype === 'dark_knight') {
        return {
          title: 'VANGUARD ARMOR-BREAK FINISHER',
          subtitle: 'Heavy Plate Split by Covenant Flame',
          accentHex: '#facc15',
        };
      }
      if (vulnerableTarget?.archetype === 'magical_guardian') {
        return {
          title: 'AETHER SHATTER FINISHER',
          subtitle: 'Arcane Wards Dispersed',
          accentHex: '#c084fc',
        };
      }
      return {
        title: eternalNova ? 'ETERNAL CHAMPION FINISHER' : 'ASH & FLAME TEAM FINISHER',
        subtitle: `Jacky & ${sp.name} Synchronized Strike`,
        accentHex: '#f59e0b',
      };
    })();

    this.dragonRoarAnimTimer = 1.45;
    this.fermix.fireLight.intensity = 14;
    this.audio.playDragonRoar();
    this.audio.playDragonFire();
    this.audio.playSwordSwing(4, true);
    this.screenShake = this.settings.cinematicFinishers ? 0.48 : 0.24;
    this.triggerHaptic([30, 20, 45]);
    if (this.settings.slowMoFinishers && this.settings.cinematicFinishers) {
      this.finisherSlowMoTimer = 0.42;
      this.dynamicCamPull = Math.min(this.dynamicCamPull, -1.8);
    }
    if (this.settings.cinematicFinishers) {
      this.finisherBanner = finisherMeta;
      this.finisherBannerTimer = 2.1;
    }

    this.spawnShockwave(focus.x, groundHeightAt(focus.x, focus.z) + 0.4, focus.z, 0xf5b942, 16);
    this.spawnShockwave(focus.x, groundHeightAt(focus.x, focus.z) + 0.65, focus.z, sp.fireColor, 11);
    this.spawnBurst(focus.x, focus.y + 1.8, focus.z, sp.fireColor, 28);
    this.spawnFireScorch(focus.x, focus.z, sp.fireColor, 8.5);
    this.triggerHazardsNear(focus, 14);

    const weapon = WEAPONS.find((w) => w.id === this.progress.customization.weaponId) ?? WEAPONS[0];
    const hasAllyNearby =
      this.battlefieldAllies.some((a) => a.hp > 0 && a.pos.distanceTo(focus) < 26) ||
      this.zevurikaPos.distanceTo(focus) < 22;
    const trinitySurge = up.teamSynergy >= 4 && hasAllyNearby;
    const style = this.getActiveStyleBonuses();
    const teamMult =
      (1 + this.progress.skills.dragonBond * 0.18 + this.progress.skills.bladeMastery * 0.12) *
      (1 + up.teamSynergy * 0.2) *
      (style.id === 'dragon_guardian' ? 1.18 : 1.0) *
      (trinitySurge ? 1.25 : 1.0) *
      (eternalNova ? 1.2 : 1.0);
    const burstDmg = (105 + weapon.damage * 1.4) * teamMult;

    if (trinitySurge) {
      this.spawnShockwave(focus.x, groundHeightAt(focus.x, focus.z) + 0.9, focus.z, 0x38bdf8, 19);
      this.setBattlefieldDialogue('Zevurika Valerienne', 'Trinity Covenant — Light and Dragonfire as one!', '#38bdf8');
    }
    if (eternalNova) {
      this.spawnShockwave(focus.x, groundHeightAt(focus.x, focus.z) + 1.1, focus.z, 0xfef08a, 22);
    }

    let hitCount = 0;
    const hitRadius = eternalNova ? 19 : 15;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      if (e.pos.distanceTo(focus) <= hitRadius) {
        const isExecution = !e.isBoss && e.hp <= e.maxHp * 0.35;
        e.blockingTimer = 0;
        e.telegraphTimer = 0;
        e.hornTelegraph = 0;
        e.scorchBurnTimer = 6.5;
        this.damageEnemy(e, isExecution ? e.hp + 20 : burstDmg, true, true, 'dragon');
        hitCount++;
      }
    }

    this.hp = Math.min(this.maxHp, this.hp + (eternalNova ? 38 : 18));
    this.stamina = eternalNova ? this.maxStamina : Math.min(this.maxStamina, this.stamina + 30);
    this.addMomentum(24, 'team_finisher');
    this.callbacks.onCombatRecordEvent?.('team_finisher');
    if (this.activeWarState) {
      this.activeWarState.dragonFinisherUsed = true;
    }
    if (this.activeTrainingState?.def.id === 'drill_dragon') {
      this.advanceTrainingDrill(1);
    }
    this.combatCallout = trinitySurge ? 'TRINITY COVENANT FINISHER!' : `${finisherMeta.title}!`;
    this.combatCalloutTimer = 2.6;
    this.showToast(
      hitCount > 0
        ? `${this.combatCallout} Struck ${hitCount} ${hitCount === 1 ? 'foe' : 'foes'} with ${sp.name}!`
        : `${this.combatCallout} Unleashed with ${sp.name}!`,
      3.0
    );
  }

  private buildCombatHazards(): void {
    const spots: Array<{
      id: string;
      kind: CombatHazardEntity['kind'];
      x: number;
      z: number;
    }> = [
      // Aurevian road & citadel courtyards
      { id: 'haz_aur_1', kind: 'ember_barrel', x: -16, z: 74 },
      { id: 'haz_aur_2', kind: 'barricade', x: -34, z: 62 },
      { id: 'haz_aur_3', kind: 'ember_barrel', x: 18, z: 86 },
      { id: 'haz_aur_4', kind: 'aether_crystal', x: -56, z: 46 },
      // Silverwyn glades & ruins
      { id: 'haz_sil_1', kind: 'aether_crystal', x: -94, z: 34 },
      { id: 'haz_sil_2', kind: 'ember_barrel', x: -116, z: 58 },
      { id: 'haz_sil_3', kind: 'barricade', x: -84, z: 72 },
      // Ebonreach swamp & haunted ruins
      { id: 'haz_ebo_1', kind: 'ember_barrel', x: -86, z: -52 },
      { id: 'haz_ebo_2', kind: 'aether_crystal', x: -108, z: -84 },
      { id: 'haz_ebo_3', kind: 'barricade', x: -64, z: -76 },
      // Thornhelm frozen peaks & fortress approaches
      { id: 'haz_tho_1', kind: 'aether_crystal', x: -18, z: -108 },
      { id: 'haz_tho_2', kind: 'ember_barrel', x: 18, z: -118 },
      { id: 'haz_tho_3', kind: 'barricade', x: -42, z: -124 },
      // Drakemoor volcanic battlegrounds
      { id: 'haz_dra_1', kind: 'ember_barrel', x: 86, z: -36 },
      { id: 'haz_dra_2', kind: 'ember_barrel', x: 112, z: -64 },
      { id: 'haz_dra_3', kind: 'aether_crystal', x: 96, z: 14 },
    ];

    for (const s of spots) {
      const gy = groundHeightAt(s.x, s.z);
      const group = new THREE.Group();
      if (s.kind === 'ember_barrel') {
        const body = new THREE.Mesh(
          new THREE.CylinderGeometry(0.65, 0.72, 1.45, 10),
          new THREE.MeshStandardMaterial({
            color: 0x7c1d1d,
            roughness: 0.65,
            metalness: 0.25,
          })
        );
        body.position.y = 0.72;
        group.add(body);
        const band = new THREE.Mesh(
          new THREE.CylinderGeometry(0.7, 0.7, 0.16, 10),
          new THREE.MeshStandardMaterial({ color: 0x2b2b32, metalness: 0.8, roughness: 0.3 })
        );
        band.position.y = 0.72;
        group.add(band);
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xff6b24 })
        );
        cap.position.y = 1.52;
        group.add(cap);
      } else if (s.kind === 'aether_crystal') {
        const spire = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.85, 0),
          new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            emissive: 0x0ea5e9,
            emissiveIntensity: 0.9,
            roughness: 0.2,
            metalness: 0.1,
          })
        );
        spire.scale.set(0.75, 1.55, 0.75);
        spire.position.y = 1.1;
        group.add(spire);
      } else {
        const plankMat = new THREE.MeshStandardMaterial({
          color: 0x5c3d24,
          roughness: 0.88,
          metalness: 0.06,
        });
        for (let k = -1; k <= 1; k++) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.5, 0.32), plankMat);
          post.position.set(k * 1.15, 0.75, 0);
          group.add(post);
        }
        const rail = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.42, 0.22), plankMat);
        rail.position.y = 1.05;
        group.add(rail);
      }
      group.position.set(s.x, gy, s.z);
      this.scene.add(group);
      this.combatHazards.push({
        id: s.id,
        kind: s.kind,
        pos: new THREE.Vector3(s.x, gy + 0.8, s.z),
        group,
        active: true,
        respawnTimer: 0,
        radius: s.kind === 'barricade' ? 2.4 : 1.7,
      });
    }
  }

  private triggerHazardsNear(origin: THREE.Vector3, radius: number, chainDepth = 0): void {
    const chainCenters: THREE.Vector3[] = [];
    for (const h of this.combatHazards) {
      if (!h.active) continue;
      if (h.pos.distanceTo(origin) <= radius + h.radius) {
        h.active = false;
        h.group.visible = false;
        h.respawnTimer = h.isTemporary ? 99999 : 45;
        if (this.activeWarState) {
          this.activeWarState.hazardTriggered = true;
        }
        if (h.kind === 'ember_barrel') {
          this.audio.playDragonFire();
          this.screenShake = Math.max(this.screenShake, 0.34);
          this.spawnShockwave(h.pos.x, h.pos.y - 0.5, h.pos.z, 0xff5a26, 12.5);
          this.spawnBurst(h.pos.x, h.pos.y + 0.5, h.pos.z, 0xff7b29, 24);
          this.spawnFireScorch(h.pos.x, h.pos.z, 0xff5a26, 6.4);
          // Controlled Fire Propagation: spread a secondary scorch patch in dry combat areas
          if (chainDepth < 1 && this.fireScorches.length < 6) {
            this.spawnFireScorch(h.pos.x + 3.4, h.pos.z - 2.6, 0xff6b24, 4.6);
            chainCenters.push(h.pos.clone());
          }
          let blasted = 0;
          for (const e of this.enemies) {
            if (!e.alive) continue;
            if (e.pos.distanceTo(h.pos) <= 12.5) {
              const push = _v1.subVectors(e.pos, h.pos).setY(0).normalize();
              e.pos.addScaledVector(push, 4.5);
              e.pos.y = groundHeightAt(e.pos.x, e.pos.z);
              this.damageEnemy(e, 92, true, true, 'hazard');
              blasted++;
            }
          }
          this.combatCallout = blasted > 0 ? `EMBER BLAST! ${blasted} FOES SCORCHED!` : 'EMBER BARREL DETONATED!';
          this.combatCalloutTimer = 1.9;
        } else if (h.kind === 'aether_crystal') {
          this.audio.playMagicCast('nova');
          this.screenShake = Math.max(this.screenShake, 0.28);
          this.spawnShockwave(h.pos.x, h.pos.y - 0.5, h.pos.z, 0x38bdf8, 13.5);
          this.spawnBurst(h.pos.x, h.pos.y + 0.6, h.pos.z, 0x7dd3fc, 22);
          let stunned = 0;
          for (const e of this.enemies) {
            if (!e.alive) continue;
            if (e.pos.distanceTo(h.pos) <= 13) {
              e.stunTimer = Math.max(e.stunTimer, 2.8);
              this.damageEnemy(e, 68, true, true, 'hazard');
              stunned++;
            }
          }
          this.combatCallout = stunned > 0 ? `AETHER SHATTER! ${stunned} FOES STUNNED!` : 'AETHER CRYSTAL SHATTERED!';
          this.combatCalloutTimer = 1.9;
        } else if (h.kind === 'rockfall') {
          this.audio.playHitImpact(true);
          this.screenShake = Math.max(this.screenShake, 0.36);
          this.spawnShockwave(h.pos.x, h.pos.y - 0.4, h.pos.z, 0x94a3b8, 13);
          this.spawnBurst(h.pos.x, h.pos.y + 1.2, h.pos.z, 0x64748b, 26);
          let crushed = 0;
          for (const e of this.enemies) {
            if (!e.alive || e.isFlying) continue;
            if (e.pos.distanceTo(h.pos) <= 12) {
              e.blockingTimer = 0;
              e.stunTimer = Math.max(e.stunTimer, 3.0);
              this.damageEnemy(e, 105, true, true, 'hazard');
              crushed++;
            }
          }
          this.combatCallout = crushed > 0 ? `ROCKFALL CRUSH! ${crushed} FOES BURIED!` : 'UNSTABLE ROCKFALL COLLAPSED!';
          this.combatCalloutTimer = 2.1;
        } else {
          this.audio.playHitImpact(true);
          this.spawnBurst(h.pos.x, h.pos.y + 0.4, h.pos.z, 0x9c7648, 16);
          for (const e of this.enemies) {
            if (!e.alive || e.isFlying) continue;
            if (e.pos.distanceTo(h.pos) <= 6.5) {
              e.stunTimer = Math.max(e.stunTimer, 1.4);
              this.damageEnemy(e, 38, true, false, 'hazard');
            }
          }
        }
      }
    }
    // Chain-detonate adjacent hazards within 7.5m (capped to depth 1 for mobile FPS)
    if (chainDepth < 1 && chainCenters.length > 0) {
      for (const c of chainCenters) {
        this.triggerHazardsNear(c, 7.5, chainDepth + 1);
      }
    }
  }

  private spawnFireScorch(x: number, z: number, colorHex: number, radius: number): void {
    if (this.settings.reducedEffects || this.settings.effectsQuality === 'low') return;
    if (this.fireScorches.length >= 6) {
      const oldest = this.fireScorches.shift();
      if (oldest) {
        this.scene.remove(oldest.mesh);
        oldest.mesh.geometry.dispose();
        (oldest.mesh.material as THREE.Material).dispose();
        if (oldest.light) this.scene.remove(oldest.light);
      }
    }
    const gy = groundHeightAt(x, z) + 0.12;
    const mesh = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.55, 18),
      new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, gy, z);
    this.scene.add(mesh);

    let light: THREE.PointLight | null = null;
    if (this.settings.lightingQuality !== 'low' && !this.isSoftwareGl) {
      light = new THREE.PointLight(colorHex, 3.8, radius * 2.4, 2);
      light.position.set(x, gy + 1.1, z);
      this.scene.add(light);
    }
    this.fireScorches.push({ mesh, light, life: 3.6, maxLife: 3.6 });
  }

  // --- EXPANSION III: LEGENDARY TRIALS, GUARDIAN TRIALS, BOSS REMATCH & ENDLESS ARENA ---
  private buildExpansionIIIWorld(): void {
    // 6 Hidden Secret Discoveries (Grottos, Observatory, Library, Tomb, Dragon Outpost, Submerged Temple)
    for (const sec of SECRET_DISCOVERIES) {
      const gy = sec.requiresDive
        ? groundHeightAt(sec.pos.x, sec.pos.z)
        : groundHeightAt(sec.pos.x, sec.pos.z);
      const built = buildSecretSiteModel(this.textures, sec.category);
      built.group.position.set(sec.pos.x, gy, sec.pos.z);
      this.scene.add(built.group);
      this.secretSites.set(sec.id, {
        id: sec.id,
        name: sec.name,
        pos: new THREE.Vector3(sec.pos.x, gy + 1.5, sec.pos.z),
        orb: built.orb,
        light: built.light,
        requiresDive: sec.requiresDive,
        rewardXp: sec.rewardXp,
        rewardGold: sec.rewardGold,
        discovered: false,
      });
    }

    // 4 Rare Wildlife Creatures across Eldoria
    for (const rw of RARE_WILDLIFE) {
      const group = buildRareWildlifeModel(rw.colorHex, rw.accentHex, Boolean(rw.flies));
      group.scale.setScalar(rw.scale);
      const gy = groundHeightAt(rw.pos.x, rw.pos.z) + (rw.flies ? 4.2 : 0);
      group.position.set(rw.pos.x, gy, rw.pos.z);
      this.scene.add(group);
      this.rareWildlifeMeshes.push({
        id: rw.id,
        name: rw.name,
        group,
        home: new THREE.Vector3(rw.pos.x, gy, rw.pos.z),
        pos: new THREE.Vector3(rw.pos.x, gy, rw.pos.z),
        flies: Boolean(rw.flies),
        rewardXp: rw.rewardXp,
        observed: false,
      });
    }

    // Settlement Celebration Lantern Arches (visible once kingdom Flame is awakened)
    const archSpots: Array<{ kingdom: KingdomId; x: number; z: number; rotY: number }> = [
      { kingdom: 'aurevian', x: -12, z: 106, rotY: 0.3 },
      { kingdom: 'silverwyn', x: -94, z: 62, rotY: -0.4 },
      { kingdom: 'ebonreach', x: -82, z: -64, rotY: 0.2 },
      { kingdom: 'thornhelm', x: -6, z: -116, rotY: 0 },
      { kingdom: 'drakemoor', x: 106, z: -42, rotY: -0.5 },
    ];
    for (const spot of archSpots) {
      const arch = buildCelebrationLanternArch(this.textures);
      arch.position.set(spot.x, groundHeightAt(spot.x, spot.z), spot.z);
      arch.rotation.y = spot.rotY;
      arch.visible = false;
      this.scene.add(arch);
      this.celebrationArches.set(spot.kingdom, arch);
    }

    // Legendary Trials Arena Shrine in Aurevian Courtyard
    const shrine = buildTrialArenaShrine(this.textures);
    const sy = groundHeightAt(this.trialShrinePos.x, this.trialShrinePos.z);
    this.trialShrinePos.y = sy;
    shrine.position.copy(this.trialShrinePos);
    this.scene.add(shrine);
  }

  // --- EXPANSION IV: FORGOTTEN REALMS, SECRET DUNGEONS, WORLD BOSSES, SETTLEMENTS & DYNAMIC EVENTS ---
  private buildExpansionIVWorld(): void {
    // 1. Four Forgotten Realms 3D Setpieces
    for (const realm of FORGOTTEN_REALMS) {
      const baseH = groundHeightAt(realm.pos.x, realm.pos.z) + realm.altitude;
      const setpiece = buildForgottenRealmSetpiece(this.textures, realm.id);
      setpiece.position.set(realm.pos.x, baseH, realm.pos.z);
      this.scene.add(setpiece);
    }

    // 2. Three Interactive Secret Dungeons with 3-Rune Puzzles
    for (const dung of SECRET_DUNGEONS) {
      const baseH = groundHeightAt(dung.pos.x, dung.pos.z) + dung.altitude;
      const built = buildSecretDungeonSetpiece(this.textures, dung);
      built.group.position.set(dung.pos.x, baseH, dung.pos.z);
      this.scene.add(built.group);
      const runePositions = dung.runeOffsets.map(
        (off) => new THREE.Vector3(dung.pos.x + off.x, baseH + 1.5, dung.pos.z + off.z)
      );
      this.secretDungeons.set(dung.id, {
        id: dung.id,
        name: dung.name,
        pos: new THREE.Vector3(dung.pos.x, baseH + 1.5, dung.pos.z),
        runePositions,
        runeMeshes: built.runeMeshes,
        runesLit: dung.runeOffsets.map(() => false),
        vaultOrb: built.vaultOrb,
        vaultLight: built.vaultLight,
        completed: false,
        rewardXp: dung.rewardXp,
        rewardGold: dung.rewardGold,
        rewardShards: dung.rewardShards,
        rewardRecipeId: dung.rewardRecipeId,
      });
    }

    // 3. Four Extra Rare Wildlife Species across the Forgotten Realms
    for (const rw of EXTRA_RARE_WILDLIFE) {
      const group = buildRareWildlifeModel(rw.colorHex, rw.accentHex, Boolean(rw.flies));
      group.scale.setScalar(rw.scale);
      const skyBonus = rw.id === 'wildlife_sky_griffon' ? 38 : rw.flies ? 4.5 : 0;
      const gy = groundHeightAt(rw.pos.x, rw.pos.z) + skyBonus;
      group.position.set(rw.pos.x, gy, rw.pos.z);
      this.scene.add(group);
      this.rareWildlifeMeshes.push({
        id: rw.id,
        name: rw.name,
        group,
        home: new THREE.Vector3(rw.pos.x, gy, rw.pos.z),
        pos: new THREE.Vector3(rw.pos.x, gy, rw.pos.z),
        flies: Boolean(rw.flies),
        rewardXp: rw.rewardXp,
        observed: false,
      });
    }

    // 4. Three Optional Legendary World Bosses in the Forgotten Realms
    const ngpMult = 1 + (this.progress?.ngPlusCycle ?? 0) * 0.35;
    for (const wb of LEGENDARY_WORLD_BOSSES) {
      const baseH = groundHeightAt(wb.pos.x, wb.pos.z) + (wb.altitude ?? 0);
      const rig = buildEnemyModel(this.textures, wb.id);
      rig.root.position.set(wb.pos.x, baseH, wb.pos.z);
      this.scene.add(rig.root);
      const hp = Math.round(wb.maxHp * ngpMult);
      this.enemies.push({
        id: wb.id,
        archetype: wb.id,
        name: wb.name,
        title: wb.title,
        isBoss: true,
        isFlying: false,
        kingdom: wb.kingdom,
        homePos: new THREE.Vector3(wb.pos.x, baseH, wb.pos.z),
        pos: new THREE.Vector3(wb.pos.x, baseH, wb.pos.z),
        yaw: 0,
        hp,
        maxHp: hp,
        damage: Math.round(wb.attackDamage * ngpMult),
        aggroRange: 34,
        attackRange: 4.8,
        attackCooldown: 1.6,
        stunTimer: 0,
        blockingTimer: 0,
        hitFlash: 0,
        alive: true,
        respawnTimer: 99999,
        rig,
        root: rig.root,
        phase: 1,
        xpReward: wb.rewardXp,
        goldReward: wb.rewardGold,
        telegraphTimer: 0,
      });
    }

    // 5. Persistent 3D Settlement Development Structures (toggled visible once funded)
    for (const proj of SETTLEMENT_PROJECTS) {
      const model = buildSettlementUpgradeModel(this.textures, proj.id);
      model.position.set(proj.pos.x, groundHeightAt(proj.pos.x, proj.pos.z), proj.pos.z);
      model.visible = false;
      this.scene.add(model);
      this.settlementUpgradeMeshes.set(proj.id, model);
    }

    // 6. Dynamic Interactive World Event Beacon (cycles all Dynamic + Expansion X Tactical Events)
    const beacon = buildDynamicEventBeacon(0xf5b942);
    const firstEv = ALL_DYNAMIC_EVENTS[0];
    beacon.group.position.set(
      firstEv.pos.x,
      groundHeightAt(firstEv.pos.x, firstEv.pos.z),
      firstEv.pos.z
    );
    this.scene.add(beacon.group);
    this.dynamicEventBeacon = beacon;

    // 7. Expansion X & XI — Ten Hidden Chambers & Dragon Perches (composite 4-part architectural landmarks)
    for (const ch of ALL_HIDDEN_CHAMBERS) {
      const baseH = groundHeightAt(ch.pos.x, ch.pos.z) + (ch.altitude ?? 0);
      const group = new THREE.Group();
      const stoneMat = new THREE.MeshStandardMaterial({
        color: 0x3b414c,
        roughness: 0.78,
        metalness: 0.14,
      });
      const accentMat = new THREE.MeshStandardMaterial({
        color: ch.accentHex,
        emissive: ch.accentHex,
        emissiveIntensity: 1.5,
        roughness: 0.25,
        metalness: 0.5,
      });
      const dais = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.3, 0.7, 10), stoneMat);
      dais.position.y = 0.35;
      group.add(dais);
      for (const sx of [-2.4, 2.4]) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 4.6, 0.75), stoneMat);
        pillar.position.set(sx, 2.5, 0);
        group.add(pillar);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.35, 1.05), stoneMat);
        cap.position.set(sx, 4.85, 0);
        group.add(cap);
      }
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.55, 0.9), stoneMat);
      lintel.position.set(0, 5.15, 0);
      group.add(lintel);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), accentMat);
      orb.position.set(0, 2.75, 0);
      group.add(orb);
      const light = new THREE.PointLight(ch.accentHex, 2.1, 18);
      light.position.set(0, 3.1, 0);
      group.add(light);
      group.position.set(ch.pos.x, baseH, ch.pos.z);
      this.scene.add(group);
      this.hiddenChamberMeshes.set(ch.id, { def: ch, group, orb, light, discovered: false });
    }

    // 8. Expansion X & XI — Six Rare Living Legend & Eternal Champion Wildlife Species
    for (const rw of ALL_EXTENDED_WILDLIFE) {
      const group = buildRareWildlifeModel(rw.colorHex, rw.accentHex, Boolean(rw.flies));
      group.scale.setScalar(rw.scale);
      const gy = groundHeightAt(rw.pos.x, rw.pos.z) + (rw.flies ? 6.5 : 0);
      group.position.set(rw.pos.x, gy, rw.pos.z);
      this.scene.add(group);
      this.rareWildlifeMeshes.push({
        id: rw.id,
        name: rw.name,
        group,
        home: new THREE.Vector3(rw.pos.x, gy, rw.pos.z),
        pos: new THREE.Vector3(rw.pos.x, gy, rw.pos.z),
        flies: Boolean(rw.flies),
        rewardXp: rw.rewardXp,
        observed: false,
      });
    }

    // 9. Expansion XI — Four Floating Sky Monoliths (Composite Aerial Exploration Discoveries)
    for (const sm of SKY_MONOLITHS) {
      const baseY = groundHeightAt(sm.pos.x, sm.pos.z) + sm.altitude;
      const group = new THREE.Group();
      const stoneMat = new THREE.MeshStandardMaterial({
        color: 0x2b3344,
        roughness: 0.55,
        metalness: 0.35,
      });
      const glowMat = new THREE.MeshStandardMaterial({
        color: sm.accentHex,
        emissive: sm.accentHex,
        emissiveIntensity: 1.75,
        roughness: 0.2,
        metalness: 0.6,
      });
      const spire = new THREE.Mesh(new THREE.ConeGeometry(1.8, 7.2, 6), stoneMat);
      spire.position.y = 2.6;
      group.add(spire);
      const baseCone = new THREE.Mesh(new THREE.ConeGeometry(1.7, 3.6, 6), stoneMat);
      baseCone.rotation.x = Math.PI;
      baseCone.position.y = -2.4;
      group.add(baseCone);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.24, 10, 28), glowMat);
      ring.rotation.x = Math.PI * 0.42;
      group.add(ring);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), glowMat);
      orb.position.y = 6.9;
      group.add(orb);
      const light = new THREE.PointLight(sm.accentHex, 2.4, 34);
      light.position.y = 4.5;
      group.add(light);
      group.position.set(sm.pos.x, baseY, sm.pos.z);
      this.scene.add(group);
      this.skyMonolithMeshes.set(sm.id, {
        def: sm,
        group,
        ring,
        orb,
        light,
        discovered: (this.progress.discoveredSkyMonoliths ?? []).includes(sm.id),
      });
    }

    // 10. Expansion XI — Subtle Legendary Mastery Visual Progression Ring under Jacky
    const auraRing = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 1.05, 28),
      new THREE.MeshBasicMaterial({
        color: 0xf5b942,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    auraRing.rotation.x = -Math.PI / 2;
    auraRing.position.y = 0.06;
    auraRing.visible = computeMasteryRank(this.progress).rank >= 3;
    this.jacky.root.add(auraRing);
    this.masteryAuraRing = auraRing;

    // 11. Expansion XII — Floating Sky Chambers & Ancient Sky Mechanisms
    for (const sc of FLOATING_SKY_CHAMBERS) {
      const baseY = groundHeightAt(sc.pos.x, sc.pos.z) + sc.altitude;
      const group = new THREE.Group();
      const slabMat = new THREE.MeshStandardMaterial({
        color: 0x3b4252,
        roughness: 0.65,
        metalness: 0.35,
      });
      const accentMat = new THREE.MeshStandardMaterial({
        color: sc.accentHex,
        emissive: sc.accentHex,
        emissiveIntensity: 1.85,
        roughness: 0.2,
        metalness: 0.6,
      });
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 3.6, 1.4, 8), slabMat);
      group.add(deck);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.28, 10, 32), accentMat);
      ring.rotation.x = Math.PI * 0.45;
      ring.position.y = 3.2;
      group.add(ring);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), accentMat);
      orb.position.y = 3.4;
      group.add(orb);
      const light = new THREE.PointLight(sc.accentHex, 2.8, 38);
      light.position.y = 3.8;
      group.add(light);
      group.position.set(sc.pos.x, baseY, sc.pos.z);
      this.scene.add(group);
      this.floatingSkyChambers.set(sc.id, {
        def: sc,
        group,
        ring,
        orb,
        light,
        discovered: (this.progress.discoveredSkyChambers ?? []).includes(sc.id),
      });
    }

    // 12. Expansion XII — Hidden Aerial Sky Currents & Storm Shear Routes
    for (const cur of SKY_CURRENTS_AND_ROUTES) {
      const baseY = groundHeightAt(cur.pos.x, cur.pos.z) + cur.altitude;
      const group = new THREE.Group();
      const curMat = new THREE.MeshBasicMaterial({
        color: cur.accentHex,
        transparent: true,
        opacity: cur.kind === 'tailwind_updraft' ? 0.38 : 0.44,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(8.5, 0.22, 8, 28), curMat);
      ringA.rotation.x = cur.kind === 'tailwind_updraft' ? Math.PI / 2 : 0.35;
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.18, 8, 24), curMat);
      ringB.rotation.x = cur.kind === 'tailwind_updraft' ? Math.PI / 2 : -0.35;
      ringB.position.y = 5.5;
      group.add(ringA, ringB);
      group.position.set(cur.pos.x, baseY, cur.pos.z);
      this.scene.add(group);
      this.skyCurrentMeshes.push({
        def: cur,
        group,
        ringA,
        ringB,
        discovered: (this.progress.discoveredSkyRoutes ?? []).includes(cur.id),
      });
    }
  }

  private getSkyborneDeckY(x: number, z: number): number | null {
    const skyRealm = FORGOTTEN_REALMS.find((r) => r.id === 'skyborne_ruins');
    if (!skyRealm) return null;
    const dist = Math.hypot(x - skyRealm.pos.x, z - skyRealm.pos.z);
    if (dist <= 22) {
      return groundHeightAt(skyRealm.pos.x, skyRealm.pos.z) + skyRealm.altitude;
    }
    return null;
  }

  private clearTrialEnemies(): void {
    for (const te of this.trialEnemies) {
      this.scene.remove(te.root);
      const idx = this.enemies.indexOf(te);
      if (idx !== -1) this.enemies.splice(idx, 1);
    }
    this.trialEnemies = [];
    if (this.activeTrialState?.covenantPylons) {
      for (const py of this.activeTrialState.covenantPylons) {
        this.scene.remove(py.group);
      }
      this.activeTrialState.covenantPylons = [];
    }
  }

  private spawnLegendaryElite(
    archetype: EnemyArchetype,
    center: THREE.Vector3,
    angle: number,
    dist: number,
    kingdom: KingdomId,
    hpScale: number,
    dmgScale: number,
    customName?: string,
    customTitle?: string,
    isBoss = false
  ): EnemyEntity {
    const codex = LEGENDARY_ENEMY_CODEX.find((c) => c.id === archetype);
    const ex = center.x + Math.cos(angle) * dist;
    const ez = center.z + Math.sin(angle) * dist;
    const ey = groundHeightAt(ex, ez);
    const isFlying = Boolean(codex?.isFlying);
    const built = buildEnemyModel(this.textures, archetype);
    built.root.position.set(ex, isFlying ? ey + 11 : ey, ez);
    this.scene.add(built.root);

    const baseHp = isBoss ? 520 : archetype === 'elite_flamebreaker' ? 290 : 245;
    const finalHp = Math.round(baseHp * hpScale);
    const entity: EnemyEntity = {
      id: `xii_elite_${archetype}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      archetype,
      name: customName ?? codex?.name ?? 'Legendary Elite',
      title: customTitle ?? codex?.title ?? 'Ascended Adversary',
      isBoss,
      isFlying,
      kingdom,
      homePos: new THREE.Vector3(ex, isFlying ? ey + 11 : ey, ez),
      pos: new THREE.Vector3(ex, isFlying ? ey + 11 : ey, ez),
      yaw: 0,
      hp: finalHp,
      maxHp: finalHp,
      damage: Math.round((isBoss ? 27 : 21) * dmgScale),
      aggroRange: 58,
      attackRange: isFlying ? 16 : isBoss ? 4.6 : 3.6,
      attackCooldown: 1.3,
      stunTimer: 0,
      blockingTimer: archetype === 'elite_covenant_sentinel' ? 1.6 : 0,
      hitFlash: 0,
      alive: true,
      respawnTimer: 99999,
      rig: built,
      dragonRig: undefined,
      root: built.root,
      phase: 1,
      xpReward: isBoss ? 220 : 95,
      goldReward: isBoss ? 180 : 75,
      telegraphTimer: 0,
      isTrialEnemy: true,
      enemyRole: archetype === 'elite_dread_commander' ? 'commander' : undefined,
    };
    this.enemies.push(entity);
    this.trialEnemies.push(entity);
    if (codex) {
      this.callbacks.onLegendaryEnemyEvent?.(codex.id, 'encounter');
    }
    return entity;
  }

  public startCovenantTrial(
    trialId: string,
    ascended = false,
    modifiers: CovenantTrialModifierId[] = []
  ): void {
    const def = ANCIENT_COVENANT_TRIALS.find((t) => t.id === trialId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    const center = new THREE.Vector3(
      def.arenaCenter.x,
      groundHeightAt(def.arenaCenter.x, def.arenaCenter.z),
      def.arenaCenter.z
    );
    this.fastTravelTo(center.x, center.z + 11, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    // Build 3 interactive Ancient Covenant Oath Pylons around the trial environment
    const accentNum = new THREE.Color(def.accentHex).getHex();
    const pylons: NonNullable<NonNullable<typeof this.activeTrialState>['covenantPylons']> = [];
    for (const off of def.pylonOffsets) {
      const px = center.x + off.x;
      const pz = center.z + off.z;
      const py = groundHeightAt(px, pz);
      const group = new THREE.Group();
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.85, 3.6, 6),
        new THREE.MeshStandardMaterial({ color: 0x2c3342, roughness: 0.72, metalness: 0.25 })
      );
      pillar.position.y = 1.8;
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.62, 0),
        new THREE.MeshStandardMaterial({
          color: accentNum,
          emissive: accentNum,
          emissiveIntensity: 0.6,
          roughness: 0.25,
          metalness: 0.5,
        })
      );
      orb.position.y = 4.1;
      const light = new THREE.PointLight(accentNum, 1.4, 14);
      light.position.y = 4.2;
      group.add(pillar, orb, light);
      group.position.set(px, py, pz);
      this.scene.add(group);
      pylons.push({ group, orb, light, pos: new THREE.Vector3(px, py, pz), lit: false });
    }

    const hpScale = (ascended ? 1.35 : 1.0) * (modifiers.includes('cmod_unyielding_foes') ? 1.35 : 1.0);
    const dmgScale = ascended ? 1.25 : 1.0;

    this.activeTrialState = {
      id: def.id,
      title: `${ascended ? 'Ascended ' : ''}${def.title}`,
      mode: 'covenant_trial',
      covenantDef: def,
      covenantAscended: ascended,
      covenantModifiers: [...modifiers],
      covenantPylons: pylons,
      stageLabel: 'Phase I · Harmonize 3 Oath Pylons & Defeat Elites',
      center,
      wave: 1,
      totalWaves: 2,
      elapsedSec: 0,
      score: 0,
      hazardTimer: modifiers.includes('cmod_oath_of_silence') ? 5.2 : 8.0,
    };

    def.eliteArchetypes.forEach((arch, idx) => {
      this.spawnLegendaryElite(
        arch,
        center,
        (idx / Math.max(1, def.eliteArchetypes.length)) * Math.PI * 2,
        13,
        def.kingdom,
        hpScale,
        dmgScale
      );
    });
    this.audio.playBossTelegraph();
    this.showToast(
      `${def.promiseName} — Harmonize all 3 Oath Pylons & defeat the guardians!`,
      4.5
    );
  }

  public startEternalCrucible(gauntletId: string): void {
    const def = ETERNAL_CRUCIBLE_GAUNTLETS.find((g) => g.id === gauntletId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    const center = new THREE.Vector3(
      def.arenaCenter.x,
      groundHeightAt(def.arenaCenter.x, def.arenaCenter.z),
      def.arenaCenter.z
    );
    this.fastTravelTo(center.x, center.z + 12, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    const firstStage = def.stages[0];
    const styleMet =
      !def.styleConditionStyle || this.progress.activeFightingStyle === def.styleConditionStyle;

    this.activeTrialState = {
      id: def.id,
      title: def.title,
      mode: 'eternal_crucible',
      crucibleDef: def,
      crucibleStyleBonusMet: styleMet,
      stageLabel: firstStage?.label ?? 'Stage I',
      center,
      wave: 1,
      totalWaves: def.stages.length,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 8.5,
    };

    if (firstStage) {
      firstStage.archetypes.forEach((arch, idx) => {
        this.spawnLegendaryElite(
          arch,
          center,
          (idx / Math.max(1, firstStage.archetypes.length)) * Math.PI * 2,
          13 + (idx % 2) * 3,
          def.kingdom,
          1.08,
          1.05
        );
      });
    }
    this.audio.playBossTelegraph();
    this.showToast(`${def.title} — ${firstStage?.label ?? 'Stage I'} begins!`, 3.8);
  }

  private buildExpansionXIIIWorld(): void {
    const covClears = Object.values(this.progress.covenantTrialRecords ?? {}).filter(
      (r) => r.standardCleared || r.ascendedCleared
    ).length;

    // 1. Six Eternal Frontier Exploration Zones + 12 Interactive Environmental Mechanisms
    for (const zDef of ETERNAL_FRONTIER_ZONES) {
      const accentNum = new THREE.Color(zDef.accentHex).getHex();
      const zy = groundHeightAt(zDef.center.x, zDef.center.z);
      const built = buildFrontierLandmarkModel(this.textures, zDef.kind, accentNum, covClears);
      built.group.position.set(zDef.center.x, zy, zDef.center.z);
      this.scene.add(built.group);
      this.frontierZoneMeshes.set(zDef.id, {
        def: zDef,
        group: built.group,
        orb: built.orb,
        ring: built.ring,
        pos: new THREE.Vector3(zDef.center.x, zy, zDef.center.z),
        discovered: (this.progress.discoveredFrontierZones ?? []).includes(zDef.id),
      });

      // Secondary Aqueduct entrance beacon if defined
      if (zDef.secondEntrancePos) {
        const sy = groundHeightAt(zDef.secondEntrancePos.x, zDef.secondEntrancePos.z);
        const secBuilt = buildFrontierMechanismModel(this.textures, 'magic_platform', accentNum);
        secBuilt.group.position.set(zDef.secondEntrancePos.x, sy, zDef.secondEntrancePos.z);
        this.scene.add(secBuilt.group);
      }

      for (const mDef of zDef.mechanisms) {
        const my = groundHeightAt(mDef.pos.x, mDef.pos.z);
        const mBuilt = buildFrontierMechanismModel(this.textures, mDef.kind, accentNum);
        mBuilt.group.position.set(mDef.pos.x, my, mDef.pos.z);
        this.scene.add(mBuilt.group);
        this.frontierMechanismMeshes.set(mDef.id, {
          id: mDef.id,
          zoneId: zDef.id,
          label: mDef.label,
          kind: mDef.kind,
          group: mBuilt.group,
          core: mBuilt.core,
          ring: mBuilt.ring,
          pos: new THREE.Vector3(mDef.pos.x, my, mDef.pos.z),
          rewardXp: mDef.rewardXp,
          rewardGold: mDef.rewardGold,
          activated: (this.progress.activatedFrontierMechanisms ?? []).includes(mDef.id),
        });
      }
    }

    // 2. Six Hidden Observation Treasure Routes (chests positioned along scenic paths)
    for (const tr of HIDDEN_TREASURE_ROUTES) {
      const ty = groundHeightAt(tr.pos.x, tr.pos.z);
      const chest = buildRelicChest();
      chest.position.set(tr.pos.x, ty, tr.pos.z);
      this.scene.add(chest);
      this.frontierTreasureMeshes.set(tr.id, {
        def: tr,
        group: chest,
        pos: new THREE.Vector3(tr.pos.x, ty, tr.pos.z),
        collected: (this.progress.discoveredTreasureRoutes ?? []).includes(tr.id),
      });
    }

    // 3. Three Living World Traveling Caravans & Messengers
    for (const cv of TRAVELING_CARAVANS) {
      const cy = groundHeightAt(cv.pos.x, cv.pos.z);
      const accentNum = new THREE.Color(cv.accentHex).getHex();
      const wagon = buildCaravanMerchantModel(this.textures, accentNum);
      wagon.position.set(cv.pos.x, cy, cv.pos.z);
      this.scene.add(wagon);
      this.travelingCaravanMeshes.push({
        def: cv,
        group: wagon,
        pos: new THREE.Vector3(cv.pos.x, cy, cv.pos.z),
      });
    }

    // 4. Personal Adventurer's Haven Camp
    this.refreshCamp3D();
  }

  private buildExpansionXIVWorld(): void {
    // 1. Six Infinite Frontier Legendary Expedition Regions + 12 Environmental Puzzles + 6 Clue-Based Secrets (no auto map markers)
    for (const reg of INFINITE_EXPEDITION_REGIONS) {
      const ry = groundHeightAt(reg.center.x, reg.center.z);
      const accentNum = new THREE.Color(reg.accentHex).getHex();
      const built = buildInfiniteRegionLandmarkModel(this.textures, reg.kind, accentNum);
      built.group.position.set(reg.center.x, ry, reg.center.z);
      this.scene.add(built.group);
      this.infiniteRegionMeshes.set(reg.id, {
        def: reg,
        group: built.group,
        crystal: built.beacon,
        ring: built.ring,
        pos: new THREE.Vector3(reg.center.x, ry, reg.center.z),
        discovered: (this.progress.discoveredInfiniteRegions ?? []).includes(reg.id),
      });

      for (const pz of reg.puzzles) {
        const py = groundHeightAt(pz.pos.x, pz.pos.z);
        const mech = buildFrontierMechanismModel(this.textures, 'covenant_seal', accentNum);
        mech.group.position.set(pz.pos.x, py, pz.pos.z);
        this.scene.add(mech.group);
        this.infinitePuzzleMeshes.set(pz.id, {
          id: pz.id,
          regionId: reg.id,
          label: pz.label,
          group: mech.group,
          core: mech.core,
          ring: mech.ring,
          pos: new THREE.Vector3(pz.pos.x, py, pz.pos.z),
          rewardXp: pz.rewardXp,
          rewardGold: pz.rewardGold,
          solved: (this.progress.solvedInfinitePuzzles ?? []).includes(pz.id),
        });
      }

      // Secret clue-based shrine (discoverable by observation — subtle crystal sparkle, no map beacon)
      const cy = groundHeightAt(reg.secretCluePos.x, reg.secretCluePos.z);
      const clueGroup = new THREE.Group();
      const sparkle = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.65, 0),
        new THREE.MeshStandardMaterial({
          color: 0xfde047,
          emissive: 0xf59e0b,
          emissiveIntensity: 1.5,
          metalness: 0.5,
          roughness: 0.25,
        })
      );
      sparkle.position.y = 1.4;
      clueGroup.add(sparkle);
      clueGroup.position.set(reg.secretCluePos.x, cy, reg.secretCluePos.z);
      const alreadyFound = (this.progress.discoveredSecretClueSites ?? []).includes(reg.secretClueId);
      clueGroup.visible = !alreadyFound;
      this.scene.add(clueGroup);
      this.infiniteClueMeshes.set(reg.secretClueId, {
        id: reg.secretClueId,
        regionId: reg.id,
        title: reg.secretClueTitle,
        group: clueGroup,
        pos: new THREE.Vector3(reg.secretCluePos.x, cy, reg.secretCluePos.z),
        rewardGold: 260,
        rewardShards: 1,
        found: alreadyFound,
      });
    }

    // 2. Six Legendary World Raid Arena Monolith Rings
    for (const raid of LEGENDARY_WORLD_RAIDS) {
      const ay = groundHeightAt(raid.arenaCenter.x, raid.arenaCenter.z);
      const accentNum = new THREE.Color(raid.accentHex).getHex();
      const built = buildWorldRaidArenaModel(this.textures, accentNum);
      built.group.position.set(raid.arenaCenter.x, ay, raid.arenaCenter.z);
      this.scene.add(built.group);
      this.raidArenaMeshes.set(raid.id, {
        def: raid,
        group: built.group,
        core: built.centralSeal,
        pos: new THREE.Vector3(raid.arenaCenter.x, ay, raid.arenaCenter.z),
      });
    }

    // 3. Four Hidden Sky Landmarks for Dragonflight Mastery
    for (const sl of HIDDEN_SKY_LANDMARKS) {
      const sy = groundHeightAt(sl.pos.x, sl.pos.z) + sl.pos.y;
      const accentNum = new THREE.Color(sl.accentHex).getHex();
      const built = buildSkyLandmarkModel(accentNum);
      built.group.position.set(sl.pos.x, sy, sl.pos.z);
      this.scene.add(built.group);
      this.skyLandmarkMeshes.set(sl.id, {
        def: sl,
        group: built.group,
        crystal: built.core,
        pos: new THREE.Vector3(sl.pos.x, sy, sl.pos.z),
        discovered: (this.progress.discoveredSkyLandmarks ?? []).includes(sl.id),
      });
    }

    // 4. Relic Codex Ancient Artifacts placed on stone pedestals across Eldoria
    for (const rel of RELIC_CODEX_ARTIFACTS) {
      if (!rel.worldPos) continue;
      const ry = groundHeightAt(rel.worldPos.x, rel.worldPos.z);
      const relicGroup = new THREE.Group();
      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 8),
        new THREE.MeshStandardMaterial({ color: 0x3b352d, roughness: 0.85, metalness: 0.1 })
      );
      plinth.position.y = 0.5;
      relicGroup.add(plinth);
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 0),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(rel.accentHex),
          emissive: new THREE.Color(rel.accentHex),
          emissiveIntensity: 1.8,
          metalness: 0.6,
          roughness: 0.2,
        })
      );
      gem.position.y = 1.55;
      relicGroup.add(gem);
      relicGroup.position.set(rel.worldPos.x, ry, rel.worldPos.z);
      const discovered = Boolean(this.progress.relicCodex?.[rel.id]?.discovered);
      gem.visible = !discovered;
      this.scene.add(relicGroup);
      this.codexRelicMeshes.set(rel.id, {
        def: rel,
        group: relicGroup,
        pos: new THREE.Vector3(rel.worldPos.x, ry, rel.worldPos.z),
        discovered,
      });
    }

    this.buildEternalCrownWorld();
  }

  private buildEternalCrownWorld(): void {
    // 1. Five Ancient Civilization Regions + Multi-Stage Puzzles + Ancient Inscriptions
    for (const reg of ANCIENT_CIV_REGIONS) {
      const ry = groundHeightAt(reg.center.x, reg.center.z);
      const accentNum = new THREE.Color(reg.accentHex).getHex();
      const built = buildAncientCivilizationModel(this.textures, reg.id, accentNum);
      built.group.position.set(reg.center.x, ry, reg.center.z);
      this.scene.add(built.group);
      this.ancientRegionMeshes.set(reg.id, {
        def: reg,
        group: built.group,
        orb: built.orb,
        ring: built.ring,
        pos: new THREE.Vector3(reg.center.x, ry, reg.center.z),
        discovered: (this.progress.discoveredAncientRegions ?? []).includes(reg.id),
      });

      for (const pz of reg.puzzles) {
        const py = groundHeightAt(pz.pos.x, pz.pos.z);
        const mech = buildFrontierMechanismModel(this.textures, 'covenant_seal', accentNum);
        mech.group.position.set(pz.pos.x, py, pz.pos.z);
        this.scene.add(mech.group);
        this.ancientPuzzleMeshes.set(pz.id, {
          id: pz.id,
          regionId: reg.id,
          label: `Stage ${pz.stageNumber} · ${pz.label}`,
          group: mech.group,
          core: mech.core,
          ring: mech.ring,
          pos: new THREE.Vector3(pz.pos.x, py, pz.pos.z),
          rewardXp: pz.rewardXp,
          rewardGold: pz.rewardGold,
          solved: (this.progress.solvedAncientPuzzles ?? []).includes(pz.id),
        });
      }

      for (const insc of reg.inscriptions) {
        const iy = groundHeightAt(insc.pos.x, insc.pos.z);
        const stele = new THREE.Group();
        const slab = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 2.2, 0.34),
          new THREE.MeshStandardMaterial({ color: 0x3f3c4a, roughness: 0.72 })
        );
        slab.position.y = 1.1;
        const rune = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.28, 0),
          new THREE.MeshStandardMaterial({
            color: accentNum,
            emissive: accentNum,
            emissiveIntensity: 1.5,
          })
        );
        rune.position.y = 2.45;
        stele.add(slab, rune);
        stele.position.set(insc.pos.x, iy, insc.pos.z);
        this.scene.add(stele);
        this.ancientInscriptionMeshes.set(insc.id, {
          id: insc.id,
          regionId: reg.id,
          title: insc.title,
          excerpt: insc.excerpt,
          group: stele,
          pos: new THREE.Vector3(insc.pos.x, iy, insc.pos.z),
          read: (this.progress.readAncientInscriptions ?? []).includes(insc.id),
        });
      }
    }

    // 2. Five Fermix Ancient Dragon Sanctuaries
    for (const mem of FERMIX_ANCIENT_MEMORIES) {
      const sy = groundHeightAt(mem.pos.x, mem.pos.z);
      const accentNum = new THREE.Color(mem.accentHex).getHex();
      const built = buildDragonSanctuaryModel(this.textures, accentNum);
      built.group.position.set(mem.pos.x, sy, mem.pos.z);
      this.scene.add(built.group);
      this.dragonSanctuaryMeshes.set(mem.id, {
        def: mem,
        group: built.group,
        crystal: built.crystal,
        ring: built.ring,
        pos: new THREE.Vector3(mem.pos.x, sy, mem.pos.z),
        discovered: (this.progress.discoveredFermixMemories ?? []).includes(mem.id),
      });
    }

    // 3. Ten Kingdom Governance Regional Development 3D Structures (visible when built)
    for (const proj of REGIONAL_DEVELOPMENT_PROJECTS) {
      const py = groundHeightAt(proj.pos.x, proj.pos.z);
      const accentNum = new THREE.Color(proj.accentHex).getHex();
      const mesh = buildRegionalDevelopmentModel(this.textures, proj.structureKind, accentNum);
      mesh.position.set(proj.pos.x, py, proj.pos.z);
      mesh.visible = (this.progress.completedRegionalProjects ?? []).includes(proj.id);
      this.scene.add(mesh);
      this.regionalProjectMeshes.set(proj.id, mesh);
    }

    // 4. Eleven New Ancient History Relics placed on stone pedestals in the world
    for (const rel of ANCIENT_RELIC_CODEX_ARTIFACTS) {
      if (!rel.worldPos || this.codexRelicMeshes.has(rel.id)) continue;
      const ry = groundHeightAt(rel.worldPos.x, rel.worldPos.z);
      const relicGroup = new THREE.Group();
      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 1.0, 8),
        new THREE.MeshStandardMaterial({ color: 0x3b352d, roughness: 0.85, metalness: 0.1 })
      );
      plinth.position.y = 0.5;
      relicGroup.add(plinth);
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 0),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(rel.accentHex),
          emissive: new THREE.Color(rel.accentHex),
          emissiveIntensity: 1.85,
          metalness: 0.65,
          roughness: 0.2,
        })
      );
      gem.position.y = 1.55;
      relicGroup.add(gem);
      relicGroup.position.set(rel.worldPos.x, ry, rel.worldPos.z);
      const discovered = Boolean(this.progress.relicCodex?.[rel.id]?.discovered);
      gem.visible = !discovered;
      this.scene.add(relicGroup);
      this.codexRelicMeshes.set(rel.id, {
        def: rel,
        group: relicGroup,
        pos: new THREE.Vector3(rel.worldPos.x, ry, rel.worldPos.z),
        discovered,
      });
    }
  }

  public refreshRegionalProjects3D(): void {
    const built = this.progress.completedRegionalProjects ?? [];
    for (const [id, group] of this.regionalProjectMeshes.entries()) {
      group.visible = built.includes(id);
    }
  }

  public startCrownTrial(trialId: CrownTrialId, modifiers: CrownTrialModifierId[] = []): void {
    const def = CROWN_TRIALS.find((t) => t.id === trialId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    this.clearRaidStructures();
    const center = new THREE.Vector3(
      def.arenaPos.x,
      groundHeightAt(def.arenaPos.x, def.arenaPos.z),
      def.arenaPos.z
    );
    this.fastTravelTo(center.x, center.z + 14, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    const dmgScale = modifiers.includes('ctmod_iron_resolve') ? 1.2 : 1.0;
    this.activeTrialState = {
      id: def.id,
      title: def.title,
      mode: 'crown_trial',
      crownTrialDef: def,
      crownTrialModifiers: modifiers,
      championParries: 0,
      championDodges: 0,
      championCombos: 0,
      championDragonAssists: 0,
      championStartSwings: this.swingsAttempted,
      championStartLanded: this.swingsLanded,
      stageLabel: def.stages[0],
      center,
      wave: 1,
      totalWaves: def.stages.length,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 7.5,
    };

    const pool: EnemyArchetype[] = ['royal_soldier', 'dark_knight', 'elite_covenant_sentinel'];
    for (let i = 0; i < 3; i++) {
      this.spawnLegendaryElite(
        pool[i % pool.length],
        center,
        (i / 3) * Math.PI * 2,
        12,
        def.kingdom,
        1.1,
        dmgScale
      );
    }
    this.audio.playCrownTrialFanfare('gold');
    this.showToast(`CROWN TRIAL BEGINS: ${def.title}! Master ${def.disciplines.join(' · ')}!`, 4.6);
  }

  public startSiegeOperation(siegeId: SiegeOperationId, isChained = false): void {
    const def = SIEGE_OPERATIONS.find((s) => s.id === siegeId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    this.clearRaidStructures();
    const center = new THREE.Vector3(def.pos.x, groundHeightAt(def.pos.x, def.pos.z), def.pos.z);
    this.fastTravelTo(center.x, center.z + 15, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    this.activeTrialState = {
      id: def.id,
      title: `Siege Operation · ${def.title}`,
      mode: 'siege_op',
      siegeDef: def,
      siegeCiviliansPct: 100,
      siegeChained: isChained,
      stageLabel: def.stages[0],
      center,
      wave: 1,
      totalWaves: def.stages.length,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 8.0,
    };

    const siegePool: EnemyArchetype[] = ['dark_knight', 'masked_rider', 'elite_flamebreaker', 'elite_void_stalker'];
    for (let i = 0; i < 4; i++) {
      this.spawnLegendaryElite(
        siegePool[i % siegePool.length],
        center,
        (i / 4) * Math.PI * 2,
        13,
        def.kingdom,
        1.05,
        1.0
      );
    }
    this.audio.playSiegeHorn(true);
    this.showToast(`KINGDOMS UNDER SIEGE: ${def.title}! Protect civilians & repel the incursion!`, 4.8);
  }

  public startEternalArena(
    formatId: EternalArenaFormatId,
    difficulty: ChampionDifficultyTier = 'standard'
  ): void {
    const def = ETERNAL_ARENA_FORMATS.find((f) => f.id === formatId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    this.clearRaidStructures();
    const center = new THREE.Vector3(34, groundHeightAt(34, 96), 96);
    this.fastTravelTo(center.x, center.z + 14, `Eternal Arena · ${def.title}`);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    const diffScale = difficulty === 'legendary' ? 1.45 : difficulty === 'master' ? 1.22 : 1.0;
    this.activeTrialState = {
      id: def.id,
      title: `Eternal Arena · ${def.title}`,
      mode: 'eternal_arena',
      eternalArenaDef: def,
      eternalArenaDifficulty: difficulty,
      championParries: 0,
      championDodges: 0,
      championCombos: 0,
      championDragonAssists: 0,
      championStartSwings: this.swingsAttempted,
      championStartLanded: this.swingsLanded,
      stageLabel: `${difficulty.toUpperCase()} · Round 1/${def.waves}`,
      center,
      wave: 1,
      totalWaves: def.waves,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 7.5,
    };

    const arenaPool: EnemyArchetype[] =
      formatId === 'arena_elite_duel'
        ? ['elite_dread_commander']
        : formatId === 'arena_random_tactical'
        ? (['elite_void_stalker', 'elite_flamebreaker', 'elite_covenant_sentinel', 'elite_sky_reaver'] as EnemyArchetype[]).sort(
            () => Math.random() - 0.5
          )
        : ['elite_flamebreaker', 'elite_void_stalker', 'elite_covenant_sentinel'];

    const count = formatId === 'arena_elite_duel' ? 1 : 3;
    for (let i = 0; i < count; i++) {
      this.spawnLegendaryElite(
        arenaPool[i % arenaPool.length],
        center,
        (i / Math.max(1, count)) * Math.PI * 2,
        11.5,
        'aurevian',
        formatId === 'arena_elite_duel' ? diffScale * 1.45 : diffScale,
        diffScale * 0.95,
        formatId === 'arena_elite_duel' ? 'Eternal Arena Grand Duelist' : undefined,
        formatId === 'arena_elite_duel' ? 'Championship Contender' : undefined,
        formatId === 'arena_elite_duel'
      );
    }
    this.audio.playArenaFanfare(true);
    this.showToast(`ETERNAL ARENA (${difficulty.toUpperCase()}): ${def.title}! ${def.optionalGoalLabel}`, 4.6);
  }

  public startFermixLegacyTrial(trialId: FermixLegacyTrialId): void {
    const def = FERMIX_LEGACY_TRIALS.find((t) => t.id === trialId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    this.clearRaidStructures();
    const center = new THREE.Vector3(
      def.startPos.x,
      groundHeightAt(def.startPos.x, def.startPos.z),
      def.startPos.z
    );
    this.fastTravelTo(center.x, center.z + 13, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    if (def.kind === 'aerial_precision') {
      this.summonAndMountDragon();
    }

    this.activeTrialState = {
      id: def.id,
      title: `Fermix Legacy · ${def.title}`,
      mode: 'fermix_legacy',
      fermixLegacyDef: def,
      championDragonAssists: 0,
      stageLabel: def.subtitle,
      center,
      wave: 1,
      totalWaves: 2,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 8.5,
    };

    const legacyPool: EnemyArchetype[] = ['elite_sky_reaver', 'elite_covenant_sentinel', 'elite_flamebreaker'];
    for (let i = 0; i < 3; i++) {
      this.spawnLegendaryElite(
        legacyPool[i % legacyPool.length],
        center,
        (i / 3) * Math.PI * 2,
        13,
        def.kingdom,
        1.05,
        0.95
      );
    }
    this.audio.playDragonVocalization('warcry');
    this.showToast(`Fermix Ancient Guardian Trial: ${def.title}! Use Fermix’s Tactical Commands!`, 4.4);
  }

  public setTouchTimingFeedback(
    action: string,
    quality: 'perfect' | 'good' | 'early' | 'late',
    msDelta: number
  ): void {
    this.touchTimingHint = { action, quality, msDelta };
    this.touchTimingHintTimer = 1.6;
  }

  public startWorldRaid(raidId: WorldRaidId, modifiers: RaidDifficultyModifierId[] = []): void {
    const def = LEGENDARY_WORLD_RAIDS.find((r) => r.id === raidId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    this.clearRaidStructures();
    const center = new THREE.Vector3(
      def.arenaCenter.x,
      groundHeightAt(def.arenaCenter.x, def.arenaCenter.z),
      def.arenaCenter.z
    );
    this.fastTravelTo(center.x, center.z + 16, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    const accentNum = new THREE.Color(def.accentHex).getHex();
    const raidStructures: NonNullable<typeof this.activeTrialState>['raidStructures'] = [];
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      const sx = center.x + Math.cos(a) * 14;
      const sz = center.z + Math.sin(a) * 14;
      const sy = groundHeightAt(sx, sz);
      const sg = new THREE.Group();
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 1.05, 4.4, 7),
        new THREE.MeshStandardMaterial({ color: 0x2f2a32, roughness: 0.78, metalness: 0.25 })
      );
      pillar.position.y = 2.2;
      sg.add(pillar);
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.85, 0),
        new THREE.MeshStandardMaterial({
          color: accentNum,
          emissive: accentNum,
          emissiveIntensity: 2.1,
          roughness: 0.2,
          metalness: 0.5,
        })
      );
      orb.position.y = 5.1;
      sg.add(orb);
      sg.position.set(sx, sy, sz);
      this.scene.add(sg);
      raidStructures.push({
        id: `${def.id}_struct_${i}`,
        group: sg,
        orb,
        pos: new THREE.Vector3(sx, sy, sz),
        cleared: false,
      });
    }

    const hpMult = modifiers.includes('rmod_titan_fortitude') ? 1.3 : 1.0;
    const dmgMult = modifiers.includes('rmod_ascendant_fury') ? 1.25 : 1.0;

    this.activeTrialState = {
      id: def.id,
      title: `World Raid · ${def.title}`,
      mode: 'world_raid',
      raidDef: def,
      raidModifiers: modifiers,
      raidPhase: 1,
      raidStructures,
      raidSealIntegrity: 100,
      raidFermixAssist: def.fermixCoopRole,
      stageLabel: `Phase 1/${def.phases} · ${def.bossName}`,
      center,
      wave: 1,
      totalWaves: def.phases,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 6.5,
    };

    // Spawn Phase 1 Raid Boss + Escorts
    this.spawnLegendaryElite(
      def.bossArchetype,
      center,
      0,
      11,
      def.kingdom,
      1.75 * hpMult,
      1.25 * dmgMult,
      def.bossName,
      def.bossTitle,
      true
    );
    this.spawnLegendaryElite('elite_flamebreaker', center, 2.1, 14, def.kingdom, 0.95 * hpMult, 1.0 * dmgMult);
    this.spawnLegendaryElite('elite_covenant_sentinel', center, -2.1, 14, def.kingdom, 0.95 * hpMult, 1.0 * dmgMult);
    this.audio.playRaidHorn();
    this.showToast(`WORLD RAID BEGINS: ${def.bossName}! Interact or command Fermix to disrupt Raid Structures!`, 5.0);
  }

  public startChampionTrial(challengeId: string, tier: ChampionDifficultyTier = 'standard'): void {
    const def = HALL_OF_CHAMPIONS_CHALLENGES.find((c) => c.id === challengeId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    this.clearRaidStructures();
    const center = new THREE.Vector3(
      def.arenaCenter.x,
      groundHeightAt(def.arenaCenter.x, def.arenaCenter.z),
      def.arenaCenter.z
    );
    this.fastTravelTo(center.x, center.z + 13, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    const tierScale = tier === 'legendary' ? 1.48 : tier === 'master' ? 1.24 : 1.0;
    this.activeTrialState = {
      id: def.id,
      title: `Hall of Champions · ${def.title}`,
      mode: 'champion_trial',
      championDef: def,
      championTier: tier,
      championHitsTaken: 0,
      championParries: 0,
      championDodges: 0,
      championCombos: 0,
      championDragonAssists: 0,
      championStartSwings: this.swingsAttempted,
      championStartLanded: this.swingsLanded,
      stageLabel: `${tier.toUpperCase()} TIER · Wave 1/${def.waveCount}`,
      center,
      wave: 1,
      totalWaves: def.waveCount,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 7.5,
    };

    const champPool: EnemyArchetype[] = [
      'elite_flamebreaker',
      'elite_void_stalker',
      'elite_covenant_sentinel',
      'elite_dread_commander',
    ];
    for (let i = 0; i < 3; i++) {
      this.spawnLegendaryElite(
        champPool[i % champPool.length],
        center,
        (i / 3) * Math.PI * 2,
        12,
        def.kingdom,
        tierScale,
        tierScale * 0.92
      );
    }
    this.audio.playRaidHorn();
    this.showToast(`Hall of Champions (${tier.toUpperCase()}): ${def.title}! Master precision, dodges & counters!`, 4.2);
  }

  public startLivingThreatEvent(eventId: string): void {
    const def = LIVING_THREAT_EVENTS.find((e) => e.id === eventId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    this.clearRaidStructures();
    const center = new THREE.Vector3(
      def.pos.x,
      groundHeightAt(def.pos.x, def.pos.z),
      def.pos.z
    );
    this.fastTravelTo(center.x, center.z + 14, def.title);
    this.activeTrialState = {
      id: def.id,
      title: `Living Threat · ${def.title}`,
      mode: 'trial',
      livingThreatDef: def,
      stageLabel: def.category,
      center,
      wave: 1,
      totalWaves: 1,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 8.0,
    };
    const levelScale = 1 + Math.max(0, this.progress.level - 1) * 0.04;
    const count = Math.max(3, def.enemyArchetypes.length);
    for (let i = 0; i < count; i++) {
      this.spawnLegendaryElite(
        def.enemyArchetypes[i % def.enemyArchetypes.length],
        center,
        (i / count) * Math.PI * 2,
        12 + (i % 2) * 3,
        def.kingdom,
        levelScale,
        1.0 + (this.progress.ngPlusCycle ?? 0) * 0.15,
        i === 0 ? `${def.title} Vanguard` : undefined,
        i === 0 ? 'Living World Threat Leader' : undefined,
        i === 0
      );
    }
    this.audio.playRaidHorn();
    this.showToast(`Living Threat Engaged: ${def.title}! ${def.bonusObjectiveLabel}`, 4.6);
  }

  public triggerCampSparring(): void {
    const site = CAMP_SITES.find((s) => s.id === this.progress.campState?.activeLocation) ?? CAMP_SITES[0];
    this.fastTravelTo(site.pos.x + 8, site.pos.z + 10, "Adventurer's Haven Training Ground");
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;
    this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.4, this.playerPos.z, 0xf5b942, 16);
    this.audio.playCompanionChime();
    this.showToast("Training Ground ready! Practice combos, parries & dragon assists at camp!", 3.6);
  }

  public performFermixCampMoment(momentId: string): void {
    const m = FERMIX_CAMP_MOMENTS.find((x) => x.id === momentId);
    if (!m) return;
    this.audio.playDragonVocalization(m.id === 'moment_sky_call' ? 'chime' : 'purr');
    this.spawnBurst(this.fermixPos.x, this.fermixPos.y + 2.1, this.fermixPos.z, 0xf59e0b, 20);
    this.hp = Math.min(this.maxHp, this.hp + 25);
    this.stamina = this.maxStamina;
    this.livingWorldCallout = `Fermix · ${m.label}`;
    this.livingWorldCalloutTimer = 5.0;
    this.showToast(`${m.label}: ${m.animationNote}`, 4.2);
  }

  private clearRaidStructures(): void {
    if (this.activeTrialState?.raidStructures) {
      for (const rs of this.activeTrialState.raidStructures) {
        this.scene.remove(rs.group);
      }
      this.activeTrialState.raidStructures = undefined;
    }
  }

  public refreshCamp3D(): void {
    const cs = this.progress.campState;
    if (!cs) return;
    const sig = `${cs.activeLocation}|${cs.activeTheme ?? 'theme_aurevian'}|${cs.unlockedUpgrades.join(',')}|${cs.activeDecorations.join(',')}|${cs.displayedTrophies.join(',')}|${(cs.hallOfMemoriesRelics ?? []).join(',')}`;
    if (this.adventurerCampObj && this.adventurerCampObj.signature === sig) return;
    if (this.adventurerCampObj) {
      this.scene.remove(this.adventurerCampObj.group);
      this.adventurerCampObj = null;
    }
    if (this.hallOfMemoriesGroup) {
      this.scene.remove(this.hallOfMemoriesGroup);
      this.hallOfMemoriesGroup = null;
    }
    const site = CAMP_SITES.find((s) => s.id === cs.activeLocation) ?? CAMP_SITES[0];
    const cy = groundHeightAt(site.pos.x, site.pos.z);
    const built = buildAdventurerCampModel(this.textures, cs);
    built.group.position.set(site.pos.x, cy, site.pos.z);
    this.scene.add(built.group);
    const hasHall = cs.unlockedUpgrades.includes('camp_hall_of_memories');
    const hasSanctuary = cs.unlockedUpgrades.includes('camp_fermix_sanctuary');
    if (hasHall || hasSanctuary) {
      const hallGroup = buildHallOfMemoriesModel(
        this.textures,
        hasHall,
        hasSanctuary,
        (cs.hallOfMemoriesRelics ?? []).length
      );
      hallGroup.position.set(site.pos.x, cy, site.pos.z);
      this.scene.add(hallGroup);
      this.hallOfMemoriesGroup = hallGroup;
    }
    this.adventurerCampObj = {
      group: built.group,
      fireFlame: built.fireFlame,
      fireLight: built.fireLight,
      pos: new THREE.Vector3(site.pos.x, cy, site.pos.z),
      signature: sig,
    };
  }

  public restAtCamp(advanceTimeFraction = 0.25): void {
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;
    this.timeOfDay = (this.timeOfDay + advanceTimeFraction) % 1;
    this.audio.playMagicCast('light');
    this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.2, this.playerPos.z, 0xffa73b, 18);
    this.showToast('Rested at your Adventurer’s Haven — Vitality, Stamina & Aether restored!', 3.6);
  }

  public startGrandmasterExam(examId: string): void {
    const def = GRANDMASTER_EXAMS.find((g) => g.id === examId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    const center = new THREE.Vector3(
      def.arenaCenter.x,
      groundHeightAt(def.arenaCenter.x, def.arenaCenter.z),
      def.arenaCenter.z
    );
    this.fastTravelTo(center.x, center.z + 12, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;
    const wave1 = def.enemyWaves[0];
    this.activeTrialState = {
      id: def.id,
      title: def.title,
      mode: 'grandmaster_exam',
      grandmasterDef: def,
      gmParryCount: 0,
      gmSpellSyncCount: 0,
      gmDragonAssistCount: 0,
      stageLabel: wave1?.label ?? 'Phase I',
      center,
      wave: 1,
      totalWaves: def.enemyWaves.length,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 10,
    };
    this.spawnGrandmasterWave(def, 0, center);
    this.audio.playBossTelegraph();
    this.showToast(`${def.title} begins! ${def.optionalObjectiveLabel}`, 4.5);
  }

  private spawnGrandmasterWave(def: GrandmasterExamDef, waveIdx: number, center: THREE.Vector3): void {
    const w = def.enemyWaves[waveIdx];
    if (!w) return;
    const pool: LegendaryEnemyArchetypeId[] = [
      'elite_covenant_sentinel',
      'elite_void_stalker',
      'elite_flamebreaker',
      'elite_dread_commander',
    ];
    for (let i = 0; i < w.count; i++) {
      const arch = w.includeCommander && i === 0 ? 'elite_dread_commander' : pool[i % pool.length];
      this.spawnLegendaryElite(
        arch,
        center,
        (i / Math.max(1, w.count)) * Math.PI * 2,
        12 + (i % 2) * 3,
        def.kingdom,
        1.12 + waveIdx * 0.14,
        1.05 + waveIdx * 0.08,
        w.includeCommander && i === 0 && w.bossVariationName ? w.bossVariationName : undefined,
        w.includeCommander && i === 0 ? 'Grandmaster Exam Challenger' : undefined,
        Boolean(w.includeCommander && i === 0)
      );
    }
  }

  public startDragonCoopTrial(trialId: string): void {
    const def = DRAGON_COOP_TRIALS.find((t) => t.id === trialId);
    if (!def) return;
    this.audio.unlock();
    this.clearDragonCoopTrial();
    this.fastTravelTo(def.startPos.x, def.startPos.z, def.title);
    if (!this.isRidingDragon) {
      this.summonAndMountDragon();
    }
    this.fermixPos.y = Math.max(this.fermixPos.y, groundHeightAt(def.startPos.x, def.startPos.z) + 16);
    const accentNum = new THREE.Color(def.accentHex).getHex();
    const rings: Array<{ group: THREE.Group; pos: THREE.Vector3; passed: boolean }> = [];
    for (let i = 0; i < def.ringCount; i++) {
      const angle = (i / def.ringCount) * Math.PI * 1.45;
      const dist = 28 + i * 24;
      const rx = def.startPos.x + Math.sin(angle) * dist * 0.72;
      const rz = def.startPos.z - Math.cos(angle) * dist * 0.72;
      const isLastLanding = i === def.ringCount - 1 && def.focus === 'Controlled Landing';
      const ry = groundHeightAt(rx, rz) + (isLastLanding ? 4.5 : 16 + Math.sin(i * 1.1) * 7);
      const rg = new THREE.Group();
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(isLastLanding ? 6.5 : 5.4, 0.34, 8, 26),
        new THREE.MeshStandardMaterial({
          color: accentNum,
          emissive: accentNum,
          emissiveIntensity: 1.85,
          roughness: 0.2,
        })
      );
      if (isLastLanding) torus.rotation.x = Math.PI / 2;
      rg.add(torus);
      rg.position.set(rx, ry, rz);
      this.scene.add(rg);
      rings.push({ group: rg, pos: new THREE.Vector3(rx, ry, rz), passed: false });
    }
    this.activeDragonCoopTrial = { def, rings, elapsedSec: 0 };
    this.audio.playDragonRoar();
    this.showToast(`${def.title} started! Fly through all ${def.ringCount} beacons!`, 4.2);
  }

  private clearDragonCoopTrial(): void {
    if (!this.activeDragonCoopTrial) return;
    for (const r of this.activeDragonCoopTrial.rings) {
      this.scene.remove(r.group);
    }
    this.activeDragonCoopTrial = null;
  }

  public celebrateKingdomFestival(kingdom: KingdomId): void {
    const fest = KINGDOM_FESTIVALS.find((f) => f.kingdom === kingdom);
    if (!fest) return;
    this.audio.unlock();
    this.fastTravelTo(fest.pos.x, fest.pos.z + 8, fest.name);
    this.hp = this.maxHp;
    this.magic = this.maxMagic;
    this.stamina = this.maxStamina;
    this.activeFestivalName = fest.name;
    this.activeFestivalTimer = 45;
    const cNum = new THREE.Color(fest.accentHex).getHex();
    this.audio.playQuestComplete();
    this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, cNum, 16);
    this.spawnBurst(this.playerPos.x, this.playerPos.y + 4.5, this.playerPos.z, cNum, 26);
    this.setBattlefieldDialogue(KINGDOMS[kingdom].name, fest.npcQuote, fest.accentHex);
    this.showToast(`${fest.name} — ${fest.blessingText}!`, 4.6);
  }

  private spawnTrialWave(
    center: THREE.Vector3,
    wave: number,
    kingdom: KingdomId,
    isFinalBossWave: boolean,
    bossName?: string,
    bossTitle?: string
  ): void {
    this.clearTrialEnemies();
    const count = isFinalBossWave ? 1 : Math.min(5, 2 + wave);
    const archetypes: EnemyArchetype[] =
      kingdom === 'drakemoor'
        ? ['corrupted_dragon', 'dark_knight', 'masked_rider']
        : kingdom === 'thornhelm'
        ? ['giant_warrior', 'dark_knight', 'undead_warrior']
        : kingdom === 'ebonreach'
        ? ['dark_creature', 'undead_warrior', 'dark_knight']
        : kingdom === 'silverwyn'
        ? ['magical_guardian', 'sky_drake', 'masked_rider']
        : ['royal_soldier', 'dark_knight', 'masked_rider'];

    for (let i = 0; i < count; i++) {
      const angle = (i / Math.max(1, count)) * Math.PI * 2;
      const dist = isFinalBossWave ? 14 : 13 + (i % 2) * 4;
      const ex = center.x + Math.cos(angle) * dist;
      const ez = center.z + Math.sin(angle) * dist;
      const ey = groundHeightAt(ex, ez);
      const archetype: EnemyArchetype = isFinalBossWave
        ? kingdom === 'drakemoor'
          ? 'boss_cindermaw'
          : kingdom === 'ebonreach'
          ? 'boss_vexor'
          : 'boss_malrik'
        : archetypes[i % archetypes.length];
      const built = buildEnemyModel(this.textures, archetype);
      const isFlying = archetype === 'sky_drake' || archetype === 'corrupted_dragon' || archetype === 'boss_cindermaw';
      built.root.position.set(ex, isFlying ? ey + 12 : ey, ez);
      this.scene.add(built.root);

      const scaleHp = isFinalBossWave ? 260 + wave * 65 : 85 + wave * 24;
      const entity: EnemyEntity = {
        id: `trial_enemy_${Date.now()}_${i}`,
        archetype,
        name: isFinalBossWave ? bossName ?? 'Trial Guardian' : `Trial Vanguard ${i + 1}`,
        title: isFinalBossWave ? bossTitle ?? 'Endgame Champion' : `Wave ${wave}`,
        isBoss: isFinalBossWave,
        isFlying,
        kingdom,
        homePos: new THREE.Vector3(ex, isFlying ? ey + 12 : ey, ez),
        pos: new THREE.Vector3(ex, isFlying ? ey + 12 : ey, ez),
        yaw: 0,
        hp: scaleHp,
        maxHp: scaleHp,
        damage: isFinalBossWave ? 20 + wave * 3 : 11 + wave * 2,
        aggroRange: 55,
        attackRange: isFinalBossWave ? 4.4 : 3.2,
        attackCooldown: 1.5,
        stunTimer: 0,
        blockingTimer: 0,
        hitFlash: 0,
        alive: true,
        respawnTimer: 99999,
        rig: built,
        dragonRig: undefined,
        root: built.root,
        phase: 1,
        xpReward: isFinalBossWave ? 140 : 45,
        goldReward: isFinalBossWave ? 110 : 30,
        telegraphTimer: 0,
        isTrialEnemy: true,
      };
      this.enemies.push(entity);
      this.trialEnemies.push(entity);
    }
  }

  public startTrial(trialId: string): void {
    const def = ALL_TRIALS.find((t) => t.id === trialId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    const center = new THREE.Vector3(
      def.arenaCenter.x,
      groundHeightAt(def.arenaCenter.x, def.arenaCenter.z),
      def.arenaCenter.z
    );
    this.fastTravelTo(center.x, center.z + 10, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    this.activeTrialState = {
      id: def.id,
      title: def.title,
      mode: 'trial',
      trialDef: def,
      center,
      wave: 1,
      totalWaves: def.waves,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 8.5,
    };
    const isFinal = def.waves === 1;
    this.spawnTrialWave(center, 1, def.kingdom, isFinal, def.guardianName, def.guardianTitle);
    this.audio.playBossTelegraph();
    this.showToast(`${def.title} begun — Defeat all waves!`, 3.6);
  }

  public startEndlessArena(): void {
    this.audio.unlock();
    this.clearTrialEnemies();
    const center = new THREE.Vector3(24, groundHeightAt(24, 96), 96);
    this.fastTravelTo(center.x, center.z + 10, 'Endless Challenge Arena');
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    this.activeTrialState = {
      id: 'endless_arena',
      title: 'Endless Challenge Mode',
      mode: 'endless',
      center,
      wave: 1,
      totalWaves: 999,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 11,
    };
    this.spawnTrialWave(center, 1, 'aurevian', false);
    this.audio.playBossTelegraph();
    this.showToast('Endless Challenge Mode — Survive as many waves as you can!', 3.8);
  }

  public startBossRematch(
    bossId: string,
    mythic = false,
    modifiers: BossModifierId[] = []
  ): void {
    const def = BOSS_CODEX_ENTRIES.find((b) => b.id === bossId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    this.activeRematchModifiers = [...modifiers];
    const skyY = def.id === 'boss_tempest_archon' ? 36 : 0;
    const center = new THREE.Vector3(
      def.pos.x,
      groundHeightAt(def.pos.x, def.pos.z) + skyY,
      def.pos.z
    );
    this.fastTravelTo(center.x, center.z + 12, `${mythic ? 'Mythic ' : ''}Rematch: ${def.name}`);
    if (skyY > 0) {
      this.playerPos.y = center.y;
      this.fermixPos.set(center.x + 6, center.y + 1, center.z + 8);
    }
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;

    const modDefs = ALL_CRUCIBLE_MODIFIERS.filter((m) => modifiers.includes(m.id));
    const modHpMult = modDefs.reduce((acc, m) => acc * m.bossHpMult, 1);
    this.crucibleFlasksRemaining = modifiers.includes('mod_scarce_flasks') ? 2 : null;

    // Spawn interactive Boss Arena Environmental Opportunity Crystal (11m flank offset)
    if (this.bossArenaOpportunity) {
      this.scene.remove(this.bossArenaOpportunity.group);
      this.bossArenaOpportunity = null;
    }
    const oppX = center.x - 10.5;
    const oppZ = center.z + 5.5;
    const oppY = skyY > 0 ? center.y : groundHeightAt(oppX, oppZ);
    const oppGroup = new THREE.Group();
    const oppBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.5, 0.55, 8),
      new THREE.MeshStandardMaterial({ color: 0x303846, roughness: 0.72, metalness: 0.25 })
    );
    oppBase.position.y = 0.27;
    oppGroup.add(oppBase);
    const oppCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.9, 0),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.75,
        roughness: 0.2,
        metalness: 0.55,
      })
    );
    oppCrystal.position.y = 1.65;
    oppGroup.add(oppCrystal);
    const oppLight = new THREE.PointLight(0x38bdf8, 2.2, 16);
    oppLight.position.y = 1.9;
    oppGroup.add(oppLight);
    oppGroup.position.set(oppX, oppY, oppZ);
    this.scene.add(oppGroup);
    this.bossArenaOpportunity = {
      group: oppGroup,
      crystal: oppCrystal,
      pos: new THREE.Vector3(oppX, oppY, oppZ),
      label: 'Detonate Aether Conduit Crystal (Exposes Boss!)',
      active: true,
      cooldown: 0,
    };

    this.activeTrialState = {
      id: `rematch_${def.id}${mythic ? '_mythic' : ''}`,
      title: `${mythic ? 'Mythic ' : ''}Rematch: ${def.name}`,
      mode: 'rematch',
      rematchBossId: def.id,
      isMythic: mythic,
      mythicRewardGold: def.mythicRewardGold,
      rematchModifiers: [...modifiers],
      center,
      wave: 1,
      totalWaves: 1,
      elapsedSec: 0,
      score: 0,
      hazardTimer: mythic ? 6.5 : 9.5,
    };
    this.spawnTrialWave(
      center,
      mythic ? 4 : 2,
      def.kingdom,
      true,
      def.name,
      mythic ? 'Mythic Boss Rematch' : 'Legendary Rematch'
    );
    if (this.trialEnemies[0]) {
      const bossEnt = this.trialEnemies[0];
      bossEnt.archetype = def.id as EnemyArchetype;
      bossEnt.rematchModifiers = [...modifiers];
      const hpScale = (mythic ? 1.45 : 1.0) * modHpMult;
      bossEnt.maxHp = Math.round(bossEnt.maxHp * hpScale);
      bossEnt.hp = bossEnt.maxHp;
      if (mythic) {
        bossEnt.damage = Math.round(bossEnt.damage * 1.35);
      }
    }
    this.audio.playBossTelegraph();
    const modTag = modDefs.length > 0 ? ` [${modDefs.map((m) => m.name).join(' · ')}]` : '';
    const loneHint = modifiers.includes('mod_lone_blade') ? ' · Lone Champion Active' : '';
    this.showToast(
      `${mythic ? 'MYTHIC ' : ''}Crucible Rematch vs ${def.name}${modTag}${loneHint}!`,
      4.0
    );
  }

  public startDragonArena(arenaId: string): void {
    const def = DRAGON_ARENA_CHALLENGES.find((a) => a.id === arenaId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    const skyY = def.id === 'arena_skyborne_gauntlet' ? 36 : 0;
    const center = new THREE.Vector3(
      def.arenaCenter.x,
      groundHeightAt(def.arenaCenter.x, def.arenaCenter.z) + skyY,
      def.arenaCenter.z
    );
    this.fastTravelTo(center.x, center.z + 12, def.title);
    if (skyY > 0) {
      this.playerPos.y = center.y;
      this.fermixPos.set(center.x + 5, center.y + 4, center.z + 8);
    }
    if (def.mountRequired && !this.isRidingDragon) {
      this.summonAndMountDragon();
      this.fermixPos.y = Math.max(this.fermixPos.y, center.y + 14);
    }
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;
    this.dragonStamina = this.dragonMaxStamina;

    this.activeTrialState = {
      id: def.id,
      title: `Dragon Arena: ${def.title}`,
      mode: 'dragon_arena',
      arenaDef: def,
      center,
      wave: 1,
      totalWaves: def.waves,
      elapsedSec: 0,
      score: 0,
      hazardTimer: 9.0,
    };
    this.spawnTrialWave(
      center,
      1,
      def.mountRequired ? 'drakemoor' : def.kingdom,
      false,
      `${def.title} Sovereign`,
      def.modeLabel
    );
    this.audio.playDragonRoar();
    this.showToast(`${def.title} begun (${def.modeLabel})!`, 3.8);
  }

  public exitTrial(): void {
    const hadAny = Boolean(this.activeTrialState || this.activeWarState || this.activeTrainingState);
    if (!hadAny) return;
    if (this.activeTrialState && this.activeTrialState.mode === 'endless' && this.activeTrialState.wave > 1) {
      this.callbacks.onUpdateEndlessRecord(
        this.activeTrialState.wave - 1,
        this.activeTrialState.score
      );
    }
    this.clearTrialEnemies();
    this.clearWarAndTrainingAssets();
    this.activeTrialState = null;
    this.activeWarState = null;
    this.activeTrainingState = null;
    this.showToast('Left Combat Arena safely', 2.2);
  }

  // --- EXPANSION VII: WAR OF DRAGONS — LEGENDARY WAR ENCOUNTERS & COMBAT TRAINING ARENA ---
  private setBattlefieldDialogue(speaker: string, text: string, accentHex = '#f5b942'): void {
    this.battlefieldDialogue = { speaker, text, accentHex };
    this.battlefieldDialogueTimer = 4.6;
  }

  private hasCombatTechnique(techId: string): boolean {
    if (this.activeTrainingState) return true; // All techniques usable in Training Arena!
    return (this.progress.unlockedTechniques ?? []).includes(techId);
  }

  private clearWarAndTrainingAssets(): void {
    for (const a of this.battlefieldAllies) {
      this.scene.remove(a.root);
    }
    this.battlefieldAllies = [];
    for (const c of this.captiveCages) {
      this.scene.remove(c.group);
    }
    this.captiveCages = [];
    for (let i = this.combatHazards.length - 1; i >= 0; i--) {
      if (this.combatHazards[i].isTemporary) {
        this.scene.remove(this.combatHazards[i].group);
        this.combatHazards.splice(i, 1);
      }
    }
  }

  private buildSiegeEngineMesh(style: WarEncounterDef['formationStyle'], accentHex: number): THREE.Group {
    const g = new THREE.Group();
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.78, metalness: 0.35 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 1.4,
      roughness: 0.3,
    });
    if (style === 'siege_vanguard') {
      // Shadow Runestone Obelisk
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 1.1, 6), darkMat);
      base.position.y = 0.55;
      g.add(base);
      const spire = new THREE.Mesh(new THREE.OctahedronGeometry(1.2, 0), darkMat);
      spire.scale.set(0.85, 3.0, 0.85);
      spire.position.y = 3.2;
      g.add(spire);
      const core = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.14, 8, 18), glowMat);
      core.rotation.x = Math.PI / 2;
      core.position.y = 2.8;
      g.add(core);
    } else {
      // Siege Trebuchet / Battering Ram / Caldera Cannon
      const frame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 2.4), darkMat);
      frame.position.y = 0.9;
      g.add(frame);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.6, 0.45), darkMat);
      arm.position.set(0, 2.6, 0);
      arm.rotation.x = 0.32;
      g.add(arm);
      const payload = new THREE.Mesh(new THREE.SphereGeometry(0.65, 10, 8), glowMat);
      payload.position.set(0, 4.1, 0.6);
      g.add(payload);
    }
    return g;
  }

  private buildCaptiveCageMesh(): THREE.Group {
    const g = new THREE.Group();
    const barMat = new THREE.MeshStandardMaterial({ color: 0x3b3348, metalness: 0.6, roughness: 0.4 });
    const runeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.3,
      roughness: 0.2,
    });
    const ringBot = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.09, 6, 16), runeMat);
    ringBot.rotation.x = Math.PI / 2;
    ringBot.position.y = 0.15;
    g.add(ringBot);
    const ringTop = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.09, 6, 16), runeMat);
    ringTop.rotation.x = Math.PI / 2;
    ringTop.position.y = 2.6;
    g.add(ringTop);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 6), barMat);
      bar.position.set(Math.cos(a) * 1.2, 1.38, Math.sin(a) * 1.2);
      g.add(bar);
    }
    // Captive silhouette inside
    const captive = buildNpcFromDef(this.textures, {
      id: 'captive_scout',
      name: 'Captive Ranger',
      title: 'Scout',
      kingdom: 'silverwyn',
      pos: { x: 0, z: 0 },
      role: 'ally',
      primaryColor: 0x166534,
      secondaryColor: 0xfde68a,
      greeting: '',
      dialogue: [],
    });
    g.add(captive.root);
    return g;
  }

  private attachRoleSilhouette(
    root: THREE.Group,
    role: NonNullable<EnemyEntity['enemyRole']>,
    bannerHex: number,
    accentHex: number
  ): void {
    if (role === 'commander') {
      // Tall War-Commander Banner + Glowing Aura Ring
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.06, 3.6, 6),
        new THREE.MeshStandardMaterial({ color: 0x262626, metalness: 0.7, roughness: 0.3 })
      );
      pole.position.set(-0.55, 2.4, -0.35);
      root.add(pole);
      const banner = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 1.35, 0.06),
        new THREE.MeshStandardMaterial({ color: bannerHex, emissive: accentHex, emissiveIntensity: 0.35, roughness: 0.5 })
      );
      banner.position.set(-0.55, 3.45, -0.35);
      root.add(banner);
      const aura = new THREE.Mesh(
        new THREE.RingGeometry(1.15, 1.45, 24),
        new THREE.MeshBasicMaterial({ color: accentHex, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
      );
      aura.rotation.x = -Math.PI / 2;
      aura.position.y = 0.14;
      root.add(aura);
    } else if (role === 'shieldbearer') {
      const shield = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 1.55, 0.14),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.28 })
      );
      shield.position.set(-0.62, 1.25, 0.48);
      root.add(shield);
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 1.45, 0.18),
        new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 0.4 })
      );
      trim.position.set(-0.62, 1.25, 0.5);
      root.add(trim);
    } else if (role === 'archer' || role === 'dragon_hunter') {
      const bow = new THREE.Mesh(
        new THREE.TorusGeometry(0.65, 0.05, 6, 12, Math.PI),
        new THREE.MeshStandardMaterial({ color: role === 'dragon_hunter' ? 0xef4444 : 0xa16207, roughness: 0.5 })
      );
      bow.position.set(0.55, 1.4, 0.4);
      bow.rotation.z = -Math.PI / 2;
      root.add(bow);
    }
  }

  public startWarEncounter(warId: string): void {
    const def = WAR_ENCOUNTERS.find((w) => w.id === warId);
    if (!def) return;
    this.audio.unlock();
    this.clearTrialEnemies();
    this.clearWarAndTrainingAssets();
    this.activeTrialState = null;
    this.activeTrainingState = null;

    const center = new THREE.Vector3(def.pos.x, groundHeightAt(def.pos.x, def.pos.z), def.pos.z);
    this.fastTravelTo(center.x, center.z + 18, def.title);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;
    this.dragonSynergy = Math.max(this.dragonSynergy, 40);

    // Bring Fermix right beside Jacky for combined warfare
    if (!this.isRidingDragon) {
      const fx = center.x + 7;
      const fz = center.z + 15;
      this.fermixPos.set(fx, groundHeightAt(fx, fz), fz);
      this.fermix.root.position.copy(this.fermixPos);
      this.dragonCommandMode = 'defend';
    }

    const tactic = COMMANDER_TACTICS[def.formationStyle];

    // 1. Spawn Allied Companion Team Fighters
    def.allies.forEach((allyDef, idx) => {
      const ax = center.x + (idx - (def.allies.length - 1) / 2) * 5.2;
      const az = center.z + 12.5;
      const ay = groundHeightAt(ax, az);
      const colors =
        allyDef.role === 'zevurika'
          ? { p: 0x3b82f6, s: 0xfde68a, scale: 1.0 }
          : allyDef.role === 'kael'
          ? { p: 0x991b1b, s: 0xf59e0b, scale: 1.04 }
          : allyDef.role === 'gorthak'
          ? { p: 0x475569, s: 0x38bdf8, scale: 1.65 }
          : allyDef.role === 'ranger'
          ? { p: 0x166534, s: 0x86efac, scale: 1.0 }
          : { p: 0x1d4ed8, s: 0xfbbf24, scale: 1.02 };
      const rig = buildNpcFromDef(this.textures, {
        id: allyDef.id,
        name: allyDef.name,
        title: 'Allied Fighter',
        kingdom: def.kingdom,
        pos: { x: ax, z: az },
        role: allyDef.role === 'gorthak' ? 'giant' : 'ally',
        primaryColor: colors.p,
        secondaryColor: colors.s,
        scale: colors.scale,
        greeting: '',
        dialogue: [],
      });
      rig.root.position.set(ax, ay, az);
      this.scene.add(rig.root);
      const maxHp = allyDef.role === 'gorthak' ? 320 : allyDef.role === 'kael' ? 240 : 190;
      this.battlefieldAllies.push({
        id: allyDef.id,
        name: allyDef.name,
        role: allyDef.role,
        pos: new THREE.Vector3(ax, ay, az),
        homePos: new THREE.Vector3(ax, ay, az),
        yaw: Math.PI,
        hp: maxHp,
        maxHp,
        rig,
        root: rig.root,
        attackCd: 1.0,
        healCd: 4.5,
        stuckTimer: 0,
        lastPos: new THREE.Vector3(ax, ay, az),
      });
    });

    // 2. Spawn Enemy Commander + Tactical Formation Warband
    const cmdArch: EnemyArchetype =
      def.kingdom === 'drakemoor'
        ? 'boss_malrik'
        : def.kingdom === 'ebonreach'
        ? 'boss_vexor'
        : def.kingdom === 'thornhelm'
        ? 'giant_warrior'
        : 'dark_knight';
    const cmdBuilt = buildEnemyModel(this.textures, cmdArch);
    const cmdX = center.x;
    const cmdZ = center.z - 8;
    const cmdY = groundHeightAt(cmdX, cmdZ);
    cmdBuilt.root.position.set(cmdX, cmdY, cmdZ);
    cmdBuilt.root.scale.setScalar(1.18);
    this.attachRoleSilhouette(cmdBuilt.root, 'commander', tactic.bannerColorHex, tactic.accentColorHex);
    this.scene.add(cmdBuilt.root);
    const cmdHp = 260 + def.recommendedLevel * 38;
    const commander: EnemyEntity = {
      id: `war_cmd_${def.id}`,
      archetype: cmdArch,
      name: def.commanderName,
      title: def.commanderTitle,
      isBoss: true,
      isFlying: false,
      kingdom: def.kingdom,
      homePos: new THREE.Vector3(cmdX, cmdY, cmdZ),
      pos: new THREE.Vector3(cmdX, cmdY, cmdZ),
      yaw: 0,
      hp: cmdHp,
      maxHp: cmdHp,
      damage: 18 + def.recommendedLevel * 2,
      aggroRange: 64,
      attackRange: 4.1,
      attackCooldown: 1.6,
      stunTimer: 0,
      blockingTimer: 0,
      hitFlash: 0,
      alive: true,
      respawnTimer: 99999,
      rig: cmdBuilt,
      root: cmdBuilt.root,
      phase: 1,
      xpReward: 160,
      goldReward: 120,
      telegraphTimer: 0,
      isTrialEnemy: true,
      enemyRole: 'commander',
      warFaction: def.formationStyle,
      hornCalled: false,
      hornTelegraph: 0,
    };
    this.enemies.push(commander);
    this.trialEnemies.push(commander);

    // Tactical Squad Roles (Shieldbearers front, Archers/Casters/Dragon Hunters back)
    const squadRoles: Array<{
      role: NonNullable<EnemyEntity['enemyRole']>;
      arch: EnemyArchetype;
      name: string;
      ox: number;
      oz: number;
    }> = [
      { role: 'shieldbearer', arch: 'dark_knight', name: 'Iron Shieldbearer', ox: -5.5, oz: -2 },
      { role: 'shieldbearer', arch: 'dark_knight', name: 'Vanguard Shieldbearer', ox: 5.5, oz: -2 },
      { role: 'archer', arch: 'masked_rider', name: 'Longbow Marksman', ox: -10.5, oz: -11 },
      { role: 'dragon_hunter', arch: 'masked_rider', name: 'Drake-Bane Harpooner', ox: 10.5, oz: -11 },
      { role: 'caster', arch: 'magical_guardian', name: 'War Acolyte', ox: 0, oz: -15 },
    ];
    if (def.formationStyle === 'drake_legion') {
      squadRoles.push({ role: 'standard', arch: 'sky_drake', name: 'Caldera Sky Drake', ox: -12, oz: -18 });
      squadRoles.push({ role: 'standard', arch: 'corrupted_dragon', name: 'Ashen War Wyvern', ox: 12, oz: -18 });
    } else {
      squadRoles.push({ role: 'elite_knight', arch: 'undead_warrior', name: 'Legion Champion', ox: 0, oz: -3 });
    }

    squadRoles.forEach((sq, idx) => {
      const sx = center.x + sq.ox;
      const sz = center.z + sq.oz;
      const sy = groundHeightAt(sx, sz);
      const isFly = sq.arch === 'sky_drake' || sq.arch === 'corrupted_dragon';
      const built = buildEnemyModel(this.textures, sq.arch);
      built.root.position.set(sx, isFly ? sy + 14 : sy, sz);
      if (!isFly) {
        this.attachRoleSilhouette(built.root, sq.role, tactic.bannerColorHex, tactic.accentColorHex);
      }
      this.scene.add(built.root);
      const eHp = (sq.role === 'shieldbearer' ? 120 : 88) + def.recommendedLevel * 12;
      const ent: EnemyEntity = {
        id: `war_sq_${def.id}_${idx}`,
        archetype: sq.arch,
        name: sq.name,
        title: def.factionName,
        isBoss: false,
        isFlying: isFly,
        kingdom: def.kingdom,
        homePos: new THREE.Vector3(sx, isFly ? sy + 14 : sy, sz),
        pos: new THREE.Vector3(sx, isFly ? sy + 14 : sy, sz),
        yaw: 0,
        hp: eHp,
        maxHp: eHp,
        damage: 11 + def.recommendedLevel * 1.4,
        aggroRange: 64,
        attackRange: isFly ? 6.0 : 3.4,
        attackCooldown: 1.4 + idx * 0.25,
        stunTimer: 0,
        blockingTimer: sq.role === 'shieldbearer' ? 3.2 : 0,
        hitFlash: 0,
        alive: true,
        respawnTimer: 99999,
        rig: built,
        root: built.root,
        phase: 1,
        xpReward: 42,
        goldReward: 28,
        telegraphTimer: 0,
        isTrialEnemy: true,
        enemyRole: sq.role,
        warFaction: def.formationStyle,
        aiSkipParity: idx % 2,
      };
      this.enemies.push(ent);
      this.trialEnemies.push(ent);
    });

    // 3. Spawn Destructible Siege Engines / Runestone Obelisks (attackable entities!)
    for (let s = 0; s < def.siegeTargets; s++) {
      const ang = ((s + 0.5) / Math.max(1, def.siegeTargets)) * Math.PI - Math.PI * 0.5;
      const sx = center.x + Math.sin(ang) * 16;
      const sz = center.z - 14 - Math.cos(ang) * 4;
      const sy = groundHeightAt(sx, sz);
      const siegeRoot = this.buildSiegeEngineMesh(def.formationStyle, tactic.accentColorHex);
      siegeRoot.position.set(sx, sy, sz);
      this.scene.add(siegeRoot);
      const sHp = 155 + def.recommendedLevel * 16;
      const siegeEntity: EnemyEntity = {
        id: `war_siege_${def.id}_${s}`,
        archetype: 'magical_guardian',
        name: `${def.siegeLabel} #${s + 1}`,
        title: 'Siege Structure',
        isBoss: false,
        isFlying: false,
        kingdom: def.kingdom,
        homePos: new THREE.Vector3(sx, sy, sz),
        pos: new THREE.Vector3(sx, sy, sz),
        yaw: 0,
        hp: sHp,
        maxHp: sHp,
        damage: 0,
        aggroRange: 0,
        attackRange: 0,
        attackCooldown: 99,
        stunTimer: 0,
        blockingTimer: 0,
        hitFlash: 0,
        alive: true,
        respawnTimer: 99999,
        root: siegeRoot,
        phase: 1,
        xpReward: 65,
        goldReward: 50,
        telegraphTimer: 0,
        isTrialEnemy: true,
        isSiegeEngine: true,
      };
      this.enemies.push(siegeEntity);
      this.trialEnemies.push(siegeEntity);
    }

    // 4. Spawn Captive Cages if Rescue Encounter
    for (let c = 0; c < def.captivesToRescue; c++) {
      const cx = center.x + (c - (def.captivesToRescue - 1) / 2) * 11;
      const cz = center.z - 19;
      const cy = groundHeightAt(cx, cz);
      const cageGroup = this.buildCaptiveCageMesh();
      cageGroup.position.set(cx, cy, cz);
      this.scene.add(cageGroup);
      this.captiveCages.push({
        id: `cage_${def.id}_${c}`,
        pos: new THREE.Vector3(cx, cy, cz),
        group: cageGroup,
        rescued: false,
      });
    }

    // 5. Spawn Temporary Tactical Battlefield Hazards (Ember Barrels & Rockfalls)
    const hazKinds: Array<CombatHazardEntity['kind']> =
      def.formationStyle === 'mountain_pack'
        ? ['rockfall', 'rockfall', 'ember_barrel']
        : ['ember_barrel', 'aether_crystal', 'ember_barrel'];
    hazKinds.forEach((hk, hi) => {
      const hx = center.x + (hi - 1) * 12;
      const hz = center.z - 4 + (hi % 2) * 5;
      const hy = groundHeightAt(hx, hz);
      const grp = new THREE.Group();
      if (hk === 'rockfall') {
        const rockMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 });
        const b1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.25, 0), rockMat);
        b1.position.y = 1.25;
        grp.add(b1);
        const b2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), rockMat);
        b2.position.set(0.6, 2.35, 0);
        grp.add(b2);
      } else if (hk === 'ember_barrel') {
        const b = new THREE.Mesh(
          new THREE.CylinderGeometry(0.65, 0.72, 1.45, 10),
          new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.6 })
        );
        b.position.y = 0.72;
        grp.add(b);
        const glow = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff6b24 }));
        glow.position.y = 1.55;
        grp.add(glow);
      } else {
        const spMesh = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.85, 0),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.0 })
        );
        spMesh.scale.set(0.75, 1.5, 0.75);
        spMesh.position.y = 1.1;
        grp.add(spMesh);
      }
      grp.position.set(hx, hy, hz);
      this.scene.add(grp);
      this.combatHazards.push({
        id: `war_haz_${def.id}_${hi}`,
        kind: hk,
        pos: new THREE.Vector3(hx, hy + 0.8, hz),
        group: grp,
        active: true,
        respawnTimer: 0,
        radius: 2.0,
        isTemporary: true,
      });
    });

    this.activeWarState = {
      def,
      center,
      elapsedSec: 0,
      siegeDestroyed: 0,
      captivesRescued: 0,
      commanderDefeated: false,
      commanderDefeatedBeforeCaptives: false,
      hazardTriggered: false,
      dragonFinisherUsed: false,
      hornInterrupted: false,
      dialogueStage: 0,
    };

    const leadAlly = def.allies[0];
    this.setBattlefieldDialogue(
      leadAlly?.name ?? 'Kael Draven',
      `${tactic.formationCallout} Stand ready, Jacky!`,
      leadAlly?.role === 'zevurika' ? '#38bdf8' : '#f59e0b'
    );
    this.audio.playBossTelegraph();
    this.showToast(`WAR ENCOUNTER: ${def.title} — ${def.primaryObjectiveText}`, 4.4);
  }

  public startTrainingArena(drillId: string): void {
    const def = TRAINING_DRILLS.find((d) => d.id === drillId) ?? TRAINING_DRILLS[0];
    this.audio.unlock();
    this.clearTrialEnemies();
    this.clearWarAndTrainingAssets();
    this.activeTrialState = null;
    this.activeWarState = null;

    const center = new THREE.Vector3(24, groundHeightAt(24, 96), 96);
    this.fastTravelTo(center.x, center.z + 11, `Combat Training Arena: ${def.title}`);
    this.hp = this.maxHp;
    this.stamina = this.maxStamina;
    this.magic = this.maxMagic;
    this.dragonSynergy = 100;

    if (!this.isRidingDragon) {
      const fx = center.x + 8;
      const fz = center.z + 8;
      this.fermixPos.set(fx, groundHeightAt(fx, fz), fz);
      this.fermix.root.position.copy(this.fermixPos);
      this.dragonCommandMode = 'follow';
    }

    this.trainingVarietyPoints = 0;
    this.trainingStartSwingsAttempted = this.swingsAttempted;
    this.trainingStartSwingsLanded = this.swingsLanded;
    this.momentum = 20;

    // Tiered Training Challenge opponent setups (safe sparring damage, instant retry, zero campaign risk)
    type TrainSpawnCfg = {
      name: string;
      archetype: EnemyArchetype;
      role: NonNullable<EnemyEntity['enemyRole']>;
      ox: number;
      oz: number;
      hp: number;
      damage: number;
      isBoss?: boolean;
    };
    const configs: TrainSpawnCfg[] =
      def.id === 'drill_boss_patterns'
        ? [
            {
              name: 'Sovereign Sparring Sentinel',
              archetype: 'dark_knight',
              role: 'commander',
              ox: 0,
              oz: -3,
              hp: 680,
              damage: 11,
              isBoss: true,
            },
          ]
        : def.id === 'drill_survival_gauntlet'
        ? [
            { name: 'Arena Shield Tactician', archetype: 'royal_soldier', role: 'shieldbearer', ox: -5.5, oz: -2, hp: 185, damage: 7 },
            { name: 'Arena Agile Duelist', archetype: 'masked_rider', role: 'elite_knight', ox: 0, oz: -4, hp: 165, damage: 8 },
            { name: 'Arena Arcane Sentinel', archetype: 'magical_guardian', role: 'caster', ox: 5.5, oz: -2, hp: 175, damage: 7 },
          ]
        : def.id === 'drill_branch_combo'
        ? [
            { name: 'Shield Tactician Instructor', archetype: 'royal_soldier', role: 'shieldbearer', ox: -4.5, oz: -2, hp: 460, damage: 6 },
            { name: 'Skirmisher Duelist', archetype: 'masked_rider', role: 'elite_knight', ox: 4.5, oz: -2, hp: 420, damage: 6 },
          ]
        : def.id === 'drill_arcane_flow'
        ? [
            { name: 'Arcane Ward Sentinel', archetype: 'magical_guardian', role: 'caster', ox: -4.5, oz: -2, hp: 460, damage: 6 },
            { name: 'Shield Instructor', archetype: 'royal_soldier', role: 'shieldbearer', ox: 4.5, oz: -2, hp: 440, damage: 6 },
          ]
        : [
            { name: 'Royal Sparring Duelist', archetype: 'royal_soldier', role: 'elite_knight', ox: -4.5, oz: -2, hp: 420, damage: 6 },
            { name: 'Royal Shield Instructor', archetype: 'royal_soldier', role: 'shieldbearer', ox: 4.5, oz: -2, hp: 420, damage: 6 },
          ];

    configs.forEach((cfg, idx) => {
      const sx = center.x + cfg.ox;
      const sz = center.z + cfg.oz;
      const sy = groundHeightAt(sx, sz);
      const built = buildEnemyModel(this.textures, cfg.archetype);
      built.root.position.set(sx, sy, sz);
      if (cfg.isBoss) built.root.scale.setScalar(1.25);
      this.attachRoleSilhouette(built.root, cfg.role, cfg.isBoss ? 0x991b1b : 0x1d4ed8, cfg.isBoss ? 0xf59e0b : 0x38bdf8);
      this.scene.add(built.root);
      const ent: EnemyEntity = {
        id: `train_dummy_${idx}`,
        archetype: cfg.archetype,
        name: cfg.name,
        title: cfg.isBoss ? 'Legendary Arena Duel (No Death Risk)' : `${def.tier} Training Partner`,
        isBoss: Boolean(cfg.isBoss),
        isFlying: false,
        kingdom: 'aurevian',
        homePos: new THREE.Vector3(sx, sy, sz),
        pos: new THREE.Vector3(sx, sy, sz),
        yaw: 0,
        hp: cfg.hp,
        maxHp: cfg.hp,
        damage: cfg.damage,
        aggroRange: 48,
        attackRange: cfg.isBoss ? 4.0 : 3.4,
        attackCooldown: 1.5 + idx * 0.45,
        stunTimer: 0,
        blockingTimer: cfg.role === 'shieldbearer' ? 2.6 : 0,
        hitFlash: 0,
        alive: true,
        respawnTimer: def.id === 'drill_boss_patterns' ? 99999 : 3.5,
        rig: built,
        root: built.root,
        phase: 1,
        xpReward: 0,
        goldReward: 0,
        telegraphTimer: 0,
        isTrialEnemy: true,
        isTrainingDummy: true,
        enemyRole: cfg.role,
        personality: getEnemyPersonalityForArchetype(cfg.archetype),
      };
      this.enemies.push(ent);
      this.trialEnemies.push(ent);
    });

    this.activeTrainingState = {
      def,
      center,
      elapsedSec: 0,
      currentCount: 0,
      completed: false,
    };

    this.setBattlefieldDialogue(
      'Kael Draven',
      `${def.tier} Trial: ${def.goalLabel}. No risk of defeat here — test styles, flanking, and momentum freely!`,
      '#38bdf8'
    );
    this.audio.playRingChime(4);
    this.showToast(`Training Arena [${def.tier}]: ${def.title} — ${def.goalLabel}`, 4.0);
  }

  private advanceTrainingDrill(amount = 1): void {
    const tr = this.activeTrainingState;
    if (!tr || tr.completed) return;
    tr.currentCount = Math.min(tr.def.targetCount, tr.currentCount + amount);
    this.audio.playRingChime(Math.min(6, 2 + tr.currentCount));
    if (tr.currentCount >= tr.def.targetCount) {
      tr.completed = true;
      const att = Math.max(1, this.swingsAttempted - this.trainingStartSwingsAttempted);
      const hit = Math.max(0, this.swingsLanded - this.trainingStartSwingsLanded);
      const drillAcc = Math.min(100, Math.max(50, Math.round((hit / att) * 100)));
      const varietyScore = Math.min(100, Math.round(35 + this.trainingVarietyPoints * 9));
      const grade: 'S' | 'A' | 'B' =
        drillAcc >= 80 && varietyScore >= 70 && tr.elapsedSec <= 60
          ? 'S'
          : drillAcc >= 65 && tr.elapsedSec <= 95
          ? 'A'
          : 'B';
      this.audio.playQuestComplete();
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.4, this.playerPos.z, 0x38bdf8, 12);
      this.victoryCelebration = {
        title: `RANK ${grade} · ${tr.def.title.toUpperCase()}`,
        subtitle: `Time ${tr.elapsedSec.toFixed(1)}s · Accuracy ${drillAcc}% · Combo Variety ${varietyScore}`,
        rewardSummary: `+${tr.def.rewardXp} XP · +${tr.def.rewardGold} Gold${tr.def.unlockTechniqueId ? ' · New Mastery Technique Unlocked!' : ''}`,
      };
      this.victoryCelebrationTimer = 4.8;
      this.callbacks.onCompleteTrainingDrill?.(tr.def.id, Number(tr.elapsedSec.toFixed(1)));
      this.callbacks.onCombatMasteryEvent?.({
        kind: 'training_record',
        drillId: tr.def.id,
        elapsedSec: Number(tr.elapsedSec.toFixed(1)),
        accuracyPct: drillAcc,
        varietyScore,
      });
      this.showToast(`Rank ${grade} Cleared: ${tr.def.title}! Practice freely or pick another trial.`, 4.2);
    }
  }

  private rescueCaptiveCage(cage: CaptiveCageEntity): void {
    if (cage.rescued) return;
    cage.rescued = true;
    cage.group.visible = false;
    this.audio.playQuestComplete();
    this.spawnShockwave(cage.pos.x, cage.pos.y + 0.4, cage.pos.z, 0x38bdf8, 9);
    this.spawnBurst(cage.pos.x, cage.pos.y + 1.5, cage.pos.z, 0x7dd3fc, 20);
    if (this.activeWarState) {
      this.activeWarState.captivesRescued += 1;
      const tot = this.activeWarState.def.captivesToRescue;
      this.combatCallout = `CAPTIVE RESCUED (${this.activeWarState.captivesRescued}/${tot})!`;
      this.combatCalloutTimer = 2.2;
      this.setBattlefieldDialogue(
        'Rescued Ranger',
        'Thank the Covenant! I am free — strike down their Commander!',
        '#4ade80'
      );
      this.showToast(
        `Freed Captured Ranger (${this.activeWarState.captivesRescued}/${tot})!`,
        2.8
      );
    }
  }

  private updateBattlefieldAllies(dt: number): void {
    if (this.battlefieldAllies.length === 0) return;
    for (const ally of this.battlefieldAllies) {
      if (ally.hp <= 0) {
        ally.root.visible = false;
        continue;
      }
      ally.root.visible = true;
      if (ally.attackCd > 0) ally.attackCd = Math.max(0, ally.attackCd - dt);
      if (ally.healCd > 0) ally.healCd = Math.max(0, ally.healCd - dt);

      // Find nearest living non-flying war enemy
      let target: EnemyEntity | null = null;
      let bestDist = 42;
      for (const e of this.trialEnemies) {
        if (!e.alive || e.isFlying) continue;
        const d = e.pos.distanceTo(ally.pos);
        if (d < bestDist) {
          bestDist = d;
          target = e;
        }
      }

      if (ally.role === 'zevurika' && ally.healCd <= 0) {
        // Zevurika heals Jacky & wounded allies periodically
        ally.healCd = 7.5;
        this.hp = Math.min(this.maxHp, this.hp + 16);
        for (const other of this.battlefieldAllies) {
          if (other.hp > 0) other.hp = Math.min(other.maxHp, other.hp + 22);
        }
        this.spawnBurst(ally.pos.x, ally.pos.y + 1.5, ally.pos.z, 0x7dd3fc, 10);
      }

      if (target) {
        const dx = target.pos.x - ally.pos.x;
        const dz = target.pos.z - ally.pos.z;
        const dist = Math.hypot(dx, dz);
        ally.yaw = Math.atan2(dx, dz);
        ally.root.rotation.y = ally.yaw;
        const idealRange = ally.role === 'zevurika' || ally.role === 'ranger' ? 12.0 : 3.2;
        if (dist > idealRange) {
          const spd = ally.role === 'gorthak' ? 5.8 : 7.0;
          ally.pos.x += (dx / Math.max(0.01, dist)) * spd * dt;
          ally.pos.z += (dz / Math.max(0.01, dist)) * spd * dt;
          ally.pos.y = groundHeightAt(ally.pos.x, ally.pos.z);
          const stride = Math.sin(this.elapsed * 9) * 0.5;
          ally.rig.leftLeg.rotation.x = stride;
          ally.rig.rightLeg.rotation.x = -stride;
        } else if (ally.attackCd <= 0) {
          ally.attackCd = ally.role === 'gorthak' ? 2.1 : 1.7;
          ally.rig.rightArm.rotation.x = -1.6;
          if (ally.role === 'zevurika' || ally.role === 'ranger') {
            const bolt = new THREE.Mesh(
              new THREE.SphereGeometry(0.32, 6, 6),
              new THREE.MeshBasicMaterial({ color: ally.role === 'zevurika' ? 0x7dd3fc : 0x4ade80 })
            );
            bolt.position.set(ally.pos.x, ally.pos.y + 1.6, ally.pos.z);
            this.scene.add(bolt);
            const dir = _v1.subVectors(target.pos, bolt.position).normalize();
            this.projectiles.push({
              mesh: bolt,
              vel: dir.clone().multiplyScalar(28),
              life: 1.5,
              damage: ally.role === 'zevurika' ? 24 : 20,
              fromPlayer: true,
              radius: 1.8,
            });
          } else {
            const meleeDmg = ally.role === 'gorthak' ? 32 : ally.role === 'kael' ? 26 : 16;
            this.damageEnemy(target, meleeDmg, ally.role === 'gorthak', ally.role === 'gorthak', 'light');
          }
        }
      } else {
        // Regroup near Jacky
        const dx = this.playerPos.x - ally.pos.x;
        const dz = this.playerPos.z - ally.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 7.5) {
          ally.pos.x += (dx / dist) * 6.5 * dt;
          ally.pos.z += (dz / dist) * 6.5 * dt;
          ally.pos.y = groundHeightAt(ally.pos.x, ally.pos.z);
          ally.yaw = Math.atan2(dx, dz);
          ally.root.rotation.y = ally.yaw;
        }
      }

      // Anti-stuck recovery for companion allies
      if (target && ally.pos.distanceTo(ally.lastPos) < 0.12 && ally.pos.distanceTo(target.pos) > 5.5) {
        ally.stuckTimer += dt;
        if (ally.stuckTimer > 3.2) {
          ally.stuckTimer = 0;
          ally.pos.set(
            this.playerPos.x + (Math.random() - 0.5) * 6,
            groundHeightAt(this.playerPos.x, this.playerPos.z),
            this.playerPos.z + (Math.random() - 0.5) * 6
          );
        }
      } else {
        ally.stuckTimer = 0;
      }
      ally.lastPos.copy(ally.pos);
      ally.rig.rightArm.rotation.x = THREE.MathUtils.damp(ally.rig.rightArm.rotation.x, 0, 6, dt);
      ally.root.position.copy(ally.pos);
    }
  }

  private updateWarAndTraining(dt: number): void {
    if (this.activeTrainingState) {
      this.activeTrainingState.elapsedSec += dt;
      // Risk-free protection in Training Arena: Jacky cannot die and steadily recovers
      if (this.hp < 22) this.hp = 22;
      this.hp = Math.min(this.maxHp, this.hp + 12 * dt);
      this.stamina = Math.min(this.maxStamina, this.stamina + 14 * dt);
      this.magic = Math.min(this.maxMagic, this.magic + 12 * dt);
      // Revive training dummies quickly so drills never stall
      for (const d of this.trialEnemies) {
        if (!d.alive) {
          d.respawnTimer -= dt;
          if (d.respawnTimer <= 0) {
            d.alive = true;
            d.hp = d.maxHp;
            d.pos.copy(d.homePos);
            d.root.position.copy(d.pos);
            d.root.visible = true;
            d.respawnTimer = 4;
          }
        }
      }
    }

    if (this.activeWarState) {
      const war = this.activeWarState;
      war.elapsedSec += dt;
      this.updateBattlefieldAllies(dt);

      // Periodic mid-battle ally dialogue cues
      if (war.dialogueStage === 0 && war.elapsedSec > 18 && !war.commanderDefeated) {
        war.dialogueStage = 1;
        const lead = war.def.allies[0];
        this.setBattlefieldDialogue(
          lead?.name ?? 'Kael Draven',
          `Focus ${war.def.commanderName} or shatter their formation with Fermix’s Sweeping Flame!`,
          lead?.role === 'zevurika' ? '#38bdf8' : '#f59e0b'
        );
      }

      // Check victory condition: all war enemies (including siege & commander) defeated AND all captives rescued
      const enemiesLeft = this.trialEnemies.filter((e) => e.alive).length;
      const captivesDone = war.captivesRescued >= war.def.captivesToRescue;
      if (enemiesLeft === 0 && captivesDone) {
        const allyHpPct =
          this.battlefieldAllies.length > 0
            ? this.battlefieldAllies.reduce((sum, a) => sum + a.hp, 0) /
              Math.max(1, this.battlefieldAllies.reduce((sum, a) => sum + a.maxHp, 0))
            : 1;
        let bonusCleared = false;
        if (war.def.optionalObjectiveKind === 'allies_healthy') bonusCleared = allyHpPct >= 0.5;
        else if (war.def.optionalObjectiveKind === 'rescue_first') bonusCleared = !war.commanderDefeatedBeforeCaptives;
        else if (war.def.optionalObjectiveKind === 'fast_commander') bonusCleared = war.hornInterrupted || war.elapsedSec <= war.def.goldTimeSec;
        else if (war.def.optionalObjectiveKind === 'hazard_kill') bonusCleared = war.hazardTriggered;
        else if (war.def.optionalObjectiveKind === 'dragon_finisher') bonusCleared = war.dragonFinisherUsed;

        this.audio.playQuestComplete();
        this.audio.playDragonRoar();
        this.triggerHaptic([30, 45, 30, 60]);
        // Victory Celebration sky bursts & banners!
        for (let b = 0; b < 4; b++) {
          this.spawnBurst(
            this.playerPos.x + (b - 1.5) * 4.5,
            this.playerPos.y + 4.5 + (b % 2) * 2.0,
            this.playerPos.z + (b % 2 === 0 ? 3 : -3),
            b % 2 === 0 ? 0xf5b942 : 0x38bdf8,
            18
          );
        }
        this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0xf5b942, 18);

        const sec = Number(war.elapsedSec.toFixed(1));
        this.victoryCelebration = {
          title: `VICTORY: ${war.def.title.toUpperCase()}`,
          subtitle: bonusCleared
            ? `Tactical Bonus Achieved! Title Earned: ${war.def.rewardTitle}`
            : `Warband Routed in ${sec}s · Title Earned: ${war.def.rewardTitle}`,
          rewardSummary: `+${war.def.rewardXp} XP · +${war.def.rewardGold} Gold · +${war.def.rewardDragonsteel} Dragonsteel · +${war.def.rewardEmberCores} Ember Cores`,
        };
        this.victoryCelebrationTimer = 5.5;
        this.setBattlefieldDialogue(
          war.def.allies[0]?.name ?? 'Kael Draven',
          `The field is ours! Eldoria will sing of ${war.def.title} for generations!`,
          '#f5b942'
        );

        const finishedWarId = war.def.id;
        this.clearTrialEnemies();
        this.clearWarAndTrainingAssets();
        this.activeWarState = null;
        this.callbacks.onCompleteWarEncounter?.(finishedWarId, sec, bonusCleared);
      }
    }
  }

  // --- EXPANSION III, IV & XIII: CINEMATIC PHOTO MODE + ATMOSPHERES + POSES ---
  public setPhotoMode(
    active: boolean,
    opts?: {
      yaw?: number;
      pitch?: number;
      distance?: number;
      fov?: number;
      panX?: number;
      panY?: number;
      focusTarget?: 'jacky' | 'fermix' | 'group';
      pose?: PhotoPoseId;
      atmosphere?: PhotoAtmosphereId;
      lightingPreset?: PhotoLightingPresetId;
      cameraPath?: PhotoCameraPathId;
      hideNpcs?: boolean;
      exposure?: number;
    }
  ): void {
    this.photoModeActive = active;
    if (active) {
      this.setPaused(true);
      if (opts?.yaw === undefined && this.photoOrbitYaw === 0) {
        this.photoOrbitYaw = this.camYaw;
      }
    } else {
      this.setPaused(false);
      this.renderer.toneMappingExposure = this.baseExposure;
      this.photoLightingPreset = 'natural';
      this.photoCameraPath = 'none';
      this.photoPathPhase = 0;
      if (this.photoHideNpcs) {
        this.photoHideNpcs = false;
        for (const n of this.npcMeshes.values()) n.root.visible = true;
      }
      if (this.photoAtmosphereGroup) {
        this.scene.remove(this.photoAtmosphereGroup);
        this.photoAtmosphereGroup = null;
      }
      this.photoAtmosphere = 'none';
    }
    if (opts) {
      if (opts.yaw !== undefined) this.photoOrbitYaw = opts.yaw;
      if (opts.pitch !== undefined) this.photoOrbitPitch = opts.pitch;
      if (opts.distance !== undefined) this.photoDistance = opts.distance;
      if (opts.fov !== undefined) this.photoFov = opts.fov;
      if (opts.panX !== undefined) this.photoPanX = THREE.MathUtils.clamp(opts.panX, -8, 8);
      if (opts.panY !== undefined) this.photoPanY = THREE.MathUtils.clamp(opts.panY, -4, 6);
      if (opts.focusTarget !== undefined) {
        this.photoGroupFocus = opts.focusTarget;
        this.photoFocusTarget = opts.focusTarget === 'fermix' ? 'fermix' : 'jacky';
      }
      if (opts.pose !== undefined) this.photoPose = opts.pose;
      if (opts.lightingPreset !== undefined) {
        this.photoLightingPreset = opts.lightingPreset;
        const preset = PHOTO_LIGHTING_PRESETS.find((p) => p.id === opts.lightingPreset);
        if (preset) {
          this.renderer.toneMappingExposure = THREE.MathUtils.clamp(preset.exposure, 0.55, 1.85);
        }
      }
      if (opts.cameraPath !== undefined) {
        this.photoCameraPath = opts.cameraPath;
        if (opts.cameraPath === 'none') this.photoPathPhase = 0;
      }
      if (opts.exposure !== undefined) {
        this.renderer.toneMappingExposure = THREE.MathUtils.clamp(opts.exposure, 0.55, 1.85);
      }
      if (opts.hideNpcs !== undefined) {
        this.photoHideNpcs = opts.hideNpcs;
        for (const n of this.npcMeshes.values()) {
          n.root.visible = !this.photoHideNpcs;
        }
      }
      if (opts.atmosphere !== undefined && opts.atmosphere !== this.photoAtmosphere) {
        this.photoAtmosphere = opts.atmosphere;
        this.rebuildPhotoAtmosphere(opts.atmosphere);
      }
    }
    this.applyPhotoPoseAndCamera();
  }

  private rebuildPhotoAtmosphere(atmo: PhotoAtmosphereId): void {
    if (this.photoAtmosphereGroup) {
      this.scene.remove(this.photoAtmosphereGroup);
      this.photoAtmosphereGroup = null;
    }
    if (atmo === 'none') return;
    const g = new THREE.Group();
    const colorHex =
      atmo === 'embers'
        ? 0xff7b29
        : atmo === 'leaves'
        ? 0x4ade80
        : atmo === 'snow'
        ? 0xe0f2fe
        : atmo === 'aether_sparks'
        ? 0x38bdf8
        : 0xe2e8f0;
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: atmo === 'mist' ? 0.35 : 0.82,
    });
    const geom = atmo === 'mist' ? new THREE.SphereGeometry(0.45, 6, 6) : new THREE.OctahedronGeometry(0.11, 0);
    const origin = this.isRidingDragon ? this.fermixPos : this.playerPos;
    for (let i = 0; i < 34; i++) {
      const m = new THREE.Mesh(geom, mat);
      const ang = (i / 34) * Math.PI * 2 + (i % 5) * 0.4;
      const rad = 1.8 + (i % 7) * 1.45;
      m.position.set(
        origin.x + Math.cos(ang) * rad,
        origin.y + 0.6 + (i % 6) * 0.85,
        origin.z + Math.sin(ang) * rad
      );
      g.add(m);
    }
    this.photoAtmosphereGroup = g;
    this.scene.add(g);
  }

  public getNearbyWildlifeForPhoto(): { id: string; name: string } | null {
    const origin = this.isRidingDragon ? this.fermixPos : this.playerPos;
    let closest: { id: string; name: string; d: number } | null = null;
    for (const rw of this.rareWildlifeMeshes) {
      const d = origin.distanceTo(rw.pos);
      if (d < 34 && (!closest || d < closest.d)) {
        closest = { id: rw.id, name: rw.name, d };
      }
    }
    return closest ? { id: closest.id, name: closest.name } : null;
  }

  private applyPhotoPoseAndCamera(): void {
    if (!this.photoModeActive) return;
    if (this.photoPose === 'blade_ready') {
      this.jacky.rightArm.rotation.set(-1.35, 0, 0.35);
      this.jacky.leftArm.rotation.set(-0.45, 0, -0.25);
    } else if (this.photoPose === 'salute') {
      this.jacky.rightArm.rotation.set(-2.2, 0, 0.12);
      this.jacky.leftArm.rotation.set(0, 0, 0);
    } else if (this.photoPose === 'dragon_bond' || this.photoPose === 'fermix_nuzzle') {
      this.jacky.rightArm.rotation.set(-0.95, 0, -0.22);
      this.jacky.leftArm.rotation.set(-0.35, 0, 0.15);
      this.fermix.leftWing.rotation.z = this.photoPose === 'fermix_nuzzle' ? -0.42 : -0.85;
      this.fermix.rightWing.rotation.z = this.photoPose === 'fermix_nuzzle' ? 0.42 : 0.85;
      this.fermix.jaw.rotation.x = this.photoPose === 'fermix_nuzzle' ? 0.08 : 0.32;
    } else if (this.photoPose === 'sky_gaze') {
      this.jacky.rightArm.rotation.set(-0.35, 0, 0.25);
      this.jacky.leftArm.rotation.set(-0.35, 0, -0.25);
      this.fermix.leftWing.rotation.z = -0.65;
      this.fermix.rightWing.rotation.z = 0.65;
    } else if (this.photoPose === 'victory_stance' || this.photoPose === 'companion_group') {
      this.jacky.rightArm.rotation.set(-2.45, 0, 0.22);
      this.jacky.leftArm.rotation.set(-0.6, 0, -0.35);
    } else if (this.photoPose === 'campfire_rest') {
      this.jacky.rightArm.rotation.set(-0.55, 0, -0.18);
      this.jacky.leftArm.rotation.set(-0.55, 0, 0.18);
    } else if (this.photoPose === 'raid_victory') {
      this.jacky.rightArm.rotation.set(-2.6, 0, 0.32);
      this.jacky.leftArm.rotation.set(-0.9, 0, -0.45);
      this.fermix.leftWing.rotation.z = -1.05;
      this.fermix.rightWing.rotation.z = 1.05;
      this.fermix.jaw.rotation.x = 0.42;
    } else if (this.photoPose === 'flight_salute') {
      this.jacky.rightArm.rotation.set(-2.15, 0, 0.18);
      this.jacky.leftArm.rotation.set(-0.4, 0, -0.2);
      this.fermix.leftWing.rotation.z = -0.82;
      this.fermix.rightWing.rotation.z = 0.82;
    } else if (this.photoPose === 'relic_inspection') {
      this.jacky.rightArm.rotation.set(-1.08, -0.25, -0.18);
      this.jacky.leftArm.rotation.set(-1.02, 0.25, 0.18);
    } else {
      this.jacky.rightArm.rotation.set(-0.15, 0, 0);
      this.jacky.leftArm.rotation.set(0, 0, 0);
    }

    this.camera.fov = this.photoFov;
    this.camera.updateProjectionMatrix();
    const focus =
      this.photoGroupFocus === 'group'
        ? _v1.copy(this.playerPos).lerp(this.fermixPos, 0.35)
        : this.photoFocusTarget === 'fermix' || this.isRidingDragon
        ? this.fermixPos
        : this.playerPos;
    const pivotY = (this.photoFocusTarget === 'fermix' || this.isRidingDragon ? 3.5 : 1.7) + this.photoPanY;
    const rightX = Math.cos(this.photoOrbitYaw);
    const rightZ = -Math.sin(this.photoOrbitYaw);
    const targetX = focus.x + rightX * this.photoPanX;
    const targetZ = focus.z + rightZ * this.photoPanX;
    const horiz = Math.cos(this.photoOrbitPitch) * this.photoDistance;
    const vert = Math.sin(this.photoOrbitPitch) * this.photoDistance + pivotY;
    this.camera.position.set(
      targetX + Math.sin(this.photoOrbitYaw) * horiz,
      Math.max(groundHeightAt(targetX, targetZ) + 0.8, focus.y + vert),
      targetZ + Math.cos(this.photoOrbitYaw) * horiz
    );
    this.camera.lookAt(targetX, focus.y + pivotY, targetZ);
    this.renderer.render(this.scene, this.camera);
  }

  public captureScreenshotDataUrl(): string | null {
    try {
      this.renderer.render(this.scene, this.camera);
      return this.renderer.domElement.toDataURL('image/png');
    } catch {
      return null;
    }
  }

  public triggerCombatActionFromUI(
    action:
      | 'light'
      | 'heavy'
      | 'jump'
      | 'dodge'
      | 'interact'
      | 'lockon'
      | 'bond'
      | 'summon'
      | 'finisher'
      | 'signature'
  ): void {
    this.audio.unlock();
    if (action === 'interact') {
      if (this.isRidingDragon) this.dismountDragon();
      else this.handleInteract();
    } else if (action === 'summon') {
      this.summonDragonToSide();
    } else if (action === 'finisher') {
      this.executeContextFinisher();
    } else if (action === 'signature') {
      this.triggerSignatureMove();
    } else if (action === 'bond') {
      this.bondWithDragon();
    } else if (action === 'light') {
      this.requestSwordAttack(false);
    } else if (action === 'heavy') {
      this.requestSwordAttack(true);
    } else if (action === 'jump') {
      if (!this.isRidingDragon) {
        if (!this.isAirborne) {
          this.playerVelY = 10.8;
          this.isAirborne = true;
        } else {
          this.queueCombatAction('jump');
        }
      }
    } else if (action === 'dodge') {
      this.requestDodgeRoll();
    } else if (action === 'lockon') {
      this.toggleLockOn();
    }
  }

  public triggerSignatureMove(): void {
    this.audio.unlock();
    if (this.isRidingDragon) {
      this.startDragonBarrelRoll();
      return;
    }

    const weapon = WEAPONS.find((w) => w.id === this.progress.customization.weaponId) ?? WEAPONS[0];
    const weaponUp = this.progress.weaponUpgrades?.[weapon.id] ?? 0;
    const unlockedMastery = new Set(this.progress.unlockedMasteryNodes ?? []);
    const basePower =
      (weapon.damage + weaponUp * 5) *
      (1 + this.progress.skills.bladeMastery * 0.14) *
      (unlockedMastery.has('mast_sword_1') ? 1.1 : 1.0);

    // 1. Signature Follow-Up Branch (within 2.5s after firing any Signature Move — zero extra Momentum!)
    if (this.signatureBranchTimer > 0 && this.signatureBranchId) {
      const branchSigId = this.signatureBranchId;
      const branchName = SIGNATURE_BRANCH_LABELS[branchSigId] ?? 'Signature Follow-Up';
      this.signatureBranchTimer = 0;
      this.signatureBranchId = null;
      this.attackCooldown = 0.22;
      this.cameraFovPunch = 5.0;
      this.screenShake = Math.max(this.screenShake, 0.24);
      this.triggerHaptic([18, 28, 18]);
      this.audio.playSwordSwing(4, true);

      const branchMult = unlockedMastery.has('mast_sword_2') ? 1.95 : 1.65;
      const sigDef = getAnyStyleSignatureById(branchSigId);
      const accentHexNum = new THREE.Color(sigDef.accentHex).getHex();
      const fwdX = Math.sin(this.playerYaw);
      const fwdZ = Math.cos(this.playerYaw);
      const bound = WORLD_HALF_SIZE - 22;
      this.playerPos.x = THREE.MathUtils.clamp(this.playerPos.x + fwdX * 3.4, -bound, bound);
      this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z + fwdZ * 3.4, -bound, bound);
      if (!this.isAirborne) {
        this.playerPos.y = groundHeightAt(this.playerPos.x, this.playerPos.z);
      }
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, accentHexNum, 9.6);
      this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.4, this.playerPos.z, accentHexNum, 20);
      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (e.pos.distanceTo(this.playerPos) <= 10.2) {
          e.blockingTimer = 0;
          this.damageEnemy(
            e,
            basePower * branchMult,
            true,
            true,
            sigDef.styleId === 'arcane_warrior'
              ? 'magic'
              : sigDef.styleId === 'dragon_guardian'
              ? 'dragon'
              : 'heavy'
          );
        }
      }
      this.combatCallout = `BRANCH: ${branchName.toUpperCase()}!`;
      this.combatCalloutTimer = 1.9;
      this.setTimingFeedback(branchName.toUpperCase(), 'perfect', 1.6);
      this.callbacks.onCombatMasteryEvent?.({ kind: 'signature_branch' });
      if (this.activeTrainingState?.def.id === 'drill_signature_branching') {
        this.advanceTrainingDrill(1);
      }
      return;
    }

    const unlocked = this.progress.unlockedSignatures ?? ['sig_zephyr_flurry'];
    const styleId = this.progress.activeFightingStyle ?? 'swift_blade';
    const preferred = this.progress.activeSignatureId
      ? getAnyStyleSignatureById(this.progress.activeSignatureId)
      : getStyleSignatureForStyle(styleId);
    const sig = unlocked.includes(preferred.id)
      ? preferred
      : getAnyStyleSignatureById((unlocked[0] as StyleSignatureId) ?? 'sig_zephyr_flurry');

    if (this.signatureCooldown > 0) {
      this.showToast(`${sig.name} recharging (${this.signatureCooldown.toFixed(1)}s)`, 1.6);
      return;
    }
    if (this.momentum < sig.momentumCost) {
      this.showToast(`Build ${sig.momentumCost} Combat Momentum to unleash ${sig.name}!`, 1.9);
      return;
    }

    this.momentum = Math.max(0, this.momentum - sig.momentumCost);
    this.signatureCooldown = sig.cooldownSec;
    this.signatureBranchTimer = 2.6;
    this.signatureBranchId = sig.id;
    this.attackCooldown = 0.25;
    this.cameraFovPunch = 6.8;
    this.screenShake = Math.max(this.screenShake, 0.28);
    this.triggerHaptic([24, 34, 24]);
    this.audio.playSwordSwing(4, true);

    const parryEmpowered = this.parryCounterTimer > 0;
    const isLoneBlade = this.activeRematchModifiers.includes('mod_lone_blade');
    let bossExecuted = false;

    // Boss-Specific Finishing Opportunity when boss <= 18% HP & staggered
    for (const b of this.enemies) {
      if (b.alive && b.isBoss && b.hp <= b.maxHp * 0.18 && b.stunTimer > 0 && b.pos.distanceTo(this.playerPos) < 14) {
        bossExecuted = true;
        this.spawnShockwave(b.pos.x, b.pos.y + 0.6, b.pos.z, 0xfde047, 15.0);
        this.spawnBurst(b.pos.x, b.pos.y + 2.0, b.pos.z, 0xf5b942, 34);
        this.damageEnemy(b, Math.max(basePower * 4.5, b.hp + 20), true, true, 'heavy');
        this.combatCallout = 'SOVEREIGN BOSS EXECUTION!';
        this.combatCalloutTimer = 2.6;
        break;
      }
    }

    if (!bossExecuted) {
      if (sig.id === 'sig_zephyr_flurry' || sig.id === 'sig_tempest_counter') {
        const isCounterTier = sig.id === 'sig_tempest_counter';
        const mult = isCounterTier ? (parryEmpowered ? 3.85 : 2.6) : 2.45;
        const fwdX = Math.sin(this.playerYaw);
        const fwdZ = Math.cos(this.playerYaw);
        const bound = WORLD_HALF_SIZE - 22;
        this.playerPos.x = THREE.MathUtils.clamp(this.playerPos.x + fwdX * 5.2, -bound, bound);
        this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z + fwdZ * 5.2, -bound, bound);
        if (!this.isAirborne) this.playerPos.y = groundHeightAt(this.playerPos.x, this.playerPos.z);
        this.spawnShockwave(
          this.playerPos.x,
          this.playerPos.y + 0.5,
          this.playerPos.z,
          isCounterTier ? 0x0ea5e9 : 0x38bdf8,
          isCounterTier ? 10.2 : 8.5
        );
        this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.3, this.playerPos.z, 0x7dd3fc, 24);
        for (const e of this.enemies) {
          if (!e.alive || e.isFlying) continue;
          if (e.pos.distanceTo(this.playerPos) <= (isCounterTier ? 9.6 : 8.6)) {
            e.blockingTimer = 0;
            this.damageEnemy(e, basePower * mult, isCounterTier && parryEmpowered, true, 'light');
          }
        }
        if (isCounterTier && parryEmpowered) {
          this.parryCounterTimer = 0;
          this.showToast('PARRY-EMPOWERED TEMPEST COUNTER (+55% Power)!', 2.2);
        }
      } else if (sig.id === 'sig_sunder_quake' || sig.id === 'sig_titan_cataclysm') {
        const isTitan = sig.id === 'sig_titan_cataclysm';
        if (isTitan && this.isAirborne) {
          this.playerVelY = -18;
          this.playerPos.y = groundHeightAt(this.playerPos.x, this.playerPos.z);
          this.isAirborne = false;
        }
        this.spawnShockwave(
          this.playerPos.x,
          this.playerPos.y + 0.35,
          this.playerPos.z,
          isTitan ? 0xeab308 : 0xf59e0b,
          isTitan ? 14.0 : 12.5
        );
        this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.1, this.playerPos.z, 0xfbbf24, 28);
        this.audio.playStaggerBell();
        for (const e of this.enemies) {
          if (!e.alive || (!isTitan && e.isFlying)) continue;
          if (e.pos.distanceTo(this.playerPos) <= (isTitan ? 12.6 : 11.2)) {
            e.blockingTimer = 0;
            e.formationBrokenTimer = 5.0;
            this.damageEnemy(e, basePower * (isTitan ? 3.05 : 2.85), true, true, 'heavy');
          }
        }
      } else if (sig.id === 'sig_aether_converge' || sig.id === 'sig_astral_judgment') {
        const isAstral = sig.id === 'sig_astral_judgment';
        const infBonus = unlockedMastery.has('mast_magic_2') ? 3.0 : 0;
        this.magic = Math.min(this.maxMagic, this.magic + (isAstral ? 25 : 30));
        this.spellBladeInfusionTimer = Math.max(this.spellBladeInfusionTimer, 10.0 + infBonus);
        this.audio.playMagicCast('aether');
        this.spawnShockwave(
          this.playerPos.x,
          this.playerPos.y + 0.5,
          this.playerPos.z,
          isAstral ? 0xc084fc : 0xa855f7,
          isAstral ? 13.8 : 12.0
        );
        this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.5, this.playerPos.z, 0xc084fc, 28);
        for (const e of this.enemies) {
          if (!e.alive) continue;
          if (e.pos.distanceTo(this.playerPos) <= (isAstral ? 13.5 : 12.0)) {
            if (isAstral && e.isBoss) {
              e.blockingTimer = 0;
              const bp = getBossTacticalProfile(e.archetype);
              if (bp) this.callbacks.onBossWeaknessDiscovered?.(e.archetype, bp.weaknessLabel);
            }
            this.damageEnemy(e, basePower * (isAstral ? 2.75 : 2.55), true, true, 'magic');
          }
        }
      } else {
        // sig_draconic_ascension & sig_fermix_cataclysm
        const isTwinFlame = sig.id === 'sig_fermix_cataclysm';
        this.playerVelY = 7.4;
        this.isAirborne = true;
        if (!isLoneBlade) {
          this.addDragonSynergy(isTwinFlame ? 35 : 28);
          if (isTwinFlame) {
            this.dragonRoarAnimTimer = 0.85;
            this.fermixBehaviorLabel = 'Twin-Flame Spiral';
          }
        } else if (isTwinFlame) {
          this.showToast('Lone Champion active — unleashing solo Ember Spiral!', 2.0);
        }
        this.audio.playDragonRoar();
        this.spawnShockwave(
          this.playerPos.x,
          this.playerPos.y + 0.45,
          this.playerPos.z,
          isTwinFlame ? 0xfb923c : 0xf97316,
          isTwinFlame ? 15.0 : 13.0
        );
        this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.7, this.playerPos.z, 0xff6b2b, 30);
        this.spawnFireScorch(this.playerPos.x, this.playerPos.z, 0xf97316, isTwinFlame ? 7.8 : 6.5);
        for (const e of this.enemies) {
          if (!e.alive) continue;
          if (e.pos.distanceTo(this.playerPos) <= (isTwinFlame ? 13.4 : 11.5)) {
            e.scorchBurnTimer = 7.0;
            this.damageEnemy(e, basePower * (isTwinFlame ? 3.05 : 2.7), true, true, 'dragon');
          }
        }
      }
      this.combatCallout = `${sig.name.toUpperCase()}!`;
      this.combatCalloutTimer = 2.1;
    }

    this.setTimingFeedback(`${sig.name.toUpperCase()}!`, 'perfect', 1.9);
    this.callbacks.onCombatMasteryEvent?.({ kind: 'momentum_surge' });
    this.callbacks.onCombatMasteryEvent?.({ kind: 'signature_used' });
    if (this.activeTrainingState?.def.id === 'drill_signature_branching') {
      this.advanceTrainingDrill(1);
    }
  }

  public toggleDragonFromUI(): void {
    this.audio.unlock();
    if (this.isRidingDragon) {
      this.dismountDragon();
    } else {
      this.summonAndMountDragon();
    }
  }

  private dismountDragon(): void {
    const groundY = groundHeightAt(this.fermixPos.x, this.fermixPos.z);
    const dismountAlt = Math.max(0, this.fermixPos.y - groundY);
    this.isRidingDragon = false;
    this.dragonAutoGlide = false;
    this.dragonGlideActive = false;
    this.dragonSummonAnimTimer = 0;
    this.mountTransitionTimer = 0.45;
    this.fermixPos.y = groundY;
    this.fermixPitch = 0;
    this.fermixRoll = 0;
    this.fermix.root.position.copy(this.fermixPos);
    this.fermix.root.rotation.set(0, this.fermixYaw, 0);
    if (this.dragonCommandMode === 'patrol') {
      this.dragonCommandMode = 'follow';
    }

    const sideX = this.fermixPos.x + Math.cos(this.fermixYaw) * 4.2;
    const sideZ = this.fermixPos.z - Math.sin(this.fermixYaw) * 4.2;
    const landY = groundHeightAt(sideX, sideZ);
    this.playerPos.set(sideX, landY + 0.85, sideZ);
    this.playerVelY = -3.2;
    this.isAirborne = true;
    this.landingImpactTimer = 0.18;
    this.jacky.root.position.copy(this.playerPos);
    this.jacky.root.visible = this.camMode === 'third_person';
    this.spawnBurst(this.fermixPos.x, groundY + 0.6, this.fermixPos.z, 0xd4c3a3, 10);

    // Expansion IX: Aerial-to-Ground Plunge Dismount shockwave if dismounting above enemies!
    const nearbyFoes = this.enemies.filter(
      (e) => e.alive && !e.isFlying && e.pos.distanceTo(this.playerPos) <= 14.5
    );
    if (dismountAlt >= 3.2 && nearbyFoes.length > 0) {
      const sp = this.getActiveDragonSpecies();
      const weapon = WEAPONS.find((w) => w.id === this.progress.customization.weaponId) ?? WEAPONS[0];
      const plungeDmg = (48 + weapon.damage * 1.15) * (this.hasCombatTechnique('sovereign_dragon_plunge') ? 1.3 : 1.0);
      this.audio.playDragonRoar();
      this.audio.playHitImpact(true);
      this.screenShake = 0.36;
      this.spawnShockwave(sideX, landY + 0.4, sideZ, sp.fireColor, 13.5);
      this.spawnBurst(sideX, landY + 1.2, sideZ, sp.fireColor, 20);
      for (const foe of nearbyFoes) {
        foe.blockingTimer = 0;
        foe.scorchBurnTimer = 6.0;
        this.damageEnemy(foe, plungeDmg, true, true, 'dragon');
      }
      this.addMomentum(20, 'sky_plunge_dismount');
      this.combatCallout = 'SOVEREIGN SKY-PLUNGE DISMOUNT!';
      this.combatCalloutTimer = 2.0;
      this.setTimingFeedback('SKY-PLUNGE DISMOUNT!', 'perfect', 1.8);
      this.showToast(`Aerial Plunge Dismount shattered ${nearbyFoes.length} nearby foe(s)!`, 2.4);
    } else {
      this.showToast(`${this.getActiveDragonSpecies().name} lands smoothly beside you — ready to fight together`);
    }
  }

  public summonAndMountDragon(): void {
    const restriction = this.getDragonSummonRestriction();
    if (restriction) {
      this.triggerHaptic(18);
      this.showToast(`Cannot mount here: ${restriction}`, 2.4);
      return;
    }
    const sp = this.getActiveDragonSpecies();
    const dist = this.playerPos.distanceTo(this.fermixPos);
    if (dist > 16) {
      this.fermixPos.set(
        this.playerPos.x - Math.sin(this.playerYaw) * 5,
        groundHeightAt(this.playerPos.x, this.playerPos.z) + 2,
        this.playerPos.z - Math.cos(this.playerYaw) * 5
      );
      this.fermixYaw = this.playerYaw;
    }

    this.dragonSummonAnimTimer = 0;
    this.dragonRecallAnimTimer = 0;
    this.dragonSummoned = true;
    this.isRidingDragon = true;
    this.mountTransitionTimer = 0.52;
    this.attackTimer = 0;
    this.activeSwing = null;
    this.isBlocking = false;
    this.fermixPos.y = Math.max(
      this.fermixPos.y,
      groundHeightAt(this.fermixPos.x, this.fermixPos.z) + 5.8
    );
    this.audio.playDragonRoar();
    this.audio.playDragonWingbeat(true);
    this.screenShake = 0.22;
    this.spawnShockwave(this.fermixPos.x, groundHeightAt(this.fermixPos.x, this.fermixPos.z) + 0.4, this.fermixPos.z, sp.fireColor, 9);
    this.showToast(
      `Soaring on ${sp.name} · WASD Fly · Space Ascend · Ctrl Descend · Shift Boost · LMB Fire · RMB ${sp.specialName} · E Land`,
      4.5
    );

    if (!this.dragonFlightNotified) {
      this.dragonFlightNotified = true;
      this.callbacks.onFirstDragonFlight();
    }
  }

  private startDragonBarrelRoll(): void {
    if (this.dragonBarrelRollTimer > 0 || this.barrelRollCooldown > 0) return;
    const bondLvl = computeDragonBondLevel(this.progress.dragonBondXp ?? 0).level;
    this.dragonBarrelRollTimer = 0.62;
    this.barrelRollCooldown = bondLvl >= 11 ? 1.5 : 2.2;
    this.cameraFovPunch = 4.2;
    this.spawnBurst(this.fermixPos.x, this.fermixPos.y, this.fermixPos.z, 0xfde047, 14);
    this.callbacks.onCombatMasteryEvent?.({ kind: 'aerial_barrel_roll' });
    this.showToast('Aerial Wind-Roll Maneuver!', 1.3);
  }

  private toggleLockOn(): void {
    const activeTargetPos = this.isRidingDragon ? this.fermixPos : this.playerPos;
    const lockRange = 30 + (this.settings.targetingSensitivity ?? 1.0) * 8;
    const candidates = this.enemies
      .filter((e) => e.alive && e.pos.distanceTo(activeTargetPos) < lockRange)
      .sort((a, b) => a.pos.distanceTo(activeTargetPos) - b.pos.distanceTo(activeTargetPos));

    if (candidates.length === 0) {
      this.lockedEnemyId = null;
      this.lockOnRing.visible = false;
      this.showToast('No enemy in lock-on range', 1.5);
      return;
    }

    if (!this.lockedEnemyId) {
      const first = candidates[0];
      this.lockedEnemyId = first.id;
      this.showToast(`Locked onto ${first.name}`, 1.8);
      return;
    }

    const idx = candidates.findIndex((e) => e.id === this.lockedEnemyId);
    if (idx >= 0 && idx + 1 < candidates.length) {
      const next = candidates[idx + 1];
      this.lockedEnemyId = next.id;
      this.showToast(`Switched Target · ${next.name}`, 1.6);
    } else {
      this.lockedEnemyId = null;
      this.lockOnRing.visible = false;
      this.showToast('Target Lock Released', 1.4);
    }
  }

  private performSwordAttack(heavy: boolean, chargeMult = 1.0): void {
    const style = this.getActiveStyleBonuses();
    const weaponAttrs = this.getActiveWeaponAttrs();
    const mom = this.getMomentumTier();
    const assistStaminaMult = this.settings.simplifiedCombatAssist ? 0.85 : 1.0;
    const cost = Math.round((heavy ? 20 : 10) * assistStaminaMult);
    if (this.attackCooldown > 0 || this.stamina < cost) return;
    this.stamina = Math.max(0, this.stamina - cost);
    this.isHeavySwing = heavy;
    this.isBlocking = false;
    this.parryWindowTimer = 0;

    const isDashSlash = this.dodgeAttackTimer > 0 && !this.isAirborne;
    const isMagicChain = this.magicFlowTimer > 0;
    if (isDashSlash) this.dodgeAttackTimer = 0;
    if (isMagicChain) this.magicFlowTimer = 0;

    // Light-to-Heavy Cross-Slash Transition & Directional Branch Detection
    const prevComboStep = this.comboStep;
    const isLightToHeavyCross = heavy && prevComboStep >= 2 && !this.isAirborne;

    let inFwd = this.virtualMoveZ;
    let inRight = this.virtualMoveX;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) inFwd += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) inFwd -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) inRight += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) inRight -= 1;
    const inMag = Math.hypot(inFwd, inRight);

    let branchKind: 'lunge' | 'sweep' | 'counter_cut' | 'cross_slash' | 'standard' = 'standard';
    if (isLightToHeavyCross) {
      branchKind = 'cross_slash';
    } else if (!heavy && !this.isAirborne && inMag > 0.25 && prevComboStep >= 1) {
      if (inFwd < -0.45) branchKind = 'counter_cut';
      else if (Math.abs(inRight) > Math.abs(inFwd) * 1.1) branchKind = 'sweep';
      else if (inFwd > 0.55) branchKind = 'lunge';
    }

    const hasTempest = this.hasCombatTechnique('tempest_chain');
    const hasCrossSlash = this.hasCombatTechnique('crimson_cross_slash');
    const maxCombo = hasTempest ? 5 : 4;
    this.comboStep = heavy ? maxCombo : (this.comboStep % maxCombo) + 1;
    this.comboResetTimer = 1.75;

    const speedFactor = Math.max(0.75, style.attackSpeedMult * weaponAttrs.attackSpeedMult);
    const rawDuration = heavy ? 0.38 : this.comboStep >= maxCombo ? 0.35 : isDashSlash ? 0.27 : 0.24;
    this.attackDuration = rawDuration / speedFactor;
    this.attackTimer = this.attackDuration;
    const baseCd = (heavy ? 0.35 : this.comboStep >= maxCombo ? 0.28 : 0.19) / speedFactor;
    this.attackCooldown = isMagicChain ? baseCd * 0.76 : baseCd;
    this.swingsAttempted += 1;

    // Open Heavy-to-Magic instant flow cancel window on heavy / cross-slash
    if (heavy || isLightToHeavyCross) {
      this.heavyFlowTimer = 1.6;
    }

    const weapon =
      WEAPONS.find((w) => w.id === this.progress.customization.weaponId) ?? WEAPONS[0];
    const armor =
      ARMORS.find((a) => a.id === this.progress.customization.armorId) ?? ARMORS[0];
    const weaponUp = this.progress.weaponUpgrades?.[weapon.id] ?? 0;
    const activeSet = getActiveEquipmentSet(weapon.id, armor.id);
    const kaelComplete = (this.progress.completedCompanionStages?.kael ?? 0) >= 3;
    const isParryCounter = this.parryCounterTimer > 0;
    const hasRiposte = this.hasCombatTechnique('riposte_flash');
    const hasSkyPlunge = this.hasCombatTechnique('sky_plunge');
    const isInfused = this.spellBladeInfusionTimer > 0;
    const isMomentumSurge = heavy && this.momentum >= 85;
    if (isMomentumSurge) {
      this.momentum = Math.max(35, this.momentum - 45);
      this.callbacks.onCombatMasteryEvent?.({ kind: 'momentum_surge' });
    }

    if (isMomentumSurge) {
      this.combatCallout = 'MOMENTUM SURGE STRIKE!';
      this.combatCalloutTimer = 1.8;
      this.setTimingFeedback('MOMENTUM SURGE!', 'perfect', 1.8);
    } else if (isParryCounter) {
      this.parryCounterTimer = 0;
      if (heavy) {
        // Heavy Parry-Counter Branch: Guard-Shatter Counter-Cleave (+22 Momentum & bonus shockwave)
        this.addMomentum(22, 'parry_counter_cleave');
        this.cameraFovPunch = 4.5;
        this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.45, this.playerPos.z, 0xf59e0b, 7.2);
        this.combatCallout = 'GUARD-SHATTER COUNTER-CLEAVE!';
        this.combatCalloutTimer = 1.9;
        this.setTimingFeedback('COUNTER-CLEAVE!', 'perfect', 1.8);
      } else {
        // Light Parry-Counter Branch: Sovereign Riposte Flash
        this.cameraFovPunch = 3.5;
        this.combatCallout = hasRiposte ? 'SOVEREIGN RIPOSTE FLASH!' : 'SOVEREIGN RIPOSTE!';
        this.combatCalloutTimer = 1.7;
        this.setTimingFeedback(hasRiposte ? 'RIPOSTE FLASH!' : 'SOVEREIGN RIPOSTE!', 'perfect', 1.7);
      }
    } else if (branchKind === 'cross_slash') {
      this.combatCallout = hasCrossSlash ? 'CRIMSON CROSS-SLASH!' : 'LIGHT-TO-HEAVY FINISHER!';
      this.combatCalloutTimer = 1.5;
      this.setTimingFeedback('CROSS-SLASH!', 'perfect', 1.5);
    } else if (isDashSlash) {
      this.combatCallout = 'DASH-SLASH FLOW!';
      this.combatCalloutTimer = 1.4;
      this.setTimingFeedback('DASH-SLASH FLOW!', 'flow', 1.4);
    } else if (isMagicChain) {
      this.combatCallout = 'SPELL-BLADE CHAIN!';
      this.combatCalloutTimer = 1.4;
      this.setTimingFeedback('SPELL-BLADE CHAIN!', 'flow', 1.4);
    } else if (branchKind === 'sweep') {
      this.setTimingFeedback('WIDE SWEEP ARC', 'flow', 1.1);
    } else if (branchKind === 'lunge') {
      this.setTimingFeedback('PIERCING LUNGE', 'flow', 1.1);
    } else if (branchKind === 'counter_cut') {
      this.setTimingFeedback('EVADING COUNTER-CUT', 'flow', 1.1);
    } else if (chargeMult > 1.18) {
      this.combatCallout = 'CHARGED GUARD-BREAK!';
      this.combatCalloutTimer = 1.6;
      this.setTimingFeedback('CHARGED CLEAVE!', 'perfect', 1.5);
    } else if (this.comboStep === 5 && hasTempest) {
      this.combatCallout = '5-HIT TEMPEST FINISHER!';
      this.combatCalloutTimer = 1.7;
      this.setTimingFeedback('TEMPEST FINISHER!', 'perfect', 1.6);
    }
    this.audio.playSwordSwing(
      Math.min(4, this.comboStep),
      Boolean(weapon.isAetherion) || heavy || isParryCounter || this.comboStep === 5 || isDashSlash || isMomentumSurge
    );

    // Multi-angle directional attack: locked target > auto-target assist > current directional movement > camera forward
    const locked = this.enemies.find((e) => e.id === this.lockedEnemyId && e.alive);
    let aimTarget: EnemyEntity | null = locked ?? null;
    if (locked) {
      this.playerYaw = Math.atan2(
        locked.pos.x - this.playerPos.x,
        locked.pos.z - this.playerPos.z
      );
    } else {
      let nearest: EnemyEntity | null = null;
      if (this.settings.autoTargetAssist) {
        let bestScore = 9.2;
        for (const e of this.enemies) {
          if (!e.alive || e.isFlying) continue;
          const d = e.pos.distanceTo(this.playerPos);
          if (d < bestScore) {
            bestScore = d;
            nearest = e;
          }
        }
      }
      if (nearest) {
        aimTarget = nearest;
        this.playerYaw = Math.atan2(
          nearest.pos.x - this.playerPos.x,
          nearest.pos.z - this.playerPos.z
        );
      } else if (inMag > 0.15) {
        const moveDirX = -Math.sin(this.camYaw) * inFwd + Math.cos(this.camYaw) * inRight;
        const moveDirZ = -Math.cos(this.camYaw) * inFwd - Math.sin(this.camYaw) * inRight;
        this.playerYaw = Math.atan2(moveDirX, moveDirZ);
      } else {
        this.playerYaw = this.camYaw + Math.PI;
      }
    }
    this.jacky.root.rotation.y = this.playerYaw;

    // Directional combat step-in (extra lunge on Forward Lunge / Dash-Slash; subtle backstep on Counter-Cut)
    const distToAim = aimTarget ? aimTarget.pos.distanceTo(this.playerPos) : 99;
    if (isParryCounter && hasRiposte && aimTarget && distToAim < 9.5) {
      const lx = aimTarget.pos.x - Math.sin(this.playerYaw) * 2.1;
      const lz = aimTarget.pos.z - Math.cos(this.playerYaw) * 2.1;
      this.playerPos.x = THREE.MathUtils.lerp(this.playerPos.x, lx, 0.72);
      this.playerPos.z = THREE.MathUtils.lerp(this.playerPos.z, lz, 0.72);
      this.playerPos.y = groundHeightAt(this.playerPos.x, this.playerPos.z);
      this.attackStepSpeed = 8.5;
    } else if (branchKind === 'counter_cut') {
      this.attackStepSpeed = -5.5;
    } else if (branchKind === 'lunge') {
      this.attackStepSpeed = distToAim < 2.2 ? 3.5 : 11.8;
    } else if (isDashSlash) {
      this.attackStepSpeed = distToAim < 2.2 ? 3.5 : 13.5;
    } else if (distToAim > 2.4 && distToAim < 7.2) {
      this.attackStepSpeed = heavy ? 8.0 : 6.4;
    } else {
      this.attackStepSpeed = heavy ? 4.2 : 3.2;
    }

    // Aerial Combo & Helmbreaker Plunge Smash (fluid mid-air hang-time for 2 light slashes, Heavy plunges!)
    const isAerial = this.isAirborne;
    let isPlungeSmash = false;
    if (isAerial) {
      this.aerialSlashCount += 1;
      if (!heavy && this.aerialSlashCount <= (hasSkyPlunge ? 2 : 1)) {
        this.playerVelY = Math.max(this.playerVelY, hasSkyPlunge ? 4.4 : 2.6);
        this.combatCallout = this.aerialSlashCount === 2 ? 'AERIAL COMBO SLASH!' : 'AERIAL SLASH!';
        this.combatCalloutTimer = 1.25;
        this.setTimingFeedback('AERIAL SLASH!', 'flow', 1.2);
      } else {
        this.playerVelY = -19.5;
        isPlungeSmash = true;
        this.cameraFovPunch = 4.2;
        this.combatCallout = hasSkyPlunge ? 'HELMBREAKER SKY-PLUNGE!' : 'HELMBREAKER PLUNGE!';
        this.combatCalloutTimer = 1.65;
        this.setTimingFeedback('HELMBREAKER PLUNGE!', 'perfect', 1.5);
      }
    }

    const upgradedBase = weapon.damage + weaponUp * 5;
    const setMult = 1 + (activeSet ? activeSet.damageBonusPct : 0);
    const counterWeaponMult = 1 + weaponAttrs.counterBonusPct / 100;
    const counterMult = isParryCounter
      ? (hasRiposte ? 2.15 : kaelComplete ? 1.98 : 1.75) * counterWeaponMult
      : 1.0;
    const styleDmgMult = heavy ? style.heavyDamageMult : style.lightDamageMult;
    const branchMult =
      branchKind === 'cross_slash'
        ? hasCrossSlash
          ? 1.24
          : 1.12
        : branchKind === 'lunge'
        ? 1.14
        : branchKind === 'counter_cut'
        ? 1.12
        : 1.0;
    const comboMult = heavy
      ? 1.82 * chargeMult
      : this.comboStep === 5
      ? 1.9
      : this.comboStep === 4
      ? 1.64
      : this.comboStep === 3
      ? 1.34
      : 1.0;
    const baseDmg =
      upgradedBase *
      setMult *
      counterMult *
      styleDmgMult *
      mom.dmgMult *
      branchMult *
      (isMomentumSurge ? 1.38 : 1.0) *
      (1 + this.progress.skills.bladeMastery * 0.15) *
      comboMult *
      (isPlungeSmash ? 1.52 : isAerial ? 1.32 : 1.0) *
      (isInfused ? 1.26 : 1.0) *
      (isDashSlash ? 1.22 : 1.0) *
      (isMagicChain ? 1.18 : 1.0) *
      (this.resonanceTimer > 0 ? 1.38 : 1.0);

    const fwdX = Math.sin(this.playerYaw);
    const fwdZ = Math.cos(this.playerYaw);

    const strikeOrigin = _v2.set(
      this.playerPos.x + fwdX * 2.2,
      this.playerPos.y + 1.1,
      this.playerPos.z + fwdZ * 2.2
    );
    this.triggerHazardsNear(strikeOrigin, (heavy || isPlungeSmash ? 4.8 : 3.4) + (isInfused ? 1.0 : 0));

    // Allow sword strikes to shatter nearby Captive Cage locks
    for (const cage of this.captiveCages) {
      if (!cage.rescued && cage.pos.distanceTo(strikeOrigin) <= 4.6) {
        this.rescueCaptiveCage(cage);
      }
    }

    // Initialize swept multi-frame active hitbox with directional branching geometry
    const arcaneInfusedReachBonus = isInfused ? (style.id === 'arcane_warrior' ? 1.6 : 1.1) : 0;
    const reach =
      (chargeMult > 1.18 || isPlungeSmash || isMomentumSurge
        ? 7.4
        : branchKind === 'lunge'
        ? 6.4
        : heavy || isAerial || this.comboStep >= 4 || isDashSlash || branchKind === 'sweep'
        ? 6.1
        : 4.8) + arcaneInfusedReachBonus;
    const minDot =
      isAerial || this.comboStep === 5 || branchKind === 'sweep' || isMomentumSurge
        ? -1.0
        : heavy || this.comboStep === 4 || branchKind === 'cross_slash'
        ? -0.5
        : -0.28;
    const isGuardBreak =
      heavy ||
      this.comboStep >= 3 ||
      isAerial ||
      isParryCounter ||
      chargeMult > 1.18 ||
      isInfused ||
      isDashSlash ||
      branchKind === 'cross_slash' ||
      isMomentumSurge;
    const stuns =
      heavy ||
      isAerial ||
      isParryCounter ||
      this.comboStep >= 4 ||
      isInfused ||
      isDashSlash ||
      branchKind === 'cross_slash' ||
      isMomentumSurge;
    const source: 'light' | 'heavy' | 'magic' =
      heavy || isParryCounter || this.comboStep === 5 || branchKind === 'cross_slash' || isMomentumSurge
        ? 'heavy'
        : isInfused || isMagicChain
        ? 'magic'
        : 'light';
    const swingActiveDur = heavy ? 0.19 : this.comboStep >= 4 ? 0.16 : 0.14;

    this.activeSwing = {
      timer: swingActiveDur,
      duration: swingActiveDur,
      reach,
      minDot,
      baseDmg,
      heavy: heavy || isMomentumSurge || branchKind === 'cross_slash',
      isGuardBreak,
      stuns,
      source,
      isParryCounter,
      isPlungeSmash,
      isAerial,
      isInfused,
      isDashSlash,
      chargeMult,
      comboStep: this.comboStep,
      branchKind,
      hitEnemyIds: new Set<string>(),
      landedAny: false,
    };

    // Immediately evaluate frame-0 hits so strikes feel crisp and instant
    this.processActiveSwing(0);

    if (
      weapon.isAetherion ||
      heavy ||
      isAerial ||
      this.resonanceTimer > 0 ||
      isParryCounter ||
      isInfused ||
      isDashSlash ||
      isMomentumSurge ||
      branchKind === 'cross_slash'
    ) {
      this.spawnBurst(
        this.playerPos.x + fwdX * 1.9,
        this.playerPos.y + 1.3,
        this.playerPos.z + fwdZ * 1.9,
        isMomentumSurge
          ? 0xfef08a
          : isInfused || isParryCounter || isMagicChain
          ? 0x38bdf8
          : heavy || this.comboStep === 5 || isDashSlash || branchKind === 'cross_slash'
          ? 0xff9e3d
          : 0xf5b942,
        heavy || isParryCounter || this.comboStep === 5 || isMomentumSurge ? 16 : 7
      );
    }
  }

  private processActiveSwing(dt: number): void {
    const sw = this.activeSwing;
    if (!sw) return;

    const fwdX = Math.sin(this.playerYaw);
    const fwdZ = Math.cos(this.playerYaw);
    const hasExecCleave = this.hasCombatTechnique('executioner_cleave');
    let hitThisFrame = false;
    let firstHitEnemy: EnemyEntity | null = null;

    for (const enemy of this.enemies) {
      if (!enemy.alive || sw.hitEnemyIds.has(enemy.id)) continue;
      const dx = enemy.pos.x - this.playerPos.x;
      const dz = enemy.pos.z - this.playerPos.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      const bodyRadius = enemy.hitRadius ?? (enemy.isBoss || enemy.isSiegeEngine ? 1.75 : 0.85);
      if (dist <= sw.reach + bodyRadius) {
        const dot = (dx * fwdX + dz * fwdZ) / Math.max(0.001, dist);
        if (dist <= bodyRadius + 1.4 || dot >= sw.minDot) {
          sw.hitEnemyIds.add(enemy.id);
          let hitDmg = sw.baseDmg;
          if (hasExecCleave && enemy.stunTimer > 0.15) {
            hitDmg *= 1.35;
            this.stamina = Math.min(this.maxStamina, this.stamina + 14);
            this.addDragonSynergy(8);
            this.combatCallout = 'EXECUTIONER CLEAVE!';
            this.combatCalloutTimer = 1.5;
            this.setTimingFeedback('EXECUTIONER CLEAVE!', 'perfect', 1.5);
          }
          this.damageEnemy(enemy, hitDmg, sw.isGuardBreak, sw.stuns, sw.source);
          hitThisFrame = true;
          if (!firstHitEnemy) firstHitEnemy = enemy;
        }
      }
    }

    if (hitThisFrame) {
      // Tactile micro hit-stop (crisp impact weight without feeling sluggish)
      const hitStopTarget = sw.heavy || sw.isParryCounter || sw.comboStep === 5 ? 0.046 : 0.022;
      this.hitStopTimer = Math.max(this.hitStopTimer, hitStopTarget);

      // Sword-to-Magic flow: landing strikes shaves active spell cooldowns & builds Spell Surge stacks
      this.swordToMagicCharge = Math.min(3, this.swordToMagicCharge + 1);
      for (let i = 0; i < 5; i++) {
        if (this.skillCooldowns[i] > 0) {
          this.skillCooldowns[i] = Math.max(0, this.skillCooldowns[i] - 0.25);
        }
      }

      if (!sw.landedAny) {
        sw.landedAny = true;
        this.swingsLanded += 1;
        this.liveComboHits += 1;
        this.liveComboTimer = 3.6;
        if (this.liveComboHits >= 5) {
          this.callbacks.onCombatMasteryEvent?.({ kind: 'combo_record', value: this.liveComboHits });
        }
        if (this.swingsAttempted >= 8) {
          const acc = Math.min(100, Math.round((this.swingsLanded / this.swingsAttempted) * 100));
          this.callbacks.onCombatMasteryEvent?.({ kind: 'accuracy_record', value: acc });
        }

        const style = this.getActiveStyleBonuses();
        const moveKey = sw.isParryCounter
          ? 'counter'
          : sw.isDashSlash
          ? 'dash_slash'
          : sw.branchKind && sw.branchKind !== 'standard'
          ? sw.branchKind
          : sw.isInfused
          ? 'infused'
          : sw.heavy
          ? 'heavy'
          : `light_${sw.comboStep}`;
        this.addMomentum(sw.isParryCounter ? 20 : sw.heavy || sw.branchKind === 'cross_slash' ? 14 : 10, moveKey);

        this.addDragonSynergy(
          Math.round((sw.isParryCounter ? 18 : sw.heavy || sw.comboStep === 5 ? 12 : 6) * style.synergyGainMult)
        );
        this.screenShake = Math.max(
          this.screenShake,
          sw.heavy || sw.isAerial || sw.isParryCounter || sw.comboStep === 5 ? 0.28 : 0.12
        );
        if (sw.comboStep >= 4 || sw.isParryCounter || sw.chargeMult > 1.18 || sw.isPlungeSmash || sw.branchKind === 'cross_slash') {
          this.spawnShockwave(
            this.playerPos.x + fwdX * 2.2,
            this.playerPos.y + 0.35,
            this.playerPos.z + fwdZ * 2.2,
            sw.isParryCounter || sw.isInfused ? 0x38bdf8 : sw.branchKind === 'cross_slash' ? 0xf43f5e : 0xf5b942,
            sw.comboStep === 5 || sw.isPlungeSmash ? 8.4 : sw.chargeMult > 1.18 ? 7.6 : 6.2
          );
        }
        if (this.activeTrainingState) {
          const dId = this.activeTrainingState.def.id;
          if (dId === 'drill_combo' && (sw.comboStep >= 4 || sw.heavy || sw.isPlungeSmash)) {
            this.advanceTrainingDrill(1);
          } else if (dId === 'drill_free' && (sw.comboStep >= 3 || sw.heavy || sw.isParryCounter)) {
            this.advanceTrainingDrill(1);
          } else if (
            dId === 'drill_branch_combo' &&
            ((sw.branchKind && sw.branchKind !== 'standard') || sw.isDashSlash || sw.isParryCounter || sw.comboStep >= 4)
          ) {
            this.advanceTrainingDrill(1);
          } else if (dId === 'drill_arcane_flow' && sw.isInfused) {
            this.advanceTrainingDrill(1);
          }
        }

        // Synchronized Dragon Combo Assist: Fermix seamlessly follows up Jacky's combo finisher / heavy cleave!
        if (
          !this.isRidingDragon &&
          firstHitEnemy &&
          firstHitEnemy.alive &&
          (sw.comboStep >= 4 || sw.heavy || sw.isParryCounter) &&
          this.dragonCompanionAttackCd <= 0.6 &&
          (this.dragonCommandMode === 'defend' || this.dragonCommandMode === 'focus' || this.dragonCommandMode === 'follow') &&
          this.fermixPos.distanceTo(firstHitEnemy.pos) <= 24
        ) {
          this.triggerDragonComboFollowUp(firstHitEnemy);
        }
      }
    }

    if (dt > 0) {
      sw.timer -= dt;
      if (sw.timer <= 0) {
        if (!sw.landedAny && this.momentum > 5) {
          // Whiffing an attack shaves a tiny bit of momentum to reward accuracy
          this.momentum = Math.max(0, this.momentum - 4);
        }
        this.activeSwing = null;
      }
    }
  }

  private triggerDragonComboFollowUp(target: EnemyEntity): void {
    const spActive = this.getActiveDragonSpecies();
    const upCombat = this.getDragonCombatUpgrades();
    this.dragonCompanionAttackCd = 2.8;
    this.fermixYaw = Math.atan2(target.pos.x - this.fermixPos.x, target.pos.z - this.fermixPos.z);
    this.fermix.root.rotation.y = this.fermixYaw;
    this.dragonRoarAnimTimer = 0.55;
    this.fermix.fireLight.intensity = 9;
    this.audio.playDragonFire();
    const mouth = new THREE.Vector3();
    this.fermix.mouthAnchor.getWorldPosition(mouth);
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 8, 8),
      new THREE.MeshBasicMaterial({ color: spActive.fireColor })
    );
    orb.position.copy(mouth);
    this.scene.add(orb);
    const dir = _v1.subVectors(target.pos, mouth).add(new THREE.Vector3(0, 1.0, 0)).normalize();
    this.projectiles.push({
      mesh: orb,
      vel: dir.clone().multiplyScalar(42),
      life: 1.5,
      damage: (36 + upCombat.flameBreath * 9) * (1 + this.progress.skills.dragonBond * 0.14),
      fromPlayer: true,
      radius: 3.4,
      stuns: true,
      isDragonFire: true,
      targetId: target.id,
      homingStrength: 7.5,
    });
    this.addDragonSynergy(6);
    this.setTimingFeedback(`${spActive.name.toUpperCase()} COMBO ASSIST!`, 'flow', 1.6);
  }

  private castSkill(slot: number): void {
    if (this.skillCooldowns[slot] > 0) return;

    const style = this.getActiveStyleBonuses();
    const weaponAttrs = this.getActiveWeaponAttrs();
    const mom = this.getMomentumTier();
    const isHeavyToMagic = this.heavyFlowTimer > 0;
    if (isHeavyToMagic) this.heavyFlowTimer = 0;

    // Sword-to-Magic Flow + Heavy-to-Magic Tempest Cancel + Fighting Style & Weapon Magic Efficiency!
    const surgeStacks = this.swordToMagicCharge;
    const surgeMult = 1 + surgeStacks * 0.08 + (isHeavyToMagic ? 0.22 : 0);
    const magicMult =
      (1 + this.progress.skills.aetherResonance * 0.18) *
      surgeMult *
      style.magicDamageMult *
      mom.dmgMult;
    const costScale = Math.max(0.55, style.magicCostMult * (1 - weaponAttrs.magicEfficiencyPct / 200));
    const triggerSynergy =
      this.lastSpellTimer > 0 &&
      ((slot === 2 && this.lastSpellSlot === 0) || (slot === 0 && this.lastSpellSlot === 2));

    // Smoothly orient toward locked or front-cone enemy for accurate spell casting
    const locked = this.enemies.find((e) => e.id === this.lockedEnemyId && e.alive) ?? null;
    let spellTarget: EnemyEntity | null = locked;
    if (!spellTarget) {
      const camFwdX = -Math.sin(this.camYaw);
      const camFwdZ = -Math.cos(this.camYaw);
      let bestDist = 26;
      for (const e of this.enemies) {
        if (!e.alive) continue;
        const dx = e.pos.x - this.playerPos.x;
        const dz = e.pos.z - this.playerPos.z;
        const d = Math.hypot(dx, dz);
        if (d < bestDist && d > 0.5) {
          const dot = (dx * camFwdX + dz * camFwdZ) / d;
          if (dot > 0.35) {
            bestDist = d;
            spellTarget = e;
          }
        }
      }
    }

    if (slot === 0) {
      const c0 = Math.round(16 * costScale);
      if (this.magic < c0) return this.showToast('Not enough Aether Magic');
      this.magic -= c0;
      this.skillCooldowns[0] = 2.8;
      if (spellTarget) {
        this.playerYaw = Math.atan2(
          spellTarget.pos.x - this.playerPos.x,
          spellTarget.pos.z - this.playerPos.z
        );
      } else {
        this.playerYaw = this.camYaw + Math.PI;
      }
      this.audio.playMagicCast('aether');

      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.18, 8, 16, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xf5c86b })
      );
      mesh.position.set(this.playerPos.x, this.playerPos.y + 1.35, this.playerPos.z);
      mesh.rotation.set(Math.PI / 2, this.playerYaw, 0);
      this.scene.add(mesh);

      const aimDy = spellTarget
        ? THREE.MathUtils.clamp((spellTarget.pos.y + 1.2 - (this.playerPos.y + 1.35)) * 1.4, -10, 12)
        : 0;
      this.projectiles.push({
        mesh,
        vel: new THREE.Vector3(Math.sin(this.playerYaw) * 35, aimDy, Math.cos(this.playerYaw) * 35),
        life: 1.55,
        damage: 44 * magicMult,
        fromPlayer: true,
        radius: 2.6,
        targetId: spellTarget?.id,
        homingStrength: 5.5,
      });
    } else if (slot === 1) {
      const c1 = Math.round(22 * costScale);
      if (this.magic < c1) return this.showToast('Not enough Aether Magic');
      this.magic -= c1;
      this.skillCooldowns[1] = 8.0;
      this.shieldTimer = 7.0;
      const zevBonus = (this.progress.completedCompanionStages?.zevurika ?? 0) >= 3 ? 1.15 : 1.0;
      const healAmt = Math.round((40 + this.progress.skills.zevurikaLight * 12) * zevBonus);
      this.hp = Math.min(this.maxHp, this.hp + healAmt);
      this.spawnDamageNumber(this.playerPos.x, this.playerPos.y, this.playerPos.z, healAmt, 'heal', 'HEAL');
      this.audio.playMagicCast('light');
      this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.4, this.playerPos.z, 0x7dd3fc, 15);
      this.showToast('Zevurika’s Light Shield restores vitality');
    } else if (slot === 2) {
      const c2 = Math.round(26 * costScale);
      if (this.magic < c2) return this.showToast('Not enough Aether Magic');
      this.magic -= c2;
      this.skillCooldowns[2] = 7.5;
      this.audio.playDragonFire();
      this.screenShake = 0.3;
      this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.2, this.playerPos.z, 0xff5a26, 22);
      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (e.pos.distanceTo(this.playerPos) <= 11.5) {
          this.damageEnemy(e, 56 * magicMult, true, true, 'magic');
        }
      }
      this.showToast('Flame of Rebirth stuns nearby foes!');
    } else if (slot === 3) {
      const c3 = Math.round(30 * costScale);
      if (this.magic < c3) return this.showToast('Not enough Aether Magic');
      this.magic -= c3;
      this.skillCooldowns[3] = 11.0;
      this.resonanceTimer = 9.0;
      this.audio.playMagicCast('nova');
      this.screenShake = 0.35;
      this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.3, this.playerPos.z, 0xf5b942, 24);
      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (e.pos.distanceTo(this.playerPos) <= 13) {
          this.damageEnemy(e, 72 * magicMult, true, false, 'magic');
        }
      }
      this.showToast('Covenant Nova & Flame Resonance awakened!');
    } else if (slot === 4) {
      const c4 = Math.round(45 * costScale);
      if (this.magic < c4) return this.showToast('Requires Aether Magic for Ultimate');
      this.magic -= c4;
      this.skillCooldowns[4] = 18.0;
      this.audio.playDragonRoar();
      this.audio.playMagicCast('nova');
      this.screenShake = 0.48;
      this.spawnBurst(this.playerPos.x, this.playerPos.y + 2.0, this.playerPos.z, 0xffb71c, 32);

      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (e.pos.distanceTo(this.playerPos) <= 22) {
          this.damageEnemy(e, 118 * magicMult, true, true, 'magic');
          this.spawnBurst(e.pos.x, e.pos.y + 2.0, e.pos.z, 0xff5a26, 12);
        }
      }
      this.showToast('ULTIMATE: Last Flame of Eldoria — Coordinated Dragon Strike!', 3.6);
    }

    // Cancel late sword animation seamlessly and open Magic-to-Sword follow-up flow!
    this.attackTimer = 0;
    this.attackCooldown = 0;
    this.activeSwing = null;
    this.spellCastAnimTimer = 0.28;
    this.magicFlowTimer = 2.6;
    this.addMomentum(isHeavyToMagic ? 18 : 12, `magic_${slot}`);

    if (isHeavyToMagic) {
      this.combatCallout = 'HEAVY-TO-MAGIC TEMPEST FLOW!';
      this.combatCalloutTimer = 1.7;
      this.setTimingFeedback('AETHER TEMPEST +22%!', 'perfect', 1.7);
      if (this.activeTrainingState?.def.id === 'drill_arcane_flow') {
        this.advanceTrainingDrill(1);
      }
    } else if (surgeStacks > 0) {
      this.swordToMagicCharge = 0;
      this.setTimingFeedback(`SWORD-TO-SPELL SURGE +${surgeStacks * 8}%!`, 'flow', 1.5);
    }

    if (triggerSynergy) {
      this.combatCallout = 'COVENANT FLARE SYNERGY!';
      this.combatCalloutTimer = 2.1;
      this.setTimingFeedback('COVENANT FLARE SYNERGY!', 'perfect', 1.9);
      this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0xf5b942, 14);
      this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.6, this.playerPos.z, 0xfef08a, 24);
      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (e.pos.distanceTo(this.playerPos) <= 15) {
          this.damageEnemy(e, 52 * magicMult, true, true, 'magic');
        }
      }
      this.showToast('Spell Synergy: Covenant Flare unleashed bonus radiant burst!', 3.2);
      this.lastSpellSlot = -1;
      this.lastSpellTimer = 0;
    } else {
      this.lastSpellSlot = slot;
      this.lastSpellTimer = 5.0;
    }

    // Hero Combat Mastery: Spell-Blade Aether Infusion (slots 0, 2, 3 empower sword strikes for 8s!)
    if ((slot === 0 || slot === 2 || slot === 3) && (this.hasCombatTechnique('aether_infusion') || style.id === 'arcane_warrior')) {
      this.spellBladeInfusionTimer = style.id === 'arcane_warrior' ? 10.0 : 8.0;
      this.combatCallout = 'SPELL-BLADE AETHER INFUSED!';
      this.combatCalloutTimer = 1.8;
    }
  }

  private castDragonFire(): void {
    if (this.dragonFireCd > 0) return;
    this.dragonFireCd = 0.65;
    const sp = this.getActiveDragonSpecies();
    const up = this.getDragonCombatUpgrades();
    this.audio.playDragonFire();
    this.fermix.fireLight.intensity = 12;
    this.screenShake = 0.2;

    const dmg =
      (48 + sp.firePower * 0.22) *
      (1 + this.progress.skills.dragonBond * 0.2) *
      (1 + up.flameBreath * 0.18);
    const mouthWorld = new THREE.Vector3();
    this.fermix.mouthAnchor.getWorldPosition(mouthWorld);

    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    dir.normalize();

    for (let i = 0; i < 3; i++) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.9 + i * 0.16, 10, 8),
        new THREE.MeshBasicMaterial({
          color: i === 1 && sp.id === 'fermix' ? 0x1a151c : sp.fireColor,
        })
      );
      orb.position.copy(mouthWorld);
      this.scene.add(orb);
      const spread = (i - 1) * 0.07;
      const vel = dir.clone().multiplyScalar(56);
      vel.x += spread * 14;
      vel.z -= spread * 14;
      this.projectiles.push({
        mesh: orb,
        vel,
        life: 2.1,
        damage: dmg,
        fromPlayer: true,
        radius: 5.0 + up.flameBreath * 0.35,
        isDragonFire: true,
      });
    }

    // Volumetric ember sparks & rising charcoal smoke plumes around dragon breath
    if (this.settings.effectsQuality !== 'low') {
      const sparkCount = this.settings.effectsQuality === 'high' ? 12 : 6;
      this.spawnBurst(mouthWorld.x, mouthWorld.y, mouthWorld.z, sp.fireColor, sparkCount);
      this.spawnBurst(
        mouthWorld.x + dir.x * 2.5,
        mouthWorld.y + 0.5,
        mouthWorld.z + dir.z * 2.5,
        0x262126,
        Math.ceil(sparkCount * 0.45)
      );
    }
  }

  private castDragonSpecial(): void {
    if (this.dragonPulseCd > 0) return;
    const bondLvl = computeDragonBondLevel(this.progress.dragonBondXp ?? 0).level;
    this.dragonPulseCd = bondLvl >= 8 ? 4.4 : 5.5;
    const sp = this.getActiveDragonSpecies();
    const up = this.getDragonCombatUpgrades();
    this.audio.playDragonRoar();
    this.screenShake = 0.4;
    this.spawnBurst(this.fermixPos.x, this.fermixPos.y, this.fermixPos.z, sp.fireColor, 30);
    this.spawnFireScorch(this.fermixPos.x, this.fermixPos.z, sp.fireColor, 8.0);
    this.triggerHazardsNear(this.fermixPos, 20);

    if (sp.id === 'sylvawing') {
      this.hp = Math.min(this.maxHp, this.hp + 55);
      this.showToast('Sylvawing’s Emerald Gale heals you & blasts foes!');
    } else {
      this.showToast(`${sp.name} unleashes ${sp.specialName}!`);
    }

    const dmg =
      (78 + sp.firePower * 0.35) *
      (1 + this.progress.skills.dragonBond * 0.2) *
      (1 + up.flameBreath * 0.16);
    for (const e of this.enemies) {
      if (!e.alive) continue;
      if (e.pos.distanceTo(this.fermixPos) <= 28) {
        this.damageEnemy(e, dmg, true, true, 'dragon');
      }
    }
  }

  private damageEnemy(
    enemy: EnemyEntity,
    amount: number,
    heavy: boolean,
    stuns = false,
    source: 'light' | 'heavy' | 'magic' | 'dragon' | 'hazard' = heavy ? 'heavy' : 'light'
  ): void {
    const diff = DIFFICULTY_PROFILES[this.settings.combatDifficulty] ?? DIFFICULTY_PROFILES.normal;
    const personalityId = enemy.personality ?? getEnemyPersonalityForArchetype(enemy.archetype);
    enemy.personality = personalityId;
    const profile = ENEMY_PERSONALITIES[personalityId];
    const style = this.getActiveStyleBonuses();
    const weaponAttrs = this.getActiveWeaponAttrs();
    const mom = this.getMomentumTier();
    let finalDmg = amount;
    // Apply equipped weapon Eternal Covenant Imprint combat bonus
    const weaponImprintId = this.progress.weaponEternalImprints?.[this.progress.customization.weaponId];
    if (weaponImprintId) {
      const imp = ETERNAL_IMPRINTS.find((x) => x.id === weaponImprintId);
      if (imp) {
        finalDmg *= 1 + imp.damagePct * 0.01;
        if (source === 'dragon' && imp.synergyBonusPct > 0) {
          finalDmg *= 1 + imp.synergyBonusPct * 0.01;
        }
        if (source === 'magic' && imp.preferredStyle === 'arcane_warrior') {
          finalDmg *= 1.14;
        }
      }
    }
    // Expansion XIII — Horizontal Equipment Trait specialization bonus (balanced horizontal build identity)
    const weaponTraitId = this.progress.weaponHorizontalTraits?.[this.progress.customization.weaponId];
    if (weaponTraitId) {
      const hTrait = HORIZONTAL_EQUIPMENT_TRAITS.find((t) => t.id === weaponTraitId);
      if (hTrait) {
        finalDmg *= hTrait.damageMult;
        if (source === 'magic' && hTrait.magicBonusPct > 0) {
          finalDmg *= 1 + hTrait.magicBonusPct * 0.01;
        }
        if (source === 'dragon' && hTrait.dragonCoopPct > 0) {
          finalDmg *= 1 + hTrait.dragonCoopPct * 0.01;
        }
      }
    }
    if (this.activeTrialState?.mode === 'grandmaster_exam' && source === 'magic') {
      this.activeTrialState.gmSpellSyncCount = (this.activeTrialState.gmSpellSyncCount ?? 0) + 1;
    }
    let dmgKind: FloatingDamageNumber['kind'] =
      source === 'dragon' ? 'dragon' : source === 'magic' ? 'magic' : heavy ? 'heavy' : 'normal';
    let dmgLabel: string | undefined;

    // Reactive enemy evasion: agile duelists evade predictable slow heavies; bosses/elites sidestep light spam (never immune!)
    const isSlowHeavy = heavy && source === 'heavy' && this.momentum < 85;
    if (
      !enemy.isFlying &&
      !enemy.isSiegeEngine &&
      enemy.stunTimer <= 0 &&
      (enemy.dodgeCooldown ?? 0) <= 0
    ) {
      const agileHeavyEvade =
        profile.canEvadeSlowAttack && isSlowHeavy && enemy.adaptedAgainst === 'heavy' && Math.random() < 0.36;
      const lightSidestep =
        !heavy &&
        source === 'light' &&
        (enemy.archetype === 'dark_knight' ||
          enemy.archetype === 'masked_rider' ||
          enemy.archetype === 'undead_warrior' ||
          enemy.isBoss) &&
        Math.random() < diff.dodgeChance;
      if (agileHeavyEvade || lightSidestep) {
        enemy.dodgeTimer = 0.28;
        enemy.dodgeCooldown = 3.8;
        const side = Math.random() < 0.5 ? 1 : -1;
        enemy.dodgeDirX = Math.cos(enemy.yaw) * side;
        enemy.dodgeDirZ = -Math.sin(enemy.yaw) * side;
        enemy.attackCooldown = Math.min(enemy.attackCooldown, 0.48);
        this.spawnBurst(enemy.pos.x, enemy.pos.y + 1.2, enemy.pos.z, 0xdbeafe, 6);
        this.spawnDamageNumber(enemy.pos.x, enemy.pos.y, enemy.pos.z, 0, 'blocked', 'EVADED');
        this.showToast(
          agileHeavyEvade
            ? `${enemy.name} evaded your heavy swing! Catch them with Swift strikes or Magic!`
            : `${enemy.name} sidestepped! Counter with Heavy, Magic, or Fermix!`,
          1.7
        );
        return;
      }
    }

    // Directional Shield Facing Check: Frontal blocks vs. Flank / Rear Strikes!
    const atkOrigin = this.isRidingDragon ? this.fermixPos : this.playerPos;
    const toAtkX = atkOrigin.x - enemy.pos.x;
    const toAtkZ = atkOrigin.z - enemy.pos.z;
    const toAtkLen = Math.max(0.001, Math.hypot(toAtkX, toAtkZ));
    const enemyFwdX = Math.sin(enemy.yaw);
    const enemyFwdZ = Math.cos(enemy.yaw);
    const frontDot = (toAtkX * enemyFwdX + toAtkZ * enemyFwdZ) / toAtkLen;
    const isFlankOrRear = !enemy.isSiegeEngine && !enemy.isFlying && frontDot < profile.frontalShieldArcDot;

    if (enemy.blockingTimer > 0) {
      if (isFlankOrRear) {
        // Outflanked shield! Full bypass + 1.35× Flank Strike bonus!
        enemy.blockingTimer = 0;
        finalDmg *= 1.35;
        dmgKind = 'flank';
        dmgLabel = 'FLANK!';
        this.addMomentum(16, 'flank');
        this.callbacks.onCombatMasteryEvent?.({ kind: 'flank_strike' });
        if (this.activeTrainingState?.def.id === 'drill_branch_combo') {
          this.advanceTrainingDrill(1);
        }
        this.combatCallout = 'FLANK STRIKE — SHIELD BYPASSED!';
        this.combatCalloutTimer = 1.5;
        this.setTimingFeedback('FLANK STRIKE!', 'perfect', 1.5);
        this.spawnBurst(enemy.pos.x, enemy.pos.y + 1.3, enemy.pos.z, 0x38bdf8, 12);
      } else if (!heavy && source !== 'dragon' && source !== 'hazard') {
        finalDmg *= 0.28;
        dmgKind = 'blocked';
        dmgLabel = 'BLOCKED';
        enemy.attackCooldown = Math.min(enemy.attackCooldown, 0.35);
        this.showToast(`${enemy.name} blocked frontally! Flank around or Heavy Break (RMB)!`, 1.8);
      } else {
        enemy.blockingTimer = 0;
        enemy.stunTimer = Math.max(enemy.stunTimer, 2.0 * style.staggerMult * weaponAttrs.staggerPower);
        dmgKind = 'crit';
        dmgLabel = 'BREAK!';
        this.audio.playStaggerBell();
        this.combatCallout = 'GUARD BREAK!';
        this.combatCalloutTimer = 1.6;
        this.showToast(`Guard Break on ${enemy.name}! Staggered for bonus damage!`, 1.8);
      }
    } else if (isFlankOrRear && !enemy.isBoss && (source === 'light' || source === 'heavy')) {
      finalDmg *= 1.18;
      dmgKind = 'flank';
      dmgLabel = 'FLANK';
      this.addMomentum(8, 'flank');
      this.callbacks.onCombatMasteryEvent?.({ kind: 'flank_strike' });
    }

    // Sword-to-Flame Synchronized Ember Ignition: striking a scorched foe with Heavy/Magic/Infused sword detonates!
    if (
      (enemy.scorchBurnTimer ?? 0) > 0 &&
      (source === 'heavy' || source === 'magic' || this.spellBladeInfusionTimer > 0)
    ) {
      enemy.scorchBurnTimer = 0;
      const ignitionBonus = (28 + this.progress.skills.dragonBond * 6) * (style.id === 'dragon_guardian' ? 1.35 : 1.0);
      finalDmg += ignitionBonus;
      dmgKind = 'dragon';
      dmgLabel = 'IGNITION!';
      this.spawnShockwave(enemy.pos.x, enemy.pos.y + 0.4, enemy.pos.z, 0xff6b2b, 7.2);
      this.spawnBurst(enemy.pos.x, enemy.pos.y + 1.4, enemy.pos.z, 0xff9e3d, 16);
      this.addMomentum(14, 'ember_ignition');
      this.setTimingFeedback('EMBER IGNITION!', 'perfect', 1.5);
    }

    // Dragon Fire scorches foes & intimidates standard troops
    if (source === 'dragon') {
      enemy.scorchBurnTimer = 6.5;
      if (profile.fearsDragonRoar && !enemy.isBoss && !enemy.isSiegeEngine) {
        enemy.stunTimer = Math.max(enemy.stunTimer, 1.35);
      }
    }

    // Fair Pattern-Detection Adaptation (per enemy, capped duration + cooldown so enemies are NEVER immune)
    if (
      !enemy.isSiegeEngine &&
      (source === 'light' || source === 'heavy' || source === 'magic') &&
      (enemy.isBoss || enemy.archetype === 'dark_knight' || enemy.archetype === 'royal_soldier' || enemy.archetype === 'magical_guardian' || enemy.archetype === 'masked_rider')
    ) {
      if (!enemy.patternHistory) enemy.patternHistory = [];
      enemy.patternHistory.push(source);
      if (enemy.patternHistory.length > 4) enemy.patternHistory.shift();

      if (enemy.adaptedAgainst === source && (enemy.adaptedTimer ?? 0) > 0) {
        // Modest resistance when player keeps repeating the exact adapted move
        finalDmg *= 0.72;
      }

      const sameCount = enemy.patternHistory.filter((s) => s === source).length;
      const adaptThreshold = enemy.isBoss ? diff.bossAdaptHits : 3;
      if (sameCount >= adaptThreshold && (enemy.adaptCooldown ?? 0) <= 0) {
        enemy.patternHistory = [];
        enemy.adaptedAgainst = source;
        enemy.adaptedTimer = 5.5;
        enemy.adaptCooldown = 10.5;
        if (source === 'light') {
          enemy.blockingTimer = Math.max(enemy.blockingTimer, 2.2);
        } else if (source === 'heavy' && profile.canCounterHeavy) {
          // Elite riposte specialist counters predictable heavy spam with a telegraphed strike!
          enemy.telegraphTimer = Math.max(enemy.telegraphTimer, 0.62 * diff.telegraphDurationMult);
        }
        if (enemy.isBoss) {
          this.bossAdaptedName = enemy.name;
          this.bossAdaptedHintTimer = 4.6;
          this.spawnShockwave(enemy.pos.x, enemy.pos.y + 0.4, enemy.pos.z, 0xf97316, 7.5);
          this.audio.playBossTelegraph();
          this.combatCallout = 'BOSS ADAPTED — SWITCH TACTICS!';
          this.combatCalloutTimer = 2.2;
        }
        const hint =
          source === 'light'
            ? profile.adaptHintLight
            : source === 'heavy'
            ? profile.adaptHintHeavy
            : profile.adaptHintMagic;
        this.showToast(`${enemy.name} adapted! ${hint}`, 2.5);
      }
    }

    // Expansion X — Boss Tactical Identity (Weakness Exploit +28%, Strength Mitigation 0.82x & Rematch Modifiers)
    if (enemy.isBoss) {
      const bossProfile = getBossTacticalProfile(enemy.archetype);
      if (bossProfile) {
        if (source === bossProfile.weaknessType) {
          const unlockedMastery = new Set(this.progress.unlockedMasteryNodes ?? []);
          finalDmg *= unlockedMastery.has('mast_magic_2') ? 1.48 : 1.28;
          dmgKind = 'crit';
          dmgLabel = 'WEAKNESS!';
          this.addMomentum(10, 'boss_weakness');
          this.callbacks.onBossWeaknessDiscovered?.(enemy.archetype, bossProfile.weaknessLabel);
          this.callbacks.onCombatMasteryEvent?.({ kind: 'boss_weakness' });
        } else if (source === bossProfile.strengthType) {
          finalDmg *= 0.82;
        }
      }
      const activeMods = enemy.rematchModifiers ?? this.activeRematchModifiers;
      if (activeMods.includes('mod_fragile_edge')) {
        finalDmg *= 1.45;
      }
      if (activeMods.includes('mod_aegis_bastion')) {
        finalDmg *= 0.92;
      }
      if (activeMods.includes('mod_flame_bond') && source === 'dragon' && !activeMods.includes('mod_lone_blade')) {
        this.addDragonSynergy(10);
      }
    }

    // Expansion XI — Legendary Mastery Passive Perks & Weapon Style Specialization Bonuses
    const masteryNodes = new Set(this.progress.unlockedMasteryNodes ?? []);
    const activeWeaponId = this.progress.customization.weaponId;
    const weaponSpec = this.progress.weaponSpecializations?.[activeWeaponId];
    if (masteryNodes.has('mast_sword_1') && (source === 'light' || source === 'heavy')) {
      finalDmg *= 1.1;
    }
    if (masteryNodes.has('mast_magic_1') && source === 'magic') {
      finalDmg *= 1.15;
    }
    if (masteryNodes.has('mast_dragon_2') && source === 'dragon') {
      finalDmg *= 1.22;
    }
    if (masteryNodes.has('mast_mobility_2') && (this.isAirborne || dmgKind === 'flank')) {
      finalDmg *= 1.24;
    }
    if (weaponSpec === 'swift_blade' && Math.random() < 0.12) {
      finalDmg *= 1.3;
      dmgKind = 'crit';
    } else if (weaponSpec === 'arcane_warrior' && (source === 'magic' || this.spellBladeInfusionTimer > 0)) {
      finalDmg *= 1.16;
    } else if (weaponSpec === 'dragon_guardian' && source === 'dragon') {
      finalDmg *= 1.16;
    }

    // Bonus damage on staggered enemies, broken formations, & Siege-Breaker Heat
    if (enemy.stunTimer > 0.15) {
      finalDmg *= masteryNodes.has('mast_sword_2') ? 1.47 : 1.25;
      if (dmgKind === 'normal' || dmgKind === 'heavy') dmgKind = 'crit';
    }
    if ((enemy.formationBrokenTimer ?? 0) > 0) {
      finalDmg *= 1.3;
    }
    if (enemy.isSiegeEngine && source === 'dragon' && this.getDragonCombatUpgrades().flameBreath >= 5) {
      finalDmg *= 1.35;
    }
    // Interrupt Commander Reinforcement Horn on heavy/dragon/magic hits
    if ((enemy.hornTelegraph ?? 0) > 0 && (heavy || source === 'dragon' || source === 'magic')) {
      enemy.hornTelegraph = 0;
      enemy.hornCalled = true;
      enemy.stunTimer = Math.max(enemy.stunTimer, 2.8);
      if (this.activeWarState) this.activeWarState.hornInterrupted = true;
      this.audio.playStaggerBell();
      this.combatCallout = 'REINFORCEMENT HORN INTERRUPTED!';
      this.combatCalloutTimer = 2.2;
    }

    // Dragon or Magic Interrupt on boss telegraph
    if (enemy.isBoss && (source === 'dragon' || source === 'magic') && enemy.telegraphTimer > 0) {
      enemy.telegraphTimer = 0;
      enemy.isUnblockable = false;
      enemy.stunTimer = Math.max(enemy.stunTimer, source === 'dragon' ? 3.0 : 2.5);
      this.audio.playStaggerBell();
      this.combatCallout = source === 'magic' ? 'ARCANE INTERRUPT!' : 'DRAGON INTERRUPT!';
      this.combatCalloutTimer = 2.0;
      if (source === 'magic') {
        this.callbacks.onCombatMasteryEvent?.({ kind: 'arcane_interrupt' });
      }
    }

    if (stuns && !enemy.isSiegeEngine) {
      const aegisPoiseMult =
        enemy.isBoss && (enemy.rematchModifiers ?? this.activeRematchModifiers).includes('mod_aegis_bastion')
          ? 0.65
          : 1.0;
      const specStagger = weaponSpec === 'heavy_vanguard' ? 1.18 : 1.0;
      const stunDur =
        1.5 * style.staggerMult * weaponAttrs.staggerPower * mom.staggerMult * specStagger * aegisPoiseMult;
      enemy.stunTimer = Math.max(enemy.stunTimer, Math.min(2.9, stunDur));
      enemy.isUnblockable = false;
    }

    // Smooth graduated hit recoil velocity & body tilt (zero snappy teleporting)
    if (!enemy.isFlying && !enemy.isSiegeEngine) {
      const origin = this.isRidingDragon ? this.fermixPos : this.playerPos;
      const push = _v1.subVectors(enemy.pos, origin).setY(0);
      if (push.lengthSq() > 0.005) {
        push.normalize();
        const impulse = enemy.isBoss
          ? heavy || source === 'dragon'
            ? 4.2
            : 1.5
          : source === 'dragon' || source === 'hazard'
          ? 15.5
          : heavy || source === 'magic'
          ? 10.8
          : 4.5;
        enemy.recoilVelX = push.x * impulse;
        enemy.recoilVelZ = push.z * impulse;
        enemy.recoilTilt = Math.min(0.45, (enemy.recoilTilt ?? 0) + (heavy ? 0.34 : 0.18));
      }
    }

    enemy.hp = Math.max(0, enemy.hp - finalDmg);
    enemy.hitFlash = 0.18;
    this.audio.playHitImpact(heavy);
    this.spawnDamageNumber(enemy.pos.x, enemy.pos.y, enemy.pos.z, finalDmg, dmgKind, dmgLabel);

    // Cooperative enemy aggro: alert nearby living allies within 18m
    for (const ally of this.enemies) {
      if (ally.alive && ally.id !== enemy.id && !ally.isFlying && !ally.isSiegeEngine) {
        if (ally.pos.distanceTo(enemy.pos) < 18) {
          ally.aggroRange = Math.max(ally.aggroRange, 30);
        }
      }
    }

    this.spawnBurst(
      enemy.pos.x,
      enemy.pos.y + 1.5,
      enemy.pos.z,
      source === 'dragon' ? 0xff7b29 : heavy ? 0xf5b942 : 0xffe6b3,
      heavy ? 10 : 5
    );

    // 3-Phase Boss Escalation with smooth transition recovery & Dynamic Arena Hazards
    if (enemy.isBoss && enemy.hp > 0) {
      const mods = enemy.rematchModifiers ?? this.activeRematchModifiers;
      if (enemy.hp < enemy.maxHp * 0.65 && enemy.phase === 1) {
        enemy.phase = 2;
        enemy.blockingTimer = mods.includes('mod_aegis_bastion') ? 2.6 : 0;
        enemy.telegraphTimer = 0;
        enemy.isUnblockable = false;
        enemy.recoveryTimer = 0.85;
        enemy.attackCooldown = Math.max(enemy.attackCooldown, 1.35);
        this.audio.playBossTelegraph();
        this.screenShake = 0.35;
        this.spawnShockwave(enemy.pos.x, enemy.pos.y + 0.4, enemy.pos.z, 0xf97316, 12);
        this.spawnBurst(enemy.pos.x, enemy.pos.y + 2.2, enemy.pos.z, 0xff5a26, 22);
        this.spawnFireScorch(enemy.pos.x + 4.5, enemy.pos.z + 3.0, 0xf97316, 5.2);
        const bProf2 = getBossTacticalProfile(enemy.archetype);
        this.combatCallout = `${enemy.name.toUpperCase()} · PHASE II!`;
        this.combatCalloutTimer = 2.4;
        if (mods.includes('mod_vanguard_reinforcements')) {
          const safeCenter = enemy.pos.clone().add(new THREE.Vector3(12.5, 0, 12.5));
          this.spawnTrialWave(safeCenter, 1, getKingdomAt(enemy.pos.x, enemy.pos.z), false);
          this.showToast('Warband Support: Vanguard reinforcements entered the arena!', 2.6);
        }
        if (bProf2) {
          this.setBattlefieldDialogue(enemy.name, bProf2.phase2Callout, '#f97316');
        }
        this.showToast(`${enemy.name} enters Phase II — watch for crimson Unblockable Strikes!`, 3.2);
      } else if (enemy.hp < enemy.maxHp * 0.3 && enemy.phase === 2) {
        enemy.phase = 3;
        enemy.blockingTimer = 0;
        enemy.telegraphTimer = 0;
        enemy.isUnblockable = false;
        enemy.recoveryTimer = 0.95;
        enemy.attackCooldown = Math.max(enemy.attackCooldown, 1.45);
        this.audio.playDragonRoar();
        this.screenShake = 0.46;
        this.spawnShockwave(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z, 0xef4444, 15);
        this.spawnBurst(enemy.pos.x, enemy.pos.y + 2.4, enemy.pos.z, 0xef4444, 28);
        this.spawnFireScorch(enemy.pos.x - 4.0, enemy.pos.z - 3.5, 0xef4444, 6.4);
        const bProf3 = getBossTacticalProfile(enemy.archetype);
        this.combatCallout = `${enemy.name.toUpperCase()} · FINAL PHASE III!`;
        this.combatCalloutTimer = 2.8;
        if (bProf3) {
          this.setBattlefieldDialogue(enemy.name, bProf3.phase3Callout, '#ef4444');
        }
        this.showToast(
          `${enemy.name} unleashes Final Phase III fury! Dodge crimson strikes & finish with Fermix!`,
          3.6
        );
      }
    }

    if (enemy.hp <= 0) {
      enemy.alive = false;
      enemy.root.visible = false;
      if (this.lockedEnemyId === enemy.id) {
        this.lockedEnemyId = null;
        this.lockOnRing.visible = false;
      }
      enemy.respawnTimer =
        enemy.isTrainingDummy && this.activeTrainingState?.def.id === 'drill_boss_patterns'
          ? 99999
          : enemy.isTrainingDummy
          ? 3.2
          : enemy.isBoss || enemy.isTrialEnemy
          ? 99999
          : 36;
      this.addDragonSynergy(Math.round((enemy.isBoss ? 35 : 14) * style.synergyGainMult));
      const isFinisher = heavy || enemy.isBoss || enemy.isFlying || source === 'dragon';
      if (isFinisher) {
        if (this.settings.slowMoFinishers && this.settings.cinematicFinishers) {
          this.finisherSlowMoTimer = enemy.isBoss ? 0.65 : 0.34;
        }
        this.screenShake = this.settings.cinematicFinishers ? (enemy.isBoss ? 0.46 : 0.26) : 0.16;
        this.spawnShockwave(enemy.pos.x, enemy.pos.y + 0.35, enemy.pos.z, 0xf5b942, enemy.isBoss ? 16 : 7.5);
      }
      this.spawnBurst(enemy.pos.x, enemy.pos.y + 1.5, enemy.pos.z, 0xf5b942, isFinisher ? 28 : 16);
      this.audio.playQuestComplete();

      // Training Arena defeat-based drills progress cleanly
      if (enemy.isTrainingDummy && this.activeTrainingState) {
        const dId = this.activeTrainingState.def.id;
        if (dId === 'drill_free' || dId === 'drill_survival_gauntlet' || dId === 'drill_boss_patterns') {
          this.advanceTrainingDrill(1);
        }
      }

      // Career Combat Mastery tracking (real enemies & bosses)
      if (!enemy.isTrainingDummy && !enemy.isSiegeEngine) {
        this.callbacks.onCombatMasteryEvent?.({ kind: 'enemy_defeated' });
        if (enemy.isBoss) {
          this.callbacks.onCombatMasteryEvent?.({ kind: 'boss_victory' });
        }
      }

      // Expansion VII: Commander Death triggers Formation Broken morale shockwave!
      if (enemy.enemyRole === 'commander' && !enemy.isTrainingDummy) {
        this.callbacks.onCombatRecordEvent?.('commander_defeated');
        const tactic = enemy.warFaction ? COMMANDER_TACTICS[enemy.warFaction] : COMMANDER_TACTICS.shield_wall;
        this.spawnShockwave(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z, tactic.accentColorHex, 20);
        for (const te of this.trialEnemies) {
          if (te.alive && !te.isSiegeEngine) {
            te.blockingTimer = 0;
            te.stunTimer = Math.max(te.stunTimer, 2.2);
            te.formationBrokenTimer = 10.0;
          }
        }
        if (this.activeWarState) {
          this.activeWarState.commanderDefeated = true;
          if (this.activeWarState.captivesRescued < this.activeWarState.def.captivesToRescue) {
            this.activeWarState.commanderDefeatedBeforeCaptives = true;
          }
        }
        this.combatCallout = 'FORMATION BROKEN! (+30% VULNERABILITY)';
        this.combatCalloutTimer = 2.8;
        this.setBattlefieldDialogue(
          this.activeWarState?.def.allies[0]?.name ?? 'Kael Draven',
          tactic.brokenCallout,
          '#f5b942'
        );
      }

      // Expansion VII: Siege Engine Destruction tracking
      if (enemy.isSiegeEngine && this.activeWarState) {
        this.activeWarState.siegeDestroyed += 1;
        this.combatCallout = `${this.activeWarState.def.siegeLabel.toUpperCase()} DESTROYED (${this.activeWarState.siegeDestroyed}/${this.activeWarState.def.siegeTargets})!`;
        this.combatCalloutTimer = 2.4;
      }

      if (!enemy.isTrainingDummy) {
        this.showToast(
          isFinisher
            ? `${enemy.isFlying ? 'Aerial Finisher!' : source === 'dragon' ? 'Dragon Finisher!' : 'Finisher!'} Vanquished ${enemy.name} (+${enemy.xpReward} XP · +${enemy.goldReward} Gold)`
            : `Defeated ${enemy.name} (+${enemy.xpReward} XP · +${enemy.goldReward} Gold)`
        );
      }
      // Expansion XII — Track Legendary Elite Archetype Defeats
      if (
        enemy.archetype === 'elite_flamebreaker' ||
        enemy.archetype === 'elite_void_stalker' ||
        enemy.archetype === 'elite_covenant_sentinel' ||
        enemy.archetype === 'elite_sky_reaver' ||
        enemy.archetype === 'elite_dread_commander'
      ) {
        this.callbacks.onLegendaryEnemyEvent?.(enemy.archetype, 'defeat');
      }

      if (!enemy.isTrialEnemy) {
        this.callbacks.onEnemyDefeated(
          enemy.id,
          enemy.isBoss,
          enemy.xpReward,
          enemy.goldReward,
          enemy.isFlying
        );
      } else if (this.activeTrialState) {
        this.activeTrialState.score += enemy.isBoss ? 500 : 140;
      }
    } else if (heavy) {
      if (enemy.isBoss && enemy.stunTimer <= 0 && Math.random() < (enemy.phase === 3 ? 0.45 : 0.36)) {
        enemy.stunTimer = 2.1;
        this.audio.playStaggerBell();
        this.showToast(`${enemy.name} Staggered! Execute [Z] or strike now for bonus damage!`, 2.2);
      }
      this.spawnShockwave(enemy.pos.x, enemy.pos.y + 0.3, enemy.pos.z, 0xffaa3b, 4.2);
      // Expansion XII — Automatic Twin-Flame Pursuit follow-up by Fermix after Jacky's Heavy strike
      if (
        (source === 'heavy' || source === 'light') &&
        !this.isRidingDragon &&
        this.twinFlamePursuitCd <= 0 &&
        (this.progress.unlockedAscendedDragonAbilities ?? []).includes('twin_flame_pursuit')
      ) {
        this.twinFlamePursuitCd = 7.0;
        const pursuitDmg =
          56 +
          this.getDragonCombatUpgrades().clawTail * 10 +
          computeAscendedDragonBond(this.progress.dragonBondXp ?? 0).ascendedTier * 9;
        this.spawnShockwave(enemy.pos.x, enemy.pos.y + 0.45, enemy.pos.z, 0xfb923c, 6.2);
        this.combatCallout = 'TWIN-FLAME PURSUIT!';
        this.combatCalloutTimer = 1.6;
        this.fermixBehaviorLabel = 'Twin-Flame Pursuit';
        this.callbacks.onCombatMasteryEvent?.({ kind: 'ascended_dragon_assist' });
        if (this.activeTrainingState?.def.id === 'drill_spell_sword_sync') {
          this.advanceTrainingDrill(1);
        }
        this.damageEnemy(enemy, pursuitDmg, false, false, 'dragon');
      }
    }
  }

  private spawnShockwave(x: number, y: number, z: number, colorHex: number, maxScale: number): void {
    if (this.settings.effectsQuality === 'low' || this.shockwaves.length > 10) return;
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.82, 24),
      new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
    this.shockwaves.push({ mesh, life: 0.42, maxLife: 0.42, maxScale });
  }

  private spawnBurst(x: number, y: number, z: number, colorHex: number, count: number): void {
    const poolLen = this.particlePool.length;
    if (poolLen === 0) return;
    const reduced = this.settings.reducedEffects || this.thermalState === 'Cooling';
    const cap =
      reduced || this.settings.effectsQuality === 'low'
        ? Math.min(count, 3)
        : this.settings.effectsQuality === 'medium'
        ? Math.min(count, Math.ceil(count * 0.7))
        : count;
    for (let i = 0; i < cap; i++) {
      let slot: PooledParticle | null = null;
      for (let j = 0; j < poolLen; j++) {
        const idx = (this.particlePoolCursor + j) % poolLen;
        if (!this.particlePool[idx].active) {
          slot = this.particlePool[idx];
          this.particlePoolCursor = (idx + 1) % poolLen;
          break;
        }
      }
      if (!slot) {
        slot = this.particlePool[this.particlePoolCursor];
        this.particlePoolCursor = (this.particlePoolCursor + 1) % poolLen;
      }
      slot.active = true;
      slot.mesh.visible = true;
      slot.mesh.position.set(x, y, z);
      slot.mesh.scale.setScalar(1);
      slot.mat.color.setHex(colorHex);
      slot.mat.opacity = 0.92;
      slot.vel.set(
        (Math.random() - 0.5) * 10,
        2 + Math.random() * 6.5,
        (Math.random() - 0.5) * 10
      );
      slot.life = 0.55 + Math.random() * 0.35;
      slot.maxLife = 0.85;
    }
  }

  private handleInteract(): void {
    const prompt = this.computeInteractionPrompt();
    if (!prompt) return;
    this.audio.unlock();

    if (prompt.actionType === 'dragon') {
      this.summonAndMountDragon();
    } else if (prompt.actionType === 'wild_dragon') {
      const spId = prompt.targetId as DragonSpeciesDef['id'];
      const sp = DRAGON_SPECIES.find((d) => d.id === spId);
      this.audio.playDragonRoar();
      this.audio.playQuestComplete();
      this.callbacks.onUnlockDragon(spId);
      if (sp) {
        this.showToast(`Bonded with ${sp.name}! Switch dragons anytime in the Dragons menu [N].`, 4.5);
      }
    } else if (prompt.actionType === 'merchant') {
      this.callbacks.onOpenShop(prompt.targetId);
    } else if (prompt.actionType === 'npc') {
      this.callbacks.onOpenDialogue(prompt.targetId);
    } else if (prompt.actionType === 'hearth') {
      this.hp = this.maxHp;
      this.stamina = this.maxStamina;
      this.magic = this.maxMagic;
      this.timeOfDay = (this.timeOfDay + 0.25) % 1;
      this.audio.playMagicCast('light');
      this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.2, this.playerPos.z, 0xffa73b, 16);
      this.showToast('Rested by the Hearth — Vitality, Stamina & Aether Magic fully restored!', 3.6);
    } else if (prompt.actionType === 'mechanism') {
      const hasAetherion =
        this.progress.customization.weaponId === 'aetherion' ||
        this.progress.aetherionUnlocked ||
        this.progress.inventory.ownedWeapons.includes('aetherion');
      if (prompt.targetId === 'aetherion_seal_gate') {
        if (!this.sealGateUnlocked) {
          if (hasAetherion) {
            this.sealGateUnlocked = true;
            this.audio.playMagicCast('aether');
            this.audio.playQuestComplete();
            this.screenShake = 0.3;
            this.spawnBurst(this.sealGatePos.x, this.sealGatePos.y + 3.5, this.sealGatePos.z, 0xf5b942, 26);
            this.spawnShockwave(this.sealGatePos.x, this.sealGatePos.y + 0.4, this.sealGatePos.z, 0xf5b942, 10);
            this.showToast('Aetherion resonates — the Sealed Covenant Gate opens! (+220 Gold · +180 XP)', 4.5);
            this.callbacks.onActivateMechanism('aetherion_seal_gate', 220, 180);
          } else {
            this.audio.playBossTelegraph();
            this.showToast('Sealed by Ancient Covenant — Acquire Aetherion to unseal this vault.', 3.8);
          }
        }
        return;
      }
      const m = this.mechanismMeshes.get(prompt.targetId);
      if (m && !m.activated) {
        m.activated = true;
        this.audio.playQuestComplete();
        this.spawnBurst(m.pos.x, m.pos.y + 2.4, m.pos.z, 0xf5b942, 22);
        const bonusGold = hasAetherion ? 35 : 0;
        if (hasAetherion) {
          this.showToast(`Aetherion Resonance amplified ${m.name} (+${m.gold + bonusGold} Gold!)`, 3.6);
        }
        this.callbacks.onActivateMechanism(m.id, m.gold + bonusGold, m.xp);
      }
    } else if (prompt.actionType === 'flame') {
      const kId = prompt.targetId as KingdomId;
      this.audio.playQuestComplete();
      this.screenShake = 0.25;
      const shrine = this.flameShrines.get(kId);
      if (shrine) {
        this.spawnBurst(shrine.pos.x, shrine.pos.y + 3.6, shrine.pos.z, KINGDOMS[kId].flameColor, 26);
      }
      this.callbacks.onAwakenFlame(kId);
    } else if (prompt.actionType === 'quest_board') {
      this.callbacks.onOpenQuestBoard(prompt.targetId);
    } else if (prompt.actionType === 'sanctuary') {
      const kId = prompt.targetId as KingdomId;
      const sanct = this.sanctuaryAltars.get(kId);
      if (!sanct) return;
      const hasAetherion =
        this.progress.customization.weaponId === 'aetherion' ||
        this.progress.aetherionUnlocked ||
        this.progress.inventory.ownedWeapons.includes('aetherion');
      if (!hasAetherion) {
        this.audio.playBossTelegraph();
        this.showToast('Aetherion Resonance required — wield Aetherion to harmonize this Covenant Sanctuary.', 4.0);
        return;
      }
      if (!sanct.completed) {
        sanct.completed = true;
        this.audio.playMagicCast('nova');
        this.audio.playQuestComplete();
        this.triggerHaptic([30, 50, 30]);
        this.spawnBurst(sanct.pos.x, sanct.pos.y + 3.0, sanct.pos.z, KINGDOMS[kId].flameColor, 26);
        this.spawnShockwave(sanct.pos.x, sanct.pos.y + 0.5, sanct.pos.z, 0xf5b942, 11);
        this.showToast(`${sanct.name} Harmonized — "${sanct.revelation}"`, 5.8);
        this.callbacks.onCompleteSanctuary(kId, sanct.name, sanct.revelation, sanct.rewardXp, sanct.rewardGold);
      } else {
        this.showToast(`${sanct.name} · "${sanct.revelation}"`, 4.8);
      }
    } else if (prompt.actionType === 'relic') {
      if (prompt.targetId === 'sunken_moonlit_chest' && this.sunkenChest && !this.sunkenChest.collected) {
        this.sunkenChest.collected = true;
        this.sunkenChest.group.visible = false;
        this.audio.playQuestComplete();
        this.triggerHaptic([25, 35]);
        this.spawnBurst(this.sunkenChest.pos.x, this.sunkenChest.pos.y + 1.0, this.sunkenChest.pos.z, 0x5eead4, 20);
        this.showToast('Recovered Sunken Moonlit Covenant Chest! (+185 XP · +190 Gold)', 4.2);
        this.callbacks.onDiscoverUnderwater('sunken_moonlit_chest', 185, 190);
        return;
      }
      const r = this.relicMeshes.get(prompt.targetId);
      if (r && !r.collected) {
        r.collected = true;
        r.group.visible = false;
        this.audio.playQuestComplete();
        this.triggerHaptic(22);
        this.spawnBurst(r.pos.x, r.pos.y + 1.2, r.pos.z, 0xf5b942, 16);
        this.callbacks.onCollectRelic(prompt.targetId);
      }
    } else if (prompt.actionType === 'secret') {
      const sec = this.secretSites.get(prompt.targetId);
      if (sec) {
        if (!sec.discovered) {
          sec.discovered = true;
          this.audio.playQuestComplete();
          this.triggerHaptic([24, 40, 24]);
          this.spawnBurst(sec.pos.x, sec.pos.y + 1.5, sec.pos.z, 0x5eead4, 24);
          this.spawnShockwave(sec.pos.x, sec.pos.y, sec.pos.z, 0x5eead4, 9);
          this.showToast(`Secret Discovered: ${sec.name}! (+${sec.rewardXp} XP · +${sec.rewardGold} Gold)`, 4.8);
          this.callbacks.onDiscoverSecret(sec.id, sec.name, sec.rewardXp, sec.rewardGold);
          if (sec.requiresDive) {
            this.oxygen = this.maxOxygen;
            this.callbacks.onDiscoverUnderwater(sec.id, 0, 0);
          }
        } else {
          this.showToast(`Explored Secret: ${sec.name}`, 3.0);
        }
      }
    } else if (prompt.actionType === 'wildlife') {
      const rw = this.rareWildlifeMeshes.find((w) => w.id === prompt.targetId);
      if (rw) {
        if (!rw.observed) {
          rw.observed = true;
          this.audio.playRingChime(5);
          this.spawnBurst(rw.pos.x, rw.pos.y + 1.6, rw.pos.z, 0xf5d69b, 14);
          this.showToast(`Observed Rare Wildlife: ${rw.name}! (+${rw.rewardXp} XP)`, 4.2);
          this.callbacks.onObserveWildlife(rw.id, rw.name, rw.rewardXp);
        } else {
          this.showToast(`${rw.name} grazes peacefully nearby`, 2.6);
        }
      }
    } else if (prompt.actionType === 'trial_shrine') {
      this.callbacks.onOpenTrials();
    } else if (prompt.actionType === 'dungeon_rune') {
      const [dungId, idxStr] = prompt.targetId.split('::');
      const dung = this.secretDungeons.get(dungId);
      const rIdx = Number(idxStr);
      if (dung && !dung.runesLit[rIdx]) {
        dung.runesLit[rIdx] = true;
        const rm = dung.runeMeshes[rIdx];
        if (rm) (rm.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.8;
        const litCount = dung.runesLit.filter(Boolean).length;
        this.audio.playRingChime(litCount + 2);
        this.spawnBurst(dung.runePositions[rIdx].x, dung.runePositions[rIdx].y + 1.5, dung.runePositions[rIdx].z, 0xf5b942, 18);
        this.showToast(
          litCount >= dung.runesLit.length
            ? `All ${litCount} Runes Aligned! Approach the Vault Archway of ${dung.name}!`
            : `Rune Obelisk Ignited (${litCount}/${dung.runesLit.length}) at ${dung.name}`,
          3.4
        );
      }
    } else if (prompt.actionType === 'dungeon_vault') {
      const dung = this.secretDungeons.get(prompt.targetId);
      if (dung && !dung.completed) {
        const litCount = dung.runesLit.filter(Boolean).length;
        if (litCount < dung.runesLit.length) {
          this.audio.playBossTelegraph();
          this.showToast(`Align all ${dung.runesLit.length} surrounding Rune Obelisks first (${litCount}/${dung.runesLit.length}).`, 3.4);
          return;
        }
        dung.completed = true;
        dung.vaultLight.intensity = 7.5;
        this.audio.playMagicCast('nova');
        this.audio.playQuestComplete();
        this.spawnShockwave(dung.pos.x, dung.pos.y, dung.pos.z, 0xf5b942, 12);
        this.spawnBurst(dung.pos.x, dung.pos.y + 1.6, dung.pos.z, 0xf5b942, 28);
        this.showToast(
          `Secret Vault Cleared: ${dung.name}! (+${dung.rewardXp} XP · +${dung.rewardGold} Gold · +${dung.rewardShards} Aether Shards & Rare Forge Recipe!)`,
          5.2
        );
        this.callbacks.onCompleteDungeon(
          dung.id,
          dung.name,
          dung.rewardXp,
          dung.rewardGold,
          dung.rewardShards,
          dung.rewardRecipeId
        );
      }
    } else if (prompt.actionType === 'world_event') {
      const ev = ALL_DYNAMIC_EVENTS[this.worldEventIndex];
      if (ev && !this.activeDynamicEventCompleted) {
        this.activeDynamicEventCompleted = true;
        if (this.dynamicEventBeacon) this.dynamicEventBeacon.group.visible = false;
        this.audio.playQuestComplete();
        this.triggerHaptic([24, 42, 24]);
        this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.4, this.playerPos.z, 0xf5b942, 11);
        this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.5, this.playerPos.z, 0xf5b942, 22);
        this.showToast(
          `World Event Completed: ${ev.title}! (+${ev.rewardXp} XP · +${ev.rewardGold} Gold${ev.rewardShards ? ` · +${ev.rewardShards} Shards` : ''})`,
          4.8
        );
        this.callbacks.onCompleteWorldEvent(
          ev.id,
          ev.title,
          ev.rewardXp,
          ev.rewardGold,
          ev.rewardShards ?? 1
        );
      }
    } else if (prompt.actionType === 'hidden_chamber') {
      const ch = this.hiddenChamberMeshes.get(prompt.targetId);
      if (ch) {
        if (!ch.discovered) {
          ch.discovered = true;
          ch.light.intensity = 4.8;
          this.audio.playQuestComplete();
          this.triggerHaptic([24, 42, 24]);
          const accentNum = new THREE.Color(ch.def.accentHex).getHex();
          this.spawnShockwave(ch.def.pos.x, this.playerPos.y + 0.5, ch.def.pos.z, accentNum, 12);
          this.spawnBurst(ch.def.pos.x, this.playerPos.y + 2.2, ch.def.pos.z, accentNum, 24);
          this.showToast(
            `Hidden Chamber Discovered: ${ch.def.name}! (+${ch.def.rewardXp} XP · +${ch.def.rewardGold} Gold · +${ch.def.rewardShards} Shards)`,
            5.0
          );
          this.callbacks.onDiscoverChamber?.(
            ch.def.id,
            ch.def.name,
            ch.def.rewardXp,
            ch.def.rewardGold,
            ch.def.rewardShards
          );
        } else {
          this.showToast(`${ch.def.name}: ${ch.def.loreEntry}`, 4.2);
        }
      }
    } else if (prompt.actionType === 'boss_opportunity') {
      const opp = this.bossArenaOpportunity;
      if (opp && opp.active) {
        opp.active = false;
        opp.cooldown = 18;
        opp.crystal.visible = false;
        this.audio.playStaggerBell();
        this.spawnShockwave(opp.pos.x, opp.pos.y + 1.0, opp.pos.z, 0x38bdf8, 18.0);
        this.spawnBurst(opp.pos.x, opp.pos.y + 1.6, opp.pos.z, 0x7dd3fc, 28);
        this.combatCallout = 'AETHER CONDUIT DETONATED — BOSS EXPOSED!';
        this.combatCalloutTimer = 2.4;
        for (const e of this.enemies) {
          if (!e.alive || !e.isBoss) continue;
          if (e.pos.distanceTo(opp.pos) <= 22) {
            e.blockingTimer = 0;
            e.telegraphTimer = 0;
            e.stunTimer = Math.max(e.stunTimer, 3.2);
            e.formationBrokenTimer = 6.0;
            const bp = getBossTacticalProfile(e.archetype);
            if (bp) {
              this.callbacks.onBossWeaknessDiscovered?.(e.archetype, bp.weaknessLabel);
              this.showToast(`Boss Weakness Revealed: ${bp.weaknessLabel}!`, 3.6);
            }
            this.damageEnemy(e, Math.round(e.maxHp * 0.08), true, true, 'hazard');
          }
        }
      }
    } else if (prompt.actionType === 'sky_monolith') {
      const mono = this.skyMonolithMeshes.get(prompt.targetId);
      if (mono && !mono.discovered) {
        mono.discovered = true;
        mono.light.intensity = 4.4;
        const cNum = new THREE.Color(mono.def.accentHex).getHex();
        this.audio.playQuestComplete();
        this.spawnShockwave(mono.group.position.x, mono.group.position.y, mono.group.position.z, cNum, 15);
        this.showToast(
          `Sky Monolith Discovered: ${mono.def.name}! (+${mono.def.rewardXp} XP · +${mono.def.rewardGold} Gold)`,
          4.6
        );
        this.callbacks.onDiscoverSkyMonolith?.(
          mono.def.id,
          mono.def.name,
          mono.def.rewardXp,
          mono.def.rewardGold,
          mono.def.rewardShards
        );
      }
    } else if (prompt.actionType === 'captive_cage') {
      const cage = this.captiveCages.find((c) => c.id === prompt.targetId && !c.rescued);
      if (cage) this.rescueCaptiveCage(cage);
    } else if (prompt.actionType === 'frontier_mechanism') {
      const fm = this.frontierMechanismMeshes.get(prompt.targetId);
      if (fm && !fm.activated) {
        fm.activated = true;
        (fm.core.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.6;
        if (fm.kind === 'breakable_barrier') fm.group.scale.y = 0.22;
        this.audio.playQuestComplete();
        this.spawnShockwave(fm.pos.x, fm.pos.y + 0.5, fm.pos.z, 0x38bdf8, 10);
        this.spawnBurst(fm.pos.x, fm.pos.y + 1.8, fm.pos.z, 0xfde047, 20);
        this.showToast(`Frontier Mechanism Unlocked: ${fm.label}! (+${fm.rewardXp} XP · +${fm.rewardGold} Gold)`, 4.2);
        this.callbacks.onActivateFrontierMechanism?.(fm.id, fm.label, fm.rewardXp, fm.rewardGold);
      }
    } else if (prompt.actionType === 'frontier_treasure') {
      const ft = this.frontierTreasureMeshes.get(prompt.targetId);
      if (ft && !ft.collected) {
        ft.collected = true;
        ft.group.visible = false;
        this.audio.playQuestComplete();
        this.spawnBurst(ft.pos.x, ft.pos.y + 1.2, ft.pos.z, 0xf5b942, 24);
        this.showToast(
          `Hidden Treasure Discovered: ${ft.def.name}! (+${ft.def.rewardGold} Gold · +${ft.def.rewardShards} Shards)`,
          4.5
        );
        this.callbacks.onDiscoverTreasureRoute?.(
          ft.def.id,
          ft.def.name,
          ft.def.rewardGold,
          ft.def.rewardShards,
          ft.def.rewardEssence,
          ft.def.rewardCampDecorId
        );
      }
    } else if (prompt.actionType === 'camp_hearth') {
      this.callbacks.onOpenCamp?.();
    } else if (prompt.actionType === 'traveling_caravan') {
      const cv = this.travelingCaravanMeshes.find((c) => c.def.id === prompt.targetId);
      if (cv) {
        const nearDragon = this.fermixPos.distanceTo(cv.pos) < 18;
        this.audio.playDialogueChime(true);
        const line = nearDragon ? cv.def.dragonReaction : cv.def.quote;
        this.livingWorldCallout = `${cv.def.name}: ${line}`;
        this.livingWorldCalloutTimer = 7.0;
        this.showToast(`${cv.def.name}: ${line}`, 4.6);
      }
    } else if (prompt.actionType === 'infinite_puzzle') {
      const pz = this.infinitePuzzleMeshes.get(prompt.targetId);
      if (pz && !pz.solved) {
        pz.solved = true;
        (pz.core.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.8;
        this.audio.playQuestComplete();
        this.spawnShockwave(pz.pos.x, pz.pos.y + 0.6, pz.pos.z, 0xf59e0b, 12);
        this.showToast(`Expedition Puzzle Solved: ${pz.label}! (+${pz.rewardXp} XP · +${pz.rewardGold} Gold)`, 4.4);
        this.callbacks.onSolveInfinitePuzzle?.(pz.id, pz.label, pz.rewardXp, pz.rewardGold);
      }
    } else if (prompt.actionType === 'infinite_clue') {
      const cl = this.infiniteClueMeshes.get(prompt.targetId);
      if (cl && !cl.found) {
        cl.found = true;
        cl.group.visible = false;
        this.audio.playRelicDiscovery();
        this.spawnBurst(cl.pos.x, cl.pos.y + 1.4, cl.pos.z, 0xfde047, 24);
        this.showToast(`Secret Discovered: ${cl.title}! (+${cl.rewardGold} Gold · +${cl.rewardShards} Shards)`, 4.8);
        this.callbacks.onDiscoverSecretClue?.(cl.id, cl.title, cl.rewardGold, cl.rewardShards);
      }
    } else if (prompt.actionType === 'raid_monolith') {
      this.startWorldRaid(prompt.targetId as WorldRaidId, []);
    } else if (prompt.actionType === 'raid_structure') {
      const rs = this.activeTrialState?.raidStructures?.find((s) => s.id === prompt.targetId && !s.cleared);
      if (rs) {
        rs.cleared = true;
        rs.group.scale.y = 0.22;
        (rs.orb.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.15;
        this.audio.playQuestComplete();
        this.spawnShockwave(rs.pos.x, rs.pos.y + 0.8, rs.pos.z, 0xfde047, 13);
        const rem = this.activeTrialState?.raidStructures?.filter((s) => !s.cleared).length ?? 0;
        this.showToast(
          rem > 0
            ? `Raid Structure Disrupted! (${3 - rem}/3 cleared — Boss Ward weakened!)`
            : 'All Raid Structures Neutralized! The Elder Threat is exposed!',
          3.8
        );
      }
    } else if (prompt.actionType === 'codex_relic') {
      const rel = this.codexRelicMeshes.get(prompt.targetId);
      if (rel && !rel.discovered) {
        rel.discovered = true;
        rel.group.children.forEach((ch, idx) => {
          if (idx > 0) ch.visible = false;
        });
        this.audio.playRelicDiscovery();
        this.spawnBurst(rel.pos.x, rel.pos.y + 1.5, rel.pos.z, new THREE.Color(rel.def.accentHex).getHex(), 26);
        this.showToast(`Relic Codex Entry Unlocked: ${rel.def.name}! Inspect & restore it in the Relic Codex!`, 5.0);
        this.callbacks.onDiscoverCodexRelic?.(rel.def.id, rel.def.name);
      }
    } else if (prompt.actionType === 'ancient_mechanism') {
      const pz = this.ancientPuzzleMeshes.get(prompt.targetId);
      if (pz && !pz.solved) {
        pz.solved = true;
        (pz.core.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.8;
        this.audio.playQuestComplete();
        this.spawnShockwave(pz.pos.x, pz.pos.y + 0.6, pz.pos.z, 0xf5b942, 13);
        this.showToast(`Ancient Mechanism Solved: ${pz.label}! (+${pz.rewardXp} XP · +${pz.rewardGold} Gold)`, 4.5);
        this.callbacks.onSolveAncientPuzzle?.(pz.id, pz.label, pz.rewardXp, pz.rewardGold);
        if (this.progress.activeExpeditionCompanion) {
          this.callbacks.onCompanionTeamEvent?.(this.progress.activeExpeditionCompanion, 'mechanism');
        }
      }
    } else if (prompt.actionType === 'ancient_inscription') {
      const insc = this.ancientInscriptionMeshes.get(prompt.targetId);
      if (insc) {
        insc.read = true;
        this.audio.playRelicDiscovery();
        this.spawnBurst(insc.pos.x, insc.pos.y + 1.8, insc.pos.z, 0x2dd4bf, 18);
        this.livingWorldCallout = `Ancient Inscription · ${insc.title}: ${insc.excerpt}`;
        this.livingWorldCalloutTimer = 8.0;
        this.showToast(`Inscription Deciphered: ${insc.title}`, 4.6);
        this.callbacks.onReadAncientInscription?.(insc.id, insc.title, insc.excerpt);
      }
    } else if (prompt.actionType === 'dragon_sanctuary') {
      const san = this.dragonSanctuaryMeshes.get(prompt.targetId as FermixMemoryId);
      if (san) {
        san.discovered = true;
        this.audio.playDragonVocalization('chime');
        this.audio.playAncientCivMotif(san.def.kingdom);
        this.spawnShockwave(san.pos.x, san.pos.y + 1.2, san.pos.z, new THREE.Color(san.def.accentHex).getHex(), 16);
        this.livingWorldCallout = `${san.def.eraTitle}: ${san.def.memorySceneText}`;
        this.livingWorldCalloutTimer = 9.0;
        this.showToast(`Fermix Sanctuary Memory Witnessed: ${san.def.eraTitle}!`, 5.2);
        this.callbacks.onDiscoverFermixMemory?.(
          san.def.id,
          san.def.eraTitle,
          san.def.rewardBondXp,
          san.def.rewardGold,
          san.def.rewardRelicId
        );
      }
    }
  }

  private computeInteractionPrompt(): LiveHUDState['interactionPrompt'] {
    if (this.isRidingDragon) {
      return {
        key: 'E',
        label: `Land & Dismount ${this.getActiveDragonSpecies().name}`,
        actionType: 'dragon',
        targetId: this.progress.activeDragonId,
      };
    }

    // 0a. Boss Arena Environmental Opportunity Crystal
    if (
      this.bossArenaOpportunity &&
      this.bossArenaOpportunity.active &&
      this.playerPos.distanceTo(this.bossArenaOpportunity.pos) < 6.2
    ) {
      return {
        key: 'E',
        label: this.bossArenaOpportunity.label,
        actionType: 'boss_opportunity',
        targetId: 'boss_conduit',
      };
    }

    // 0. Captive Ranger Cages in Active War Encounter
    for (const cage of this.captiveCages) {
      if (!cage.rescued && this.playerPos.distanceTo(cage.pos) < 5.5) {
        return {
          key: 'E',
          label: 'Free Captured Silverwyn Ranger',
          actionType: 'captive_cage',
          targetId: cage.id,
        };
      }
    }

    // 1. Mount Active Dragon with [E]
    if (this.playerPos.distanceTo(this.fermixPos) < 10.5) {
      return {
        key: 'E',
        label: `Mount ${this.getActiveDragonSpecies().name}`,
        actionType: 'dragon',
        targetId: this.progress.activeDragonId,
      };
    }

    // 2. Discoverable Elder Dragons
    for (const [spId, roost] of this.wildDragonRoosts.entries()) {
      if (!roost.rig.root.visible) continue;
      if (this.playerPos.distanceTo(roost.pos) < 12) {
        const sp = DRAGON_SPECIES.find((d) => d.id === spId);
        return {
          key: 'E',
          label: `Bond with Elder Dragon ${sp?.name ?? ''}`,
          actionType: 'wild_dragon',
          targetId: spId,
        };
      }
    }

    // 3. Zevurika Companion
    if (this.playerPos.distanceTo(this.zevurikaPos) < 5.2) {
      return {
        key: 'E',
        label: 'Speak with Zevurika Valerienne',
        actionType: 'npc',
        targetId: 'zevurika',
      };
    }

    // 4. Named NPCs & Travelling Merchants
    for (const npc of NPCS) {
      const entry = this.npcMeshes.get(npc.id);
      if (!entry || !entry.root.visible) continue;
      if (this.playerPos.distanceTo(entry.pos) < (npc.role === 'giant' ? 8.5 : 5.8)) {
        return {
          key: 'E',
          label: npc.role === 'merchant' ? `Trade with ${npc.name}` : `Speak with ${npc.name}`,
          actionType: npc.role === 'merchant' ? 'merchant' : 'npc',
          targetId: npc.id,
        };
      }
    }

    // 5. Five Sacred Flames
    for (const k of KINGDOM_LIST) {
      const shrine = this.flameShrines.get(k.id);
      if (!shrine) continue;
      if (this.playerPos.distanceTo(shrine.pos) < 7.8) {
        const already = this.progress.awakenedFlames.includes(k.id);
        return {
          key: 'E',
          label: already ? `Commune with ${k.flameName}` : `Awaken ${k.flameName}`,
          actionType: 'flame',
          targetId: k.id,
        };
      }
    }

    // 6. Ancient Mechanisms & Hidden Aetherion Seal Gate
    if (!this.sealGateUnlocked && this.playerPos.distanceTo(this.sealGatePos) < 6.8) {
      const hasAetherion =
        this.progress.customization.weaponId === 'aetherion' ||
        this.progress.aetherionUnlocked ||
        this.progress.inventory.ownedWeapons.includes('aetherion');
      return {
        key: 'E',
        label: hasAetherion ? 'Unseal Covenant Gate with Aetherion' : 'Inspect Sealed Covenant Gate',
        actionType: 'mechanism',
        targetId: 'aetherion_seal_gate',
      };
    }

    for (const m of this.mechanismMeshes.values()) {
      if (m.activated) continue;
      if (this.playerPos.distanceTo(m.pos) < 5.5) {
        return {
          key: 'E',
          label: `Activate ${m.name}`,
          actionType: 'mechanism',
          targetId: m.id,
        };
      }
    }

    // 6b. Five Ancient Covenant Sanctuary Altars
    for (const [kId, sanct] of this.sanctuaryAltars.entries()) {
      if (this.playerPos.distanceTo(sanct.pos) < 7.2) {
        return {
          key: 'E',
          label: sanct.completed ? `Reflect at ${sanct.name}` : `Harmonize ${sanct.name}`,
          actionType: 'sanctuary',
          targetId: kId,
        };
      }
    }

    // 6c. Settlement Quest Boards
    for (const qb of this.questBoardMeshes) {
      if (this.playerPos.distanceTo(qb.pos) < 5.2) {
        return {
          key: 'E',
          label: `Read ${qb.name}`,
          actionType: 'quest_board',
          targetId: qb.id,
        };
      }
    }

    // 7. Ancient Relic Treasure Chests & Sunken Lakebed Chest
    if (
      this.sunkenChest &&
      !this.sunkenChest.collected &&
      this.playerPos.distanceTo(this.sunkenChest.pos) < 5.2
    ) {
      return {
        key: 'E',
        label: 'Recover Sunken Moonlit Chest',
        actionType: 'relic',
        targetId: 'sunken_moonlit_chest',
      };
    }

    for (const relic of RELICS) {
      const entry = this.relicMeshes.get(relic.id);
      if (!entry || entry.collected) continue;
      if (this.playerPos.distanceTo(entry.pos) < 4.8) {
        return {
          key: 'E',
          label: `Open Treasure · ${relic.name}`,
          actionType: 'relic',
          targetId: relic.id,
        };
      }
    }

    // 7b. Hidden Secret Discovery Sites & Underwater Temple
    for (const sec of this.secretSites.values()) {
      if (this.playerPos.distanceTo(sec.pos) < (sec.requiresDive ? 7.5 : 6.2)) {
        return {
          key: 'E',
          label: sec.discovered ? `Inspect ${sec.name}` : `Discover Secret · ${sec.name}`,
          actionType: 'secret',
          targetId: sec.id,
        };
      }
    }

    // 7c. Rare Wildlife Observation
    for (const rw of this.rareWildlifeMeshes) {
      if (this.playerPos.distanceTo(rw.pos) < 8.5) {
        return {
          key: 'E',
          label: rw.observed ? `Watch ${rw.name}` : `Observe Rare Wildlife · ${rw.name}`,
          actionType: 'wildlife',
          targetId: rw.id,
        };
      }
    }

    // 7d. Legendary Trials Arena Shrine
    if (this.playerPos.distanceTo(this.trialShrinePos) < 6.4) {
      return {
        key: 'E',
        label: 'Enter Legendary Trials & Dragon Arena',
        actionType: 'trial_shrine',
        targetId: 'trial_shrine',
      };
    }

    // 7e. Expansion IV Secret Dungeons (Rune Obelisks & Vault Archways)
    for (const dung of this.secretDungeons.values()) {
      if (!dung.completed) {
        for (let i = 0; i < dung.runePositions.length; i++) {
          if (!dung.runesLit[i] && this.playerPos.distanceTo(dung.runePositions[i]) < 5.0) {
            return {
              key: 'E',
              label: `Align Rune Obelisk (${dung.runesLit.filter(Boolean).length + 1}/${dung.runesLit.length})`,
              actionType: 'dungeon_rune',
              targetId: `${dung.id}::${i}`,
            };
          }
        }
        if (this.playerPos.distanceTo(dung.pos) < 6.4) {
          const lit = dung.runesLit.filter(Boolean).length;
          return {
            key: 'E',
            label:
              lit >= dung.runesLit.length
                ? `Unseal Vault · ${dung.name}`
                : `Inspect Sealed Vault (${lit}/${dung.runesLit.length} Runes)`,
            actionType: 'dungeon_vault',
            targetId: dung.id,
          };
        }
      }
    }

    // 7f. Active Dynamic World Event Beacon
    const activeEv = ALL_DYNAMIC_EVENTS[this.worldEventIndex];
    if (activeEv && !this.activeDynamicEventCompleted) {
      const evDist = Math.hypot(
        this.playerPos.x - activeEv.pos.x,
        this.playerPos.z - activeEv.pos.z
      );
      if (evDist < 12) {
        return {
          key: 'E',
          label: `Resolve Event · ${activeEv.title}`,
          actionType: 'world_event',
          targetId: activeEv.id,
        };
      }
    }

    // 7g. Expansion X — Five Hidden Chambers & Dragon Perches
    for (const ch of this.hiddenChamberMeshes.values()) {
      const chDist = Math.hypot(
        this.playerPos.x - ch.def.pos.x,
        this.playerPos.z - ch.def.pos.z
      );
      if (chDist < 8.0) {
        return {
          key: 'E',
          label: ch.discovered ? `Inspect ${ch.def.name}` : `Explore Chamber · ${ch.def.name}`,
          actionType: 'hidden_chamber',
          targetId: ch.def.id,
        };
      }
    }

    // 7h. Expansion XIII — Adventurer's Haven Personal Camp, Eternal Frontier Mechanisms, Hidden Treasures & Caravans
    if (this.adventurerCampObj && this.playerPos.distanceTo(this.adventurerCampObj.pos) < 6.8) {
      const site = CAMP_SITES.find((s) => s.id === this.progress.campState?.activeLocation) ?? CAMP_SITES[0];
      return {
        key: 'E',
        label: `Open Adventurer’s Haven · ${site.name}`,
        actionType: 'camp_hearth',
        targetId: site.id,
      };
    }
    for (const fm of this.frontierMechanismMeshes.values()) {
      if (fm.activated) continue;
      if (this.playerPos.distanceTo(fm.pos) < 5.6) {
        return {
          key: 'E',
          label: fm.label,
          actionType: 'frontier_mechanism',
          targetId: fm.id,
        };
      }
    }
    for (const ft of this.frontierTreasureMeshes.values()) {
      if (ft.collected) continue;
      if (this.playerPos.distanceTo(ft.pos) < 5.2) {
        return {
          key: 'E',
          label: `Open Hidden Cache · ${ft.def.name}`,
          actionType: 'frontier_treasure',
          targetId: ft.def.id,
        };
      }
    }
    for (const cv of this.travelingCaravanMeshes) {
      if (this.playerPos.distanceTo(cv.pos) < 7.2) {
        return {
          key: 'E',
          label: `Greet ${cv.def.name}`,
          actionType: 'traveling_caravan',
          targetId: cv.def.id,
        };
      }
    }

    // 7i. Expansion XIV — Active Raid Structures, Infinite Frontier Puzzles & Clues, Codex Relics & Raid Monoliths
    if (this.activeTrialState?.mode === 'world_raid' && this.activeTrialState.raidStructures) {
      for (const rs of this.activeTrialState.raidStructures) {
        if (!rs.cleared && this.playerPos.distanceTo(rs.pos) < 6.0) {
          return {
            key: 'E',
            label: 'Disrupt Raid Structure',
            actionType: 'raid_structure',
            targetId: rs.id,
          };
        }
      }
    }
    for (const pz of this.infinitePuzzleMeshes.values()) {
      if (!pz.solved && this.playerPos.distanceTo(pz.pos) < 5.8) {
        return {
          key: 'E',
          label: pz.label,
          actionType: 'infinite_puzzle',
          targetId: pz.id,
        };
      }
    }
    for (const cl of this.infiniteClueMeshes.values()) {
      if (!cl.found && this.playerPos.distanceTo(cl.pos) < 5.2) {
        return {
          key: 'E',
          label: `Investigate Secret · ${cl.title}`,
          actionType: 'infinite_clue',
          targetId: cl.id,
        };
      }
    }
    for (const rel of this.codexRelicMeshes.values()) {
      if (!rel.discovered && this.playerPos.distanceTo(rel.pos) < 5.4) {
        return {
          key: 'E',
          label: `Recover Relic · ${rel.def.name}`,
          actionType: 'codex_relic',
          targetId: rel.def.id,
        };
      }
    }
    // 7j. Expansion XV — Ancient Civilization Puzzles, Inscriptions & Dragon Memory Sanctuaries
    for (const pz of this.ancientPuzzleMeshes.values()) {
      if (!pz.solved && this.playerPos.distanceTo(pz.pos) < 6.0) {
        return {
          key: 'E',
          label: pz.label,
          actionType: 'ancient_mechanism',
          targetId: pz.id,
        };
      }
    }
    for (const insc of this.ancientInscriptionMeshes.values()) {
      if (this.playerPos.distanceTo(insc.pos) < 5.5) {
        return {
          key: 'E',
          label: insc.read ? `Re-Read Inscription · ${insc.title}` : `Decipher Ancient Inscription · ${insc.title}`,
          actionType: 'ancient_inscription',
          targetId: insc.id,
        };
      }
    }
    for (const san of this.dragonSanctuaryMeshes.values()) {
      if (this.playerPos.distanceTo(san.pos) < 7.5) {
        return {
          key: 'E',
          label: san.discovered
            ? `Revisit Fermix Memory · ${san.def.sanctuaryName}`
            : `Awaken Fermix Memory · ${san.def.sanctuaryName}`,
          actionType: 'dragon_sanctuary',
          targetId: san.def.id,
        };
      }
    }
    if (!this.activeTrialState) {
      for (const rm of this.raidArenaMeshes.values()) {
        if (this.playerPos.distanceTo(rm.pos) < 7.2) {
          return {
            key: 'E',
            label: `Challenge World Raid · ${rm.def.bossName}`,
            actionType: 'raid_monolith',
            targetId: rm.def.id,
          };
        }
      }
    }

    // 8. Resting Hearths
    for (const h of this.hearthMeshes) {
      if (this.playerPos.distanceTo(h.pos) < 4.5) {
        return {
          key: 'E',
          label: `Rest at ${h.name}`,
          actionType: 'hearth',
          targetId: h.id,
        };
      }
    }

    return null;
  }

  private attachEvents(): void {
    const el = this.renderer.domElement;
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    el.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('mouseup', this.onMouseUp);
    el.addEventListener('touchstart', this.onTouchStart, { passive: false });
    el.addEventListener('touchmove', this.onTouchMove, { passive: false });
    el.addEventListener('touchend', this.onTouchEnd);
    el.addEventListener('touchcancel', this.onTouchEnd);
    el.addEventListener('wheel', this.onWheel, { passive: true });
    el.addEventListener('contextmenu', this.onContextMenu);
    el.addEventListener('webglcontextlost', this.onContextLost);
    el.addEventListener('webglcontextrestored', this.onContextRestored);
  }

  private onContextMenu = (e: MouseEvent) => e.preventDefault();
  private onContextLost = (e: Event) => {
    e.preventDefault();
    this.paused = true;
  };
  private onContextRestored = () => {
    this.paused = false;
  };

  private onResize = () => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    if (this.composer) {
      this.composer.setSize(w, h);
    }
    if (this.bloomPass) {
      this.bloomPass.resolution.set(Math.max(1, Math.floor(w * 0.5)), Math.max(1, Math.floor(h * 0.5)));
    }
  };

  private onKeyDown = (e: KeyboardEvent) => {
    if (this.paused) return;
    this.audio.unlock();
    const code = e.code;

    if (code === 'Tab') {
      e.preventDefault();
      this.toggleLockOn();
      return;
    }

    this.keys.add(code);

    if (code === 'KeyE') {
      if (this.isRidingDragon) this.dismountDragon();
      else this.handleInteract();
    } else if (code === 'KeyF') {
      if (this.isRidingDragon) this.dismountDragon();
      else this.summonAndMountDragon();
    } else if (code === 'Space' && !this.isRidingDragon) {
      if (!this.isAirborne) {
        this.playerVelY = 10.8;
        this.isAirborne = true;
      } else {
        this.queueCombatAction('jump');
      }
    } else if (code === 'KeyQ') {
      if (this.isRidingDragon) this.castDragonSpecial();
      else this.beginBlock();
    } else if (code === 'KeyB' && !this.isRidingDragon) {
      this.beginBlock();
    } else if (code === 'KeyR') {
      if (this.isRidingDragon) {
        this.startDragonBarrelRoll();
      } else {
        const foeNear = this.enemies.some(
          (en) => en.alive && en.pos.distanceTo(this.playerPos) < 28
        );
        if (!foeNear && this.playerPos.distanceTo(this.fermixPos) < 9.5 && this.momentum < 45) {
          this.bondWithDragon();
        } else {
          this.triggerSignatureMove();
        }
      }
    } else if (code === 'KeyX') {
      this.summonDragonToSide();
    } else if (code === 'KeyZ') {
      this.executeContextFinisher();
    } else if (code === 'KeyH' && !this.isRidingDragon) {
      this.requestSwordAttack(true);
    } else if (code === 'KeyC' && !this.isRidingDragon && !this.isSwimming) {
      this.toggleCameraMode();
    } else if (code === 'KeyV') {
      this.callbacks.onUseQuickPotion('health');
    } else if (code === 'KeyG') {
      this.callbacks.onUseQuickPotion('magic');
    } else if (code === 'Digit1') {
      this.triggerSkillFromUI(0);
    } else if (code === 'Digit2') {
      this.triggerSkillFromUI(1);
    } else if (code === 'Digit3') {
      this.triggerSkillFromUI(2);
    } else if (code === 'Digit4') {
      this.triggerSkillFromUI(3);
    } else if (code === 'Digit5') {
      this.triggerSkillFromUI(4);
    } else if ((code === 'ShiftLeft' || code === 'ShiftRight') && !e.repeat) {
      if (!this.isRidingDragon) {
        this.requestDodgeRoll();
      }
    }
  };

  private onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
    if (e.code === 'KeyQ' || e.code === 'KeyB') {
      this.endBlock();
    }
  };

  private onMouseDown = (e: MouseEvent) => {
    if (this.paused) return;
    this.audio.unlock();
    if (e.button === 1) {
      e.preventDefault();
      this.toggleLockOn();
      return;
    }
    this.isDraggingCamera = true;
    this.dragMoved = false;
    this.dragButton = e.button;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    if (e.button === 2 && !this.isRidingDragon) {
      this.isHoldingHeavy = true;
      this.heavyHoldStartTime = performance.now();
    }
  };

  private onMouseMove = (e: MouseEvent) => {
    if (this.paused) return;
    if (this.isDraggingCamera || document.pointerLockElement === this.renderer.domElement) {
      const dx =
        document.pointerLockElement === this.renderer.domElement
          ? e.movementX
          : e.clientX - this.lastPointerX;
      const dy =
        document.pointerLockElement === this.renderer.domElement
          ? e.movementY
          : e.clientY - this.lastPointerY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;

      if (Math.abs(dx) + Math.abs(dy) > 2) this.dragMoved = true;

      const sens = 0.0046 * this.settings.mouseSensitivity;
      this.camYaw -= dx * sens;
      this.camPitch = THREE.MathUtils.clamp(this.camPitch + dy * sens, -0.35, 1.15);
    }
  };

  private onMouseUp = () => {
    if (this.paused) return;
    const heldSec = this.isHoldingHeavy ? (performance.now() - this.heavyHoldStartTime) / 1000 : 0;
    this.isHoldingHeavy = false;
    this.chargedHeavyPct = 0;

    // Trigger attack/fire on clean click (or charged heavy release) via responsive input buffer
    if (this.isDraggingCamera && (!this.dragMoved || (this.dragButton === 2 && heldSec >= 0.32))) {
      if (this.dragButton === 0) {
        if (this.isRidingDragon) this.castDragonFire();
        else this.requestSwordAttack(false);
      } else if (this.dragButton === 2) {
        if (this.isRidingDragon) this.castDragonSpecial();
        else {
          const chargeMult = heldSec >= 0.32 ? 1 + Math.min(0.48, heldSec * 0.44) : 1.0;
          this.requestSwordAttack(true, chargeMult);
        }
      }
    }
    this.isDraggingCamera = false;
  };

  private onTouchStart = (e: TouchEvent) => {
    if (this.paused) return;
    this.audio.unlock();
    if (this.cameraTouchId === null && e.changedTouches.length > 0) {
      const t = e.changedTouches[0];
      this.cameraTouchId = t.identifier;
      this.lastTouchX = t.clientX;
      this.lastTouchY = t.clientY;
    }
  };

  private onTouchMove = (e: TouchEvent) => {
    if (this.paused || this.cameraTouchId === null) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.identifier === this.cameraTouchId) {
        e.preventDefault();
        const dx = t.clientX - this.lastTouchX;
        const dy = t.clientY - this.lastTouchY;
        this.lastTouchX = t.clientX;
        this.lastTouchY = t.clientY;
        const sens = 0.0055 * (this.settings.touchCameraSensitivity || 1.1);
        this.camYaw -= dx * sens;
        this.camPitch = THREE.MathUtils.clamp(this.camPitch + dy * sens, -0.35, 1.15);
        break;
      }
    }
  };

  private onTouchEnd = (e: TouchEvent) => {
    if (this.cameraTouchId === null) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === this.cameraTouchId) {
        this.cameraTouchId = null;
        break;
      }
    }
  };

  private onWheel = (e: WheelEvent) => {
    if (this.paused) return;
    this.camDist = THREE.MathUtils.clamp(this.camDist + e.deltaY * 0.008, 4.5, 24);
  };

  private startDodgeRoll(): void {
    const diff = DIFFICULTY_PROFILES[this.settings.combatDifficulty] ?? DIFFICULTY_PROFILES.normal;
    const style = this.getActiveStyleBonuses();
    const armorAttrs = this.getActiveArmorAttrs();
    const dodgeCost = Math.max(9, Math.round(16 * (1 - armorAttrs.dodgeEfficiencyPct / 120)));
    this.stamina = Math.max(0, this.stamina - dodgeCost);
    this.isBlocking = false;
    this.parryWindowTimer = 0;
    this.dodgeTimer = 0.34 / Math.min(1.2, style.dodgeRecoveryMult);
    this.dodgeAttackTimer = 0.72;
    const assistBonus = this.settings.simplifiedCombatAssist ? 0.08 : 0;
    this.perfectDodgeWindowTimer = Math.max(0.24, 0.34 + diff.parryWindowBonusSec + style.parryWindowBonusSec + assistBonus);
    this.dodgeCooldown = 0.56 / style.dodgeRecoveryMult;

    // Responsive 360-degree directional dodge from current WASD / virtual joystick input!
    let inFwd = this.virtualMoveZ;
    let inRight = this.virtualMoveX;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) inFwd += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) inFwd -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) inRight += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) inRight -= 1;

    const fwdX = -Math.sin(this.camYaw);
    const fwdZ = -Math.cos(this.camYaw);
    const rightX = Math.cos(this.camYaw);
    const rightZ = -Math.sin(this.camYaw);
    const dirX = fwdX * inFwd + rightX * inRight;
    const dirZ = fwdZ * inFwd + rightZ * inRight;
    const dirLen = Math.hypot(dirX, dirZ);
    if (dirLen > 0.1) {
      this.dodgeDir.set(dirX / dirLen, 0, dirZ / dirLen);
      this.playerYaw = Math.atan2(this.dodgeDir.x, this.dodgeDir.z);
    } else {
      this.dodgeDir.set(Math.sin(this.playerYaw), 0, Math.cos(this.playerYaw)).normalize();
    }
    this.spawnBurst(this.playerPos.x, this.playerPos.y + 0.35, this.playerPos.z, 0xdbeafe, 4);
  }

  private triggerPerfectDodge(): void {
    if (this.perfectDodgeWindowTimer <= 0) return;
    this.perfectDodgeWindowTimer = 0;
    this.parryCounterTimer = 2.8;
    this.dodgeAttackTimer = 1.25;
    this.attackCooldown = 0;
    this.stamina = Math.min(this.maxStamina, this.stamina + 30);
    const style = this.getActiveStyleBonuses();
    this.addDragonSynergy(Math.round(16 * style.synergyGainMult));
    this.addMomentum(22, 'perfect_dodge');
    this.cameraFovPunch = 4.2;
    if (this.settings.slowMoFinishers && this.settings.cinematicFinishers) {
      this.finisherSlowMoTimer = Math.max(this.finisherSlowMoTimer, 0.16);
    }
    this.audio.playRingChime(5);
    this.triggerHaptic([16, 20]);
    this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.2, this.playerPos.z, 0x38bdf8, 12);
    this.combatCallout = 'PERFECT DODGE — COUNTER NOW!';
    this.combatCalloutTimer = 2.0;
    this.setTimingFeedback('PERFECT DODGE!', 'perfect', 1.8);
    this.callbacks.onCombatRecordEvent?.('perfect_dodge');
    if (this.activeTrainingState?.def.id === 'drill_dodge') {
      this.advanceTrainingDrill(1);
    }
    this.showToast('Perfect Dodge! +30 Stamina & Instant Counterattack Ready!', 1.8);
  }

  private pollGamepad(dt: number): { moveX: number; moveZ: number; ascend: number } {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (!pad) return { moveX: 0, moveZ: 0, ascend: 0 };

    const dead = (v: number) => (Math.abs(v) > 0.16 ? v : 0);
    const moveX = dead(pad.axes[0] ?? 0);
    const moveZ = dead(pad.axes[1] ?? 0);
    const lookX = dead(pad.axes[2] ?? 0);
    const lookY = dead(pad.axes[3] ?? 0);

    this.camYaw -= lookX * dt * 2.4 * this.settings.mouseSensitivity;
    this.camPitch = THREE.MathUtils.clamp(this.camPitch + lookY * dt * 1.6, -0.35, 1.15);

    if (pad.buttons[2]?.pressed || pad.buttons[7]?.pressed) {
      if (this.isRidingDragon) this.castDragonFire();
      else this.performSwordAttack(false);
    }
    if (pad.buttons[3]?.pressed) {
      if (this.isRidingDragon) this.castDragonSpecial();
      else this.performSwordAttack(true);
    }
    if (pad.buttons[1]?.pressed && !this.isRidingDragon && this.dodgeCooldown <= 0 && this.stamina >= 18) {
      this.startDodgeRoll();
    }

    const ascend = (pad.buttons[0]?.pressed ? 1 : 0) - (pad.buttons[4]?.pressed ? 1 : 0);
    return { moveX, moveZ, ascend };
  }

  private updatePlayerAndDragon(dt: number): void {
    const gp = this.pollGamepad(dt);

    let inputForward = gp.moveZ * -1 + this.virtualMoveZ;
    let inputRight = gp.moveX + this.virtualMoveX;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) inputForward += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) inputForward -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) inputRight += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) inputRight -= 1;

    const fwdX = -Math.sin(this.camYaw);
    const fwdZ = -Math.cos(this.camYaw);
    const rightX = Math.cos(this.camYaw);
    const rightZ = -Math.sin(this.camYaw);

    let moveX = fwdX * inputForward + rightX * inputRight;
    let moveZ = fwdZ * inputForward + rightZ * inputRight;
    let moveLen = Math.hypot(moveX, moveZ);
    const bound = WORLD_HALF_SIZE - 20;

    if (this.isRidingDragon) {
      this.isDiving = false;
      const sp = this.getActiveDragonSpecies();
      const mastery = computeDragonMastery(this.progress.dragonBondXp ?? 0);
      const fermixStoryDone = (this.progress.completedCompanionStages?.fermix ?? 0) >= 3;
      const wantsBoost =
        this.virtualSprint || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
      const isBoosting = wantsBoost && this.dragonStamina > 2 && moveLen > 0.05;
      const regenRate = (14 + mastery.tier * 2.5) * (fermixStoryDone ? 1.2 : 1.0);
      if (isBoosting) {
        this.dragonStamina = Math.max(0, this.dragonStamina - 17 * dt);
      } else {
        this.dragonStamina = Math.min(this.dragonMaxStamina, this.dragonStamina + regenRate * dt);
      }

      let ascend = gp.ascend + this.virtualAscend;
      if (this.keys.has('Space')) ascend += 1;
      if (this.keys.has('ControlLeft') || this.keys.has('ControlRight') || this.keys.has('KeyC')) {
        ascend -= 1;
      }

      // Auto-glide hands-free cruise forward when toggled on mobile/desktop
      if (this.dragonAutoGlide && moveLen < 0.08) {
        moveX = Math.sin(this.fermixYaw) * 0.85;
        moveZ = Math.cos(this.fermixYaw) * 0.85;
        moveLen = 0.85;
      }

      // Diving acceleration & smooth gliding feel
      const divingBoost = ascend < 0 && moveLen > 0.05 ? 1.2 + mastery.tier * 0.03 : 1.0;
      this.dragonGlideActive =
        (this.dragonAutoGlide && !isBoosting) || (moveLen > 0.1 && ascend === 0 && !isBoosting);
      const boost = isBoosting ? 1.68 : 1.0;
      const baseSpeed =
        24 +
        (sp.speedRating / 100) * 14 +
        this.progress.skills.dragonBond * 2.4 +
        mastery.tier * 1.4;
      const speed = baseSpeed * boost * divingBoost;

      let targetRoll = 0;
      if (moveLen > 0.05) {
        const nx = moveX / moveLen;
        const nz = moveZ / moveLen;
        const targetYaw = Math.atan2(nx, nz);
        let diff = targetYaw - this.fermixYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.fermixYaw += diff * Math.min(1, dt * 5.6);
        targetRoll = THREE.MathUtils.clamp(-diff * 0.72, -0.58, 0.58);

        const prevFx = this.fermixPos.x;
        const prevFz = this.fermixPos.z;
        this.fermixPos.x = THREE.MathUtils.clamp(this.fermixPos.x + nx * speed * dt, -bound, bound);
        this.fermixPos.z = THREE.MathUtils.clamp(this.fermixPos.z + nz * speed * dt, -bound, bound);
        this.dragonSpeed = Math.round(speed);
        const stepDist = Math.hypot(this.fermixPos.x - prevFx, this.fermixPos.z - prevFz);
        this.flightDistanceAccum += stepDist;
        this.currentSingleFlightMeters += stepDist;
        if (this.flightDistanceAccum >= 40) {
          const delta = Math.floor(this.flightDistanceAccum);
          this.flightDistanceAccum -= delta;
          this.callbacks.onFlightDistanceDelta(delta);
          if (this.currentSingleFlightMeters > (this.progress.personalRecords?.longestSingleFlight ?? 0) + 25) {
            this.callbacks.onFlightSingleRecord(Math.round(this.currentSingleFlightMeters));
          }
        }
      } else {
        this.dragonSpeed = Math.round(THREE.MathUtils.damp(this.dragonSpeed, 0, 4, dt));
      }

      const groundY = groundHeightAt(this.fermixPos.x, this.fermixPos.z);
      const skyDeckY = this.getSkyborneDeckY(this.fermixPos.x, this.fermixPos.z);
      const minFlightFloor =
        skyDeckY !== null && this.fermixPos.y >= skyDeckY - 2 ? skyDeckY + 2.8 : groundY + 3.0;
      this.fermixPos.y = THREE.MathUtils.clamp(
        this.fermixPos.y + ascend * 23 * dt,
        minFlightFloor,
        groundY + 108
      );

      this.fermixPitch = THREE.MathUtils.damp(this.fermixPitch, -ascend * 0.34, 5, dt);
      if (this.dragonBarrelRollTimer > 0) {
        this.dragonBarrelRollTimer = Math.max(0, this.dragonBarrelRollTimer - dt);
        this.fermixRoll = (1 - this.dragonBarrelRollTimer / 0.6) * Math.PI * 2;
      } else {
        this.fermixRoll = THREE.MathUtils.damp(this.fermixRoll, targetRoll, 5, dt);
      }

      this.fermix.root.position.copy(this.fermixPos);
      this.fermix.root.rotation.set(this.fermixPitch, this.fermixYaw, this.fermixRoll);

      const flapFreq = moveLen > 0.1 ? 5.6 * boost : 3.2;
      const wingAngle = Math.sin(this.elapsed * flapFreq) * (moveLen > 0.1 ? 0.6 : 0.36);
      this.fermix.leftWing.rotation.z = -wingAngle;
      this.fermix.rightWing.rotation.z = wingAngle;
      this.fermix.tailGroup.rotation.y = Math.sin(this.elapsed * 3.6) * 0.25;
      this.fermix.jaw.rotation.x = this.dragonFireCd > 0.3 ? 0.42 : 0.04;

      // Synced dragon wingbeat audio while flying (quiet during peaceful gliding)
      if (!this.dragonGlideActive) {
        this.wingbeatAccum += dt * flapFreq;
        if (this.wingbeatAccum >= Math.PI * 2) {
          this.wingbeatAccum = 0;
          this.audio.playDragonWingbeat(isBoosting);
        }
      }

      // Boost ember trail behind wings
      if (isBoosting && Math.random() < 0.35) {
        this.spawnBurst(this.fermixPos.x, this.fermixPos.y + 1.0, this.fermixPos.z, sp.fireColor, 1);
      }

      this.fermix.saddleAnchor.getWorldPosition(this.playerPos);
      this.jacky.root.position.copy(this.playerPos);
      this.jacky.root.rotation.y = this.fermixYaw;
      this.jacky.root.visible = this.camMode === 'third_person';
      this.jacky.leftLeg.rotation.x = -0.7;
      this.jacky.rightLeg.rotation.x = -0.7;
    } else {
      if (this.currentSingleFlightMeters > 20) {
        this.callbacks.onFlightSingleRecord(Math.round(this.currentSingleFlightMeters));
        this.currentSingleFlightMeters = 0;
      }
      this.dragonGlideActive = false;
      this.dragonStamina = Math.min(this.dragonMaxStamina, this.dragonStamina + 28 * dt);
      const waterSurfaceY = this.getWaterSurfaceAt(this.playerPos.x, this.playerPos.z);
      const rawGroundY = groundHeightAt(this.playerPos.x, this.playerPos.z);
      const currBridgeY = this.bridgeDeckHeightAt(this.playerPos.x, this.playerPos.z);
      const onBridge = currBridgeY !== null && this.playerPos.y >= currBridgeY - 1.35;
      const inDeepWater = !onBridge && waterSurfaceY !== null && rawGroundY < waterSurfaceY - 0.55;
      this.isSwimming = inDeepWater && !this.isAirborne;

      // Fluid combat action buffer, Quick-Combo Assist & active swept blade frames
      this.consumeBufferedAction();
      this.processActiveSwing(dt);
      if (
        this.quickComboHolding &&
        this.settings.quickComboAssist &&
        this.attackCooldown <= 0 &&
        this.dodgeTimer <= 0.1 &&
        this.stamina >= 12 &&
        !this.isSwimming
      ) {
        this.performSwordAttack(false);
      }

      const swimBonus = this.progress.inventory.divingCharmTier === 2 ? 1.25 : 1.0;
      const wantsOnFootSprint =
        !this.isSwimming &&
        !this.isBlocking &&
        this.attackTimer <= 0 &&
        moveLen > 0.84 &&
        (this.virtualSprint || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) &&
        this.stamina > 4;
      this.isSprintingOnFoot = wantsOnFootSprint;
      if (wantsOnFootSprint) {
        this.stamina = Math.max(0, this.stamina - 11 * dt);
      }

      const baseSpeed = this.isDiving
        ? 6.6 * swimBonus
        : this.isSwimming
        ? 7.6 * swimBonus
        : this.isBlocking
        ? 6.6
        : wantsOnFootSprint
        ? 16.4
        : 12.8;
      let vx = 0;
      let vz = 0;

      if (this.dodgeTimer > 0 && !this.isSwimming) {
        const dodgeEase = 0.72 + (this.dodgeTimer / 0.34) * 0.55;
        vx = this.dodgeDir.x * 23 * dodgeEase;
        vz = this.dodgeDir.z * 23 * dodgeEase;
      } else if (this.attackTimer > 0 && !this.isSwimming) {
        // Subtle forward step-in momentum + smooth strafing freedom during sword swings
        this.attackStepSpeed = THREE.MathUtils.damp(this.attackStepSpeed, 0, 11, dt);
        vx = Math.sin(this.playerYaw) * this.attackStepSpeed;
        vz = Math.cos(this.playerYaw) * this.attackStepSpeed;
        if (moveLen > 0.08) {
          const nx = moveX / moveLen;
          const nz = moveZ / moveLen;
          vx += nx * baseSpeed * 0.36;
          vz += nz * baseSpeed * 0.36;
        }
      } else if (moveLen > 0.05) {
        const clampedMag = Math.min(1, moveLen);
        const nx = moveX / moveLen;
        const nz = moveZ / moveLen;
        vx = nx * baseSpeed * clampedMag;
        vz = nz * baseSpeed * clampedMag;

        const lockedEnemy = this.lockedEnemyId
          ? this.enemies.find((e) => e.id === this.lockedEnemyId && e.alive) ?? null
          : null;
        // Face locked foe when blocking/strafing; otherwise turn swiftly toward movement direction
        const targetYaw =
          this.isBlocking && lockedEnemy
            ? Math.atan2(lockedEnemy.pos.x - this.playerPos.x, lockedEnemy.pos.z - this.playerPos.z)
            : Math.atan2(nx, nz);
        let diff = targetYaw - this.playerYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.playerYaw += diff * Math.min(1, dt * 15);
      } else if (this.isBlocking && this.lockedEnemyId) {
        const lockedEnemy = this.enemies.find((e) => e.id === this.lockedEnemyId && e.alive);
        if (lockedEnemy) {
          const targetYaw = Math.atan2(lockedEnemy.pos.x - this.playerPos.x, lockedEnemy.pos.z - this.playerPos.z);
          let diff = targetYaw - this.playerYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          this.playerYaw += diff * Math.min(1, dt * 14);
        }
      }

      // Snappy acceleration & crisp controlled stop (no sluggish ice-skating)
      const accelRate = moveLen > 0.05 || this.dodgeTimer > 0 ? 17 : 13;
      this.playerVel.x = THREE.MathUtils.damp(this.playerVel.x, vx, accelRate, dt);
      this.playerVel.z = THREE.MathUtils.damp(this.playerVel.z, vz, accelRate, dt);

      this.playerPos.x = THREE.MathUtils.clamp(this.playerPos.x + this.playerVel.x * dt, -bound, bound);
      this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z + this.playerVel.z * dt, -bound, bound);

      // Soft combat collision separation so Jacky glides naturally around enemies & Fermix without getting stuck
      if (!this.isSwimming && this.dodgeTimer <= 0) {
        for (const e of this.enemies) {
          if (!e.alive || e.isFlying) continue;
          const sepR = e.isBoss || e.isSiegeEngine ? 2.3 : 1.35;
          const sdx = this.playerPos.x - e.pos.x;
          const sdz = this.playerPos.z - e.pos.z;
          const sdSq = sdx * sdx + sdz * sdz;
          if (sdSq > 0.0001 && sdSq < sepR * sepR) {
            const sd = Math.sqrt(sdSq);
            const push = (sepR - sd) * Math.min(1, dt * 12);
            this.playerPos.x += (sdx / sd) * push;
            this.playerPos.z += (sdz / sd) * push;
          }
        }
        // Soft separation from Fermix on ground so dragon companion never traps the player
        if (this.dragonSummonAnimTimer <= 0 && this.dragonRecallAnimTimer <= 0 && this.dragonCommandMode !== 'patrol') {
          const fdx = this.playerPos.x - this.fermixPos.x;
          const fdz = this.playerPos.z - this.fermixPos.z;
          const fdSq = fdx * fdx + fdz * fdz;
          const fSepR = 2.6;
          if (fdSq > 0.0001 && fdSq < fSepR * fSepR) {
            const fd = Math.sqrt(fdSq);
            const push = (fSepR - fd) * Math.min(1, dt * 8);
            this.playerPos.x += (fdx / fd) * push;
            this.playerPos.z += (fdz / fd) * push;
          }
        }
      }

      // Surface-aware footsteps synced to Jacky's stride
      const horizSpeed = Math.hypot(this.playerVel.x, this.playerVel.z);
      if (horizSpeed > 2.2 && !this.isAirborne && !this.isSwimming) {
        this.footstepAccum += dt * (horizSpeed / 3.9);
        if (this.footstepAccum >= 1.0) {
          this.footstepAccum = 0;
          const curK = getKingdomAt(this.playerPos.x, this.playerPos.z);
          const surface =
            curK === 'thornhelm'
              ? 'snow'
              : curK === 'drakemoor'
              ? 'ash'
              : curK === 'ebonreach'
              ? 'water'
              : currBridgeY !== null
              ? 'stone'
              : 'grass';
          this.audio.playFootstep(surface);
        }
      }

      const nextBridgeY = this.bridgeDeckHeightAt(this.playerPos.x, this.playerPos.z);
      const nextSkyDeckY = this.getSkyborneDeckY(this.playerPos.x, this.playerPos.z);
      const walkingOnBridge = nextBridgeY !== null && this.playerPos.y >= nextBridgeY - 1.35;
      const walkingOnSkyDeck = nextSkyDeckY !== null && this.playerPos.y >= nextSkyDeckY - 3.5;
      const newGroundY = walkingOnSkyDeck
        ? nextSkyDeckY
        : walkingOnBridge
        ? nextBridgeY
        : groundHeightAt(this.playerPos.x, this.playerPos.z);
      const newWaterY = walkingOnBridge ? null : this.getWaterSurfaceAt(this.playerPos.x, this.playerPos.z);
      const swimTargetY =
        newWaterY !== null && newGroundY < newWaterY - 0.55
          ? newWaterY - 0.88 + Math.sin(this.elapsed * 3.2) * 0.08
          : null;

      const wasSwimming = this.isSwimming;
      if (swimTargetY !== null && !this.isAirborne) {
        this.isSwimming = true;
        if (!wasSwimming && newWaterY !== null) {
          this.audio.playWaterSplash(true);
          this.spawnBurst(this.playerPos.x, newWaterY + 0.15, this.playerPos.z, 0xc4f4ff, 8);
          this.spawnShockwave(this.playerPos.x, newWaterY + 0.08, this.playerPos.z, 0x7dd3fc, 3.4);
        }
        const wantsDive =
          this.keys.has('ControlLeft') ||
          this.keys.has('ControlRight') ||
          this.keys.has('KeyC') ||
          this.virtualAscend < -0.15;
        const diveDepthY = Math.min(swimTargetY, newGroundY + 0.35);
        if (wantsDive && newWaterY !== null && newWaterY - newGroundY > 0.85) {
          this.isDiving = true;
          this.playerPos.y = THREE.MathUtils.damp(this.playerPos.y, diveDepthY, 5.5, dt);
          this.diveBubbleAccum += dt;
          if (this.diveBubbleAccum > 0.28) {
            this.diveBubbleAccum = 0;
            this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.2, this.playerPos.z, 0xa5f3fc, 2);
          }
          // Auto-discover Sunken Moonlit Chest when diving close to it
          if (
            this.sunkenChest &&
            !this.sunkenChest.collected &&
            this.playerPos.distanceTo(this.sunkenChest.pos) < 4.8
          ) {
            this.sunkenChest.collected = true;
            this.sunkenChest.group.visible = false;
            this.audio.playQuestComplete();
            this.triggerHaptic([25, 40]);
            this.spawnBurst(this.sunkenChest.pos.x, this.sunkenChest.pos.y + 1.0, this.sunkenChest.pos.z, 0x5eead4, 20);
            this.showToast('Recovered Sunken Moonlit Covenant Chest! (+185 XP · +190 Gold)', 4.4);
            this.callbacks.onDiscoverUnderwater('sunken_moonlit_chest', 185, 190);
          }
        } else {
          this.isDiving = false;
          this.playerPos.y = THREE.MathUtils.damp(this.playerPos.y, swimTargetY, 8, dt);
        }
        // Deep-Dive Oxygen ONLY active inside Submerged Moonlit Temple basin (-82, 54)
        const distToTemple = Math.hypot(this.playerPos.x + 82, this.playerPos.z - 54);
        this.inDeepDiveZone = this.isDiving && distToTemple < 24;
        if (this.inDeepDiveZone) {
          if (distToTemple < 5.5) {
            this.oxygen = Math.min(this.maxOxygen, this.oxygen + 36 * dt);
          } else {
            this.oxygen = Math.max(0, this.oxygen - 8.5 * dt);
            if (this.oxygen <= 0) {
              this.hp = Math.max(1, this.hp - 10 * dt);
              this.showToast('Low Oxygen — surface or swim near Moonlit Air Vents!', 1.8);
            }
          }
        } else {
          this.oxygen = Math.min(this.maxOxygen, this.oxygen + 42 * dt);
        }
      } else if (this.isAirborne || this.playerPos.y > newGroundY + 0.05) {
        this.isSwimming = false;
        this.isDiving = false;
        this.inDeepDiveZone = false;
        this.oxygen = Math.min(this.maxOxygen, this.oxygen + 48 * dt);
        this.playerVelY -= 26 * dt;
        this.playerPos.y += this.playerVelY * dt;
        if (this.playerPos.y <= newGroundY) {
          this.playerPos.y = newGroundY;
          if (this.playerVelY < -8) {
            this.landingImpactTimer = 0.18;
          }
          this.playerVelY = 0;
          this.isAirborne = false;
          this.aerialSlashCount = 0;
        }
      } else {
        this.isSwimming = false;
        this.isDiving = false;
        this.inDeepDiveZone = false;
        this.oxygen = Math.min(this.maxOxygen, this.oxygen + 48 * dt);
        this.playerPos.y = newGroundY;
      }

      this.jacky.root.position.copy(this.playerPos);
      this.jacky.root.rotation.y = this.playerYaw;
      this.jacky.root.visible = this.camMode === 'third_person';

      // Blended Procedural Animation System (Upper-Body Combat Layer + Lower-Body Locomotion)
      const speedMag = Math.hypot(this.playerVel.x, this.playerVel.z);
      if (this.isSwimming) {
        const stroke = Math.sin(this.elapsed * 5.8);
        this.jacky.bodyGroup.position.y = THREE.MathUtils.damp(this.jacky.bodyGroup.position.y, 0, 10, dt);
        this.jacky.bodyGroup.rotation.x = THREE.MathUtils.damp(
          this.jacky.bodyGroup.rotation.x,
          this.isDiving ? 0.92 : speedMag > 0.6 ? 0.55 : 0.14,
          6,
          dt
        );
        this.bodyTwistYaw = THREE.MathUtils.damp(this.bodyTwistYaw, 0, 10, dt);
        this.jacky.bodyGroup.rotation.y = this.bodyTwistYaw;
        this.jacky.leftArm.rotation.x = -1.1 + stroke * 0.7;
        this.jacky.rightArm.rotation.x = -1.1 - stroke * 0.7;
        this.jacky.leftLeg.rotation.x = stroke * 0.45;
        this.jacky.rightLeg.rotation.x = -stroke * 0.45;
        this.jacky.cloak.rotation.x = 0.65;
        this.swimSplashAccum += dt;
        if (!this.isDiving && speedMag > 0.8 && this.swimSplashAccum > 0.34 && newWaterY !== null) {
          this.swimSplashAccum = 0;
          this.audio.playWaterSplash(false);
          this.spawnBurst(this.playerPos.x, newWaterY + 0.1, this.playerPos.z, 0xb8f0ff, 4);
        }
      } else {
        // Lower body stride / jump / dodge crouch / landing dip
        const dodgeProg = this.dodgeTimer > 0 ? 1 - this.dodgeTimer / 0.34 : 0;
        const targetBodyY =
          this.dodgeTimer > 0
            ? -0.26 * Math.sin(dodgeProg * Math.PI)
            : this.landingImpactTimer > 0
            ? -0.14 * (this.landingImpactTimer / 0.18)
            : speedMag > 0.5 && !this.isAirborne
            ? Math.abs(Math.sin(this.elapsed * (this.isSprintingOnFoot ? 14 : 11))) * 0.055
            : 0;
        const targetBodyPitch =
          this.dodgeTimer > 0
            ? Math.sin(dodgeProg * Math.PI) * 0.95
            : this.isSprintingOnFoot
            ? 0.18
            : this.isBlocking
            ? 0.08
            : this.attackTimer > 0
            ? 0.14
            : 0;
        this.jacky.bodyGroup.position.y = THREE.MathUtils.damp(this.jacky.bodyGroup.position.y, targetBodyY, 18, dt);
        this.jacky.bodyGroup.rotation.x = THREE.MathUtils.damp(this.jacky.bodyGroup.rotation.x, targetBodyPitch, 16, dt);

        if (this.isAirborne) {
          this.jacky.leftLeg.rotation.x = THREE.MathUtils.damp(this.jacky.leftLeg.rotation.x, -0.45, 12, dt);
          this.jacky.rightLeg.rotation.x = THREE.MathUtils.damp(this.jacky.rightLeg.rotation.x, 0.38, 12, dt);
          this.jacky.cloak.rotation.x = THREE.MathUtils.damp(this.jacky.cloak.rotation.x, 0.72, 10, dt);
        } else if (speedMag > 0.4) {
          const strideFreq = this.isSprintingOnFoot ? 14 : 11;
          const strideAmp = this.isSprintingOnFoot ? 0.78 : Math.min(0.65, 0.25 + speedMag * 0.032);
          const stride = Math.sin(this.elapsed * strideFreq) * strideAmp;
          this.jacky.leftLeg.rotation.x = THREE.MathUtils.damp(this.jacky.leftLeg.rotation.x, stride, 18, dt);
          this.jacky.rightLeg.rotation.x = THREE.MathUtils.damp(this.jacky.rightLeg.rotation.x, -stride, 18, dt);
          this.jacky.cloak.rotation.x = THREE.MathUtils.damp(
            this.jacky.cloak.rotation.x,
            0.25 + Math.min(0.52, speedMag * 0.034) + Math.sin(this.elapsed * 9) * 0.06,
            12,
            dt
          );
        } else {
          this.jacky.leftLeg.rotation.x = THREE.MathUtils.damp(this.jacky.leftLeg.rotation.x, 0, 12, dt);
          this.jacky.rightLeg.rotation.x = THREE.MathUtils.damp(this.jacky.rightLeg.rotation.x, 0, 12, dt);
          this.jacky.cloak.rotation.x = THREE.MathUtils.damp(
            this.jacky.cloak.rotation.x,
            0.14 + Math.sin(this.elapsed * 2.2) * 0.03,
            10,
            dt
          );
        }

        // Upper body combat layering: 5-angle sword choreography, spell cast, guard stance & torso twist
        const slashMat = this.jacky.slashArc.material as THREE.MeshBasicMaterial;
        if (this.attackTimer > 0) {
          const dur = Math.max(0.18, this.attackDuration);
          const rawP = THREE.MathUtils.clamp(1 - this.attackTimer / dur, 0, 1);
          // Smooth fast-attack ease-out curve for crisp, snappy strikes
          const p = 1 - Math.pow(1 - rawP, 2.4);
          let targetRightX = -1.2;
          let targetRightZ = 0;
          let targetLeftX = -0.35;
          let targetTwist = 0;
          let slashRoll = 0;

          if (this.isHeavySwing) {
            // Overhead Crushing Cleave
            targetRightX = -2.45 + p * 3.15;
            targetRightZ = 0.25 - p * 0.5;
            targetLeftX = -1.4 + p * 1.9;
            targetTwist = -0.45 + p * 0.9;
            slashRoll = -1.7 + p * 3.2;
          } else if (this.comboStep === 1) {
            // Strike 1: Right-to-Left Diagonal Cut
            targetRightX = -1.35 + Math.sin(p * Math.PI) * 0.7;
            targetRightZ = -1.25 + p * 2.55;
            targetLeftX = 0.35 - p * 0.6;
            targetTwist = -0.42 + p * 0.85;
            slashRoll = -1.5 + p * 3.0;
          } else if (this.comboStep === 2) {
            // Strike 2: Left-to-Right Reverse Slash
            targetRightX = -1.05 + Math.sin(p * Math.PI) * 0.65;
            targetRightZ = 1.25 - p * 2.55;
            targetLeftX = -0.5 + p * 0.8;
            targetTwist = 0.45 - p * 0.9;
            slashRoll = 1.5 - p * 3.0;
          } else if (this.comboStep === 3) {
            // Strike 3: Rising Uppercut Arc
            targetRightX = 0.55 - p * 2.45;
            targetRightZ = -0.45 + p * 0.95;
            targetLeftX = 0.2 - p * 0.9;
            targetTwist = -0.32 + p * 0.7;
            slashRoll = -1.1 + p * 2.6;
          } else if (this.comboStep === 4) {
            // Strike 4: Cross-Cleave Finisher
            targetRightX = -1.85 + p * 2.55;
            targetRightZ = -1.15 + p * 2.4;
            targetLeftX = -1.0 + p * 1.4;
            targetTwist = -0.6 + p * 1.25;
            slashRoll = -1.8 + p * 3.6;
          } else {
            // Strike 5: 360° Tempest Spin
            targetRightX = -1.1;
            targetRightZ = 0.9;
            targetLeftX = -0.8;
            targetTwist = p * Math.PI * 2;
            slashRoll = p * Math.PI * 2;
          }

          this.bodyTwistYaw = targetTwist;
          this.jacky.bodyGroup.rotation.y = this.bodyTwistYaw;
          this.jacky.rightArm.rotation.x = targetRightX;
          this.jacky.rightArm.rotation.z = targetRightZ;
          this.jacky.leftArm.rotation.x = THREE.MathUtils.damp(this.jacky.leftArm.rotation.x, targetLeftX, 20, dt);
          slashMat.opacity = Math.sin(rawP * Math.PI) * (this.isHeavySwing || this.comboStep >= 4 ? 0.94 : 0.74);
          this.jacky.slashArc.rotation.z = slashRoll;
        } else if (this.spellCastAnimTimer > 0) {
          const sp = Math.sin((1 - this.spellCastAnimTimer / 0.28) * Math.PI);
          this.bodyTwistYaw = THREE.MathUtils.damp(this.bodyTwistYaw, -0.24 * sp, 16, dt);
          this.jacky.bodyGroup.rotation.y = this.bodyTwistYaw;
          this.jacky.leftArm.rotation.x = THREE.MathUtils.damp(this.jacky.leftArm.rotation.x, -1.75 * sp, 22, dt);
          this.jacky.rightArm.rotation.x = THREE.MathUtils.damp(this.jacky.rightArm.rotation.x, -1.05 * sp, 18, dt);
          this.jacky.rightArm.rotation.z = THREE.MathUtils.damp(this.jacky.rightArm.rotation.z, -0.35 * sp, 18, dt);
          slashMat.opacity = 0;
        } else if (this.isBlocking) {
          this.bodyTwistYaw = THREE.MathUtils.damp(this.bodyTwistYaw, -0.28, 18, dt);
          this.jacky.bodyGroup.rotation.y = this.bodyTwistYaw;
          this.jacky.rightArm.rotation.x = THREE.MathUtils.damp(this.jacky.rightArm.rotation.x, -1.05, 22, dt);
          this.jacky.rightArm.rotation.z = THREE.MathUtils.damp(this.jacky.rightArm.rotation.z, 0.72, 22, dt);
          this.jacky.leftArm.rotation.x = THREE.MathUtils.damp(this.jacky.leftArm.rotation.x, -0.82, 18, dt);
          slashMat.opacity = 0;
        } else {
          this.bodyTwistYaw = THREE.MathUtils.damp(this.bodyTwistYaw, 0, 14, dt);
          this.jacky.bodyGroup.rotation.y = this.bodyTwistYaw;
          const armSwing =
            speedMag > 0.4 && !this.isAirborne
              ? -Math.sin(this.elapsed * (this.isSprintingOnFoot ? 14 : 11)) * (this.isSprintingOnFoot ? 0.62 : 0.44)
              : 0;
          this.jacky.leftArm.rotation.x = THREE.MathUtils.damp(this.jacky.leftArm.rotation.x, armSwing, 14, dt);
          this.jacky.rightArm.rotation.x = THREE.MathUtils.damp(this.jacky.rightArm.rotation.x, -0.18 - armSwing * 0.45, 14, dt);
          this.jacky.rightArm.rotation.z = THREE.MathUtils.damp(this.jacky.rightArm.rotation.z, 0, 14, dt);
          slashMat.opacity = 0;
        }
      }

      // Autonomous Fermix Companion AI (Sky Swoop-In, Recall, Defend, Follow, Patrol, Claw/Tail & Assist Fire)
      if (this.dragonRoarAnimTimer > 0) {
        this.dragonRoarAnimTimer = Math.max(0, this.dragonRoarAnimTimer - dt);
      }
      if (this.dragonTailWhipTimer > 0) {
        this.dragonTailWhipTimer = Math.max(0, this.dragonTailWhipTimer - dt);
      }

      const spActive = this.getActiveDragonSpecies();
      const upCombat = this.getDragonCombatUpgrades();
      const bondLvl = computeDragonBondLevel(this.progress.dragonBondXp ?? 0).level;

      if (this.dragonSummonAnimTimer > 0) {
        this.dragonSummonAnimTimer = Math.max(0, this.dragonSummonAnimTimer - dt);
        const t = 1 - this.dragonSummonAnimTimer / 1.25;
        const ease = 1 - Math.pow(1 - t, 3);
        const arcLift = Math.sin(t * Math.PI) * 5.5;
        this.fermixPos.lerpVectors(this.dragonSummonStartPos, this.dragonSummonTargetPos, ease);
        this.fermixPos.y += arcLift;
        this.fermixYaw = Math.atan2(
          this.dragonSummonTargetPos.x - this.dragonSummonStartPos.x,
          this.dragonSummonTargetPos.z - this.dragonSummonStartPos.z
        );
        this.fermix.root.position.copy(this.fermixPos);
        this.fermix.root.rotation.set(0.32 * (1 - t), this.fermixYaw, Math.sin(t * Math.PI) * 0.28);
        const swoopFlap = Math.sin(this.elapsed * 14) * 0.68;
        this.fermix.leftWing.rotation.z = -swoopFlap;
        this.fermix.rightWing.rotation.z = swoopFlap;
        this.fermix.jaw.rotation.x = 0.34;
        if (Math.random() < 0.45) {
          this.spawnBurst(this.fermixPos.x, this.fermixPos.y + 1.2, this.fermixPos.z, spActive.fireColor, 2);
        }
        if (this.dragonSummonAnimTimer <= 0) {
          // Touchdown impact shockwave — staggers enemies surrounding Jacky!
          this.fermixPos.copy(this.dragonSummonTargetPos);
          this.fermix.root.position.copy(this.fermixPos);
          this.fermix.root.rotation.set(0, this.fermixYaw, 0);
          this.dragonRoarAnimTimer = 1.0;
          this.screenShake = 0.32;
          this.spawnShockwave(this.fermixPos.x, this.fermixPos.y + 0.4, this.fermixPos.z, spActive.fireColor, 14);
          this.spawnBurst(this.fermixPos.x, this.fermixPos.y + 1.0, this.fermixPos.z, 0xe8d9b8, 16);
          for (const e of this.enemies) {
            if (!e.alive || e.isFlying) continue;
            if (e.pos.distanceTo(this.fermixPos) < 14) {
              e.stunTimer = Math.max(e.stunTimer, 1.8);
              e.telegraphTimer = 0;
            }
          }
        }
      } else if (this.dragonRecallAnimTimer > 0) {
        this.dragonRecallAnimTimer = Math.max(0, this.dragonRecallAnimTimer - dt);
        this.fermixPos.y += 18 * dt;
        this.fermix.root.position.copy(this.fermixPos);
        this.fermix.root.rotation.set(-0.35, this.fermixYaw, 0);
        const riseFlap = Math.sin(this.elapsed * 11) * 0.64;
        this.fermix.leftWing.rotation.z = -riseFlap;
        this.fermix.rightWing.rotation.z = riseFlap;
      } else if (this.dragonAerialRunTimer > 0) {
        // Aerial Support Sweeping Strafing Run!
        this.dragonAerialRunTimer = Math.max(0, this.dragonAerialRunTimer - dt);
        const prog = 1 - this.dragonAerialRunTimer / 2.2;
        const passOffset = (prog - 0.5) * 44;
        const passX = this.dragonAerialRunTarget.x + Math.cos(this.playerYaw) * passOffset;
        const passZ = this.dragonAerialRunTarget.z - Math.sin(this.playerYaw) * passOffset;
        const passY = groundHeightAt(passX, passZ) + 17 + Math.sin(prog * Math.PI) * 5;
        this.fermixYaw = Math.atan2(passX - this.fermixPos.x, passZ - this.fermixPos.z);
        this.fermixPos.set(passX, passY, passZ);
        this.fermix.root.position.copy(this.fermixPos);
        this.fermix.root.rotation.set(0.18, this.fermixYaw, -0.25);
        const flap = Math.sin(this.elapsed * 12) * 0.65;
        this.fermix.leftWing.rotation.z = -flap;
        this.fermix.rightWing.rotation.z = flap;
        this.fermix.jaw.rotation.x = 0.44;
        this.dragonAerialBombAccum -= dt;
        if (this.dragonAerialBombAccum <= 0) {
          this.dragonAerialBombAccum = upCombat.flameBreath >= 5 ? 0.28 : 0.38;
          const dropCount = upCombat.flameBreath >= 5 ? 2 : 1;
          for (let d = 0; d < dropCount; d++) {
            const meteor = new THREE.Mesh(
              new THREE.SphereGeometry(0.82, 8, 8),
              new THREE.MeshBasicMaterial({ color: d === 1 ? 0xf59e0b : spActive.fireColor })
            );
            meteor.position.set(
              this.fermixPos.x + (d === 1 ? 2.5 : -1.0),
              this.fermixPos.y - 1.2,
              this.fermixPos.z + (d === 1 ? -2.0 : 1.0)
            );
            this.scene.add(meteor);
            this.projectiles.push({
              mesh: meteor,
              vel: new THREE.Vector3((Math.random() - 0.5) * 4, -28, (Math.random() - 0.5) * 4),
              life: 1.4,
              damage: (54 + upCombat.flameBreath * 12) * (1 + this.progress.skills.dragonBond * 0.16),
              fromPlayer: true,
              radius: 5.2,
              stuns: true,
              isDragonFire: true,
            });
          }
          this.spawnFireScorch(passX, passZ, spActive.fireColor, 5.2);
          this.triggerHazardsNear(_v1.set(passX, groundHeightAt(passX, passZ), passZ), 7.5);
        }
      } else if (
        this.dragonCommandMode === 'follow' ||
        this.dragonCommandMode === 'defend' ||
        this.dragonCommandMode === 'focus' ||
        this.dragonCommandMode === 'protect_ally' ||
        this.dragonCommandMode === 'hold'
      ) {
        // Non-blocking combat flank offset positioned away from the player's camera ray
        const flankDist = this.dragonCommandMode === 'defend' ? 6.6 : 8.8;
        let anchorX = this.playerPos.x + Math.cos(this.camYaw) * flankDist + Math.sin(this.camYaw) * 2.8;
        let anchorZ = this.playerPos.z - Math.sin(this.camYaw) * flankDist + Math.cos(this.camYaw) * 2.8;

        const focusedEnemy =
          this.dragonCommandMode === 'focus' && this.dragonFocusEnemyId
            ? this.enemies.find((e) => e.id === this.dragonFocusEnemyId && e.alive) ?? null
            : null;
        if (this.dragonCommandMode === 'focus') {
          if (focusedEnemy) {
            anchorX = focusedEnemy.pos.x + 5.2;
            anchorZ = focusedEnemy.pos.z + 5.2;
          } else {
            this.dragonCommandMode = 'defend';
            this.dragonFocusEnemyId = null;
          }
        } else if (this.dragonCommandMode === 'protect_ally') {
          const ally = this.battlefieldAllies.find((a) => a.hp > 0);
          const p = ally ? ally.pos : this.zevurikaPos;
          anchorX = p.x + 4.5;
          anchorZ = p.z + 4.5;
        } else if (this.dragonCommandMode === 'hold') {
          anchorX = this.dragonHoldPos.x;
          anchorZ = this.dragonHoldPos.z;
        }

        const dx = anchorX - this.fermixPos.x;
        const dz = anchorZ - this.fermixPos.z;
        const fdist = Math.hypot(dx, dz);
        if (fdist > 44 && this.dragonCommandMode !== 'hold') {
          this.fermixPos.set(anchorX, groundHeightAt(anchorX, anchorZ), anchorZ);
        } else if (fdist > 2.2) {
          const spMove = Math.min(15.5, fdist * 2.5);
          this.fermixPos.x += (dx / fdist) * spMove * dt;
          this.fermixPos.z += (dz / fdist) * spMove * dt;
          this.fermixPos.y = groundHeightAt(this.fermixPos.x, this.fermixPos.z);
          this.fermixYaw = Math.atan2(dx, dz);
        }
        this.fermix.root.position.copy(this.fermixPos);
        this.fermix.root.rotation.set(0, this.fermixYaw, 0);

        // Autonomous Companion Combat AI: Threat-Scoring, Emergency Aegis Ward (<32% HP), Bond Milestones & Focus Strikes!
        if (this.dragonCommandMode === 'hold') {
          this.fermixBehaviorLabel = 'Holding Ground';
        } else if (this.dragonCommandMode === 'protect_ally') {
          this.fermixBehaviorLabel = 'Shielding Allies';
        } else if (this.dragonCommandMode === 'focus') {
          this.fermixBehaviorLabel = 'Focused Assault';
        } else if (this.dragonShieldTimer > 0) {
          this.fermixBehaviorLabel = 'Aegis Flame Guard';
        } else {
          this.fermixBehaviorLabel = 'Vanguard Watch';
        }

        const isLoneBladeActive = this.activeRematchModifiers.includes('mod_lone_blade');
        if (isLoneBladeActive) {
          this.fermixBehaviorLabel = 'Watching from Above (Lone Mode)';
        } else if (this.dragonCompanionAttackCd <= 0 && (this.fermixPos.distanceTo(this.playerPos) < 38 || this.dragonCommandMode === 'hold')) {
          let surroundingFoes = 0;
          let bossTelegraphing = false;
          let unblockableThreat: EnemyEntity | null = null;
          for (const e of this.enemies) {
            if (!e.alive || e.isSiegeEngine) continue;
            const dP = e.pos.distanceTo(this.playerPos);
            if (dP < 9.5) surroundingFoes++;
            if (e.isBoss && e.telegraphTimer > 0 && dP < 18) {
              bossTelegraphing = true;
              if (e.isUnblockable) unblockableThreat = e;
            }
          }
          // Bond Lv 10+ Reactive Counter-Roar Intercept vs Unblockable Boss Attacks!
          if (bondLvl >= 10 && unblockableThreat && this.dragonCounterInterceptCd <= 0) {
            this.dragonCounterInterceptCd = bondLvl >= 12 ? 15 : 20;
            this.fermixBehaviorLabel = 'Twin-Flame Intercept!';
            unblockableThreat.telegraphTimer = 0;
            unblockableThreat.isUnblockable = false;
            unblockableThreat.stunTimer = Math.max(unblockableThreat.stunTimer, 2.8);
            this.dragonRoarAnimTimer = 0.9;
            this.audio.playDragonRoar();
            this.spawnShockwave(
              unblockableThreat.pos.x,
              unblockableThreat.pos.y + 0.6,
              unblockableThreat.pos.z,
              0xfde047,
              13.5
            );
            this.showToast(
              `Eternal Bond Intercept! Fermix shattered ${unblockableThreat.name}’s unblockable strike!`,
              3.0
            );
            this.combatCallout = 'TWIN-FLAME COUNTER-ROAR!';
            this.combatCalloutTimer = 2.2;
            if (this.activeTrainingState?.def.id === 'drill_dragon_intercept') {
              this.advanceTrainingDrill(1);
            }
            this.dragonCompanionAttackCd = 2.0;
          } else if (
            this.hp < this.maxHp * 0.28 &&
            this.lastStandCd <= 0 &&
            (this.progress.unlockedAscendedDragonAbilities ?? []).includes('guardians_last_stand')
          ) {
            // Expansion XII — Guardian's Last Stand Emergency Rescue (55s cooldown)
            this.lastStandCd = 55;
            this.infernoWingGuardTimer = Math.max(this.infernoWingGuardTimer, 5.0);
            this.dragonShieldTimer = Math.max(this.dragonShieldTimer, 5.5);
            this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.38));
            this.dragonRoarAnimTimer = 1.3;
            this.screenShake = 0.38;
            this.audio.playDragonRoar();
            this.audio.playMagicCast('light');
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0xef4444, 15);
            for (const e of this.enemies) {
              if (!e.alive || e.pos.distanceTo(this.playerPos) > 14) continue;
              const push = _v1.subVectors(e.pos, this.playerPos).setY(0).normalize();
              e.pos.addScaledVector(push, 6.5);
              if (!e.isFlying) e.pos.y = groundHeightAt(e.pos.x, e.pos.z);
              e.stunTimer = Math.max(e.stunTimer, 2.5);
            }
            this.fermixBehaviorLabel = 'Guardian’s Last Stand!';
            this.combatCallout = 'GUARDIAN’S LAST STAND!';
            this.combatCalloutTimer = 2.6;
            this.callbacks.onCombatMasteryEvent?.({ kind: 'ascended_dragon_assist' });
            this.showToast('Guardian’s Last Stand! Fermix repelled all foes & restored 38% Vitality!', 3.6);
            this.dragonCompanionAttackCd = 2.2;
          } else {
          const emergencyLowHp = this.hp < this.maxHp * 0.32 && this.emergencyWardCooldown <= 0;
          if (
            (this.dragonShieldCd <= 0 || emergencyLowHp) &&
            (emergencyLowHp ||
              bossTelegraphing ||
              (this.hp < this.maxHp * 0.42 && (this.dragonCommandMode === 'defend' || bondLvl >= 4)) ||
              (upCombat.aegisWard >= 4 && surroundingFoes >= 3))
          ) {
            if (emergencyLowHp) {
              this.emergencyWardCooldown = 22;
              this.dragonShieldCd = 0;
              this.fermixBehaviorLabel = 'Emergency Aegis';
              this.showToast('Fermix senses danger and raises an Emergency Aegis Flame Ward!', 2.6);
            } else if (bossTelegraphing) {
              this.fermixBehaviorLabel = 'Boss Counter-Ward';
            }
            this.issueDragonCommand('shield');
            this.dragonCompanionAttackCd = bondLvl >= 8 ? 1.9 : 2.5;
          } else {
            const closeFoe =
              focusedEnemy && focusedEnemy.pos.distanceTo(this.fermixPos) < 15
                ? focusedEnemy
                : this.findPriorityTarget(this.fermixPos, this.dragonCommandMode === 'defend' ? 13.5 : 11.8);
            if (closeFoe && !closeFoe.isFlying) {
              this.fermixBehaviorLabel = closeFoe.telegraphTimer > 0 ? 'Intercepting Threat' : 'Flank Strike';
              this.fermixYaw = Math.atan2(
                closeFoe.pos.x - this.fermixPos.x,
                closeFoe.pos.z - this.fermixPos.z
              );
              this.fermix.root.rotation.y = this.fermixYaw;
              this.dragonTailWhipTimer = 0.58;
              this.dragonRoarAnimTimer = 0.5;
              const bondCdFactor = bondLvl >= 8 ? 0.78 : bondLvl >= 5 ? 0.88 : 1.0;
              this.dragonCompanionAttackCd =
                (this.dragonCommandMode === 'focus' ? 2.1 : this.dragonCommandMode === 'defend' ? 2.6 : 3.2) *
                bondCdFactor;
              this.audio.playHitImpact(true);
              const bondDmgBonus = bondLvl >= 8 ? 1.24 : bondLvl >= 5 ? 1.12 : bondLvl >= 3 ? 1.06 : 1.0;
              const clawDmg =
                (30 + this.progress.skills.dragonBond * 7) *
                (1 + upCombat.clawTail * 0.2) *
                bondDmgBonus *
                (this.dragonCommandMode === 'focus' ? 1.25 : 1.0);
              if (upCombat.clawTail >= 4 || bondLvl >= 5) {
                closeFoe.blockingTimer = 0;
              }
              this.damageEnemy(closeFoe, clawDmg, true, true, 'dragon');
              this.addDragonSynergy(bondLvl >= 8 ? 11 : 8);
              this.spawnShockwave(closeFoe.pos.x, closeFoe.pos.y + 0.3, closeFoe.pos.z, spActive.fireColor, 5.2);
            } else if ((bondLvl >= 3 || this.dragonCommandMode === 'hold' || this.dragonCommandMode === 'focus') && this.dragonFireCd <= 0) {
              const midFoe = focusedEnemy ?? this.findPriorityTarget(this.fermixPos, 28);
              if (midFoe && midFoe.pos.distanceTo(this.fermixPos) < 28) {
                this.fermixBehaviorLabel = 'Aerial Fire Support';
                this.dragonCompanionAttackCd = bondLvl >= 8 ? 3.2 : 4.1;
                this.issueDragonCommand('fire');
              }
            }
          }
          }
        }
      } else if (this.dragonCommandMode === 'patrol') {
        const ang = this.elapsed * 0.55;
        const tx = this.playerPos.x + Math.cos(ang) * 22;
        const tz = this.playerPos.z + Math.sin(ang) * 22;
        const ty = groundHeightAt(tx, tz) + 16 + Math.sin(this.elapsed * 1.6) * 2;
        this.fermixYaw = Math.atan2(tx - this.fermixPos.x, tz - this.fermixPos.z);
        this.fermixPos.x = THREE.MathUtils.damp(this.fermixPos.x, tx, 2.2, dt);
        this.fermixPos.z = THREE.MathUtils.damp(this.fermixPos.z, tz, 2.2, dt);
        this.fermixPos.y = THREE.MathUtils.damp(this.fermixPos.y, ty, 2.2, dt);
        this.fermix.root.position.copy(this.fermixPos);
        this.fermix.root.rotation.set(0, this.fermixYaw, -0.22);
      }

      if (this.dragonSummonAnimTimer <= 0 && this.dragonRecallAnimTimer <= 0) {
        if (this.dragonBondAnimTimer > 0) {
          this.dragonBondAnimTimer = Math.max(0, this.dragonBondAnimTimer - dt);
          const joy = Math.sin(this.elapsed * 10);
          this.fermix.leftWing.rotation.z = -0.78 + joy * 0.25;
          this.fermix.rightWing.rotation.z = 0.78 - joy * 0.25;
          this.fermix.tailGroup.rotation.y = Math.sin(this.elapsed * 7) * 0.38;
          this.fermix.jaw.rotation.x = 0.26;
        } else if (this.dragonTailWhipTimer > 0) {
          this.fermix.tailGroup.rotation.y = Math.sin(this.dragonTailWhipTimer * 18) * 0.95;
          this.fermix.leftWing.rotation.z = -0.72;
          this.fermix.rightWing.rotation.z = 0.72;
          this.fermix.jaw.rotation.x = 0.35;
        } else if (this.dragonRoarAnimTimer > 0) {
          this.fermix.leftWing.rotation.z = -0.95;
          this.fermix.rightWing.rotation.z = 0.95;
          this.fermix.jaw.rotation.x = 0.45;
        } else if (this.dragonCommandMode === 'patrol') {
          const flap = Math.sin(this.elapsed * 4.4) * 0.52;
          this.fermix.leftWing.rotation.z = -flap;
          this.fermix.rightWing.rotation.z = flap;
          this.fermix.jaw.rotation.x = 0.04;
        } else {
          // Gentle idle stretch every ~14 seconds
          const stretch = Math.sin(this.elapsed * 0.45) > 0.92 ? 0.3 : 0;
          this.fermix.leftWing.rotation.z = -0.35 - stretch + Math.sin(this.elapsed * 1.6) * 0.06;
          this.fermix.rightWing.rotation.z = 0.35 + stretch - Math.sin(this.elapsed * 1.6) * 0.06;
          this.fermix.tailGroup.rotation.y = Math.sin(this.elapsed * 1.4) * 0.15;
          this.fermix.jaw.rotation.x = 0.04;
        }
      }
    }

    for (const roost of this.wildDragonRoosts.values()) {
      if (!roost.rig.root.visible) continue;
      roost.rig.leftWing.rotation.z = -0.3 + Math.sin(this.elapsed * 1.5) * 0.08;
      roost.rig.rightWing.rotation.z = 0.3 - Math.sin(this.elapsed * 1.5) * 0.08;
    }

    const shieldMat = this.jacky.shieldDome.material as THREE.MeshBasicMaterial;
    if (this.dragonShieldTimer > 0) {
      shieldMat.color.setHex(0xf59e0b);
      shieldMat.opacity = 0.28 + Math.sin(this.elapsed * 7) * 0.07;
    } else if (this.shieldTimer > 0) {
      shieldMat.color.setHex(0x7dd3fc);
      shieldMat.opacity = 0.24 + Math.sin(this.elapsed * 6) * 0.06;
    } else {
      shieldMat.opacity = 0;
    }
    const blockAuraMat = this.jacky.blockAura.material as THREE.MeshBasicMaterial;
    if (this.parryWindowTimer > 0) {
      blockAuraMat.color.setHex(0x38bdf8);
      blockAuraMat.opacity = 0.68;
    } else if (this.isBlocking) {
      blockAuraMat.color.setHex(0x93c5fd);
      blockAuraMat.opacity = 0.4;
    } else {
      blockAuraMat.opacity = 0;
    }

    let nearFlame = false;
    for (const s of this.flameShrines.values()) {
      if (this.playerPos.distanceTo(s.pos) < 18) nearFlame = true;
    }
    const weapon = WEAPONS.find((w) => w.id === this.progress.customization.weaponId);
    if (weapon?.isAetherion) {
      this.jacky.runeMat.emissiveIntensity =
        this.resonanceTimer > 0 || nearFlame ? 3.8 + Math.sin(this.elapsed * 8) * 0.8 : 2.2;
    }

    // Regen & cooldown ticks
    const activeSetRegen = getActiveEquipmentSet(
      this.progress.customization.weaponId,
      this.progress.customization.armorId
    );
    const seraBonus = (this.progress.completedCompanionStages?.seraphina ?? 0) >= 3 ? 1.15 : 1.0;
    const momTier = this.getMomentumTier();
    if (!this.isSprintingOnFoot) {
      this.stamina = Math.min(
        this.maxStamina,
        this.stamina + (this.isBlocking ? 7 : 21) * momTier.staminaRegenMult * dt
      );
    }
    this.magic = Math.min(
      this.maxMagic,
      this.magic + 10 * (1 + (activeSetRegen ? activeSetRegen.magicRegenBonus : 0)) * seraBonus * dt
    );
    if (this.isHoldingHeavy && !this.isRidingDragon) {
      const heldSec = (performance.now() - this.heavyHoldStartTime) / 1000;
      this.chargedHeavyPct = Math.min(100, Math.round((heldSec / 1.0) * 100));
    }
    if (this.bufferedActionTimer > 0) {
      this.bufferedActionTimer = Math.max(0, this.bufferedActionTimer - dt);
      if (this.bufferedActionTimer <= 0) this.bufferedAction = null;
    }
    if (this.parryWindowTimer > 0) this.parryWindowTimer = Math.max(0, this.parryWindowTimer - dt);
    if (this.dodgeAttackTimer > 0) this.dodgeAttackTimer = Math.max(0, this.dodgeAttackTimer - dt);
    if (this.magicFlowTimer > 0) this.magicFlowTimer = Math.max(0, this.magicFlowTimer - dt);
    if (this.heavyFlowTimer > 0) this.heavyFlowTimer = Math.max(0, this.heavyFlowTimer - dt);
    if (this.dragonInterceptCooldown > 0) {
      this.dragonInterceptCooldown = Math.max(0, this.dragonInterceptCooldown - dt);
    }
    if (this.finisherBannerTimer > 0) {
      this.finisherBannerTimer = Math.max(0, this.finisherBannerTimer - dt);
      if (this.finisherBannerTimer <= 0) this.finisherBanner = null;
    }
    if (this.liveComboTimer > 0) {
      this.liveComboTimer = Math.max(0, this.liveComboTimer - dt);
      if (this.liveComboTimer <= 0) this.liveComboHits = 0;
    }
    if (this.momentumDecayDelay > 0) {
      this.momentumDecayDelay = Math.max(0, this.momentumDecayDelay - dt);
    } else if (this.momentum > 0) {
      this.momentum = Math.max(0, this.momentum - 7.5 * dt);
      if (this.momentum <= 1) this.varietyStreak = 0;
    }
    // Tick pooled 3D floating damage numbers (zero GC churn)
    for (let i = this.floatingDamages.length - 1; i >= 0; i--) {
      const fd = this.floatingDamages[i];
      fd.life += dt;
      fd.wy += 1.45 * dt;
      if (fd.life >= fd.maxLife) {
        this.floatingDamages.splice(i, 1);
      }
    }
    if (this.spellCastAnimTimer > 0) this.spellCastAnimTimer = Math.max(0, this.spellCastAnimTimer - dt);
    if (this.landingImpactTimer > 0) this.landingImpactTimer = Math.max(0, this.landingImpactTimer - dt);
    if (this.mountTransitionTimer > 0) this.mountTransitionTimer = Math.max(0, this.mountTransitionTimer - dt);
    if (this.lastTimingTimer > 0) {
      this.lastTimingTimer = Math.max(0, this.lastTimingTimer - dt);
      if (this.lastTimingTimer <= 0) {
        this.lastTimingLabel = null;
        this.lastTimingQuality = null;
      }
    }
    if (this.parryCounterTimer > 0) this.parryCounterTimer = Math.max(0, this.parryCounterTimer - dt);
    if (this.perfectDodgeWindowTimer > 0) this.perfectDodgeWindowTimer = Math.max(0, this.perfectDodgeWindowTimer - dt);
    if (this.dragonSummonCooldown > 0) this.dragonSummonCooldown = Math.max(0, this.dragonSummonCooldown - dt);
    if (this.dragonShieldTimer > 0) this.dragonShieldTimer = Math.max(0, this.dragonShieldTimer - dt);
    if (this.dragonShieldCd > 0) this.dragonShieldCd = Math.max(0, this.dragonShieldCd - dt);
    if (this.dragonSweepCd > 0) this.dragonSweepCd = Math.max(0, this.dragonSweepCd - dt);
    if (this.dragonRoarCd > 0) this.dragonRoarCd = Math.max(0, this.dragonRoarCd - dt);
    if (this.dragonAerialSupportCd > 0) this.dragonAerialSupportCd = Math.max(0, this.dragonAerialSupportCd - dt);
    if (this.dragonSkyWatchCd > 0) this.dragonSkyWatchCd = Math.max(0, this.dragonSkyWatchCd - dt);
    if (this.dragonFocusCd > 0) this.dragonFocusCd = Math.max(0, this.dragonFocusCd - dt);
    if (this.spellBladeInfusionTimer > 0) this.spellBladeInfusionTimer = Math.max(0, this.spellBladeInfusionTimer - dt);
    if (this.battlefieldDialogueTimer > 0) {
      this.battlefieldDialogueTimer = Math.max(0, this.battlefieldDialogueTimer - dt);
      if (this.battlefieldDialogueTimer <= 0) this.battlefieldDialogue = null;
    }
    if (this.skyWatchReportTimer > 0) {
      this.skyWatchReportTimer = Math.max(0, this.skyWatchReportTimer - dt);
      if (this.skyWatchReportTimer <= 0) this.skyWatchReport = null;
    }
    if (this.victoryCelebrationTimer > 0) {
      this.victoryCelebrationTimer = Math.max(0, this.victoryCelebrationTimer - dt);
      if (this.victoryCelebrationTimer <= 0) this.victoryCelebration = null;
    }
    if (this.dragonCompanionAttackCd > 0) this.dragonCompanionAttackCd = Math.max(0, this.dragonCompanionAttackCd - dt);
    if (this.summonCamPullTimer > 0) this.summonCamPullTimer = Math.max(0, this.summonCamPullTimer - dt);
    if (this.bossAdaptedHintTimer > 0) this.bossAdaptedHintTimer = Math.max(0, this.bossAdaptedHintTimer - dt);
    if (this.bossIntroTimer > 0) {
      this.bossIntroTimer = Math.max(0, this.bossIntroTimer - dt);
      if (this.bossIntroTimer <= 0) this.bossIntroState = null;
    }
    if (this.lastSpellTimer > 0) {
      this.lastSpellTimer = Math.max(0, this.lastSpellTimer - dt);
      if (this.lastSpellTimer <= 0) this.lastSpellSlot = -1;
    }
    if (this.combatCalloutTimer > 0) {
      this.combatCalloutTimer = Math.max(0, this.combatCalloutTimer - dt);
      if (this.combatCalloutTimer <= 0) this.combatCallout = null;
    }
    if (this.shieldTimer > 0) this.shieldTimer = Math.max(0, this.shieldTimer - dt);
    if (this.resonanceTimer > 0) this.resonanceTimer = Math.max(0, this.resonanceTimer - dt);
    if (this.attackTimer > 0) this.attackTimer = Math.max(0, this.attackTimer - dt);
    if (this.attackCooldown > 0) this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    if (this.dodgeTimer > 0) this.dodgeTimer = Math.max(0, this.dodgeTimer - dt);
    if (this.dodgeCooldown > 0) this.dodgeCooldown = Math.max(0, this.dodgeCooldown - dt);
    if (this.comboResetTimer > 0) {
      this.comboResetTimer -= dt;
      if (this.comboResetTimer <= 0) this.comboStep = 0;
    }
    for (let i = 0; i < 5; i++) {
      if (this.skillCooldowns[i] > 0) this.skillCooldowns[i] = Math.max(0, this.skillCooldowns[i] - dt);
    }
    if (this.dragonFireCd > 0) this.dragonFireCd = Math.max(0, this.dragonFireCd - dt);
    if (this.dragonPulseCd > 0) this.dragonPulseCd = Math.max(0, this.dragonPulseCd - dt);
    this.fermix.fireLight.intensity = THREE.MathUtils.damp(this.fermix.fireLight.intensity, 0, 8, dt);
  }

  private updateZevurikaCompanion(dt: number): void {
    const followsPlayer = this.progress.currentChapterIndex >= 4 && !this.isRidingDragon;
    this.zevurikaCompanion.root.visible = !this.isRidingDragon;
    if (!followsPlayer) {
      this.zevurikaCompanion.body.position.y = Math.sin(this.elapsed * 2) * 0.04;
      return;
    }

    const desiredX = this.playerPos.x - Math.cos(this.playerYaw) * 2.8;
    const desiredZ = this.playerPos.z + Math.sin(this.playerYaw) * 2.8;
    const dx = desiredX - this.zevurikaPos.x;
    const dz = desiredZ - this.zevurikaPos.z;
    const dist = Math.hypot(dx, dz);

    if (dist > 28) {
      this.zevurikaPos.set(desiredX, groundHeightAt(desiredX, desiredZ), desiredZ);
    } else if (dist > 1.4) {
      const sp = Math.min(11.5, dist * 3.2);
      this.zevurikaPos.x += (dx / dist) * sp * dt;
      this.zevurikaPos.z += (dz / dist) * sp * dt;
      this.zevurikaPos.y = groundHeightAt(this.zevurikaPos.x, this.zevurikaPos.z);
      this.zevurikaCompanion.root.rotation.y = Math.atan2(dx, dz);
      const s = Math.sin(this.elapsed * 10) * 0.5;
      this.zevurikaCompanion.leftLeg.rotation.x = s;
      this.zevurikaCompanion.rightLeg.rotation.x = -s;
    } else {
      this.zevurikaCompanion.leftLeg.rotation.x = 0;
      this.zevurikaCompanion.rightLeg.rotation.x = 0;
    }
    this.zevurikaCompanion.root.position.copy(this.zevurikaPos);

    if (this.zevurikaCooldown > 0) this.zevurikaCooldown -= dt;
    if (this.zevurikaCooldown <= 0) {
      let nearest: EnemyEntity | null = null;
      let bestDist = 20;
      for (const e of this.enemies) {
        if (!e.alive) continue;
        const d = e.pos.distanceTo(this.zevurikaPos);
        if (d < bestDist) {
          bestDist = d;
          nearest = e;
        }
      }
      if (nearest) {
        this.zevurikaCooldown = 2.4;
        const orb = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.28, 1),
          new THREE.MeshBasicMaterial({ color: 0x8be2ff })
        );
        orb.position.set(this.zevurikaPos.x, this.zevurikaPos.y + 1.8, this.zevurikaPos.z);
        this.scene.add(orb);
        const dir = _v1
          .set(nearest.pos.x - this.zevurikaPos.x, nearest.pos.y - this.zevurikaPos.y, nearest.pos.z - this.zevurikaPos.z)
          .normalize();
        this.projectiles.push({
          mesh: orb,
          vel: dir.clone().multiplyScalar(30),
          life: 1.5,
          damage: 18 * (1 + this.progress.skills.zevurikaLight * 0.18),
          fromPlayer: true,
          radius: 2.0,
        });
      }
    }
  }

  private updateEnemies(dt: number): boolean {
    let anyInCombat = false;
    let telegraphingEnemy: EnemyEntity | null = null;
    const armor = ARMORS.find((a) => a.id === this.progress.customization.armorId) ?? ARMORS[0];
    const armorImprintId = this.progress.armorEternalImprints?.[this.progress.customization.armorId];
    const armorImprintDef = armorImprintId
      ? ETERNAL_IMPRINTS.find((x) => x.id === armorImprintId)?.defenseBonus ?? 0
      : 0;
    const dmgReduction = Math.min(0.68, (armor.defense + armorImprintDef) * 0.011);
    const diff = DIFFICULTY_PROFILES[this.settings.combatDifficulty] ?? DIFFICULTY_PROFILES.normal;
    const diffMult = diff.enemyDamageMult;
    const upCombat = this.getDragonCombatUpgrades();
    const baseWardMult = this.dragonShieldTimer > 0 ? Math.max(0.28, 0.55 - upCombat.aegisWard * 0.08) : 1.0;
    const dragonShieldMult = this.infernoWingGuardTimer > 0 ? Math.min(baseWardMult, 0.42) : baseWardMult;
    const activeTargetPos = this.isRidingDragon ? this.fermixPos : this.playerPos;

    this.aiFrameCounter = (this.aiFrameCounter + 1) & 1;
    let flankSlotIndex = 0;
    let unblockableFound = false;
    const maxConcurrentMelee =
      this.settings.combatDifficulty === 'hard' || this.settings.combatDifficulty === 'legendary' ? 3 : 2;
    let activeMeleeAttackers = 0;
    for (const candidate of this.enemies) {
      if (candidate.alive && !candidate.isFlying && !candidate.isSiegeEngine && candidate.telegraphTimer > 0) {
        activeMeleeAttackers++;
      }
    }

    for (const e of this.enemies) {
      if (!e.alive) {
        if (!e.isBoss && !e.isTrialEnemy && e.respawnTimer > 0) {
          e.respawnTimer -= dt;
          if (e.respawnTimer <= 0) {
            e.alive = true;
            e.hp = e.maxHp;
            e.pos.copy(e.homePos);
            e.root.position.copy(e.pos);
            e.root.visible = true;
            e.recoilVelX = 0;
            e.recoilVelZ = 0;
            e.recoilTilt = 0;
            e.isUnblockable = false;
          }
        }
        continue;
      }

      // Stationary Siege Engines / Runestone Obelisks only flash on hit and pulse gently
      if (e.isSiegeEngine) {
        if (e.hitFlash > 0) {
          e.hitFlash -= dt;
          e.root.scale.setScalar(1 + Math.sin(e.hitFlash * 25) * 0.06);
        } else {
          e.root.scale.setScalar(1);
        }
        continue;
      }

      if ((e.dodgeCooldown ?? 0) > 0) e.dodgeCooldown = Math.max(0, (e.dodgeCooldown ?? 0) - dt);
      if ((e.adaptCooldown ?? 0) > 0) e.adaptCooldown = Math.max(0, (e.adaptCooldown ?? 0) - dt);
      if ((e.adaptedTimer ?? 0) > 0) {
        e.adaptedTimer = Math.max(0, (e.adaptedTimer ?? 0) - dt);
        if (e.adaptedTimer <= 0) e.adaptedAgainst = null;
      }
      if ((e.scorchBurnTimer ?? 0) > 0) e.scorchBurnTimer = Math.max(0, (e.scorchBurnTimer ?? 0) - dt);
      if ((e.antiAirCooldown ?? 0) > 0) e.antiAirCooldown = Math.max(0, (e.antiAirCooldown ?? 0) - dt);
      if ((e.formationBrokenTimer ?? 0) > 0) e.formationBrokenTimer = Math.max(0, (e.formationBrokenTimer ?? 0) - dt);
      if (e.enemyRole === 'commander' && !e.formationShiftDone && e.hp < e.maxHp * 0.5 && !e.isTrainingDummy) {
        e.formationShiftDone = true;
        this.setBattlefieldDialogue(e.name, 'Shift formation! Close the flanks and pressure the dragon rider!', '#f59e0b');
        this.spawnShockwave(e.pos.x, e.pos.y + 0.4, e.pos.z, 0xf59e0b, 10);
      }

      // Smoothly integrate & damp enemy hit recoil velocity and lean tilt
      if (!e.isFlying && ((Math.abs(e.recoilVelX ?? 0) > 0.08) || (Math.abs(e.recoilVelZ ?? 0) > 0.08))) {
        e.pos.x += (e.recoilVelX ?? 0) * dt;
        e.pos.z += (e.recoilVelZ ?? 0) * dt;
        e.pos.y = groundHeightAt(e.pos.x, e.pos.z);
        e.recoilVelX = THREE.MathUtils.damp(e.recoilVelX ?? 0, 0, 9.5, dt);
        e.recoilVelZ = THREE.MathUtils.damp(e.recoilVelZ ?? 0, 0, 9.5, dt);
      }
      if ((e.recoilTilt ?? 0) > 0.005) {
        e.recoilTilt = THREE.MathUtils.damp(e.recoilTilt ?? 0, 0, 10, dt);
        e.root.rotation.x = -(e.recoilTilt ?? 0);
      } else {
        e.root.rotation.x = 0;
      }

      const distToPlayer = e.pos.distanceTo(activeTargetPos);

      // Android Performance: Distance-based adaptive AI throttling for distant standard foes (>38m)
      if (!e.isBoss && distToPlayer > 38 && ((e.aiSkipParity ?? 0) !== this.aiFrameCounter)) {
        continue;
      }

      // Soft enemy-to-enemy separation so packs fan out cleanly without overlapping
      if (!e.isFlying && distToPlayer < 26) {
        for (const other of this.enemies) {
          if (other === e || !other.alive || other.isFlying || other.isSiegeEngine) continue;
          const ox = e.pos.x - other.pos.x;
          const oz = e.pos.z - other.pos.z;
          const oSq = ox * ox + oz * oz;
          const minSep = e.isBoss || other.isBoss ? 2.6 : 1.75;
          if (oSq > 0.001 && oSq < minSep * minSep) {
            const od = Math.sqrt(oSq);
            const push = (minSep - od) * Math.min(1, dt * 6);
            e.pos.x += (ox / od) * push;
            e.pos.z += (oz / od) * push;
          }
        }
      }

      // Active enemy sidestep dodge movement
      if ((e.dodgeTimer ?? 0) > 0) {
        e.dodgeTimer = Math.max(0, (e.dodgeTimer ?? 0) - dt);
        e.pos.x += (e.dodgeDirX ?? 0) * 14 * dt;
        e.pos.z += (e.dodgeDirZ ?? 0) * 14 * dt;
        e.pos.y = groundHeightAt(e.pos.x, e.pos.z);
        e.root.position.copy(e.pos);
        continue;
      }

      // Boss / heavy recovery vulnerability pause after major phase roar or big cleave
      if ((e.recoveryTimer ?? 0) > 0) {
        e.recoveryTimer = Math.max(0, (e.recoveryTimer ?? 0) - dt);
        e.root.position.copy(e.pos);
        continue;
      }

      if (e.stunTimer > 0) {
        e.stunTimer = Math.max(0, e.stunTimer - dt);
        e.telegraphTimer = 0;
        e.isUnblockable = false;
        e.hornTelegraph = 0;
        e.root.position.copy(e.pos);
        continue;
      }
      if (e.blockingTimer > 0) e.blockingTimer = Math.max(0, e.blockingTimer - dt);

      // Expansion VII: Enemy Commander Interruptible Reinforcement Horn at <60% HP!
      if (e.enemyRole === 'commander' && !e.hornCalled && e.hp < e.maxHp * 0.6 && distToPlayer < 45) {
        if ((e.hornTelegraph ?? 0) <= 0) {
          e.hornTelegraph = 2.6;
          const tactic = e.warFaction ? COMMANDER_TACTICS[e.warFaction] : COMMANDER_TACTICS.shield_wall;
          this.audio.playBossTelegraph();
          this.combatCallout = 'COMMANDER SOUNDING HORN — INTERRUPT!';
          this.combatCalloutTimer = 2.6;
          this.setBattlefieldDialogue(e.name, tactic.hornCallout, '#ef4444');
        } else {
          e.hornTelegraph = Math.max(0, (e.hornTelegraph ?? 0) - dt);
          telegraphingEnemy = e;
          if (e.hornTelegraph <= 0) {
            e.hornCalled = true;
            this.audio.playDragonRoar();
            this.spawnShockwave(e.pos.x, e.pos.y + 0.4, e.pos.z, 0xef4444, 12);
            // Spawn 2 reinforcement soldiers!
            for (let r = 0; r < 2; r++) {
              const rx = e.pos.x + (r === 0 ? -6 : 6);
              const rz = e.pos.z - 5;
              const ry = groundHeightAt(rx, rz);
              const rb = buildEnemyModel(this.textures, 'dark_knight');
              rb.root.position.set(rx, ry, rz);
              this.scene.add(rb.root);
              const re: EnemyEntity = {
                id: `war_reinf_${Date.now()}_${r}`,
                archetype: 'dark_knight',
                name: 'Vanguard Reinforcement',
                title: e.title,
                isBoss: false,
                isFlying: false,
                kingdom: e.kingdom,
                homePos: new THREE.Vector3(rx, ry, rz),
                pos: new THREE.Vector3(rx, ry, rz),
                yaw: 0,
                hp: 95,
                maxHp: 95,
                damage: 13,
                aggroRange: 55,
                attackRange: 3.3,
                attackCooldown: 1.5,
                stunTimer: 0,
                blockingTimer: 0,
                hitFlash: 0,
                alive: true,
                respawnTimer: 99999,
                rig: rb,
                root: rb.root,
                phase: 1,
                xpReward: 35,
                goldReward: 25,
                telegraphTimer: 0,
                isTrialEnemy: true,
                enemyRole: 'standard',
                warFaction: e.warFaction,
                aiSkipParity: r % 2,
              };
              this.enemies.push(re);
              this.trialEnemies.push(re);
            }
            this.showToast(`${e.name} summoned 2 Vanguard Reinforcements!`, 2.6);
          }
        }
      }

      // Automatic boss checkpoint + Cinematic Boss Intro Banner on first encounter
      if (e.isBoss && distToPlayer < e.aggroRange + 7) {
        if (!e.bossCheckpointSaved) {
          e.bossCheckpointSaved = true;
          this.callbacks.onBossCheckpoint(e.name);
        }
        if (!e.introShown) {
          e.introShown = true;
          this.bossIntroState = {
            name: e.name,
            title: e.title,
            subtitle: e.isFlying
              ? 'Apex Sky Adversary · Mount Fermix or Coordinate Aerial Fire'
              : `${KINGDOMS[e.kingdom]?.name ?? 'Eldoria'} Sovereign Encounter · 3-Phase Battle`,
            isAerial: e.isFlying,
          };
          this.bossIntroTimer = 3.6;
          this.audio.playBossTelegraph();
        }
      }

      if (e.isFlying) {
        const angle = this.elapsed * 0.45 + e.homePos.x * 0.02;
        if (distToPlayer < e.aggroRange + 8) {
          anyInCombat = true;
          const dx = activeTargetPos.x - e.pos.x;
          const dz = activeTargetPos.z - e.pos.z;
          const flat = Math.hypot(dx, dz);
          e.yaw = Math.atan2(dx, dz);
          e.root.rotation.y = e.yaw;

          // Circle-strafe in dogfights when close
          if (flat > 15) {
            e.pos.x += (dx / Math.max(0.1, flat)) * (13.2 * diff.aggressionMult) * dt;
            e.pos.z += (dz / Math.max(0.1, flat)) * (13.2 * diff.aggressionMult) * dt;
          } else {
            const strafe = Math.sin(this.elapsed * 1.1 + e.homePos.z) >= 0 ? 1 : -1;
            e.pos.x += Math.cos(e.yaw) * strafe * 8.5 * dt;
            e.pos.z -= Math.sin(e.yaw) * strafe * 8.5 * dt;
          }
          const targetY = Math.max(groundHeightAt(e.pos.x, e.pos.z) + 12, activeTargetPos.y + 3.5);
          e.pos.y = THREE.MathUtils.damp(e.pos.y, targetY, 2.5, dt);

          e.attackCooldown -= dt * diff.aggressionMult;
          if (e.attackCooldown <= 0.65 && e.attackCooldown > 0.42 && this.isRidingDragon) {
            this.aerialAttackWarning = `Incoming ${e.name} ${e.phase >= 3 ? 'Inferno Barrage' : 'Flame'} — Barrel Roll [R] or Evade!`;
            this.aerialWarningTimer = 1.2;
          }
          if (e.attackCooldown <= 0) {
            const phaseMult = e.phase === 3 ? 0.72 : e.phase === 2 ? 0.85 : 1.0;
            e.attackCooldown = (e.isBoss ? 2.1 : 2.8) * phaseMult;
            if (e.isBoss || this.isRidingDragon) this.audio.playBossTelegraph();
            const volley = e.isBoss && e.phase >= 3 ? 3 : 1;
            for (let v = 0; v < volley; v++) {
              const fireOrb = new THREE.Mesh(
                new THREE.SphereGeometry(0.68, 8, 8),
                new THREE.MeshBasicMaterial({ color: e.phase >= 3 ? 0xef4444 : 0xff451a })
              );
              fireOrb.position.copy(e.pos);
              this.scene.add(fireOrb);
              const dir = _v1.subVectors(activeTargetPos, e.pos).normalize();
              const spread = (v - (volley - 1) / 2) * 0.16;
              const vel = dir.clone().multiplyScalar(30 + (e.phase >= 2 ? 4 : 0));
              vel.x += Math.cos(e.yaw) * spread * 14;
              vel.z -= Math.sin(e.yaw) * spread * 14;
              this.projectiles.push({
                mesh: fireOrb,
                vel,
                life: 2.3,
                damage: e.damage * diffMult,
                fromPlayer: false,
                radius: 2.2,
              });
            }
          }
        } else {
          const targetX = e.homePos.x + Math.cos(angle) * 26;
          const targetZ = e.homePos.z + Math.sin(angle) * 26;
          e.yaw = Math.atan2(targetX - e.pos.x, targetZ - e.pos.z);
          e.root.rotation.y = e.yaw;
          e.pos.x = THREE.MathUtils.damp(e.pos.x, targetX, 2, dt);
          e.pos.z = THREE.MathUtils.damp(e.pos.z, targetZ, 2, dt);
          e.pos.y = groundHeightAt(e.pos.x, e.pos.z) + 20 + Math.sin(this.elapsed * 2) * 2.5;
        }

        if (e.dragonRig) {
          const wing = Math.sin(this.elapsed * 4.8) * 0.52;
          e.dragonRig.leftWing.rotation.z = -wing;
          e.dragonRig.rightWing.rotation.z = wing;
        }
        e.root.position.copy(e.pos);
        continue;
      }

      if (distToPlayer < e.aggroRange) {
        anyInCombat = true;
        const isRangedCaster =
          e.archetype === 'magical_guardian' || e.archetype === 'masked_rider';
        const isHeavyBruiser =
          e.archetype === 'giant_warrior' || e.archetype === 'dark_knight';

        const dx = this.playerPos.x - e.pos.x;
        const dz = this.playerPos.z - e.pos.z;
        const flatDist = Math.hypot(dx, dz);
        e.yaw = Math.atan2(dx, dz);
        e.root.rotation.y = e.yaw;

        // Anti-Air / Anti-Dragon Tactical Response when player rides Fermix overhead!
        if (
          this.isRidingDragon &&
          distToPlayer < 42 &&
          (e.antiAirCooldown ?? 0) <= 0 &&
          (e.isBoss || isRangedCaster || isHeavyBruiser)
        ) {
          e.antiAirCooldown = (e.isBoss ? 2.6 : 4.2) / diff.antiAirRateMult;
          this.audio.playBossTelegraph();
          this.aerialAttackWarning = `Anti-Air Volley from ${e.name} — Barrel Roll [R] or Bank!`;
          this.aerialWarningTimer = 1.25;
          const spear = new THREE.Mesh(
            new THREE.ConeGeometry(0.32, 1.8, 6),
            new THREE.MeshBasicMaterial({ color: e.isBoss ? 0xf97316 : 0xc084fc })
          );
          spear.position.set(e.pos.x, e.pos.y + 2.4, e.pos.z);
          this.scene.add(spear);
          const aaDir = _v1.subVectors(this.fermixPos, spear.position).normalize();
          this.projectiles.push({
            mesh: spear,
            vel: aaDir.clone().multiplyScalar(32),
            life: 2.2,
            damage: e.damage * diffMult * 0.9,
            fromPlayer: false,
            radius: 2.1,
            isAntiAir: true,
          });
        }

        // Dynamic tactical guarding on elites/bosses scaled by difficulty
        if (
          (isHeavyBruiser || e.isBoss) &&
          e.telegraphTimer <= 0 &&
          e.blockingTimer <= 0 &&
          Math.random() < diff.blockChance * 0.014
        ) {
          e.blockingTimer = 1.8;
        }

        // Telegraphed Heavy / Unblockable Strike Execution (Bosses + Heavy Warriors)
        if ((e.isBoss || isHeavyBruiser) && e.telegraphTimer > 0) {
          e.telegraphTimer -= dt;
          telegraphingEnemy = e;
          if (e.isUnblockable && flatDist < 18) unblockableFound = true;
          if (e.rig) e.rig.rightArm.rotation.x = -2.45;
          if (e.telegraphTimer <= 0) {
            const wasUnblockable = Boolean(e.isUnblockable);
            e.isUnblockable = false;
            const phaseSpeed = e.phase === 3 ? 0.74 : e.phase === 2 ? 0.88 : 1.0;
            e.attackCooldown = ((e.isBoss ? 2.1 : 2.4) * phaseSpeed) / diff.aggressionMult;
            // Brief natural recovery window after heavy slam so player can punish cleanly
            e.recoveryTimer = e.isBoss ? (e.phase === 3 ? 0.32 : 0.44) : 0.36;
            if (e.rig) e.rig.rightArm.rotation.x = 0.6;
            this.spawnShockwave(
              e.pos.x,
              e.pos.y + 0.3,
              e.pos.z,
              wasUnblockable || e.phase === 3 ? 0xef4444 : 0xf97316,
              e.isBoss ? 6.8 : 4.8
            );
            if (flatDist <= e.attackRange + (e.isBoss ? 2.2 : 1.3)) {
              if (this.dodgeTimer > 0 || this.dragonBarrelRollTimer > 0) {
                this.triggerPerfectDodge();
              } else {
                const phaseDmg = e.phase === 3 ? 1.4 : e.phase === 2 ? 1.2 : 1.05;
                let incoming = e.damage * diffMult * phaseDmg * (1 - dmgReduction);
                let parriedCleanly = false;
                if (wasUnblockable && this.isBlocking) {
                  // Unblockable crimson strike shatters guard — player must dodge!
                  this.isBlocking = false;
                  this.parryWindowTimer = 0;
                  this.stamina = Math.max(0, this.stamina - 16);
                  incoming *= 0.8;
                  this.combatCallout = 'UNBLOCKABLE — GUARD BROKEN! DODGE!';
                  this.combatCalloutTimer = 1.8;
                  this.setTimingFeedback('UNBLOCKABLE — DODGE!', 'warn', 1.7);
                  this.showToast(`${e.name}’s crimson Unblockable Strike broke your guard — Dodge instead!`, 2.2);
                } else if (this.parryWindowTimer > 0) {
                  // TRUE TIMED PERFECT PARRY!
                  parriedCleanly = true;
                  incoming = 0;
                  this.parryWindowTimer = 0;
                  e.stunTimer = e.isBoss ? 1.45 : 1.9;
                  this.parryCounterTimer = 2.8;
                  this.stamina = Math.min(this.maxStamina, this.stamina + 18);
                  const styleP = this.getActiveStyleBonuses();
                  this.addDragonSynergy(Math.round(18 * styleP.synergyGainMult));
                  this.addMomentum(22, 'perfect_parry');
                  this.callbacks.onCombatRecordEvent?.('perfect_parry');
                  if (this.activeTrainingState?.def.id === 'drill_parry') {
                    this.advanceTrainingDrill(1);
                  }
                  this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0x38bdf8, 6.2);
                  this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.4, this.playerPos.z, 0xfef08a, 16);
                  this.audio.playStaggerBell();
                  this.combatCallout = 'PERFECT PARRY — RIPOSTE READY!';
                  this.combatCalloutTimer = 2.1;
                  this.setTimingFeedback('PERFECT PARRY!', 'perfect', 1.9);
                  this.triggerHaptic([16, 26]);
                } else if (this.isBlocking) {
                  // STANDARD GUARD scaled by Armor Guard Stability & Heavy Vanguard Style
                  const styleG = this.getActiveStyleBonuses();
                  const armorG = this.getActiveArmorAttrs();
                  const guardFactor = Math.max(0.45, 1 / styleG.guardStabilityMult - armorG.guardStabilityPct / 180);
                  incoming *= 0.24 * Math.min(1.0, guardFactor + 0.2);
                  this.stamina = Math.max(0, this.stamina - Math.round(12 * guardFactor));
                  this.setTimingFeedback('GUARDED', 'good', 1.2);
                  this.triggerHaptic(18);
                }
                if (!parriedCleanly) {
                  // Autonomous Fermix Protective Guardian Intercept when Jacky is endangered!
                  const styleI = this.getActiveStyleBonuses();
                  if (
                    !this.isRidingDragon &&
                    this.dragonInterceptCooldown <= 0 &&
                    (this.hp < this.maxHp * 0.38 || wasUnblockable) &&
                    this.fermixPos.distanceTo(this.playerPos) <= 28
                  ) {
                    this.dragonInterceptCooldown = styleI.id === 'dragon_guardian' ? 11 : 17;
                    this.dragonShieldTimer = Math.max(this.dragonShieldTimer, styleI.id === 'dragon_guardian' ? 6.0 : 4.2);
                    e.stunTimer = Math.max(e.stunTimer, 1.5);
                    incoming *= 0.35;
                    this.dragonRoarAnimTimer = 0.8;
                    this.audio.playDragonRoar();
                    this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.4, this.playerPos.z, 0xf97316, 8.5);
                    this.combatCallout = `${this.getActiveDragonSpecies().name.toUpperCase()} GUARDIAN INTERCEPT!`;
                    this.combatCalloutTimer = 2.0;
                    this.showToast(`${this.getActiveDragonSpecies().name} intercepted the blow and shielded you!`, 2.2);
                  }
                  if (this.shieldTimer > 0) incoming *= 0.35;
                  incoming *= dragonShieldMult;
                  if (this.isRidingDragon) incoming *= 0.4;
                  this.hp = Math.max(this.activeTrainingState ? 15 : 0, this.hp - incoming);
                  if (!this.isBlocking) {
                    this.momentum = Math.max(0, this.momentum - 16);
                  }
                  this.screenShake = 0.3;
                  this.triggerHaptic(45);
                  this.audio.playHitImpact(true);
                  if (this.hp <= 0 && !this.activeTrainingState) {
                    this.hp = this.maxHp;
                    this.showToast('You fell in battle — revived at Briar Glen hearth', 4.0);
                    this.fastTravelTo(-18, 112, 'Briar Glen');
                    this.callbacks.onPlayerDefeated();
                  }
                }
              }
            }
          }
        } else if (isRangedCaster && !this.isRidingDragon) {
          // Tactical Ranged / Spellcaster: retreats when wounded, keeps 11-18m spacing, reacts to Dragon Fire, casts bolts
          const idealDist = e.hp < e.maxHp * 0.35 ? 19 : 14;
          const burningEvade = (e.scorchBurnTimer ?? 0) > 4.5 ? 1.35 : 1.0;
          if (flatDist < (e.hp < e.maxHp * 0.35 ? 13 : 9.5)) {
            e.pos.x -= (dx / Math.max(0.1, flatDist)) * 5.6 * burningEvade * dt;
            e.pos.z -= (dz / Math.max(0.1, flatDist)) * 5.6 * burningEvade * dt;
          } else if (flatDist > idealDist + 4) {
            e.pos.x += (dx / Math.max(0.1, flatDist)) * 5.4 * dt;
            e.pos.z += (dz / Math.max(0.1, flatDist)) * 5.4 * dt;
          } else {
            const strafeDir = (flankSlotIndex % 2 === 0 ? 1 : -1) * Math.sin(this.elapsed * 0.9 + flankSlotIndex);
            e.pos.x += Math.cos(e.yaw) * strafeDir * 4.2 * burningEvade * dt;
            e.pos.z -= Math.sin(e.yaw) * strafeDir * 4.2 * burningEvade * dt;
          }
          const eBound = WORLD_HALF_SIZE - 18;
          e.pos.x = THREE.MathUtils.clamp(e.pos.x, -eBound, eBound);
          e.pos.z = THREE.MathUtils.clamp(e.pos.z, -eBound, eBound);
          e.pos.y = groundHeightAt(e.pos.x, e.pos.z);
          e.attackCooldown -= dt * diff.aggressionMult;
          if (e.attackCooldown <= 0) {
            e.attackCooldown = 2.6 / diff.aggressionMult;
            const bolt = new THREE.Mesh(
              new THREE.SphereGeometry(0.36, 8, 8),
              new THREE.MeshBasicMaterial({ color: 0xa855f7 })
            );
            bolt.position.set(e.pos.x, e.pos.y + 1.8, e.pos.z);
            this.scene.add(bolt);
            const bDir = _v1.subVectors(activeTargetPos, bolt.position).normalize();
            this.projectiles.push({
              mesh: bolt,
              vel: bDir.clone().multiplyScalar(22),
              life: 2.1,
              damage: e.damage * diffMult * 0.82,
              fromPlayer: false,
              radius: 1.35,
            });
          }
        } else if (flatDist > e.attackRange) {
          // Expansion X: Tactical Commander Orders & Wounded Retreat / Ally Protection
          if (e.enemyRole === 'commander' && !e.isTrainingDummy) {
            e.lastOrderTimer = Math.max(0, (e.lastOrderTimer ?? 9) - dt);
            if ((e.lastOrderTimer ?? 0) <= 0) {
              e.lastOrderTimer = 14;
              const orderRoll = Math.floor(this.elapsed) % 3;
              const orderLine =
                orderRoll === 0
                  ? 'Shields forward — protect our archers!'
                  : orderRoll === 1
                  ? 'Flank the flame-bearer from both sides!'
                  : 'Press the attack while their guard drops!';
              this.setBattlefieldDialogue(e.name, orderLine, '#f59e0b');
            }
          }
          // Coordinated Group Flanking Slots — spread foes around Jacky & respect world bounds
          const slotAngle = (flankSlotIndex * 1.15) % (Math.PI * 2);
          const flankRadius = e.isBoss ? 0 : Math.min(3.2, flatDist * 0.35);
          const goalX = this.playerPos.x + Math.cos(slotAngle) * flankRadius;
          const goalZ = this.playerPos.z + Math.sin(slotAngle) * flankRadius;
          const gdx = goalX - e.pos.x;
          const gdz = goalZ - e.pos.z;
          const gDist = Math.hypot(gdx, gdz);
          const modSpeedMult =
            e.isBoss && (e.rematchModifiers ?? this.activeRematchModifiers).includes('mod_relentless')
              ? 1.2
              : 1.0;
          const speed =
            (e.isBoss ? 7.2 + (e.phase - 1) * 0.7 : 5.7) * (0.9 + diff.aggressionMult * 0.12) * modSpeedMult;
          e.pos.x += (gdx / Math.max(0.01, gDist)) * speed * dt;
          e.pos.z += (gdz / Math.max(0.01, gDist)) * speed * dt;
          const eBound = WORLD_HALF_SIZE - 18;
          e.pos.x = THREE.MathUtils.clamp(e.pos.x, -eBound, eBound);
          e.pos.z = THREE.MathUtils.clamp(e.pos.z, -eBound, eBound);
          e.pos.y = groundHeightAt(e.pos.x, e.pos.z);
          if (e.rig) {
            const stride = Math.sin(this.elapsed * 8) * 0.52;
            e.rig.leftLeg.rotation.x = stride;
            e.rig.rightLeg.rotation.x = -stride;
          }
        } else {
          const modAggroMult =
            e.isBoss && (e.rematchModifiers ?? this.activeRematchModifiers).includes('mod_relentless')
              ? 1.24
              : 1.0;
          e.attackCooldown -= dt * diff.aggressionMult * modAggroMult;
          if (e.attackCooldown <= 0) {
            // Fair pack pacing: non-bosses yield briefly if max concurrent attackers are already swinging
            if (!e.isBoss && activeMeleeAttackers >= maxConcurrentMelee) {
              e.attackCooldown = 0.42;
            } else if (e.isBoss || isHeavyBruiser) {
              activeMeleeAttackers++;
              e.isUnblockable =
                e.isBoss && (e.phase === 3 || (e.phase === 2 && Math.random() < 0.42));
              e.telegraphTimer =
                (e.isUnblockable ? 0.78 : e.isBoss ? 0.64 : 0.56) * diff.telegraphDurationMult;
              telegraphingEnemy = e;
              if (e.isUnblockable) {
                unblockableFound = true;
                this.setTimingFeedback('UNBLOCKABLE — DODGE!', 'warn', 1.2);
              }
              this.audio.playBossTelegraph();
            } else {
              activeMeleeAttackers++;
              e.attackCooldown = 1.9 / diff.aggressionMult;
              if (e.rig) e.rig.rightArm.rotation.x = -1.6;
              if (this.dodgeTimer > 0 || this.dragonBarrelRollTimer > 0) {
                this.triggerPerfectDodge();
              } else {
                const modIncomingMult =
                  e.isBoss && (e.rematchModifiers ?? this.activeRematchModifiers).includes('mod_fragile_edge')
                    ? 1.5
                    : 1.0;
                let incoming = e.damage * diffMult * modIncomingMult * (1 - dmgReduction);
                let parriedCleanly = false;
                if (this.parryWindowTimer > 0) {
                  // TRUE TIMED PERFECT PARRY
                  parriedCleanly = true;
                  incoming = 0;
                  this.parryWindowTimer = 0;
                  e.stunTimer = 1.65;
                  this.parryCounterTimer = 2.6;
                  this.cameraFovPunch = 4.8;
                  this.stamina = Math.min(this.maxStamina, this.stamina + 14);
                  this.addDragonSynergy(Math.round(14 * this.getActiveStyleBonuses().synergyGainMult));
                  this.addMomentum(20, 'perfect_parry');
                  this.callbacks.onCombatRecordEvent?.('perfect_parry');
                  if (this.activeTrainingState?.def.id === 'drill_parry') {
                    this.advanceTrainingDrill(1);
                  }
                  this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0x38bdf8, 5.2);
                  this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.3, this.playerPos.z, 0xfef08a, 12);
                  this.audio.playStaggerBell();
                  this.combatCallout = 'PERFECT PARRY! COUNTER READY';
                  this.combatCalloutTimer = 2.0;
                  this.setTimingFeedback('PERFECT PARRY!', 'perfect', 1.8);
                  this.triggerHaptic(20);
                } else if (this.isBlocking) {
                  // STANDARD GUARD
                  const styleG2 = this.getActiveStyleBonuses();
                  const armorG2 = this.getActiveArmorAttrs();
                  const gFactor = Math.max(0.45, 1 / styleG2.guardStabilityMult - armorG2.guardStabilityPct / 180);
                  incoming *= 0.22 * Math.min(1.0, gFactor + 0.2);
                  this.stamina = Math.max(0, this.stamina - Math.round(9 * gFactor));
                  this.setTimingFeedback('GUARDED', 'good', 1.1);
                  this.triggerHaptic(12);
                }
                if (!parriedCleanly) {
                  if (this.shieldTimer > 0) incoming *= 0.35;
                  incoming *= dragonShieldMult;
                  if (this.isRidingDragon) incoming *= 0.4;
                  this.hp = Math.max(this.activeTrainingState ? 15 : 0, this.hp - incoming);
                  if (!this.isBlocking) {
                    this.momentum = Math.max(0, this.momentum - 12);
                  }
                  this.screenShake = 0.2;
                  this.triggerHaptic(30);
                  this.audio.playHitImpact(false);
                  if (this.hp <= 0 && !this.activeTrainingState) {
                    this.hp = this.maxHp;
                    this.showToast('You fell in battle — revived at Briar Glen hearth', 4.0);
                    this.fastTravelTo(-18, 112, 'Briar Glen');
                    this.callbacks.onPlayerDefeated();
                  }
                }
              }
            }
          }
        }

        // Boss Ranged Phase Volleys (Phase I: single bolt; Phase II: dual; Phase III: triple fan!)
        if (e.isBoss && e.telegraphTimer <= 0 && flatDist > 7 && flatDist < 26 && e.attackCooldown <= 0) {
          e.attackCooldown = (e.phase === 3 ? 2.0 : 2.5) / diff.aggressionMult;
          this.audio.playBossTelegraph();
          const count = e.phase === 3 ? 3 : e.phase === 2 ? 2 : 1;
          for (let b = 0; b < count; b++) {
            const bolt = new THREE.Mesh(
              new THREE.SphereGeometry(0.46, 8, 8),
              new THREE.MeshBasicMaterial({
                color: e.phase === 3 ? 0xef4444 : e.id === 'boss_vaelthar' ? 0xff5a26 : 0xa855f7,
              })
            );
            bolt.position.set(e.pos.x, e.pos.y + 2.2, e.pos.z);
            this.scene.add(bolt);
            const dir = _v1.subVectors(activeTargetPos, bolt.position).normalize();
            const spread = (b - (count - 1) / 2) * 0.2;
            const vel = dir.clone().multiplyScalar(23 + e.phase * 2);
            vel.x += Math.cos(e.yaw) * spread * 12;
            vel.z -= Math.sin(e.yaw) * spread * 12;
            this.projectiles.push({
              mesh: bolt,
              vel,
              life: 2.1,
              damage: e.damage * diffMult * 0.82,
              fromPlayer: false,
              radius: 1.5,
            });
          }
        }
        flankSlotIndex++;
      } else if (e.pos.distanceTo(e.homePos) > 1.5) {
        e.telegraphTimer = 0;
        _v1.subVectors(e.homePos, e.pos).normalize();
        e.pos.addScaledVector(_v1, 3.2 * dt);
        e.pos.y = groundHeightAt(e.pos.x, e.pos.z);
      }

      if (e.rig && e.telegraphTimer <= 0) {
        e.rig.rightArm.rotation.x = THREE.MathUtils.damp(e.rig.rightArm.rotation.x, 0, 5, dt);
      }
      if (e.hitFlash > 0) {
        e.hitFlash -= dt;
        e.root.scale.setScalar(1 + Math.sin(e.hitFlash * 25) * 0.08);
      } else {
        e.root.scale.setScalar(1);
      }
      e.root.position.copy(e.pos);
    }

    // Update Heavy / Boss Warning Telegraph Ring (Crimson = Unblockable, Gold = Parryable Heavy)
    this.unblockableWarningActive = unblockableFound;
    if (telegraphingEnemy) {
      this.bossTelegraphRing.visible = true;
      (this.bossTelegraphRing.material as THREE.MeshBasicMaterial).color.setHex(
        telegraphingEnemy.isUnblockable ? 0xef4444 : 0xf59e0b
      );
      this.bossTelegraphRing.position.set(
        telegraphingEnemy.pos.x,
        telegraphingEnemy.pos.y + 0.22,
        telegraphingEnemy.pos.z
      );
      const pulse = (telegraphingEnemy.isBoss ? 1.0 : 0.72) + Math.sin(this.elapsed * 22) * 0.2;
      this.bossTelegraphRing.scale.setScalar(pulse);
    } else {
      this.bossTelegraphRing.visible = false;
    }

    // Update 3D Target Lock-On Reticle ring
    const locked = this.enemies.find((e) => e.id === this.lockedEnemyId && e.alive);
    if (locked && locked.pos.distanceTo(activeTargetPos) < 42) {
      this.lockOnRing.visible = true;
      this.lockOnRing.position.set(locked.pos.x, locked.pos.y + 0.15, locked.pos.z);
      this.lockOnRing.rotation.z = this.elapsed * 2.5;
    } else {
      this.lockedEnemyId = null;
      this.lockOnRing.visible = false;
    }

    return anyInCombat;
  }

  private updateProjectilesAndParticles(dt: number): void {
    const activeTargetPos = this.isRidingDragon ? this.fermixPos : this.playerPos;
    const upCombat = this.getDragonCombatUpgrades();
    const baseProjWard = this.dragonShieldTimer > 0 ? Math.max(0.28, 0.55 - upCombat.aegisWard * 0.08) : 1.0;
    const dragonShieldMult = this.infernoWingGuardTimer > 0 ? Math.min(baseProjWard, 0.42) : baseProjWard;

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;

      // Smooth gentle homing/tracking on player magic & Fermix combo assist projectiles
      if (p.fromPlayer && p.targetId && (p.homingStrength ?? 0) > 0) {
        const tgt = this.enemies.find((e) => e.id === p.targetId && e.alive);
        if (tgt) {
          const speed = p.vel.length();
          if (speed > 0.1) {
            _v1
              .set(tgt.pos.x - p.mesh.position.x, tgt.pos.y + 1.2 - p.mesh.position.y, tgt.pos.z - p.mesh.position.z)
              .normalize()
              .multiplyScalar(speed);
            const blend = Math.min(1, dt * (p.homingStrength ?? 5));
            p.vel.lerp(_v1, blend);
          }
        }
      }

      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.z += dt * 8;

      let remove = p.life <= 0;
      if (p.fromPlayer) {
        this.triggerHazardsNear(p.mesh.position, Math.max(1.4, p.radius * 0.5));
        for (const e of this.enemies) {
          if (!e.alive) continue;
          if (e.pos.distanceTo(p.mesh.position) <= p.radius + (e.isFlying ? 3.5 : 1.6)) {
            this.damageEnemy(
              e,
              p.damage,
              true,
              Boolean(p.stuns),
              p.isDragonFire ? 'dragon' : 'magic'
            );
            remove = true;
            break;
          }
        }
        // Dragonfire hitting the ground creates glowing fire scorch illumination!
        const gy = groundHeightAt(p.mesh.position.x, p.mesh.position.z);
        if (p.isDragonFire && p.mesh.position.y <= gy + 0.65) {
          remove = true;
        }
      } else if (activeTargetPos.distanceTo(p.mesh.position) < p.radius + 1.4) {
        if (this.dodgeTimer > 0 || this.dragonBarrelRollTimer > 0) {
          this.triggerPerfectDodge();
          remove = true;
        } else if (this.parryWindowTimer > 0) {
          // Timed Spell Parry: completely negates incoming projectile & restores synergy!
          this.parryWindowTimer = 0;
          this.parryCounterTimer = 2.4;
          this.addDragonSynergy(12);
          this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.4, this.playerPos.z, 0x38bdf8, 12);
          this.audio.playStaggerBell();
          this.setTimingFeedback('SPELL PARRIED!', 'perfect', 1.6);
          remove = true;
        } else {
          let dmg = p.damage;
          if (this.isBlocking) {
            dmg *= 0.24;
            this.stamina = Math.max(0, this.stamina - 8);
            this.setTimingFeedback('GUARDED', 'good', 1.1);
          }
          if (this.shieldTimer > 0) dmg *= 0.35;
          dmg *= dragonShieldMult;
          this.hp = Math.max(1, this.hp - dmg);
          this.screenShake = 0.22;
          remove = true;
        }
      }

      // Continuous volumetric ember & smoke trail behind large dragon fireballs
      if (p.radius >= 3.6 && this.settings.effectsQuality !== 'low' && Math.random() < 0.45) {
        this.spawnBurst(
          p.mesh.position.x,
          p.mesh.position.y,
          p.mesh.position.z,
          Math.random() < 0.65 ? 0xff942e : 0x262228,
          1
        );
      }

      if (remove) {
        if ((p.radius >= 3.6 || p.isDragonFire) && this.settings.effectsQuality !== 'low') {
          this.spawnBurst(p.mesh.position.x, p.mesh.position.y, p.mesh.position.z, 0xff7b29, 8);
          this.spawnShockwave(
            p.mesh.position.x,
            Math.max(groundHeightAt(p.mesh.position.x, p.mesh.position.z) + 0.25, p.mesh.position.y),
            p.mesh.position.z,
            0xff9436,
            7.2
          );
          if (p.isDragonFire) {
            this.spawnFireScorch(
              p.mesh.position.x,
              p.mesh.position.z,
              this.getActiveDragonSpecies().fireColor,
              5.4 + upCombat.flameBreath * 0.9
            );
          }
        }
        this.scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        (p.mesh.material as THREE.Material).dispose();
        this.projectiles.splice(i, 1);
      }
    }

    // Update Interactive Combat Hazards (gentle crystal glow spin + respawn timer)
    for (const h of this.combatHazards) {
      if (!h.active) {
        h.respawnTimer -= dt;
        if (h.respawnTimer <= 0) {
          h.active = true;
          h.group.visible = true;
        }
      } else if (h.kind === 'aether_crystal') {
        h.group.rotation.y += dt * 0.9;
      }
    }

    // Fade & cleanly dispose Dragon Fire Scorch ground glows & dynamic lights
    for (let i = this.fireScorches.length - 1; i >= 0; i--) {
      const sc = this.fireScorches[i];
      sc.life -= dt;
      const ratio = Math.max(0, sc.life / sc.maxLife);
      (sc.mesh.material as THREE.MeshBasicMaterial).opacity = ratio * 0.56;
      if (sc.light) {
        sc.light.intensity = ratio * (3.2 + Math.sin(this.elapsed * 16 + i) * 0.7);
      }
      if (sc.life <= 0) {
        this.scene.remove(sc.mesh);
        sc.mesh.geometry.dispose();
        (sc.mesh.material as THREE.Material).dispose();
        if (sc.light) this.scene.remove(sc.light);
        this.fireScorches.splice(i, 1);
      }
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life -= dt;
      const progress = 1 - Math.max(0, sw.life / sw.maxLife);
      const scale = 0.6 + progress * sw.maxScale;
      sw.mesh.scale.setScalar(scale);
      (sw.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - progress) * 0.78;
      if (sw.life <= 0) {
        this.scene.remove(sw.mesh);
        sw.mesh.geometry.dispose();
        (sw.mesh.material as THREE.Material).dispose();
        this.shockwaves.splice(i, 1);
      }
    }

    for (let i = 0; i < this.particlePool.length; i++) {
      const pt = this.particlePool[i];
      if (!pt.active) continue;
      pt.life -= dt;
      pt.mesh.position.addScaledVector(pt.vel, dt);
      pt.vel.y -= 9.5 * dt;
      const alpha = Math.max(0, pt.life / pt.maxLife);
      pt.mat.opacity = alpha;
      pt.mesh.scale.setScalar(Math.max(0.05, alpha));
      if (pt.life <= 0) {
        pt.active = false;
        pt.mesh.visible = false;
      }
    }
  }

  private updateLivingWorld(dt: number, kingdom: KingdomId): { timeLabel: string; weatherLabel: string } {
    if (this.settings.timeOfDayMode === 'dynamic') {
      this.timeOfDay = (this.timeOfDay + dt * 0.004) % 1;
    } else if (this.settings.timeOfDayMode === 'dawn') this.timeOfDay = 0.24;
    else if (this.settings.timeOfDayMode === 'day') this.timeOfDay = 0.45;
    else if (this.settings.timeOfDayMode === 'dusk') this.timeOfDay = 0.72;
    else this.timeOfDay = 0.94;

    const sunAngle = this.timeOfDay * Math.PI * 2 - Math.PI / 2;
    const sunElev = Math.sin(sunAngle);
    const dayFactor = THREE.MathUtils.clamp((sunElev + 0.25) / 1.15, 0.14, 1.0);

    this.sunLight.position.set(
      this.playerPos.x + Math.cos(sunAngle) * 75,
      Math.max(18, sunElev * 95),
      this.playerPos.z + 45
    );
    this.sunLight.target.position.copy(this.playerPos);
    this.sunLight.intensity = 0.45 + dayFactor * 1.55;

    const kInfo = KINGDOMS[kingdom];
    _colorA.setHex(kInfo.fogColor);
    _colorB.setHex(0x0f1424);
    _colorA.lerp(_colorB, 1 - dayFactor);
    if (this.isDiving) {
      _colorA.lerp(_colorB.setHex(0x0c4a5e), 0.72);
    } else if (this.isSwimming) {
      _colorA.lerp(_colorB.setHex(0x1f6e78), 0.35);
    }
    this.fog.color.lerp(_colorA, Math.min(1, dt * 1.8));
    (this.scene.background as THREE.Color).copy(this.fog.color);
    this.hemiLight.intensity = 0.32 + dayFactor * 0.58;

    // Update Atmospheric Sky Dome Shader, Water Reflections, Magma & Wind Sway uniforms
    const sunDirX = Math.cos(sunAngle);
    const sunDirY = sunElev;
    const sunDirZ = 0.42;
    _v1.set(sunDirX, sunDirY, sunDirZ).normalize();
    const nightFactor = THREE.MathUtils.clamp(1.0 - (sunElev + 0.15) * 2.4, 0.0, 1.0);
    const sunsetFactor = THREE.MathUtils.clamp(1.0 - Math.abs(sunElev - 0.08) * 3.2, 0.0, 1.0);

    this.skyDomeMesh.position.copy(this.playerPos);
    const skyU = this.skyDomeMat.uniforms;
    skyU.uHorizonColor.value.copy(this.fog.color).offsetHSL(0, 0.06, 0.07);
    skyU.uZenithColor.value
      .setHex(kingdom === 'drakemoor' ? 0x3a1c1a : kingdom === 'ebonreach' ? 0x16172a : 0x1f4b82)
      .lerp(_colorB.setHex(0x060916), nightFactor);
    skyU.uSunDir.value.copy(_v1);
    skyU.uNightFactor.value = nightFactor;
    skyU.uSunsetFactor.value = sunsetFactor;
    const auroraZone =
      kingdom === 'thornhelm' ? 1.0 : kingdom === 'silverwyn' ? 0.65 : this.playerPos.y > 24 ? 0.85 : 0.2;
    if (skyU.uAuroraIntensity) {
      skyU.uAuroraIntensity.value =
        this.settings.lightingQuality === 'low' || this.settings.reducedEffects
          ? 0
          : nightFactor * auroraZone;
    }
    skyU.uTime.value = this.elapsed;

    this.windTimeUniform.value = this.elapsed;
    for (const wMat of this.waterMaterials) {
      wMat.uniforms.uTime.value = this.elapsed;
      wMat.uniforms.uSunDir.value.copy(_v1);
      wMat.uniforms.uSkyColor.value.copy(skyU.uHorizonColor.value);
    }
    if (this.magmaMat) {
      this.magmaMat.uniforms.uTime.value = this.elapsed;
    }

    // Animate drifting sky clouds
    for (let i = 0; i < this.clouds.length; i++) {
      this.clouds[i].position.x += dt * (1.2 + (i % 3) * 0.4);
      if (this.clouds[i].position.x > 260) this.clouds[i].position.x = -260;
    }

    // Animate moored Silver River boats bobbing gently
    for (const boat of this.riverBoats) {
      boat.group.position.y = boat.baseY + Math.sin(this.elapsed * 2.1 + boat.phase) * 0.08;
      boat.group.rotation.z = Math.sin(this.elapsed * 1.6 + boat.phase) * 0.04;
    }

    // Animate underwater aquatic fish schools (with view-distance culling for mobile FPS)
    const fishCullDist = 92 * this.viewCullScale;
    for (const fish of this.aquaticFish) {
      const dist = Math.hypot(this.playerPos.x - fish.center.x, this.playerPos.z - fish.center.z);
      fish.group.visible = dist < fishCullDist;
      if (!fish.group.visible) continue;
      const a = this.elapsed * fish.speed + fish.phase;
      const fx = fish.center.x + Math.cos(a) * fish.radius;
      const fz = fish.center.z + Math.sin(a) * fish.radius;
      fish.group.position.set(fx, fish.depthY + Math.sin(this.elapsed * 2.4 + fish.phase) * 0.12, fz);
      fish.group.rotation.y = -a;
    }

    // Animate bioluminescent Silverwyn fireflies (brightest at dusk/night, culled when far)
    const flyGlow = 0.25 + Math.max(nightFactor, sunsetFactor * 0.7) * 0.75;
    const flyCullDist = 82 * this.viewCullScale;
    for (const fly of this.fireflies) {
      const dist = Math.hypot(this.playerPos.x - fly.base.x, this.playerPos.z - fly.base.z);
      fly.mesh.visible = !this.settings.reducedEffects && dist < flyCullDist;
      if (!fly.mesh.visible) continue;
      fly.mesh.position.set(
        fly.base.x + Math.sin(this.elapsed * 1.1 + fly.phase) * 1.6,
        fly.base.y + Math.sin(this.elapsed * 2.2 + fly.phase) * 0.55,
        fly.base.z + Math.cos(this.elapsed * 0.9 + fly.phase) * 1.6
      );
      (fly.mesh.material as THREE.MeshBasicMaterial).opacity =
        flyGlow * (0.55 + 0.45 * Math.sin(this.elapsed * 4.5 + fly.phase));
    }

    // Periodic volcanic ember bursts in Drakemoor Caldera when player is nearby
    if (kingdom === 'drakemoor' && this.settings.effectsQuality !== 'low') {
      this.volcanicAshAccum += dt;
      if (this.volcanicAshAccum > 2.4) {
        this.volcanicAshAccum = 0;
        if (Math.hypot(this.playerPos.x - 148, this.playerPos.z + 118) < 88) {
          this.spawnBurst(148 + (Math.random() - 0.5) * 16, 10.5, -118 + (Math.random() - 0.5) * 16, 0xff5a1f, 6);
        }
      }
    }

    // Living NPC intelligence: daily schedules, weather sheltering, dragon-overhead awe & guard alertness
    const isDaytime = this.timeOfDay >= 0.25 && this.timeOfDay <= 0.78;
    const activeWeather =
      this.settings.weatherMode === 'auto'
        ? KINGDOMS[kingdom].defaultWeather
        : this.settings.weatherMode;
    const isStorming = activeWeather === 'rain' || activeWeather === 'snow';
    const dragonOverhead = this.isRidingDragon && this.fermixPos.y > groundHeightAt(this.fermixPos.x, this.fermixPos.z) + 6;
    const patrolIds = ['guard_aldric', 'healer_maren', 'kael', 'merchant_bram', 'merchant_torin'];
    for (const pid of patrolIds) {
      const npc = this.npcMeshes.get(pid);
      if (!npc || !npc.root.visible) continue;
      const distPlayer = this.playerPos.distanceTo(npc.pos);
      if (distPlayer > 110) continue;
      if (dragonOverhead && distPlayer < 40) {
        // Look up in awe as Fermix soars overhead
        npc.root.rotation.y = Math.atan2(this.fermixPos.x - npc.pos.x, this.fermixPos.z - npc.pos.z);
        if (npc.rig) {
          npc.rig.leftArm.rotation.x = -0.9;
          npc.rig.rightArm.rotation.x = -0.9;
        }
        continue;
      }
      if (distPlayer < 6.5) {
        npc.root.rotation.y = Math.atan2(this.playerPos.x - npc.pos.x, this.playerPos.z - npc.pos.z);
        if (npc.rig) {
          npc.rig.leftLeg.rotation.x = 0;
          npc.rig.rightLeg.rotation.x = 0;
          npc.rig.leftArm.rotation.x = 0;
          npc.rig.rightArm.rotation.x = 0;
        }
        continue;
      }
      // Guard threat awareness: guards face & ready weapons if hostiles approach within 24m
      if (npc.role === 'guard') {
        const threat = this.enemies.find(
          (en) => en.alive && !en.isFlying && en.pos.distanceTo(npc.pos) < 24
        );
        if (threat) {
          npc.root.rotation.y = Math.atan2(threat.pos.x - npc.pos.x, threat.pos.z - npc.pos.z);
          if (npc.rig) {
            npc.rig.rightArm.rotation.x = -1.1;
            npc.rig.leftArm.rotation.x = -0.5;
          }
          continue;
        }
      }
      const radius = isStorming ? 1.1 : isDaytime ? (npc.role === 'merchant' ? 2.4 : 4.1) : 0.7;
      const offset = Math.sin(this.elapsed * 0.45 + npc.homePos.x) * radius;
      const targetX = npc.homePos.x + offset;
      const dx = targetX - npc.pos.x;
      if (Math.abs(dx) > 0.05) {
        npc.pos.x += Math.sign(dx) * Math.min(Math.abs(dx), 1.6 * dt);
        npc.pos.y = groundHeightAt(npc.pos.x, npc.pos.z);
        npc.root.position.copy(npc.pos);
        npc.root.rotation.y = dx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        if (npc.rig) {
          const s = Math.sin(this.elapsed * 6.5) * 0.35;
          npc.rig.leftLeg.rotation.x = s;
          npc.rig.rightLeg.rotation.x = -s;
          npc.rig.leftArm.rotation.x = -s * 0.5;
          npc.rig.rightArm.rotation.x = s * 0.5;
        }
      }
    }

    // Contextual Companion Exploration Banter reacting to kingdom & weather
    if (!this.activeWarState && !this.activeTrialState && !this.activeTrainingState) {
      this.npcBanterTimer -= dt;
      if (this.npcBanterTimer <= 0) {
        this.npcBanterTimer = 68;
        const banterMap: Record<KingdomId, string> = {
          aurevian: isDaytime
            ? 'Zevurika: "Aurevian’s banners shine brighter since you awakened its flame."'
            : 'Zevurika: "Keep the lantern watch, Jacky — dusk settles softly over Briar Glen."',
          silverwyn: 'Zevurika: "Listen to the silver canopy... the ancient chambers still hum beneath these roots."',
          thornhelm: 'Zevurika: "Thornhelm’s frost bites hard, yet Fermix’s warmth keeps the chill at bay."',
          ebonreach: 'Zevurika: "Stay sharp in Ebonreach — shadow sentinels flank without warning."',
          drakemoor: 'Zevurika: "The volcanic updrafts of Drakemoor belong to dragonkind. Fermix feels right at home."',
        };
        this.setBattlefieldDialogue('Zevurika', banterMap[kingdom], '#38bdf8');
      }
    }

    // Animate Secret Sites, Hidden Chambers, Rare Wildlife, World Events & Active Trial / Endless Arena
    for (const sec of this.secretSites.values()) {
      sec.orb.rotation.y += dt * (sec.discovered ? 2.4 : 1.1);
      sec.orb.position.y = 2.35 + Math.sin(this.elapsed * 2.5 + sec.pos.x) * 0.24;
    }
    for (const ch of this.hiddenChamberMeshes.values()) {
      ch.orb.rotation.y += dt * (ch.discovered ? 2.6 : 1.2);
      ch.orb.position.y = 2.75 + Math.sin(this.elapsed * 2.2 + ch.def.pos.z) * 0.22;
    }
    // Expansion XI — Floating Sky Monoliths animation & close fly-by discovery
    for (const mono of this.skyMonolithMeshes.values()) {
      mono.ring.rotation.z += dt * 0.85;
      mono.orb.rotation.y += dt * 1.9;
      mono.orb.position.y = 6.9 + Math.sin(this.elapsed * 2.1 + mono.def.pos.x) * 0.38;
      if (this.isRidingDragon && !mono.discovered) {
        if (this.fermixPos.distanceTo(mono.group.position) < 15.5) {
          mono.discovered = true;
          mono.light.intensity = 4.4;
          const cNum = new THREE.Color(mono.def.accentHex).getHex();
          this.audio.playQuestComplete();
          this.spawnShockwave(mono.group.position.x, mono.group.position.y, mono.group.position.z, cNum, 16);
          this.showToast(
            `Sky Monolith Discovered: ${mono.def.name}! (+${mono.def.rewardXp} XP · +${mono.def.rewardGold} Gold)`,
            4.8
          );
          this.callbacks.onDiscoverSkyMonolith?.(
            mono.def.id,
            mono.def.name,
            mono.def.rewardXp,
            mono.def.rewardGold,
            mono.def.rewardShards
          );
        }
      }
    }
    // Expansion XII — Floating Sky Chambers & Aerial Sky Currents (Tailwind Updrafts / Storm Shear)
    for (const chamber of this.floatingSkyChambers.values()) {
      chamber.ring.rotation.z += dt * 0.72;
      chamber.orb.rotation.y += dt * 2.0;
      chamber.orb.position.y = 3.4 + Math.sin(this.elapsed * 2.2 + chamber.def.pos.x) * 0.32;
      if (this.isRidingDragon && !chamber.discovered) {
        if (this.fermixPos.distanceTo(chamber.group.position) < 15.5) {
          chamber.discovered = true;
          chamber.light.intensity = 4.6;
          const cNum = new THREE.Color(chamber.def.accentHex).getHex();
          this.audio.playQuestComplete();
          this.spawnShockwave(chamber.group.position.x, chamber.group.position.y + 1, chamber.group.position.z, cNum, 16);
          this.showToast(
            `Floating Sky Chamber Unlocked: ${chamber.def.name}! (+${chamber.def.rewardEssence} Covenant Essence · +${chamber.def.rewardGold} Gold)`,
            5.0
          );
          this.callbacks.onDiscoverSkyChamber?.(
            chamber.def.id,
            chamber.def.name,
            chamber.def.rewardXp,
            chamber.def.rewardGold,
            chamber.def.rewardShards,
            chamber.def.rewardEssence
          );
        }
      }
    }
    // Expansion XIII — Animate Eternal Frontier, Adventurer's Haven Camp, Dragon Co-op Trial, Companion Support & Living World
    for (const fz of this.frontierZoneMeshes.values()) {
      fz.orb.rotation.y += dt * 1.4;
      fz.ring.rotation.z += dt * 0.75;
      if (!fz.discovered && this.playerPos.distanceTo(fz.pos) < fz.def.radius) {
        fz.discovered = true;
        this.audio.playQuestComplete();
        this.spawnShockwave(fz.pos.x, fz.pos.y + 0.8, fz.pos.z, new THREE.Color(fz.def.accentHex).getHex(), 15);
        this.showToast(`Eternal Frontier Discovered: ${fz.def.name}!`, 4.6);
        this.callbacks.onDiscoverFrontierZone?.(fz.def.id, fz.def.name);
      }
    }
    for (const fm of this.frontierMechanismMeshes.values()) {
      fm.core.rotation.y += dt * (fm.activated ? 2.4 : 1.1);
      fm.ring.rotation.z += dt * 0.9;
    }
    if (this.adventurerCampObj) {
      const flicker = 0.88 + Math.sin(this.elapsed * 11) * 0.14;
      this.adventurerCampObj.fireFlame.scale.set(1, flicker, 1);
      this.adventurerCampObj.fireLight.intensity = 4.4 + Math.sin(this.elapsed * 9.5) * 0.7;
    }
    // Expansion XIV — Animate Infinite Frontier Regions, Puzzles, Raid Monoliths, Hidden Sky Landmarks & Wind Currents
    this.activeWindCondition = null;
    for (const ir of this.infiniteRegionMeshes.values()) {
      ir.crystal.rotation.y += dt * 1.25;
      ir.ring.rotation.z += dt * 0.65;
      const dist = this.playerPos.distanceTo(ir.pos);
      if (dist < ir.def.radius + 14) {
        if (ir.def.id === 'inf_sunspire_cliffs' || ir.def.id === 'inf_frostveil_catacombs' || ir.def.id === 'inf_celestial_aerie') {
          this.activeWindCondition = {
            label: ir.def.id === 'inf_sunspire_cliffs' ? 'Coastal Gale Crosswind' : 'High-Altitude Updraft',
            strength: 0.55,
            gustDirX: Math.sin(this.elapsed * 0.6) * 0.8,
            gustDirZ: Math.cos(this.elapsed * 0.5) * 0.8,
          };
        }
      }
      if (!ir.discovered && dist < ir.def.radius) {
        ir.discovered = true;
        this.audio.playRelicDiscovery();
        this.spawnShockwave(ir.pos.x, ir.pos.y + 0.8, ir.pos.z, new THREE.Color(ir.def.accentHex).getHex(), 16);
        this.showToast(`Infinite Frontier Discovered: ${ir.def.name}!`, 4.8);
        this.callbacks.onDiscoverInfiniteRegion?.(ir.def.id, ir.def.name);
      }
    }
    for (const pz of this.infinitePuzzleMeshes.values()) {
      pz.core.rotation.y += dt * (pz.solved ? 2.6 : 1.0);
      pz.ring.rotation.z += dt * 0.8;
    }
    for (const rm of this.raidArenaMeshes.values()) {
      rm.core.rotation.y += dt * 1.1;
      rm.core.position.y = 4.2 + Math.sin(this.elapsed * 2.2 + rm.pos.x) * 0.35;
    }
    for (const sl of this.skyLandmarkMeshes.values()) {
      sl.crystal.rotation.y += dt * 1.6;
      const checkPos = this.isRidingDragon ? this.fermixPos : this.playerPos;
      if (!sl.discovered && checkPos.distanceTo(sl.pos) < 18) {
        sl.discovered = true;
        this.audio.playRelicDiscovery();
        this.spawnShockwave(sl.pos.x, sl.pos.y, sl.pos.z, new THREE.Color(sl.def.accentHex).getHex(), 18);
        this.showToast(
          `Hidden Sky Landmark Discovered: ${sl.def.name}! (+${sl.def.rewardXp} XP · +${sl.def.rewardGold} Gold)`,
          5.0
        );
        this.callbacks.onDiscoverSkyLandmark?.(
          sl.def.id,
          sl.def.name,
          sl.def.rewardXp,
          sl.def.rewardGold,
          1
        );
      }
    }
    // Subtle wind drift during Dragonflight Mastery Courses 10–13
    if (this.isRidingDragon && this.activeFlightCourseId) {
      const xCourse = EXPANSION_XIV_FLIGHT_COURSES.find((c) => c.id === this.activeFlightCourseId);
      if (xCourse) {
        const windStr = xCourse.difficulty === 'Expert' ? 0.65 : 0.4;
        const gustX = Math.sin(this.elapsed * 0.9) * windStr * 2.2;
        const gustZ = Math.cos(this.elapsed * 0.7) * windStr * 2.2;
        this.fermixPos.x += gustX * dt;
        this.fermixPos.z += gustZ * dt;
        this.activeWindCondition = {
          label: xCourse.windCondition,
          strength: windStr,
          gustDirX: gustX,
          gustDirZ: gustZ,
        };
      }
    }
    // Cooperative Dragon Trial active sky rings
    if (this.activeDragonCoopTrial) {
      const ct = this.activeDragonCoopTrial;
      ct.elapsedSec += dt;
      let passedCount = 0;
      for (const r of ct.rings) {
        r.group.rotation.y += dt * 0.8;
        if (r.passed) {
          passedCount++;
          continue;
        }
        const checkPos = this.isRidingDragon ? this.fermixPos : this.playerPos;
        if (checkPos.distanceTo(r.pos) < 8.5) {
          r.passed = true;
          r.group.visible = false;
          passedCount++;
          this.audio.playRingChime(passedCount);
          this.spawnBurst(r.pos.x, r.pos.y, r.pos.z, new THREE.Color(ct.def.accentHex).getHex(), 14);
        }
      }
      if (passedCount >= ct.rings.length) {
        const sec = Number(ct.elapsedSec.toFixed(1));
        const rank: 'S' | 'A' | 'B' =
          sec <= ct.def.sRankTimeSec ? 'S' : sec <= ct.def.sRankTimeSec * 1.35 ? 'A' : 'B';
        const trialId = ct.def.id;
        const title = ct.def.title;
        this.clearDragonCoopTrial();
        this.audio.playQuestComplete();
        this.showToast(`${title} Cleared in ${sec}s — Rank ${rank}!`, 4.6);
        this.callbacks.onCompleteDragonCoopTrial?.(trialId, sec, rank);
      }
    }
    // Active Companion Expedition contextual support pulse during combat
    const activeExpKey = this.progress.activeExpeditionCompanion;
    if (activeExpKey) {
      const expDef = COMPANION_EXPEDITIONS.find(
        (e) => e.companionId === activeExpKey || e.id === activeExpKey
      );
      const nearFoe = this.enemies.find((e) => e.alive && e.pos.distanceTo(this.playerPos) < 26);
      if (expDef && nearFoe) {
        this.companionSupportCd -= dt;
        if (this.companionSupportCd <= 0) {
          this.companionSupportCd = expDef.abilityCooldownSec;
          this.audio.playRingChime(4);
          const colNum = new THREE.Color(expDef.accentHex).getHex();
          if (expDef.companionId === 'zevurika') {
            this.hp = Math.min(this.maxHp, this.hp + 18);
            this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.4, this.playerPos.z, colNum, 12);
          } else if (expDef.companionId === 'seraphina') {
            this.magic = Math.min(this.maxMagic, this.magic + 22);
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, colNum, 10);
          } else if (expDef.companionId === 'kael' || expDef.companionId === 'gorthak') {
            nearFoe.blockingTimer = 0;
            nearFoe.stunTimer = Math.max(nearFoe.stunTimer, 1.8);
            this.damageEnemy(nearFoe, 36, true, true, 'light');
          } else if (expDef.companionId === 'fermix') {
            this.addDragonSynergy(16);
            this.spawnBurst(this.playerPos.x, this.playerPos.y + 1.5, this.playerPos.z, colNum, 12);
          } else {
            this.momentum = Math.min(100, this.momentum + 18);
            this.spawnBurst(nearFoe.pos.x, nearFoe.pos.y + 1.4, nearFoe.pos.z, colNum, 12);
          }
          this.livingWorldCallout = `${expDef.companionName} · ${expDef.abilityName}!`;
          this.livingWorldCalloutTimer = 4.2;
        }
      }
    }
    // Living World ambient NPC / Caravan / Festival callout timer
    if (this.livingWorldCalloutTimer > 0) {
      this.livingWorldCalloutTimer -= dt;
      if (this.livingWorldCalloutTimer <= 0) this.livingWorldCallout = null;
    } else {
      this.livingWorldAmbientCd -= dt;
      if (this.livingWorldAmbientCd <= 0) {
        this.livingWorldAmbientCd = 24;
        for (const cv of this.travelingCaravanMeshes) {
          if (this.playerPos.distanceTo(cv.pos) < 22) {
            const nearDragon = this.fermixPos.distanceTo(cv.pos) < 18;
            this.livingWorldCallout = `${cv.def.name}: ${nearDragon ? cv.def.dragonReaction : cv.def.quote}`;
            this.livingWorldCalloutTimer = 5.5;
            break;
          }
        }
      }
    }

    this.activeSkyCurrentLabel = null;
    for (const cur of this.skyCurrentMeshes) {
      cur.ringA.rotation.z += dt * (cur.def.kind === 'tailwind_updraft' ? 1.1 : -2.2);
      cur.ringB.rotation.z -= dt * 1.4;
      if (this.isRidingDragon) {
        const d = this.fermixPos.distanceTo(cur.group.position);
        if (d < cur.def.radius) {
          this.activeSkyCurrentLabel = `${cur.def.name} (${cur.def.kind === 'tailwind_updraft' ? 'Updraft Boost' : 'Storm Shear'})`;
          const rollMitigation = this.dragonBarrelRollTimer > 0 ? 0.25 : 1.0;
          const factor = cur.def.kind === 'storm_shear' ? rollMitigation : 1.0;
          this.fermixPos.x += cur.def.pushX * factor * dt;
          this.fermixPos.z += cur.def.pushZ * factor * dt;
          this.fermixPos.y += cur.def.liftY * factor * dt;
          if (cur.def.kind === 'tailwind_updraft') {
            this.dragonStamina = Math.min(this.dragonMaxStamina, this.dragonStamina + 14 * dt);
          }
          if (!cur.discovered) {
            cur.discovered = true;
            this.audio.playRingChime(5);
            this.showToast(`Sky Route Charted: ${cur.def.name}!`, 3.4);
            this.callbacks.onDiscoverSkyRoute?.(cur.def.id, cur.def.name);
          }
        }
      }
    }
    if (this.activeFestivalTimer > 0) {
      this.activeFestivalTimer = Math.max(0, this.activeFestivalTimer - dt);
      this.festivalSparkAccum += dt;
      if (this.festivalSparkAccum >= 0.65 && this.settings.effectsQuality !== 'low') {
        this.festivalSparkAccum = 0;
        const colors = [0xf5b942, 0x2dd4bf, 0xf97316, 0xc084fc, 0x38bdf8];
        const col = colors[Math.floor(Math.random() * colors.length)];
        this.spawnBurst(
          this.playerPos.x + (Math.random() - 0.5) * 18,
          this.playerPos.y + 4 + Math.random() * 6,
          this.playerPos.z + (Math.random() - 0.5) * 18,
          col,
          6
        );
      }
      if (this.activeFestivalTimer <= 0) this.activeFestivalName = null;
    }
    // Expansion XI — Boss Arena Environmental Opportunity Crystal rotation & recharge
    if (this.bossArenaOpportunity) {
      if (this.bossArenaOpportunity.active) {
        this.bossArenaOpportunity.crystal.rotation.y += dt * 2.1;
        this.bossArenaOpportunity.crystal.position.y = 1.65 + Math.sin(this.elapsed * 3.0) * 0.22;
      } else {
        this.bossArenaOpportunity.cooldown -= dt;
        if (this.bossArenaOpportunity.cooldown <= 0) {
          this.bossArenaOpportunity.active = true;
          this.bossArenaOpportunity.crystal.visible = true;
          this.showToast('Aether Conduit Crystal recharged in the boss arena!', 2.2);
        }
      }
    }
    if (this.masteryAuraRing && this.masteryAuraRing.visible) {
      this.masteryAuraRing.rotation.z += dt * 0.9;
    }
    for (const rw of this.rareWildlifeMeshes) {
      const rwDist = Math.hypot(this.playerPos.x - rw.home.x, this.playerPos.z - rw.home.z);
      rw.group.visible = rwDist < 120;
      if (!rw.group.visible) continue;
      const a = this.elapsed * (rw.flies ? 0.65 : 0.35) + rw.home.x;
      rw.pos.set(
        rw.home.x + Math.cos(a) * (rw.flies ? 7.5 : 4.2),
        rw.flies
          ? groundHeightAt(rw.home.x, rw.home.z) + 4.4 + Math.sin(this.elapsed * 2.2) * 0.9
          : groundHeightAt(rw.home.x + Math.cos(a) * 4.2, rw.home.z + Math.sin(a) * 4.2),
        rw.home.z + Math.sin(a) * (rw.flies ? 7.5 : 4.2)
      );
      rw.group.position.copy(rw.pos);
      rw.group.rotation.y = -a;
    }

    // Rotate interactive Dynamic World Events (including Expansion X Tactical Battlefield Events)
    this.worldEventTimer -= dt;
    if (this.worldEventTimer <= 0) {
      this.worldEventTimer = 115;
      this.worldEventIndex = (this.worldEventIndex + 1) % ALL_DYNAMIC_EVENTS.length;
      this.activeDynamicEventCompleted = false;
      const nextEv = ALL_DYNAMIC_EVENTS[this.worldEventIndex];
      if (this.dynamicEventBeacon && nextEv) {
        this.dynamicEventBeacon.group.visible = true;
        this.dynamicEventBeacon.group.position.set(
          nextEv.pos.x,
          groundHeightAt(nextEv.pos.x, nextEv.pos.z),
          nextEv.pos.z
        );
      }
    }
    if (this.dynamicEventBeacon && this.dynamicEventBeacon.group.visible) {
      this.dynamicEventBeacon.ring.rotation.z += dt * 1.4;
      this.dynamicEventBeacon.orb.rotation.y += dt * 2.2;
      this.dynamicEventBeacon.orb.position.y = 3.2 + Math.sin(this.elapsed * 2.8) * 0.35;
    }

    // Animate Secret Dungeons & check Forgotten Realms automatic discovery
    for (const dung of this.secretDungeons.values()) {
      dung.vaultOrb.rotation.y += dt * (dung.completed ? 2.5 : 1.0);
      dung.vaultOrb.position.y = 2.7 + Math.sin(this.elapsed * 2.4) * 0.22;
      for (const rm of dung.runeMeshes) {
        rm.rotation.y += dt * 1.6;
      }
    }
    for (const realm of FORGOTTEN_REALMS) {
      if (!(this.progress.discoveredRealms ?? []).includes(realm.id)) {
        const d = Math.hypot(this.playerPos.x - realm.pos.x, this.playerPos.z - realm.pos.z);
        const altOk = !realm.requiresFlight || this.playerPos.y >= groundHeightAt(realm.pos.x, realm.pos.z) + 22;
        if (d < realm.radius && altOk) {
          this.audio.playQuestComplete();
          this.showToast(
            `Forgotten Realm Discovered: ${realm.name} — ${realm.subtitle}! (+${realm.rewardXp} XP · +${realm.rewardGold} Gold)`,
            5.0
          );
          this.callbacks.onDiscoverRealm(realm.id, realm.name, realm.rewardXp, realm.rewardGold);
        }
      }
    }

    if (this.aerialWarningTimer > 0) {
      this.aerialWarningTimer = Math.max(0, this.aerialWarningTimer - dt);
      if (this.aerialWarningTimer <= 0) this.aerialAttackWarning = null;
    }

    // Active Legendary Trial / Dragon Arena / Boss Rematch / Endless Arena progression
    if (this.activeTrialState) {
      const tr = this.activeTrialState;
      tr.elapsedSec += dt;
      tr.hazardTimer -= dt;
      if (tr.hazardTimer <= 0) {
        tr.hazardTimer = tr.isMythic ? 6.0 : 7.5;
        const hCol =
          tr.trialDef?.hazardType === 'frost_pulse'
            ? 0x7dd3fc
            : tr.trialDef?.hazardType === 'shadow_rift'
            ? 0xc084fc
            : tr.trialDef?.hazardType === 'fire_burst'
            ? 0xff5a1f
            : 0xf5b942;
        this.spawnShockwave(tr.center.x, tr.center.y + 0.4, tr.center.z, hCol, 13);
        this.audio.playBossTelegraph();
      }
      // Expansion XII — Animate & Harmonize Ancient Covenant Trial Oath Pylons
      let allPylonsLit = true;
      if (tr.mode === 'covenant_trial' && tr.covenantPylons) {
        for (const py of tr.covenantPylons) {
          py.orb.rotation.y += dt * (py.lit ? 3.2 : 1.1);
          py.orb.position.y = 4.1 + Math.sin(this.elapsed * 2.8 + py.pos.x) * 0.24;
          if (!py.lit) {
            allPylonsLit = false;
            if (this.playerPos.distanceTo(py.pos) < 5.0) {
              py.lit = true;
              py.light.intensity = 4.5;
              (py.orb.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.8;
              this.audio.playRingChime(tr.covenantPylons.filter((p) => p.lit).length + 2);
              this.spawnShockwave(py.pos.x, py.pos.y + 0.5, py.pos.z, 0xf5b942, 9);
              const litCount = tr.covenantPylons.filter((p) => p.lit).length;
              this.showToast(
                `Oath Pylon Harmonized (${litCount}/${tr.covenantPylons.length})!`,
                2.5
              );
            }
          }
        }
      }

      const aliveRemaining = this.trialEnemies.filter((e) => e.alive).length;
      if (aliveRemaining === 0 && (tr.mode !== 'covenant_trial' || tr.wave > 1 || allPylonsLit)) {
        if (tr.mode === 'covenant_trial' && tr.covenantDef) {
          const cDef = tr.covenantDef;
          if (tr.wave === 1) {
            tr.wave = 2;
            tr.stageLabel = `Phase II · Covenant Guardian: ${cDef.guardianName}`;
            const mods = tr.covenantModifiers ?? [];
            const hpScale =
              (tr.covenantAscended ? 1.4 : 1.0) * (mods.includes('cmod_unyielding_foes') ? 1.35 : 1.0);
            const dmgScale = tr.covenantAscended ? 1.28 : 1.0;
            this.spawnLegendaryElite(
              cDef.guardianArchetype,
              tr.center,
              0,
              13,
              cDef.kingdom,
              hpScale,
              dmgScale,
              cDef.guardianName,
              cDef.guardianTitle,
              true
            );
            if (mods.includes('cmod_guardian_fury')) {
              cDef.eliteArchetypes.forEach((arch, idx) => {
                this.spawnLegendaryElite(
                  arch,
                  tr.center,
                  idx === 0 ? 1.8 : -1.8,
                  14,
                  cDef.kingdom,
                  hpScale * 0.85,
                  dmgScale
                );
              });
            }
            this.audio.playBossTelegraph();
            this.showToast(`All Oath Pylons lit! ${cDef.guardianName} enters the sanctum!`, 3.6);
          } else {
            const sec = Number(tr.elapsedSec.toFixed(1));
            const rank: 'S' | 'A' | 'B' | 'C' =
              sec <= cDef.sRankTimeSec
                ? 'S'
                : sec <= cDef.sRankTimeSec * 1.35
                ? 'A'
                : sec <= cDef.sRankTimeSec * 1.75
                ? 'B'
                : 'C';
            this.audio.playQuestComplete();
            this.triggerHaptic([35, 50, 35]);
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0xf5b942, 16);
            this.clearTrialEnemies();
            this.callbacks.onCompleteCovenantTrial?.(
              cDef.id,
              Boolean(tr.covenantAscended),
              sec,
              rank,
              tr.covenantModifiers ?? []
            );
            this.activeTrialState = null;
          }
        } else if (tr.mode === 'eternal_crucible' && tr.crucibleDef) {
          const gDef = tr.crucibleDef;
          if (tr.wave < tr.totalWaves) {
            tr.wave += 1;
            const stage = gDef.stages[tr.wave - 1];
            tr.stageLabel = stage?.label ?? `Stage ${tr.wave}`;
            this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.3));
            this.stamina = this.maxStamina;
            if (stage) {
              stage.archetypes.forEach((arch, idx) => {
                this.spawnLegendaryElite(
                  arch,
                  tr.center,
                  (idx / Math.max(1, stage.archetypes.length)) * Math.PI * 2,
                  13 + (idx % 2) * 3,
                  gDef.kingdom,
                  1.1 + tr.wave * 0.08,
                  1.05 + tr.wave * 0.06
                );
              });
              if (stage.includeBossId) {
                const bCodex = BOSS_CODEX_ENTRIES.find((b) => b.id === stage.includeBossId);
                this.spawnLegendaryElite(
                  'elite_dread_commander',
                  tr.center,
                  Math.PI * 0.5,
                  15,
                  gDef.kingdom,
                  1.55,
                  1.22,
                  bCodex ? `Ascended Echo: ${bCodex.name}` : 'Eternal Crucible Sovereign',
                  'Eternal Crucible Boss Finale',
                  true
                );
              }
            }
            this.audio.playBossTelegraph();
            this.showToast(`${stage?.label ?? `Stage ${tr.wave}`} begins! (+30% Vitality Surge)`, 3.2);
          } else {
            const sec = Number(tr.elapsedSec.toFixed(1));
            const styleMet = Boolean(tr.crucibleStyleBonusMet);
            const rank = computeCrucibleGauntletRank(gDef, sec, styleMet);
            this.audio.playQuestComplete();
            this.triggerHaptic([35, 50, 35]);
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0xfde047, 17);
            this.clearTrialEnemies();
            this.callbacks.onCompleteEternalCrucible?.(gDef.id, sec, rank, styleMet);
            this.activeTrialState = null;
          }
        } else if (tr.mode === 'grandmaster_exam' && tr.grandmasterDef) {
          const gm = tr.grandmasterDef;
          if (tr.wave < tr.totalWaves) {
            tr.wave += 1;
            const nextWave = gm.enemyWaves[tr.wave - 1];
            tr.stageLabel = nextWave?.label ?? `Phase ${tr.wave}`;
            this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.25));
            this.stamina = this.maxStamina;
            this.spawnGrandmasterWave(gm, tr.wave - 1, tr.center);
            this.audio.playBossTelegraph();
            this.showToast(`${tr.stageLabel} begins!`, 3.2);
          } else {
            const hpPct = Math.round((this.hp / Math.max(1, this.maxHp)) * 100);
            const acc =
              this.swingsAttempted > 0
                ? Math.min(100, Math.round((this.swingsLanded / this.swingsAttempted) * 100))
                : 88;
            const objectiveMet =
              gm.optionalObjectiveId === 'obj_unyielding_wall'
                ? hpPct >= 60
                : gm.optionalObjectiveId === 'obj_arcane_tempo'
                ? (tr.gmSpellSyncCount ?? 0) >= 3
                : gm.optionalObjectiveId === 'obj_twin_harmony'
                ? (tr.gmDragonAssistCount ?? 0) >= 1
                : hpPct >= 45;
            const timeBonus = Math.max(0, Math.round((120 - tr.elapsedSec) * 6));
            const finalScore = Math.round(
              720 + acc * 4 + hpPct * 3 + timeBonus + (objectiveMet ? 240 : 0)
            );
            const rank: 'S' | 'A' | 'B' | 'C' =
              finalScore >= gm.sRankScore
                ? 'S'
                : finalScore >= gm.sRankScore * 0.8
                ? 'A'
                : finalScore >= gm.sRankScore * 0.62
                ? 'B'
                : 'C';
            this.audio.playQuestComplete();
            this.triggerHaptic([35, 50, 35]);
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0x38bdf8, 17);
            this.clearTrialEnemies();
            this.callbacks.onCompleteGrandmasterExam?.(gm.id, finalScore, rank, objectiveMet);
            this.activeTrialState = null;
          }
        } else if (tr.mode === 'world_raid' && tr.raidDef) {
          const rDef = tr.raidDef;
          const phase = tr.raidPhase ?? 1;
          if (phase < rDef.phases) {
            tr.raidPhase = phase + 1;
            tr.wave = tr.raidPhase;
            tr.stageLabel = `Phase ${tr.raidPhase}/${rDef.phases} · ${rDef.bossName} Enraged`;
            this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.35));
            this.stamina = this.maxStamina;
            const hpMult = (tr.raidModifiers ?? []).includes('rmod_titan_fortitude') ? 1.3 : 1.0;
            const dmgMult = (tr.raidModifiers ?? []).includes('rmod_ascendant_fury') ? 1.25 : 1.0;
            this.spawnLegendaryElite(
              rDef.bossArchetype,
              tr.center,
              0.5 * phase,
              12,
              rDef.kingdom,
              (1.6 + phase * 0.35) * hpMult,
              (1.2 + phase * 0.15) * dmgMult,
              `${rDef.bossName} (Phase ${tr.raidPhase})`,
              rDef.bossTitle,
              true
            );
            this.spawnLegendaryElite('elite_dread_commander', tr.center, -1.7, 15, rDef.kingdom, 1.0 * hpMult, 1.05 * dmgMult);
            this.audio.playRaidHorn();
            this.showToast(`${rDef.bossName} enters Phase ${tr.raidPhase}! (+35% Vitality Surge)`, 3.8);
          } else {
            const sec = Number(tr.elapsedSec.toFixed(1));
            const rank: 'S' | 'A' | 'B' =
              sec <= rDef.sRankTimeSec ? 'S' : sec <= rDef.sRankTimeSec * 1.4 ? 'A' : 'B';
            this.audio.playQuestComplete();
            this.triggerHaptic([40, 60, 40]);
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0xfde047, 20);
            this.clearRaidStructures();
            this.clearTrialEnemies();
            this.callbacks.onCompleteWorldRaid?.(rDef.id, sec, rank, tr.raidModifiers ?? []);
            this.activeTrialState = null;
          }
        } else if (tr.mode === 'champion_trial' && tr.championDef) {
          const cDef = tr.championDef;
          const tier = tr.championTier ?? 'standard';
          if (tr.wave < tr.totalWaves) {
            tr.wave += 1;
            tr.stageLabel = `${tier.toUpperCase()} TIER · Wave ${tr.wave}/${tr.totalWaves}`;
            this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.25));
            this.stamina = this.maxStamina;
            const tierScale = (tier === 'legendary' ? 1.48 : tier === 'master' ? 1.24 : 1.0) + tr.wave * 0.12;
            const isFinal = tr.wave === tr.totalWaves;
            const champPool: EnemyArchetype[] = [
              'elite_flamebreaker',
              'elite_void_stalker',
              'elite_covenant_sentinel',
              'elite_dread_commander',
            ];
            for (let i = 0; i < (isFinal ? 2 : 3); i++) {
              this.spawnLegendaryElite(
                champPool[(i + tr.wave) % champPool.length],
                tr.center,
                (i / 3) * Math.PI * 2,
                12 + i,
                cDef.kingdom,
                isFinal && i === 0 ? tierScale * 1.35 : tierScale,
                tierScale * 0.95,
                isFinal && i === 0 ? `${cDef.title} Arbiter` : undefined,
                isFinal && i === 0 ? 'Hall of Champions Finalist' : undefined,
                Boolean(isFinal && i === 0)
              );
            }
            this.audio.playBossTelegraph();
            this.showToast(`${tr.stageLabel} begins!`, 3.0);
          } else {
            const swings = Math.max(1, this.swingsAttempted - (tr.championStartSwings ?? 0));
            const landed = Math.max(1, this.swingsLanded - (tr.championStartLanded ?? 0));
            const accuracyPct = Math.min(100, Math.round((landed / swings) * 100));
            const evaluation = computeChampionEvaluation({
              accuracyPct,
              varietyStreak: Math.max(2, this.comboStep + (tr.championCombos ?? 0)),
              parriesAndDodges: Math.max(2, (tr.championParries ?? 0) + (tr.championDodges ?? 0)),
              damageTakenRatio: Math.max(0, 1 - this.hp / Math.max(1, this.maxHp)),
              weaknessesOrBreaks: Math.max(1, Math.floor(tr.elapsedSec / 20)),
              objectivesMetRatio: 1,
              abilityUses: Math.max(1, (tr.championDragonAssists ?? 0) + 2),
              tier,
              targetGold: cDef.targetScoreGold,
              targetPlatinum: cDef.targetScorePlatinum,
            });
            this.audio.playQuestComplete();
            this.triggerHaptic([35, 50, 35]);
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0x38bdf8, 18);
            this.clearTrialEnemies();
            this.callbacks.onCompleteChampionTrial?.(cDef.id, tier, evaluation);
            this.activeTrialState = null;
          }
        } else if (tr.mode === 'crown_trial' && tr.crownTrialDef) {
          const ct = tr.crownTrialDef;
          if (tr.wave < tr.totalWaves) {
            tr.wave += 1;
            tr.stageLabel = ct.stages[tr.wave - 1] ?? `Stage ${tr.wave}`;
            this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.25));
            this.stamina = this.maxStamina;
            const isFinal = tr.wave === tr.totalWaves;
            const mods = tr.crownTrialModifiers ?? [];
            const dmgScale = mods.includes('ctmod_iron_resolve') ? 1.2 : 1.0;
            if (isFinal) {
              this.spawnLegendaryElite(
                ct.finalGuardianArchetype,
                tr.center,
                0,
                12,
                ct.kingdom,
                1.55,
                dmgScale * 1.1,
                ct.finalGuardianName,
                'Crown Trial Final Guardian',
                true
              );
            } else {
              for (let i = 0; i < 3; i++) {
                this.spawnLegendaryElite(
                  i === 0 ? 'elite_flamebreaker' : 'elite_void_stalker',
                  tr.center,
                  (i / 3) * Math.PI * 2,
                  12,
                  ct.kingdom,
                  1.15,
                  dmgScale
                );
              }
            }
            this.audio.playBossTelegraph();
            this.showToast(`${tr.stageLabel} begins!`, 3.2);
          } else {
            const sec = Number(tr.elapsedSec.toFixed(1));
            const mods = tr.crownTrialModifiers ?? [];
            const modMult = mods.reduce((acc, mId) => {
              const md = CROWN_TRIAL_MODIFIERS.find((m) => m.id === mId);
              return acc * (md?.scoreMultiplier ?? 1);
            }, 1);
            const speedBonus = Math.max(0, (ct.parTimeSec - sec) * 9);
            const parryBonus = (tr.championParries ?? 0) * (mods.includes('ctmod_parry_oath') ? 160 : 75);
            const hpBonus = Math.round((this.hp / Math.max(1, this.maxHp)) * 450);
            const finalScore = Math.round((1250 + speedBonus + parryBonus + hpBonus) * modMult);
            const grade = evaluateCrownTrialGrade(ct, finalScore);
            this.audio.playCrownTrialFanfare(grade);
            this.triggerHaptic([35, 55, 35]);
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0xf5b942, 19);
            this.clearTrialEnemies();
            this.callbacks.onCompleteCrownTrial?.(ct.id, finalScore, sec, grade, mods);
            this.activeTrialState = null;
          }
        } else if (tr.mode === 'siege_op' && tr.siegeDef) {
          const sg = tr.siegeDef;
          if (tr.wave < tr.totalWaves) {
            tr.wave += 1;
            tr.stageLabel = sg.stages[tr.wave - 1] ?? `Stage ${tr.wave}`;
            this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.25));
            this.spawnLegendaryElite(
              'elite_dread_commander',
              tr.center,
              0,
              13,
              sg.kingdom,
              1.4,
              1.05,
              `${sg.category} Commander`,
              'Kingdoms Under Siege Leader',
              true
            );
            this.spawnLegendaryElite('dark_knight', tr.center, 2.2, 12, sg.kingdom, 1.0, 1.0);
            this.spawnLegendaryElite('masked_rider', tr.center, -2.2, 12, sg.kingdom, 1.0, 1.0);
            this.audio.playSiegeHorn(false);
            this.showToast(`${tr.stageLabel} — Break the siege commander!`, 3.4);
          } else {
            const sec = Number(tr.elapsedSec.toFixed(1));
            const bonusMet = sec <= sg.timeLimitSec && (tr.siegeCiviliansPct ?? 100) >= 70;
            this.audio.playQuestComplete();
            this.triggerHaptic([35, 50, 35]);
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0x2dd4bf, 18);
            this.clearTrialEnemies();
            this.callbacks.onCompleteSiegeOperation?.(sg.id, true, sec, bonusMet);
            this.activeTrialState = null;
          }
        } else if (tr.mode === 'eternal_arena' && tr.eternalArenaDef) {
          const af = tr.eternalArenaDef;
          const diff = tr.eternalArenaDifficulty ?? 'standard';
          if (tr.wave < tr.totalWaves) {
            tr.wave += 1;
            tr.stageLabel = `${diff.toUpperCase()} · Round ${tr.wave}/${tr.totalWaves}`;
            this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.25));
            this.stamina = this.maxStamina;
            const diffScale = (diff === 'legendary' ? 1.45 : diff === 'master' ? 1.22 : 1.0) + tr.wave * 0.08;
            const isFinal = tr.wave === tr.totalWaves;
            const pool: EnemyArchetype[] = ['elite_flamebreaker', 'elite_void_stalker', 'elite_covenant_sentinel', 'elite_dread_commander'];
            for (let i = 0; i < (isFinal ? 2 : 3); i++) {
              this.spawnLegendaryElite(
                pool[(i + tr.wave) % pool.length],
                tr.center,
                (i / 3) * Math.PI * 2,
                11.5,
                'aurevian',
                isFinal && i === 0 ? diffScale * 1.35 : diffScale,
                diffScale * 0.95,
                isFinal && i === 0 ? `${af.categoryLabel} Sovereign` : undefined,
                isFinal && i === 0 ? 'Eternal Arena Finalist' : undefined,
                Boolean(isFinal && i === 0)
              );
            }
            this.audio.playArenaFanfare(true);
            this.showToast(`${tr.stageLabel} begins!`, 2.8);
          } else {
            const sec = Number(tr.elapsedSec.toFixed(1));
            const swings = Math.max(1, this.swingsAttempted - (tr.championStartSwings ?? 0));
            const landed = Math.max(1, this.swingsLanded - (tr.championStartLanded ?? 0));
            const accuracyPct = Math.min(100, Math.round((landed / swings) * 100));
            const parries = tr.championParries ?? 0;
            const comboVariety = Math.min(100, 55 + (this.comboStep + (tr.championCombos ?? 0)) * 9);
            const damageAvoidedPct = Math.min(100, Math.round((this.hp / Math.max(1, this.maxHp)) * 100));
            const optionalCleared =
              parries >= 2 ||
              damageAvoidedPct >= 70 ||
              (tr.championDragonAssists ?? 0) >= 2 ||
              sec <= af.parTimeSec - 15;
            const score = Math.round(
              950 + accuracyPct * 5 + comboVariety * 4 + damageAvoidedPct * 4 + parries * 90 + (optionalCleared ? 280 : 0)
            );
            this.audio.playArenaFanfare(true);
            this.triggerHaptic([35, 55, 35]);
            this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0x38bdf8, 18);
            this.clearTrialEnemies();
            this.callbacks.onCompleteEternalArena?.({
              formatId: af.id,
              difficulty: diff,
              score,
              elapsedSec: sec,
              parries,
              accuracyPct,
              comboVariety,
              damageAvoidedPct,
              optionalCleared,
            });
            this.activeTrialState = null;
          }
        } else if (tr.mode === 'fermix_legacy' && tr.fermixLegacyDef) {
          const fl = tr.fermixLegacyDef;
          if (tr.wave < tr.totalWaves) {
            tr.wave += 1;
            tr.stageLabel = `Final Stage · ${fl.title}`;
            this.spawnLegendaryElite(
              'elite_dread_commander',
              tr.center,
              0,
              12,
              fl.kingdom,
              1.35,
              1.0,
              'Ancient Sanctuary Tester',
              'First Conclave Sentinel',
              true
            );
            this.audio.playDragonRoar();
            this.showToast(`Final Guardian Echo enters the Sanctuary!`, 3.0);
          } else {
            const sec = Number(tr.elapsedSec.toFixed(1));
            const grade: 'S' | 'A' | 'B' =
              sec <= fl.sRankTimeSec ? 'S' : sec <= fl.sRankTimeSec * 1.35 ? 'A' : 'B';
            this.audio.playDragonVocalization('chime');
            this.audio.playQuestComplete();
            this.clearTrialEnemies();
            this.callbacks.onCompleteFermixLegacyTrial?.(fl.id, sec, grade);
            this.activeTrialState = null;
          }
        } else if (tr.livingThreatDef) {
          const lt = tr.livingThreatDef;
          const bonusMet = tr.elapsedSec <= 65 && this.hp >= this.maxHp * 0.45;
          this.audio.playQuestComplete();
          this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.6, this.playerPos.z, 0xf59e0b, 16);
          this.clearTrialEnemies();
          this.callbacks.onCompleteLivingThreat?.(lt.id, lt.title, bonusMet);
          this.activeTrialState = null;
        } else if (tr.mode === 'endless') {
          const clearedWave = tr.wave;
          this.callbacks.onUpdateEndlessRecord(clearedWave, tr.score);
          tr.wave += 1;
          if (tr.wave % 2 === 1) {
            this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.45));
            this.magic = this.maxMagic;
            this.audio.playMagicCast('light');
            this.showToast(`Wave ${clearedWave} Cleared! Recovery Shrine restored Vitality — Wave ${tr.wave} begins!`, 3.6);
          } else {
            this.showToast(`Wave ${clearedWave} Cleared! Preparing Wave ${tr.wave}...`, 2.6);
          }
          const isBossWave = tr.wave % 3 === 0;
          this.spawnTrialWave(
            tr.center,
            tr.wave,
            KINGDOM_LIST[tr.wave % KINGDOM_LIST.length].id,
            isBossWave,
            isBossWave ? `Wave ${tr.wave} Overlord` : undefined,
            'Endless Arena Elite'
          );
        } else if (tr.wave < tr.totalWaves) {
          tr.wave += 1;
          const isFinal = tr.wave === tr.totalWaves;
          this.spawnTrialWave(
            tr.center,
            tr.wave,
            tr.arenaDef
              ? tr.arenaDef.mountRequired
                ? 'drakemoor'
                : tr.arenaDef.kingdom
              : tr.trialDef?.kingdom ?? 'aurevian',
            isFinal,
            tr.arenaDef ? `${tr.arenaDef.title} Sovereign` : tr.trialDef?.guardianName,
            tr.arenaDef ? tr.arenaDef.modeLabel : tr.trialDef?.guardianTitle
          );
          this.audio.playBossTelegraph();
          this.showToast(
            isFinal
              ? `Final Guardian Appears: ${tr.arenaDef ? tr.arenaDef.title : tr.trialDef?.guardianName ?? 'Trial Boss'}!`
              : `Wave ${tr.wave} of ${tr.totalWaves} begins!`,
            3.2
          );
        } else {
          // Trial, Dragon Arena, or Boss Rematch completed!
          const sec = Number(tr.elapsedSec.toFixed(1));
          const def = tr.trialDef;
          const arenaDef = tr.arenaDef;
          const targetGold = arenaDef?.goldTimeSec ?? def?.goldTimeSec ?? 75;
          const medal: 'gold' | 'silver' | 'bronze' =
            sec <= targetGold
              ? 'gold'
              : sec <= targetGold * 1.45
              ? 'silver'
              : 'bronze';
          this.audio.playQuestComplete();
          this.triggerHaptic([30, 50, 30]);
          this.spawnShockwave(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, 0xf5b942, 14);
          this.clearTrialEnemies();
          if (arenaDef) {
            this.showToast(
              `Dragon Arena Complete: ${arenaDef.title}! (${medal.toUpperCase()} · ${sec}s · Unlocked ${arenaDef.rewardCosmeticName})`,
              5.4
            );
            this.callbacks.onCompleteDragonArena(
              arenaDef.id,
              sec,
              medal,
              arenaDef.rewardXp,
              arenaDef.rewardGold,
              arenaDef.rewardCosmeticId
            );
          } else if (def) {
            this.showToast(
              `${def.title} Complete! (${medal.toUpperCase()} · ${sec}s · Unlocked ${def.rewardCosmeticName})`,
              5.4
            );
            this.callbacks.onCompleteTrial(
              def.id,
              sec,
              medal,
              def.rewardXp,
              def.rewardGold,
              def.rewardCosmeticId
            );
          } else if (tr.isMythic && tr.rematchBossId) {
            const rewardG = tr.mythicRewardGold ?? 380;
            this.showToast(
              `MYTHIC VICTORY! ${tr.title} conquered in ${sec}s (+${rewardG} Gold)!`,
              5.0
            );
            this.callbacks.onMythicBossDefeated(tr.rematchBossId, tr.title, rewardG);
          } else {
            this.showToast(`${tr.title} Victorious in ${sec}s! (+180 XP · +150 Gold)`, 4.5);
            this.callbacks.onCompleteTrial(tr.id, sec, medal, 180, 150, '');
          }
          if (tr.rematchBossId && tr.rematchModifiers && tr.rematchModifiers.length > 0) {
            const modDefs = ALL_CRUCIBLE_MODIFIERS.filter((m) =>
              tr.rematchModifiers!.includes(m.id)
            );
            const bonusGoldPct = modDefs.reduce((s, m) => s + m.bonusGoldPct, 0);
            const bonusShards = modDefs.reduce((s, m) => s + m.bonusShards, 0);
            const bonusGold = Math.round(((tr.isMythic ? tr.mythicRewardGold ?? 380 : 150) * bonusGoldPct) / 100);
            const eternalEmbers = computeCrucibleEmberReward(tr.rematchModifiers.length, Boolean(tr.isMythic));
            this.callbacks.onBossModifiersCleared?.(
              tr.rematchBossId,
              tr.rematchModifiers,
              bonusGold,
              bonusShards,
              sec,
              Boolean(tr.isMythic),
              eternalEmbers
            );
          }
          this.activeRematchModifiers = [];
          this.crucibleFlasksRemaining = null;
          if (this.bossArenaOpportunity) {
            this.scene.remove(this.bossArenaOpportunity.group);
            this.bossArenaOpportunity = null;
          }
          this.activeTrialState = null;
        }
      }
    }

    // Animate woodland wildlife wandering calmly (distance-culled beyond 145m)
    for (const w of this.wildlife) {
      const wDist = Math.hypot(this.playerPos.x - w.pos.x, this.playerPos.z - w.pos.z);
      w.rig.root.visible = wDist < 145;
      if (!w.rig.root.visible) continue;
      if (w.waitTimer > 0) {
        w.waitTimer -= dt;
      } else {
        const dx = w.target.x - w.pos.x;
        const dz = w.target.z - w.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.0) {
          w.waitTimer = 2 + Math.random() * 4;
          w.target.set(
            w.home.x + (Math.random() - 0.5) * 26,
            0,
            w.home.z + (Math.random() - 0.5) * 26
          );
        } else {
          w.pos.x += (dx / dist) * 2.2 * dt;
          w.pos.z += (dz / dist) * 2.2 * dt;
          w.pos.y = groundHeightAt(w.pos.x, w.pos.z);
          w.yaw = Math.atan2(dx, dz);
          w.rig.root.position.copy(w.pos);
          w.rig.root.rotation.y = w.yaw;
          const stride = Math.sin(this.elapsed * 6) * 0.35;
          w.rig.legs[0].rotation.x = stride;
          w.rig.legs[1].rotation.x = -stride;
          w.rig.legs[2].rotation.x = -stride;
          w.rig.legs[3].rotation.x = stride;
        }
      }
    }

    // Animate waterfall cascade & rising mist spray when nearby
    if (this.waterfallCascade) {
      this.waterfallCascade.position.y = 8.8 + Math.sin(this.elapsed * 6) * 0.14;
      if (this.settings.effectsQuality !== 'low') {
        const wfDist = Math.hypot(this.playerPos.x + 161.5, this.playerPos.z - 74.5);
        this.waterfallMistAccum += dt;
        if (wfDist < 42 && this.waterfallMistAccum > 0.25) {
          this.waterfallMistAccum = 0;
          this.spawnBurst(-161.5 + (Math.random() - 0.5) * 4, groundHeightAt(-164, 72) + 0.8, 74.5 + (Math.random() - 0.5) * 3, 0xbef5f0, 2);
        }
      }
    }
    for (const h of this.hearthMeshes) {
      h.flame.scale.y = 0.88 + Math.sin(this.elapsed * 9 + h.pos.x) * 0.2;
      h.light.intensity = 3.8 + Math.sin(this.elapsed * 7 + h.pos.z) * 0.6;
    }
    for (const m of this.mechanismMeshes.values()) {
      m.ring.rotation.y += dt * (m.activated ? 2.4 : 0.45);
      m.orb.rotation.y -= dt * 1.5;
      (m.orb.material as THREE.MeshStandardMaterial).emissiveIntensity = m.activated ? 3.0 : 0.9;
    }
    for (const sanct of this.sanctuaryAltars.values()) {
      sanct.crystal.rotation.y += dt * (sanct.completed ? 2.5 : 0.9);
      sanct.crystal.position.y = 2.9 + Math.sin(this.elapsed * 2.4) * 0.22;
      sanct.ring.rotation.x = Math.sin(this.elapsed * 1.3) * 0.45;
      sanct.ring.rotation.y += dt * (sanct.completed ? 2.0 : 0.6);
      sanct.light.intensity = sanct.completed ? 7.5 + Math.sin(this.elapsed * 4.5) * 1.2 : 3.2;
    }
    for (const [kId, shrine] of this.flameShrines.entries()) {
      const awakened = this.progress.awakenedFlames.includes(kId);
      shrine.coreFlame.rotation.y += dt * (awakened ? 2.4 : 0.9);
      shrine.coreFlame.position.y = 3.4 + Math.sin(this.elapsed * 2.8) * 0.28;
      shrine.ring.rotation.x = Math.sin(this.elapsed * 1.4) * 0.5;
      shrine.ring.rotation.y += dt * (awakened ? 1.8 : 0.6);
      shrine.light.intensity = awakened ? 8.5 + Math.sin(this.elapsed * 5) * 1.5 : 3.4;
    }
    for (const r of this.relicMeshes.values()) {
      if (!r.collected) r.group.children[3].rotation.y += dt * 2.1;
    }
    if (this.customMarkerBeacon && this.customMarkerBeacon.visible) {
      this.customMarkerBeacon.children[1].rotation.y += dt * 2.6;
    }

    // Animate Soaring Golden Sky Birds (distance-culled beyond 185m)
    for (const bird of this.skyBirds) {
      const bDist = Math.hypot(this.playerPos.x - bird.center.x, this.playerPos.z - bird.center.z);
      bird.group.visible = bDist < 185;
      if (!bird.group.visible) continue;
      const ang = this.elapsed * bird.speed + bird.phase;
      const bx = bird.center.x + Math.cos(ang) * bird.radius;
      const bz = bird.center.z + Math.sin(ang) * bird.radius;
      const by = bird.altitude + Math.sin(this.elapsed * 1.4 + bird.phase) * 2.2;
      bird.group.position.set(bx, by, bz);
      bird.group.rotation.y = -ang;
      const flap = Math.sin(this.elapsed * 7.5 + bird.phase) * 0.55;
      bird.lWing.rotation.z = flap;
      bird.rWing.rotation.z = -flap;
    }

    // Animate Hidden Aetherion Seal Gate sliding upward when unlocked
    if (this.sealGateUnlocked && this.sealGateOpenProgress < 1 && this.sealGateSlab) {
      this.sealGateOpenProgress = Math.min(1, this.sealGateOpenProgress + dt * 0.65);
      this.sealGateSlab.position.y = 3.3 + this.sealGateOpenProgress * 5.2;
      if (this.sealGateSigil) {
        this.sealGateSigil.position.y = 4.1 + this.sealGateOpenProgress * 5.2;
        this.sealGateSigil.rotation.y += dt * 3;
      }
    } else if (this.sealGateSigil) {
      this.sealGateSigil.rotation.y += dt * 1.4;
    }

    // Update 3 Timed Dragon Flight Challenge Sky Ring Courses (Stopwatch + Streak Multiplier + Medals)
    if (this.activeFlightCourseTimer > 0) {
      this.activeFlightCourseTimer = Math.max(0, this.activeFlightCourseTimer - dt);
      if (this.activeFlightCourseTimer <= 0) {
        this.activeFlightCourseId = null;
      }
    }
    for (const course of this.flightCourses) {
      if (course.started && course.resetTimer <= 0) {
        course.elapsedSec += dt;
      }
      if (course.resetTimer > 0) {
        course.resetTimer -= dt;
        if (course.resetTimer <= 0) {
          course.started = false;
          course.elapsedSec = 0;
          course.multiplier = 1;
          course.score = 0;
          for (const ring of course.rings) {
            ring.passed = false;
            ring.mat.color.setHex(course.colorHex);
            ring.mat.emissive.setHex(course.colorHex);
            ring.mat.emissiveIntensity = 1.5;
            ring.mat.opacity = 0.9;
          }
        }
      }
      let passedCount = 0;
      for (const ring of course.rings) {
        ring.mesh.rotation.z += dt * (ring.passed ? 0.4 : 1.4);
        if (ring.passed) {
          passedCount++;
          continue;
        }
        if (this.isRidingDragon && this.fermixPos.distanceTo(ring.pos) < 6.4) {
          if (!course.started) {
            course.started = true;
            course.elapsedSec = 0;
            course.multiplier = 1;
            course.score = 0;
          } else {
            course.multiplier = Math.min(5, course.multiplier + 1);
          }
          ring.passed = true;
          passedCount++;
          course.score += 200 * course.multiplier;
          ring.mat.color.setHex(0x86efac);
          ring.mat.emissive.setHex(0x22c55e);
          ring.mat.emissiveIntensity = 0.6;
          ring.mat.opacity = 0.4;
          this.activeFlightCourseId = course.id;
          this.activeFlightCourseTimer = 36;
          this.audio.playRingChime(passedCount);
          this.triggerHaptic(18);
          this.spawnBurst(ring.pos.x, ring.pos.y, ring.pos.z, course.colorHex, 14);
          if (passedCount === course.rings.length) {
            course.resetTimer = 12;
            this.activeFlightCourseTimer = 4.5;
            const timeSec = Number(course.elapsedSec.toFixed(1));
            const medal: 'gold' | 'silver' | 'bronze' =
              timeSec <= course.goldTimeSec
                ? 'gold'
                : timeSec <= course.silverTimeSec
                ? 'silver'
                : 'bronze';
            const speedBonus = Math.max(0, Math.round((course.silverTimeSec - timeSec) * 35));
            const finalScore = course.score + speedBonus;
            const medalBonusGold = medal === 'gold' ? 75 : medal === 'silver' ? 35 : 0;
            this.audio.playQuestComplete();
            this.triggerHaptic([25, 45, 25]);
            this.showToast(
              `${medal.toUpperCase()} MEDAL · ${course.name} in ${timeSec}s! (${finalScore} pts · +${course.rewardGold + medalBonusGold} Gold)`,
              5.0
            );
            this.callbacks.onCompleteFlightCourse(
              course.id,
              course.name,
              course.rewardXp,
              course.rewardGold + medalBonusGold,
              timeSec,
              finalScore,
              medal
            );
          }
        }
      }
    }

    // Active Objective Waypoint Beacon & "reach" auto-completion
    const activeChapter = CAMPAIGN_CHAPTERS[this.progress.currentChapterIndex];
    if (activeChapter && this.progress.currentChapterIndex < 29) {
      const ty = groundHeightAt(activeChapter.targetPos.x, activeChapter.targetPos.z);
      this.waypointBeacon.position.set(activeChapter.targetPos.x, ty, activeChapter.targetPos.z);
      this.waypointBeacon.visible = true;
      this.waypointBeacon.children[1].rotation.y += dt * 2.2;

      if (activeChapter.objectiveType === 'reach') {
        const d = Math.hypot(
          this.playerPos.x - activeChapter.targetPos.x,
          this.playerPos.z - activeChapter.targetPos.z
        );
        if (d < 14) {
          this.audio.playQuestComplete();
          this.callbacks.onChapterCompleted(
            activeChapter.index,
            activeChapter.rewardXp,
            activeChapter.rewardGold
          );
        }
      }
    } else {
      this.waypointBeacon.visible = false;
    }

    for (const lm of LANDMARKS) {
      if (!this.progress.discoveredLandmarks.includes(lm.id)) {
        const d = Math.hypot(this.playerPos.x - lm.pos.x, this.playerPos.z - lm.pos.z);
        if (d < 24) {
          this.callbacks.onDiscoverLandmark(lm.id);
          this.showToast(`Discovered ${lm.name}`);
        }
      }
    }

    // Weather particles
    const weather: WeatherType =
      this.settings.weatherMode === 'auto' ? kInfo.defaultWeather : this.settings.weatherMode;
    const pMat = this.weatherPoints.material as THREE.PointsMaterial;
    if (weather === 'clear' || this.settings.effectsQuality === 'low') {
      this.weatherPoints.visible = false;
    } else {
      this.weatherPoints.visible = true;
      pMat.color.setHex(
        weather === 'snow'
          ? 0xeef7ff
          : weather === 'ash'
          ? 0xff8c3a
          : weather === 'spores'
          ? 0x6ff5d2
          : 0x9ab8d9
      );
      const fallSpeed = weather === 'rain' ? 28 : weather === 'snow' ? 6.5 : weather === 'ash' ? -2.2 : 1.4;
      const posAttr = this.weatherPoints.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i++) {
        let px = posAttr.getX(i);
        let py = posAttr.getY(i) - fallSpeed * dt;
        const pz = posAttr.getZ(i);
        if (py < 0) py = 36;
        if (py > 38) py = 2;
        if (weather === 'spores' || weather === 'ash') px += Math.sin(this.elapsed + i) * dt * 1.4;
        posAttr.setXYZ(i, px, py, pz);
      }
      posAttr.needsUpdate = true;
      this.weatherPoints.position.set(this.playerPos.x, this.playerPos.y - 2, this.playerPos.z);
    }

    const timeLabel =
      this.timeOfDay < 0.3
        ? 'Dawn'
        : this.timeOfDay < 0.65
        ? 'Daylight'
        : this.timeOfDay < 0.8
        ? 'Amber Dusk'
        : 'Starlit Night';
    const weatherLabel =
      weather === 'clear'
        ? 'Clear Skies'
        : weather === 'rain'
        ? 'Mist & Rain'
        : weather === 'snow'
        ? 'Northern Snowfall'
        : weather === 'ash'
        ? 'Volcanic Embers'
        : 'Silverwood Spores';

    return { timeLabel, weatherLabel };
  }

  private updateCamera(dt: number): void {
    const isBoost =
      this.isRidingDragon &&
      (this.virtualSprint || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'));
    const baseFov = this.isRidingDragon
      ? isBoost
        ? 76
        : 68
      : this.camMode === 'first_person'
      ? 66
      : this.isSprintingOnFoot
      ? 63
      : 58;
    const targetFov = baseFov + (this.settings.reducedMotion ? 0 : this.cameraFovPunch);
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov = THREE.MathUtils.damp(this.camera.fov, targetFov, 5.4, dt);
      this.camera.updateProjectionMatrix();
    }

    const focus = this.isRidingDragon ? this.fermixPos : this.playerPos;

    // Intelligent Target Lock framing that yields immediately to manual camera drag
    const locked = this.enemies.find((e) => e.id === this.lockedEnemyId && e.alive) ?? null;
    if (locked && !this.isDraggingCamera) {
      const desiredYaw = Math.atan2(focus.x - locked.pos.x, focus.z - locked.pos.z);
      let diff = desiredYaw - this.camYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.camYaw += diff * Math.min(1, dt * 4.8);
    }

    // Dynamic multi-enemy combat pull-back for wide tactical awareness when surrounded
    let nearbyFoes = 0;
    if (!this.isRidingDragon) {
      for (const e of this.enemies) {
        if (e.alive && !e.isFlying && e.pos.distanceTo(focus) < 16) nearbyFoes++;
      }
    }
    const desiredPull = nearbyFoes >= 5 ? 3.5 : nearbyFoes >= 3 ? 2.1 : 0;
    this.dynamicCamPull = THREE.MathUtils.damp(this.dynamicCamPull, desiredPull, 3.2, dt);

    if (this.camMode === 'first_person' && !this.isRidingDragon) {
      _camDesired.set(focus.x, focus.y + 1.85, focus.z);
      _lookDesired.set(
        focus.x - Math.sin(this.camYaw) * 10,
        focus.y + 1.85 - Math.sin(this.camPitch) * 10,
        focus.z - Math.cos(this.camYaw) * 10
      );
      this.currentCamPos.copy(_camDesired);
      this.currentLookAt.copy(_lookDesired);
    } else {
      const summonPull = this.summonCamPullTimer > 0 && !this.isRidingDragon ? 4.2 : 0;
      const userDistMult = Math.max(0.75, Math.min(1.35, this.settings.cameraDistance ?? 1.0));
      const dist =
        ((this.isRidingDragon ? this.camDist * 1.95 : this.camDist) + summonPull + this.dynamicCamPull) *
        userDistMult;
      const pivotY = this.isRidingDragon ? 3.8 : 2.1;
      const horiz = Math.cos(this.camPitch) * dist;
      const vert = Math.sin(this.camPitch) * dist + pivotY;

      _camDesired.set(
        focus.x + Math.sin(this.camYaw) * horiz,
        focus.y + vert,
        focus.z + Math.cos(this.camYaw) * horiz
      );

      // Multi-sample terrain / cliff clip-avoidance along camera arm
      let safeT = 1.0;
      for (let s = 1; s <= 4; s++) {
        const t = s * 0.25;
        const sx = THREE.MathUtils.lerp(focus.x, _camDesired.x, t);
        const sy = THREE.MathUtils.lerp(focus.y + pivotY, _camDesired.y, t);
        const sz = THREE.MathUtils.lerp(focus.z, _camDesired.z, t);
        const gFloor = groundHeightAt(sx, sz) + 1.35;
        if (sy < gFloor) {
          if (t < 0.95) {
            safeT = Math.min(safeT, Math.max(0.45, t - 0.1));
          } else {
            _camDesired.y = Math.max(_camDesired.y, gFloor);
          }
        }
      }
      if (safeT < 0.99) {
        _camDesired.x = THREE.MathUtils.lerp(focus.x, _camDesired.x, safeT);
        _camDesired.z = THREE.MathUtils.lerp(focus.z, _camDesired.z, safeT);
        const finalFloor = groundHeightAt(_camDesired.x, _camDesired.z) + 1.45;
        _camDesired.y = Math.max(_camDesired.y, finalFloor);
      }

      // Soft locked-target framing: keep both Jacky and locked target comfortably centered
      if (locked && !this.isDraggingCamera && !this.isRidingDragon) {
        _lookDesired.set(
          THREE.MathUtils.lerp(focus.x, locked.pos.x, 0.22),
          THREE.MathUtils.lerp(focus.y + pivotY, locked.pos.y + 1.6, 0.2),
          THREE.MathUtils.lerp(focus.z, locked.pos.z, 0.22)
        );
      } else {
        _lookDesired.set(focus.x, focus.y + pivotY, focus.z);
      }

      const dampLambda = this.mountTransitionTimer > 0 ? 5.2 : this.isRidingDragon ? 6.8 : 11.2;
      this.currentCamPos.x = THREE.MathUtils.damp(this.currentCamPos.x, _camDesired.x, dampLambda, dt);
      this.currentCamPos.y = THREE.MathUtils.damp(this.currentCamPos.y, _camDesired.y, dampLambda, dt);
      this.currentCamPos.z = THREE.MathUtils.damp(this.currentCamPos.z, _camDesired.z, dampLambda, dt);

      this.currentLookAt.x = THREE.MathUtils.damp(this.currentLookAt.x, _lookDesired.x, 12.5, dt);
      this.currentLookAt.y = THREE.MathUtils.damp(this.currentLookAt.y, _lookDesired.y, 12.5, dt);
      this.currentLookAt.z = THREE.MathUtils.damp(this.currentLookAt.z, _lookDesired.z, 12.5, dt);
    }

    if (this.screenShake > 0) {
      this.screenShake = Math.max(0, this.screenShake - dt * 1.6);
      const shakeAmp = this.settings.reducedMotion
        ? 0
        : this.screenShake * (this.settings.cameraShake ?? 0.75);
      this.camera.position.set(
        this.currentCamPos.x + (Math.random() - 0.5) * shakeAmp,
        this.currentCamPos.y + (Math.random() - 0.5) * shakeAmp,
        this.currentCamPos.z + (Math.random() - 0.5) * shakeAmp
      );
    } else {
      this.camera.position.copy(this.currentCamPos);
    }
    this.camera.lookAt(this.currentLookAt);
  }

  private collectMinimapBlips(): MinimapBlip[] {
    const blips: MinimapBlip[] = [];
    const px = this.playerPos.x;
    const pz = this.playerPos.z;
    const radarRange = this.skyWatchReportTimer > 0 ? 185 : 115;
    const rangeSq = radarRange * radarRange;

    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dx = e.pos.x - px;
      const dz = e.pos.z - pz;
      if (dx * dx + dz * dz < rangeSq) {
        blips.push({ x: e.pos.x, z: e.pos.z, kind: e.isBoss ? 'boss' : 'enemy' });
      }
    }
    for (const n of this.npcMeshes.values()) {
      if (!n.root.visible) continue;
      const dx = n.pos.x - px;
      const dz = n.pos.z - pz;
      if (dx * dx + dz * dz < rangeSq) {
        blips.push({ x: n.pos.x, z: n.pos.z, kind: n.role === 'merchant' ? 'merchant' : 'npc' });
      }
    }
    for (const s of this.flameShrines.values()) {
      const dx = s.pos.x - px;
      const dz = s.pos.z - pz;
      if (dx * dx + dz * dz < rangeSq) {
        blips.push({ x: s.pos.x, z: s.pos.z, kind: 'flame' });
      }
    }
    const activeEv = ALL_DYNAMIC_EVENTS[this.worldEventIndex];
    if (activeEv && !this.activeDynamicEventCompleted) {
      blips.push({ x: activeEv.pos.x, z: activeEv.pos.z, kind: 'world_event' });
    }
    for (const dung of this.secretDungeons.values()) {
      if (!dung.completed && Math.hypot(dung.pos.x - px, dung.pos.z - pz) < 120) {
        blips.push({ x: dung.pos.x, z: dung.pos.z, kind: 'dungeon' });
      }
    }
    blips.push({ x: this.fermixPos.x, z: this.fermixPos.z, kind: 'dragon' });
    return blips;
  }

  private emitHud(kingdom: KingdomId, timeLabel: string, weatherLabel: string): void {
    const activeChapter = CAMPAIGN_CHAPTERS[this.progress.currentChapterIndex];
    let objectiveDistance = 0;
    let objectiveBearing = 0;
    if (activeChapter) {
      const dx = activeChapter.targetPos.x - this.playerPos.x;
      const dz = activeChapter.targetPos.z - this.playerPos.z;
      objectiveDistance = Math.round(Math.hypot(dx, dz));
      objectiveBearing = Math.atan2(dx, dz) - (this.camYaw + Math.PI);
    }

    let activeBoss: LiveHUDState['activeBoss'] = null;
    for (const e of this.enemies) {
      if (e.isBoss && e.alive && e.pos.distanceTo(this.playerPos) < 42) {
        const bProf = getBossTacticalProfile(e.archetype);
        const activeMods = e.rematchModifiers ?? this.activeRematchModifiers;
        activeBoss = {
          id: e.id,
          name: e.name,
          title: e.title,
          hp: Math.ceil(e.hp),
          maxHp: e.maxHp,
          phase: e.phase,
          staggered: e.stunTimer > 0.1,
          telegraphLabel:
            (e.hornTelegraph ?? 0) > 0
              ? 'REINFORCEMENT HORN — Interrupt with Roar or Heavy Strike!'
              : e.telegraphTimer > 0 && e.isUnblockable
              ? 'UNBLOCKABLE CRIMSON STRIKE — Dodge Now!'
              : e.telegraphTimer > 0
              ? 'Heavy Strike Incoming — Timed Parry or Dodge!'
              : null,
          weaknessLabel: bProf ? bProf.weaknessLabel : undefined,
          strengthLabel: bProf ? bProf.strengthLabel : undefined,
          activeModifiers: activeMods.length > 0 ? activeMods : undefined,
          weaknessDiscovered: (this.progress.discoveredBossWeaknesses ?? []).includes(e.archetype),
          bossFinisherReady: e.hp <= e.maxHp * 0.18 && e.stunTimer > 0,
          arenaOpportunityLabel:
            this.bossArenaOpportunity && this.bossArenaOpportunity.active
              ? 'Aether Conduit Ready [E]'
              : null,
        };
        break;
      }
    }

    let lockedTarget: LiveHUDState['lockedTarget'] = null;
    if (this.lockedEnemyId) {
      const locked = this.enemies.find((e) => e.id === this.lockedEnemyId && e.alive);
      if (locked) {
        const pId = locked.personality ?? getEnemyPersonalityForArchetype(locked.archetype);
        const prof = ENEMY_PERSONALITIES[pId];
        const adaptedHint =
          (locked.adaptedTimer ?? 0) > 0 && locked.adaptedAgainst
            ? locked.adaptedAgainst === 'light'
              ? 'ADAPTED VS LIGHT · FLANK / HEAVY'
              : locked.adaptedAgainst === 'heavy'
              ? 'ADAPTED VS HEAVY · SWIFT / MAGIC'
              : 'ADAPTED VS MAGIC · STEEL / FLAME'
            : null;
        lockedTarget = {
          id: locked.id,
          name: locked.name,
          hp: Math.ceil(locked.hp),
          maxHp: locked.maxHp,
          distance: Math.round(locked.pos.distanceTo(this.playerPos)),
          staggered: locked.stunTimer > 0.12,
          isGuarding: locked.blockingTimer > 0.08,
          personalityLabel: prof.label,
          adaptedHint,
        };
      }
    }

    let nearLandmark: string | null = null;
    for (const lm of LANDMARKS) {
      if (Math.hypot(this.playerPos.x - lm.pos.x, this.playerPos.z - lm.pos.z) < 26) {
        nearLandmark = lm.name;
        break;
      }
    }

    const sp = this.getActiveDragonSpecies();
    const groundY = groundHeightAt(this.fermixPos.x, this.fermixPos.z);

    this.callbacks.onHudUpdate({
      hp: Math.ceil(this.hp),
      maxHp: this.maxHp,
      stamina: Math.ceil(this.stamina),
      maxStamina: this.maxStamina,
      magic: Math.ceil(this.magic),
      maxMagic: this.maxMagic,
      kingdom,
      kingdomName: KINGDOMS[kingdom].name,
      nearLandmark,
      isRidingDragon: this.isRidingDragon,
      activeDragonName: sp.name,
      activeDragonSpecial: sp.specialName,
      dragonSummoned: this.dragonSummoned,
      dragonAltitude: Math.max(0, Math.round(this.fermixPos.y - groundY)),
      dragonSpeed: this.dragonSpeed,
      dragonStamina: Math.ceil(this.dragonStamina),
      dragonMaxStamina: this.dragonMaxStamina,
      dragonFireCooldown: Number(this.dragonFireCd.toFixed(1)),
      dragonPulseCooldown: Number(this.dragonPulseCd.toFixed(1)),
      skillCooldowns: [
        Number(this.skillCooldowns[0].toFixed(1)),
        Number(this.skillCooldowns[1].toFixed(1)),
        Number(this.skillCooldowns[2].toFixed(1)),
        Number(this.skillCooldowns[3].toFixed(1)),
        Number(this.skillCooldowns[4].toFixed(1)),
      ],
      aetherionResonance: this.resonanceTimer > 0,
      zevurikaShieldActive: this.shieldTimer > 0,
      isBlocking: this.isBlocking,
      isAirborne: this.isAirborne,
      isSwimming: this.isSwimming,
      isDiving: this.isDiving,
      inDeepDiveZone: this.inDeepDiveZone,
      oxygen: Math.ceil(this.oxygen),
      maxOxygen: this.maxOxygen,
      isBoosting:
        (this.isRidingDragon &&
          this.dragonStamina > 2 &&
          (this.virtualSprint || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'))) ||
        this.dodgeTimer > 0,
      dragonCommandMode: this.dragonCommandMode,
      aerialAttackWarning: this.aerialAttackWarning,
      activeTrial: this.activeTrialState
        ? {
            id: this.activeTrialState.id,
            title: this.activeTrialState.title,
            mode: this.activeTrialState.mode,
            wave: this.activeTrialState.wave,
            totalWaves: this.activeTrialState.totalWaves,
            enemiesRemaining: this.trialEnemies.filter((e) => e.alive).length,
            elapsedSec: Number(this.activeTrialState.elapsedSec.toFixed(1)),
            score: this.activeTrialState.score,
            stageLabel: this.activeTrialState.stageLabel,
            puzzleProgress: this.activeTrialState.covenantPylons
              ? {
                  lit: this.activeTrialState.covenantPylons.filter((p) => p.lit).length,
                  total: this.activeTrialState.covenantPylons.length,
                }
              : undefined,
            styleConditionLabel: this.activeTrialState.crucibleDef?.styleConditionLabel,
          }
        : null,
      activeWorldEvent: (() => {
        const ev = ALL_DYNAMIC_EVENTS[this.worldEventIndex];
        if (!ev || this.activeDynamicEventCompleted) return null;
        const dist = Math.round(
          Math.hypot(this.playerPos.x - ev.pos.x, this.playerPos.z - ev.pos.z)
        );
        return {
          id: ev.id,
          title: ev.title,
          kingdom: ev.kingdom,
          description: ev.description,
          objectiveText: ev.objectiveText,
          pos: ev.pos,
          kind: ev.kind,
          distance: dist,
        };
      })(),
      activeForgottenRealm: (() => {
        for (const realm of FORGOTTEN_REALMS) {
          const d = Math.hypot(this.playerPos.x - realm.pos.x, this.playerPos.z - realm.pos.z);
          if (d < realm.radius + 8) {
            return { id: realm.id, name: realm.name, subtitle: realm.subtitle };
          }
        }
        return null;
      })(),
      combatCallout: this.combatCallout,
      chargedHeavyPct: this.chargedHeavyPct,
      dragonGlideActive: this.dragonGlideActive,
      nearestWildlifeName: this.getNearbyWildlifeForPhoto()?.name ?? null,
      dungeonProgress: (() => {
        for (const dung of this.secretDungeons.values()) {
          if (!dung.completed && this.playerPos.distanceTo(dung.pos) < 26) {
            return {
              id: dung.id,
              name: dung.name,
              runesLit: dung.runesLit.filter(Boolean).length,
              totalRunes: dung.runesLit.length,
            };
          }
        }
        return null;
      })(),
      flightChallengeProgress: (() => {
        if (!this.activeFlightCourseId || this.activeFlightCourseTimer <= 0) return null;
        const c = this.flightCourses.find((fc) => fc.id === this.activeFlightCourseId);
        if (!c) return null;
        return {
          courseId: c.id,
          courseName: c.name,
          difficulty: c.difficulty,
          current: c.rings.filter((r) => r.passed).length,
          total: c.rings.length,
          elapsedSec: Number(c.elapsedSec.toFixed(1)),
          multiplier: c.multiplier,
          score: c.score,
        };
      })(),
      cameraMode: this.camMode,
      compassHeading: this.camYaw,
      objectiveDistance,
      objectiveBearing,
      interactionPrompt: this.computeInteractionPrompt(),
      lockedTarget,
      activeBoss,
      timeOfDayLabel: timeLabel,
      weatherLabel,
      comboCount: this.comboStep,
      playerPos: { x: this.playerPos.x, z: this.playerPos.z },
      playerYaw: this.isRidingDragon ? this.fermixYaw : this.playerYaw,
      fermixPos: { x: this.fermixPos.x, z: this.fermixPos.z },
      minimapBlips: this.collectMinimapBlips(),
      perfStats: this.settings.showDevMonitor
        ? {
            fps: Math.round(this.currentFps),
            frameMs: Number(this.avgFrameMs.toFixed(1)),
            drawCalls: this.renderer.info.render.calls,
            triangles: this.renderer.info.render.triangles,
            dynamicScalePct: Math.round((this.settings.resolutionScale ?? 1) * this.dynamicScaleMult * 100),
            thermalState: this.thermalState,
          }
        : null,
      dragonSummon: (() => {
        const restriction = this.getDragonSummonRestriction();
        const dist = Math.round(this.playerPos.distanceTo(this.fermixPos));
        if (this.isRidingDragon) {
          return { state: 'riding' as const, cooldownSec: 0, reason: null, distance: 0 };
        }
        if (this.dragonSummonAnimTimer > 0) {
          return { state: 'summoning' as const, cooldownSec: 0, reason: null, distance: dist };
        }
        if (restriction) {
          return { state: 'restricted' as const, cooldownSec: 0, reason: restriction, distance: dist };
        }
        if (this.dragonSummonCooldown > 0) {
          return {
            state: 'cooldown' as const,
            cooldownSec: Number(this.dragonSummonCooldown.toFixed(1)),
            reason: null,
            distance: dist,
          };
        }
        return {
          state: dist <= 16 ? ('nearby' as const) : ('ready' as const),
          cooldownSec: 0,
          reason: null,
          distance: dist,
        };
      })(),
      dragonSynergyPct: Math.round(this.dragonSynergy),
      dragonShieldActive: this.dragonShieldTimer > 0,
      combatOpportunity: this.computeCombatOpportunity(),
      bossIntro: this.bossIntroState,
      canExecuteFinisher:
        this.dragonSynergy >= 70 ||
        this.enemies.some(
          (e) =>
            e.alive &&
            !e.isFlying &&
            e.pos.distanceTo(this.playerPos) <= 9.5 &&
            (e.stunTimer > 0.2 || e.hp <= e.maxHp * 0.24)
        ),
      // Expansion VII — The War of Dragons Live HUD State
      dragonCommandCooldowns: {
        sweep: Number(this.dragonSweepCd.toFixed(1)),
        shield: Number(this.dragonShieldCd.toFixed(1)),
        roar: Number(this.dragonRoarCd.toFixed(1)),
        aerialSupport: Number(this.dragonAerialSupportCd.toFixed(1)),
        skyWatch: Number(this.dragonSkyWatchCd.toFixed(1)),
        focus: Number(this.dragonFocusCd.toFixed(1)),
      },
      activeWarEncounter: this.activeWarState
        ? (() => {
            const w = this.activeWarState;
            const allyPct =
              this.battlefieldAllies.length > 0
                ? Math.round(
                    (this.battlefieldAllies.reduce((sum, a) => sum + a.hp, 0) /
                      Math.max(1, this.battlefieldAllies.reduce((sum, a) => sum + a.maxHp, 0))) *
                      100
                  )
                : 100;
            let optStatus: 'active' | 'done' | 'failed' = 'active';
            if (w.def.optionalObjectiveKind === 'allies_healthy') {
              optStatus = allyPct >= 50 ? 'active' : 'failed';
            } else if (w.def.optionalObjectiveKind === 'rescue_first') {
              optStatus = w.commanderDefeatedBeforeCaptives
                ? 'failed'
                : w.captivesRescued >= w.def.captivesToRescue
                ? 'done'
                : 'active';
            } else if (w.def.optionalObjectiveKind === 'fast_commander') {
              optStatus = w.hornInterrupted ? 'done' : w.elapsedSec > w.def.goldTimeSec ? 'failed' : 'active';
            } else if (w.def.optionalObjectiveKind === 'hazard_kill') {
              optStatus = w.hazardTriggered ? 'done' : 'active';
            } else if (w.def.optionalObjectiveKind === 'dragon_finisher') {
              optStatus = w.dragonFinisherUsed ? 'done' : 'active';
            }
            return {
              id: w.def.id,
              title: w.def.title,
              commanderName: w.def.commanderName,
              commanderAlive: !w.commanderDefeated,
              siegeDestroyed: w.siegeDestroyed,
              siegeTotal: w.def.siegeTargets,
              siegeLabel: w.def.siegeLabel,
              captivesRescued: w.captivesRescued,
              captivesTotal: w.def.captivesToRescue,
              enemiesRemaining: this.trialEnemies.filter((e) => e.alive).length,
              alliesHealthyPct: allyPct,
              optionalText: w.def.optionalObjectiveText,
              optionalStatus: optStatus,
              elapsedSec: Number(w.elapsedSec.toFixed(1)),
            };
          })()
        : null,
      activeTrainingDrill: this.activeTrainingState
        ? {
            id: this.activeTrainingState.def.id,
            title: this.activeTrainingState.def.title,
            goalLabel: this.activeTrainingState.def.goalLabel,
            current: this.activeTrainingState.currentCount,
            target: this.activeTrainingState.def.targetCount,
            elapsedSec: Number(this.activeTrainingState.elapsedSec.toFixed(1)),
          }
        : null,
      battlefieldDialogue: this.battlefieldDialogue,
      skyWatchReport: this.skyWatchReport,
      spellBladeInfusionSec: Number(this.spellBladeInfusionTimer.toFixed(1)),
      riposteReady: this.parryCounterTimer > 0,
      victoryCelebration: this.victoryCelebration,
      combatTelemetry: {
        lastTimingLabel: this.lastTimingLabel,
        timingQuality: this.lastTimingQuality,
        accuracyPct:
          this.swingsAttempted > 0
            ? Math.min(100, Math.round((this.swingsLanded / this.swingsAttempted) * 100))
            : 100,
        swingsLanded: this.swingsLanded,
        swingsAttempted: this.swingsAttempted,
        parryWindowActive: this.parryWindowTimer > 0,
        unblockableWarning: this.unblockableWarningActive,
        bufferedAction: this.bufferedAction,
        isSprinting: this.isSprintingOnFoot,
      },
      momentum: (() => {
        const mTier = this.getMomentumTier();
        const styleNow = this.getActiveStyleBonuses();
        return {
          value: Math.round(this.momentum),
          tier: mTier.tier,
          tierLabel: mTier.label,
          surgeReady: this.momentum >= 85,
          varietyStreak: this.varietyStreak,
          activeStyle: styleNow.id,
          activeStyleName: styleNow.name,
        };
      })(),
      damageNumbers: (() => {
        const out: FloatingDamageNumber[] = [];
        if (!this.settings.showDamageNumbers || this.floatingDamages.length === 0) return out;
        for (let i = 0; i < this.floatingDamages.length; i++) {
          const fd = this.floatingDamages[i];
          this.projScratch.set(fd.wx, fd.wy, fd.wz).project(this.camera);
          if (this.projScratch.z > 1 || this.projScratch.z < -1) continue;
          const xPct = (this.projScratch.x * 0.5 + 0.5) * 100;
          const yPct = (-this.projScratch.y * 0.5 + 0.5) * 100;
          if (xPct < 2 || xPct > 98 || yPct < 4 || yPct > 94) continue;
          out.push({
            id: fd.id,
            xPct: Number(xPct.toFixed(1)),
            yPct: Number(yPct.toFixed(1)),
            value: fd.value,
            kind: fd.kind,
            label: fd.label,
            age: Math.min(1, Number((fd.life / fd.maxLife).toFixed(2))),
          });
        }
        return out;
      })(),
      finisherBanner: this.finisherBanner,
      signatureMove: (() => {
        const unlocked = this.progress.unlockedSignatures ?? ['sig_zephyr_flurry'];
        const styleId = this.progress.activeFightingStyle ?? 'swift_blade';
        const pref = this.progress.activeSignatureId
          ? getAnyStyleSignatureById(this.progress.activeSignatureId)
          : getStyleSignatureForStyle(styleId);
        const sig = unlocked.includes(pref.id)
          ? pref
          : getAnyStyleSignatureById((unlocked[0] as StyleSignatureId) ?? 'sig_zephyr_flurry');
        const isUnlocked = unlocked.includes(sig.id);
        const branchReady = this.signatureBranchTimer > 0 && Boolean(this.signatureBranchId);
        const branchLabel =
          branchReady && this.signatureBranchId
            ? SIGNATURE_BRANCH_LABELS[this.signatureBranchId] ?? 'Follow-Up'
            : null;
        return {
          id: sig.id,
          name: sig.name,
          momentumCost: sig.momentumCost,
          cooldownSec: Number(this.signatureCooldown.toFixed(1)),
          ready:
            branchReady ||
            (isUnlocked && this.signatureCooldown <= 0 && this.momentum >= sig.momentumCost),
          unlocked: isUnlocked,
          accentHex: sig.accentHex,
          branchReady,
          branchLabel,
          parryEmpowered: this.parryCounterTimer > 0 && sig.id === 'sig_tempest_counter',
          isAerialReady:
            this.isAirborne &&
            (sig.id === 'sig_titan_cataclysm' || sig.id === 'sig_fermix_cataclysm'),
          isFermixAssisted: sig.id === 'sig_fermix_cataclysm',
        };
      })(),
      fermixStatus: (() => {
        const bondLvl = computeDragonBondLevel(this.progress.dragonBondXp ?? 0).level;
        const bondMilestoneLabel =
          bondLvl >= 12
            ? 'Bond Lv 12 · Legend Beyond Limits'
            : bondLvl >= 10
            ? 'Bond Lv 10 · Eternal Twin Flame'
            : bondLvl >= 8
            ? 'Bond Lv 8 · Sovereign Sky-Twin'
            : bondLvl >= 5
            ? 'Bond Lv 5 · Aegis Sentinel'
            : bondLvl >= 3
            ? 'Bond Lv 3 · Ember Vanguard'
            : `Bond Lv ${bondLvl} · Awakening`;
        return {
          behaviorLabel: this.isRidingDragon ? 'Sky Mount Active' : this.fermixBehaviorLabel,
          bondMilestoneLabel,
          interceptReady:
            bondLvl >= 10 ? this.dragonCounterInterceptCd <= 0 : this.emergencyWardCooldown <= 0,
        };
      })(),
      flightMastery: {
        barrelRollCooldown: Number(this.barrelRollCooldown.toFixed(1)),
        diveBoostActive: this.isRidingDragon && this.dragonGlideActive && this.fermixPitch < -0.15,
        precisionLandingReady:
          this.isRidingDragon &&
          this.fermixPos.y - groundHeightAt(this.fermixPos.x, this.fermixPos.z) < 8.5,
        activeSkyCurrent: this.activeSkyCurrentLabel,
      },
      crucibleFlasksRemaining: this.crucibleFlasksRemaining,
      ascendedDragon: {
        infernoWingGuardSec: Number(this.infernoWingGuardTimer.toFixed(1)),
        infernoWingGuardCd: Number(this.infernoWingGuardCd.toFixed(1)),
        celestialDiveCd: Number(this.celestialDiveCd.toFixed(1)),
        elderRoarCd: Number(this.elderRoarCd.toFixed(1)),
        lastStandCd: Number(this.lastStandCd.toFixed(1)),
        pursuitReady:
          this.twinFlamePursuitCd <= 0 &&
          (this.progress.unlockedAscendedDragonAbilities ?? []).includes('twin_flame_pursuit'),
      },
      activeFestivalName: this.activeFestivalName,
      activeFrontierZone: (() => {
        const activated = this.progress.activatedFrontierMechanisms ?? [];
        for (const fz of this.frontierZoneMeshes.values()) {
          if (this.playerPos.distanceTo(fz.pos) < fz.def.radius + 14) {
            const done = fz.def.mechanisms.filter((m) => activated.includes(m.id)).length;
            return {
              id: fz.def.id,
              name: fz.def.name,
              subtitle: fz.def.subtitle,
              mechanismsDone: done,
              mechanismsTotal: fz.def.mechanisms.length,
            };
          }
        }
        return null;
      })(),
      nearbyCampSite: (() => {
        if (!this.adventurerCampObj || this.playerPos.distanceTo(this.adventurerCampObj.pos) >= 20) {
          return null;
        }
        const activeId = this.progress.campState?.activeLocation ?? 'camp_aurevian_overlook';
        const site = CAMP_SITES.find((s) => s.id === activeId) ?? CAMP_SITES[0];
        return {
          id: site.id,
          name: site.name,
          isCurrentCamp: true,
        };
      })(),
      activeExpeditionCompanion: (() => {
        const expKey = this.progress.activeExpeditionCompanion;
        if (!expKey) return null;
        const exp = COMPANION_EXPEDITIONS.find(
          (e) => e.companionId === expKey || e.id === expKey
        );
        if (!exp) return null;
        const cdPct = Math.max(
          0,
          Math.min(100, Math.round((1 - this.companionSupportCd / Math.max(1, exp.abilityCooldownSec)) * 100))
        );
        return {
          id: exp.companionId,
          name: exp.companionName,
          abilityName: exp.abilityName,
          cooldownPct: cdPct,
        };
      })(),
      livingWorldCallout: this.livingWorldCallout,
      activeCombatObjectiveLabel:
        this.activeTrialState?.mode === 'world_raid'
          ? `${this.activeTrialState.raidDef?.bossName} · ${this.activeTrialState.raidDef?.mechanicTitle}`
          : this.activeTrialState?.mode === 'champion_trial'
          ? `${this.activeTrialState.championDef?.title} (${(this.activeTrialState.championTier ?? 'standard').toUpperCase()})`
          : this.activeTrialState?.mode === 'grandmaster_exam'
          ? this.activeTrialState.grandmasterDef?.optionalObjectiveLabel ?? null
          : this.activeDragonCoopTrial
          ? `${this.activeDragonCoopTrial.def.title} (${this.activeDragonCoopTrial.rings.filter((r) => r.passed).length}/${this.activeDragonCoopTrial.rings.length} Beacons · ${this.activeDragonCoopTrial.elapsedSec.toFixed(1)}s)`
          : null,
      // Expansion XIV HUD Telemetry
      activeInfiniteRegion: (() => {
        const solved = this.progress.solvedInfinitePuzzles ?? [];
        for (const ir of this.infiniteRegionMeshes.values()) {
          if (this.playerPos.distanceTo(ir.pos) < ir.def.radius + 16) {
            return {
              id: ir.def.id,
              name: ir.def.name,
              subtitle: ir.def.subtitle,
              puzzlesDone: ir.def.puzzles.filter((p) => solved.includes(p.id)).length,
              puzzlesTotal: ir.def.puzzles.length,
            };
          }
        }
        return null;
      })(),
      activeRaidState:
        this.activeTrialState?.mode === 'world_raid' && this.activeTrialState.raidDef
          ? {
              id: this.activeTrialState.raidDef.id,
              title: this.activeTrialState.raidDef.bossName,
              phase: this.activeTrialState.raidPhase ?? 1,
              totalPhases: this.activeTrialState.raidDef.phases,
              objectiveLabel: this.activeTrialState.raidDef.mechanicTitle,
              structuresRemaining: (this.activeTrialState.raidStructures ?? []).filter((s) => !s.cleared).length,
              structuresTotal: (this.activeTrialState.raidStructures ?? []).length || 3,
              sealIntegrityPct: Math.round(this.activeTrialState.raidSealIntegrity ?? 100),
              ritualProgressPct: 0,
              fermixAssistLabel: this.activeTrialState.raidFermixAssist ?? this.activeTrialState.raidDef.fermixCoopRole,
              elapsedSec: Math.round(this.activeTrialState.elapsedSec),
            }
          : null,
      activeChampionMetrics:
        this.activeTrialState?.mode === 'champion_trial' && this.activeTrialState.championDef
          ? (() => {
              const acc = Math.min(
                100,
                Math.round(
                  (Math.max(1, this.swingsLanded - (this.activeTrialState.championStartLanded ?? 0)) /
                    Math.max(1, this.swingsAttempted - (this.activeTrialState.championStartSwings ?? 0))) *
                    100
                )
              );
              const variety = Math.min(100, 45 + (this.comboStep + (this.activeTrialState.championCombos ?? 0)) * 9);
              const defense = Math.min(
                100,
                50 + ((this.activeTrialState.championParries ?? 0) + (this.activeTrialState.championDodges ?? 0)) * 12
              );
              return {
                challengeId: this.activeTrialState.championDef.id,
                title: this.activeTrialState.championDef.title,
                tier: this.activeTrialState.championTier ?? 'standard',
                scoreEstimate: Math.round(((acc + variety + defense) / 3) * 18.5),
                timingPct: acc,
                varietyPct: variety,
                defensePct: defense,
              };
            })()
          : null,
      activeWindCondition: this.activeWindCondition ? this.activeWindCondition.label : null,
      // Expansion XV — The Eternal Crown Live HUD Telemetry
      activeAncientRegion: (() => {
        const solved = this.progress.solvedAncientPuzzles ?? [];
        const read = this.progress.readAncientInscriptions ?? [];
        for (const ar of this.ancientRegionMeshes.values()) {
          if (this.playerPos.distanceTo(ar.pos) < ar.def.radius + 16) {
            return {
              id: ar.def.id,
              name: ar.def.name,
              civilization: ar.def.civilizationName,
              puzzlesDone: ar.def.puzzles.filter((p) => solved.includes(p.id)).length,
              puzzlesTotal: ar.def.puzzles.length,
              inscriptionsDone: ar.def.inscriptions.filter((i) => read.includes(i.id)).length,
              inscriptionsTotal: ar.def.inscriptions.length,
            };
          }
        }
        return null;
      })(),
      activeSiegeState:
        this.activeTrialState?.mode === 'siege_op' && this.activeTrialState.siegeDef
          ? {
              id: this.activeTrialState.siegeDef.id,
              title: this.activeTrialState.siegeDef.title,
              stage: this.activeTrialState.wave,
              totalStages: this.activeTrialState.totalWaves,
              objectiveLabel: this.activeTrialState.stageLabel ?? this.activeTrialState.siegeDef.category,
              civiliansSafePct: Math.round(this.activeTrialState.siegeCiviliansPct ?? 100),
              timeRemainingSec: Math.max(
                0,
                Math.round(this.activeTrialState.siegeDef.timeLimitSec - this.activeTrialState.elapsedSec)
              ),
              chainedFollowUp: Boolean(this.activeTrialState.siegeChained),
            }
          : null,
      activeArenaState:
        this.activeTrialState?.mode === 'eternal_arena' && this.activeTrialState.eternalArenaDef
          ? {
              formatId: this.activeTrialState.eternalArenaDef.id,
              title: this.activeTrialState.eternalArenaDef.title,
              division: (this.progress.eternalArenaLadder?.division ?? 'initiate') as ArenaDivisionId,
              streak: this.progress.eternalArenaLadder?.currentStreak ?? 0,
              parries: this.activeTrialState.championParries ?? 0,
              accuracyPct: Math.min(
                100,
                Math.round(
                  (Math.max(1, this.swingsLanded - (this.activeTrialState.championStartLanded ?? 0)) /
                    Math.max(1, this.swingsAttempted - (this.activeTrialState.championStartSwings ?? 0))) *
                    100
                )
              ),
              optionalGoal: this.activeTrialState.eternalArenaDef.optionalGoalLabel,
              optionalDone: (this.activeTrialState.championParries ?? 0) >= 2 || (this.activeTrialState.championDragonAssists ?? 0) >= 2,
            }
          : null,
      activeCompanionTeam: (() => {
        const compId = this.progress.activeExpeditionCompanion;
        if (!compId) return null;
        const prof = COMPANION_ALLIANCE_PROFILES.find((c) => c.companionId === compId);
        if (!prof) return null;
        return {
          companionId: prof.companionId,
          name: prof.name,
          tactic: this.progress.companionTacticMode ?? 'balanced',
          statusLabel: prof.role,
          assistReady: this.zevurikaCooldown <= 0.2,
        };
      })(),
      kingdomThreatLevel: this.progress.kingdomThreatLevels?.[kingdom] ?? 18,
      touchTimingHint: this.touchTimingHintTimer > 0 ? this.touchTimingHint : null,
      toastMessage: this.toastMessage,
    });
  }

  private computeCombatOpportunity(): LiveHUDState['combatOpportunity'] {
    if (this.parryCounterTimer > 0) {
      return {
        label: 'COUNTER OPENING',
        hint: 'Strike now for 2x Counterattack!',
        kind: 'counter',
      };
    }
    if (this.bossAdaptedHintTimer > 0) {
      return {
        label: 'BOSS ADAPTED',
        hint: `${this.bossAdaptedName} guards light spam — use Heavy, Magic, or Fermix!`,
        kind: 'adapt',
      };
    }
    const execTarget = this.enemies.find(
      (e) =>
        e.alive &&
        !e.isFlying &&
        e.pos.distanceTo(this.playerPos) <= 9.5 &&
        (e.stunTimer > 0.25 || e.hp <= e.maxHp * 0.24)
    );
    if (execTarget) {
      return {
        label: 'FINISHER READY',
        hint: `Press [Z] or Team Strike to finish ${execTarget.name}!`,
        kind: 'finisher',
      };
    }
    if (this.dragonSynergy >= 70 && !this.isRidingDragon) {
      return {
        label: 'ASH & FLAME READY',
        hint: 'Press [Z] or Finisher for Coordinated Dragon Strike!',
        kind: 'dragon',
      };
    }
    const guardingFoe = this.enemies.find(
      (e) => e.alive && !e.isFlying && e.blockingTimer > 0.2 && e.pos.distanceTo(this.playerPos) <= 9.5
    );
    if (guardingFoe) {
      return {
        label: 'GUARD UP',
        hint: `Break ${guardingFoe.name}’s guard with Heavy Attack (RMB)!`,
        kind: 'break',
      };
    }
    for (const h of this.combatHazards) {
      if (!h.active || h.kind === 'barricade') continue;
      if (h.pos.distanceTo(this.playerPos) <= 15) {
        const foeNearHazard = this.enemies.some((e) => e.alive && e.pos.distanceTo(h.pos) <= 9.5);
        if (foeNearHazard) {
          return {
            label: h.kind === 'ember_barrel' ? 'EXPLOSIVE BARREL' : 'AETHER CRYSTAL',
            hint:
              h.kind === 'ember_barrel'
                ? 'Strike or blast barrel to scorch nearby foes!'
                : 'Shatter crystal to stun surrounding enemies!',
            kind: 'hazard',
          };
        }
      }
    }
    if (!this.isRidingDragon) {
      let nearbyCount = 0;
      for (const e of this.enemies) {
        if (e.alive && !e.isFlying && e.pos.distanceTo(this.playerPos) <= 11) nearbyCount++;
      }
      if (nearbyCount >= 3) {
        return {
          label: 'SURROUNDED',
          hint: 'Call Fermix [X], Sweep Flame, or Aegis Ward!',
          kind: 'dragon',
        };
      }
    }
    return null;
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private tick = (): void => {
    if (this.disposed) return;

    const now = performance.now();
    // Respect Target FPS (30 / 60 / 90 / 120) & Frame Pacing mode on hardware GPUs
    const effectiveTargetFps =
      this.thermalState === 'Cooling'
        ? Math.min(this.settings.targetFps, 30)
        : this.settings.targetFps;
    if (!this.isSoftwareGl && effectiveTargetFps < 120) {
      const pacingSlack = this.settings.framePacing === 'low_latency' ? 0.6 : 1.8;
      const minInterval = 1000 / effectiveTargetFps - pacingSlack;
      if (now - this.lastRenderTime < minInterval) {
        this.frameId = requestAnimationFrame(this.tick);
        return;
      }
    }
    const frameDeltaMs = now - this.lastRenderTime;
    this.lastRenderTime = now;
    if (frameDeltaMs > 0.5 && frameDeltaMs < 250) {
      this.avgFrameMs = this.avgFrameMs * 0.92 + Math.min(80, frameDeltaMs) * 0.08;
      this.currentFps = 1000 / Math.max(1, this.avgFrameMs);
    }

    // Dynamic Resolution & Thermal-Aware Performance Governor for stable Android frame pacing
    if (
      !this.isSoftwareGl &&
      (this.settings.dynamicResolution || this.settings.thermalScaling) &&
      !this.paused
    ) {
      this.dynResCheckAccum += frameDeltaMs / 1000;
      if (this.dynResCheckAccum > 2.0) {
        this.dynResCheckAccum = 0;
        const budgetMs = 1000 / Math.min(60, this.settings.targetFps || 60);
        if (this.avgFrameMs > budgetMs * 1.32) {
          this.thermalPressure = Math.min(6, this.thermalPressure + 1);
          if (this.settings.dynamicResolution && this.dynamicScaleMult > 0.64) {
            this.dynamicScaleMult = Math.max(0.62, this.dynamicScaleMult - 0.08);
          }
          if (this.settings.thermalScaling) {
            this.thermalState = this.thermalPressure >= 4 ? 'Cooling' : 'Adapting';
          }
          this.applyGraphicsSettings(this.settings);
        } else if (this.avgFrameMs < budgetMs * 0.88) {
          this.thermalPressure = Math.max(0, this.thermalPressure - 1);
          const prevThermal = this.thermalState;
          this.thermalState =
            this.thermalPressure >= 4
              ? 'Cooling'
              : this.thermalPressure >= 2
              ? 'Adapting'
              : 'Optimal';
          const needsScaleUp = this.settings.dynamicResolution && this.dynamicScaleMult < 1.0;
          if (needsScaleUp) {
            this.dynamicScaleMult = Math.min(1.0, this.dynamicScaleMult + 0.06);
          }
          if (needsScaleUp || prevThermal !== this.thermalState) {
            this.applyGraphicsSettings(this.settings);
          }
        }
      }
    }

    const rawDt = Math.min(0.06, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    let dt = rawDt;
    if (this.hitStopTimer > 0) {
      this.hitStopTimer = Math.max(0, this.hitStopTimer - rawDt);
      dt = rawDt * 0.14;
    } else if (this.finisherSlowMoTimer > 0) {
      this.finisherSlowMoTimer = Math.max(0, this.finisherSlowMoTimer - rawDt);
      dt = rawDt * 0.28;
    }

    if (!this.paused) {
      this.elapsed += dt;
      if (this.toastTimer > 0) {
        this.toastTimer -= rawDt;
        if (this.toastTimer <= 0) this.toastMessage = null;
      }

      const kingdom = getKingdomAt(this.playerPos.x, this.playerPos.z);
      this.updatePlayerAndDragon(dt);
      this.updateZevurikaCompanion(dt);
      this.updateWarAndTraining(dt);
      const inCombat = this.updateEnemies(dt);
      this.updateProjectilesAndParticles(dt);
      const { timeLabel, weatherLabel } = this.updateLivingWorld(dt, kingdom);
      this.updateCamera(dt);
      const isCelebration = this.progress.awakenedFlames.includes(kingdom);
      this.audio.setMood(kingdom, inCombat, {
        isFlying: this.isRidingDragon,
        isUnderwater: this.isDiving,
        isCelebration,
        weather:
          this.settings.weatherMode === 'auto'
            ? KINGDOMS[kingdom].defaultWeather
            : this.settings.weatherMode,
      });

      if (this.signatureCooldown > 0) {
        this.signatureCooldown = Math.max(0, this.signatureCooldown - dt);
      }
      if (this.signatureBranchTimer > 0) {
        this.signatureBranchTimer = Math.max(0, this.signatureBranchTimer - dt);
        if (this.signatureBranchTimer <= 0) this.signatureBranchId = null;
      }
      if (this.barrelRollCooldown > 0) {
        this.barrelRollCooldown = Math.max(0, this.barrelRollCooldown - dt);
      }
      if (this.dragonCounterInterceptCd > 0) {
        this.dragonCounterInterceptCd = Math.max(0, this.dragonCounterInterceptCd - dt);
      }
      if (this.emergencyWardCooldown > 0) {
        this.emergencyWardCooldown = Math.max(0, this.emergencyWardCooldown - dt);
      }
      if (this.infernoWingGuardTimer > 0) {
        this.infernoWingGuardTimer = Math.max(0, this.infernoWingGuardTimer - dt);
      }
      if (this.infernoWingGuardCd > 0) {
        this.infernoWingGuardCd = Math.max(0, this.infernoWingGuardCd - dt);
      }
      if (this.celestialDiveCd > 0) {
        this.celestialDiveCd = Math.max(0, this.celestialDiveCd - dt);
      }
      if (this.elderRoarCd > 0) {
        this.elderRoarCd = Math.max(0, this.elderRoarCd - dt);
      }
      if (this.lastStandCd > 0) {
        this.lastStandCd = Math.max(0, this.lastStandCd - dt);
      }
      if (this.twinFlamePursuitCd > 0) {
        this.twinFlamePursuitCd = Math.max(0, this.twinFlamePursuitCd - dt);
      }
      if (this.cameraFovPunch > 0.02) {
        this.cameraFovPunch = THREE.MathUtils.damp(this.cameraFovPunch, 0, 5.8, dt);
      } else {
        this.cameraFovPunch = 0;
      }

      // Expansion XV — Animate Ancient Civilizations, Dragon Sanctuaries, Proximity Discovery & Touch Timing Overlay Decay
      for (const ar of this.ancientRegionMeshes.values()) {
        ar.orb.rotation.y += dt * 0.7;
        ar.ring.rotation.z += dt * 0.45;
        if (!ar.discovered && this.playerPos.distanceTo(ar.pos) < ar.def.radius) {
          ar.discovered = true;
          this.audio.playAncientCivMotif(ar.def.kingdom);
          this.showToast(`Ancient Civilization Discovered: ${ar.def.name} (${ar.def.civilizationName})!`, 5.0);
          this.callbacks.onDiscoverAncientRegion?.(ar.def.id, ar.def.name);
        }
      }
      for (const san of this.dragonSanctuaryMeshes.values()) {
        san.crystal.rotation.y += dt * 0.9;
        san.ring.rotation.z -= dt * 0.55;
      }
      if (this.touchTimingHintTimer > 0) {
        this.touchTimingHintTimer = Math.max(0, this.touchTimingHintTimer - rawDt);
        if (this.touchTimingHintTimer <= 0) this.touchTimingHint = null;
      }

      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.08) {
        this.hudEmitAccum = 0;
        this.emitHud(kingdom, timeLabel, weatherLabel);
      }
    } else if (this.photoModeActive && this.photoCameraPath !== 'none') {
      // Expansion XIV & XV — Smooth Cinematic Photo Storytelling Camera Paths while paused in Photo Studio
      this.photoPathPhase += rawDt;
      if (this.photoCameraPath === 'orbit_slow') {
        this.photoOrbitYaw += rawDt * 0.34;
      } else if (this.photoCameraPath === 'hero_dolly') {
        this.photoDistance = 6.5 + Math.sin(this.photoPathPhase * 0.75) * 2.6;
        this.photoOrbitYaw += rawDt * 0.12;
      } else if (this.photoCameraPath === 'sky_sweep') {
        this.photoOrbitYaw += rawDt * 0.25;
        this.photoOrbitPitch = 0.28 + Math.sin(this.photoPathPhase * 0.65) * 0.22;
      } else if (this.photoCameraPath === 'crown_pan') {
        this.photoOrbitYaw += rawDt * 0.22;
        this.photoOrbitPitch = 0.18 + Math.sin(this.photoPathPhase * 0.5) * 0.14;
      } else if (this.photoCameraPath === 'epic_pullback') {
        this.photoDistance = Math.min(13.5, 4.8 + (this.photoPathPhase % 7.5) * 1.15);
        this.photoOrbitYaw += rawDt * 0.16;
      }
      this.applyPhotoPoseAndCamera();
    }

    if (this.usePostProcessing && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);

    const el = this.renderer.domElement;
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    el.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mouseup', this.onMouseUp);
    el.removeEventListener('touchstart', this.onTouchStart);
    el.removeEventListener('touchmove', this.onTouchMove);
    el.removeEventListener('touchend', this.onTouchEnd);
    el.removeEventListener('touchcancel', this.onTouchEnd);
    el.removeEventListener('wheel', this.onWheel);
    el.removeEventListener('contextmenu', this.onContextMenu);
    el.removeEventListener('webglcontextlost', this.onContextLost);
    el.removeEventListener('webglcontextrestored', this.onContextRestored);

    this.audio.dispose();
    this.textures.disposeAll();
    if (this.composer) {
      this.composer.dispose();
      this.composer = null;
      this.bloomPass = null;
    }
    this.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material?.dispose();
        }
      }
    });
    this.renderer.dispose();
    if (el.parentNode) el.parentNode.removeChild(el);
  }
}
