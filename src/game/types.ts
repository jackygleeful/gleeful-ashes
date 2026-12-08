export type KingdomId =
  | 'aurevian'
  | 'silverwyn'
  | 'ebonreach'
  | 'thornhelm'
  | 'drakemoor';

export type WeatherType = 'clear' | 'rain' | 'snow' | 'ash' | 'spores';

export type CameraViewMode = 'third_person' | 'first_person';

export type GraphicsQuality = 'battery_saver' | 'low' | 'medium' | 'high' | 'ultra';

export type TouchLayoutPreset = 'standard' | 'compact' | 'left_handed';

export type ColorblindMode = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'high_contrast';

export type FramePacingMode = 'vsync' | 'balanced' | 'low_latency';

export interface TouchClusterOffset {
  x: number;
  y: number;
}

export interface DeviceCapabilitiesInfo {
  isMobile: boolean;
  isAndroid: boolean;
  isIOS: boolean;
  cores: number;
  memoryGb: number;
  gpuRenderer: string;
  isSoftwareGl: boolean;
  estimatedMaxRefreshHz: 60 | 90 | 120;
  recommendedPreset: GraphicsQuality;
  tierLabel: string;
  lowResourceWarning: string | null;
}

export interface DragonCustomizationEntry {
  scaleColorHex: string | null;
  fireColorHex: string | null;
  upgradeRank: number; // 0..5
}

export type GameScreen = 'menu' | 'playing' | 'epilogue' | 'credits';

export type CombatDifficulty = 'story' | 'normal' | 'hard' | 'legendary';

export type ActiveModal =
  | null
  | 'map'
  | 'quests'
  | 'quest_board'
  | 'character'
  | 'dragons'
  | 'trials'
  | 'photo'
  | 'shop'
  | 'camp'
  | 'festival'
  | 'relic_codex'
  | 'pause'
  | 'settings'
  | 'save'
  | 'load'
  | 'credits'
  | 'ngplus';

export type DragonCommandMode =
  | 'follow'
  | 'stay'
  | 'patrol'
  | 'defend'
  | 'hold'
  | 'focus'
  | 'protect_ally';

export type DragonActionCommand =
  | DragonCommandMode
  | 'return'
  | 'summon'
  | 'recall'
  | 'roar'
  | 'fire'
  | 'sweep'
  | 'shield'
  | 'team_finisher'
  | 'focus_target'
  | 'protect_ally'
  | 'hold_position'
  | 'aerial_support'
  | 'sky_watch'
  // Expansion XII — Ascended Fermix Abilities
  | 'inferno_wing_guard'
  | 'celestial_flame_dive'
  | 'twin_flame_pursuit'
  | 'elder_dragon_roar'
  // Expansion XIII — Contextual Ground & Aerial Co-op Support
  | 'co_op_launch'
  | 'ember_beacon'
  | 'guardian_perch'
  // Expansion XIV — Legendary Guardian Cooperation
  | 'taunt_aggro'
  | 'guard_objective'
  | 'mechanism_assist'
  // Expansion XV — Fermix Ancient Guardian's Legacy Tactical Commands
  | 'defend_location'
  | 'distract_enemy'
  | 'assist_objective'
  | 'hold_aerial'
  | 'coop_strike';

export interface DragonCombatUpgrades {
  flameBreath: number; // 0..5 (Exp VII expanded from 3 to 5)
  clawTail: number;    // 0..5
  aegisWard: number;   // 0..5
  teamSynergy: number; // 0..5
}

export type FightingStyleId =
  | 'swift_blade'
  | 'heavy_vanguard'
  | 'arcane_warrior'
  | 'dragon_guardian';

export type StyleSignatureId =
  | 'sig_zephyr_flurry'
  | 'sig_sunder_quake'
  | 'sig_aether_converge'
  | 'sig_draconic_ascension'
  // Expansion XI — Second Signature Tier (Branching, Parry-Counter, Aerial & Fermix-Assisted)
  | 'sig_tempest_counter'
  | 'sig_titan_cataclysm'
  | 'sig_astral_judgment'
  | 'sig_fermix_cataclysm';

export type BossModifierId =
  | 'mod_iron_will'
  | 'mod_relentless'
  | 'mod_fragile_edge'
  | 'mod_flame_bond'
  // Expansion XI — Legendary Crucible Modifiers
  | 'mod_scarce_flasks'
  | 'mod_aegis_bastion'
  | 'mod_vanguard_reinforcements'
  | 'mod_lone_blade';

export type MasterySpecializationId =
  | 'sword'
  | 'magic'
  | 'defense'
  | 'mobility'
  | 'dragon_coop';

export interface CrucibleBossRecord {
  clears: number;
  bestTimeSec: number;
  maxModifiers: number;
  bestRank: 'S' | 'A' | 'B';
}

// Expansion XII — The Ascension of the Five Flames Types
export type CovenantTrialModifierId =
  | 'cmod_oath_of_silence'
  | 'cmod_unyielding_foes'
  | 'cmod_ember_eclipse'
  | 'cmod_guardian_fury';

export interface CovenantTrialRecord {
  standardCleared: boolean;
  ascendedCleared: boolean;
  bestTimeSec: number;
  bestRank: 'S' | 'A' | 'B' | 'C';
  modifiersCleared: CovenantTrialModifierId[];
  completions: number;
}

export interface EternalCrucibleGauntletRecord {
  clears: number;
  bestTimeSec: number;
  bestRank: 'S' | 'A' | 'B' | 'C';
  styleBonusCleared: boolean;
}

export type AscendedFermixAbilityId =
  | 'inferno_wing_guard'
  | 'celestial_flame_dive'
  | 'twin_flame_pursuit'
  | 'guardians_last_stand'
  | 'elder_dragon_roar'
  | 'flamebound_sync';

export type EternalImprintId =
  | 'imprint_aurevian_dawn'
  | 'imprint_silverwyn_starlight'
  | 'imprint_ebonreach_veil'
  | 'imprint_thornhelm_bastion'
  | 'imprint_drakemoor_twinflame';

export type LegendaryEnemyArchetypeId =
  | 'elite_flamebreaker'
  | 'elite_void_stalker'
  | 'elite_covenant_sentinel'
  | 'elite_sky_reaver'
  | 'elite_dread_commander';

// Expansion XIII — The Eternal World: Beyond the Five Flames Types
export type EternalFrontierZoneId =
  | 'frontier_shattered_pass'
  | 'frontier_sunken_aqueduct'
  | 'frontier_hollow_bastion'
  | 'frontier_starfall_observatory'
  | 'frontier_whispering_hollow'
  | 'frontier_caldera_forgepaths';

export type CampLocationId =
  | 'camp_aurevian_overlook'
  | 'camp_silverwyn_shore'
  | 'camp_ebonreach_clearing'
  | 'camp_thornhelm_hearth'
  | 'camp_drakemoor_caldera';

export type CampUpgradeId =
  | 'camp_sleeping_pavilion'
  | 'camp_field_forge'
  | 'camp_trophy_hall'
  | 'camp_fermix_nest'
  | 'camp_companion_table'
  | 'camp_starlight_lantern'
  // Expansion XIV — Advanced Home Activities
  | 'camp_training_ground'
  | 'camp_expedition_board'
  // Expansion XV — Hall of Memories & Dragon Sanctuary
  | 'camp_hall_of_memories'
  | 'camp_fermix_sanctuary';

export type CampThemeId =
  | 'default_haven'
  | 'aurevian_gold'
  | 'silverwyn_glade'
  | 'ebonreach_lantern'
  | 'thornhelm_hearth'
  | 'drakemoor_ember'
  | 'skyborne_astral';

export type HorizontalEquipmentTraitId =
  | 'trait_zephyr_edge'
  | 'trait_bulwark_temper'
  | 'trait_aether_conduit'
  | 'trait_dragonfire_alloy'
  | 'trait_shadowstep_weave'
  | 'trait_covenant_balance'
  // Expansion XIV — Eternal Equipment Mastery Traits
  | 'trait_stormcaller_edge'
  | 'trait_aegis_resonance'
  | 'trait_skyhunter_balance'
  | 'trait_relic_harmonic';

export type ImprintVisualStyleId =
  | 'aura_radiant_filigree'
  | 'aura_starlight_ribbon'
  | 'aura_obsidian_flame'
  | 'aura_prismatic_promise'
  // Expansion XIV — Visual Identity Auras
  | 'aura_eclipse_corona'
  | 'aura_emerald_tempest'
  | 'aura_glacial_prism'
  // Expansion XV — Legendary Style Collection Auras
  | 'aura_sovereign_crown'
  | 'aura_ancient_constellation'
  | 'aura_covenant_eclipse';

export type PhotoAtmosphereId =
  | 'none'
  | 'mist'
  | 'leaves'
  | 'embers'
  | 'snow'
  | 'aether_sparks'
  | 'golden_dust'
  | 'starfall';

export type TouchLayoutMode = 'balanced' | 'combat_pro' | 'exploration' | 'dragon_flight';

export type SettlementConditionLevel = 'Recovering' | 'Steady' | 'Flourishing' | 'Radiant Legend';

export interface GrandmasterExamRecord {
  clears: number;
  bestScore: number;
  bestRank: 'S' | 'A' | 'B' | 'C';
  objectiveBonusMet: boolean;
}

export interface DragonCoopTrialRecord {
  clears: number;
  bestTimeSec: number;
  bestRank: 'S' | 'A' | 'B';
}

export interface FestivalMinigameRecord {
  plays: number;
  bestScore: number;
  tokensEarned: number;
}

export interface PhotoSavedPreset {
  id: string;
  name: string;
  yaw: number;
  pitch: number;
  distance: number;
  fov: number;
  filter: PhotoFilterId;
  pose: PhotoPoseId;
  atmosphere: PhotoAtmosphereId;
  exposure: number;
  contrast: number;
  dofBlur: number;
}

export type InfiniteExpeditionRegionId =
  | 'inf_obsidian_chasm'
  | 'inf_jade_labyrinth'
  | 'inf_sunspire_cliffs'
  | 'inf_drowned_sanctum'
  | 'inf_frostveil_catacombs'
  | 'inf_celestial_aerie';

export type WorldRaidId =
  | 'raid_cinder_leviathan'
  | 'raid_void_matriarch'
  | 'raid_frost_monolith'
  | 'raid_briar_blight'
  | 'raid_storm_sovereign'
  | 'raid_eclipse_conclave';

export type RaidDifficultyModifierId =
  | 'rmod_titan_fortitude'
  | 'rmod_cataclysm_tempo'
  | 'rmod_seal_guardian'
  | 'rmod_ascendant_fury';

export interface WorldRaidRecord {
  clears: number;
  bestTimeSec: number;
  bestRank: 'S' | 'A' | 'B';
  modifiersCleared: RaidDifficultyModifierId[];
  firstClearClaimed: boolean;
}

export type ChampionDifficultyTier = 'standard' | 'master' | 'legendary';

export interface ChampionMetricsBreakdown {
  timingAccuracy: number;      // 0..100
  comboVariety: number;        // 0..100
  defensivePrecision: number;  // 0..100
  damageAvoidance: number;     // 0..100
  tacticalWeaknesses: number;  // 0..100
  objectiveCompletion: number; // 0..100
  abilityEfficiency: number;   // 0..100
}

export interface HallOfChampionsRecord {
  clears: number;
  bestScore: number;
  medal: 'bronze' | 'silver' | 'gold' | 'platinum';
  highestTierCleared: ChampionDifficultyTier;
  bestMetrics: ChampionMetricsBreakdown;
  firstClearClaimed: boolean;
}

export interface RelicCodexEntryState {
  discovered: boolean;
  restored: boolean;
  discoveredVia: string;
  restoredAt?: string;
}

export interface NamedEquipmentBuild {
  id: string;
  name: string;
  weaponId: string;
  armorId: string;
  weaponTrait?: HorizontalEquipmentTraitId;
  armorTrait?: HorizontalEquipmentTraitId;
  imprintVisualStyle: ImprintVisualStyleId;
  cosmeticOutfitId?: string;
  cosmeticBladeId?: string;
}

export interface LivingThreatRecord {
  completions: number;
  failures: number;
  bonusObjectivesCleared: number;
  lastOutcome: 'victory' | 'retreat' | 'diplomatic';
  worldReactionText: string;
}

export type PhotoLightingPresetId =
  | 'natural'
  | 'dawn_gold'
  | 'high_noon'
  | 'amber_dusk'
  | 'moonlit_silver'
  | 'storm_indigo'
  // Expansion XV — Cinematic Studio Lighting
  | 'ancient_vault'
  | 'royal_twilight'
  | 'arena_spotlight';

export type PhotoCameraPathId =
  | 'none'
  | 'orbit_slow'
  | 'hero_dolly'
  | 'sky_sweep'
  | 'crown_pan'
  | 'epic_pullback';

export type PhotoFramingGuideId = 'none' | 'thirds' | 'golden' | 'letterbox';

export type PhotoSceneTemplateId =
  | 'none'
  | 'ancient_throne'
  | 'siege_vanguard'
  | 'dragon_sanctuary'
  | 'festival_lanterns'
  | 'arena_championship'
  | 'haven_memories';

export type PhotoAlbumCategory =
  | 'campaign'
  | 'companions'
  | 'dragons'
  | 'kingdoms'
  | 'personal'
  | 'raids'
  | 'festivals'
  | 'expeditions';

export interface PhotoAlbumEntry {
  id: string;
  title: string;
  kingdom: KingdomId;
  capturedAt: string;
  filter: PhotoFilterId;
  pose: PhotoPoseId;
  atmosphere: PhotoAtmosphereId;
  album: string;
  category?: PhotoAlbumCategory;
  dataUrl?: string;
  isFavorite?: boolean;
  sceneTemplate?: PhotoSceneTemplateId;
}

// Expansion XV — The Eternal Crown: Reign of the Forgotten Kingdoms Types
export type AncientCivRegionId =
  | 'civ_solari_citadel'
  | 'civ_sylvan_archives'
  | 'civ_umbral_dynasty'
  | 'civ_ironcrown_vaults'
  | 'civ_draconic_sanctum';

export type CrownfallChapterId =
  | 'crownfall_ch1'
  | 'crownfall_ch2'
  | 'crownfall_ch3'
  | 'crownfall_ch4'
  | 'crownfall_ch5';

export type CrownTrialId =
  | 'ctrial_aurevian'
  | 'ctrial_silverwyn'
  | 'ctrial_ebonreach'
  | 'ctrial_thornhelm'
  | 'ctrial_drakemoor';

export type CrownTrialModifierId =
  | 'ctmod_iron_resolve'
  | 'ctmod_swift_exam'
  | 'ctmod_parry_oath'
  | 'ctmod_arcane_surge';

export interface CrownTrialRecord {
  clears: number;
  bestScore: number;
  bestTimeSec: number;
  grade: 'bronze' | 'silver' | 'gold' | 'platinum';
  modifiersCleared: CrownTrialModifierId[];
  firstClearClaimed: boolean;
}

export type SiegeOperationId =
  | 'siege_aurevian_caravan'
  | 'siege_silverwyn_evacuation'
  | 'siege_ebonreach_fortress'
  | 'siege_thornhelm_convoy'
  | 'siege_drakemoor_awakening'
  | 'siege_arcane_rift'
  | 'siege_dragon_emergency'
  | 'siege_citadel_defense';

export interface SiegeOperationRecord {
  clears: number;
  failures: number;
  bestTimeSec: number;
  bonusCleared: boolean;
  firstClearClaimed: boolean;
  lastOutcome: 'victory' | 'retreat';
}

export type CompanionTacticMode = 'aggressive' | 'defensive' | 'balanced' | 'utility';

export interface CompanionTeamRecord {
  expeditionsCompleted: number;
  coordinatedAssists: number;
  mechanismsSolved: number;
  objectivesCompleted: number;
}

export type FermixMemoryId =
  | 'fmem_first_flame'
  | 'fmem_silver_oath'
  | 'fmem_shadow_vigil'
  | 'fmem_northern_pact'
  | 'fmem_eternal_sky';

export type FermixLegacyTrialId =
  | 'fltrial_sanctuary_guard'
  | 'fltrial_sky_precision'
  | 'fltrial_ancient_sync';

export interface FermixLegacyTrialRecord {
  clears: number;
  bestTimeSec: number;
  grade: 'S' | 'A' | 'B';
  firstClearClaimed: boolean;
}

export type EternalArenaFormatId =
  | 'arena_survival'
  | 'arena_elite_duel'
  | 'arena_boss_exam'
  | 'arena_timed_objective'
  | 'arena_defense_guard'
  | 'arena_style_tourney'
  | 'arena_dragon_assist'
  | 'arena_random_tactical';

export type ArenaDivisionId =
  | 'initiate'
  | 'vanguard'
  | 'grandmaster'
  | 'sovereign'
  | 'eternal_crown';

export interface EternalArenaFormatRecord {
  clears: number;
  bestScore: number;
  bestTimeSec: number;
  highestDifficulty: ChampionDifficultyTier;
  bestParries: number;
  bestAccuracyPct: number;
  bestComboVariety: number;
  bestDamageAvoidedPct: number;
  optionalCleared: boolean;
  firstClearClaimed: boolean;
}

export interface EternalArenaLadderState {
  rating: number;
  division: ArenaDivisionId;
  currentStreak: number;
  bestStreak: number;
  totalWins: number;
  claimedDivisionRewards: ArenaDivisionId[];
}

export type RegionalProjectId =
  | 'gov_aurevian_royal_road'
  | 'gov_aurevian_sun_plaza'
  | 'gov_silverwyn_canopy_bridge'
  | 'gov_silverwyn_archive_spire'
  | 'gov_ebonreach_lantern_watch'
  | 'gov_ebonreach_harbor_gate'
  | 'gov_thornhelm_frost_viaduct'
  | 'gov_thornhelm_hall_beacon'
  | 'gov_drakemoor_ember_causeway'
  | 'gov_drakemoor_dragon_forum';

export interface NamedVisualPreset {
  id: string;
  name: string;
  cosmeticOutfitId: string;
  cosmeticBladeId: string;
  cosmeticAccessoryId: string;
  imprintVisualStyle: ImprintVisualStyleId;
  cloakColor: string;
  hairColor: string;
}

export interface CampState {
  activeLocation: CampLocationId;
  unlockedUpgrades: CampUpgradeId[];
  unlockedDecorations: string[];
  activeDecorations: string[];
  displayedTrophies: string[];
  restCount: number;
  fermixNestVisits: number;
  // Expansion XIV — Advanced Home Activities
  activeTheme?: CampThemeId;
  unlockedThemes?: CampThemeId[];
  cookingCount?: number;
  readLoreScrolls?: string[];
  campVisitors?: string[];
  // Expansion XV — Hall of Memories Display State
  hallOfMemoriesRelics?: string[];
  hallOfMemoriesMilestones?: string[];
}

export interface CombatLoadout {
  id: string;
  name: string;
  weaponId: string;
  armorId: string;
  fightingStyle: FightingStyleId;
  activeDragonId: 'fermix' | 'sylvawing' | 'glacieron' | 'pyreborn';
  preferredSignatureId?: StyleSignatureId;
  preferredTechniqueIds?: string[];
}

export interface TrainingDrillRecord {
  completions: number;
  bestTimeSec: number;
  bestAccuracyPct: number;
  bestVarietyScore: number;
  grade: 'S' | 'A' | 'B';
}

export interface FloatingDamageNumber {
  id: number;
  xPct: number;
  yPct: number;
  value: number;
  kind: 'normal' | 'crit' | 'heavy' | 'magic' | 'dragon' | 'flank' | 'blocked' | 'heal';
  label?: string;
  age: number; // 0..1 normalized progress
}

export interface CombatRecords {
  perfectParries: number;
  perfectDodges: number;
  commandersDefeated: number;
  warEncountersCleared: number;
  teamFinishersExecuted: number;
  aerialSupportStrikes: number;
  trainingDrillsCompleted: number;
  // Expansion IX — The Art of Legendary Combat
  totalEnemiesDefeated?: number;
  bossVictories?: number;
  longestCombo?: number;
  highestAccuracyPct?: number;
  legendaryChallengesCleared?: number;
  momentumSurgesTriggered?: number;
  flankStrikesLanded?: number;
  // Expansion XI — Eternal Champion Statistics
  signatureMovesUsed?: number;
  signatureBranchesLanded?: number;
  bossWeaknessesExploited?: number;
  arcaneInterrupts?: number;
  forgingMilestones?: number;
  aerialBarrelRolls?: number;
  // Expansion XII — Ascension Combat & Dragon Records
  ascendedDragonAssists?: number;
  covenantTrialsCleared?: number;
  eternalCrucibleCleared?: number;
  parryAscensionChains?: number;
  aerialCrescentCombos?: number;
  spellSwordSyncs?: number;
}

export interface WarEncounterRecord {
  completions: number;
  bestTimeSec: number;
  bonusCleared: boolean;
}

export type CustomPinCategory = 'destination' | 'treasure' | 'danger' | 'scenic';

export interface CustomMapPin {
  id: string;
  x: number;
  z: number;
  label: string;
  category: CustomPinCategory;
}

export interface TrialRecord {
  bestTimeSec: number;
  completions: number;
  medal: 'bronze' | 'silver' | 'gold';
}

export type PhotoFilterId =
  | 'none'
  | 'golden_hour'
  | 'moonlit'
  | 'ember'
  | 'parchment'
  | 'dramatic'
  | 'aurora'
  | 'sepia_legend'
  | 'emerald_mist'
  | 'ash_noir'
  // Expansion XII — Premium Photo Filters
  | 'five_flames'
  | 'celestial_dawn'
  | 'covenant_gold'
  | 'volcanic_hdr';

export type PhotoPoseId =
  | 'idle'
  | 'blade_ready'
  | 'salute'
  | 'dragon_bond'
  | 'sky_gaze'
  | 'victory_stance'
  // Expansion XII — Ascended Photo Poses
  | 'ascended_flame'
  | 'twin_dragon_bond'
  // Expansion XIII — Memories of Eldoria Poses
  | 'campfire_rest'
  | 'companion_group'
  | 'fermix_nuzzle'
  // Expansion XIV — Cinematic Storytelling Poses
  | 'raid_victory'
  | 'flight_salute'
  | 'relic_inspection'
  // Expansion XV — Eternal Crown Poses
  | 'crown_salute'
  | 'ancient_scholar'
  | 'dragon_guardian_stance'
  | 'arena_champion';

export type ForgottenRealmId =
  | 'ashen_expanse'
  | 'frostbound_reach'
  | 'whispering_isles'
  | 'skyborne_ruins';

export type SettlementProjectId =
  | 'briar_watchtower'
  | 'ashbourne_bazaar'
  | 'silverwyn_pier'
  | 'thornhelm_beacon'
  // Expansion XII — Kingdom Restoration Projects
  | 'ebonreach_lantern_bridge'
  | 'aurevian_covenant_plaza'
  | 'silverwyn_starlight_observatory'
  | 'drakemoor_ember_foundry';

export interface PersonalRecords {
  longestSingleFlight: number;
  fastestSkyRingSec: number | null;
  wildlifePhotosTaken: number;
  bossRematchClears: number;
  dungeonsCleared: number;
  worldEventsCompleted: number;
}

export interface Vec2 {
  x: number;
  z: number;
}

export interface KingdomInfo {
  id: KingdomId;
  name: string;
  subtitle: string;
  description: string;
  center: Vec2;
  radius: number;
  fogColor: number;
  skyTint: number;
  accentHex: string;
  defaultWeather: WeatherType;
  flameName: string;
  flamePrinciple: string;
  flameColor: number;
  flamePos: Vec2;
}

export interface Landmark {
  id: string;
  name: string;
  kingdom: KingdomId;
  pos: Vec2;
  description: string;
  type:
    | 'village'
    | 'castle'
    | 'sanctuary'
    | 'ruin'
    | 'prison'
    | 'aerie'
    | 'flame'
    | 'hall'
    | 'cave'
    | 'waterfall'
    | 'bridge'
    | 'market';
  fastTravel: boolean;
}

export interface CovenantSanctuaryDef {
  id: string;
  kingdom: KingdomId;
  name: string;
  pos: Vec2;
  puzzleHint: string;
  covenantRevelation: string;
  rewardXp: number;
  rewardGold: number;
}

export interface QuestBoardDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  pos: Vec2;
}

export interface FlightCourseRecord {
  bestTime: number;
  bestScore: number;
  medal: 'bronze' | 'silver' | 'gold';
}

export interface DragonSpeciesDef {
  id: 'fermix' | 'sylvawing' | 'glacieron' | 'pyreborn';
  name: string;
  title: string;
  kingdom: KingdomId;
  scaleColor: number;
  bellyColor: number;
  membraneColor: number;
  eyeColor: number;
  fireColor: number;
  speedRating: number;
  firePower: number;
  armorRating: number;
  specialName: string;
  specialDesc: string;
  description: string;
  roostPos: Vec2;
  unlockedByDefault?: boolean;
}

export interface RelicDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  pos: Vec2;
  lore: string;
  bonusText: string;
  goldValue: number;
}

export interface ShopItemDef {
  id: string;
  name: string;
  category: 'potion' | 'weapon' | 'armor' | 'treasure';
  price: number;
  sellPrice: number;
  description: string;
  effectText: string;
  refId?: string;
}

export interface WeaponDef {
  id: string;
  name: string;
  damage: number;
  magicBonus: number;
  bladeColor: number;
  glowColor: number;
  isAetherion?: boolean;
  description: string;
  unlockChapter: number;
  shopPrice?: number;
}

export interface ArmorDef {
  id: string;
  name: string;
  defense: number;
  staminaBonus: number;
  tunicColor: number;
  trimColor: number;
  description: string;
  unlockChapter: number;
  shopPrice?: number;
}

export interface CharacterCustomization {
  hairColor: string;
  cloakColor: string;
  armorId: string;
  weaponId: string;
  cosmeticOutfitId?: string;
  cosmeticBladeId?: string;
  cosmeticAccessoryId?: string;
}

export interface SkillDef {
  id: 'bladeMastery' | 'aetherResonance' | 'dragonBond' | 'zevurikaLight' | 'explorationMastery';
  path: 'Sword Mastery' | 'Elemental Mastery' | 'Dragon Bond' | 'Exploration';
  name: string;
  maxRank: number;
  description: string;
  effectPerRank: string;
  nextRankPreviews?: string[];
}

export interface SkillRanks {
  bladeMastery: number;
  aetherResonance: number;
  dragonBond: number;
  zevurikaLight: number;
  explorationMastery: number;
}

export interface DialogueChoice {
  label: string;
  responseText: string;
  nextNodeId?: string;
  rewardXp?: number;
  rewardGold?: number;
  openShop?: boolean;
  covenantShift?: 'balance' | 'mercy' | 'resolve';
  completeChapter?: boolean;
  triggerEnding?: 'covenant_restored' | 'last_flame_sacrifice';
}

export interface DialogueNode {
  id: string;
  speaker: string;
  speakerTitle: string;
  text: string;
  choices?: DialogueChoice[];
}

export interface NpcDef {
  id: string;
  name: string;
  title: string;
  kingdom: KingdomId;
  pos: Vec2;
  role: 'companion' | 'ally' | 'mentor' | 'giant' | 'antagonist' | 'dragon' | 'merchant' | 'villager';
  primaryColor: number;
  secondaryColor: number;
  scale?: number;
  greeting: string;
  dialogue: DialogueNode[];
}

export type EnemyArchetype =
  | 'royal_soldier'
  | 'dark_knight'
  | 'masked_rider'
  | 'dark_creature'
  | 'undead_warrior'
  | 'corrupted_dragon'
  | 'sky_drake'
  | 'giant_warrior'
  | 'magical_guardian'
  | 'boss_malrik'
  | 'boss_warden'
  | 'boss_vexor'
  | 'boss_cindermaw'
  | 'boss_vaelthar'
  | 'boss_ash_colossus'
  | 'boss_borealis_wyrm'
  | 'boss_tempest_archon'
  // Expansion XII — Legendary Elite Enemy Archetypes
  | 'elite_flamebreaker'
  | 'elite_void_stalker'
  | 'elite_covenant_sentinel'
  | 'elite_sky_reaver'
  | 'elite_dread_commander';

export interface ChapterMission {
  index: number; // 0 = Prologue, 1..28 = Chapters, 29 = Epilogue
  label: string;
  title: string;
  act: string;
  kingdom: KingdomId;
  summary: string;
  objectiveText: string;
  objectiveType: 'talk' | 'reach' | 'defeat_boss' | 'awaken_flame' | 'fly_dragon' | 'final_choice';
  targetId?: string;
  targetPos: Vec2;
  cinematicCaption?: string;
  rewardXp: number;
  rewardGold?: number;
  unlocksDragon?: boolean;
  unlocksAetherion?: boolean;
}

export interface SideQuestDef {
  id: string;
  title: string;
  kingdom: KingdomId;
  giverName: string;
  category?: 'bounty' | 'exploration' | 'dragon' | 'covenant' | 'village' | 'delivery';
  description: string;
  objectiveText: string;
  targetPos: Vec2;
  type:
    | 'relics'
    | 'enemies'
    | 'flame_visit'
    | 'dragons'
    | 'mechanisms'
    | 'flight_courses'
    | 'sanctuaries'
    | 'landmarks'
    | 'underwater'
    | 'dragon_bond';
  requiredCount: number;
  rewardXp: number;
  rewardGold: number;
}

export interface GameSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  dialogueVolume: number;
  ambientVolume: number;
  spatialAudio: boolean;
  mouseSensitivity: number;
  touchCameraSensitivity: number;
  joystickSensitivity: number;
  targetingSensitivity: number;
  timeOfDayMode: 'dynamic' | 'dawn' | 'day' | 'dusk' | 'night';
  weatherMode: 'auto' | WeatherType;
  cameraMode: CameraViewMode;
  graphicsQuality: GraphicsQuality;
  resolutionScale: number;
  targetFps: 30 | 60 | 90 | 120;
  framePacing: FramePacingMode;
  shadowQuality: 'off' | 'low' | 'medium' | 'high';
  textureQuality: 'low' | 'medium' | 'high';
  lightingQuality: 'low' | 'medium' | 'high';
  reflectionQuality: 'low' | 'medium' | 'high';
  effectsQuality: 'low' | 'medium' | 'high';
  vegetationQuality: 'low' | 'medium' | 'high';
  viewDistance: 'near' | 'medium' | 'far' | 'ultra';
  dynamicResolution: boolean;
  thermalScaling: boolean;
  antiAliasing: boolean;
  ambientOcclusion: boolean;
  bloomEnabled: boolean;
  depthOfField: boolean;
  motionBlur: boolean;
  slowMoFinishers: boolean;
  autoTargetAssist: boolean;
  quickComboAssist: boolean;
  showCombatFeedback: boolean;
  combatDifficulty: CombatDifficulty;
  showMinimap: boolean;
  minimapSize: 'small' | 'medium' | 'large';
  minimalHud: boolean;
  hudScale: number;
  subtitleSize: 'normal' | 'large';
  subtitleBg: 'solid' | 'translucent' | 'none';
  touchControls: boolean;
  touchButtonScale: number;
  touchButtonSpacing: number;
  touchButtonOpacity: number;
  touchLayoutPreset: TouchLayoutPreset;
  touchButtonOffsetY: number;
  touchCustomOffsets: {
    joystick: TouchClusterOffset;
    combat: TouchClusterOffset;
    magic: TouchClusterOffset;
  };
  hapticsEnabled: boolean;
  textSize: 'normal' | 'large';
  colorblindMode: ColorblindMode;
  reducedEffects: boolean;
  showDevMonitor: boolean;
  cameraShake: number;
  reducedMotion: boolean;
  // Expansion IX — Combat Feedback & Accessibility
  cinematicFinishers: boolean;
  showDamageNumbers: boolean;
  simplifiedCombatAssist: boolean;
  // Expansion X — Combat Camera Presentation
  cameraDistance: number; // 0.75 .. 1.35
  // Expansion XI — Cinematic Visuals & Mobile Thermal Polish
  cinematicLighting: boolean;
  batterySaverAutoThrottle: boolean;
  // Expansion XIII — Accessibility, Comfort & Advanced Android Controls
  combatVolume?: number;
  uiVolume?: number;
  subtitleBgOpacity?: number; // 0.2..0.95
  showSpeakerNames?: boolean;
  effectIntensity?: number; // 0.3..1.0
  showHazardIndicators?: boolean;
  touchLayoutMode?: TouchLayoutMode;
  // Expansion XV — Android Timing Overlay & Relic Lore Narration
  touchTimingOverlay?: boolean;
  relicAudioNarration?: boolean;
}

export interface InventoryState {
  gold: number;
  healthPotions: number;
  magicElixirs: number;
  staminaTonics: number;
  aetherShards: number;
  ownedWeapons: string[];
  ownedArmors: string[];
  unlockedCosmetics: string[];
  hasDivingCharm: boolean;
  divingCharmTier: 0 | 1 | 2;
}

export interface PlayerProgress {
  level: number;
  xp: number;
  xpToNext: number;
  skillPoints: number;
  skills: SkillRanks;
  customization: CharacterCustomization;
  inventory: InventoryState;
  currentChapterIndex: number;
  completedChapters: number[];
  awakenedFlames: KingdomId[];
  collectedRelics: string[];
  activatedMechanisms: string[];
  completedSanctuaries: KingdomId[];
  completedFlightCourses: string[];
  flightCourseRecords: Record<string, FlightCourseRecord>;
  discoveredLandmarks: string[];
  discoveredSecrets: string[];
  observedWildlife: string[];
  underwaterDiscoveries: string[];
  defeatedBosses: string[];
  completedTrials: Record<string, TrialRecord>;
  endlessBestWave: number;
  endlessBestScore: number;
  dragonBondXp: number;
  totalFlightDistance: number;
  aerialKills: number;
  unlockedAchievements: string[];
  journalHistory: Array<{ id: string; text: string; timestamp: string }>;
  sideQuestProgress: Record<string, number>;
  completedSideQuests: string[];
  npcTrust: Record<string, number>;
  customMapMarker: { x: number; z: number; label: string } | null;
  customPins: CustomMapPin[];
  dragonUnlocked: boolean;
  unlockedDragons: Array<DragonSpeciesDef['id']>;
  activeDragonId: DragonSpeciesDef['id'];
  dragonCustomizations: Record<DragonSpeciesDef['id'], DragonCustomizationEntry>;
  aetherionUnlocked: boolean;
  covenantScore: number;
  endingChoice: 'covenant_restored' | 'last_flame_sacrifice' | null;
  playTimeSeconds: number;
  playerPos: { x: number; y: number; z: number };
  // Expansion IV — The Eternal Legacy of Eldoria
  ngPlusCycle: number;
  activeTitle: string;
  unlockedTitles: string[];
  discoveredRealms: ForgottenRealmId[];
  completedDungeons: string[];
  completedCompanionStages: Record<string, number>;
  dragonArenaRecords: Record<string, TrialRecord>;
  claimedKingdomMastery: KingdomId[];
  weaponUpgrades: Record<string, number>;
  armorUpgrades: Record<string, number>;
  unlockedRecipes: string[];
  craftedRecipes: string[];
  settlementUpgrades: SettlementProjectId[];
  completedWorldEvents: string[];
  photographedWildlife: string[];
  defeatedMythicBosses: string[];
  personalRecords: PersonalRecords;
  // Expansion VI — Dragon Call: The Rise of Legendary Combat
  dragonCombatUpgrades: DragonCombatUpgrades;
  // Expansion VII — The War of Dragons: Rise of the Eternal Champion
  completedWarEncounters: Record<string, WarEncounterRecord>;
  unlockedTechniques: string[];
  completedTrainingDrills: string[];
  warMaterials: {
    dragonsteel: number;
    emberCores: number;
  };
  combatRecords: CombatRecords;
  // Expansion IX — The Art of Legendary Combat
  activeFightingStyle: FightingStyleId;
  unlockedFightingStyles: FightingStyleId[];
  fightingStyleRanks: Record<FightingStyleId, number>;
  combatLoadouts: CombatLoadout[];
  trainingDrillRecords: Record<string, TrainingDrillRecord>;
  // Expansion X — The Living Legend: World AI & Combat Mastery
  unlockedSignatures: StyleSignatureId[];
  activeSignatureId: StyleSignatureId;
  claimedReputationTiers: Record<KingdomId, number>;
  discoveredChambers: string[];
  completedBossModifiers: Record<string, BossModifierId[]>;
  // Expansion XI — The Eternal Champion: Legends Beyond Limits
  masteryXp: number;
  unlockedMasteryNodes: string[];
  claimedMasteryChallenges: string[];
  crucibleRecords: Record<string, CrucibleBossRecord>;
  discoveredBossWeaknesses: string[];
  discoveredSkyMonoliths: string[];
  completedKingdomChallenges: string[];
  weaponSpecializations: Record<string, FightingStyleId>;
  armorSpecializations: Record<string, FightingStyleId>;
  eternalEmbers: number;
  forgingHistory: Array<{
    id: string;
    itemLabel: string;
    rank: number;
    spec?: FightingStyleId;
    timestamp: string;
  }>;
  // Expansion XII — The Ascension of the Five Flames
  covenantEssence: number;
  covenantTrialRecords: Record<string, CovenantTrialRecord>;
  eternalCrucibleRecords: Record<string, EternalCrucibleGauntletRecord>;
  unlockedAscendedDragonAbilities: AscendedFermixAbilityId[];
  discoveredSkyChambers: string[];
  discoveredSkyRoutes: string[];
  encounteredLegendaryEnemies: LegendaryEnemyArchetypeId[];
  defeatedLegendaryEnemies: Record<string, number>;
  weaponEternalImprints: Record<string, EternalImprintId>;
  armorEternalImprints: Record<string, EternalImprintId>;
  celebratedFestivals: KingdomId[];
  completedCampInteractions: string[];
  completedCompanionChallenges: string[];
  // Expansion XIII — The Eternal World: Beyond the Five Flames
  discoveredFrontierZones: EternalFrontierZoneId[];
  activatedFrontierMechanisms: string[];
  discoveredTreasureRoutes: string[];
  completedExplorationChallenges: string[];
  completedLivingContracts: string[];
  campState: CampState;
  activeExpeditionCompanion: string | null;
  completedExpeditions: string[];
  companionBondMilestones: Record<string, number>;
  grandmasterExamRecords: Record<string, GrandmasterExamRecord>;
  completedCombatObjectives: string[];
  dragonCoopTrialRecords: Record<string, DragonCoopTrialRecord>;
  weaponHorizontalTraits: Record<string, HorizontalEquipmentTraitId>;
  armorHorizontalTraits: Record<string, HorizontalEquipmentTraitId>;
  imprintVisualStyle: ImprintVisualStyleId;
  completedEquipmentChallenges: string[];
  festivalTokens: number;
  festivalMinigameRecords: Record<string, FestivalMinigameRecord>;
  ownedFestivalRewards: string[];
  completedPhotoChallenges: string[];
  savedPhotoPresets: PhotoSavedPreset[];
  photoAlbum: PhotoAlbumEntry[];
  // Expansion XIV — The Age of Infinite Legends
  discoveredInfiniteRegions: InfiniteExpeditionRegionId[];
  solvedInfinitePuzzles: string[];
  discoveredSecretClueSites: string[];
  discoveredInfiniteWildlife: string[];
  claimedExpeditionObjectives: string[];
  livingThreatRecords: Record<string, LivingThreatRecord>;
  worldRaidRecords: Record<string, WorldRaidRecord>;
  hallOfChampionsRecords: Record<string, HallOfChampionsRecord>;
  discoveredSkyLandmarks: string[];
  discoveredAerialTreasures: string[];
  relicCodex: Record<string, RelicCodexEntryState>;
  claimedRelicSetRewards: string[];
  companionStoryProgress: Record<string, number>;
  companionStoryDecisions: Record<string, string>;
  completedCampfireTalks: string[];
  namedEquipmentBuilds: NamedEquipmentBuild[];
  completedHeroRequests: string[];
  completedKingdomCeremonies: KingdomId[];
  worldDecisionFlags: Record<string, string>;
  // Expansion XV — The Eternal Crown: Reign of the Forgotten Kingdoms
  discoveredAncientRegions: AncientCivRegionId[];
  solvedAncientPuzzles: string[];
  readAncientInscriptions: string[];
  defeatedAncientGuardians: string[];
  crownfallChaptersCompleted: CrownfallChapterId[];
  crownfallChoices: Record<string, string>;
  crownTrialRecords: Record<string, CrownTrialRecord>;
  siegeOperationRecords: Record<string, SiegeOperationRecord>;
  kingdomThreatLevels: Record<KingdomId, number>;
  companionTacticMode: CompanionTacticMode;
  companionTeamRecords: Record<string, CompanionTeamRecord>;
  discoveredFermixMemories: FermixMemoryId[];
  completedFermixLegacyTrials: Record<string, FermixLegacyTrialRecord>;
  eternalArenaRecords: Record<string, EternalArenaFormatRecord>;
  eternalArenaLadder: EternalArenaLadderState;
  completedRegionalProjects: RegionalProjectId[];
  completedSettlementRequests: string[];
  namedVisualPresets: NamedVisualPreset[];
  unlockedStyleCollections: string[];
  recentEternalCrownDiscoveries: Array<{
    id: string;
    title: string;
    category: string;
    timestamp: string;
  }>;
}

export interface SaveSlotMeta {
  slotId: string;
  savedAt: string;
  chapterLabel: string;
  chapterTitle: string;
  kingdomName: string;
  level: number;
  playTimeSeconds: number;
  progress: PlayerProgress;
}

export interface MinimapBlip {
  x: number;
  z: number;
  kind:
    | 'enemy'
    | 'boss'
    | 'npc'
    | 'merchant'
    | 'dragon'
    | 'flame'
    | 'relic'
    | 'hearth'
    | 'world_event'
    | 'dungeon';
}

export interface LiveHUDState {
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
  magic: number;
  maxMagic: number;
  kingdom: KingdomId;
  kingdomName: string;
  nearLandmark: string | null;
  isRidingDragon: boolean;
  activeDragonName: string;
  activeDragonSpecial: string;
  dragonSummoned: boolean;
  dragonAltitude: number;
  dragonSpeed: number;
  dragonStamina: number;
  dragonMaxStamina: number;
  dragonFireCooldown: number;
  dragonPulseCooldown: number;
  skillCooldowns: [number, number, number, number, number];
  aetherionResonance: boolean;
  zevurikaShieldActive: boolean;
  isBlocking: boolean;
  isAirborne: boolean;
  isSwimming: boolean;
  isDiving: boolean;
  inDeepDiveZone: boolean;
  oxygen: number;
  maxOxygen: number;
  isBoosting: boolean;
  dragonCommandMode: DragonCommandMode;
  aerialAttackWarning: string | null;
  activeTrial: {
    id: string;
    title: string;
    mode:
      | 'trial'
      | 'endless'
      | 'rematch'
      | 'dragon_arena'
      | 'war'
      | 'training'
      | 'covenant_trial'
      | 'eternal_crucible'
      | 'grandmaster_exam'
      | 'world_raid'
      | 'champion_trial'
      | 'crown_trial'
      | 'siege_op'
      | 'eternal_arena'
      | 'fermix_legacy';
    wave: number;
    totalWaves: number;
    enemiesRemaining: number;
    elapsedSec: number;
    score: number;
    stageLabel?: string;
    puzzleProgress?: { lit: number; total: number };
    styleConditionLabel?: string;
  } | null;
  activeWorldEvent: {
    id: string;
    title: string;
    kingdom: KingdomId;
    description: string;
    objectiveText?: string;
    pos?: Vec2;
    kind?: string;
    distance?: number;
  } | null;
  activeForgottenRealm: {
    id: ForgottenRealmId;
    name: string;
    subtitle: string;
  } | null;
  combatCallout: string | null;
  chargedHeavyPct: number;
  dragonGlideActive: boolean;
  nearestWildlifeName: string | null;
  dungeonProgress: {
    id: string;
    name: string;
    runesLit: number;
    totalRunes: number;
  } | null;
  flightChallengeProgress: {
    courseId: string;
    courseName: string;
    difficulty: 'Beginner' | 'Advanced' | 'Expert';
    current: number;
    total: number;
    elapsedSec: number;
    multiplier: number;
    score: number;
  } | null;
  cameraMode: CameraViewMode;
  compassHeading: number;
  objectiveDistance: number;
  objectiveBearing: number;
  interactionPrompt: {
    key: string;
    label: string;
    actionType:
      | 'npc'
      | 'merchant'
      | 'flame'
      | 'relic'
      | 'dragon'
      | 'wild_dragon'
      | 'hearth'
      | 'mechanism'
      | 'quest_board'
      | 'sanctuary'
      | 'secret'
      | 'wildlife'
      | 'trial_shrine'
      | 'dungeon_rune'
      | 'dungeon_vault'
      | 'world_event'
      | 'captive_cage'
      | 'hidden_chamber'
      | 'sky_monolith'
      | 'boss_opportunity'
      | 'frontier_mechanism'
      | 'frontier_treasure'
      | 'camp_hearth'
      | 'traveling_caravan'
      | 'infinite_puzzle'
      | 'infinite_clue'
      | 'raid_monolith'
      | 'raid_structure'
      | 'codex_relic'
      | 'ancient_mechanism'
      | 'ancient_inscription'
      | 'dragon_sanctuary'
      | 'regional_project'
      | 'eternal_arena_gate'
      | 'siege_beacon';
    targetId: string;
  } | null;
  lockedTarget: {
    id: string;
    name: string;
    hp: number;
    maxHp: number;
    distance: number;
    staggered?: boolean;
    isGuarding?: boolean;
    personalityLabel?: string;
    adaptedHint?: string | null;
  } | null;
  activeBoss: {
    id: string;
    name: string;
    title: string;
    hp: number;
    maxHp: number;
    phase: number;
    staggered?: boolean;
    telegraphLabel?: string | null;
    isMythic?: boolean;
    weaknessLabel?: string;
    strengthLabel?: string;
    activeModifiers?: string[];
    weaknessDiscovered?: boolean;
    bossFinisherReady?: boolean;
    arenaOpportunityLabel?: string | null;
  } | null;
  timeOfDayLabel: string;
  weatherLabel: string;
  comboCount: number;
  playerPos: Vec2;
  playerYaw: number;
  fermixPos: Vec2;
  minimapBlips: MinimapBlip[];
  perfStats: {
    fps: number;
    frameMs: number;
    drawCalls: number;
    triangles: number;
    dynamicScalePct?: number;
    thermalState?: 'Optimal' | 'Adapting' | 'Cooling';
  } | null;
  // Expansion VI — Dragon Call & Legendary Combat HUD
  dragonSummon: {
    state: 'ready' | 'summoning' | 'nearby' | 'riding' | 'cooldown' | 'restricted';
    cooldownSec: number;
    reason: string | null;
    distance: number;
  };
  dragonSynergyPct: number;
  dragonShieldActive: boolean;
  combatOpportunity: {
    label: string;
    hint: string;
    kind: 'counter' | 'break' | 'finisher' | 'dragon' | 'hazard' | 'adapt';
  } | null;
  bossIntro: {
    name: string;
    title: string;
    subtitle: string;
    isAerial: boolean;
  } | null;
  canExecuteFinisher: boolean;
  // Expansion VII — The War of Dragons HUD State
  dragonCommandCooldowns: {
    sweep: number;
    shield: number;
    roar: number;
    aerialSupport: number;
    skyWatch: number;
    focus: number;
  };
  activeWarEncounter: {
    id: string;
    title: string;
    commanderName: string;
    commanderAlive: boolean;
    siegeDestroyed: number;
    siegeTotal: number;
    siegeLabel: string;
    captivesRescued: number;
    captivesTotal: number;
    enemiesRemaining: number;
    alliesHealthyPct: number;
    optionalText: string;
    optionalStatus: 'active' | 'done' | 'failed';
    elapsedSec: number;
  } | null;
  activeTrainingDrill: {
    id: string;
    title: string;
    goalLabel: string;
    current: number;
    target: number;
    elapsedSec: number;
  } | null;
  battlefieldDialogue: {
    speaker: string;
    text: string;
    accentHex: string;
  } | null;
  skyWatchReport: {
    summary: string;
    enemiesCount: number;
    commandersCount: number;
    hazardsCount: number;
    pointsOfInterest: string;
  } | null;
  spellBladeInfusionSec: number;
  riposteReady: boolean;
  victoryCelebration: {
    title: string;
    subtitle: string;
    rewardSummary: string;
  } | null;
  // Expansion VIII — Fluid Combat Evolution Telemetry & Timing Feedback
  combatTelemetry: {
    lastTimingLabel: string | null;
    timingQuality: 'perfect' | 'good' | 'flow' | 'warn' | null;
    accuracyPct: number;
    swingsLanded: number;
    swingsAttempted: number;
    parryWindowActive: boolean;
    unblockableWarning: boolean;
    bufferedAction: string | null;
    isSprinting: boolean;
  };
  // Expansion IX — Momentum, Floating Damage & Cinematic Finishers
  momentum: {
    value: number; // 0..100
    tier: 'steady' | 'rising' | 'unstoppable' | 'legendary';
    tierLabel: string;
    surgeReady: boolean;
    varietyStreak: number;
    activeStyle: FightingStyleId;
    activeStyleName: string;
  };
  damageNumbers: FloatingDamageNumber[];
  finisherBanner: {
    title: string;
    subtitle: string;
    accentHex: string;
  } | null;
  // Expansion X — Signature Move, Fermix Tactical Status & World Event Alerts
  signatureMove: {
    id: StyleSignatureId;
    name: string;
    unlocked: boolean;
    ready: boolean;
    momentumCost: number;
    cooldownSec: number;
    accentHex: string;
    branchReady?: boolean;
    branchLabel?: string | null;
    parryEmpowered?: boolean;
    isAerialReady?: boolean;
    isFermixAssisted?: boolean;
  };
  fermixStatus: {
    behaviorLabel: string;
    bondMilestoneLabel: string | null;
    interceptReady: boolean;
  };
  // Expansion XI — Dragon Flight Mastery & Crucible Status
  flightMastery: {
    barrelRollCooldown: number;
    diveBoostActive: boolean;
    precisionLandingReady: boolean;
    activeSkyCurrent?: string | null;
  };
  crucibleFlasksRemaining: number | null;
  // Expansion XII — Ascended Fermix Cooldowns, Combo Rhythm & Active Festival
  ascendedDragon: {
    infernoWingGuardSec: number;
    infernoWingGuardCd: number;
    celestialDiveCd: number;
    elderRoarCd: number;
    lastStandCd: number;
    pursuitReady: boolean;
  };
  activeFestivalName?: string | null;
  // Expansion XIII — Eternal Frontier, Haven Camp, Companion Ally & Grandmaster Live State
  activeFrontierZone?: {
    id: EternalFrontierZoneId;
    name: string;
    subtitle: string;
    mechanismsDone: number;
    mechanismsTotal: number;
  } | null;
  nearbyCampSite?: {
    id: CampLocationId;
    name: string;
    isCurrentCamp: boolean;
  } | null;
  activeExpeditionCompanion?: {
    id: string;
    name: string;
    abilityName: string;
    cooldownPct: number;
  } | null;
  livingWorldCallout?: string | null;
  activeCombatObjectiveLabel?: string | null;
  // Expansion XIV — Infinite Legends Live HUD State
  activeInfiniteRegion?: {
    id: InfiniteExpeditionRegionId;
    name: string;
    subtitle: string;
    puzzlesDone: number;
    puzzlesTotal: number;
  } | null;
  activeRaidState?: {
    id: WorldRaidId;
    title: string;
    phase: number;
    totalPhases: number;
    objectiveLabel: string;
    structuresRemaining: number;
    structuresTotal: number;
    sealIntegrityPct: number;
    ritualProgressPct: number;
    fermixAssistLabel: string | null;
    elapsedSec: number;
  } | null;
  activeChampionMetrics?: {
    challengeId: string;
    title: string;
    tier: ChampionDifficultyTier;
    scoreEstimate: number;
    timingPct: number;
    varietyPct: number;
    defensePct: number;
  } | null;
  activeWindCondition?: string | null;
  // Expansion XV — The Eternal Crown Live HUD State
  activeAncientRegion?: {
    id: AncientCivRegionId;
    name: string;
    civilization: string;
    puzzlesDone: number;
    puzzlesTotal: number;
    inscriptionsDone: number;
    inscriptionsTotal: number;
  } | null;
  activeSiegeState?: {
    id: SiegeOperationId;
    title: string;
    stage: number;
    totalStages: number;
    objectiveLabel: string;
    civiliansSafePct: number;
    timeRemainingSec: number;
    chainedFollowUp: boolean;
  } | null;
  activeArenaState?: {
    formatId: EternalArenaFormatId;
    title: string;
    division: ArenaDivisionId;
    streak: number;
    parries: number;
    accuracyPct: number;
    optionalGoal: string;
    optionalDone: boolean;
  } | null;
  activeCompanionTeam?: {
    companionId: string;
    name: string;
    tactic: CompanionTacticMode;
    statusLabel: string;
    assistReady: boolean;
  } | null;
  kingdomThreatLevel?: number;
  touchTimingHint?: {
    action: string;
    quality: 'perfect' | 'good' | 'early' | 'late';
    msDelta: number;
  } | null;
  toastMessage: string | null;
}
