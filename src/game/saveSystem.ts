import { CAMPAIGN_CHAPTERS } from './storyData';
import {
  DeviceCapabilitiesInfo,
  GameSettings,
  GraphicsQuality,
  PlayerProgress,
  SaveSlotMeta,
} from './types';
import { KINGDOMS } from './worldData';

const STORAGE_KEY = 'gleeful_ashes_eldoria_saves_v2';
const BACKUP_STORAGE_KEY = 'gleeful_ashes_eldoria_saves_backup_v2';
const RECOVERY_STORAGE_KEY = 'gleeful_ashes_eldoria_saves_recovery_v5';
const PRE_MIGRATION_BACKUP_KEY = 'gleeful_ashes_eldoria_pre_migration_backup_v9';
const LEGACY_PRE_MIGRATION_BACKUP_KEY = 'gleeful_ashes_eldoria_pre_migration_backup_v8';
const SETTINGS_KEY = 'gleeful_ashes_eldoria_settings_v2';
const SAVE_SCHEMA_VERSION = 9;

const IS_MOBILE_DEVICE =
  typeof window !== 'undefined' &&
  ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 900);

let cachedDeviceCapabilities: DeviceCapabilitiesInfo | null = null;

export function detectDeviceCapabilities(): DeviceCapabilitiesInfo {
  if (cachedDeviceCapabilities) return cachedDeviceCapabilities;
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    cachedDeviceCapabilities = {
      isMobile: false,
      isAndroid: false,
      isIOS: false,
      cores: 4,
      memoryGb: 4,
      gpuRenderer: 'Standard WebGL2',
      isSoftwareGl: false,
      estimatedMaxRefreshHz: 60,
      recommendedPreset: 'medium',
      tierLabel: 'Balanced Device',
      lowResourceWarning: null,
    };
    return cachedDeviceCapabilities;
  }

  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isMobile = IS_MOBILE_DEVICE || isAndroid || isIOS;
  const cores = navigator.hardwareConcurrency ?? 4;
  const memoryGb = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? (isMobile ? 4 : 8);

  let gpuRenderer = 'WebGL2 Hardware GPU';
  let isSoftwareGl = false;
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) {
      isSoftwareGl = true;
      gpuRenderer = 'Fallback Renderer';
    } else {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      gpuRenderer = String(gl.getParameter(param) || 'WebGL2 GPU');
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpuRenderer);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    isSoftwareGl = false;
  }

  // Classify flagship / mid-range / entry-level Android & desktop GPUs
  const isFlagshipMobileGpu =
    /Adreno \(TM\) (7\d\d|6[5-9]\d)|Immortalis|Mali-G7(15|20)|Xclipse|Apple GPU/i.test(gpuRenderer);
  const isEntryMobileGpu =
    /Adreno \(TM\) (5\d\d|61\d)|Mali-G5\d|PowerVR|IMG/i.test(gpuRenderer);

  let recommendedPreset: GraphicsQuality = 'medium';
  let tierLabel = 'Mid-Range Device';
  let lowResourceWarning: string | null = null;

  if (isSoftwareGl) {
    recommendedPreset = 'low';
    tierLabel = 'Compatibility Mode';
    lowResourceWarning =
      'Hardware GPU acceleration is limited on this browser. Low preset and dynamic scaling are recommended.';
  } else if (isMobile) {
    if (memoryGb <= 2 || cores <= 4 || isEntryMobileGpu) {
      recommendedPreset = memoryGb <= 2 ? 'battery_saver' : 'low';
      tierLabel = 'Entry-Level Mobile';
      lowResourceWarning =
        'Detected entry-level mobile hardware. Battery Saver or Low graphics with 30 FPS will provide the smoothest experience.';
    } else if (memoryGb >= 8 && cores >= 8 && isFlagshipMobileGpu) {
      recommendedPreset = 'high';
      tierLabel = 'Flagship Android / Mobile';
    } else {
      recommendedPreset = 'medium';
      tierLabel = 'Mid-Range Mobile';
    }
  } else {
    if (cores >= 10 && memoryGb >= 8) {
      recommendedPreset = 'ultra';
      tierLabel = 'High-End Desktop';
    } else if (cores >= 4 && memoryGb >= 4) {
      recommendedPreset = 'high';
      tierLabel = 'Standard Desktop';
    } else {
      recommendedPreset = 'medium';
      tierLabel = 'Compact Laptop';
    }
  }

  const estimatedMaxRefreshHz: 60 | 90 | 120 =
    isFlagshipMobileGpu || (!isMobile && cores >= 8) ? 120 : isMobile && memoryGb >= 6 ? 90 : 60;

  cachedDeviceCapabilities = {
    isMobile,
    isAndroid,
    isIOS,
    cores,
    memoryGb,
    gpuRenderer,
    isSoftwareGl,
    estimatedMaxRefreshHz,
    recommendedPreset,
    tierLabel,
    lowResourceWarning,
  };
  return cachedDeviceCapabilities;
}

export function detectRecommendedGraphicsPreset(): GraphicsQuality {
  return detectDeviceCapabilities().recommendedPreset;
}

export function getGraphicsPresetValues(
  quality: GraphicsQuality
): Pick<
  GameSettings,
  | 'graphicsQuality'
  | 'resolutionScale'
  | 'targetFps'
  | 'shadowQuality'
  | 'textureQuality'
  | 'lightingQuality'
  | 'reflectionQuality'
  | 'effectsQuality'
  | 'vegetationQuality'
  | 'viewDistance'
  | 'antiAliasing'
  | 'ambientOcclusion'
  | 'bloomEnabled'
  | 'depthOfField'
  | 'dynamicResolution'
  | 'thermalScaling'
> {
  if (quality === 'battery_saver') {
    return {
      graphicsQuality: 'battery_saver',
      resolutionScale: 0.65,
      targetFps: 30,
      shadowQuality: 'off',
      textureQuality: 'low',
      lightingQuality: 'low',
      reflectionQuality: 'low',
      effectsQuality: 'low',
      vegetationQuality: 'low',
      viewDistance: 'near',
      antiAliasing: false,
      ambientOcclusion: false,
      bloomEnabled: false,
      depthOfField: false,
      dynamicResolution: true,
      thermalScaling: true,
    };
  }
  if (quality === 'low') {
    return {
      graphicsQuality: 'low',
      resolutionScale: 0.8,
      targetFps: 30,
      shadowQuality: 'off',
      textureQuality: 'low',
      lightingQuality: 'low',
      reflectionQuality: 'low',
      effectsQuality: 'low',
      vegetationQuality: 'low',
      viewDistance: 'near',
      antiAliasing: false,
      ambientOcclusion: false,
      bloomEnabled: false,
      depthOfField: false,
      dynamicResolution: true,
      thermalScaling: true,
    };
  }
  if (quality === 'medium') {
    return {
      graphicsQuality: 'medium',
      resolutionScale: 1.0,
      targetFps: 60,
      shadowQuality: 'low',
      textureQuality: 'medium',
      lightingQuality: 'medium',
      reflectionQuality: 'medium',
      effectsQuality: 'medium',
      vegetationQuality: 'medium',
      viewDistance: 'medium',
      antiAliasing: true,
      ambientOcclusion: true,
      bloomEnabled: false,
      depthOfField: false,
      dynamicResolution: true,
      thermalScaling: true,
    };
  }
  if (quality === 'high') {
    return {
      graphicsQuality: 'high',
      resolutionScale: 1.25,
      targetFps: 60,
      shadowQuality: 'medium',
      textureQuality: 'high',
      lightingQuality: 'high',
      reflectionQuality: 'high',
      effectsQuality: 'high',
      vegetationQuality: 'high',
      viewDistance: 'far',
      antiAliasing: true,
      ambientOcclusion: true,
      bloomEnabled: true,
      depthOfField: false,
      dynamicResolution: IS_MOBILE_DEVICE,
      thermalScaling: true,
    };
  }
  return {
    graphicsQuality: 'ultra',
    resolutionScale: 1.6,
    targetFps: 60,
    shadowQuality: 'high',
    textureQuality: 'high',
    lightingQuality: 'high',
    reflectionQuality: 'high',
    effectsQuality: 'high',
    vegetationQuality: 'high',
    viewDistance: 'ultra',
    antiAliasing: true,
    ambientOcclusion: true,
    bloomEnabled: true,
    depthOfField: true,
    dynamicResolution: false,
    thermalScaling: true,
  };
}

const INITIAL_PRESET = getGraphicsPresetValues(detectRecommendedGraphicsPreset());

export const DEFAULT_SETTINGS: GameSettings = {
  masterVolume: 0.7,
  musicVolume: 0.45,
  sfxVolume: 0.75,
  dialogueVolume: 0.85,
  ambientVolume: 0.55,
  spatialAudio: true,
  mouseSensitivity: 1.0,
  touchCameraSensitivity: 1.15,
  joystickSensitivity: 1.0,
  targetingSensitivity: 1.0,
  timeOfDayMode: 'dynamic',
  weatherMode: 'auto',
  cameraMode: 'third_person',
  ...INITIAL_PRESET,
  framePacing: 'vsync',
  motionBlur: false,
  slowMoFinishers: true,
  autoTargetAssist: true,
  quickComboAssist: IS_MOBILE_DEVICE,
  showCombatFeedback: true,
  combatDifficulty: 'normal',
  showMinimap: true,
  minimapSize: 'medium',
  minimalHud: false,
  hudScale: 1.0,
  subtitleSize: 'normal',
  subtitleBg: 'solid',
  touchControls: IS_MOBILE_DEVICE,
  touchButtonScale: 1.0,
  touchButtonSpacing: 1.0,
  touchButtonOpacity: 0.92,
  touchLayoutPreset: 'standard',
  touchButtonOffsetY: 10,
  touchCustomOffsets: {
    joystick: { x: 0, y: 0 },
    combat: { x: 0, y: 0 },
    magic: { x: 0, y: 0 },
  },
  hapticsEnabled: true,
  textSize: 'normal',
  colorblindMode: 'none',
  reducedEffects: false,
  showDevMonitor: false,
  cameraShake: 0.75,
  reducedMotion: false,
  cinematicFinishers: true,
  showDamageNumbers: true,
  simplifiedCombatAssist: false,
  cameraDistance: 1.0,
  cinematicLighting: true,
  batterySaverAutoThrottle: IS_MOBILE_DEVICE,
  combatVolume: 0.78,
  uiVolume: 0.65,
  subtitleBgOpacity: 0.82,
  showSpeakerNames: true,
  effectIntensity: 1.0,
  showHazardIndicators: true,
  touchLayoutMode: 'balanced',
  touchTimingOverlay: false,
  relicAudioNarration: false,
};

function normalizeDifficulty(raw: unknown): GameSettings['combatDifficulty'] {
  if (raw === 'story' || raw === 'normal' || raw === 'hard' || raw === 'legendary') {
    return raw;
  }
  if (raw === 'balanced') return 'normal';
  if (raw === 'heroic') return 'hard';
  return 'normal';
}

export function loadPersistedSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<GameSettings> & { combatDifficulty?: unknown };
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      combatDifficulty: normalizeDifficulty(parsed.combatDifficulty),
      touchCustomOffsets: {
        joystick: {
          ...DEFAULT_SETTINGS.touchCustomOffsets.joystick,
          ...(parsed.touchCustomOffsets?.joystick ?? {}),
        },
        combat: {
          ...DEFAULT_SETTINGS.touchCustomOffsets.combat,
          ...(parsed.touchCustomOffsets?.combat ?? {}),
        },
        magic: {
          ...DEFAULT_SETTINGS.touchCustomOffsets.magic,
          ...(parsed.touchCustomOffsets?.magic ?? {}),
        },
      },
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function savePersistedSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota error
  }
}

export function createInitialProgress(): PlayerProgress {
  return {
    level: 1,
    xp: 0,
    xpToNext: 120,
    skillPoints: 2,
    skills: {
      bladeMastery: 0,
      aetherResonance: 0,
      dragonBond: 0,
      zevurikaLight: 0,
      explorationMastery: 0,
    },
    customization: {
      hairColor: '#3d281c',
      cloakColor: '#7a2525',
      armorId: 'briar_tunic',
      weaponId: 'briar_blade',
      cosmeticOutfitId: 'outfit_default',
      cosmeticBladeId: 'blade_default',
      cosmeticAccessoryId: 'accessory_none',
    },
    inventory: {
      gold: 120,
      healthPotions: 3,
      magicElixirs: 2,
      staminaTonics: 2,
      aetherShards: 1,
      ownedWeapons: ['briar_blade'],
      ownedArmors: ['briar_tunic'],
      unlockedCosmetics: ['outfit_default', 'blade_default', 'accessory_none'],
      hasDivingCharm: false,
      divingCharmTier: 0,
    },
    currentChapterIndex: 0,
    completedChapters: [],
    awakenedFlames: [],
    collectedRelics: [],
    activatedMechanisms: [],
    completedSanctuaries: [],
    completedFlightCourses: [],
    flightCourseRecords: {},
    discoveredLandmarks: ['briar_glen'],
    discoveredSecrets: [],
    observedWildlife: [],
    underwaterDiscoveries: [],
    defeatedBosses: [],
    completedTrials: {},
    endlessBestWave: 0,
    endlessBestScore: 0,
    dragonBondXp: 30,
    totalFlightDistance: 0,
    aerialKills: 0,
    unlockedAchievements: [],
    journalHistory: [
      {
        id: 'init_briar',
        text: 'Journey begun in Briar Glen with Fermix awaiting nearby.',
        timestamp: 'Day 1',
      },
    ],
    sideQuestProgress: {
      sq_dragons: 1,
      sq_relics: 0,
      sq_mechanisms: 0,
      sq_flames: 0,
      sq_marsh_purge: 0,
      sq_sky_races: 0,
      sq_sanctuaries: 0,
      sq_landmarks: 1,
      sq_underwater: 0,
      sq_dragon_bond: 0,
    },
    completedSideQuests: [],
    npcTrust: {
      zevurika: 20,
      fermix: 35,
      kael: 25,
      seraphina: 10,
      eryndor: 10,
      gorthak: 10,
    },
    customMapMarker: null,
    customPins: [],
    // Fermix is freely mountable from the start so players can explore & fly right away!
    dragonUnlocked: true,
    unlockedDragons: ['fermix'],
    activeDragonId: 'fermix',
    dragonCustomizations: {
      fermix: { scaleColorHex: null, fireColorHex: null, upgradeRank: 0 },
      sylvawing: { scaleColorHex: null, fireColorHex: null, upgradeRank: 0 },
      glacieron: { scaleColorHex: null, fireColorHex: null, upgradeRank: 0 },
      pyreborn: { scaleColorHex: null, fireColorHex: null, upgradeRank: 0 },
    },
    aetherionUnlocked: false,
    covenantScore: 0,
    endingChoice: null,
    playTimeSeconds: 0,
    playerPos: { x: -18, y: 3.1, z: 112 },
    ngPlusCycle: 0,
    activeTitle: 'Wayfarer of Briar Glen',
    unlockedTitles: ['Wayfarer of Briar Glen'],
    discoveredRealms: [],
    completedDungeons: [],
    completedCompanionStages: {
      zevurika: 0,
      fermix: 0,
      kael: 0,
      seraphina: 0,
      eryndor: 0,
      gorthak: 0,
    },
    dragonArenaRecords: {},
    claimedKingdomMastery: [],
    weaponUpgrades: {},
    armorUpgrades: {},
    unlockedRecipes: ['recipe_aether_elixir_pack', 'recipe_diving_charm_t2', 'recipe_dragon_elixir'],
    craftedRecipes: [],
    settlementUpgrades: [],
    completedWorldEvents: [],
    photographedWildlife: [],
    defeatedMythicBosses: [],
    personalRecords: {
      longestSingleFlight: 0,
      fastestSkyRingSec: null,
      wildlifePhotosTaken: 0,
      bossRematchClears: 0,
      dungeonsCleared: 0,
      worldEventsCompleted: 0,
    },
    dragonCombatUpgrades: {
      flameBreath: 0,
      clawTail: 0,
      aegisWard: 0,
      teamSynergy: 0,
    },
    completedWarEncounters: {},
    unlockedTechniques: [],
    completedTrainingDrills: [],
    warMaterials: {
      dragonsteel: 1,
      emberCores: 1,
    },
    combatRecords: {
      perfectParries: 0,
      perfectDodges: 0,
      commandersDefeated: 0,
      warEncountersCleared: 0,
      teamFinishersExecuted: 0,
      aerialSupportStrikes: 0,
      trainingDrillsCompleted: 0,
      totalEnemiesDefeated: 0,
      bossVictories: 0,
      longestCombo: 0,
      highestAccuracyPct: 0,
      legendaryChallengesCleared: 0,
      momentumSurgesTriggered: 0,
      flankStrikesLanded: 0,
    },
    activeFightingStyle: 'swift_blade',
    unlockedFightingStyles: ['swift_blade'],
    fightingStyleRanks: {
      swift_blade: 1,
      heavy_vanguard: 1,
      arcane_warrior: 1,
      dragon_guardian: 1,
    },
    combatLoadouts: [
      {
        id: 'loadout_1',
        name: 'Swift Vanguard',
        weaponId: 'briar_blade',
        armorId: 'briar_tunic',
        fightingStyle: 'swift_blade',
        activeDragonId: 'fermix',
        preferredSignatureId: 'sig_zephyr_flurry',
      },
    ],
    trainingDrillRecords: {},
    unlockedSignatures: ['sig_zephyr_flurry'],
    activeSignatureId: 'sig_zephyr_flurry',
    claimedReputationTiers: {
      aurevian: 0,
      silverwyn: 0,
      ebonreach: 0,
      thornhelm: 0,
      drakemoor: 0,
    },
    discoveredChambers: [],
    completedBossModifiers: {},
    masteryXp: 0,
    unlockedMasteryNodes: [],
    claimedMasteryChallenges: [],
    crucibleRecords: {},
    discoveredBossWeaknesses: [],
    discoveredSkyMonoliths: [],
    completedKingdomChallenges: [],
    weaponSpecializations: {},
    armorSpecializations: {},
    eternalEmbers: 1,
    forgingHistory: [],
    // Expansion XII — The Ascension of the Five Flames
    covenantEssence: 1,
    covenantTrialRecords: {},
    eternalCrucibleRecords: {},
    unlockedAscendedDragonAbilities: [],
    discoveredSkyChambers: [],
    discoveredSkyRoutes: [],
    encounteredLegendaryEnemies: [],
    defeatedLegendaryEnemies: {},
    weaponEternalImprints: {},
    armorEternalImprints: {},
    celebratedFestivals: [],
    completedCampInteractions: [],
    completedCompanionChallenges: [],
    // Expansion XIII — The Eternal World: Beyond the Five Flames
    discoveredFrontierZones: [],
    activatedFrontierMechanisms: [],
    discoveredTreasureRoutes: [],
    completedExplorationChallenges: [],
    completedLivingContracts: [],
    campState: {
      activeLocation: 'camp_aurevian_overlook',
      unlockedUpgrades: ['camp_sleeping_pavilion'],
      unlockedDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
      activeDecorations: ['decor_golden_lanterns'],
      displayedTrophies: [],
      restCount: 0,
      fermixNestVisits: 0,
      activeTheme: 'default_haven',
      unlockedThemes: ['default_haven', 'aurevian_gold'],
      cookingCount: 0,
      readLoreScrolls: [],
      campVisitors: ['kael'],
      hallOfMemoriesRelics: [],
      hallOfMemoriesMilestones: ['milestone_briar_awakening'],
    },
    activeExpeditionCompanion: null,
    completedExpeditions: [],
    companionBondMilestones: {},
    grandmasterExamRecords: {},
    completedCombatObjectives: [],
    dragonCoopTrialRecords: {},
    weaponHorizontalTraits: {},
    armorHorizontalTraits: {},
    imprintVisualStyle: 'aura_radiant_filigree',
    completedEquipmentChallenges: [],
    festivalTokens: 2,
    festivalMinigameRecords: {},
    ownedFestivalRewards: [],
    completedPhotoChallenges: [],
    savedPhotoPresets: [],
    photoAlbum: [],
    // Expansion XIV — The Age of Infinite Legends
    discoveredInfiniteRegions: [],
    solvedInfinitePuzzles: [],
    discoveredSecretClueSites: [],
    discoveredInfiniteWildlife: [],
    claimedExpeditionObjectives: [],
    livingThreatRecords: {},
    worldRaidRecords: {},
    hallOfChampionsRecords: {},
    discoveredSkyLandmarks: [],
    discoveredAerialTreasures: [],
    relicCodex: {
      relic_suncrest_seal: {
        discovered: true,
        restored: false,
        discoveredVia: 'Heirloom of Briar Glen',
      },
    },
    claimedRelicSetRewards: [],
    companionStoryProgress: {},
    companionStoryDecisions: {},
    completedCampfireTalks: [],
    namedEquipmentBuilds: [],
    completedHeroRequests: [],
    completedKingdomCeremonies: [],
    worldDecisionFlags: {},
    // Expansion XV — The Eternal Crown: Reign of the Forgotten Kingdoms
    discoveredAncientRegions: [],
    solvedAncientPuzzles: [],
    readAncientInscriptions: [],
    defeatedAncientGuardians: [],
    crownfallChaptersCompleted: [],
    crownfallChoices: {},
    crownTrialRecords: {},
    siegeOperationRecords: {},
    kingdomThreatLevels: {
      aurevian: 18,
      silverwyn: 22,
      ebonreach: 34,
      thornhelm: 26,
      drakemoor: 38,
    },
    companionTacticMode: 'balanced',
    companionTeamRecords: {},
    discoveredFermixMemories: [],
    completedFermixLegacyTrials: {},
    eternalArenaRecords: {},
    eternalArenaLadder: {
      rating: 1000,
      division: 'initiate',
      currentStreak: 0,
      bestStreak: 0,
      totalWins: 0,
      claimedDivisionRewards: [],
    },
    completedRegionalProjects: [],
    completedSettlementRequests: [],
    namedVisualPresets: [],
    unlockedStyleCollections: [],
    recentEternalCrownDiscoveries: [],
  };
}

function hydrateProgress(raw: Partial<PlayerProgress>): PlayerProgress {
  const base = createInitialProgress();
  const unlockedCosmetics = Array.from(
    new Set([
      ...base.inventory.unlockedCosmetics,
      ...(raw.inventory?.unlockedCosmetics ?? []),
    ])
  );
  return {
    ...base,
    ...raw,
    skills: { ...base.skills, ...(raw.skills ?? {}) },
    customization: { ...base.customization, ...(raw.customization ?? {}) },
    inventory: {
      ...base.inventory,
      ...(raw.inventory ?? {}),
      unlockedCosmetics,
      hasDivingCharm: Boolean(raw.inventory?.hasDivingCharm),
      divingCharmTier:
        raw.inventory?.divingCharmTier ?? (raw.inventory?.hasDivingCharm ? 1 : 0),
    },
    sideQuestProgress: { ...base.sideQuestProgress, ...(raw.sideQuestProgress ?? {}) },
    dragonCustomizations: {
      fermix: { ...base.dragonCustomizations.fermix, ...(raw.dragonCustomizations?.fermix ?? {}) },
      sylvawing: { ...base.dragonCustomizations.sylvawing, ...(raw.dragonCustomizations?.sylvawing ?? {}) },
      glacieron: { ...base.dragonCustomizations.glacieron, ...(raw.dragonCustomizations?.glacieron ?? {}) },
      pyreborn: { ...base.dragonCustomizations.pyreborn, ...(raw.dragonCustomizations?.pyreborn ?? {}) },
    },
    unlockedDragons:
      raw.unlockedDragons && raw.unlockedDragons.length > 0
        ? raw.unlockedDragons
        : base.unlockedDragons,
    completedFlightCourses: raw.completedFlightCourses ?? [],
    flightCourseRecords: raw.flightCourseRecords ?? {},
    completedSanctuaries: raw.completedSanctuaries ?? [],
    discoveredSecrets: raw.discoveredSecrets ?? [],
    observedWildlife: raw.observedWildlife ?? [],
    underwaterDiscoveries: raw.underwaterDiscoveries ?? [],
    completedTrials: raw.completedTrials ?? {},
    endlessBestWave: raw.endlessBestWave ?? 0,
    endlessBestScore: raw.endlessBestScore ?? 0,
    dragonBondXp: raw.dragonBondXp ?? base.dragonBondXp,
    totalFlightDistance: raw.totalFlightDistance ?? 0,
    aerialKills: raw.aerialKills ?? 0,
    unlockedAchievements: raw.unlockedAchievements ?? [],
    journalHistory:
      raw.journalHistory && raw.journalHistory.length > 0
        ? raw.journalHistory
        : base.journalHistory,
    npcTrust: { ...base.npcTrust, ...(raw.npcTrust ?? {}) },
    customMapMarker: raw.customMapMarker ?? null,
    customPins: raw.customPins ?? [],
    dragonUnlocked: true,
    ngPlusCycle: raw.ngPlusCycle ?? 0,
    activeTitle: raw.activeTitle ?? base.activeTitle,
    unlockedTitles: Array.from(new Set([...base.unlockedTitles, ...(raw.unlockedTitles ?? [])])),
    discoveredRealms: raw.discoveredRealms ?? [],
    completedDungeons: raw.completedDungeons ?? [],
    completedCompanionStages: {
      ...base.completedCompanionStages,
      ...(raw.completedCompanionStages ?? {}),
    },
    dragonArenaRecords: raw.dragonArenaRecords ?? {},
    claimedKingdomMastery: raw.claimedKingdomMastery ?? [],
    weaponUpgrades: raw.weaponUpgrades ?? {},
    armorUpgrades: raw.armorUpgrades ?? {},
    unlockedRecipes: Array.from(new Set([...base.unlockedRecipes, ...(raw.unlockedRecipes ?? [])])),
    craftedRecipes: raw.craftedRecipes ?? [],
    settlementUpgrades: raw.settlementUpgrades ?? [],
    completedWorldEvents: raw.completedWorldEvents ?? [],
    photographedWildlife: raw.photographedWildlife ?? [],
    defeatedMythicBosses: raw.defeatedMythicBosses ?? [],
    personalRecords: {
      ...base.personalRecords,
      ...(raw.personalRecords ?? {}),
    },
    dragonCombatUpgrades: {
      ...base.dragonCombatUpgrades,
      ...(raw.dragonCombatUpgrades ?? {}),
    },
    completedWarEncounters: raw.completedWarEncounters ?? {},
    unlockedTechniques: raw.unlockedTechniques ?? [],
    completedTrainingDrills: raw.completedTrainingDrills ?? [],
    warMaterials: {
      ...base.warMaterials,
      ...(raw.warMaterials ?? {}),
    },
    combatRecords: {
      ...base.combatRecords,
      ...(raw.combatRecords ?? {}),
    },
    activeFightingStyle: raw.activeFightingStyle ?? base.activeFightingStyle,
    unlockedFightingStyles: Array.from(
      new Set([...base.unlockedFightingStyles, ...(raw.unlockedFightingStyles ?? [])])
    ),
    fightingStyleRanks: {
      ...base.fightingStyleRanks,
      ...(raw.fightingStyleRanks ?? {}),
    },
    combatLoadouts:
      raw.combatLoadouts && raw.combatLoadouts.length > 0
        ? raw.combatLoadouts
        : base.combatLoadouts,
    trainingDrillRecords: raw.trainingDrillRecords ?? {},
    unlockedSignatures: Array.from(
      new Set([...base.unlockedSignatures, ...(raw.unlockedSignatures ?? [])])
    ),
    activeSignatureId: raw.activeSignatureId ?? base.activeSignatureId,
    claimedReputationTiers: {
      ...base.claimedReputationTiers,
      ...(raw.claimedReputationTiers ?? {}),
    },
    discoveredChambers: raw.discoveredChambers ?? [],
    completedBossModifiers: raw.completedBossModifiers ?? {},
    masteryXp: raw.masteryXp ?? 0,
    unlockedMasteryNodes: raw.unlockedMasteryNodes ?? [],
    claimedMasteryChallenges: raw.claimedMasteryChallenges ?? [],
    crucibleRecords: raw.crucibleRecords ?? {},
    discoveredBossWeaknesses: raw.discoveredBossWeaknesses ?? [],
    discoveredSkyMonoliths: raw.discoveredSkyMonoliths ?? [],
    completedKingdomChallenges: raw.completedKingdomChallenges ?? [],
    weaponSpecializations: raw.weaponSpecializations ?? {},
    armorSpecializations: raw.armorSpecializations ?? {},
    eternalEmbers: raw.eternalEmbers ?? base.eternalEmbers,
    forgingHistory: raw.forgingHistory ?? [],
    covenantEssence: raw.covenantEssence ?? base.covenantEssence,
    covenantTrialRecords: raw.covenantTrialRecords ?? {},
    eternalCrucibleRecords: raw.eternalCrucibleRecords ?? {},
    unlockedAscendedDragonAbilities: raw.unlockedAscendedDragonAbilities ?? [],
    discoveredSkyChambers: raw.discoveredSkyChambers ?? [],
    discoveredSkyRoutes: raw.discoveredSkyRoutes ?? [],
    encounteredLegendaryEnemies: raw.encounteredLegendaryEnemies ?? [],
    defeatedLegendaryEnemies: raw.defeatedLegendaryEnemies ?? {},
    weaponEternalImprints: raw.weaponEternalImprints ?? {},
    armorEternalImprints: raw.armorEternalImprints ?? {},
    celebratedFestivals: raw.celebratedFestivals ?? [],
    completedCampInteractions: raw.completedCampInteractions ?? [],
    completedCompanionChallenges: raw.completedCompanionChallenges ?? [],
    // Expansion XIII — Lossless Migration & Hydration
    discoveredFrontierZones: raw.discoveredFrontierZones ?? [],
    activatedFrontierMechanisms: raw.activatedFrontierMechanisms ?? [],
    discoveredTreasureRoutes: raw.discoveredTreasureRoutes ?? [],
    completedExplorationChallenges: raw.completedExplorationChallenges ?? [],
    completedLivingContracts: raw.completedLivingContracts ?? [],
    campState: {
      ...base.campState,
      ...(raw.campState ?? {}),
      unlockedUpgrades: Array.from(
        new Set([...base.campState.unlockedUpgrades, ...(raw.campState?.unlockedUpgrades ?? [])])
      ),
      unlockedDecorations: Array.from(
        new Set([
          ...base.campState.unlockedDecorations,
          ...(raw.campState?.unlockedDecorations ?? []),
        ])
      ),
      activeDecorations: raw.campState?.activeDecorations ?? base.campState.activeDecorations,
      displayedTrophies: raw.campState?.displayedTrophies ?? [],
      activeTheme: raw.campState?.activeTheme ?? 'default_haven',
      unlockedThemes: Array.from(
        new Set([...(base.campState.unlockedThemes ?? ['default_haven']), ...(raw.campState?.unlockedThemes ?? [])])
      ),
      cookingCount: raw.campState?.cookingCount ?? 0,
      readLoreScrolls: raw.campState?.readLoreScrolls ?? [],
      campVisitors: Array.from(
        new Set([...(base.campState.campVisitors ?? ['kael']), ...(raw.campState?.campVisitors ?? [])])
      ),
      hallOfMemoriesRelics: raw.campState?.hallOfMemoriesRelics ?? [],
      hallOfMemoriesMilestones: raw.campState?.hallOfMemoriesMilestones ?? ['milestone_briar_awakening'],
    },
    activeExpeditionCompanion: raw.activeExpeditionCompanion ?? null,
    completedExpeditions: raw.completedExpeditions ?? [],
    companionBondMilestones: raw.companionBondMilestones ?? {},
    grandmasterExamRecords: raw.grandmasterExamRecords ?? {},
    completedCombatObjectives: raw.completedCombatObjectives ?? [],
    dragonCoopTrialRecords: raw.dragonCoopTrialRecords ?? {},
    weaponHorizontalTraits: raw.weaponHorizontalTraits ?? {},
    armorHorizontalTraits: raw.armorHorizontalTraits ?? {},
    imprintVisualStyle: raw.imprintVisualStyle ?? 'aura_radiant_filigree',
    completedEquipmentChallenges: raw.completedEquipmentChallenges ?? [],
    festivalTokens: raw.festivalTokens ?? base.festivalTokens,
    festivalMinigameRecords: raw.festivalMinigameRecords ?? {},
    ownedFestivalRewards: raw.ownedFestivalRewards ?? [],
    completedPhotoChallenges: raw.completedPhotoChallenges ?? [],
    savedPhotoPresets: raw.savedPhotoPresets ?? [],
    photoAlbum: raw.photoAlbum ?? [],
    // Expansion XIV — Lossless Migration & Hydration
    discoveredInfiniteRegions: raw.discoveredInfiniteRegions ?? [],
    solvedInfinitePuzzles: raw.solvedInfinitePuzzles ?? [],
    discoveredSecretClueSites: raw.discoveredSecretClueSites ?? [],
    discoveredInfiniteWildlife: raw.discoveredInfiniteWildlife ?? [],
    claimedExpeditionObjectives: raw.claimedExpeditionObjectives ?? [],
    livingThreatRecords: raw.livingThreatRecords ?? {},
    worldRaidRecords: raw.worldRaidRecords ?? {},
    hallOfChampionsRecords: raw.hallOfChampionsRecords ?? {},
    discoveredSkyLandmarks: raw.discoveredSkyLandmarks ?? [],
    discoveredAerialTreasures: raw.discoveredAerialTreasures ?? [],
    relicCodex: {
      ...base.relicCodex,
      ...(raw.relicCodex ?? {}),
    },
    claimedRelicSetRewards: raw.claimedRelicSetRewards ?? [],
    companionStoryProgress: raw.companionStoryProgress ?? {},
    companionStoryDecisions: raw.companionStoryDecisions ?? {},
    completedCampfireTalks: raw.completedCampfireTalks ?? [],
    namedEquipmentBuilds: raw.namedEquipmentBuilds ?? [],
    completedHeroRequests: raw.completedHeroRequests ?? [],
    completedKingdomCeremonies: raw.completedKingdomCeremonies ?? [],
    worldDecisionFlags: raw.worldDecisionFlags ?? {},
    // Expansion XV — Lossless Save Schema v8 -> v9 Migration & Hydration
    discoveredAncientRegions: raw.discoveredAncientRegions ?? [],
    solvedAncientPuzzles: raw.solvedAncientPuzzles ?? [],
    readAncientInscriptions: raw.readAncientInscriptions ?? [],
    defeatedAncientGuardians: raw.defeatedAncientGuardians ?? [],
    crownfallChaptersCompleted: raw.crownfallChaptersCompleted ?? [],
    crownfallChoices: raw.crownfallChoices ?? {},
    crownTrialRecords: raw.crownTrialRecords ?? {},
    siegeOperationRecords: raw.siegeOperationRecords ?? {},
    kingdomThreatLevels: {
      ...base.kingdomThreatLevels,
      ...(raw.kingdomThreatLevels ?? {}),
    },
    companionTacticMode: raw.companionTacticMode ?? 'balanced',
    companionTeamRecords: raw.companionTeamRecords ?? {},
    discoveredFermixMemories: raw.discoveredFermixMemories ?? [],
    completedFermixLegacyTrials: raw.completedFermixLegacyTrials ?? {},
    eternalArenaRecords: raw.eternalArenaRecords ?? {},
    eternalArenaLadder: {
      ...base.eternalArenaLadder,
      ...(raw.eternalArenaLadder ?? {}),
      claimedDivisionRewards: raw.eternalArenaLadder?.claimedDivisionRewards ?? [],
    },
    completedRegionalProjects: raw.completedRegionalProjects ?? [],
    completedSettlementRequests: raw.completedSettlementRequests ?? [],
    namedVisualPresets: raw.namedVisualPresets ?? [],
    unlockedStyleCollections: raw.unlockedStyleCollections ?? [],
    recentEternalCrownDiscoveries: raw.recentEternalCrownDiscoveries ?? [],
  };
}

function computeSaveChecksum(payload: string): string {
  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

interface VerifiedSaveEnvelope {
  v: number;
  checksum: string;
  data: string;
}

function parseSlotRecord(raw: string | null): Record<string, SaveSlotMeta> | null {
  if (!raw) return null;
  try {
    const first = JSON.parse(raw) as Record<string, SaveSlotMeta> | VerifiedSaveEnvelope;
    if (!first || typeof first !== 'object') return null;
    let parsed: Record<string, SaveSlotMeta>;
    if ('checksum' in first && 'data' in first && typeof first.data === 'string') {
      const expected = computeSaveChecksum(first.data);
      if (expected !== first.checksum) {
        return null; // Corrupted envelope detected — trigger backup recovery!
      }
      parsed = JSON.parse(first.data) as Record<string, SaveSlotMeta>;
      if (typeof first.v === 'number' && first.v < SAVE_SCHEMA_VERSION) {
        try {
          if (!localStorage.getItem(PRE_MIGRATION_BACKUP_KEY)) {
            localStorage.setItem(PRE_MIGRATION_BACKUP_KEY, raw);
          }
        } catch {
          // ignore tight quota
        }
      }
    } else {
      // Seamless backwards compatibility with Expansions I–IV raw save format
      try {
        if (!localStorage.getItem(PRE_MIGRATION_BACKUP_KEY)) {
          localStorage.setItem(PRE_MIGRATION_BACKUP_KEY, raw);
        }
      } catch {
        // ignore tight quota
      }
      parsed = first as Record<string, SaveSlotMeta>;
    }
    if (!parsed || typeof parsed !== 'object') return null;
    for (const key of Object.keys(parsed)) {
      if (!parsed[key] || typeof parsed[key].progress !== 'object') {
        delete parsed[key];
        continue;
      }
      parsed[key].progress = hydrateProgress(parsed[key].progress);
    }
    return parsed;
  } catch {
    return null;
  }
}

function serializeVerifiedSlots(slots: Record<string, SaveSlotMeta>): string {
  const data = JSON.stringify(slots);
  const envelope: VerifiedSaveEnvelope = {
    v: SAVE_SCHEMA_VERSION,
    checksum: computeSaveChecksum(data),
    data,
  };
  return JSON.stringify(envelope);
}

export function loadAllSaveSlots(): Record<string, SaveSlotMeta> {
  try {
    const primary = parseSlotRecord(localStorage.getItem(STORAGE_KEY));
    if (primary) return primary;
    // Automatic recovery from backup storage if primary was corrupted
    const backup =
      parseSlotRecord(localStorage.getItem(BACKUP_STORAGE_KEY)) ??
      parseSlotRecord(localStorage.getItem(RECOVERY_STORAGE_KEY));
    if (backup) {
      try {
        const verified = serializeVerifiedSlots(backup);
        localStorage.setItem(STORAGE_KEY, verified);
        localStorage.setItem(BACKUP_STORAGE_KEY, verified);
      } catch {
        // ignore
      }
      return backup;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveGameToSlot(
  slotId: string,
  progress: PlayerProgress,
  kingdomId: keyof typeof KINGDOMS
): { meta: SaveSlotMeta; ok: boolean } {
  const slots = loadAllSaveSlots();
  const chapter = CAMPAIGN_CHAPTERS[progress.currentChapterIndex] ?? CAMPAIGN_CHAPTERS[0];
  const meta: SaveSlotMeta = {
    slotId,
    savedAt: new Date().toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
    chapterLabel: chapter.label,
    chapterTitle: chapter.title,
    kingdomName: KINGDOMS[kingdomId]?.name ?? 'Aurevian',
    level: progress.level,
    playTimeSeconds: progress.playTimeSeconds,
    progress: JSON.parse(JSON.stringify(progress)),
  };
  slots[slotId] = meta;
  let ok = false;
  try {
    const verified = serializeVerifiedSlots(slots);
    // Preserve previous valid primary into recovery slot before overwriting
    const prevPrimary = localStorage.getItem(STORAGE_KEY);
    if (prevPrimary) {
      try {
        localStorage.setItem(RECOVERY_STORAGE_KEY, prevPrimary);
      } catch {
        // ignore if quota tight
      }
    }
    localStorage.setItem(STORAGE_KEY, verified);
    localStorage.setItem(BACKUP_STORAGE_KEY, verified);
    ok = true;
  } catch {
    ok = false;
  }
  return { meta, ok };
}

export function deleteSaveSlot(slotId: string): void {
  const slots = loadAllSaveSlots();
  delete slots[slotId];
  try {
    const verified = serializeVerifiedSlots(slots);
    localStorage.setItem(STORAGE_KEY, verified);
    localStorage.setItem(BACKUP_STORAGE_KEY, verified);
  } catch {
    // ignore
  }
}

export function restoreFromBackupStorage(): { restoredCount: number; ok: boolean } {
  try {
    const backup =
      parseSlotRecord(localStorage.getItem(BACKUP_STORAGE_KEY)) ??
      parseSlotRecord(localStorage.getItem(RECOVERY_STORAGE_KEY)) ??
      parseSlotRecord(localStorage.getItem(PRE_MIGRATION_BACKUP_KEY)) ??
      parseSlotRecord(localStorage.getItem(LEGACY_PRE_MIGRATION_BACKUP_KEY));
    if (!backup) return { restoredCount: 0, ok: false };
    const verified = serializeVerifiedSlots(backup);
    localStorage.setItem(STORAGE_KEY, verified);
    return { restoredCount: Object.keys(backup).length, ok: true };
  } catch {
    return { restoredCount: 0, ok: false };
  }
}

export function exportSavesBackupJson(): string {
  const slots = loadAllSaveSlots();
  return serializeVerifiedSlots(slots);
}

export function importSavesBackupJson(raw: string): { ok: boolean; count: number; error?: string } {
  const parsed = parseSlotRecord(raw.trim());
  if (!parsed || Object.keys(parsed).length === 0) {
    return { ok: false, count: 0, error: 'Backup data is invalid or failed checksum verification.' };
  }
  try {
    const merged = { ...loadAllSaveSlots(), ...parsed };
    const verified = serializeVerifiedSlots(merged);
    localStorage.setItem(STORAGE_KEY, verified);
    localStorage.setItem(BACKUP_STORAGE_KEY, verified);
    return { ok: true, count: Object.keys(parsed).length };
  } catch {
    return { ok: false, count: 0, error: 'Device storage is full. Free space and try again.' };
  }
}

export interface StorageDiagnostics {
  saveBytes: number;
  settingsBytes: number;
  backupBytes: number;
  slotCount: number;
  backupProtected: boolean;
  quotaMb: number | null;
  usageMb: number | null;
  lowStorageWarning: boolean;
}

export async function getStorageDiagnostics(): Promise<StorageDiagnostics> {
  const safeLen = (k: string) => {
    try {
      return (localStorage.getItem(k) ?? '').length * 2;
    } catch {
      return 0;
    }
  };
  const saveBytes = safeLen(STORAGE_KEY);
  const backupBytes = safeLen(BACKUP_STORAGE_KEY);
  const settingsBytes = safeLen(SETTINGS_KEY);
  const slotCount = Object.keys(loadAllSaveSlots()).length;
  let quotaMb: number | null = null;
  let usageMb: number | null = null;
  let lowStorageWarning = false;

  try {
    if (navigator.storage && typeof navigator.storage.estimate === 'function') {
      const est = await navigator.storage.estimate();
      if (typeof est.quota === 'number') quotaMb = Math.round(est.quota / (1024 * 1024));
      if (typeof est.usage === 'number') usageMb = Number((est.usage / (1024 * 1024)).toFixed(2));
      if (quotaMb !== null && usageMb !== null && quotaMb - usageMb < 25) {
        lowStorageWarning = true;
      }
    }
  } catch {
    // ignore browser estimate restrictions
  }

  return {
    saveBytes,
    settingsBytes,
    backupBytes,
    slotCount,
    backupProtected: backupBytes > 0,
    quotaMb,
    usageMb,
    lowStorageWarning,
  };
}

export function getMostRecentSave(): SaveSlotMeta | null {
  const slots = Object.values(loadAllSaveSlots());
  if (slots.length === 0) return null;
  const auto = slots.find((s) => s.slotId === 'autosave');
  return auto ?? slots[slots.length - 1];
}

export function isCampaignCompletedForNgPlus(progress: PlayerProgress): boolean {
  return (
    progress.currentChapterIndex >= 28 ||
    progress.completedChapters.includes(28) ||
    progress.defeatedBosses.includes('boss_vaelthar') ||
    progress.endingChoice !== null
  );
}

export function findCompletedSaveForNgPlus(): SaveSlotMeta | null {
  const slots = Object.values(loadAllSaveSlots());
  const match = slots.find((s) => isCampaignCompletedForNgPlus(s.progress));
  return match ?? null;
}

export function createNewGamePlusProgress(source: PlayerProgress): PlayerProgress {
  const fresh = createInitialProgress();
  const nextCycle = (source.ngPlusCycle ?? 0) + 1;
  return {
    ...fresh,
    ngPlusCycle: nextCycle,
    level: Math.max(5, source.level),
    skillPoints: source.skillPoints + 2,
    skills: { ...source.skills },
    customization: { ...source.customization },
    inventory: {
      ...fresh.inventory,
      gold: Math.max(300, Math.round(source.inventory.gold * 0.75)),
      aetherShards: Math.max(3, source.inventory.aetherShards),
      ownedWeapons: [...source.inventory.ownedWeapons],
      ownedArmors: [...source.inventory.ownedArmors],
      unlockedCosmetics: [...source.inventory.unlockedCosmetics],
      hasDivingCharm: source.inventory.hasDivingCharm,
      divingCharmTier: source.inventory.divingCharmTier,
    },
    weaponUpgrades: { ...source.weaponUpgrades },
    armorUpgrades: { ...source.armorUpgrades },
    unlockedRecipes: [...source.unlockedRecipes],
    craftedRecipes: [...source.craftedRecipes],
    unlockedDragons: [...source.unlockedDragons],
    activeDragonId: source.activeDragonId,
    dragonCustomizations: JSON.parse(JSON.stringify(source.dragonCustomizations)),
    dragonBondXp: source.dragonBondXp,
    totalFlightDistance: source.totalFlightDistance,
    aerialKills: source.aerialKills,
    unlockedAchievements: Array.from(
      new Set([...source.unlockedAchievements, 'ach_eternal_legacy_ngp'])
    ),
    activeTitle: source.activeTitle || 'Heir of the Eternal Legacy',
    unlockedTitles: Array.from(
      new Set([...source.unlockedTitles, `Eternal Legacy NG+${nextCycle}`])
    ),
    claimedKingdomMastery: [...source.claimedKingdomMastery],
    personalRecords: { ...source.personalRecords },
    dragonCombatUpgrades: { ...source.dragonCombatUpgrades },
    completedWarEncounters: { ...(source.completedWarEncounters ?? {}) },
    unlockedTechniques: [...(source.unlockedTechniques ?? [])],
    completedTrainingDrills: [...(source.completedTrainingDrills ?? [])],
    warMaterials: {
      dragonsteel: Math.max(2, source.warMaterials?.dragonsteel ?? 1),
      emberCores: Math.max(2, source.warMaterials?.emberCores ?? 1),
    },
    combatRecords: { ...fresh.combatRecords, ...(source.combatRecords ?? {}) },
    activeFightingStyle: source.activeFightingStyle ?? 'swift_blade',
    unlockedFightingStyles: Array.from(
      new Set(['swift_blade', ...(source.unlockedFightingStyles ?? [])])
    ),
    fightingStyleRanks: {
      ...fresh.fightingStyleRanks,
      ...(source.fightingStyleRanks ?? {}),
    },
    combatLoadouts:
      source.combatLoadouts && source.combatLoadouts.length > 0
        ? JSON.parse(JSON.stringify(source.combatLoadouts))
        : fresh.combatLoadouts,
    trainingDrillRecords: { ...(source.trainingDrillRecords ?? {}) },
    unlockedSignatures: Array.from(
      new Set(['sig_zephyr_flurry', ...(source.unlockedSignatures ?? [])])
    ),
    activeSignatureId: source.activeSignatureId ?? 'sig_zephyr_flurry',
    claimedReputationTiers: {
      ...fresh.claimedReputationTiers,
      ...(source.claimedReputationTiers ?? {}),
    },
    discoveredChambers: [...(source.discoveredChambers ?? [])],
    completedBossModifiers: JSON.parse(JSON.stringify(source.completedBossModifiers ?? {})),
    masteryXp: source.masteryXp ?? 0,
    unlockedMasteryNodes: [...(source.unlockedMasteryNodes ?? [])],
    claimedMasteryChallenges: [...(source.claimedMasteryChallenges ?? [])],
    crucibleRecords: JSON.parse(JSON.stringify(source.crucibleRecords ?? {})),
    discoveredBossWeaknesses: [...(source.discoveredBossWeaknesses ?? [])],
    discoveredSkyMonoliths: [...(source.discoveredSkyMonoliths ?? [])],
    completedKingdomChallenges: [...(source.completedKingdomChallenges ?? [])],
    weaponSpecializations: { ...(source.weaponSpecializations ?? {}) },
    armorSpecializations: { ...(source.armorSpecializations ?? {}) },
    eternalEmbers: Math.max(2, source.eternalEmbers ?? 1),
    forgingHistory: [...(source.forgingHistory ?? [])],
    covenantEssence: Math.max(2, source.covenantEssence ?? 1),
    covenantTrialRecords: JSON.parse(JSON.stringify(source.covenantTrialRecords ?? {})),
    eternalCrucibleRecords: JSON.parse(JSON.stringify(source.eternalCrucibleRecords ?? {})),
    unlockedAscendedDragonAbilities: [...(source.unlockedAscendedDragonAbilities ?? [])],
    discoveredSkyChambers: [...(source.discoveredSkyChambers ?? [])],
    discoveredSkyRoutes: [...(source.discoveredSkyRoutes ?? [])],
    encounteredLegendaryEnemies: [...(source.encounteredLegendaryEnemies ?? [])],
    defeatedLegendaryEnemies: { ...(source.defeatedLegendaryEnemies ?? {}) },
    weaponEternalImprints: { ...(source.weaponEternalImprints ?? {}) },
    armorEternalImprints: { ...(source.armorEternalImprints ?? {}) },
    celebratedFestivals: [...(source.celebratedFestivals ?? [])],
    completedCampInteractions: [...(source.completedCampInteractions ?? [])],
    completedCompanionChallenges: [...(source.completedCompanionChallenges ?? [])],
    // Expansion XIII NG+ Carryover
    discoveredFrontierZones: [...(source.discoveredFrontierZones ?? [])],
    activatedFrontierMechanisms: [...(source.activatedFrontierMechanisms ?? [])],
    discoveredTreasureRoutes: [...(source.discoveredTreasureRoutes ?? [])],
    completedExplorationChallenges: [...(source.completedExplorationChallenges ?? [])],
    completedLivingContracts: [...(source.completedLivingContracts ?? [])],
    campState: JSON.parse(JSON.stringify(source.campState ?? fresh.campState)),
    activeExpeditionCompanion: source.activeExpeditionCompanion ?? null,
    completedExpeditions: [...(source.completedExpeditions ?? [])],
    companionBondMilestones: { ...(source.companionBondMilestones ?? {}) },
    grandmasterExamRecords: JSON.parse(JSON.stringify(source.grandmasterExamRecords ?? {})),
    completedCombatObjectives: [...(source.completedCombatObjectives ?? [])],
    dragonCoopTrialRecords: JSON.parse(JSON.stringify(source.dragonCoopTrialRecords ?? {})),
    weaponHorizontalTraits: { ...(source.weaponHorizontalTraits ?? {}) },
    armorHorizontalTraits: { ...(source.armorHorizontalTraits ?? {}) },
    imprintVisualStyle: source.imprintVisualStyle ?? 'aura_radiant_filigree',
    completedEquipmentChallenges: [...(source.completedEquipmentChallenges ?? [])],
    festivalTokens: Math.max(2, source.festivalTokens ?? 2),
    festivalMinigameRecords: JSON.parse(JSON.stringify(source.festivalMinigameRecords ?? {})),
    ownedFestivalRewards: [...(source.ownedFestivalRewards ?? [])],
    completedPhotoChallenges: [...(source.completedPhotoChallenges ?? [])],
    savedPhotoPresets: JSON.parse(JSON.stringify(source.savedPhotoPresets ?? [])),
    photoAlbum: JSON.parse(JSON.stringify(source.photoAlbum ?? [])),
    // Expansion XIV NG+ Carryover
    discoveredInfiniteRegions: [...(source.discoveredInfiniteRegions ?? [])],
    solvedInfinitePuzzles: [...(source.solvedInfinitePuzzles ?? [])],
    discoveredSecretClueSites: [...(source.discoveredSecretClueSites ?? [])],
    discoveredInfiniteWildlife: [...(source.discoveredInfiniteWildlife ?? [])],
    claimedExpeditionObjectives: [...(source.claimedExpeditionObjectives ?? [])],
    livingThreatRecords: JSON.parse(JSON.stringify(source.livingThreatRecords ?? {})),
    worldRaidRecords: JSON.parse(JSON.stringify(source.worldRaidRecords ?? {})),
    hallOfChampionsRecords: JSON.parse(JSON.stringify(source.hallOfChampionsRecords ?? {})),
    discoveredSkyLandmarks: [...(source.discoveredSkyLandmarks ?? [])],
    discoveredAerialTreasures: [...(source.discoveredAerialTreasures ?? [])],
    relicCodex: JSON.parse(JSON.stringify(source.relicCodex ?? fresh.relicCodex)),
    claimedRelicSetRewards: [...(source.claimedRelicSetRewards ?? [])],
    companionStoryProgress: { ...(source.companionStoryProgress ?? {}) },
    companionStoryDecisions: { ...(source.companionStoryDecisions ?? {}) },
    completedCampfireTalks: [...(source.completedCampfireTalks ?? [])],
    namedEquipmentBuilds: JSON.parse(JSON.stringify(source.namedEquipmentBuilds ?? [])),
    completedHeroRequests: [...(source.completedHeroRequests ?? [])],
    completedKingdomCeremonies: [...(source.completedKingdomCeremonies ?? [])],
    worldDecisionFlags: { ...(source.worldDecisionFlags ?? {}) },
    // Expansion XV NG+ Carryover
    discoveredAncientRegions: [...(source.discoveredAncientRegions ?? [])],
    solvedAncientPuzzles: [...(source.solvedAncientPuzzles ?? [])],
    readAncientInscriptions: [...(source.readAncientInscriptions ?? [])],
    defeatedAncientGuardians: [...(source.defeatedAncientGuardians ?? [])],
    crownfallChaptersCompleted: [...(source.crownfallChaptersCompleted ?? [])],
    crownfallChoices: { ...(source.crownfallChoices ?? {}) },
    crownTrialRecords: JSON.parse(JSON.stringify(source.crownTrialRecords ?? {})),
    siegeOperationRecords: JSON.parse(JSON.stringify(source.siegeOperationRecords ?? {})),
    kingdomThreatLevels: { ...fresh.kingdomThreatLevels, ...(source.kingdomThreatLevels ?? {}) },
    companionTacticMode: source.companionTacticMode ?? 'balanced',
    companionTeamRecords: JSON.parse(JSON.stringify(source.companionTeamRecords ?? {})),
    discoveredFermixMemories: [...(source.discoveredFermixMemories ?? [])],
    completedFermixLegacyTrials: JSON.parse(JSON.stringify(source.completedFermixLegacyTrials ?? {})),
    eternalArenaRecords: JSON.parse(JSON.stringify(source.eternalArenaRecords ?? {})),
    eternalArenaLadder: JSON.parse(JSON.stringify(source.eternalArenaLadder ?? fresh.eternalArenaLadder)),
    completedRegionalProjects: [...(source.completedRegionalProjects ?? [])],
    completedSettlementRequests: [...(source.completedSettlementRequests ?? [])],
    namedVisualPresets: JSON.parse(JSON.stringify(source.namedVisualPresets ?? [])),
    unlockedStyleCollections: [...(source.unlockedStyleCollections ?? [])],
    recentEternalCrownDiscoveries: [...(source.recentEternalCrownDiscoveries ?? [])],
    aetherionUnlocked: source.aetherionUnlocked,
    journalHistory: [
      {
        id: `ngp_start_${Date.now()}`,
        text: `Embarked on New Game Plus (Cycle ${nextCycle}) carrying forward Elder Dragons, cosmetics, forged gear, and Dragon Mastery.`,
        timestamp: 'NG+ Dawn',
      },
    ],
  };
}

export function archiveOriginalSaveForNgPlus(
  source: PlayerProgress,
  kingdomId: keyof typeof KINGDOMS
): void {
  saveGameToSlot('ng_plus_archive', source, kingdomId);
}
