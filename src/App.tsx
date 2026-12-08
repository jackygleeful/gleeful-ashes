import { useCallback, useEffect, useRef, useState } from 'react';
import { Flame } from 'lucide-react';
import { AdventurerCampModal } from './components/AdventurerCampModal';
import { CharacterModal } from './components/CharacterModal';
import { CutsceneBanner, DialogueOverlay } from './components/DialogueOverlay';
import { DragonRosterModal } from './components/DragonRosterModal';
import { FestivalArenaModal } from './components/FestivalArenaModal';
import { GameHUD } from './components/GameHUD';
import { LegendaryTrialsModal } from './components/LegendaryTrialsModal';
import { MainMenu } from './components/MainMenu';
import {
  PHOTO_FILTER_STYLES,
  PhotoCameraState,
  PhotoModeOverlay,
} from './components/PhotoModeOverlay';
import { OfflineIndicator } from './components/PWAInstallButton';
import { QuestJournalModal } from './components/QuestJournalModal';
import { RelicCodexModal } from './components/RelicCodexModal';
import { ShopModal } from './components/ShopModal';
import {
  CreditsModal,
  EpilogueScreen,
  NewGamePlusModal,
  PauseMenuModal,
  SaveLoadModal,
  SettingsModal,
} from './components/SystemModals';
import { WorldMapModal } from './components/WorldMapModal';
import { EldoriaGameEngine } from './game/GameEngine';
import {
  COMPANION_QUESTLINES,
  computeDragonMastery,
  CRAFTING_RECIPES,
  EXPANSION_IV_ACHIEVEMENTS,
  KINGDOM_MASTERY_REWARDS,
  LEGENDARY_WORLD_BOSSES,
  SETTLEMENT_PROJECTS,
} from './game/legacyData';
import {
  ACHIEVEMENTS,
  computeDragonBondLevel,
  DRAGON_COMBAT_UPGRADES,
  GUARDIAN_TRIALS,
  RegionalMerchantDeal,
  TRIALS_OF_KINGDOMS,
} from './game/legendData';
import {
  archiveOriginalSaveForNgPlus,
  createInitialProgress,
  createNewGamePlusProgress,
  deleteSaveSlot,
  findCompletedSaveForNgPlus,
  getMostRecentSave,
  isCampaignCompletedForNgPlus,
  loadAllSaveSlots,
  loadPersistedSettings,
  restoreFromBackupStorage,
  saveGameToSlot,
  savePersistedSettings,
} from './game/saveSystem';
import { ARMORS, CAMPAIGN_CHAPTERS, SIDE_QUESTS, SKILLS, WEAPONS } from './game/storyData';
import {
  ActiveModal,
  AscendedFermixAbilityId,
  AncientCivRegionId,
  ArenaDivisionId,
  BossModifierId,
  CampLocationId,
  CampThemeId,
  CampUpgradeId,
  ChampionDifficultyTier,
  ChampionMetricsBreakdown,
  CharacterCustomization,
  CompanionTacticMode,
  CovenantTrialModifierId,
  CrownfallChapterId,
  CrownTrialId,
  CrownTrialModifierId,
  DialogueChoice,
  DragonActionCommand,
  DragonCombatUpgrades,
  DragonCustomizationEntry,
  DragonSpeciesDef,
  EternalArenaFormatId,
  EternalFrontierZoneId,
  EternalImprintId,
  FermixLegacyTrialId,
  FermixMemoryId,
  FightingStyleId,
  ForgottenRealmId,
  GameScreen,
  GameSettings,
  HorizontalEquipmentTraitId,
  ImprintVisualStyleId,
  InfiniteExpeditionRegionId,
  KingdomId,
  LegendaryEnemyArchetypeId,
  LiveHUDState,
  NamedVisualPreset,
  PhotoAlbumEntry,
  PhotoSavedPreset,
  PlayerProgress,
  RaidDifficultyModifierId,
  RegionalProjectId,
  SaveSlotMeta,
  SettlementProjectId,
  ShopItemDef,
  SiegeOperationId,
  SkillDef,
  StyleSignatureId,
  WorldRaidId,
} from './game/types';
import {
  CAMP_MEAL_RECIPES,
  CAMP_THEMES,
  COMPANION_STORYLINES,
  EXPANSION_XIV_FLIGHT_COURSES,
  EXPANSION_XIV_PHOTO_CHALLENGES,
  FERMIX_CAMP_MOMENTS,
  HALL_OF_CHAMPIONS_CHALLENGES,
  KINGDOM_HERO_REQUESTS,
  KINGDOM_RECOGNITION_CEREMONIES,
  LEGENDARY_WORLD_RAIDS,
  LIVING_THREAT_EVENTS,
  RAID_DIFFICULTY_MODIFIERS,
  RELIC_CODEX_ARTIFACTS,
  RELIC_SET_REWARDS,
} from './game/infiniteLegendsData';
import { FIGHTING_STYLES, getStyleUpgradeCost } from './game/combatMasteryData';
import {
  computeKingdomReputationScore,
  getAscensionCost,
  KINGDOM_LEGEND_TITLES,
  KINGDOM_REPUTATION_TIERS,
} from './game/livingLegendData';
import {
  computeMasteryRank,
  EQUIPMENT_SPECIALIZATIONS,
  getAnyStyleSignatureById,
  getEternalForgeCost,
  KINGDOM_EXPLORATION_CHALLENGES,
  LEGENDARY_MASTERY_NODES,
  MASTERY_CHALLENGES,
} from './game/eternalChampionData';
import {
  ANCIENT_COVENANT_TRIALS,
  ASCENDED_FERMIX_ABILITIES,
  CAMP_INTERACTIONS,
  COVENANT_TRIAL_MODIFIERS,
  ETERNAL_CRUCIBLE_GAUNTLETS,
  ETERNAL_IMPRINTS,
  EXPANSION_XII_ACHIEVEMENTS,
  FLOATING_SKY_CHAMBERS,
  KINGDOM_FESTIVALS,
  LEGENDARY_ENEMY_CODEX,
  computeAscendedDragonBond,
} from './game/ascensionData';
import {
  CAMP_DECORATIONS,
  CAMP_SITES,
  CAMP_UPGRADES,
  COMPANION_EXPEDITIONS,
  DRAGON_COOP_TRIALS,
  EQUIPMENT_MASTERY_CHALLENGES,
  FESTIVAL_TOKEN_REWARDS,
  FRONTIER_EXPLORATION_CHALLENGES,
  GRAND_FESTIVAL_ACTIVITIES,
  GRANDMASTER_EXAMS,
  HORIZONTAL_EQUIPMENT_TRAITS,
  IMPRINT_VISUAL_STYLES,
  LIVING_WORLD_CONTRACTS,
  PHOTO_CHALLENGES,
} from './game/eternalWorldData';
import {
  COMBAT_TECHNIQUES,
  TRAINING_DRILLS,
  WAR_ACHIEVEMENTS,
  WAR_ENCOUNTERS,
} from './game/warData';
import { DRAGON_SPECIES, KINGDOMS, RELICS } from './game/worldData';
import {
  ANCIENT_CIV_REGIONS,
  ANCIENT_RELIC_CODEX_ARTIFACTS,
  ANCIENT_RELIC_CODEX_SETS,
  ARENA_DIVISIONS,
  computeArenaDivision,
  CROWN_TRIAL_MODIFIERS,
  CROWN_TRIALS,
  CROWNFALL_CHAPTERS,
  ETERNAL_ARENA_FORMATS,
  ETERNAL_CROWN_ACHIEVEMENTS,
  evaluateEternalCrownAchievements,
  FERMIX_ANCIENT_MEMORIES,
  FERMIX_LEGACY_TRIALS,
  LEGENDARY_STYLE_COLLECTIONS,
  REGIONAL_DEVELOPMENT_PROJECTS,
  SETTLEMENT_REQUESTS_XV,
  SIEGE_OPERATIONS,
} from './game/eternalCrownData';

const INITIAL_HUD: LiveHUDState = {
  hp: 135,
  maxHp: 135,
  stamina: 115,
  maxStamina: 115,
  magic: 100,
  maxMagic: 100,
  kingdom: 'aurevian',
  kingdomName: 'Aurevian',
  nearLandmark: 'Briar Glen',
  isRidingDragon: false,
  activeDragonName: 'Fermix',
  activeDragonSpecial: 'Black Flame Cataclysm',
  dragonSummoned: true,
  dragonAltitude: 0,
  dragonSpeed: 0,
  dragonStamina: 100,
  dragonMaxStamina: 100,
  dragonFireCooldown: 0,
  dragonPulseCooldown: 0,
  skillCooldowns: [0, 0, 0, 0, 0],
  aetherionResonance: false,
  zevurikaShieldActive: false,
  isBlocking: false,
  isAirborne: false,
  isSwimming: false,
  isDiving: false,
  inDeepDiveZone: false,
  oxygen: 100,
  maxOxygen: 100,
  isBoosting: false,
  dragonCommandMode: 'stay',
  aerialAttackWarning: null,
  activeTrial: null,
  activeWorldEvent: null,
  activeForgottenRealm: null,
  combatCallout: null,
  chargedHeavyPct: 0,
  dragonGlideActive: false,
  nearestWildlifeName: null,
  dungeonProgress: null,
  flightChallengeProgress: null,
  cameraMode: 'third_person',
  compassHeading: 0,
  objectiveDistance: 10,
  objectiveBearing: 0,
  interactionPrompt: null,
  lockedTarget: null,
  activeBoss: null,
  timeOfDayLabel: 'Daylight',
  weatherLabel: 'Clear Skies',
  comboCount: 0,
  playerPos: { x: -18, z: 112 },
  playerYaw: 0,
  fermixPos: { x: -4, z: 120 },
  minimapBlips: [],
  perfStats: null,
  toastMessage: null,
  dragonSummon: { state: 'nearby', cooldownSec: 0, reason: null, distance: 12 },
  dragonSynergyPct: 30,
  dragonShieldActive: false,
  combatOpportunity: null,
  bossIntro: null,
  canExecuteFinisher: false,
  dragonCommandCooldowns: {
    sweep: 0,
    shield: 0,
    roar: 0,
    aerialSupport: 0,
    skyWatch: 0,
    focus: 0,
  },
  activeWarEncounter: null,
  activeTrainingDrill: null,
  battlefieldDialogue: null,
  skyWatchReport: null,
  spellBladeInfusionSec: 0,
  riposteReady: false,
  victoryCelebration: null,
  combatTelemetry: {
    lastTimingLabel: null,
    timingQuality: null,
    accuracyPct: 100,
    swingsLanded: 0,
    swingsAttempted: 0,
    parryWindowActive: false,
    unblockableWarning: false,
    bufferedAction: null,
    isSprinting: false,
  },
  momentum: {
    value: 0,
    tier: 'steady',
    tierLabel: 'Steady',
    surgeReady: false,
    varietyStreak: 0,
    activeStyle: 'swift_blade',
    activeStyleName: 'Swift Blade',
  },
  damageNumbers: [],
  finisherBanner: null,
  signatureMove: {
    id: 'sig_zephyr_flurry',
    name: 'Zephyr Phantom Flurry',
    unlocked: false,
    ready: false,
    momentumCost: 45,
    cooldownSec: 0,
    accentHex: '#38bdf8',
  },
  fermixStatus: {
    behaviorLabel: 'Vanguard Watch',
    bondMilestoneLabel: null,
    interceptReady: true,
  },
  flightMastery: {
    barrelRollCooldown: 0,
    diveBoostActive: false,
    precisionLandingReady: false,
    activeSkyCurrent: null,
  },
  crucibleFlasksRemaining: null,
  ascendedDragon: {
    infernoWingGuardSec: 0,
    infernoWingGuardCd: 0,
    celestialDiveCd: 0,
    elderRoarCd: 0,
    lastStandCd: 0,
    pursuitReady: false,
  },
  activeFestivalName: null,
  activeFrontierZone: null,
  nearbyCampSite: null,
  activeExpeditionCompanion: null,
  livingWorldCallout: null,
  activeCombatObjectiveLabel: null,
};

const DEFAULT_PHOTO_STATE: PhotoCameraState = {
  yaw: 0,
  pitch: 0.25,
  distance: 8.5,
  fov: 55,
  panX: 0,
  panY: 0,
  focusTarget: 'jacky',
  pose: 'idle',
  filter: 'none',
  vignette: false,
  exposure: 1.05,
  contrast: 1.0,
  dofBlur: 0,
  warmth: 0,
  hideNpcs: false,
  atmosphere: 'none',
};

const COLORBLIND_FILTERS: Record<GameSettings['colorblindMode'], string> = {
  none: '',
  high_contrast: 'contrast(1.22) saturate(1.18)',
  protanopia: 'sepia(0.18) saturate(1.25) hue-rotate(-14deg)',
  deuteranopia: 'sepia(0.14) saturate(1.22) hue-rotate(12deg)',
  tritanopia: 'sepia(0.12) saturate(1.2) hue-rotate(28deg)',
};

const LOADING_TIPS = [
  'Fermix awaits near Briar Glen — tap the dragon emblem or press F anytime to take flight.',
  'Toggle GLIDE while flying to cruise effortlessly across all five kingdoms of Eldoria.',
  'Parry right before an enemy strike lands to stagger bosses and trigger a counter-slash.',
  'Every save chronicle is checksum-verified with an automatic recovery backup.',
];

function appendHistory(
  prev: PlayerProgress,
  line: string
): Array<{ id: string; text: string; timestamp: string }> {
  const existing = prev.journalHistory ?? [];
  const mins = Math.floor(prev.playTimeSeconds / 60);
  const secs = String(prev.playTimeSeconds % 60).padStart(2, '0');
  const entry = {
    id: `hist_${Date.now()}_${existing.length}`,
    text: line,
    timestamp: `${mins}m ${secs}s`,
  };
  return [...existing, entry].slice(-60);
}

function applyXpReward(prev: PlayerProgress, amount: number): PlayerProgress {
  let xp = prev.xp + amount;
  let level = prev.level;
  let xpToNext = prev.xpToNext;
  let skillPoints = prev.skillPoints;

  while (xp >= xpToNext) {
    xp -= xpToNext;
    level += 1;
    skillPoints += 1;
    xpToNext = Math.round(xpToNext * 1.28 + 35);
  }
  return { ...prev, xp, level, xpToNext, skillPoints };
}

function evaluateAchievements(
  prev: PlayerProgress,
  onToast?: (msg: string) => void
): PlayerProgress {
  const unlocked = new Set(prev.unlockedAchievements ?? []);
  const bondLevel = computeDragonBondLevel(prev.dragonBondXp ?? 0).level;
  const kingdomTrialsCleared = TRIALS_OF_KINGDOMS.filter(
    (t) => (prev.completedTrials?.[t.id]?.completions ?? 0) > 0
  ).length;
  const guardiansCleared = GUARDIAN_TRIALS.filter(
    (t) => (prev.completedTrials?.[t.id]?.completions ?? 0) > 0
  ).length;

  const mastery = computeDragonMastery(prev.dragonBondXp ?? 0);
  const worldBossIds = LEGENDARY_WORLD_BOSSES.map((b) => b.id);
  const worldBossesDefeated = worldBossIds.filter((id) => prev.defeatedBosses.includes(id)).length;
  const maxEquipUpgrade = Math.max(
    0,
    ...Object.values(prev.weaponUpgrades ?? {}),
    ...Object.values(prev.armorUpgrades ?? {})
  );
  const arenaCompletions = Object.values(prev.dragonArenaRecords ?? {}).filter(
    (r) => (r?.completions ?? 0) > 0
  ).length;

  const checks: Record<string, boolean> = {
    ach_first_flight: (prev.totalFlightDistance ?? 0) >= 500,
    ach_sky_voyager: (prev.totalFlightDistance ?? 0) >= 2500,
    ach_deep_bond: bondLevel >= 5,
    ach_sky_champion: (prev.completedFlightCourses ?? []).length >= 3,
    ach_all_dragons: prev.unlockedDragons.length >= DRAGON_SPECIES.length,
    ach_five_flames: prev.awakenedFlames.length >= 5,
    ach_covenant_scholar: prev.completedSanctuaries.length >= 5,
    ach_secret_finder: (prev.discoveredSecrets ?? []).length >= 3,
    ach_master_explorer: (prev.discoveredSecrets ?? []).length >= 6,
    ach_deep_diver:
      (prev.discoveredSecrets ?? []).includes('secret_submerged_temple') ||
      (prev.underwaterDiscoveries ?? []).length >= 1,
    ach_naturalist: (prev.observedWildlife ?? []).length >= 3,
    ach_trial_victor: kingdomTrialsCleared >= 2,
    ach_five_kingdom_master: kingdomTrialsCleared >= 5,
    ach_guardian_slayer: guardiansCleared >= 1,
    ach_endless_5: (prev.endlessBestWave ?? 0) >= 5,
    ach_boss_slayer: prev.defeatedBosses.length >= 3,
    // Expansion IV Achievements
    ach_forgotten_explorer: (prev.discoveredRealms ?? []).length >= 4,
    ach_dragon_arena_victor: arenaCompletions >= 2,
    ach_dragon_mastery: mastery.isMasteryUnlocked,
    ach_world_boss_slayer: worldBossesDefeated >= 2,
    ach_dungeon_delver: (prev.completedDungeons ?? []).length >= 3,
    ach_wildlife_photographer: (prev.photographedWildlife ?? []).length >= 3,
    ach_master_smith: maxEquipUpgrade >= 3,
    ach_settlement_builder: (prev.settlementUpgrades ?? []).length >= 2,
    ach_world_protector: (prev.personalRecords?.worldEventsCompleted ?? 0) >= 3,
    ach_eternal_legacy_ngp: (prev.ngPlusCycle ?? 0) >= 1,
    // Expansion VII Achievements
    ach_war_vanguard:
      Object.values(prev.completedWarEncounters ?? {}).filter((r) => (r?.completions ?? 0) > 0)
        .length >= 2,
    ach_eternal_champion:
      Object.values(prev.completedWarEncounters ?? {}).filter((r) => (r?.completions ?? 0) > 0)
        .length >= WAR_ENCOUNTERS.length,
    ach_tactician_dragon: Object.values(prev.dragonCombatUpgrades ?? {}).some((rank) => rank >= 5),
    ach_parry_virtuoso:
      (prev.combatRecords?.perfectParries ?? 0) + (prev.combatRecords?.perfectDodges ?? 0) >= 10,
    ach_master_of_arms: (prev.unlockedTechniques ?? []).length >= COMBAT_TECHNIQUES.length,
    // Expansion IX Achievements
    ach_four_styles: (prev.unlockedFightingStyles?.length ?? 1) >= 4,
    ach_momentum_sovereign: (prev.combatRecords?.momentumSurgesTriggered ?? 0) >= 5,
    ach_flank_tactician: (prev.combatRecords?.flankStrikesLanded ?? 0) >= 10,
    ach_arena_grandmaster: (prev.completedTrainingDrills?.length ?? 0) >= 6,
    ach_combo_virtuoso: (prev.combatRecords?.longestCombo ?? 0) >= 15,
    // Expansion X Achievements
    ach_signature_master: (prev.unlockedSignatures?.length ?? 0) >= 4,
    ach_modifier_victor: Object.values(prev.completedBossModifiers ?? {}).some(
      (mods) => (mods?.length ?? 0) >= 2
    ),
    ach_chamber_seeker: (prev.discoveredChambers?.length ?? 0) >= 5,
    ach_living_legend_renown:
      Object.values(prev.claimedReputationTiers ?? {}).filter((t) => (t ?? 0) >= 3).length >= 3,
    ach_ascendant_smith: maxEquipUpgrade >= 6,
    // Expansion XI Achievements
    ach_eternal_mastery: (prev.unlockedMasteryNodes?.length ?? 0) >= 5,
    ach_ultimate_signatures: (prev.unlockedSignatures?.length ?? 0) >= 6,
    ach_dragon_bond_12: bondLevel >= 10,
    ach_sky_monoliths: (prev.discoveredSkyMonoliths?.length ?? 0) >= 4,
    ach_crucible_grandmaster: Object.values(prev.crucibleRecords ?? {}).some(
      (r) => (r?.maxModifiers ?? 0) >= 4
    ),
    ach_eternal_forge_10: maxEquipUpgrade >= 10,
    // Expansion XII Achievements
    ach_five_promises_kept:
      ANCIENT_COVENANT_TRIALS.filter(
        (t) =>
          prev.covenantTrialRecords?.[t.id]?.standardCleared ||
          prev.covenantTrialRecords?.[t.id]?.ascendedCleared
      ).length >= ANCIENT_COVENANT_TRIALS.length,
    ach_eternal_crucible_victor:
      ETERNAL_CRUCIBLE_GAUNTLETS.filter(
        (g) => (prev.eternalCrucibleRecords?.[g.id]?.clears ?? 0) > 0
      ).length >= 3,
    ach_ascended_fermix_bond: (prev.unlockedAscendedDragonAbilities ?? []).length >= 4,
    ach_sky_sovereign_xii:
      (prev.discoveredSkyChambers ?? []).length >= FLOATING_SKY_CHAMBERS.length &&
      (prev.discoveredSkyRoutes ?? []).length >= 3,
    ach_legendary_hunter:
      LEGENDARY_ENEMY_CODEX.filter((e) => (prev.defeatedLegendaryEnemies?.[e.id] ?? 0) > 0)
        .length >= LEGENDARY_ENEMY_CODEX.length,
    ach_eternal_imprint_smith:
      Object.keys(prev.weaponEternalImprints ?? {}).length +
        Object.keys(prev.armorEternalImprints ?? {}).length >=
      1,
    ach_kingdom_restorer:
      (prev.settlementUpgrades ?? []).length >= 5 && (prev.celebratedFestivals ?? []).length >= 2,
    // Expansion XIII Achievements
    ach_eternal_frontier_seeker: (prev.discoveredFrontierZones ?? []).length >= 4,
    ach_adventurers_haven:
      (prev.campState?.unlockedUpgrades ?? []).length >= 4 &&
      (prev.campState?.displayedTrophies ?? []).length >= 2,
    ach_bonds_beyond_battle: (prev.completedExpeditions ?? []).length >= 3,
    ach_grandmaster_challenger:
      GRANDMASTER_EXAMS.filter((e) => (prev.grandmasterExamRecords?.[e.id]?.clears ?? 0) > 0)
        .length >= 2,
    ach_eternal_guardian_coop:
      DRAGON_COOP_TRIALS.filter((t) => (prev.dragonCoopTrialRecords?.[t.id]?.clears ?? 0) > 0)
        .length >= 2,
    ach_festival_champion:
      Object.keys(prev.festivalMinigameRecords ?? {}).length >= 3 &&
      (prev.ownedFestivalRewards ?? []).length >= 1,
    ach_memories_historian:
      (prev.completedPhotoChallenges ?? []).length >= 2 && (prev.photoAlbum ?? []).length >= 1,
    ach_living_world_guardian: (prev.completedLivingContracts ?? []).length >= 3,
    // Expansion XIV — The Age of Infinite Legends Achievements
    ach_infinite_pioneer: (prev.discoveredInfiniteRegions ?? []).length >= 6,
    ach_clue_seeker: (prev.discoveredSecretClueSites ?? []).length >= 3,
    ach_world_raid_slayer: Object.keys(prev.worldRaidRecords ?? {}).length >= 1,
    ach_world_raid_sovereign: Object.keys(prev.worldRaidRecords ?? {}).length >= 6,
    ach_hall_of_champions: Object.keys(prev.hallOfChampionsRecords ?? {}).length >= 4,
    ach_platinum_champion: Object.values(prev.hallOfChampionsRecords ?? {}).some((r) => r.medal === 'platinum'),
    ach_relic_archivist: Object.values(prev.relicCodex ?? {}).filter((r) => r.restored).length >= 5,
    ach_relic_grand_curator: (prev.claimedRelicSetRewards ?? []).length >= 5,
    ach_sky_master_xiv: EXPANSION_XIV_FLIGHT_COURSES.every((c) => Boolean(prev.flightCourseRecords?.[c.id])),
    ach_companion_bonds_xiv: COMPANION_STORYLINES.filter((s) => (prev.companionStoryProgress?.[s.id] ?? 0) >= 3).length >= 3,
    ach_kingdom_honored: (prev.completedKingdomCeremonies ?? []).length >= 5,
    ach_living_threat_defender: Object.keys(prev.livingThreatRecords ?? {}).length >= 4,
  };

  const xvEarned = new Set(evaluateEternalCrownAchievements(prev));
  let goldGain = 0;
  const newCosmetics = new Set(prev.inventory.unlockedCosmetics ?? []);
  const newlyUnlockedTitles: string[] = [];

  for (const ach of [
    ...ACHIEVEMENTS,
    ...EXPANSION_IV_ACHIEVEMENTS,
    ...WAR_ACHIEVEMENTS,
    ...EXPANSION_XII_ACHIEVEMENTS,
    ...ETERNAL_CROWN_ACHIEVEMENTS,
  ]) {
    if (!unlocked.has(ach.id) && (checks[ach.id] || xvEarned.has(ach.id))) {
      unlocked.add(ach.id);
      goldGain += ach.rewardGold;
      if (ach.rewardCosmeticId) newCosmetics.add(ach.rewardCosmeticId);
      newlyUnlockedTitles.push(ach.title);
    }
  }

  if (newlyUnlockedTitles.length === 0) return prev;

  onToast?.(`Achievement Unlocked: ${newlyUnlockedTitles[0]} (+${goldGain} Gold)`);
  let nextProgress = prev;
  for (const title of newlyUnlockedTitles) {
    nextProgress = {
      ...nextProgress,
      journalHistory: appendHistory(nextProgress, `Earned Achievement: ${title}`),
    };
  }

  return {
    ...nextProgress,
    unlockedAchievements: Array.from(unlocked),
    inventory: {
      ...nextProgress.inventory,
      gold: nextProgress.inventory.gold + goldGain,
      unlockedCosmetics: Array.from(newCosmetics),
    },
  };
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [activeDialogueNpc, setActiveDialogueNpc] = useState<string | null>(null);
  const [activeMerchantId, setActiveMerchantId] = useState<string>('merchant_bram');
  const [cutscene, setCutscene] = useState<{ label: string; title: string; caption: string } | null>(null);
  const [photoState, setPhotoState] = useState<PhotoCameraState>(DEFAULT_PHOTO_STATE);
  const [sessionKey, setSessionKey] = useState(0);
  const [worldReady, setWorldReady] = useState(false);
  const [editTouchLayout, setEditTouchLayout] = useState(false);
  const [autoSavePulse, setAutoSavePulse] = useState(false);
  const [loadingTipIdx] = useState(() => Math.floor(Math.random() * LOADING_TIPS.length));

  const [progress, setProgress] = useState<PlayerProgress>(createInitialProgress);
  const [settings, setSettings] = useState<GameSettings>(() => loadPersistedSettings());
  const [hud, setHud] = useState<LiveHUDState>(INITIAL_HUD);
  const [saveSlots, setSaveSlots] = useState<Record<string, SaveSlotMeta>>(() => loadAllSaveSlots());
  const [recentSave, setRecentSave] = useState<SaveSlotMeta | null>(() => getMostRecentSave());

  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<EldoriaGameEngine | null>(null);
  const progressRef = useRef<PlayerProgress>(progress);
  const hudRef = useRef<LiveHUDState>(hud);

  const pulseAutoSaveIndicator = useCallback(() => {
    setAutoSavePulse(true);
    window.setTimeout(() => setAutoSavePulse(false), 2600);
  }, []);

  const refreshSaveSlots = useCallback(() => {
    setSaveSlots(loadAllSaveSlots());
    setRecentSave(getMostRecentSave());
  }, []);

  useEffect(() => {
    progressRef.current = progress;
    engineRef.current?.syncProgress(progress);
  }, [progress]);

  useEffect(() => {
    hudRef.current = hud;
  }, [hud]);

  useEffect(() => {
    savePersistedSettings(settings);
    engineRef.current?.updateSettings(settings);
  }, [settings]);

  // Pause 3D engine whenever any modal, dialogue, cutscene, or touch-layout customizer is active
  useEffect(() => {
    const shouldPause = Boolean(activeModal || activeDialogueNpc || cutscene || editTouchLayout);
    engineRef.current?.setPaused(shouldPause);
  }, [activeModal, activeDialogueNpc, cutscene, editTouchLayout]);

  // Sync Photo Mode camera & pose whenever activeModal === 'photo' or photoState changes
  useEffect(() => {
    if (activeModal === 'photo') {
      engineRef.current?.setPhotoMode(true, {
        yaw: photoState.yaw,
        pitch: photoState.pitch,
        distance: photoState.distance,
        fov: photoState.fov,
        panX: photoState.panX,
        panY: photoState.panY,
        focusTarget: photoState.focusTarget,
        pose: photoState.pose,
        exposure: photoState.exposure,
        hideNpcs: photoState.hideNpcs,
        atmosphere: photoState.atmosphere,
        lightingPreset: photoState.lightingPreset,
        cameraPath: photoState.cameraPath,
      });
    } else {
      engineRef.current?.setPhotoMode(false);
    }
  }, [activeModal, photoState]);

  const handleUseConsumable = useCallback((kind: 'health' | 'magic' | 'stamina') => {
    const inv = progressRef.current.inventory;
    if (kind === 'health') {
      if (inv.healthPotions <= 0) {
        engineRef.current?.showToast('No Crimson Vitality Draughts left! Visit a merchant.', 2.2);
        return;
      }
      if (engineRef.current && engineRef.current.applyRestores(75, 0, 0) === false) {
        return;
      }
      setProgress((prev) => ({
        ...prev,
        inventory: { ...prev.inventory, healthPotions: Math.max(0, prev.inventory.healthPotions - 1) },
      }));
      engineRef.current?.showToast('Drank Crimson Vitality Draught (+75 Vitality)', 2.2);
    } else if (kind === 'magic') {
      if (inv.magicElixirs <= 0) {
        engineRef.current?.showToast('No Silverwyn Aether Elixirs left! Visit a merchant.', 2.2);
        return;
      }
      if (engineRef.current && engineRef.current.applyRestores(0, 75, 0) === false) {
        return;
      }
      setProgress((prev) => ({
        ...prev,
        inventory: { ...prev.inventory, magicElixirs: Math.max(0, prev.inventory.magicElixirs - 1) },
      }));
      engineRef.current?.showToast('Drank Silverwyn Aether Elixir (+75 Magic)', 2.2);
    } else {
      if (inv.staminaTonics <= 0) {
        engineRef.current?.showToast('No Thornhelm Pine Tonics left!', 2.2);
        return;
      }
      if (engineRef.current && engineRef.current.applyRestores(0, 0, 150) === false) {
        return;
      }
      setProgress((prev) => ({
        ...prev,
        inventory: { ...prev.inventory, staminaTonics: Math.max(0, prev.inventory.staminaTonics - 1) },
      }));
      engineRef.current?.showToast('Drank Thornhelm Pine Tonic (Full Stamina)', 2.2);
    }
  }, []);

  const advanceChapter = useCallback(
    (completedIdx: number, rewardXp: number, rewardGold = 40) => {
      setProgress((prev) => {
        const completed = prev.completedChapters.includes(completedIdx)
          ? prev.completedChapters
          : [...prev.completedChapters, completedIdx];
        const nextIdx =
          prev.currentChapterIndex === completedIdx
            ? Math.min(CAMPAIGN_CHAPTERS.length - 1, completedIdx + 1)
            : prev.currentChapterIndex;

        const ch = CAMPAIGN_CHAPTERS[completedIdx];
        const nextCh = CAMPAIGN_CHAPTERS[nextIdx];
        const goldGain = ch?.rewardGold ?? rewardGold;

        let updated = applyXpReward(
          {
            ...prev,
            completedChapters: completed,
            currentChapterIndex: nextIdx,
            dragonUnlocked: true,
            aetherionUnlocked: prev.aetherionUnlocked || Boolean(ch?.unlocksAetherion) || nextIdx >= 16,
            journalHistory: ch ? appendHistory(prev, `Completed ${ch.label}: ${ch.title}`) : prev.journalHistory,
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold + goldGain,
            },
          },
          rewardXp
        );

        if (!prev.aetherionUnlocked && updated.aetherionUnlocked) {
          updated = {
            ...updated,
            customization: {
              ...updated.customization,
              weaponId: 'aetherion',
            },
            inventory: {
              ...updated.inventory,
              ownedWeapons: updated.inventory.ownedWeapons.includes('aetherion')
                ? updated.inventory.ownedWeapons
                : [...updated.inventory.ownedWeapons, 'aetherion'],
            },
          };
        }

        updated = evaluateAchievements(updated, (m) => engineRef.current?.showToast(m, 3.8));

        if (nextCh?.cinematicCaption && nextIdx !== prev.currentChapterIndex) {
          setCutscene({
            label: nextCh.label,
            title: nextCh.title,
            caption: nextCh.cinematicCaption,
          });
        }

        const pos = engineRef.current?.getPlayerPosition() ?? updated.playerPos;
        updated = { ...updated, playerPos: pos };
        saveGameToSlot('autosave', updated, hudRef.current.kingdom);
        setSaveSlots(loadAllSaveSlots());
        setRecentSave(getMostRecentSave());
        return updated;
      });
    },
    []
  );

  useEffect(() => {
    if (screen !== 'playing' || !canvasMountRef.current) return;
    setWorldReady(false);
    const fallbackTimer = window.setTimeout(() => setWorldReady(true), 2200);

    const engine = new EldoriaGameEngine(
      canvasMountRef.current,
      progressRef.current,
      settings,
      {
        onWorldReady: () => {
          window.clearTimeout(fallbackTimer);
          window.setTimeout(() => setWorldReady(true), 180);
        },
        onHudUpdate: (nextHud) => setHud(nextHud),
        onOpenDialogue: (npcId) => setActiveDialogueNpc(npcId),
        onOpenShop: (merchantId) => {
          setActiveDialogueNpc(null);
          setActiveMerchantId(merchantId);
          setActiveModal('shop');
        },
        onOpenQuestBoard: () => {
          setActiveDialogueNpc(null);
          setActiveModal('quest_board');
        },
        onOpenTrials: () => {
          setActiveDialogueNpc(null);
          setActiveModal('trials');
        },
        onChapterCompleted: (chapterIndex, rewardXp, rewardGold) => {
          advanceChapter(chapterIndex, rewardXp, rewardGold);
        },
        onAwakenFlame: (kingdom: KingdomId) => {
          setProgress((prev) => {
            const already = prev.awakenedFlames.includes(kingdom);
            const awakenedFlames = already ? prev.awakenedFlames : [...prev.awakenedFlames, kingdom];
            const sqFlames = awakenedFlames.length;
            const sqDone =
              sqFlames >= 5 && !prev.completedSideQuests.includes('sq_flames')
                ? [...prev.completedSideQuests, 'sq_flames']
                : prev.completedSideQuests;

            let next: PlayerProgress = {
              ...prev,
              awakenedFlames,
              aetherionUnlocked: prev.aetherionUnlocked || kingdom === 'drakemoor',
              sideQuestProgress: { ...prev.sideQuestProgress, sq_flames: sqFlames },
              completedSideQuests: sqDone,
              journalHistory: already
                ? prev.journalHistory
                : appendHistory(prev, `Awakened ${KINGDOMS[kingdom].flameName} in ${KINGDOMS[kingdom].name}`),
              inventory: {
                ...prev.inventory,
                gold: prev.inventory.gold + (already ? 0 : 75),
              },
            };

            if (!prev.aetherionUnlocked && kingdom === 'drakemoor') {
              next = {
                ...next,
                customization: { ...next.customization, weaponId: 'aetherion' },
                inventory: {
                  ...next.inventory,
                  ownedWeapons: next.inventory.ownedWeapons.includes('aetherion')
                    ? next.inventory.ownedWeapons
                    : [...next.inventory.ownedWeapons, 'aetherion'],
                },
              };
              engineRef.current?.showToast('Claimed the Legendary Sword Aetherion!', 4.5);
            } else {
              engineRef.current?.showToast(
                `${KINGDOMS[kingdom].flameName} resonates with balance (${awakenedFlames.length}/5)`,
                3.6
              );
            }

            if (!already) {
              next = applyXpReward(next, 90);
            }
            next = evaluateAchievements(next, (m) => engineRef.current?.showToast(m, 3.8));

            const activeCh = CAMPAIGN_CHAPTERS[prev.currentChapterIndex];
            if (activeCh?.objectiveType === 'awaken_flame' && activeCh.targetId === kingdom) {
              window.setTimeout(
                () => advanceChapter(activeCh.index, activeCh.rewardXp, activeCh.rewardGold),
                50
              );
            }
            return next;
          });
        },
        onCollectRelic: (relicId: string) => {
          const relic = RELICS.find((r) => r.id === relicId);
          setProgress((prev) => {
            if (prev.collectedRelics.includes(relicId)) return prev;
            const collectedRelics = [...prev.collectedRelics, relicId];
            const sqCount = collectedRelics.length;
            const sqDone =
              sqCount >= 5 && !prev.completedSideQuests.includes('sq_relics')
                ? [...prev.completedSideQuests, 'sq_relics']
                : prev.completedSideQuests;
            const goldGain = relic?.goldValue ?? 50;

            engineRef.current?.showToast(
              `Recovered Relic: ${relic?.name ?? 'Ancient Artifact'} (+${goldGain} Gold)`,
              3.8
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  collectedRelics,
                  sideQuestProgress: { ...prev.sideQuestProgress, sq_relics: sqCount },
                  completedSideQuests: sqDone,
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                    aetherShards: prev.inventory.aetherShards + 1,
                  },
                },
                60
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onActivateMechanism: (mechId: string, gold: number, xp: number) => {
          setProgress((prev) => {
            if (prev.activatedMechanisms.includes(mechId)) return prev;
            const activatedMechanisms = [...prev.activatedMechanisms, mechId];
            const sqCount = activatedMechanisms.length;
            const sqDone =
              sqCount >= 5 && !prev.completedSideQuests.includes('sq_mechanisms')
                ? [...prev.completedSideQuests, 'sq_mechanisms']
                : prev.completedSideQuests;

            return applyXpReward(
              {
                ...prev,
                activatedMechanisms,
                sideQuestProgress: { ...prev.sideQuestProgress, sq_mechanisms: sqCount },
                completedSideQuests: sqDone,
                inventory: {
                  ...prev.inventory,
                  gold: prev.inventory.gold + gold,
                  aetherShards: prev.inventory.aetherShards + 1,
                },
              },
              xp
            );
          });
        },
        onUnlockDragon: (dragonId: DragonSpeciesDef['id']) => {
          const sp = DRAGON_SPECIES.find((d) => d.id === dragonId);
          setProgress((prev) => {
            const already = prev.unlockedDragons.includes(dragonId);
            const unlockedDragons = already
              ? prev.unlockedDragons
              : [...prev.unlockedDragons, dragonId];
            const sqCount = unlockedDragons.length;
            const sqDone =
              sqCount >= DRAGON_SPECIES.length && !prev.completedSideQuests.includes('sq_dragons')
                ? [...prev.completedSideQuests, 'sq_dragons']
                : prev.completedSideQuests;

            engineRef.current?.showToast(
              `Bonded with ${sp?.name ?? 'Elder Dragon'}! Press F to soar or N to view Dragons.`,
              4.4
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  dragonUnlocked: true,
                  unlockedDragons,
                  activeDragonId: dragonId,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + (already ? 10 : 60),
                  journalHistory: already
                    ? prev.journalHistory
                    : appendHistory(prev, `Bonded with Elder Dragon ${sp?.name ?? dragonId}`),
                  sideQuestProgress: { ...prev.sideQuestProgress, sq_dragons: sqCount },
                  completedSideQuests: sqDone,
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + (already ? 0 : 100),
                  },
                },
                already ? 0 : 120
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onEnemyDefeated: (
          enemyId: string,
          isBoss: boolean,
          xp: number,
          gold: number,
          isAerial?: boolean
        ) => {
          setProgress((prev) => {
            const newlyDefeatedBoss = isBoss && !prev.defeatedBosses.includes(enemyId);
            const defeatedBosses = newlyDefeatedBoss
              ? [...prev.defeatedBosses, enemyId]
              : prev.defeatedBosses;
            const killCount = (prev.sideQuestProgress.sq_marsh_purge ?? 0) + 1;
            const sqDef = SIDE_QUESTS.find((s) => s.id === 'sq_marsh_purge');
            const sqDone =
              sqDef &&
              killCount >= sqDef.requiredCount &&
              !prev.completedSideQuests.includes('sq_marsh_purge')
                ? [...prev.completedSideQuests, 'sq_marsh_purge']
                : prev.completedSideQuests;

            const activeCh = CAMPAIGN_CHAPTERS[prev.currentChapterIndex];
            if (activeCh?.objectiveType === 'defeat_boss' && activeCh.targetId === enemyId) {
              window.setTimeout(
                () => advanceChapter(activeCh.index, activeCh.rewardXp, activeCh.rewardGold),
                80
              );
            }

            const worldBossDef = LEGENDARY_WORLD_BOSSES.find((wb) => wb.id === enemyId);
            const nextTitles =
              worldBossDef && !(prev.unlockedTitles ?? []).includes(worldBossDef.rewardTitle)
                ? [...(prev.unlockedTitles ?? []), worldBossDef.rewardTitle]
                : prev.unlockedTitles ?? [];

            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  defeatedBosses,
                  unlockedTitles: nextTitles,
                  aerialKills: (prev.aerialKills ?? 0) + (isAerial ? 1 : 0),
                  dragonBondXp: (prev.dragonBondXp ?? 0) + (isAerial ? 18 : 0),
                  journalHistory: newlyDefeatedBoss
                    ? appendHistory(
                        prev,
                        `Vanquished boss ${worldBossDef?.name ?? enemyId.replace(/^boss_/, '')}`
                      )
                    : prev.journalHistory,
                  sideQuestProgress: { ...prev.sideQuestProgress, sq_marsh_purge: killCount },
                  completedSideQuests: sqDone,
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards:
                      prev.inventory.aetherShards + (worldBossDef ? worldBossDef.rewardShards : isBoss ? 2 : 0),
                  },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onDiscoverLandmark: (landmarkId: string) => {
          setProgress((prev) => {
            if (prev.discoveredLandmarks.includes(landmarkId)) return prev;
            const discoveredLandmarks = [...prev.discoveredLandmarks, landmarkId];
            const lmCount = discoveredLandmarks.length;
            const sqDone =
              lmCount >= 10 && !prev.completedSideQuests.includes('sq_landmarks')
                ? [...prev.completedSideQuests, 'sq_landmarks']
                : prev.completedSideQuests;
            return applyXpReward(
              {
                ...prev,
                discoveredLandmarks,
                sideQuestProgress: { ...prev.sideQuestProgress, sq_landmarks: lmCount },
                completedSideQuests: sqDone,
              },
              25
            );
          });
        },
        onDiscoverSecret: (secretId, name, rewardXp, rewardGold) => {
          setProgress((prev) => {
            const existing = prev.discoveredSecrets ?? [];
            if (existing.includes(secretId)) return prev;
            const discoveredSecrets = [...existing, secretId];
            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  discoveredSecrets,
                  journalHistory: appendHistory(prev, `Uncovered Hidden Secret: ${name}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + rewardGold,
                    aetherShards: prev.inventory.aetherShards + 1,
                  },
                },
                rewardXp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onObserveWildlife: (wildlifeId, name, rewardXp) => {
          setProgress((prev) => {
            const existing = prev.observedWildlife ?? [];
            if (existing.includes(wildlifeId)) return prev;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  observedWildlife: [...existing, wildlifeId],
                  journalHistory: appendHistory(prev, `Observed Rare Wildlife: ${name}`),
                },
                rewardXp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onFlightDistanceDelta: (meters) => {
          setProgress((prev) => {
            const nextMeters = (prev.totalFlightDistance ?? 0) + meters;
            const bondGain = Math.max(1, Math.round(meters / 18));
            return evaluateAchievements(
              {
                ...prev,
                totalFlightDistance: nextMeters,
                dragonBondXp: (prev.dragonBondXp ?? 0) + bondGain,
              },
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteTrial: (trialId, elapsedSec, medal, rewardXp, rewardGold, rewardCosmeticId) => {
          const medalRank: Record<'bronze' | 'silver' | 'gold', number> = {
            bronze: 1,
            silver: 2,
            gold: 3,
          };
          setProgress((prev) => {
            const prevRec = prev.completedTrials?.[trialId];
            const bestMedal: 'bronze' | 'silver' | 'gold' =
              prevRec && medalRank[prevRec.medal] > medalRank[medal] ? prevRec.medal : medal;
            const nextCosmetics = prev.inventory.unlockedCosmetics.includes(rewardCosmeticId)
              ? prev.inventory.unlockedCosmetics
              : [...prev.inventory.unlockedCosmetics, rewardCosmeticId];
            const firstClear = !prevRec || prevRec.completions <= 0;
            const xpGain = firstClear ? rewardXp : Math.round(rewardXp * 0.45);
            const goldGain = firstClear ? rewardGold : Math.round(rewardGold * 0.45);

            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  completedTrials: {
                    ...(prev.completedTrials ?? {}),
                    [trialId]: {
                      bestTimeSec: prevRec
                        ? Math.min(prevRec.bestTimeSec, Math.round(elapsedSec))
                        : Math.round(elapsedSec),
                      medal: bestMedal,
                      completions: (prevRec?.completions ?? 0) + 1,
                    },
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Cleared Legendary Trial (${medal.toUpperCase()}, ${Math.round(elapsedSec)}s)`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                    unlockedCosmetics: nextCosmetics,
                  },
                },
                xpGain
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onUpdateEndlessRecord: (wave, score) => {
          setProgress((prev) => {
            const bestWave = Math.max(prev.endlessBestWave ?? 0, wave);
            const bestScore = Math.max(prev.endlessBestScore ?? 0, score);
            return evaluateAchievements(
              {
                ...prev,
                endlessBestWave: bestWave,
                endlessBestScore: bestScore,
                inventory: {
                  ...prev.inventory,
                  gold: prev.inventory.gold + 35,
                },
              },
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteSanctuary: (kingdom, _name, _revelation, rewardXp, rewardGold) => {
          setProgress((prev) => {
            const existing = prev.completedSanctuaries ?? [];
            if (existing.includes(kingdom)) return prev;
            const completedSanctuaries = [...existing, kingdom];
            const sqCount = completedSanctuaries.length;
            const sqDone =
              sqCount >= 5 && !prev.completedSideQuests.includes('sq_sanctuaries')
                ? [...prev.completedSideQuests, 'sq_sanctuaries']
                : prev.completedSideQuests;
            const trust = { ...(prev.npcTrust ?? {}) };
            trust.seraphina = Math.min(100, (trust.seraphina ?? 35) + 10);
            trust.zevurika = Math.min(100, (trust.zevurika ?? 45) + 10);
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  completedSanctuaries,
                  sideQuestProgress: { ...prev.sideQuestProgress, sq_sanctuaries: sqCount },
                  completedSideQuests: sqDone,
                  npcTrust: trust,
                  covenantScore: prev.covenantScore + 15,
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + rewardGold,
                    aetherShards: prev.inventory.aetherShards + 1,
                  },
                },
                rewardXp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onBondDragon: () => {
          setProgress((prev) => {
            const count = (prev.sideQuestProgress.sq_dragon_bond ?? 0) + 1;
            const sqDone =
              count >= 3 && !prev.completedSideQuests.includes('sq_dragon_bond')
                ? [...prev.completedSideQuests, 'sq_dragon_bond']
                : prev.completedSideQuests;
            const trust = { ...(prev.npcTrust ?? {}) };
            trust.fermix = Math.min(100, (trust.fermix ?? 55) + 10);
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  npcTrust: trust,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + 32,
                  sideQuestProgress: { ...prev.sideQuestProgress, sq_dragon_bond: count },
                  completedSideQuests: sqDone,
                },
                25
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onDiscoverUnderwater: (discoveryId, rewardXp, rewardGold) => {
          setProgress((prev) => {
            const existing = prev.underwaterDiscoveries ?? [];
            if (existing.includes(discoveryId)) return prev;
            const underwaterDiscoveries = [...existing, discoveryId];
            const sqCount = underwaterDiscoveries.length;
            const sqDone =
              sqCount >= 1 && !prev.completedSideQuests.includes('sq_underwater')
                ? [...prev.completedSideQuests, 'sq_underwater']
                : prev.completedSideQuests;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  underwaterDiscoveries,
                  sideQuestProgress: { ...prev.sideQuestProgress, sq_underwater: sqCount },
                  completedSideQuests: sqDone,
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + rewardGold,
                    aetherShards: prev.inventory.aetherShards + 2,
                  },
                },
                rewardXp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onFirstDragonFlight: () => {
          const activeCh = CAMPAIGN_CHAPTERS[progressRef.current.currentChapterIndex];
          if (activeCh?.objectiveType === 'fly_dragon') {
            advanceChapter(activeCh.index, activeCh.rewardXp, activeCh.rewardGold);
          }
        },
        onUseQuickPotion: (kind) => {
          handleUseConsumable(kind);
        },
        onPlayerDefeated: () => {
          // Respawn handled cleanly inside GameEngine
        },
        onCompleteFlightCourse: (courseId, _courseName, rewardXp, rewardGold, elapsedSec, score, medal) => {
          const medalRank: Record<'bronze' | 'silver' | 'gold', number> = {
            bronze: 1,
            silver: 2,
            gold: 3,
          };
          setProgress((prev) => {
            const firstClear = !(prev.completedFlightCourses ?? []).includes(courseId);
            const xpGain = firstClear ? rewardXp : Math.round(rewardXp * 0.4);
            const goldGain = firstClear ? rewardGold : Math.round(rewardGold * 0.4);
            const completedFlightCourses = firstClear
              ? [...(prev.completedFlightCourses ?? []), courseId]
              : prev.completedFlightCourses ?? [];
            const prevRecord = prev.flightCourseRecords?.[courseId];
            const bestMedal =
              prevRecord && medalRank[prevRecord.medal] > medalRank[medal]
                ? prevRecord.medal
                : medal;
            const flightCourseRecords = {
              ...(prev.flightCourseRecords ?? {}),
              [courseId]: {
                bestTime: prevRecord ? Math.min(prevRecord.bestTime, elapsedSec) : elapsedSec,
                bestScore: prevRecord ? Math.max(prevRecord.bestScore, score) : score,
                medal: bestMedal,
              },
            };
            const raceCount = completedFlightCourses.length;
            const sqDone =
              raceCount >= 3 && !prev.completedSideQuests.includes('sq_sky_races')
                ? [...prev.completedSideQuests, 'sq_sky_races']
                : prev.completedSideQuests;
            const prevFastest = prev.personalRecords?.fastestSkyRingSec ?? null;
            const nextFastest =
              prevFastest === null ? elapsedSec : Math.min(prevFastest, elapsedSec);
            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  completedFlightCourses,
                  flightCourseRecords,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + 45,
                  sideQuestProgress: { ...prev.sideQuestProgress, sq_sky_races: raceCount },
                  completedSideQuests: sqDone,
                  personalRecords: {
                    ...prev.personalRecords,
                    fastestSkyRingSec: nextFastest,
                  },
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                    aetherShards: prev.inventory.aetherShards + (firstClear ? 1 : 0),
                  },
                },
                xpGain
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            const snapshot = { ...next, playerPos: pos };
            saveGameToSlot('autosave', snapshot, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return snapshot;
          });
        },
        onBossCheckpoint: (bossName) => {
          const pos = engineRef.current?.getPlayerPosition() ?? progressRef.current.playerPos;
          const snapshot: PlayerProgress = { ...progressRef.current, playerPos: pos };
          saveGameToSlot('autosave', snapshot, hudRef.current.kingdom);
          setSaveSlots(loadAllSaveSlots());
          setRecentSave(getMostRecentSave());
          engineRef.current?.showToast(`Checkpoint saved before ${bossName}`, 2.6);
        },
        onDiscoverRealm: (realmId: ForgottenRealmId, name: string, xp: number, gold: number) => {
          setProgress((prev) => {
            const existing = prev.discoveredRealms ?? [];
            if (existing.includes(realmId)) return prev;
            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  discoveredRealms: [...existing, realmId],
                  journalHistory: appendHistory(prev, `Discovered Forgotten Realm: ${name}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards: prev.inventory.aetherShards + 1,
                  },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onCompleteWorldEvent: (eventId, title, xp, gold, shards) => {
          setProgress((prev) => {
            const completed = prev.completedWorldEvents ?? [];
            const nextCompleted = completed.includes(eventId) ? completed : [...completed, eventId];
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  completedWorldEvents: nextCompleted,
                  personalRecords: {
                    ...prev.personalRecords,
                    worldEventsCompleted: (prev.personalRecords?.worldEventsCompleted ?? 0) + 1,
                  },
                  journalHistory: appendHistory(prev, `Completed World Event: ${title}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards: prev.inventory.aetherShards + shards,
                  },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteDungeon: (dungeonId, name, xp, gold, shards, recipeId) => {
          setProgress((prev) => {
            const existing = prev.completedDungeons ?? [];
            if (existing.includes(dungeonId)) return prev;
            const nextRecipes = (prev.unlockedRecipes ?? []).includes(recipeId)
              ? prev.unlockedRecipes ?? []
              : [...(prev.unlockedRecipes ?? []), recipeId];
            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  completedDungeons: [...existing, dungeonId],
                  unlockedRecipes: nextRecipes,
                  personalRecords: {
                    ...prev.personalRecords,
                    dungeonsCleared: (prev.personalRecords?.dungeonsCleared ?? 0) + 1,
                  },
                  journalHistory: appendHistory(prev, `Unsealed Secret Dungeon: ${name}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards: prev.inventory.aetherShards + shards,
                  },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onCompleteDragonArena: (arenaId, elapsedSec, medal, xp, gold, cosmeticId) => {
          const medalRank: Record<'bronze' | 'silver' | 'gold', number> = {
            bronze: 1,
            silver: 2,
            gold: 3,
          };
          setProgress((prev) => {
            const prevRec = prev.dragonArenaRecords?.[arenaId];
            const bestMedal: 'bronze' | 'silver' | 'gold' =
              prevRec && medalRank[prevRec.medal] > medalRank[medal] ? prevRec.medal : medal;
            const nextCosmetics = prev.inventory.unlockedCosmetics.includes(cosmeticId)
              ? prev.inventory.unlockedCosmetics
              : [...prev.inventory.unlockedCosmetics, cosmeticId];
            const firstClear = !prevRec || prevRec.completions <= 0;
            const xpGain = firstClear ? xp : Math.round(xp * 0.45);
            const goldGain = firstClear ? gold : Math.round(gold * 0.45);

            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + 55,
                  dragonArenaRecords: {
                    ...(prev.dragonArenaRecords ?? {}),
                    [arenaId]: {
                      bestTimeSec: prevRec
                        ? Math.min(prevRec.bestTimeSec, Math.round(elapsedSec))
                        : Math.round(elapsedSec),
                      medal: bestMedal,
                      completions: (prevRec?.completions ?? 0) + 1,
                    },
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Conquered Dragon Arena (${medal.toUpperCase()}, ${Math.round(elapsedSec)}s)`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                    aetherShards: prev.inventory.aetherShards + (firstClear ? 2 : 1),
                    unlockedCosmetics: nextCosmetics,
                  },
                },
                xpGain
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onMythicBossDefeated: (bossId, name, rewardGold) => {
          setProgress((prev) => {
            const existing = prev.defeatedMythicBosses ?? [];
            const nextMythic = existing.includes(bossId) ? existing : [...existing, bossId];
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  defeatedMythicBosses: nextMythic,
                  personalRecords: {
                    ...prev.personalRecords,
                    bossRematchClears: (prev.personalRecords?.bossRematchClears ?? 0) + 1,
                  },
                  journalHistory: appendHistory(prev, `Vanquished Mythic Rematch: ${name}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + rewardGold,
                    aetherShards: prev.inventory.aetherShards + 3,
                  },
                },
                320
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onFlightSingleRecord: (meters) => {
          setProgress((prev) => {
            const cur = prev.personalRecords?.longestSingleFlight ?? 0;
            if (meters <= cur) return prev;
            return {
              ...prev,
              personalRecords: {
                ...prev.personalRecords,
                longestSingleFlight: Math.round(meters),
              },
            };
          });
        },
        onCompleteWarEncounter: (warId, elapsedSec, bonusCleared) => {
          const def = WAR_ENCOUNTERS.find((w) => w.id === warId);
          if (!def) return;
          setProgress((prev) => {
            const prevRec = prev.completedWarEncounters?.[warId];
            const firstClear = !prevRec || prevRec.completions <= 0;
            const bonusMult = bonusCleared ? 1.25 : 1;
            const xpGain = Math.round((firstClear ? def.rewardXp : def.rewardXp * 0.5) * bonusMult);
            const goldGain = Math.round(
              (firstClear ? def.rewardGold : def.rewardGold * 0.5) * bonusMult
            );
            const steelGain = firstClear ? def.rewardDragonsteel : Math.max(1, Math.floor(def.rewardDragonsteel / 2));
            const coreGain = firstClear ? def.rewardEmberCores : Math.max(1, Math.floor(def.rewardEmberCores / 2));

            const nextCompletedWars = {
              ...(prev.completedWarEncounters ?? {}),
              [warId]: {
                completions: (prevRec?.completions ?? 0) + 1,
                bestTimeSec: prevRec
                  ? Math.min(prevRec.bestTimeSec, Math.round(elapsedSec))
                  : Math.round(elapsedSec),
                bonusCleared: Boolean(prevRec?.bonusCleared || bonusCleared),
              },
            };

            const nextCosmetics = prev.inventory.unlockedCosmetics.includes(def.rewardCosmeticId)
              ? prev.inventory.unlockedCosmetics
              : [...prev.inventory.unlockedCosmetics, def.rewardCosmeticId];

            const titlesSet = new Set(prev.unlockedTitles ?? ['Bearer of the Last Flame']);
            titlesSet.add(def.rewardTitle);
            const allWarsCleared = WAR_ENCOUNTERS.every(
              (w) => (nextCompletedWars[w.id]?.completions ?? 0) > 0
            );
            if (allWarsCleared) {
              titlesSet.add('Eternal Champion of Eldoria');
            }

            const techSet = new Set(prev.unlockedTechniques ?? []);
            if (def.unlockTechniqueId) techSet.add(def.unlockTechniqueId);

            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + (firstClear ? 140 : 65),
                  completedWarEncounters: nextCompletedWars,
                  unlockedTechniques: Array.from(techSet),
                  unlockedTitles: Array.from(titlesSet),
                  warMaterials: {
                    dragonsteel: (prev.warMaterials?.dragonsteel ?? 0) + steelGain,
                    emberCores: (prev.warMaterials?.emberCores ?? 0) + coreGain,
                  },
                  combatRecords: {
                    ...(prev.combatRecords ?? {}),
                    perfectParries: prev.combatRecords?.perfectParries ?? 0,
                    perfectDodges: prev.combatRecords?.perfectDodges ?? 0,
                    commandersDefeated: prev.combatRecords?.commandersDefeated ?? 0,
                    warEncountersCleared: (prev.combatRecords?.warEncountersCleared ?? 0) + 1,
                    teamFinishersExecuted: prev.combatRecords?.teamFinishersExecuted ?? 0,
                    aerialSupportStrikes: prev.combatRecords?.aerialSupportStrikes ?? 0,
                    trainingDrillsCompleted: prev.combatRecords?.trainingDrillsCompleted ?? 0,
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Victory in ${def.title} (${Math.round(elapsedSec)}s${bonusCleared ? ', Tactical Bonus' : ''}) — +${steelGain} Dragonsteel, +${coreGain} Ember Cores`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                    aetherShards: prev.inventory.aetherShards + (firstClear ? 2 : 1),
                    unlockedCosmetics: nextCosmetics,
                  },
                },
                xpGain
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onCompleteTrainingDrill: (drillId, elapsedSec) => {
          const def = TRAINING_DRILLS.find((d) => d.id === drillId);
          if (!def) return;
          setProgress((prev) => {
            const existingDrills = prev.completedTrainingDrills ?? [];
            const firstClear = !existingDrills.includes(drillId);
            const nextDrills = firstClear ? [...existingDrills, drillId] : existingDrills;
            const techSet = new Set(prev.unlockedTechniques ?? []);
            if (def.unlockTechniqueId) techSet.add(def.unlockTechniqueId);

            const xpGain = firstClear ? def.rewardXp : Math.round(def.rewardXp * 0.35);
            const goldGain = firstClear ? def.rewardGold : Math.round(def.rewardGold * 0.35);

            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  completedTrainingDrills: nextDrills,
                  unlockedTechniques: Array.from(techSet),
                  combatRecords: {
                    ...(prev.combatRecords ?? {}),
                    perfectParries: prev.combatRecords?.perfectParries ?? 0,
                    perfectDodges: prev.combatRecords?.perfectDodges ?? 0,
                    commandersDefeated: prev.combatRecords?.commandersDefeated ?? 0,
                    warEncountersCleared: prev.combatRecords?.warEncountersCleared ?? 0,
                    teamFinishersExecuted: prev.combatRecords?.teamFinishersExecuted ?? 0,
                    aerialSupportStrikes: prev.combatRecords?.aerialSupportStrikes ?? 0,
                    trainingDrillsCompleted: (prev.combatRecords?.trainingDrillsCompleted ?? 0) + 1,
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Completed Training Drill: ${def.title} (${Math.round(elapsedSec)}s)`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                  },
                },
                xpGain
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onCombatRecordEvent: (event) => {
          setProgress((prev) => {
            const rec = {
              ...(prev.combatRecords ?? {}),
              perfectParries: prev.combatRecords?.perfectParries ?? 0,
              perfectDodges: prev.combatRecords?.perfectDodges ?? 0,
              commandersDefeated: prev.combatRecords?.commandersDefeated ?? 0,
              warEncountersCleared: prev.combatRecords?.warEncountersCleared ?? 0,
              teamFinishersExecuted: prev.combatRecords?.teamFinishersExecuted ?? 0,
              aerialSupportStrikes: prev.combatRecords?.aerialSupportStrikes ?? 0,
              trainingDrillsCompleted: prev.combatRecords?.trainingDrillsCompleted ?? 0,
            };
            if (event === 'perfect_parry') rec.perfectParries += 1;
            else if (event === 'perfect_dodge') rec.perfectDodges += 1;
            else if (event === 'commander_defeated') rec.commandersDefeated += 1;
            else if (event === 'team_finisher') rec.teamFinishersExecuted += 1;
            else if (event === 'aerial_support') rec.aerialSupportStrikes += 1;

            const techSet = new Set(prev.unlockedTechniques ?? []);
            if (rec.perfectParries >= 5 && !techSet.has('riposte_flash')) {
              techSet.add('riposte_flash');
              engineRef.current?.showToast('Technique Unlocked: Sovereign Parry Riposte!', 3.6);
            }

            return evaluateAchievements(
              {
                ...prev,
                combatRecords: rec,
                unlockedTechniques: Array.from(techSet),
              },
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCombatMasteryEvent: (ev) => {
          setProgress((prev) => {
            const rec = {
              ...(prev.combatRecords ?? {}),
              perfectParries: prev.combatRecords?.perfectParries ?? 0,
              perfectDodges: prev.combatRecords?.perfectDodges ?? 0,
              commandersDefeated: prev.combatRecords?.commandersDefeated ?? 0,
              warEncountersCleared: prev.combatRecords?.warEncountersCleared ?? 0,
              teamFinishersExecuted: prev.combatRecords?.teamFinishersExecuted ?? 0,
              aerialSupportStrikes: prev.combatRecords?.aerialSupportStrikes ?? 0,
              trainingDrillsCompleted: prev.combatRecords?.trainingDrillsCompleted ?? 0,
              totalEnemiesDefeated: prev.combatRecords?.totalEnemiesDefeated ?? 0,
              bossVictories: prev.combatRecords?.bossVictories ?? 0,
              longestCombo: prev.combatRecords?.longestCombo ?? 0,
              highestAccuracyPct: prev.combatRecords?.highestAccuracyPct ?? 0,
              legendaryChallengesCleared: prev.combatRecords?.legendaryChallengesCleared ?? 0,
              momentumSurgesTriggered: prev.combatRecords?.momentumSurgesTriggered ?? 0,
              flankStrikesLanded: prev.combatRecords?.flankStrikesLanded ?? 0,
              signatureMovesUsed: prev.combatRecords?.signatureMovesUsed ?? 0,
              signatureBranchesLanded: prev.combatRecords?.signatureBranchesLanded ?? 0,
              bossWeaknessesExploited: prev.combatRecords?.bossWeaknessesExploited ?? 0,
              arcaneInterrupts: prev.combatRecords?.arcaneInterrupts ?? 0,
              forgingMilestones: prev.combatRecords?.forgingMilestones ?? 0,
              aerialBarrelRolls: prev.combatRecords?.aerialBarrelRolls ?? 0,
              ascendedDragonAssists: prev.combatRecords?.ascendedDragonAssists ?? 0,
              covenantTrialsCleared: prev.combatRecords?.covenantTrialsCleared ?? 0,
              eternalCrucibleCleared: prev.combatRecords?.eternalCrucibleCleared ?? 0,
              parryAscensionChains: prev.combatRecords?.parryAscensionChains ?? 0,
              aerialCrescentCombos: prev.combatRecords?.aerialCrescentCombos ?? 0,
              spellSwordSyncs: prev.combatRecords?.spellSwordSyncs ?? 0,
            };
            let nextDrillRecords = prev.trainingDrillRecords ?? {};
            let masteryGain = 0;
            let bondGain = 0;

            if (ev.kind === 'enemy_defeated') {
              rec.totalEnemiesDefeated += 1;
              masteryGain = 6;
            } else if (ev.kind === 'boss_victory') {
              rec.bossVictories += 1;
              masteryGain = 45;
            } else if (ev.kind === 'combo_record') {
              rec.longestCombo = Math.max(rec.longestCombo, Math.round(ev.value ?? 0));
            } else if (ev.kind === 'accuracy_record') {
              rec.highestAccuracyPct = Math.max(rec.highestAccuracyPct, Math.round(ev.value ?? 0));
            } else if (ev.kind === 'momentum_surge') {
              rec.momentumSurgesTriggered += 1;
              masteryGain = 10;
            } else if (ev.kind === 'flank_strike') {
              rec.flankStrikesLanded += 1;
              masteryGain = 6;
            } else if (ev.kind === 'signature_used') {
              rec.signatureMovesUsed += 1;
              masteryGain = 12;
            } else if (ev.kind === 'signature_branch') {
              rec.signatureBranchesLanded += 1;
              masteryGain = 15;
            } else if (ev.kind === 'boss_weakness') {
              rec.bossWeaknessesExploited += 1;
              masteryGain = 14;
            } else if (ev.kind === 'arcane_interrupt') {
              rec.arcaneInterrupts += 1;
              masteryGain = 14;
            } else if (ev.kind === 'aerial_barrel_roll') {
              rec.aerialBarrelRolls += 1;
              masteryGain = 6;
            } else if (ev.kind === 'ascended_dragon_assist') {
              rec.ascendedDragonAssists += 1;
              masteryGain = 14;
              bondGain = 16;
            } else if (ev.kind === 'parry_ascension_chain') {
              rec.parryAscensionChains += 1;
              masteryGain = 16;
            } else if (ev.kind === 'aerial_crescent_combo') {
              rec.aerialCrescentCombos += 1;
              masteryGain = 12;
            } else if (ev.kind === 'spell_sword_sync') {
              rec.spellSwordSyncs += 1;
              masteryGain = 14;
            } else if (ev.kind === 'training_record' && ev.drillId) {
              const acc = Math.round(ev.accuracyPct ?? 0);
              const variety = Math.round(ev.varietyScore ?? 0);
              const sec = Math.max(1, Math.round(ev.elapsedSec ?? 60));
              const grade: 'S' | 'A' | 'B' =
                acc >= 80 && variety >= 60 && sec <= 75
                  ? 'S'
                  : acc >= 62 && variety >= 40
                  ? 'A'
                  : 'B';
              const rankVal: Record<'S' | 'A' | 'B', number> = { S: 3, A: 2, B: 1 };
              const prevRec = nextDrillRecords[ev.drillId];
              const bestGrade: 'S' | 'A' | 'B' =
                prevRec && rankVal[prevRec.grade] > rankVal[grade] ? prevRec.grade : grade;
              nextDrillRecords = {
                ...nextDrillRecords,
                [ev.drillId]: {
                  completions: (prevRec?.completions ?? 0) + 1,
                  bestTimeSec: prevRec ? Math.min(prevRec.bestTimeSec, sec) : sec,
                  bestAccuracyPct: prevRec ? Math.max(prevRec.bestAccuracyPct, acc) : acc,
                  bestVarietyScore: prevRec ? Math.max(prevRec.bestVarietyScore, variety) : variety,
                  grade: bestGrade,
                },
              };
              rec.highestAccuracyPct = Math.max(rec.highestAccuracyPct, acc);
              masteryGain = 25;
              if (ev.drillId === 'drill_boss_patterns') {
                rec.legendaryChallengesCleared += 1;
              }
            }

            return evaluateAchievements(
              {
                ...prev,
                masteryXp: (prev.masteryXp ?? 0) + masteryGain,
                dragonBondXp: (prev.dragonBondXp ?? 0) + bondGain,
                combatRecords: rec,
                trainingDrillRecords: nextDrillRecords,
              },
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onDiscoverChamber: (chamberId, name, xp, gold, shards) => {
          setProgress((prev) => {
            const existing = prev.discoveredChambers ?? [];
            if (existing.includes(chamberId)) return prev;
            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  masteryXp: (prev.masteryXp ?? 0) + 55,
                  discoveredChambers: [...existing, chamberId],
                  journalHistory: appendHistory(prev, `Uncovered Hidden Chamber: ${name}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards: prev.inventory.aetherShards + shards,
                  },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onDiscoverSkyMonolith: (monolithId, name, xp, gold, shards) => {
          setProgress((prev) => {
            const existing = prev.discoveredSkyMonoliths ?? [];
            if (existing.includes(monolithId)) return prev;
            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  masteryXp: (prev.masteryXp ?? 0) + 60,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + 45,
                  discoveredSkyMonoliths: [...existing, monolithId],
                  journalHistory: appendHistory(prev, `Charted Floating Sky Monolith: ${name}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards: prev.inventory.aetherShards + shards,
                  },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onBossWeaknessDiscovered: (bossId, weaknessLabel) => {
          setProgress((prev) => {
            const existing = prev.discoveredBossWeaknesses ?? [];
            const isNew = !existing.includes(bossId);
            const rec = {
              ...(prev.combatRecords ?? {
                perfectParries: 0,
                perfectDodges: 0,
                commandersDefeated: 0,
                warEncountersCleared: 0,
                teamFinishersExecuted: 0,
                aerialSupportStrikes: 0,
                trainingDrillsCompleted: 0,
              }),
              bossWeaknessesExploited: (prev.combatRecords?.bossWeaknessesExploited ?? 0) + 1,
            };
            if (isNew) {
              engineRef.current?.showToast(
                `Boss Weakness Discovered: ${weaknessLabel}!`,
                3.8
              );
            }
            return evaluateAchievements(
              {
                ...prev,
                masteryXp: (prev.masteryXp ?? 0) + (isNew ? 30 : 8),
                discoveredBossWeaknesses: isNew ? [...existing, bossId] : existing,
                combatRecords: rec,
                journalHistory: isNew
                  ? appendHistory(prev, `Discovered Boss Tactical Weakness: ${weaknessLabel}`)
                  : prev.journalHistory,
              },
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onBossModifiersCleared: (
          bossId,
          modifiers,
          bonusGold,
          bonusShards,
          elapsedSec = 90,
          isMythic = false,
          eternalEmbers = 0
        ) => {
          setProgress((prev) => {
            const prevMods = prev.completedBossModifiers?.[bossId] ?? [];
            const mergedMods = Array.from(new Set([...prevMods, ...modifiers])) as BossModifierId[];
            const safeSec = Math.max(1, Math.round(elapsedSec));
            const rank: 'S' | 'A' | 'B' =
              modifiers.length >= 4 || (safeSec <= 65 && modifiers.length >= 2)
                ? 'S'
                : safeSec <= 110 || modifiers.length >= 2
                ? 'A'
                : 'B';
            const rankOrder: Record<'S' | 'A' | 'B', number> = { S: 3, A: 2, B: 1 };
            const prevRec = prev.crucibleRecords?.[bossId];
            const bestRank: 'S' | 'A' | 'B' =
              prevRec && rankOrder[prevRec.bestRank] > rankOrder[rank] ? prevRec.bestRank : rank;
            const emberGain = Math.max(0, Math.round(eternalEmbers));

            const next = evaluateAchievements(
              {
                ...prev,
                masteryXp: (prev.masteryXp ?? 0) + 90 + modifiers.length * 35,
                eternalEmbers: (prev.eternalEmbers ?? 0) + emberGain,
                completedBossModifiers: {
                  ...(prev.completedBossModifiers ?? {}),
                  [bossId]: mergedMods,
                },
                crucibleRecords: {
                  ...(prev.crucibleRecords ?? {}),
                  [bossId]: {
                    clears: (prevRec?.clears ?? 0) + 1,
                    bestTimeSec: prevRec ? Math.min(prevRec.bestTimeSec, safeSec) : safeSec,
                    maxModifiers: Math.max(prevRec?.maxModifiers ?? 0, modifiers.length),
                    bestRank,
                  },
                },
                journalHistory: appendHistory(
                  prev,
                  `Cleared ${isMythic ? 'Mythic ' : ''}Crucible Rematch (Rank ${rank}, ${modifiers.length} Modifiers · +${bonusGold} Gold${emberGain > 0 ? `, +${emberGain} Eternal Ember` : ''})`
                ),
                inventory: {
                  ...prev.inventory,
                  gold: prev.inventory.gold + bonusGold,
                  aetherShards: prev.inventory.aetherShards + bonusShards,
                },
              },
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            engineRef.current?.showToast(
              `Crucible Rank ${rank}! +${bonusGold} Gold · +${bonusShards} Shards${emberGain > 0 ? ` · +${emberGain} Eternal Ember` : ''}`,
              4.2
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onCompleteCovenantTrial: (trialId, ascended, elapsedSec, rank, modifiers) => {
          const def = ANCIENT_COVENANT_TRIALS.find((t) => t.id === trialId);
          if (!def) return;
          const rankOrder: Record<'S' | 'A' | 'B' | 'C', number> = { S: 4, A: 3, B: 2, C: 1 };
          setProgress((prev) => {
            const prevRec = prev.covenantTrialRecords?.[trialId];
            const firstClear =
              !prevRec || (!prevRec.standardCleared && !prevRec.ascendedCleared);
            const modBonusGoldPct = modifiers.reduce((sum, mid) => {
              const mDef = COVENANT_TRIAL_MODIFIERS.find((cm) => cm.id === mid);
              return sum + (mDef?.bonusGoldPct ?? 0);
            }, 0);
            const modBonusEssence = modifiers.reduce((sum, mid) => {
              const mDef = COVENANT_TRIAL_MODIFIERS.find((cm) => cm.id === mid);
              return sum + (mDef?.bonusEssence ?? 0);
            }, 0);
            const ascMult = ascended ? 1.4 : 1;
            const xpGain = Math.round(
              (firstClear ? def.rewardXp : def.rewardXp * 0.55) * ascMult
            );
            const goldGain = Math.round(
              (firstClear ? def.rewardGold : def.rewardGold * 0.55) *
                ascMult *
                (1 + modBonusGoldPct / 100)
            );
            const essenceGain =
              (firstClear ? def.rewardEssence : Math.max(1, Math.floor(def.rewardEssence / 2))) +
              (ascended ? 1 : 0) +
              modBonusEssence;
            const emberGain =
              (firstClear ? def.rewardEternalEmbers : 1) + (ascended ? 1 : 0);

            const bestRank: 'S' | 'A' | 'B' | 'C' =
              prevRec && rankOrder[prevRec.bestRank] > rankOrder[rank] ? prevRec.bestRank : rank;
            const mergedMods = Array.from(
              new Set([...(prevRec?.modifiersCleared ?? []), ...modifiers])
            ) as CovenantTrialModifierId[];

            const nextCosmetics = prev.inventory.unlockedCosmetics.includes(def.rewardCosmeticId)
              ? prev.inventory.unlockedCosmetics
              : [...prev.inventory.unlockedCosmetics, def.rewardCosmeticId];
            const nextTitles = (prev.unlockedTitles ?? []).includes(def.rewardTitle)
              ? prev.unlockedTitles ?? []
              : [...(prev.unlockedTitles ?? []), def.rewardTitle];

            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  masteryXp: (prev.masteryXp ?? 0) + (ascended ? 180 : 120),
                  dragonBondXp: (prev.dragonBondXp ?? 0) + (ascended ? 140 : 95),
                  covenantEssence: (prev.covenantEssence ?? 0) + essenceGain,
                  eternalEmbers: (prev.eternalEmbers ?? 0) + emberGain,
                  unlockedTitles: nextTitles,
                  covenantTrialRecords: {
                    ...(prev.covenantTrialRecords ?? {}),
                    [trialId]: {
                      standardCleared: Boolean(prevRec?.standardCleared || !ascended),
                      ascendedCleared: Boolean(prevRec?.ascendedCleared || ascended),
                      bestTimeSec: prevRec
                        ? Math.min(prevRec.bestTimeSec, Math.round(elapsedSec))
                        : Math.round(elapsedSec),
                      bestRank,
                      modifiersCleared: mergedMods,
                      completions: (prevRec?.completions ?? 0) + 1,
                    },
                  },
                  combatRecords: {
                    ...prev.combatRecords,
                    covenantTrialsCleared: (prev.combatRecords?.covenantTrialsCleared ?? 0) + 1,
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Honored ${def.title} (${ascended ? 'Ascended ' : ''}Rank ${rank}) — +${essenceGain} Covenant Essence`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                    aetherShards: prev.inventory.aetherShards + 2,
                    unlockedCosmetics: nextCosmetics,
                  },
                },
                xpGain
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            engineRef.current?.showToast(
              `${def.title} Cleared (Rank ${rank})! +${essenceGain} Covenant Essence · +${emberGain} Eternal Embers`,
              4.4
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onCompleteEternalCrucible: (gauntletId, elapsedSec, rank, styleBonusMet) => {
          const def = ETERNAL_CRUCIBLE_GAUNTLETS.find((g) => g.id === gauntletId);
          if (!def) return;
          const rankOrder: Record<'S' | 'A' | 'B' | 'C', number> = { S: 4, A: 3, B: 2, C: 1 };
          setProgress((prev) => {
            const prevRec = prev.eternalCrucibleRecords?.[gauntletId];
            const firstClear = !prevRec || prevRec.clears <= 0;
            const styleMult = styleBonusMet ? 1.25 : 1;
            const xpGain = Math.round(
              (firstClear ? def.rewardXp : def.rewardXp * 0.55) * styleMult
            );
            const goldGain = Math.round(
              (firstClear ? def.rewardGold : def.rewardGold * 0.55) * styleMult
            );
            const essenceGain =
              (firstClear ? def.rewardEssence : Math.max(1, Math.floor(def.rewardEssence / 2))) +
              (styleBonusMet ? 1 : 0);
            const emberGain =
              (firstClear
                ? def.rewardEternalEmbers
                : Math.max(1, Math.floor(def.rewardEternalEmbers / 2))) +
              (rank === 'S' ? 1 : 0);
            const bestRank: 'S' | 'A' | 'B' | 'C' =
              prevRec && rankOrder[prevRec.bestRank] > rankOrder[rank] ? prevRec.bestRank : rank;

            const nextCosmetics =
              def.rewardCosmeticId &&
              !prev.inventory.unlockedCosmetics.includes(def.rewardCosmeticId)
                ? [...prev.inventory.unlockedCosmetics, def.rewardCosmeticId]
                : prev.inventory.unlockedCosmetics;
            const nextTitles = (prev.unlockedTitles ?? []).includes(def.rewardTitle)
              ? prev.unlockedTitles ?? []
              : [...(prev.unlockedTitles ?? []), def.rewardTitle];

            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  masteryXp: (prev.masteryXp ?? 0) + (rank === 'S' ? 210 : 145),
                  dragonBondXp: (prev.dragonBondXp ?? 0) + 125,
                  covenantEssence: (prev.covenantEssence ?? 0) + essenceGain,
                  eternalEmbers: (prev.eternalEmbers ?? 0) + emberGain,
                  unlockedTitles: nextTitles,
                  eternalCrucibleRecords: {
                    ...(prev.eternalCrucibleRecords ?? {}),
                    [gauntletId]: {
                      clears: (prevRec?.clears ?? 0) + 1,
                      bestTimeSec: prevRec
                        ? Math.min(prevRec.bestTimeSec, Math.round(elapsedSec))
                        : Math.round(elapsedSec),
                      bestRank,
                      styleBonusCleared: Boolean(prevRec?.styleBonusCleared || styleBonusMet),
                    },
                  },
                  combatRecords: {
                    ...prev.combatRecords,
                    eternalCrucibleCleared: (prev.combatRecords?.eternalCrucibleCleared ?? 0) + 1,
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Conquered ${def.title} (Rank ${rank}${styleBonusMet ? ', Style Bonus' : ''})`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                    aetherShards: prev.inventory.aetherShards + 3,
                    unlockedCosmetics: nextCosmetics,
                  },
                },
                xpGain
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            engineRef.current?.showToast(
              `Eternal Crucible Cleared (Rank ${rank})! +${essenceGain} Essence · +${emberGain} Embers`,
              4.4
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onDiscoverSkyChamber: (chamberId, name, xp, gold, shards, essence) => {
          setProgress((prev) => {
            const existing = prev.discoveredSkyChambers ?? [];
            if (existing.includes(chamberId)) return prev;
            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  masteryXp: (prev.masteryXp ?? 0) + 75,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + 65,
                  covenantEssence: (prev.covenantEssence ?? 0) + essence,
                  discoveredSkyChambers: [...existing, chamberId],
                  journalHistory: appendHistory(
                    prev,
                    `Discovered Floating Sky Chamber: ${name} (+${essence} Covenant Essence)`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards: prev.inventory.aetherShards + shards,
                  },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onDiscoverSkyRoute: (routeId, name) => {
          setProgress((prev) => {
            const existing = prev.discoveredSkyRoutes ?? [];
            if (existing.includes(routeId)) return prev;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + 35,
                  discoveredSkyRoutes: [...existing, routeId],
                  journalHistory: appendHistory(prev, `Charted High-Altitude Sky Current: ${name}`),
                },
                75
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onLegendaryEnemyEvent: (archetype: LegendaryEnemyArchetypeId, kind: 'encounter' | 'defeat') => {
          const def = LEGENDARY_ENEMY_CODEX.find((e) => e.id === archetype);
          setProgress((prev) => {
            const encountered = prev.encounteredLegendaryEnemies ?? [];
            const nextEncountered = encountered.includes(archetype)
              ? encountered
              : [...encountered, archetype];
            if (kind === 'encounter') {
              if (encountered.includes(archetype)) return prev;
              engineRef.current?.showToast(
                `Bestiary Logged: ${def?.name ?? archetype} — Weakness: ${def?.weakness ?? 'Precision Counters'}`,
                3.8
              );
              return {
                ...prev,
                encounteredLegendaryEnemies: nextEncountered,
                journalHistory: appendHistory(
                  prev,
                  `Encountered Legendary Elite: ${def?.name ?? archetype}`
                ),
              };
            }
            const prevKills = prev.defeatedLegendaryEnemies?.[archetype] ?? 0;
            const firstKill = prevKills === 0;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  masteryXp: (prev.masteryXp ?? 0) + (firstKill ? 65 : 25),
                  covenantEssence: (prev.covenantEssence ?? 0) + (firstKill ? 1 : 0),
                  encounteredLegendaryEnemies: nextEncountered,
                  defeatedLegendaryEnemies: {
                    ...(prev.defeatedLegendaryEnemies ?? {}),
                    [archetype]: prevKills + 1,
                  },
                  journalHistory: firstKill
                    ? appendHistory(
                        prev,
                        `Defeated Legendary Archetype: ${def?.name ?? archetype} (+1 Covenant Essence)`
                      )
                    : prev.journalHistory,
                },
                firstKill ? 140 : 45
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        // Expansion XIII Callbacks
        onDiscoverFrontierZone: (zoneId: EternalFrontierZoneId, name: string) => {
          setProgress((prev) => {
            const existing = prev.discoveredFrontierZones ?? [];
            if (existing.includes(zoneId)) return prev;
            const next = evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  discoveredFrontierZones: [...existing, zoneId],
                  masteryXp: (prev.masteryXp ?? 0) + 55,
                  journalHistory: appendHistory(prev, `Charted Eternal Frontier: ${name}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + 140,
                  },
                },
                165
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
            const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
            saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
            setSaveSlots(loadAllSaveSlots());
            setRecentSave(getMostRecentSave());
            return next;
          });
        },
        onActivateFrontierMechanism: (mechId: string, label: string, xp: number, gold: number) => {
          setProgress((prev) => {
            const existing = prev.activatedFrontierMechanisms ?? [];
            if (existing.includes(mechId)) return prev;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  activatedFrontierMechanisms: [...existing, mechId],
                  masteryXp: (prev.masteryXp ?? 0) + 40,
                  journalHistory: appendHistory(prev, `Activated Frontier Mechanism: ${label}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                  },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onDiscoverTreasureRoute: (
          treasureId: string,
          name: string,
          gold: number,
          shards: number,
          essence: number,
          campDecorId?: string
        ) => {
          setProgress((prev) => {
            const existing = prev.discoveredTreasureRoutes ?? [];
            if (existing.includes(treasureId)) return prev;
            const curDecor = prev.campState?.unlockedDecorations ?? [
              'decor_golden_lanterns',
              'decor_briar_banners',
            ];
            const nextDecor =
              campDecorId && !curDecor.includes(campDecorId)
                ? [...curDecor, campDecorId]
                : curDecor;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  discoveredTreasureRoutes: [...existing, treasureId],
                  covenantEssence: (prev.covenantEssence ?? 0) + essence,
                  campState: {
                    ...(prev.campState ?? {
                      activeLocation: 'camp_aurevian_overlook',
                      unlockedUpgrades: ['camp_sleeping_pavilion'],
                      unlockedDecorations: curDecor,
                      activeDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
                      displayedTrophies: [],
                      fermixNestVisits: 0,
                      restCount: 0,
                    }),
                    unlockedDecorations: nextDecor,
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Recovered Hidden Frontier Treasure: ${name} (+${gold}g)`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards: prev.inventory.aetherShards + shards,
                  },
                },
                180
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteGrandmasterExam: (
          examId: string,
          score: number,
          rank: 'S' | 'A' | 'B' | 'C',
          bonusDone: boolean
        ) => {
          const def = GRANDMASTER_EXAMS.find((e) => e.id === examId);
          setProgress((prev) => {
            const prevRec = prev.grandmasterExamRecords?.[examId];
            const firstClear = !prevRec || prevRec.clears === 0;
            const rankOrder: Record<'S' | 'A' | 'B' | 'C', number> = { S: 4, A: 3, B: 2, C: 1 };
            const bestRank =
              prevRec && rankOrder[prevRec.bestRank] > rankOrder[rank] ? prevRec.bestRank : rank;
            const titles = prev.unlockedTitles ?? ['Bearer of the Last Flame'];
            const nextTitles =
              def?.rewardTitle && !titles.includes(def.rewardTitle)
                ? [...titles, def.rewardTitle]
                : titles;
            const completedObjs = prev.completedCombatObjectives ?? [];
            const nextObjs =
              bonusDone && def && !completedObjs.includes(def.optionalObjectiveId)
                ? [...completedObjs, def.optionalObjectiveId]
                : completedObjs;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  masteryXp: (prev.masteryXp ?? 0) + (firstClear ? 140 : 60),
                  covenantEssence:
                    (prev.covenantEssence ?? 0) + (firstClear ? def?.rewardEssence ?? 2 : 1),
                  unlockedTitles: nextTitles,
                  completedCombatObjectives: nextObjs,
                  grandmasterExamRecords: {
                    ...(prev.grandmasterExamRecords ?? {}),
                    [examId]: {
                      bestScore: Math.max(prevRec?.bestScore ?? 0, score),
                      bestRank,
                      clears: (prevRec?.clears ?? 0) + 1,
                      objectiveBonusMet: Boolean(prevRec?.objectiveBonusMet || bonusDone),
                    },
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Cleared ${def?.title ?? examId} (Rank ${rank}, ${score} pts)`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + (firstClear ? def?.rewardGold ?? 500 : 180),
                  },
                },
                firstClear ? def?.rewardXp ?? 650 : 220
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteDragonCoopTrial: (trialId: string, elapsedSec: number, rank: 'S' | 'A' | 'B') => {
          const def = DRAGON_COOP_TRIALS.find((d) => d.id === trialId);
          setProgress((prev) => {
            const prevRec = prev.dragonCoopTrialRecords?.[trialId];
            const firstClear = !prevRec || prevRec.clears === 0;
            const rankOrder = { S: 3, A: 2, B: 1 };
            const bestRank =
              prevRec && rankOrder[prevRec.bestRank] > rankOrder[rank] ? prevRec.bestRank : rank;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + (firstClear ? def?.rewardBondXp ?? 140 : 60),
                  covenantEssence:
                    (prev.covenantEssence ?? 0) + (firstClear ? def?.rewardEssence ?? 1 : 0),
                  dragonCoopTrialRecords: {
                    ...(prev.dragonCoopTrialRecords ?? {}),
                    [trialId]: {
                      bestTimeSec:
                        prevRec?.bestTimeSec != null
                          ? Math.min(prevRec.bestTimeSec, elapsedSec)
                          : elapsedSec,
                      bestRank,
                      clears: (prevRec?.clears ?? 0) + 1,
                    },
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Cleared Dragon Co-op Trial: ${def?.title ?? trialId} (${elapsedSec}s, Rank ${rank})`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + (firstClear ? def?.rewardGold ?? 300 : 120),
                  },
                },
                firstClear ? def?.rewardXp ?? 380 : 140
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onOpenCamp: () => {
          setActiveModal('camp');
        },
        // Expansion XIV — Infinite Frontier, Relics, Sky Landmarks, World Raids, Hall of Champions & Living Threats
        onDiscoverInfiniteRegion: (regionId: InfiniteExpeditionRegionId, name: string) => {
          setProgress((prev) => {
            const list = prev.discoveredInfiniteRegions ?? [];
            if (list.includes(regionId)) return prev;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  discoveredInfiniteRegions: [...list, regionId],
                  journalHistory: appendHistory(prev, `Charted Infinite Frontier: ${name}`),
                },
                180
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onSolveInfinitePuzzle: (puzzleId: string, label: string, xp: number, gold: number) => {
          setProgress((prev) => {
            const list = prev.solvedInfinitePuzzles ?? [];
            if (list.includes(puzzleId)) return prev;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  solvedInfinitePuzzles: [...list, puzzleId],
                  journalHistory: appendHistory(prev, `Solved Expedition Puzzle: ${label}`),
                  inventory: { ...prev.inventory, gold: prev.inventory.gold + gold },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onDiscoverSecretClue: (clueId: string, title: string, gold: number, shards: number) => {
          setProgress((prev) => {
            const list = prev.discoveredSecretClueSites ?? [];
            if (list.includes(clueId)) return prev;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  discoveredSecretClueSites: [...list, clueId],
                  journalHistory: appendHistory(prev, `Uncovered Clue-Based Secret: ${title}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards: prev.inventory.aetherShards + shards,
                  },
                },
                240
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onDiscoverSkyLandmark: (landmarkId: string, name: string, xp: number, gold: number, shards: number) => {
          setProgress((prev) => {
            const list = prev.discoveredSkyLandmarks ?? [];
            if (list.includes(landmarkId)) return prev;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  discoveredSkyLandmarks: [...list, landmarkId],
                  journalHistory: appendHistory(prev, `Discovered Hidden Sky Landmark: ${name}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + gold,
                    aetherShards: prev.inventory.aetherShards + shards,
                  },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onDiscoverCodexRelic: (relicId: string, name: string) => {
          setProgress((prev) => {
            const existing = prev.relicCodex?.[relicId];
            if (existing?.discovered) return prev;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  relicCodex: {
                    ...(prev.relicCodex ?? {}),
                    [relicId]: {
                      discovered: true,
                      restored: existing?.restored ?? false,
                      discoveredVia: 'World Pedestal Exploration',
                    },
                  },
                  journalHistory: appendHistory(prev, `Recovered Relic Codex Artifact: ${name}`),
                },
                160
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteWorldRaid: (
          raidId: WorldRaidId,
          elapsedSec: number,
          rank: 'S' | 'A' | 'B',
          modifiers: RaidDifficultyModifierId[]
        ) => {
          const def = LEGENDARY_WORLD_RAIDS.find((r) => r.id === raidId);
          setProgress((prev) => {
            const prevRec = prev.worldRaidRecords?.[raidId];
            const isFirstClear = !prevRec?.firstClearClaimed;
            const modGoldMult =
              1 +
              modifiers.reduce((s, mId) => {
                const m = RAID_DIFFICULTY_MODIFIERS.find((x) => x.id === mId);
                return s + (m?.scoreBonusPct ?? 0) / 100;
              }, 0);
            const modEssence = modifiers.reduce((s, mId) => {
              const m = RAID_DIFFICULTY_MODIFIERS.find((x) => x.id === mId);
              return s + (m?.essenceBonus ?? 0);
            }, 0);
            const baseGold = isFirstClear ? def?.firstClearRewardGold ?? 780 : def?.repeatRewardGold ?? 240;
            const goldGain = Math.round(baseGold * modGoldMult);
            const essenceGain = (isFirstClear ? def?.firstClearEssence ?? 4 : 1) + modEssence;
            const rankOrder = { S: 3, A: 2, B: 1 } as const;
            const bestRank: 'S' | 'A' | 'B' =
              prevRec && rankOrder[prevRec.bestRank] > rankOrder[rank] ? prevRec.bestRank : rank;
            const titles = new Set(prev.unlockedTitles ?? ['Bearer of the Last Flame']);
            if (isFirstClear && def?.rewardTitle) titles.add(def.rewardTitle);
            engineRef.current?.showToast(
              isFirstClear
                ? `WORLD RAID FIRST CLEAR: ${def?.title ?? raidId}! (+${goldGain}g · +${essenceGain} Essence · Title Unlocked!)`
                : `World Raid Cleared (${rank}): +${goldGain}g · +${essenceGain} Essence`,
              5.0
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  covenantEssence: (prev.covenantEssence ?? 0) + essenceGain,
                  unlockedTitles: Array.from(titles),
                  worldRaidRecords: {
                    ...(prev.worldRaidRecords ?? {}),
                    [raidId]: {
                      clears: (prevRec?.clears ?? 0) + 1,
                      bestTimeSec: prevRec ? Math.min(prevRec.bestTimeSec, elapsedSec) : elapsedSec,
                      bestRank,
                      firstClearClaimed: true,
                      modifiersCleared: Array.from(new Set([...(prevRec?.modifiersCleared ?? []), ...modifiers])),
                    },
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Cleared World Raid: ${def?.title ?? raidId} (Rank ${rank} · ${elapsedSec}s)`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                  },
                },
                isFirstClear ? def?.firstClearRewardXp ?? 950 : 220
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteChampionTrial: (
          challengeId: string,
          tier: ChampionDifficultyTier,
          evaluation: {
            metrics: ChampionMetricsBreakdown;
            totalScore: number;
            medal: 'bronze' | 'silver' | 'gold' | 'platinum';
          }
        ) => {
          const def = HALL_OF_CHAMPIONS_CHALLENGES.find((c) => c.id === challengeId);
          setProgress((prev) => {
            const prevRec = prev.hallOfChampionsRecords?.[challengeId];
            const firstClear = !prevRec?.firstClearClaimed;
            const medalRank = { bronze: 1, silver: 2, gold: 3, platinum: 4 } as const;
            const tierRank = { standard: 1, master: 2, legendary: 3 } as const;
            const bestMedal =
              prevRec && medalRank[prevRec.medal] > medalRank[evaluation.medal]
                ? prevRec.medal
                : evaluation.medal;
            const bestTier =
              prevRec && tierRank[prevRec.highestTierCleared] > tierRank[tier]
                ? prevRec.highestTierCleared
                : tier;
            const goldGain = firstClear ? def?.rewardGold ?? 260 : 110;
            engineRef.current?.showToast(
              `Hall of Champions: ${def?.title ?? challengeId} — ${evaluation.medal.toUpperCase()} (${evaluation.totalScore} pts)!`,
              4.8
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  hallOfChampionsRecords: {
                    ...(prev.hallOfChampionsRecords ?? {}),
                    [challengeId]: {
                      bestScore: Math.max(prevRec?.bestScore ?? 0, evaluation.totalScore),
                      medal: bestMedal,
                      highestTierCleared: bestTier,
                      clears: (prevRec?.clears ?? 0) + 1,
                      bestMetrics: evaluation.metrics,
                      firstClearClaimed: true,
                    },
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Hall of Champions: ${def?.title ?? challengeId} (${evaluation.medal.toUpperCase()} · ${evaluation.totalScore} pts)`
                  ),
                  inventory: { ...prev.inventory, gold: prev.inventory.gold + goldGain },
                },
                firstClear ? def?.rewardXp ?? 320 : 120
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteLivingThreat: (eventId: string, title: string, bonusMet: boolean) => {
          const def = LIVING_THREAT_EVENTS.find((e) => e.id === eventId);
          setProgress((prev) => {
            const prevRec = prev.livingThreatRecords?.[eventId];
            const goldGain = (def?.rewardGold ?? 180) + (bonusMet ? 75 : 0);
            engineRef.current?.showToast(
              `Living Threat Neutralized: ${title}! (+${goldGain}g${bonusMet ? ' · Bonus Objective!' : ''})`,
              4.4
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  livingThreatRecords: {
                    ...(prev.livingThreatRecords ?? {}),
                    [eventId]: {
                      completions: (prevRec?.completions ?? 0) + 1,
                      failures: prevRec?.failures ?? 0,
                      bonusObjectivesCleared: (prevRec?.bonusObjectivesCleared ?? 0) + (bonusMet ? 1 : 0),
                      lastOutcome: 'victory',
                      worldReactionText: def?.worldReactionVictory ?? 'The realm celebrates your swift defense.',
                    },
                  },
                  journalHistory: appendHistory(prev, `Resolved Living Threat: ${title}`),
                  inventory: { ...prev.inventory, gold: prev.inventory.gold + goldGain },
                },
                def?.rewardXp ?? 240
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        // Expansion XV — The Eternal Crown Callbacks
        onDiscoverAncientRegion: (regionId: AncientCivRegionId, name: string) => {
          const def = ANCIENT_CIV_REGIONS.find((r) => r.id === regionId);
          setProgress((prev) => {
            const list = prev.discoveredAncientRegions ?? [];
            if (list.includes(regionId)) return prev;
            const cosmetics = new Set(prev.inventory.unlockedCosmetics ?? []);
            if (def?.rewardCosmeticId) cosmetics.add(def.rewardCosmeticId);
            engineRef.current?.audio.playAncientCivMotif(def?.kingdom ?? 'aurevian');
            engineRef.current?.showToast(
              `Ancient Civilization Discovered: ${name}! (+280 XP · +220 Gold)`,
              4.6
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  discoveredAncientRegions: [...list, regionId],
                  recentEternalCrownDiscoveries: [
                    {
                      id: `disc_reg_${Date.now()}`,
                      title: `Discovered Ancient Region: ${name}`,
                      category: 'Ancient Civ',
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    },
                    ...(prev.recentEternalCrownDiscoveries ?? []),
                  ].slice(0, 12),
                  journalHistory: appendHistory(prev, `Discovered Ancient Civilization: ${name}`),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + 220,
                    unlockedCosmetics: Array.from(cosmetics),
                  },
                },
                280
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onSolveAncientPuzzle: (puzzleId: string, label: string, xp: number, gold: number) => {
          setProgress((prev) => {
            const solved = prev.solvedAncientPuzzles ?? [];
            if (solved.includes(puzzleId)) return prev;
            engineRef.current?.showToast(
              `Ancient Mechanism Solved: ${label}! (+${xp} XP · +${gold} Gold)`,
              4.2
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  solvedAncientPuzzles: [...solved, puzzleId],
                  recentEternalCrownDiscoveries: [
                    {
                      id: `disc_puz_${Date.now()}`,
                      title: `Solved Ancient Puzzle: ${label}`,
                      category: 'Mechanism',
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    },
                    ...(prev.recentEternalCrownDiscoveries ?? []),
                  ].slice(0, 12),
                  journalHistory: appendHistory(prev, `Solved Ancient Mechanism: ${label}`),
                  inventory: { ...prev.inventory, gold: prev.inventory.gold + gold },
                },
                xp
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onReadAncientInscription: (inscriptionId: string, title: string, excerpt: string) => {
          setProgress((prev) => {
            const read = prev.readAncientInscriptions ?? [];
            const isNew = !read.includes(inscriptionId);
            engineRef.current?.showToast(
              isNew
                ? `Ancient Inscription Deciphered: "${title}" (+140 XP) — ${excerpt}`
                : `"${title}" — ${excerpt}`,
              5.0
            );
            if (!isNew) return prev;
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  readAncientInscriptions: [...read, inscriptionId],
                  recentEternalCrownDiscoveries: [
                    {
                      id: `disc_ins_${Date.now()}`,
                      title: `Deciphered Inscription: ${title}`,
                      category: 'Lore',
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    },
                    ...(prev.recentEternalCrownDiscoveries ?? []),
                  ].slice(0, 12),
                  journalHistory: appendHistory(prev, `Deciphered Ancient Inscription: ${title}`),
                },
                140
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteCrownTrial: (
          trialId: CrownTrialId,
          score: number,
          elapsedSec: number,
          grade: 'bronze' | 'silver' | 'gold' | 'platinum',
          modifiers: CrownTrialModifierId[]
        ) => {
          const def = CROWN_TRIALS.find((t) => t.id === trialId);
          setProgress((prev) => {
            const prevRec = prev.crownTrialRecords?.[trialId];
            const firstClear = !prevRec?.firstClearClaimed;
            const gradeRank = { bronze: 1, silver: 2, gold: 3, platinum: 4 } as const;
            const bestGrade =
              prevRec && gradeRank[prevRec.grade] > gradeRank[grade] ? prevRec.grade : grade;
            const modMult = modifiers.reduce((m, mid) => {
              const md = CROWN_TRIAL_MODIFIERS.find((x) => x.id === mid);
              return m * (md?.scoreMultiplier ?? 1);
            }, 1);
            const goldGain = Math.round((firstClear ? def?.rewardGold ?? 540 : 180) * Math.min(1.6, modMult));
            const essenceGain = firstClear ? def?.rewardEssence ?? 2 : 1;
            const cosmetics = new Set(prev.inventory.unlockedCosmetics ?? []);
            if (firstClear && def?.rewardCosmeticId) cosmetics.add(def.rewardCosmeticId);
            const nextCodex = { ...(prev.relicCodex ?? {}) };
            if (firstClear && def?.rewardRelicId && !nextCodex[def.rewardRelicId]?.discovered) {
              nextCodex[def.rewardRelicId] = {
                discovered: true,
                restored: false,
                discoveredVia: def.title,
              };
            }
            engineRef.current?.audio.playCrownTrialFanfare(grade);
            engineRef.current?.showToast(
              `CROWN TRIAL COMPLETE: ${def?.title ?? trialId} — ${grade.toUpperCase()} (${score} pts · +${goldGain}G · +${essenceGain} Essence)`,
              5.0
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  covenantEssence: (prev.covenantEssence ?? 0) + essenceGain,
                  relicCodex: nextCodex,
                  crownTrialRecords: {
                    ...(prev.crownTrialRecords ?? {}),
                    [trialId]: {
                      clears: (prevRec?.clears ?? 0) + 1,
                      bestScore: Math.max(prevRec?.bestScore ?? 0, score),
                      bestTimeSec: prevRec ? Math.min(prevRec.bestTimeSec, elapsedSec) : elapsedSec,
                      grade: bestGrade,
                      modifiersCleared: Array.from(
                        new Set([...(prevRec?.modifiersCleared ?? []), ...modifiers])
                      ),
                      firstClearClaimed: true,
                    },
                  },
                  recentEternalCrownDiscoveries: [
                    {
                      id: `disc_ct_${Date.now()}`,
                      title: `Crown Trial (${grade.toUpperCase()}): ${def?.title ?? trialId}`,
                      category: 'Crown Trial',
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    },
                    ...(prev.recentEternalCrownDiscoveries ?? []),
                  ].slice(0, 12),
                  journalHistory: appendHistory(
                    prev,
                    `Completed Crown Trial: ${def?.title ?? trialId} (${grade.toUpperCase()} · ${score} pts)`
                  ),
                  inventory: {
                    ...prev.inventory,
                    gold: prev.inventory.gold + goldGain,
                    unlockedCosmetics: Array.from(cosmetics),
                  },
                },
                firstClear ? def?.rewardXp ?? 720 : 210
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteSiegeOperation: (
          siegeId: SiegeOperationId,
          victory: boolean,
          elapsedSec: number,
          bonusMet: boolean
        ) => {
          const def = SIEGE_OPERATIONS.find((s) => s.id === siegeId);
          setProgress((prev) => {
            const prevRec = prev.siegeOperationRecords?.[siegeId];
            const firstClear = victory && !prevRec?.firstClearClaimed;
            const kId = def?.kingdom ?? 'aurevian';
            const prevThreat = prev.kingdomThreatLevels?.[kId] ?? 18;
            const nextThreat = victory
              ? Math.max(0, prevThreat - (def?.threatReduction ?? 16))
              : Math.min(85, prevThreat + 8);
            const goldGain = victory
              ? (firstClear ? def?.rewardGold ?? 380 : 160) + (bonusMet ? 85 : 0)
              : 0;
            const essenceGain = firstClear ? def?.rewardEssence ?? 1 : 0;
            engineRef.current?.showToast(
              victory
                ? `SIEGE REPELLED: ${def?.title ?? siegeId}! (+${goldGain}G · ${KINGDOMS[kId].name} Threat -> ${nextThreat}%)`
                : `Siege Retreat: ${def?.title ?? siegeId} — ${def?.failureConsequenceNote ?? 'Try again anytime.'}`,
              4.8
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  covenantEssence: (prev.covenantEssence ?? 0) + essenceGain,
                  kingdomThreatLevels: {
                    ...(prev.kingdomThreatLevels ?? {
                      aurevian: 15,
                      silverwyn: 15,
                      ebonreach: 22,
                      thornhelm: 18,
                      drakemoor: 24,
                    }),
                    [kId]: nextThreat,
                  },
                  siegeOperationRecords: {
                    ...(prev.siegeOperationRecords ?? {}),
                    [siegeId]: {
                      clears: (prevRec?.clears ?? 0) + (victory ? 1 : 0),
                      failures: (prevRec?.failures ?? 0) + (victory ? 0 : 1),
                      bestTimeSec: victory
                        ? prevRec && prevRec.bestTimeSec > 0
                          ? Math.min(prevRec.bestTimeSec, elapsedSec)
                          : elapsedSec
                        : prevRec?.bestTimeSec ?? 0,
                      bonusCleared: Boolean(prevRec?.bonusCleared || (victory && bonusMet)),
                      firstClearClaimed: Boolean(prevRec?.firstClearClaimed || firstClear),
                      lastOutcome: victory ? 'victory' : 'retreat',
                    },
                  },
                  recentEternalCrownDiscoveries: victory
                    ? [
                        {
                          id: `disc_sg_${Date.now()}`,
                          title: `Defended Kingdom Siege: ${def?.title ?? siegeId}`,
                          category: 'Siege',
                          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        },
                        ...(prev.recentEternalCrownDiscoveries ?? []),
                      ].slice(0, 12)
                    : prev.recentEternalCrownDiscoveries ?? [],
                  journalHistory: appendHistory(
                    prev,
                    victory
                      ? `Repelled Kingdom Siege: ${def?.title ?? siegeId}`
                      : `Retreated from Siege: ${def?.title ?? siegeId}`
                  ),
                  inventory: { ...prev.inventory, gold: prev.inventory.gold + goldGain },
                },
                victory ? (firstClear ? def?.rewardXp ?? 460 : 160) : 0
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onDiscoverFermixMemory: (
          memoryId: FermixMemoryId,
          title: string,
          bondXp: number,
          gold: number,
          relicId?: string
        ) => {
          setProgress((prev) => {
            const list = prev.discoveredFermixMemories ?? [];
            if (list.includes(memoryId)) return prev;
            const nextCodex = { ...(prev.relicCodex ?? {}) };
            if (relicId && !nextCodex[relicId]?.discovered) {
              nextCodex[relicId] = {
                discovered: true,
                restored: false,
                discoveredVia: `Fermix Ancient Sanctuary (${title})`,
              };
            }
            engineRef.current?.showToast(
              `Fermix Ancient Memory Awakened: ${title}! (+${bondXp} Bond XP · +${gold}G)`,
              4.8
            );
            return evaluateAchievements(
              {
                ...prev,
                discoveredFermixMemories: [...list, memoryId],
                dragonBondXp: (prev.dragonBondXp ?? 0) + bondXp,
                relicCodex: nextCodex,
                recentEternalCrownDiscoveries: [
                  {
                    id: `disc_fm_${Date.now()}`,
                    title: `Fermix Memory: ${title}`,
                    category: 'Dragon Legacy',
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  },
                  ...(prev.recentEternalCrownDiscoveries ?? []),
                ].slice(0, 12),
                journalHistory: appendHistory(prev, `Witnessed Fermix Memory: ${title}`),
                inventory: { ...prev.inventory, gold: prev.inventory.gold + gold },
              },
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteFermixLegacyTrial: (
          trialId: FermixLegacyTrialId,
          elapsedSec: number,
          grade: 'S' | 'A' | 'B'
        ) => {
          const def = FERMIX_LEGACY_TRIALS.find((t) => t.id === trialId);
          setProgress((prev) => {
            const prevRec = prev.completedFermixLegacyTrials?.[trialId];
            const firstClear = !prevRec?.firstClearClaimed;
            const rankOrd = { S: 3, A: 2, B: 1 } as const;
            const bestGrade: 'S' | 'A' | 'B' =
              prevRec && rankOrd[prevRec.grade] > rankOrd[grade] ? prevRec.grade : grade;
            const goldGain = firstClear ? def?.rewardGold ?? 380 : 140;
            const bondGain = firstClear ? def?.rewardBondXp ?? 170 : 60;
            engineRef.current?.showToast(
              `Fermix Legacy Trial (${grade}): ${def?.title ?? trialId}! (+${bondGain} Bond XP · +${goldGain}G)`,
              4.6
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  dragonBondXp: (prev.dragonBondXp ?? 0) + bondGain,
                  completedFermixLegacyTrials: {
                    ...(prev.completedFermixLegacyTrials ?? {}),
                    [trialId]: {
                      clears: (prevRec?.clears ?? 0) + 1,
                      bestTimeSec: prevRec ? Math.min(prevRec.bestTimeSec, elapsedSec) : elapsedSec,
                      grade: bestGrade,
                      firstClearClaimed: true,
                    },
                  },
                  journalHistory: appendHistory(
                    prev,
                    `Completed Fermix Legacy Trial: ${def?.title ?? trialId} (Grade ${grade})`
                  ),
                  inventory: { ...prev.inventory, gold: prev.inventory.gold + goldGain },
                },
                firstClear ? def?.rewardXp ?? 480 : 150
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompleteEternalArena: (result) => {
          const def = ETERNAL_ARENA_FORMATS.find((f) => f.id === result.formatId);
          setProgress((prev) => {
            const prevRec = prev.eternalArenaRecords?.[result.formatId];
            const firstClear = !prevRec?.firstClearClaimed;
            const prevLadder = prev.eternalArenaLadder ?? {
              rating: 1000,
              division: 'initiate' as ArenaDivisionId,
              currentStreak: 0,
              bestStreak: 0,
              totalWins: 0,
              claimedDivisionRewards: [],
            };
            const tierOrd = { standard: 1, master: 2, legendary: 3 } as const;
            const diffMult =
              result.difficulty === 'legendary' ? 1.45 : result.difficulty === 'master' ? 1.2 : 1.0;
            const ratingGain = Math.round(
              ((def?.rewardRatingBase ?? 80) * diffMult + (result.optionalCleared ? 25 : 0))
            );
            const nextRating = prevLadder.rating + ratingGain;
            const nextDivision = computeArenaDivision(nextRating);
            const nextStreak = prevLadder.currentStreak + 1;
            const goldGain = Math.round(
              (firstClear ? def?.rewardGold ?? 440 : 180) * diffMult + (result.optionalCleared ? 90 : 0)
            );
            engineRef.current?.audio.playArenaFanfare();
            engineRef.current?.showToast(
              `ETERNAL ARENA VICTORY: ${def?.title ?? result.formatId}! +${ratingGain} Rating (${nextDivision.toUpperCase()}) · +${goldGain}G`,
              5.0
            );
            return evaluateAchievements(
              applyXpReward(
                {
                  ...prev,
                  eternalArenaLadder: {
                    ...prevLadder,
                    rating: nextRating,
                    division: nextDivision,
                    currentStreak: nextStreak,
                    bestStreak: Math.max(prevLadder.bestStreak, nextStreak),
                    totalWins: prevLadder.totalWins + 1,
                  },
                  eternalArenaRecords: {
                    ...(prev.eternalArenaRecords ?? {}),
                    [result.formatId]: {
                      clears: (prevRec?.clears ?? 0) + 1,
                      bestScore: Math.max(prevRec?.bestScore ?? 0, result.score),
                      bestTimeSec: prevRec
                        ? Math.min(prevRec.bestTimeSec, result.elapsedSec)
                        : result.elapsedSec,
                      highestDifficulty:
                        prevRec && tierOrd[prevRec.highestDifficulty] > tierOrd[result.difficulty]
                          ? prevRec.highestDifficulty
                          : result.difficulty,
                      bestParries: Math.max(prevRec?.bestParries ?? 0, result.parries),
                      bestAccuracyPct: Math.max(prevRec?.bestAccuracyPct ?? 0, result.accuracyPct),
                      bestComboVariety: Math.max(prevRec?.bestComboVariety ?? 0, result.comboVariety),
                      bestDamageAvoidedPct: Math.max(
                        prevRec?.bestDamageAvoidedPct ?? 0,
                        result.damageAvoidedPct
                      ),
                      optionalCleared: Boolean(prevRec?.optionalCleared || result.optionalCleared),
                      firstClearClaimed: true,
                    },
                  },
                  recentEternalCrownDiscoveries: [
                    {
                      id: `disc_ar_${Date.now()}`,
                      title: `Eternal Arena Win: ${def?.title ?? result.formatId} (+${ratingGain} Rating)`,
                      category: 'Arena',
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    },
                    ...(prev.recentEternalCrownDiscoveries ?? []),
                  ].slice(0, 12),
                  journalHistory: appendHistory(
                    prev,
                    `Won Eternal Arena: ${def?.title ?? result.formatId} (Rating ${nextRating})`
                  ),
                  inventory: { ...prev.inventory, gold: prev.inventory.gold + goldGain },
                },
                firstClear ? def?.rewardXp ?? 520 : 180
              ),
              (m) => engineRef.current?.showToast(m, 3.8)
            );
          });
        },
        onCompanionTeamEvent: (companionId: string, kind: 'assist' | 'mechanism' | 'objective') => {
          setProgress((prev) => {
            const existing = prev.companionTeamRecords?.[companionId] ?? {
              expeditionsCompleted: 0,
              coordinatedAssists: 0,
              mechanismsSolved: 0,
              objectivesCompleted: 0,
            };
            return {
              ...prev,
              companionTeamRecords: {
                ...(prev.companionTeamRecords ?? {}),
                [companionId]: {
                  expeditionsCompleted: existing.expeditionsCompleted,
                  coordinatedAssists: existing.coordinatedAssists + (kind === 'assist' ? 1 : 0),
                  mechanismsSolved: existing.mechanismsSolved + (kind === 'mechanism' ? 1 : 0),
                  objectivesCompleted: existing.objectivesCompleted + (kind === 'objective' ? 1 : 0),
                },
              },
            };
          });
        },
      }
    );

    engineRef.current = engine;

    return () => {
      window.clearTimeout(fallbackTimer);
      engine.dispose();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, sessionKey]);

  // Track playtime while actively playing
  useEffect(() => {
    if (screen !== 'playing') return;
    const timer = window.setInterval(() => {
      setProgress((prev) => ({ ...prev, playTimeSeconds: prev.playTimeSeconds + 1 }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen]);

  // Mobile lifecycle reliability: periodic 90s auto-save, background audio suspend & interruption safety
  useEffect(() => {
    if (screen !== 'playing') return;
    const saveSnapshot = (showPulse = false) => {
      const pos = engineRef.current?.getPlayerPosition() ?? progressRef.current.playerPos;
      const snapshot: PlayerProgress = { ...progressRef.current, playerPos: pos };
      const res = saveGameToSlot('autosave', snapshot, hudRef.current.kingdom);
      setSaveSlots(loadAllSaveSlots());
      setRecentSave(getMostRecentSave());
      if (showPulse && res.ok) {
        pulseAutoSaveIndicator();
      }
    };
    const autoSaveInterval = window.setInterval(() => {
      if (!document.hidden) {
        saveSnapshot(true);
      }
    }, 90000);
    const handleVisibility = () => {
      if (document.hidden) {
        saveSnapshot(false);
        engineRef.current?.setAppBackgrounded(true);
      } else {
        engineRef.current?.setAppBackgrounded(false);
        const hasOverlay = Boolean(activeModal || activeDialogueNpc || cutscene || editTouchLayout);
        engineRef.current?.setPaused(hasOverlay);
      }
    };
    const handlePageHide = () => {
      saveSnapshot(false);
    };
    const handleBlur = () => {
      saveSnapshot(false);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.clearInterval(autoSaveInterval);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('blur', handleBlur);
    };
  }, [screen, activeModal, activeDialogueNpc, cutscene, editTouchLayout, pulseAutoSaveIndicator]);

  // Global RPG menu keyboard shortcuts while playing
  useEffect(() => {
    if (screen !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (cutscene) {
        if (e.code === 'Escape' || e.code === 'Space' || e.code === 'Enter') setCutscene(null);
        return;
      }
      if (activeDialogueNpc) {
        if (e.code === 'Escape') setActiveDialogueNpc(null);
        return;
      }
      if (e.code === 'Escape') {
        setActiveModal((m) => (m ? null : 'pause'));
      } else if (e.code === 'KeyM') {
        setActiveModal((m) => (m === 'map' ? null : 'map'));
      } else if (e.code === 'KeyJ') {
        setActiveModal((m) => (m === 'quests' ? null : 'quests'));
      } else if (e.code === 'KeyI' || e.code === 'KeyK') {
        setActiveModal((m) => (m === 'character' ? null : 'character'));
      } else if (e.code === 'KeyN') {
        setActiveModal((m) => (m === 'dragons' ? null : 'dragons'));
      } else if (e.code === 'KeyT') {
        setActiveModal((m) => (m === 'trials' ? null : 'trials'));
      } else if (e.code === 'KeyP') {
        setActiveModal((m) => (m === 'photo' ? null : 'photo'));
      } else if (e.code === 'KeyH') {
        setActiveModal((m) => (m === 'camp' ? null : 'camp'));
      } else if (e.code === 'KeyU') {
        setActiveModal((m) => (m === 'festival' ? null : 'festival'));
      } else if (e.code === 'KeyL') {
        setActiveModal((m) => (m === 'relic_codex' ? null : 'relic_codex'));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, activeDialogueNpc, cutscene]);

  const startNewGame = () => {
    const fresh = createInitialProgress();
    setProgress(fresh);
    setActiveModal(null);
    setActiveDialogueNpc(null);
    setScreen('playing');
    const prologue = CAMPAIGN_CHAPTERS[0];
    setCutscene({
      label: prologue.label,
      title: prologue.title,
      caption: prologue.cinematicCaption ?? prologue.summary,
    });
  };

  const continueRecentSave = () => {
    if (!recentSave) return;
    setProgress(recentSave.progress);
    setActiveModal(null);
    setScreen('playing');
  };

  const handleLoadSlot = (slot: SaveSlotMeta) => {
    setProgress(slot.progress);
    setActiveModal(null);
    setScreen('playing');
    engineRef.current?.fastTravelTo(
      slot.progress.playerPos.x,
      slot.progress.playerPos.z,
      slot.kingdomName
    );
  };

  const handleSaveSlot = (slotId: string) => {
    const pos = engineRef.current?.getPlayerPosition() ?? progress.playerPos;
    const snapshot: PlayerProgress = { ...progress, playerPos: pos };
    const result = saveGameToSlot(slotId, snapshot, hud.kingdom);
    setSaveSlots(loadAllSaveSlots());
    setRecentSave(getMostRecentSave());
    engineRef.current?.showToast(
      result.ok ? 'Chronicle saved with backup protection' : 'Storage full — unable to save slot',
      2.6
    );
  };

  const handleDeleteSlot = (slotId: string) => {
    deleteSaveSlot(slotId);
    refreshSaveSlots();
  };

  const handleRestoreBackup = () => {
    const res = restoreFromBackupStorage();
    if (res.ok) {
      refreshSaveSlots();
      engineRef.current?.showToast(
        `Restored ${res.restoredCount} verified chronicle(s) from auto-backup`,
        3.0
      );
    } else {
      engineRef.current?.showToast('No backup snapshot available yet', 2.4);
    }
  };

  const handleDialogueChoice = (npcId: string, choice: DialogueChoice) => {
    if (choice.openShop) {
      setActiveDialogueNpc(null);
      setActiveMerchantId(npcId);
      setActiveModal('shop');
      return;
    }

    const trustMap: Record<string, string> = {
      zevurika: 'zevurika',
      kael: 'kael',
      seraphina: 'seraphina',
      eryndor: 'eryndor',
      gorthak: 'gorthak',
      fermix_npc: 'fermix',
    };
    const trustKey = trustMap[npcId];

    if (choice.rewardXp || choice.rewardGold || trustKey || npcId === 'fermix_npc') {
      setProgress((prev) => {
        const nextTrust = trustKey
          ? {
              ...(prev.npcTrust ?? {}),
              [trustKey]: Math.min(100, (prev.npcTrust?.[trustKey] ?? 35) + 8),
            }
          : prev.npcTrust;
        return applyXpReward(
          {
            ...prev,
            dragonUnlocked: npcId === 'fermix_npc' ? true : prev.dragonUnlocked,
            dragonBondXp: (prev.dragonBondXp ?? 0) + (npcId === 'fermix_npc' ? 15 : 0),
            npcTrust: nextTrust,
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold + (choice.rewardGold ?? 0),
            },
          },
          choice.rewardXp ?? 0
        );
      });
    }

    const activeCh = CAMPAIGN_CHAPTERS[progressRef.current.currentChapterIndex];
    if (choice.completeChapter && activeCh?.objectiveType === 'talk' && activeCh.targetId === npcId) {
      advanceChapter(activeCh.index, activeCh.rewardXp, activeCh.rewardGold);
    }

    if (choice.triggerEnding) {
      setProgress((prev) => ({
        ...prev,
        endingChoice: choice.triggerEnding ?? 'covenant_restored',
        currentChapterIndex: 29,
        completedChapters: prev.completedChapters.includes(28)
          ? prev.completedChapters
          : [...prev.completedChapters, 28],
      }));
    }
  };

  const handleCloseDialogue = () => {
    const wasFinalEnding =
      activeDialogueNpc === 'vaelthar_npc' && progressRef.current.endingChoice !== null;
    setActiveDialogueNpc(null);
    if (wasFinalEnding) {
      setScreen('epilogue');
    }
  };

  const handleUpdateCustomization = (c: CharacterCustomization) => {
    setProgress((prev) => ({ ...prev, customization: c }));
    engineRef.current?.applyCustomization(c);
  };

  const handleUpgradeSkill = (skillId: SkillDef['id']) => {
    setProgress((prev) => {
      if (prev.skillPoints <= 0 || (prev.skills[skillId] ?? 1) >= 5) return prev;
      return {
        ...prev,
        skillPoints: prev.skillPoints - 1,
        skills: {
          ...prev.skills,
          [skillId]: (prev.skills[skillId] ?? 1) + 1,
        },
      };
    });
  };

  const handleBuyItem = (item: ShopItemDef) => {
    setProgress((prev) => {
      if (prev.inventory.gold < item.price) return prev;
      const nextInv = { ...prev.inventory, gold: prev.inventory.gold - item.price };
      let nextCust = prev.customization;

      if (item.id === 'buy_health_potion') {
        nextInv.healthPotions += 1;
      } else if (item.id === 'buy_magic_elixir') {
        nextInv.magicElixirs += 1;
      } else if (item.id === 'buy_stamina_tonic') {
        nextInv.staminaTonics += 1;
      } else if (item.category === 'weapon' && item.refId) {
        if (!nextInv.ownedWeapons.includes(item.refId)) {
          nextInv.ownedWeapons = [...nextInv.ownedWeapons, item.refId];
        }
        nextCust = { ...nextCust, weaponId: item.refId };
      } else if (item.category === 'armor' && item.refId) {
        if (!nextInv.ownedArmors.includes(item.refId)) {
          nextInv.ownedArmors = [...nextInv.ownedArmors, item.refId];
        }
        nextCust = { ...nextCust, armorId: item.refId };
      }

      engineRef.current?.showToast(`Purchased ${item.name}`, 2.4);
      return { ...prev, inventory: nextInv, customization: nextCust };
    });
  };

  const handleBuyRegionalDeal = (deal: RegionalMerchantDeal) => {
    setProgress((prev) => {
      if (prev.inventory.gold < deal.price) return prev;
      if (deal.kind === 'diving_charm' && prev.inventory.hasDivingCharm) return prev;

      const nextInv = { ...prev.inventory, gold: prev.inventory.gold - deal.price };
      let nextBondXp = prev.dragonBondXp ?? 0;
      const nextTrust = { ...(prev.npcTrust ?? {}) };

      if (deal.kind === 'health_bundle') {
        nextInv.healthPotions += 3;
      } else if (deal.kind === 'magic_bundle') {
        nextInv.magicElixirs += 3;
      } else if (deal.kind === 'diving_charm') {
        nextInv.hasDivingCharm = true;
      } else if (deal.kind === 'dragon_treat') {
        nextBondXp += 20;
        nextTrust.fermix = Math.min(100, (nextTrust.fermix ?? 55) + 15);
      }

      engineRef.current?.showToast(`Acquired ${deal.name}!`, 2.6);
      return evaluateAchievements(
        {
          ...prev,
          dragonBondXp: nextBondXp,
          npcTrust: nextTrust,
          inventory: nextInv,
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleSellItem = (
    kind: 'aetherShards' | 'healthPotions' | 'magicElixirs' | 'staminaTonics'
  ) => {
    const prices = {
      aetherShards: 65,
      healthPotions: 15,
      magicElixirs: 18,
      staminaTonics: 12,
    };
    setProgress((prev) => {
      if (prev.inventory[kind] <= 0) return prev;
      const earned = prices[kind];
      engineRef.current?.showToast(`Sold item for +${earned} Gold`, 2.0);
      return {
        ...prev,
        inventory: {
          ...prev.inventory,
          [kind]: prev.inventory[kind] - 1,
          gold: prev.inventory.gold + earned,
        },
      };
    });
  };

  const handleSelectDragon = (dragonId: DragonSpeciesDef['id'], summonNow: boolean) => {
    setProgress((prev) => ({ ...prev, activeDragonId: dragonId, dragonUnlocked: true }));
    if (summonNow) {
      setActiveModal(null);
      window.setTimeout(() => {
        if (!hudRef.current.isRidingDragon) {
          engineRef.current?.toggleDragonFromUI();
        }
      }, 60);
    }
  };

  const handleDragonCommand = (cmd: DragonActionCommand) => {
    engineRef.current?.issueDragonCommand(cmd);
    if (
      cmd === 'roar' ||
      cmd === 'fire' ||
      cmd === 'sweep' ||
      cmd === 'shield' ||
      cmd === 'team_finisher' ||
      cmd === 'summon'
    ) {
      setProgress((prev) => ({
        ...prev,
        dragonBondXp: (prev.dragonBondXp ?? 0) + (cmd === 'team_finisher' ? 12 : 5),
      }));
    }
  };

  const handleCustomizeDragon = (
    dragonId: DragonSpeciesDef['id'],
    patch: Partial<DragonCustomizationEntry>
  ) => {
    setProgress((prev) => ({
      ...prev,
      dragonCustomizations: {
        ...prev.dragonCustomizations,
        [dragonId]: {
          ...prev.dragonCustomizations[dragonId],
          ...patch,
        },
      },
    }));
  };

  const handleUpgradeDragon = (dragonId: DragonSpeciesDef['id']) => {
    setProgress((prev) => {
      const current = prev.dragonCustomizations[dragonId];
      if (!current || current.upgradeRank >= 5) return prev;
      const cost = 90 + current.upgradeRank * 65;
      if (prev.inventory.gold < cost) return prev;
      engineRef.current?.showToast(
        `Dragon Bond upgraded to Rank ${current.upgradeRank + 1}! (+5 Speed, Breath & Armor)`,
        2.6
      );
      return {
        ...prev,
        dragonBondXp: (prev.dragonBondXp ?? 0) + 40,
        inventory: {
          ...prev.inventory,
          gold: prev.inventory.gold - cost,
        },
        dragonCustomizations: {
          ...prev.dragonCustomizations,
          [dragonId]: {
            ...current,
            upgradeRank: current.upgradeRank + 1,
          },
        },
      };
    });
  };

  const handleUpgradeDragonCombat = (upgradeId: keyof DragonCombatUpgrades) => {
    const def = DRAGON_COMBAT_UPGRADES.find((u) => u.id === upgradeId);
    if (!def) return;
    setProgress((prev) => {
      const currentMap: DragonCombatUpgrades = prev.dragonCombatUpgrades ?? {
        flameBreath: 0,
        clawTail: 0,
        aegisWard: 0,
        teamSynergy: 0,
      };
      const rank = currentMap[upgradeId] ?? 0;
      if (rank >= def.maxRank) return prev;
      const goldCost = def.goldCosts[rank];
      const shardCost = def.shardCosts[rank];
      const steelCost = def.dragonsteelCosts?.[rank] ?? 0;
      const coreCost = def.emberCoreCosts?.[rank] ?? 0;
      const curSteel = prev.warMaterials?.dragonsteel ?? 0;
      const curCores = prev.warMaterials?.emberCores ?? 0;
      if (
        prev.inventory.gold < goldCost ||
        prev.inventory.aetherShards < shardCost ||
        curSteel < steelCost ||
        curCores < coreCost
      ) {
        return prev;
      }
      engineRef.current?.showToast(
        `${def.name} upgraded to Rank ${rank + 1}/${def.maxRank}!`,
        2.8
      );
      return evaluateAchievements(
        {
          ...prev,
          dragonBondXp: (prev.dragonBondXp ?? 0) + (rank >= 3 ? 95 : 55),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - goldCost,
            aetherShards: prev.inventory.aetherShards - shardCost,
          },
          warMaterials: {
            dragonsteel: curSteel - steelCost,
            emberCores: curCores - coreCost,
          },
          dragonCombatUpgrades: {
            ...currentMap,
            [upgradeId]: rank + 1,
          },
          journalHistory: appendHistory(
            prev,
            `Trained ${def.name} Rank ${rank + 1} with Fermix & Elder Dragons.`
          ),
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleToggleCamera = () => {
    const nextMode = engineRef.current?.toggleCameraMode();
    if (nextMode) {
      setSettings((prev) => ({ ...prev, cameraMode: nextMode }));
    }
  };

  const handleFastTravel = (x: number, z: number, label: string) => {
    engineRef.current?.fastTravelTo(x, z, label);
    setActiveModal(null);
  };

  const handleJumpToChapter = (chapterIndex: number) => {
    const ch = CAMPAIGN_CHAPTERS[chapterIndex];
    if (!ch) return;
    setProgress((prev) => ({
      ...prev,
      currentChapterIndex: chapterIndex,
      dragonUnlocked: true,
      aetherionUnlocked: prev.aetherionUnlocked || chapterIndex >= 16,
      customization:
        chapterIndex >= 16 && !prev.aetherionUnlocked
          ? { ...prev.customization, weaponId: 'aetherion' }
          : prev.customization,
    }));
    engineRef.current?.fastTravelTo(ch.targetPos.x, ch.targetPos.z, `${ch.label}: ${ch.title}`);
    setActiveModal(null);
    if (ch.cinematicCaption) {
      setCutscene({ label: ch.label, title: ch.title, caption: ch.cinematicCaption });
    }
  };

  // --- Expansion IV Gameplay Handlers ---
  const handleUpgradeEquipment = (kind: 'weapon' | 'armor', id: string) => {
    setProgress((prev) => {
      const map = kind === 'weapon' ? prev.weaponUpgrades ?? {} : prev.armorUpgrades ?? {};
      const rank = map[id] ?? 0;
      if (rank >= 5) return prev;
      const goldCost = 70 + rank * 55;
      const shardCost = rank >= 2 ? 2 : 1;
      if (prev.inventory.gold < goldCost || prev.inventory.aetherShards < shardCost) return prev;

      const itemName =
        kind === 'weapon'
          ? WEAPONS.find((w) => w.id === id)?.name ?? 'Blade'
          : ARMORS.find((a) => a.id === id)?.name ?? 'Armor';
      engineRef.current?.showToast(
        `${kind === 'weapon' ? 'Sword tempered' : 'Armor reinforced'} to +${rank + 1}!`,
        2.8
      );
      const next: PlayerProgress = {
        ...prev,
        weaponUpgrades:
          kind === 'weapon' ? { ...map, [id]: rank + 1 } : prev.weaponUpgrades ?? {},
        armorUpgrades:
          kind === 'armor' ? { ...map, [id]: rank + 1 } : prev.armorUpgrades ?? {},
        combatRecords: {
          ...prev.combatRecords,
          forgingMilestones: (prev.combatRecords?.forgingMilestones ?? 0) + 1,
        },
        forgingHistory: [
          {
            id: `forge_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            itemLabel: itemName,
            rank: rank + 1,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
          ...(prev.forgingHistory ?? []),
        ].slice(0, 20),
        inventory: {
          ...prev.inventory,
          gold: prev.inventory.gold - goldCost,
          aetherShards: prev.inventory.aetherShards - shardCost,
        },
      };
      return evaluateAchievements(next, (m) => engineRef.current?.showToast(m, 3.8));
    });
  };

  const handleCraftRecipe = (recipeId: string) => {
    const rec = CRAFTING_RECIPES.find((r) => r.id === recipeId);
    if (!rec) return;
    setProgress((prev) => {
      if (prev.inventory.gold < rec.goldCost || prev.inventory.aetherShards < rec.shardCost) {
        return prev;
      }
      const nextInv = {
        ...prev.inventory,
        gold: prev.inventory.gold - rec.goldCost,
        aetherShards: prev.inventory.aetherShards - rec.shardCost,
      };
      let nextBondXp = prev.dragonBondXp ?? 0;
      const nextTrust = { ...(prev.npcTrust ?? {}) };

      if (rec.id === 'recipe_aether_elixir_pack') {
        nextInv.healthPotions += 3;
        nextInv.magicElixirs += 3;
      } else if (rec.id === 'recipe_diving_charm_t2') {
        nextInv.hasDivingCharm = true;
        nextInv.divingCharmTier = 2;
      } else if (rec.id === 'recipe_dragon_elixir') {
        nextBondXp += 80;
        nextTrust.fermix = Math.min(100, (nextTrust.fermix ?? 55) + 20);
      } else if (rec.cosmeticId && !nextInv.unlockedCosmetics.includes(rec.cosmeticId)) {
        nextInv.unlockedCosmetics = [...nextInv.unlockedCosmetics, rec.cosmeticId];
      }

      const crafted = prev.craftedRecipes ?? [];
      engineRef.current?.showToast(`Crafted ${rec.name}!`, 3.0);
      return evaluateAchievements(
        {
          ...prev,
          dragonBondXp: nextBondXp,
          npcTrust: nextTrust,
          craftedRecipes: crafted.includes(recipeId) ? crafted : [...crafted, recipeId],
          journalHistory: appendHistory(prev, `Forged Schematic: ${rec.name}`),
          inventory: nextInv,
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleEquipTitle = (title: string) => {
    setProgress((prev) => ({ ...prev, activeTitle: title }));
    engineRef.current?.showToast(`Equipped Title: ${title}`, 2.4);
  };

  // --- Expansion IX Combat Mastery Handlers (Fighting Styles & Loadouts) ---
  const handleSelectFightingStyle = (styleId: FightingStyleId) => {
    const def = FIGHTING_STYLES.find((s) => s.id === styleId);
    if (!def) return;
    setProgress((prev) => {
      const unlocked = prev.unlockedFightingStyles ?? ['swift_blade'];
      if (!unlocked.includes(styleId)) return prev;
      engineRef.current?.showToast(`Adopted Fighting Style: ${def.name}`, 2.6);
      return {
        ...prev,
        activeFightingStyle: styleId,
      };
    });
  };

  const handleUnlockOrUpgradeStyle = (styleId: FightingStyleId) => {
    const def = FIGHTING_STYLES.find((s) => s.id === styleId);
    if (!def) return;
    setProgress((prev) => {
      const unlocked = prev.unlockedFightingStyles ?? ['swift_blade'];
      const ranks = prev.fightingStyleRanks ?? {
        swift_blade: 1,
        heavy_vanguard: 0,
        arcane_warrior: 0,
        dragon_guardian: 0,
      };
      const isUnlocked = unlocked.includes(styleId);
      if (!isUnlocked) {
        if (
          prev.inventory.gold < def.unlockCostGold ||
          prev.inventory.aetherShards < def.unlockCostShards
        ) {
          return prev;
        }
        engineRef.current?.showToast(`Unlocked & Adopted Style: ${def.name}!`, 3.2);
        return evaluateAchievements(
          {
            ...prev,
            activeFightingStyle: styleId,
            unlockedFightingStyles: [...unlocked, styleId],
            fightingStyleRanks: { ...ranks, [styleId]: 1 },
            journalHistory: appendHistory(prev, `Mastered Fighting Style: ${def.name}`),
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold - def.unlockCostGold,
              aetherShards: prev.inventory.aetherShards - def.unlockCostShards,
            },
          },
          (m) => engineRef.current?.showToast(m, 3.8)
        );
      }

      const curRank = Math.max(1, ranks[styleId] ?? 1);
      if (curRank >= def.maxRank) return prev;
      const cost = getStyleUpgradeCost(curRank);
      if (prev.inventory.gold < cost.gold || prev.inventory.aetherShards < cost.shards) {
        return prev;
      }
      engineRef.current?.showToast(`${def.name} honed to Rank ${curRank + 1}/${def.maxRank}!`, 2.8);
      return evaluateAchievements(
        {
          ...prev,
          fightingStyleRanks: { ...ranks, [styleId]: curRank + 1 },
          journalHistory: appendHistory(prev, `Upgraded ${def.name} to Rank ${curRank + 1}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - cost.gold,
            aetherShards: prev.inventory.aetherShards - cost.shards,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleSaveLoadout = (slotIndex: number) => {
    setProgress((prev) => {
      const loadouts = [...(prev.combatLoadouts ?? [])];
      const existing = loadouts[slotIndex];
      const defaultNames = [
        'Vanguard Preset',
        'Arcane Striker',
        'Dragon Knight',
        'Crucible Slayer',
        'Sky Sovereign',
        'Five Flames Build',
      ];
      const slotName = existing?.name || defaultNames[slotIndex] || `Loadout ${slotIndex + 1}`;
      loadouts[slotIndex] = {
        id: existing?.id ?? `loadout_${slotIndex + 1}`,
        name: slotName,
        weaponId: prev.customization.weaponId,
        armorId: prev.customization.armorId,
        fightingStyle: prev.activeFightingStyle ?? 'swift_blade',
        activeDragonId: prev.activeDragonId,
        preferredSignatureId: prev.activeSignatureId ?? 'sig_zephyr_flurry',
      };
      engineRef.current?.showToast(`Saved current build to ${slotName}`, 2.4);
      return { ...prev, combatLoadouts: loadouts };
    });
  };

  const handleApplyLoadout = (slotIndex: number) => {
    if (hudRef.current.activeBoss) {
      engineRef.current?.showToast('Cannot swap Combat Loadouts during a Boss Battle!', 2.6);
      return;
    }
    const target = progressRef.current.combatLoadouts?.[slotIndex];
    if (!target) return;
    const prev = progressRef.current;
    const weaponId = prev.inventory.ownedWeapons.includes(target.weaponId)
      ? target.weaponId
      : prev.customization.weaponId;
    const armorId = prev.inventory.ownedArmors.includes(target.armorId)
      ? target.armorId
      : prev.customization.armorId;
    const fightingStyle = (prev.unlockedFightingStyles ?? ['swift_blade']).includes(
      target.fightingStyle
    )
      ? target.fightingStyle
      : prev.activeFightingStyle;
    const activeDragonId = prev.unlockedDragons.includes(target.activeDragonId)
      ? target.activeDragonId
      : prev.activeDragonId;
    const activeSignatureId =
      target.preferredSignatureId &&
      (prev.unlockedSignatures ?? []).includes(target.preferredSignatureId)
        ? target.preferredSignatureId
        : prev.activeSignatureId;

    const nextCust: CharacterCustomization = {
      ...prev.customization,
      weaponId,
      armorId,
    };
    setProgress((p) => ({
      ...p,
      customization: nextCust,
      activeFightingStyle: fightingStyle,
      activeDragonId,
      activeSignatureId,
    }));
    engineRef.current?.applyCustomization(nextCust);
    engineRef.current?.showToast(`Equipped Loadout: ${target.name}`, 2.5);
  };

  // --- Expansion X & XI Living Legend / Eternal Champion Handlers ---
  const handleUnlockOrSelectSignature = (sigId: StyleSignatureId) => {
    const def = getAnyStyleSignatureById(sigId);
    setProgress((prev) => {
      const unlocked = prev.unlockedSignatures ?? [];
      if (unlocked.includes(sigId)) {
        engineRef.current?.showToast(`Equipped Signature Move: ${def.name}`, 2.4);
        return { ...prev, activeSignatureId: sigId };
      }
      if (
        prev.inventory.gold < def.unlockCostGold ||
        prev.inventory.aetherShards < def.unlockCostShards
      ) {
        return prev;
      }
      engineRef.current?.showToast(`Unlocked Signature Art: ${def.name}!`, 3.4);
      return evaluateAchievements(
        {
          ...prev,
          masteryXp: (prev.masteryXp ?? 0) + 45,
          unlockedSignatures: [...unlocked, sigId],
          activeSignatureId: sigId,
          journalHistory: appendHistory(prev, `Mastered Signature Art: ${def.name}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - def.unlockCostGold,
            aetherShards: prev.inventory.aetherShards - def.unlockCostShards,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleAscendEquipment = (kind: 'weapon' | 'armor', id: string) => {
    setProgress((prev) => {
      const map = kind === 'weapon' ? prev.weaponUpgrades ?? {} : prev.armorUpgrades ?? {};
      const rank = map[id] ?? 0;
      if (rank < 5 || rank >= 8) return prev;
      const cost = getAscensionCost(rank);
      const curSteel = prev.warMaterials?.dragonsteel ?? 0;
      const curCores = prev.warMaterials?.emberCores ?? 0;
      if (
        prev.inventory.gold < cost.gold ||
        prev.inventory.aetherShards < cost.shards ||
        curSteel < cost.dragonsteel ||
        curCores < cost.emberCores
      ) {
        return prev;
      }
      const nextRank = rank + 1;
      const itemName =
        kind === 'weapon'
          ? WEAPONS.find((w) => w.id === id)?.name ?? 'Blade'
          : ARMORS.find((a) => a.id === id)?.name ?? 'Armor';
      engineRef.current?.showToast(
        `${kind === 'weapon' ? 'Weapon' : 'Armor'} ascended to Legendary +${nextRank}!`,
        3.2
      );
      return evaluateAchievements(
        {
          ...prev,
          masteryXp: (prev.masteryXp ?? 0) + 35,
          weaponUpgrades:
            kind === 'weapon' ? { ...map, [id]: nextRank } : prev.weaponUpgrades ?? {},
          armorUpgrades:
            kind === 'armor' ? { ...map, [id]: nextRank } : prev.armorUpgrades ?? {},
          warMaterials: {
            dragonsteel: curSteel - cost.dragonsteel,
            emberCores: curCores - cost.emberCores,
          },
          combatRecords: {
            ...prev.combatRecords,
            forgingMilestones: (prev.combatRecords?.forgingMilestones ?? 0) + 1,
          },
          forgingHistory: [
            {
              id: `ascend_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              itemLabel: itemName,
              rank: nextRank,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
            ...(prev.forgingHistory ?? []),
          ].slice(0, 20),
          journalHistory: appendHistory(
            prev,
            `Ascended ${itemName} to Ascendant Rank +${nextRank}`
          ),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - cost.gold,
            aetherShards: prev.inventory.aetherShards - cost.shards,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleEternalForgeEquipment = (kind: 'weapon' | 'armor', id: string) => {
    setProgress((prev) => {
      const map = kind === 'weapon' ? prev.weaponUpgrades ?? {} : prev.armorUpgrades ?? {};
      const rank = map[id] ?? 0;
      if (rank < 8 || rank >= 10) return prev;
      const cost = getEternalForgeCost(rank);
      const curSteel = prev.warMaterials?.dragonsteel ?? 0;
      const curCores = prev.warMaterials?.emberCores ?? 0;
      const curEmbers = prev.eternalEmbers ?? 0;
      if (
        prev.inventory.gold < cost.gold ||
        prev.inventory.aetherShards < cost.shards ||
        curSteel < cost.dragonsteel ||
        curCores < cost.emberCores ||
        curEmbers < cost.eternalEmbers
      ) {
        return prev;
      }
      const nextRank = rank + 1;
      const itemName =
        kind === 'weapon'
          ? WEAPONS.find((w) => w.id === id)?.name ?? 'Blade'
          : ARMORS.find((a) => a.id === id)?.name ?? 'Armor';
      engineRef.current?.showToast(
        `${itemName} Eternally Forged to Rank +${nextRank}!`,
        3.6
      );
      return evaluateAchievements(
        {
          ...prev,
          masteryXp: (prev.masteryXp ?? 0) + 75,
          eternalEmbers: curEmbers - cost.eternalEmbers,
          weaponUpgrades:
            kind === 'weapon' ? { ...map, [id]: nextRank } : prev.weaponUpgrades ?? {},
          armorUpgrades:
            kind === 'armor' ? { ...map, [id]: nextRank } : prev.armorUpgrades ?? {},
          warMaterials: {
            dragonsteel: curSteel - cost.dragonsteel,
            emberCores: curCores - cost.emberCores,
          },
          combatRecords: {
            ...prev.combatRecords,
            forgingMilestones: (prev.combatRecords?.forgingMilestones ?? 0) + 1,
          },
          forgingHistory: [
            {
              id: `eternal_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              itemLabel: itemName,
              rank: nextRank,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
            ...(prev.forgingHistory ?? []),
          ].slice(0, 20),
          journalHistory: appendHistory(
            prev,
            `Eternally Forged ${itemName} to Legend Rank +${nextRank}`
          ),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - cost.gold,
            aetherShards: prev.inventory.aetherShards - cost.shards,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleImprintSpecialization = (
    kind: 'weapon' | 'armor',
    id: string,
    styleId: FightingStyleId
  ) => {
    const specDef = EQUIPMENT_SPECIALIZATIONS.find((s) => s.styleId === styleId);
    if (!specDef) return;
    setProgress((prev) => {
      const currentSpec =
        kind === 'weapon'
          ? prev.weaponSpecializations?.[id]
          : prev.armorSpecializations?.[id];
      if (currentSpec === styleId) return prev;
      if (
        prev.inventory.gold < specDef.goldCost ||
        prev.inventory.aetherShards < specDef.shardCost
      ) {
        return prev;
      }
      const itemName =
        kind === 'weapon'
          ? WEAPONS.find((w) => w.id === id)?.name ?? 'Blade'
          : ARMORS.find((a) => a.id === id)?.name ?? 'Armor';
      const rank =
        kind === 'weapon'
          ? prev.weaponUpgrades?.[id] ?? 0
          : prev.armorUpgrades?.[id] ?? 0;
      engineRef.current?.showToast(`Imprinted ${specDef.label} onto ${itemName}!`, 3.2);
      return evaluateAchievements(
        {
          ...prev,
          masteryXp: (prev.masteryXp ?? 0) + 25,
          weaponSpecializations:
            kind === 'weapon'
              ? { ...(prev.weaponSpecializations ?? {}), [id]: styleId }
              : prev.weaponSpecializations ?? {},
          armorSpecializations:
            kind === 'armor'
              ? { ...(prev.armorSpecializations ?? {}), [id]: styleId }
              : prev.armorSpecializations ?? {},
          forgingHistory: [
            {
              id: `imprint_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              itemLabel: itemName,
              rank,
              spec: styleId,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
            ...(prev.forgingHistory ?? []),
          ].slice(0, 20),
          journalHistory: appendHistory(prev, `Imprinted ${specDef.label} onto ${itemName}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - specDef.goldCost,
            aetherShards: prev.inventory.aetherShards - specDef.shardCost,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleUnlockMasteryNode = (nodeId: string) => {
    const node = LEGENDARY_MASTERY_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    setProgress((prev) => {
      const unlocked = prev.unlockedMasteryNodes ?? [];
      if (unlocked.includes(nodeId)) return prev;
      const summary = computeMasteryRank(prev);
      if (summary.rank < node.requiredRank || summary.availablePoints < node.pointCost) {
        return prev;
      }
      engineRef.current?.showToast(`Unlocked Legendary Mastery: ${node.name}!`, 3.4);
      return evaluateAchievements(
        {
          ...prev,
          unlockedMasteryNodes: [...unlocked, nodeId],
          journalHistory: appendHistory(
            prev,
            `Awakened Legendary Mastery: ${node.name} (${node.effectText})`
          ),
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleClaimMasteryChallenge = (challengeId: string) => {
    const ch = MASTERY_CHALLENGES.find((c) => c.id === challengeId);
    if (!ch) return;
    setProgress((prev) => {
      const claimed = prev.claimedMasteryChallenges ?? [];
      if (claimed.includes(challengeId)) return prev;
      if (!ch.check(prev).completed) return prev;
      const nextTitles = (prev.unlockedTitles ?? []).includes(ch.rewardTitle)
        ? prev.unlockedTitles ?? []
        : [...(prev.unlockedTitles ?? []), ch.rewardTitle];
      const nextCosmetics = new Set(prev.inventory.unlockedCosmetics ?? []);
      if (ch.rewardCosmeticId) nextCosmetics.add(ch.rewardCosmeticId);

      engineRef.current?.showToast(
        `Mastery Challenge Claimed: ${ch.title} (+${ch.rewardEternalEmbers} Eternal Embers, Title “${ch.rewardTitle}”)`,
        4.2
      );
      return evaluateAchievements(
        {
          ...prev,
          masteryXp: (prev.masteryXp ?? 0) + 120,
          eternalEmbers: (prev.eternalEmbers ?? 0) + ch.rewardEternalEmbers,
          claimedMasteryChallenges: [...claimed, challengeId],
          unlockedTitles: nextTitles,
          journalHistory: appendHistory(
            prev,
            `Completed Mastery Challenge: ${ch.title} — Earned Title “${ch.rewardTitle}”`
          ),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold + ch.rewardGold,
            aetherShards: prev.inventory.aetherShards + ch.rewardShards,
            unlockedCosmetics: Array.from(nextCosmetics),
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleResetSkills = () => {
    setProgress((prev) => {
      let refunded = 0;
      const resetSkills = { ...prev.skills };
      for (const sk of SKILLS) {
        const curRank = prev.skills[sk.id] ?? 1;
        if (curRank > 1) {
          refunded += curRank - 1;
          resetSkills[sk.id] = 1;
        }
      }
      if (refunded === 0) {
        engineRef.current?.showToast('All Core Skills are already at Rank 1.', 2.4);
        return prev;
      }
      engineRef.current?.showToast(
        `Skill Tree Reset! Refunded ${refunded} Skill Point${refunded > 1 ? 's' : ''} (all progress preserved).`,
        3.6
      );
      return {
        ...prev,
        skills: resetSkills,
        skillPoints: prev.skillPoints + refunded,
        journalHistory: appendHistory(
          prev,
          `Reallocated Core Skill Tree (+${refunded} Skill Points refunded)`
        ),
      };
    });
  };

  const handleClaimKingdomChallenge = (challengeId: string) => {
    const kc = KINGDOM_EXPLORATION_CHALLENGES.find((c) => c.id === challengeId);
    if (!kc) return;
    setProgress((prev) => {
      const done = prev.completedKingdomChallenges ?? [];
      if (done.includes(challengeId)) return prev;
      if (!kc.check(prev).completed) return prev;
      engineRef.current?.showToast(
        `Kingdom Challenge Claimed: ${kc.title} (+${kc.rewardGold} Gold, +${kc.rewardEternalEmbers} Eternal Ember)`,
        4.0
      );
      return evaluateAchievements(
        {
          ...prev,
          masteryXp: (prev.masteryXp ?? 0) + 85,
          eternalEmbers: (prev.eternalEmbers ?? 0) + kc.rewardEternalEmbers,
          completedKingdomChallenges: [...done, challengeId],
          journalHistory: appendHistory(
            prev,
            `Completed Kingdom Exploration Challenge: ${kc.title}`
          ),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold + kc.rewardGold,
            aetherShards: prev.inventory.aetherShards + kc.rewardShards,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleClaimReputation = (kingdom: KingdomId, tier: 1 | 2 | 3) => {
    const tierDef = KINGDOM_REPUTATION_TIERS.find((t) => t.tier === tier);
    if (!tierDef) return;
    setProgress((prev) => {
      const score = computeKingdomReputationScore(prev, kingdom);
      const claimedTier = prev.claimedReputationTiers?.[kingdom] ?? 0;
      if (score < tierDef.requiredScore || claimedTier >= tier) return prev;

      const legendTitle = KINGDOM_LEGEND_TITLES[kingdom];
      const nextTitles =
        tier === 3 && !(prev.unlockedTitles ?? []).includes(legendTitle)
          ? [...(prev.unlockedTitles ?? []), legendTitle]
          : prev.unlockedTitles ?? [];

      engineRef.current?.showToast(
        tier === 3
          ? `${KINGDOMS[kingdom].name}: Living Legend! Title “${legendTitle}” unlocked`
          : `Claimed ${KINGDOMS[kingdom].name} ${tierDef.label} Renown (+${tierDef.rewardGold} Gold)`,
        3.8
      );

      return evaluateAchievements(
        {
          ...prev,
          claimedReputationTiers: {
            ...(prev.claimedReputationTiers ?? {}),
            [kingdom]: tier,
          },
          unlockedTitles: nextTitles,
          journalHistory: appendHistory(
            prev,
            `Reached ${tierDef.label} Reputation in ${KINGDOMS[kingdom].name}`
          ),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold + tierDef.rewardGold,
            aetherShards: prev.inventory.aetherShards + tierDef.rewardShards,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleBuildSettlement = (projectId: SettlementProjectId) => {
    const proj = SETTLEMENT_PROJECTS.find((p) => p.id === projectId);
    if (!proj) return;
    setProgress((prev) => {
      const built = prev.settlementUpgrades ?? [];
      if (built.includes(projectId)) return prev;
      if (prev.inventory.gold < proj.costGold || prev.inventory.aetherShards < proj.costShards) {
        return prev;
      }
      engineRef.current?.showToast(`Constructed ${proj.name} in ${proj.settlementName}!`, 3.6);
      const next = evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            settlementUpgrades: [...built, projectId],
            journalHistory: appendHistory(prev, `Built Settlement Landmark: ${proj.name}`),
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold - proj.costGold,
              aetherShards: prev.inventory.aetherShards - proj.costShards,
            },
          },
          proj.rewardXp
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
      const pos = engineRef.current?.getPlayerPosition() ?? next.playerPos;
      saveGameToSlot('autosave', { ...next, playerPos: pos }, hudRef.current.kingdom);
      setSaveSlots(loadAllSaveSlots());
      setRecentSave(getMostRecentSave());
      return next;
    });
  };

  const handleBuyAetherShard = (price: number) => {
    setProgress((prev) => {
      if (prev.inventory.gold < price) return prev;
      engineRef.current?.showToast('Purchased +1 Refined Aether Shard', 2.2);
      return {
        ...prev,
        inventory: {
          ...prev.inventory,
          gold: prev.inventory.gold - price,
          aetherShards: prev.inventory.aetherShards + 1,
        },
      };
    });
  };

  const handleUpgradeDivingCharm = (price: number) => {
    setProgress((prev) => {
      if (prev.inventory.gold < price || (prev.inventory.divingCharmTier ?? 0) >= 2) return prev;
      engineRef.current?.showToast('Upgraded to Abyssal Tide-Singer Charm (Tier II)!', 3.2);
      return {
        ...prev,
        inventory: {
          ...prev.inventory,
          gold: prev.inventory.gold - price,
          hasDivingCharm: true,
          divingCharmTier: 2,
        },
      };
    });
  };

  const handleAdvanceCompanionStage = (companionId: string) => {
    const cq = COMPANION_QUESTLINES.find((c) => c.companionId === companionId);
    if (!cq) return;
    setProgress((prev) => {
      const currentStage = prev.completedCompanionStages?.[companionId] ?? 0;
      const nextStageDef = cq.stages[currentStage];
      if (!nextStageDef) return prev;
      const nextStageNum = currentStage + 1;
      const unlockedPerk = nextStageNum >= cq.stages.length;
      engineRef.current?.showToast(
        unlockedPerk
          ? `${cq.companionName} Bond Complete! Unlocked ${cq.assistPerkName}`
          : `Completed ${cq.companionName} Stage ${nextStageNum}: ${nextStageDef.title}`,
        3.8
      );
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            completedCompanionStages: {
              ...(prev.completedCompanionStages ?? {}),
              [companionId]: nextStageNum,
            },
            npcTrust: {
              ...(prev.npcTrust ?? {}),
              [companionId]: Math.min(100, (prev.npcTrust?.[companionId] ?? 30) + 18),
            },
            dragonBondXp: (prev.dragonBondXp ?? 0) + (companionId === 'fermix' ? 60 : 0),
            journalHistory: appendHistory(
              prev,
              `Companion Story (${cq.companionName}): ${nextStageDef.title}`
            ),
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold + nextStageDef.rewardGold,
            },
          },
          nextStageDef.rewardXp
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleClaimKingdomMastery = (kingdom: KingdomId) => {
    const reward = KINGDOM_MASTERY_REWARDS.find((r) => r.kingdom === kingdom);
    if (!reward) return;
    setProgress((prev) => {
      const claimed = prev.claimedKingdomMastery ?? [];
      if (claimed.includes(kingdom)) return prev;
      const nextTitles = (prev.unlockedTitles ?? []).includes(reward.title)
        ? prev.unlockedTitles ?? []
        : [...(prev.unlockedTitles ?? []), reward.title];
      const nextCosmetics = prev.inventory.unlockedCosmetics.includes(reward.cosmeticId)
        ? prev.inventory.unlockedCosmetics
        : [...prev.inventory.unlockedCosmetics, reward.cosmeticId];
      engineRef.current?.showToast(
        `Claimed ${KINGDOMS[kingdom].name} Mastery! Title: “${reward.title}”`,
        4.0
      );
      return evaluateAchievements(
        {
          ...prev,
          claimedKingdomMastery: [...claimed, kingdom],
          unlockedTitles: nextTitles,
          activeTitle: reward.title,
          journalHistory: appendHistory(
            prev,
            `Claimed Regional Mastery of ${KINGDOMS[kingdom].name}: “${reward.title}”`
          ),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold + reward.rewardGold,
            aetherShards: prev.inventory.aetherShards + reward.rewardShards,
            unlockedCosmetics: nextCosmetics,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleWildlifePhotographed = (wildlifeId: string, name: string) => {
    setProgress((prev) => {
      const existingPhotos = prev.photographedWildlife ?? [];
      const firstPhoto = !existingPhotos.includes(wildlifeId);
      const nextPhotos = firstPhoto ? [...existingPhotos, wildlifeId] : existingPhotos;
      const nextObserved = (prev.observedWildlife ?? []).includes(wildlifeId)
        ? prev.observedWildlife ?? []
        : [...(prev.observedWildlife ?? []), wildlifeId];
      engineRef.current?.showToast(
        firstPhoto
          ? `Wildlife Photographed: ${name}! (+65 XP · +40 Gold)`
          : `Saved Portrait of ${name}`,
        3.2
      );
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            photographedWildlife: nextPhotos,
            observedWildlife: nextObserved,
            personalRecords: {
              ...prev.personalRecords,
              wildlifePhotosTaken: (prev.personalRecords?.wildlifePhotosTaken ?? 0) + 1,
            },
            journalHistory: firstPhoto
              ? appendHistory(prev, `Photographed Rare Wildlife: ${name}`)
              : prev.journalHistory,
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold + (firstPhoto ? 40 : 0),
            },
          },
          firstPhoto ? 65 : 0
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  // --- Expansion XII: The Ascension of the Five Flames Handlers ---
  const handleUnlockAscendedDragonAbility = (abilityId: AscendedFermixAbilityId) => {
    const def = ASCENDED_FERMIX_ABILITIES.find((a) => a.id === abilityId);
    if (!def) return;
    setProgress((prev) => {
      const unlocked = prev.unlockedAscendedDragonAbilities ?? [];
      if (unlocked.includes(abilityId)) return prev;
      const ascInfo = computeAscendedDragonBond(prev.dragonBondXp ?? 0);
      if (ascInfo.ascendedTier < def.requiredAscendedTier) return prev;
      const curEssence = prev.covenantEssence ?? 0;
      if (prev.inventory.gold < def.unlockCostGold || curEssence < def.unlockCostEssence) {
        return prev;
      }
      engineRef.current?.showToast(
        `Fermix Awakened Ascended Art: ${def.name}!`,
        3.6
      );
      return evaluateAchievements(
        {
          ...prev,
          dragonBondXp: (prev.dragonBondXp ?? 0) + 120,
          covenantEssence: curEssence - def.unlockCostEssence,
          unlockedAscendedDragonAbilities: [...unlocked, abilityId],
          journalHistory: appendHistory(
            prev,
            `Awakened Ascended Fermix Ability: ${def.name}`
          ),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - def.unlockCostGold,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleApplyEternalImprint = (
    kind: 'weapon' | 'armor',
    id: string,
    imprintId: EternalImprintId
  ) => {
    const def = ETERNAL_IMPRINTS.find((im) => im.id === imprintId);
    if (!def) return;
    setProgress((prev) => {
      const currentImprint =
        kind === 'weapon'
          ? prev.weaponEternalImprints?.[id]
          : prev.armorEternalImprints?.[id];
      if (currentImprint === imprintId) return prev;
      const curEssence = prev.covenantEssence ?? 0;
      const curEmbers = prev.eternalEmbers ?? 0;
      if (
        prev.inventory.gold < def.costGold ||
        curEssence < def.costEssence ||
        curEmbers < def.costEternalEmbers
      ) {
        return prev;
      }
      const itemName =
        kind === 'weapon'
          ? WEAPONS.find((w) => w.id === id)?.name ?? 'Blade'
          : ARMORS.find((a) => a.id === id)?.name ?? 'Armor';
      const rank =
        kind === 'weapon'
          ? prev.weaponUpgrades?.[id] ?? 0
          : prev.armorUpgrades?.[id] ?? 0;
      engineRef.current?.showToast(
        `Forged ${def.name} onto ${itemName}!`,
        3.6
      );
      return evaluateAchievements(
        {
          ...prev,
          masteryXp: (prev.masteryXp ?? 0) + 95,
          covenantEssence: curEssence - def.costEssence,
          eternalEmbers: curEmbers - def.costEternalEmbers,
          weaponEternalImprints:
            kind === 'weapon'
              ? { ...(prev.weaponEternalImprints ?? {}), [id]: imprintId }
              : prev.weaponEternalImprints ?? {},
          armorEternalImprints:
            kind === 'armor'
              ? { ...(prev.armorEternalImprints ?? {}), [id]: imprintId }
              : prev.armorEternalImprints ?? {},
          combatRecords: {
            ...prev.combatRecords,
            forgingMilestones: (prev.combatRecords?.forgingMilestones ?? 0) + 1,
          },
          forgingHistory: [
            {
              id: `eternal_imprint_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              itemLabel: `${itemName} · ${def.name}`,
              rank,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
            ...(prev.forgingHistory ?? []),
          ].slice(0, 20),
          journalHistory: appendHistory(prev, `Imprinted ${def.name} onto ${itemName}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - def.costGold,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleCelebrateFestival = (kingdom: KingdomId) => {
    const fest = KINGDOM_FESTIVALS.find((f) => f.kingdom === kingdom);
    if (!fest) return;
    setProgress((prev) => {
      const unlocked =
        (prev.settlementUpgrades ?? []).includes(fest.requiredProjectId) ||
        prev.awakenedFlames.includes(kingdom);
      if (!unlocked) return prev;
      const celebrated = prev.celebratedFestivals ?? [];
      const firstTime = !celebrated.includes(kingdom);
      const nextCelebrated = firstTime ? [...celebrated, kingdom] : celebrated;
      const next = evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            dragonBondXp: (prev.dragonBondXp ?? 0) + (firstTime ? 65 : 25),
            celebratedFestivals: nextCelebrated,
            journalHistory: firstTime
              ? appendHistory(prev, `Celebrated ${fest.name} in ${KINGDOMS[kingdom].name}`)
              : prev.journalHistory,
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold + (firstTime ? fest.rewardGold : 60),
            },
          },
          firstTime ? fest.rewardXp : 65
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
      return next;
    });
    setActiveModal(null);
    engineRef.current?.celebrateKingdomFestival(kingdom);
  };

  const handleCampInteraction = (campId: string) => {
    const camp = CAMP_INTERACTIONS.find((c) => c.id === campId);
    if (!camp) return;
    setProgress((prev) => {
      const done = prev.completedCampInteractions ?? [];
      const firstTime = !done.includes(campId);
      const nextDone = firstTime ? [...done, campId] : done;
      engineRef.current?.applyRestores(80, 80, 120);
      engineRef.current?.showToast(
        firstTime
          ? `${camp.title}: ${camp.followUpLine}`
          : `Shared a quiet moment with ${camp.companionName}.`,
        4.2
      );
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            masteryXp: (prev.masteryXp ?? 0) + (firstTime ? 40 : 10),
            dragonBondXp: (prev.dragonBondXp ?? 0) + (firstTime ? camp.rewardBondXp : 10),
            completedCampInteractions: nextDone,
            npcTrust: {
              ...(prev.npcTrust ?? {}),
              [camp.companionId]: Math.min(
                100,
                (prev.npcTrust?.[camp.companionId] ?? 35) + (firstTime ? 15 : 4)
              ),
            },
            journalHistory: firstTime
              ? appendHistory(prev, `Campfire Bond (${camp.companionName}): ${camp.title}`)
              : prev.journalHistory,
          },
          firstTime ? camp.rewardXp : 30
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  // Expansion XIII Handlers — Adventurer's Haven, Living World, Expeditions, Eternal Forge, Festivals & Photo Studio
  const handleRelocateCamp = (siteId: CampLocationId, travelNow: boolean) => {
    const site = CAMP_SITES.find((s) => s.id === siteId);
    if (!site) return;
    setProgress((prev) => ({
      ...prev,
      campState: {
        ...(prev.campState ?? {
          activeLocation: siteId,
          unlockedUpgrades: ['camp_sleeping_pavilion'],
          unlockedDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
          activeDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
          displayedTrophies: [],
          fermixNestVisits: 0,
          restCount: 0,
        }),
        activeLocation: siteId,
      },
    }));
    window.setTimeout(() => {
      engineRef.current?.refreshCamp3D();
    }, 30);
    if (travelNow) {
      setActiveModal(null);
      handleFastTravel(site.pos.x + 5, site.pos.z + 5, site.name);
    } else {
      engineRef.current?.showToast(`Relocated Adventurer’s Haven to ${site.name}.`, 3.0);
    }
  };

  const handleRestAtCamp = (advanceTimeFraction: number, label: string) => {
    setProgress((prev) => ({
      ...prev,
      campState: {
        ...(prev.campState ?? {
          activeLocation: 'camp_aurevian_overlook',
          unlockedUpgrades: ['camp_sleeping_pavilion'],
          unlockedDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
          activeDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
          displayedTrophies: [],
          fermixNestVisits: 0,
          restCount: 0,
        }),
        restCount: (prev.campState?.restCount ?? 0) + 1,
      },
    }));
    setActiveModal(null);
    engineRef.current?.restAtCamp(advanceTimeFraction);
    if (label) {
      engineRef.current?.showToast(`Rested at Adventurer’s Haven until ${label}.`, 3.0);
    }
  };

  const handleBuyCampUpgrade = (upgradeId: CampUpgradeId) => {
    const up = CAMP_UPGRADES.find((u) => u.id === upgradeId);
    if (!up) return;
    setProgress((prev) => {
      const cs = prev.campState ?? {
        activeLocation: 'camp_aurevian_overlook' as CampLocationId,
        unlockedUpgrades: ['camp_sleeping_pavilion'] as CampUpgradeId[],
        unlockedDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        activeDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        displayedTrophies: [],
        fermixNestVisits: 0,
        restCount: 0,
      };
      if (cs.unlockedUpgrades.includes(upgradeId)) return prev;
      if (prev.inventory.gold < up.costGold || prev.inventory.aetherShards < up.costShards) {
        return prev;
      }
      engineRef.current?.showToast(`Built Camp Facility: ${up.name}!`, 3.4);
      window.setTimeout(() => engineRef.current?.refreshCamp3D(), 30);
      return evaluateAchievements(
        {
          ...prev,
          campState: { ...cs, unlockedUpgrades: [...cs.unlockedUpgrades, upgradeId] },
          journalHistory: appendHistory(prev, `Constructed Camp Facility: ${up.name}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - up.costGold,
            aetherShards: prev.inventory.aetherShards - up.costShards,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleToggleOrBuyCampDecor = (decorId: string) => {
    const dec = CAMP_DECORATIONS.find((d) => d.id === decorId);
    if (!dec) return;
    setProgress((prev) => {
      const cs = prev.campState ?? {
        activeLocation: 'camp_aurevian_overlook' as CampLocationId,
        unlockedUpgrades: ['camp_sleeping_pavilion'] as CampUpgradeId[],
        unlockedDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        activeDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        displayedTrophies: [],
        fermixNestVisits: 0,
        restCount: 0,
      };
      const unlocked = cs.unlockedDecorations.includes(decorId);
      let nextUnlocked = cs.unlockedDecorations;
      let nextGold = prev.inventory.gold;
      if (!unlocked) {
        if (dec.costGold === undefined || nextGold < dec.costGold) return prev;
        nextGold -= dec.costGold;
        nextUnlocked = [...cs.unlockedDecorations, decorId];
      }
      const isActive = cs.activeDecorations.includes(decorId);
      const nextActive = isActive
        ? cs.activeDecorations.filter((x) => x !== decorId)
        : [...cs.activeDecorations, decorId].slice(-6);
      window.setTimeout(() => engineRef.current?.refreshCamp3D(), 30);
      return {
        ...prev,
        campState: {
          ...cs,
          unlockedDecorations: nextUnlocked,
          activeDecorations: nextActive,
        },
        inventory: { ...prev.inventory, gold: nextGold },
      };
    });
  };

  const handleToggleCampTrophy = (trophyId: string) => {
    setProgress((prev) => {
      const cs = prev.campState ?? {
        activeLocation: 'camp_aurevian_overlook' as CampLocationId,
        unlockedUpgrades: ['camp_sleeping_pavilion'] as CampUpgradeId[],
        unlockedDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        activeDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        displayedTrophies: [],
        fermixNestVisits: 0,
        restCount: 0,
      };
      const has = cs.displayedTrophies.includes(trophyId);
      const nextTrophies = has
        ? cs.displayedTrophies.filter((x) => x !== trophyId)
        : [...cs.displayedTrophies, trophyId].slice(-6);
      window.setTimeout(() => engineRef.current?.refreshCamp3D(), 30);
      return evaluateAchievements(
        {
          ...prev,
          campState: { ...cs, displayedTrophies: nextTrophies },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleVisitFermixNest = () => {
    setProgress((prev) => {
      const cs = prev.campState ?? {
        activeLocation: 'camp_aurevian_overlook' as CampLocationId,
        unlockedUpgrades: ['camp_sleeping_pavilion'] as CampUpgradeId[],
        unlockedDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        activeDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        displayedTrophies: [],
        fermixNestVisits: 0,
        restCount: 0,
      };
      engineRef.current?.applyRestores(50, 50, 100);
      engineRef.current?.showToast('Fermix purrs warmly by the ember nest (+25 Dragon Bond XP)!', 3.4);
      return evaluateAchievements(
        {
          ...prev,
          dragonBondXp: (prev.dragonBondXp ?? 0) + 25,
          campState: { ...cs, fermixNestVisits: (cs.fermixNestVisits ?? 0) + 1 },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleSelectExpeditionCompanion = (companionOrExpId: string | null) => {
    const resolved = companionOrExpId
      ? COMPANION_EXPEDITIONS.find(
          (e) => e.companionId === companionOrExpId || e.id === companionOrExpId
        )?.companionId ?? companionOrExpId
      : null;
    setProgress((prev) => ({ ...prev, activeExpeditionCompanion: resolved }));
    const found = COMPANION_EXPEDITIONS.find((e) => e.companionId === resolved);
    engineRef.current?.showToast(
      found
        ? `${found.companionName} now accompanies you (${found.abilityName})!`
        : 'Expedition companion returned to camp.',
      3.0
    );
  };

  const handleCompleteCompanionExpedition = (expeditionId: string) => {
    const ex = COMPANION_EXPEDITIONS.find((e) => e.id === expeditionId);
    if (!ex) return;
    setProgress((prev) => {
      const done = prev.completedExpeditions ?? [];
      if (done.includes(expeditionId)) return prev;
      const titles = prev.unlockedTitles ?? ['Bearer of the Last Flame'];
      const nextTitles =
        ex.rewardTitle && !titles.includes(ex.rewardTitle) ? [...titles, ex.rewardTitle] : titles;
      engineRef.current?.showToast(
        `Expedition Complete: ${ex.expeditionTitle} (+${ex.rewardGold}g, +${ex.rewardXp} XP)`,
        4.0
      );
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            completedExpeditions: [...done, expeditionId],
            unlockedTitles: nextTitles,
            dragonBondXp: (prev.dragonBondXp ?? 0) + (ex.companionId === 'fermix' ? 95 : 25),
            companionBondMilestones: {
              ...(prev.companionBondMilestones ?? {}),
              [ex.companionId]: (prev.companionBondMilestones?.[ex.companionId] ?? 0) + 1,
            },
            npcTrust: {
              ...(prev.npcTrust ?? {}),
              [ex.companionId]: Math.min(100, (prev.npcTrust?.[ex.companionId] ?? 45) + 20),
            },
            journalHistory: appendHistory(
              prev,
              `Completed Companion Expedition: ${ex.expeditionTitle} with ${ex.companionName}`
            ),
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold + ex.rewardGold,
            },
          },
          ex.rewardXp
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleCompleteLivingContract = (contractId: string) => {
    const ct = LIVING_WORLD_CONTRACTS.find((c) => c.id === contractId);
    if (!ct) return;
    setProgress((prev) => {
      const done = prev.completedLivingContracts ?? [];
      if (done.includes(contractId)) return prev;
      engineRef.current?.showToast(
        `Contract Fulfilled: ${ct.title} (+${ct.rewardGold}g, +${ct.rewardTokens} Festival Tokens)`,
        4.0
      );
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            completedLivingContracts: [...done, contractId],
            festivalTokens: (prev.festivalTokens ?? 0) + ct.rewardTokens,
            journalHistory: appendHistory(prev, `Fulfilled Living World Contract: ${ct.title}`),
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold + ct.rewardGold,
            },
          },
          ct.rewardXp
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleClaimFrontierChallenge = (challengeId: string) => {
    const ch = FRONTIER_EXPLORATION_CHALLENGES.find((c) => c.id === challengeId);
    if (!ch) return;
    setProgress((prev) => {
      const claimed = prev.completedExplorationChallenges ?? [];
      if (claimed.includes(challengeId) || !ch.check(prev).completed) return prev;
      const titles = prev.unlockedTitles ?? ['Bearer of the Last Flame'];
      const nextTitles =
        ch.rewardTitle && !titles.includes(ch.rewardTitle) ? [...titles, ch.rewardTitle] : titles;
      engineRef.current?.showToast(
        `Frontier Challenge Claimed: ${ch.title} (+${ch.rewardGold}g, +${ch.rewardEssence} Essence)`,
        3.8
      );
      return evaluateAchievements(
        {
          ...prev,
          completedExplorationChallenges: [...claimed, challengeId],
          covenantEssence: (prev.covenantEssence ?? 0) + ch.rewardEssence,
          unlockedTitles: nextTitles,
          journalHistory: appendHistory(prev, `Mastered Frontier Challenge: ${ch.title}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold + ch.rewardGold,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleRenameLoadout = (slotIndex: number, name: string) => {
    setProgress((prev) => {
      const nextLoadouts = [...(prev.combatLoadouts ?? [])];
      const existing = nextLoadouts[slotIndex];
      if (!existing) return prev;
      nextLoadouts[slotIndex] = { ...existing, name };
      return { ...prev, combatLoadouts: nextLoadouts };
    });
  };

  const handleApplyHorizontalTrait = (
    kind: 'weapon' | 'armor',
    itemId: string,
    traitId: HorizontalEquipmentTraitId
  ) => {
    const tr = HORIZONTAL_EQUIPMENT_TRAITS.find((t) => t.id === traitId);
    if (!tr) return;
    setProgress((prev) => {
      if (prev.inventory.gold < tr.costGold || prev.inventory.aetherShards < tr.costShards) {
        return prev;
      }
      engineRef.current?.showToast(`Tempered Horizontal Trait: ${tr.name}!`, 3.4);
      return evaluateAchievements(
        {
          ...prev,
          weaponHorizontalTraits:
            kind === 'weapon'
              ? { ...(prev.weaponHorizontalTraits ?? {}), [itemId]: traitId }
              : prev.weaponHorizontalTraits ?? {},
          armorHorizontalTraits:
            kind === 'armor'
              ? { ...(prev.armorHorizontalTraits ?? {}), [itemId]: traitId }
              : prev.armorHorizontalTraits ?? {},
          journalHistory: appendHistory(prev, `Applied Horizontal Forge Trait: ${tr.name}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold - tr.costGold,
            aetherShards: prev.inventory.aetherShards - tr.costShards,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleSelectImprintVisualStyle = (styleId: ImprintVisualStyleId) => {
    const style = IMPRINT_VISUAL_STYLES.find((s) => s.id === styleId);
    setProgress((prev) => ({ ...prev, imprintVisualStyle: styleId }));
    engineRef.current?.showToast(`Imprint Aura Style: ${style?.name ?? styleId}`, 2.6);
  };

  const handleClaimEquipmentChallenge = (challengeId: string) => {
    const ch = EQUIPMENT_MASTERY_CHALLENGES.find((c) => c.id === challengeId);
    if (!ch) return;
    setProgress((prev) => {
      const claimed = prev.completedEquipmentChallenges ?? [];
      if (claimed.includes(challengeId) || !ch.check(prev).completed) return prev;
      engineRef.current?.showToast(
        `Forge Mastery Claimed: ${ch.title} (+${ch.rewardGold}g, +${ch.rewardShards} Shards)`,
        3.6
      );
      return {
        ...prev,
        completedEquipmentChallenges: [...claimed, challengeId],
        journalHistory: appendHistory(prev, `Completed Forge Challenge: ${ch.title}`),
        inventory: {
          ...prev.inventory,
          gold: prev.inventory.gold + ch.rewardGold,
          aetherShards: prev.inventory.aetherShards + ch.rewardShards,
        },
      };
    });
  };

  const handleCompleteFestivalActivity = (
    activityId: string,
    score: number,
    tokensEarned: number
  ) => {
    const act = GRAND_FESTIVAL_ACTIVITIES.find((a) => a.id === activityId);
    setProgress((prev) => {
      const prevRec = prev.festivalMinigameRecords?.[activityId];
      return evaluateAchievements(
        {
          ...prev,
          festivalTokens: (prev.festivalTokens ?? 0) + tokensEarned,
          festivalMinigameRecords: {
            ...(prev.festivalMinigameRecords ?? {}),
            [activityId]: {
              bestScore: Math.max(prevRec?.bestScore ?? 0, score),
              plays: (prevRec?.plays ?? 0) + 1,
              tokensEarned: (prevRec?.tokensEarned ?? 0) + tokensEarned,
            },
          },
          journalHistory:
            !prevRec && act
              ? appendHistory(prev, `Joined Grand Festival: ${act.activityTitle} (${score} pts)`)
              : prev.journalHistory,
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleRedeemFestivalReward = (rewardId: string) => {
    const rew = FESTIVAL_TOKEN_REWARDS.find((r) => r.id === rewardId);
    if (!rew) return;
    setProgress((prev) => {
      const tokens = prev.festivalTokens ?? 0;
      if (tokens < rew.costTokens) return prev;
      const ownedRewards = prev.ownedFestivalRewards ?? [];
      const nextOwnedRewards = ownedRewards.includes(rewardId)
        ? ownedRewards
        : [...ownedRewards, rewardId];
      const cs = prev.campState ?? {
        activeLocation: 'camp_aurevian_overlook' as CampLocationId,
        unlockedUpgrades: ['camp_sleeping_pavilion'] as CampUpgradeId[],
        unlockedDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        activeDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
        displayedTrophies: [],
        fermixNestVisits: 0,
        totalRests: 0,
      };
      const nextDecor =
        rew.campDecorId && !cs.unlockedDecorations.includes(rew.campDecorId)
          ? [...cs.unlockedDecorations, rew.campDecorId]
          : cs.unlockedDecorations;
      const curCosm = prev.inventory.unlockedCosmetics ?? [];
      const nextCosm =
        rew.cosmeticId && !curCosm.includes(rew.cosmeticId) ? [...curCosm, rew.cosmeticId] : curCosm;
      const curTitles = prev.unlockedTitles ?? ['Bearer of the Last Flame'];
      const nextTitles =
        rew.titleText && !curTitles.includes(rew.titleText)
          ? [...curTitles, rew.titleText]
          : curTitles;
      const isBundle = rew.kind === 'Supply Bundle';
      engineRef.current?.showToast(`Redeemed Festival Reward: ${rew.name}!`, 3.6);
      return evaluateAchievements(
        {
          ...prev,
          festivalTokens: tokens - rew.costTokens,
          ownedFestivalRewards: nextOwnedRewards,
          unlockedTitles: nextTitles,
          campState: { ...cs, unlockedDecorations: nextDecor },
          journalHistory: appendHistory(prev, `Claimed Festival Prize: ${rew.name}`),
          inventory: {
            ...prev.inventory,
            unlockedCosmetics: nextCosm,
            healthPotions: prev.inventory.healthPotions + (isBundle ? 3 : 0),
            magicElixirs: prev.inventory.magicElixirs + (isBundle ? 3 : 0),
            staminaTonics: prev.inventory.staminaTonics + (isBundle ? 2 : 0),
            aetherShards: prev.inventory.aetherShards + (isBundle ? 1 : 0),
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleCompletePhotoChallenge = (challengeId: string) => {
    const ch = [...PHOTO_CHALLENGES, ...EXPANSION_XIV_PHOTO_CHALLENGES].find((c) => c.id === challengeId);
    if (!ch) return;
    setProgress((prev) => {
      const done = prev.completedPhotoChallenges ?? [];
      if (done.includes(challengeId)) return prev;
      return evaluateAchievements(
        {
          ...prev,
          completedPhotoChallenges: [...done, challengeId],
          festivalTokens: (prev.festivalTokens ?? 0) + ch.rewardTokens,
          journalHistory: appendHistory(prev, `Completed Photo Challenge: ${ch.title}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold + ch.rewardGold,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  // Expansion XIV & XV Handlers — Relic Codex (26 Relics & 9 Sets)
  const handleInspectRelic = (relicId: string) => {
    const art = [...RELIC_CODEX_ARTIFACTS, ...ANCIENT_RELIC_CODEX_ARTIFACTS].find(
      (a) => a.id === relicId
    );
    if (art) {
      engineRef.current?.audio.playCompanionChime();
    }
  };

  const handleRestoreRelic = (relicId: string) => {
    const art = [...RELIC_CODEX_ARTIFACTS, ...ANCIENT_RELIC_CODEX_ARTIFACTS].find(
      (a) => a.id === relicId
    );
    if (!art) return;
    setProgress((prev) => {
      const st = prev.relicCodex?.[relicId];
      if (!st?.discovered || st.restored) return prev;
      engineRef.current?.showToast(`Artifact Restored: ${art.name}! (+140 XP · +120 Gold)`, 4.0);
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            relicCodex: {
              ...(prev.relicCodex ?? {}),
              [relicId]: { ...st, restored: true, restoredAt: new Date().toLocaleDateString() },
            },
            journalHistory: appendHistory(prev, `Restored Relic Artifact: ${art.name}`),
            inventory: { ...prev.inventory, gold: prev.inventory.gold + 120 },
          },
          140
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleClaimRelicSet = (setId: string) => {
    const setDef = [...RELIC_SET_REWARDS, ...ANCIENT_RELIC_CODEX_SETS].find(
      (s) => s.setId === setId
    );
    if (!setDef) return;
    setProgress((prev) => {
      const claimed = prev.claimedRelicSetRewards ?? [];
      if (claimed.includes(setId)) return prev;
      const titles = new Set(prev.unlockedTitles ?? ['Bearer of the Last Flame']);
      titles.add(setDef.rewardTitle);
      const nextDecor = prev.campState
        ? Array.from(new Set([...(prev.campState.unlockedDecorations ?? []), setDef.rewardCampDecorId]))
        : [];
      engineRef.current?.showToast(
        `Relic Set Completed: ${setDef.title}! Unlocked Title “${setDef.rewardTitle}” (+${setDef.rewardGold}g)`,
        4.6
      );
      return evaluateAchievements(
        {
          ...prev,
          claimedRelicSetRewards: [...claimed, setId],
          unlockedTitles: Array.from(titles),
          campState: prev.campState ? { ...prev.campState, unlockedDecorations: nextDecor } : prev.campState,
          journalHistory: appendHistory(prev, `Completed Relic Codex Set: ${setDef.title}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold + setDef.rewardGold,
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleSelectCampTheme = (themeId: CampThemeId) => {
    const th = CAMP_THEMES.find((t) => t.id === themeId);
    setProgress((prev) => {
      if (!prev.campState) return prev;
      const unlocked = new Set<CampThemeId>(prev.campState.unlockedThemes ?? ['default_haven', 'aurevian_gold']);
      unlocked.add(themeId);
      return {
        ...prev,
        campState: {
          ...prev.campState,
          activeTheme: themeId,
          unlockedThemes: Array.from(unlocked),
        },
      };
    });
    if (th) engineRef.current?.showToast(`Adventurer’s Haven themed to ${th.name}!`, 2.8);
  };

  const handleCookCampMeal = (mealId: string) => {
    const meal = CAMP_MEAL_RECIPES.find((m) => m.id === mealId);
    if (!meal) return;
    setProgress((prev) => {
      if (prev.inventory.gold < meal.goldCost) return prev;
      engineRef.current?.applyRestores(999, 999, 999);
      engineRef.current?.showToast(`Cooked ${meal.name}! ${meal.benefitText}`, 3.8);
      return {
        ...prev,
        dragonBondXp: (prev.dragonBondXp ?? 0) + meal.bondXpGain,
        campState: prev.campState
          ? { ...prev.campState, cookingCount: (prev.campState.cookingCount ?? 0) + 1 }
          : prev.campState,
        inventory: { ...prev.inventory, gold: prev.inventory.gold - meal.goldCost },
      };
    });
  };

  const handlePerformFermixMoment = (momentId: string) => {
    const fm = FERMIX_CAMP_MOMENTS.find((m) => m.id === momentId);
    if (!fm) return;
    engineRef.current?.performFermixCampMoment(momentId);
    setProgress((prev) => ({
      ...prev,
      dragonBondXp: (prev.dragonBondXp ?? 0) + fm.bondXp,
    }));
  };

  const handleSaveNamedBuild = (name: string) => {
    setProgress((prev) => {
      const existing = prev.namedEquipmentBuilds ?? [];
      if (existing.length >= 8) {
        engineRef.current?.showToast('Maximum 8 Named Builds saved. Delete one to add another.', 2.6);
        return prev;
      }
      const wId = prev.customization.weaponId;
      const aId = prev.customization.armorId;
      const entry = {
        id: `build_${Date.now()}`,
        name,
        weaponId: wId,
        armorId: aId,
        weaponTrait: prev.weaponHorizontalTraits?.[wId],
        armorTrait: prev.armorHorizontalTraits?.[aId],
        imprintVisualStyle: prev.imprintVisualStyle ?? 'aura_radiant_filigree',
        cosmeticOutfitId: prev.customization.cosmeticOutfitId,
        cosmeticBladeId: prev.customization.cosmeticBladeId,
      };
      engineRef.current?.showToast(`Saved Equipment Build: "${name}"!`, 2.6);
      return { ...prev, namedEquipmentBuilds: [entry, ...existing] };
    });
  };

  const handleApplyNamedBuild = (buildId: string) => {
    setProgress((prev) => {
      const b = (prev.namedEquipmentBuilds ?? []).find((x) => x.id === buildId);
      if (!b) return prev;
      engineRef.current?.showToast(`Equipped Named Build: "${b.name}"!`, 2.6);
      return {
        ...prev,
        imprintVisualStyle: b.imprintVisualStyle ?? prev.imprintVisualStyle,
        customization: {
          ...prev.customization,
          weaponId: b.weaponId,
          armorId: b.armorId,
          cosmeticOutfitId: b.cosmeticOutfitId ?? prev.customization.cosmeticOutfitId,
          cosmeticBladeId: b.cosmeticBladeId ?? prev.customization.cosmeticBladeId,
        },
        weaponHorizontalTraits: b.weaponTrait
          ? { ...(prev.weaponHorizontalTraits ?? {}), [b.weaponId]: b.weaponTrait }
          : prev.weaponHorizontalTraits,
        armorHorizontalTraits: b.armorTrait
          ? { ...(prev.armorHorizontalTraits ?? {}), [b.armorId]: b.armorTrait }
          : prev.armorHorizontalTraits,
      };
    });
  };

  const handleDeleteNamedBuild = (buildId: string) => {
    setProgress((prev) => ({
      ...prev,
      namedEquipmentBuilds: (prev.namedEquipmentBuilds ?? []).filter((b) => b.id !== buildId),
    }));
  };

  const handleAdvanceCompanionStory = (storyId: string, choiceId?: string) => {
    const st = COMPANION_STORYLINES.find((s) => s.id === storyId);
    if (!st) return;
    setProgress((prev) => {
      const curStage = prev.companionStoryProgress?.[storyId] ?? 0;
      if (curStage >= st.stages.length) return prev;
      const nextStage = curStage + 1;
      const isFinale = nextStage >= st.stages.length;
      const decisions = choiceId
        ? { ...(prev.companionStoryDecisions ?? {}), [storyId]: choiceId }
        : prev.companionStoryDecisions ?? {};
      const titles = new Set(prev.unlockedTitles ?? ['Bearer of the Last Flame']);
      if (isFinale && st.rewardTitle) titles.add(st.rewardTitle);
      engineRef.current?.showToast(
        isFinale
          ? `Companion Storyline Complete: ${st.storyTitle}! Unlocked Title “${st.rewardTitle}”`
          : `${st.companionName}: Advanced "${st.storyTitle}" to Stage ${nextStage}/${st.stages.length}!`,
        4.2
      );
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            companionStoryProgress: { ...(prev.companionStoryProgress ?? {}), [storyId]: nextStage },
            companionStoryDecisions: decisions,
            unlockedTitles: Array.from(titles),
            dragonBondXp: (prev.dragonBondXp ?? 0) + (isFinale ? 50 : 20),
            journalHistory: appendHistory(
              prev,
              isFinale
                ? `Completed Companion Storyline: ${st.storyTitle}`
                : `Progressed ${st.companionName}'s Story (${nextStage}/${st.stages.length})`
            ),
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold + (isFinale ? st.rewardGold : 80),
            },
          },
          isFinale ? st.rewardXp : 120
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleCompleteHeroRequest = (requestId: string) => {
    const req = KINGDOM_HERO_REQUESTS.find((r) => r.id === requestId);
    if (!req) return;
    setProgress((prev) => {
      const done = prev.completedHeroRequests ?? [];
      if (done.includes(requestId)) return prev;
      engineRef.current?.showToast(
        `Kingdom Hero Request Fulfilled: ${req.title}! (+${req.rewardGold}g · +${req.rewardXp} XP)`,
        3.8
      );
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            completedHeroRequests: [...done, requestId],
            festivalTokens: (prev.festivalTokens ?? 0) + req.rewardTokens,
            journalHistory: appendHistory(prev, `Fulfilled Hero Request: ${req.title}`),
            inventory: { ...prev.inventory, gold: prev.inventory.gold + req.rewardGold },
          },
          req.rewardXp
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleAttendCeremony = (kingdom: KingdomId) => {
    const cer = KINGDOM_RECOGNITION_CEREMONIES.find((c) => c.kingdom === kingdom);
    if (!cer) return;
    setProgress((prev) => {
      const attended = prev.completedKingdomCeremonies ?? [];
      if (attended.includes(kingdom)) return prev;
      const titles = new Set(prev.unlockedTitles ?? ['Bearer of the Last Flame']);
      titles.add(cer.awardedTitle);
      const cosmetics = new Set(prev.inventory.unlockedCosmetics ?? []);
      if (cer.rewardCosmeticId) cosmetics.add(cer.rewardCosmeticId);
      engineRef.current?.showToast(
        `Recognition Ceremony Honored: ${cer.ceremonyTitle}! Title Unlocked: “${cer.awardedTitle}”`,
        4.6
      );
      return evaluateAchievements(
        {
          ...prev,
          completedKingdomCeremonies: [...attended, kingdom],
          festivalTokens: (prev.festivalTokens ?? 0) + cer.rewardTokens,
          unlockedTitles: Array.from(titles),
          journalHistory: appendHistory(prev, `Honored at ${cer.ceremonyTitle}`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold + cer.rewardGold,
            unlockedCosmetics: Array.from(cosmetics),
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleSavePhotoPreset = (preset: PhotoSavedPreset) => {
    setProgress((prev) => ({
      ...prev,
      savedPhotoPresets: [preset, ...(prev.savedPhotoPresets ?? [])].slice(0, 8),
    }));
  };

  const handleSavePhotoToAlbum = (entry: PhotoAlbumEntry) => {
    setProgress((prev) =>
      evaluateAchievements(
        {
          ...prev,
          photoAlbum: [entry, ...(prev.photoAlbum ?? [])].slice(0, 24),
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      )
    );
  };

  // Expansion XV — The Eternal Crown UI Handlers
  const handleToggleFavoritePhoto = (entryId: string) => {
    setProgress((prev) => ({
      ...prev,
      photoAlbum: (prev.photoAlbum ?? []).map((p) =>
        p.id === entryId ? { ...p, isFavorite: !p.isFavorite } : p
      ),
    }));
  };

  const handleCompleteCrownfallChapter = (chapterId: CrownfallChapterId, choiceId: string) => {
    const ch = CROWNFALL_CHAPTERS.find((c) => c.id === chapterId);
    if (!ch) return;
    const choice = ch.choices.find((c) => c.id === choiceId);
    if (!choice) return;
    setProgress((prev) => {
      const done = prev.crownfallChaptersCompleted ?? [];
      if (done.includes(chapterId)) return prev;
      const titles = new Set(prev.unlockedTitles ?? ['Bearer of the Last Flame']);
      if (ch.rewardTitle) titles.add(ch.rewardTitle);
      if (choice.id === 'cf5_dragon_covenant') titles.add('Heir of the Ancient Covenant');
      const nextCodex = { ...(prev.relicCodex ?? {}) };
      if (choice.bonusRelicId && !nextCodex[choice.bonusRelicId]?.discovered) {
        nextCodex[choice.bonusRelicId] = {
          discovered: true,
          restored: false,
          discoveredVia: ch.title,
        };
      }
      const totalGold = ch.rewardGold + choice.bonusGold;
      engineRef.current?.audio.playAncientCivMotif(ch.kingdom);
      engineRef.current?.showToast(
        `Crownfall Chronicle Complete: ${ch.title}! (+${ch.rewardXp} XP · +${totalGold}G · +${ch.rewardEssence} Essence)`,
        4.8
      );
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            crownfallChaptersCompleted: [...done, chapterId],
            crownfallChoices: { ...(prev.crownfallChoices ?? {}), [chapterId]: choiceId },
            covenantEssence: (prev.covenantEssence ?? 0) + ch.rewardEssence,
            unlockedTitles: Array.from(titles),
            relicCodex: nextCodex,
            recentEternalCrownDiscoveries: [
              {
                id: `disc_cf_${Date.now()}`,
                title: `Crownfall Ch.${ch.chapterNumber}: ${choice.label}`,
                category: 'Crownfall',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
              ...(prev.recentEternalCrownDiscoveries ?? []),
            ].slice(0, 12),
            journalHistory: appendHistory(prev, `Completed ${ch.title} (${choice.label})`),
            inventory: { ...prev.inventory, gold: prev.inventory.gold + totalGold },
          },
          ch.rewardXp
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleBuildRegionalProject = (projectId: RegionalProjectId) => {
    const proj = REGIONAL_DEVELOPMENT_PROJECTS.find((p) => p.id === projectId);
    if (!proj) return;
    setProgress((prev) => {
      const built = prev.completedRegionalProjects ?? [];
      if (built.includes(projectId)) return prev;
      if (prev.inventory.gold < proj.costGold || prev.inventory.aetherShards < proj.costShards) {
        engineRef.current?.showToast('Insufficient Gold or Aether Shards for this project.', 2.8);
        return prev;
      }
      const prevThreat = prev.kingdomThreatLevels?.[proj.kingdom] ?? 18;
      const nextThreat = Math.max(0, prevThreat - proj.threatReduction);
      engineRef.current?.showToast(
        `Regional Project Constructed: ${proj.name}! ${proj.visibleWorldChange}`,
        4.6
      );
      window.setTimeout(() => engineRef.current?.refreshRegionalProjects3D(), 80);
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            completedRegionalProjects: [...built, projectId],
            kingdomThreatLevels: {
              ...(prev.kingdomThreatLevels ?? {
                aurevian: 15,
                silverwyn: 15,
                ebonreach: 22,
                thornhelm: 18,
                drakemoor: 24,
              }),
              [proj.kingdom]: nextThreat,
            },
            recentEternalCrownDiscoveries: [
              {
                id: `disc_gov_${Date.now()}`,
                title: `Constructed: ${proj.name}`,
                category: 'Governance',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
              ...(prev.recentEternalCrownDiscoveries ?? []),
            ].slice(0, 12),
            journalHistory: appendHistory(prev, `Constructed Regional Project: ${proj.name}`),
            inventory: {
              ...prev.inventory,
              gold: prev.inventory.gold - proj.costGold,
              aetherShards: prev.inventory.aetherShards - proj.costShards,
            },
          },
          proj.rewardXp
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleClaimSettlementRequest = (requestId: string) => {
    const req = SETTLEMENT_REQUESTS_XV.find((r) => r.id === requestId);
    if (!req) return;
    setProgress((prev) => {
      const claimed = prev.completedSettlementRequests ?? [];
      if (claimed.includes(requestId) || !req.checkReady(prev)) return prev;
      const prevThreat = prev.kingdomThreatLevels?.[req.kingdom] ?? 15;
      const nextThreat = Math.max(0, prevThreat - req.threatReduction);
      engineRef.current?.showToast(
        `Civic Request Honored: ${req.title}! (+${req.rewardGold}G · +${req.rewardXp} XP)`,
        4.2
      );
      return evaluateAchievements(
        applyXpReward(
          {
            ...prev,
            completedSettlementRequests: [...claimed, requestId],
            kingdomThreatLevels: {
              ...(prev.kingdomThreatLevels ?? {
                aurevian: 15,
                silverwyn: 15,
                ebonreach: 22,
                thornhelm: 18,
                drakemoor: 24,
              }),
              [req.kingdom]: nextThreat,
            },
            journalHistory: appendHistory(prev, `Fulfilled Settlement Request: ${req.title}`),
            inventory: { ...prev.inventory, gold: prev.inventory.gold + req.rewardGold },
          },
          req.rewardXp
        ),
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleClaimArenaDivisionReward = (divisionId: ArenaDivisionId) => {
    const div = ARENA_DIVISIONS.find((d) => d.id === divisionId);
    if (!div) return;
    setProgress((prev) => {
      const ladder = prev.eternalArenaLadder ?? {
        rating: 1000,
        division: 'initiate' as ArenaDivisionId,
        currentStreak: 0,
        bestStreak: 0,
        totalWins: 0,
        claimedDivisionRewards: [],
      };
      if (ladder.rating < div.minRating || ladder.claimedDivisionRewards.includes(divisionId)) {
        return prev;
      }
      const titles = new Set(prev.unlockedTitles ?? ['Bearer of the Last Flame']);
      titles.add(div.rewardTitle);
      const cosmetics = new Set(prev.inventory.unlockedCosmetics ?? []);
      if (div.rewardCosmeticId) cosmetics.add(div.rewardCosmeticId);
      engineRef.current?.audio.playArenaFanfare();
      engineRef.current?.showToast(
        `Arena Division Reward Claimed: ${div.name}! Title “${div.rewardTitle}” (+${div.rewardGold}G)`,
        4.6
      );
      return evaluateAchievements(
        {
          ...prev,
          eternalArenaLadder: {
            ...ladder,
            claimedDivisionRewards: [...ladder.claimedDivisionRewards, divisionId],
          },
          unlockedTitles: Array.from(titles),
          imprintVisualStyle: div.rewardAuraId ?? prev.imprintVisualStyle,
          journalHistory: appendHistory(prev, `Claimed Eternal Arena ${div.name} Honors`),
          inventory: {
            ...prev.inventory,
            gold: prev.inventory.gold + div.rewardGold,
            unlockedCosmetics: Array.from(cosmetics),
          },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleToggleHallRelic = (relicId: string) => {
    setProgress((prev) => {
      if (!prev.campState) return prev;
      const cur = prev.campState.hallOfMemoriesRelics ?? [];
      const exists = cur.includes(relicId);
      if (!exists && cur.length >= 6) {
        engineRef.current?.showToast('Hall of Memories displays up to 6 restored relics at once.', 2.8);
        return prev;
      }
      const nextRelics = exists ? cur.filter((id) => id !== relicId) : [...cur, relicId];
      window.setTimeout(() => engineRef.current?.refreshCamp3D(), 60);
      engineRef.current?.showToast(
        exists ? 'Removed relic from Hall of Memories.' : 'Relic placed on display in Hall of Memories!',
        2.6
      );
      return evaluateAchievements(
        {
          ...prev,
          campState: { ...prev.campState, hallOfMemoriesRelics: nextRelics },
        },
        (m) => engineRef.current?.showToast(m, 3.8)
      );
    });
  };

  const handleToggleHallMilestone = (milestoneId: string) => {
    setProgress((prev) => {
      if (!prev.campState) return prev;
      const cur = prev.campState.hallOfMemoriesMilestones ?? [];
      const exists = cur.includes(milestoneId);
      if (!exists && cur.length >= 6) {
        engineRef.current?.showToast('Up to 6 Campaign Milestone Plaques can be mounted simultaneously.', 2.8);
        return prev;
      }
      const nextMs = exists ? cur.filter((id) => id !== milestoneId) : [...cur, milestoneId];
      window.setTimeout(() => engineRef.current?.refreshCamp3D(), 60);
      return {
        ...prev,
        campState: { ...prev.campState, hallOfMemoriesMilestones: nextMs },
      };
    });
  };

  const handleMeditateFermixSanctuary = () => {
    setProgress((prev) => ({
      ...prev,
      dragonBondXp: (prev.dragonBondXp ?? 0) + 35,
    }));
    engineRef.current?.audio.playCompanionChime();
    engineRef.current?.showToast('Shared a quiet reflection with Fermix at the Sanctuary (+35 Dragon Bond XP).', 3.4);
  };

  const handleSetCompanionTactic = (mode: CompanionTacticMode) => {
    setProgress((prev) => ({
      ...prev,
      companionTacticMode: mode,
    }));
    engineRef.current?.showToast(`Eternal Alliance Tactic set to ${mode.toUpperCase()}.`, 2.6);
  };

  const handleSaveVisualPreset = (name: string) => {
    setProgress((prev) => {
      const existing = prev.namedVisualPresets ?? [];
      if (existing.length >= 8) {
        engineRef.current?.showToast('Maximum 8 Visual Presets saved. Delete one first.', 2.6);
        return prev;
      }
      const entry: NamedVisualPreset = {
        id: `vpreset_${Date.now()}`,
        name,
        cosmeticOutfitId: prev.customization.cosmeticOutfitId ?? 'outfit_default',
        cosmeticBladeId: prev.customization.cosmeticBladeId ?? 'blade_default',
        cosmeticAccessoryId: prev.customization.cosmeticAccessoryId ?? 'acc_none',
        imprintVisualStyle: prev.imprintVisualStyle ?? 'aura_radiant_filigree',
        cloakColor: prev.customization.cloakColor,
        hairColor: prev.customization.hairColor,
      };
      engineRef.current?.showToast(`Saved Visual Look Preset: "${name}"!`, 2.6);
      return { ...prev, namedVisualPresets: [entry, ...existing] };
    });
  };

  const handleApplyVisualPreset = (presetId: string) => {
    setProgress((prev) => {
      const vp = (prev.namedVisualPresets ?? []).find((x) => x.id === presetId);
      if (!vp) return prev;
      engineRef.current?.showToast(`Applied Visual Preset: "${vp.name}" (combat stats unchanged).`, 2.6);
      return {
        ...prev,
        imprintVisualStyle: vp.imprintVisualStyle,
        customization: {
          ...prev.customization,
          cosmeticOutfitId: vp.cosmeticOutfitId,
          cosmeticBladeId: vp.cosmeticBladeId,
          cosmeticAccessoryId: vp.cosmeticAccessoryId,
          cloakColor: vp.cloakColor,
          hairColor: vp.hairColor,
        },
      };
    });
  };

  const handleDeleteVisualPreset = (presetId: string) => {
    setProgress((prev) => ({
      ...prev,
      namedVisualPresets: (prev.namedVisualPresets ?? []).filter((x) => x.id !== presetId),
    }));
  };

  const handleApplyStyleCollection = (collectionId: string) => {
    const col = LEGENDARY_STYLE_COLLECTIONS.find((c) => c.id === collectionId);
    if (!col) return;
    setProgress((prev) => {
      const cosmetics = new Set(prev.inventory.unlockedCosmetics ?? []);
      cosmetics.add(col.outfitId);
      cosmetics.add(col.bladeId);
      const cols = new Set(prev.unlockedStyleCollections ?? []);
      cols.add(col.id);
      engineRef.current?.showToast(`Equipped Visual Collection: ${col.name}!`, 3.0);
      return {
        ...prev,
        imprintVisualStyle: col.auraId,
        unlockedStyleCollections: Array.from(cols),
        customization: {
          ...prev.customization,
          cosmeticOutfitId: col.outfitId,
          cosmeticBladeId: col.bladeId,
          cloakColor: col.cloakColor,
        },
        inventory: {
          ...prev.inventory,
          unlockedCosmetics: Array.from(cosmetics),
        },
      };
    });
  };

  const handleSpeakLore = useCallback(
    (text: string) => {
      engineRef.current?.audio.speakLoreNarration(text, settings.relicAudioNarration ?? true);
    },
    [settings.relicAudioNarration]
  );

  const handleStopLore = useCallback(() => {
    engineRef.current?.audio.stopLoreNarration();
  }, []);

  const completedNgPlusSave = findCompletedSaveForNgPlus();
  const canStartNgPlusFromCurrent = isCampaignCompletedForNgPlus(progress);
  const ngPlusSourceProgress = canStartNgPlusFromCurrent
    ? progress
    : completedNgPlusSave?.progress ?? null;

  const handleConfirmNewGamePlus = () => {
    if (!ngPlusSourceProgress) return;
    archiveOriginalSaveForNgPlus(ngPlusSourceProgress, hudRef.current.kingdom);
    const ngpProgress = createNewGamePlusProgress(ngPlusSourceProgress);
    saveGameToSlot('autosave', ngpProgress, 'aurevian');
    setSaveSlots(loadAllSaveSlots());
    setRecentSave(getMostRecentSave());
    setProgress(ngpProgress);
    setActiveModal(null);
    setActiveDialogueNpc(null);
    setScreen('playing');
    setSessionKey((k) => k + 1);
    const prologue = CAMPAIGN_CHAPTERS[0];
    setCutscene({
      label: `New Game+ Cycle ${ngpProgress.ngPlusCycle}`,
      title: 'The Eternal Legacy of Eldoria',
      caption:
        'Your Elder Dragons, forged blades, cosmetics, titles, and Dragon Mastery stand ready as Eldoria awakens to a fiercer New Game Plus journey.',
    });
    void prologue;
  };

  const photoFilter =
    activeModal === 'photo'
      ? [
          PHOTO_FILTER_STYLES[photoState.filter]?.cssFilter !== 'none'
            ? PHOTO_FILTER_STYLES[photoState.filter]?.cssFilter
            : '',
          photoState.contrast && Math.abs(photoState.contrast - 1) > 0.02
            ? `contrast(${photoState.contrast.toFixed(2)})`
            : '',
          photoState.warmth && Math.abs(photoState.warmth) > 0.03
            ? photoState.warmth > 0
              ? `sepia(${(photoState.warmth * 0.45).toFixed(2)}) saturate(${(1 + photoState.warmth * 0.25).toFixed(2)})`
              : `hue-rotate(${Math.round(photoState.warmth * 24)}deg) saturate(${(1 + Math.abs(photoState.warmth) * 0.15).toFixed(2)})`
            : '',
        ]
          .filter(Boolean)
          .join(' ')
      : '';
  const accessibilityFilter = COLORBLIND_FILTERS[settings.colorblindMode ?? 'none'] ?? '';
  const activeCanvasFilter = [photoFilter, accessibilityFilter].filter(Boolean).join(' ') || 'none';

  return (
    <div
      className={`relative w-screen h-[100dvh] overflow-hidden bg-[#0B0D12] ${
        settings.colorblindMode === 'high_contrast' ? 'high-contrast-ui' : ''
      }`}
    >
      <OfflineIndicator />

      {screen === 'menu' && (
        <MainMenu
          recentSave={recentSave}
          hasNgPlusEligible={Boolean(completedNgPlusSave)}
          onStartNewGamePlus={() => setActiveModal('ngplus')}
          onNewGame={startNewGame}
          onContinue={continueRecentSave}
          onOpenLoad={() => setActiveModal('load')}
          onOpenSettings={() => setActiveModal('settings')}
          onOpenCredits={() => setActiveModal('credits')}
        />
      )}

      {screen === 'playing' && (
        <>
          {/* Dedicated isolated WebGL canvas mount container */}
          <div
            ref={canvasMountRef}
            style={{ filter: activeCanvasFilter }}
            className="w-full h-full cursor-crosshair touch-none"
          />

          {/* Smooth Eldoria World Entry Loading Screen */}
          {!worldReady && (
            <div className="fixed inset-0 z-50 bg-[#090B11] flex flex-col items-center justify-center p-6 text-center select-none">
              <div className="w-12 h-12 rounded-full bg-[#1C1610] border border-[#D4A359]/60 flex items-center justify-center mb-4">
                <Flame className="w-6 h-6 text-[#F5B942]" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D4A359]">
                Entering the Five Kingdoms
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EFE2] mt-1">
                Gleeful Ashes: Eldoria
              </h2>
              <div className="w-64 sm:w-80 h-1.5 rounded-full bg-[#191E2C] overflow-hidden mt-5">
                <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#B87D32] via-[#F5D69B] to-[#D4A359] eldoria-load-shimmer" />
              </div>
              <p className="text-xs text-[#A8A18F] max-w-md mt-4 leading-relaxed">
                {LOADING_TIPS[loadingTipIdx]}
              </p>
            </div>
          )}

          {/* Fantasy RPG HUD Overlay */}
          {activeModal !== 'photo' && (
            <GameHUD
              hud={hud}
              progress={progress}
              settings={settings}
              editTouchLayout={editTouchLayout}
              autoSavePulse={autoSavePulse}
              onUpdateCustomOffsets={(nextOffsets) =>
                setSettings((prev) => ({ ...prev, touchCustomOffsets: nextOffsets }))
              }
              onExitEditTouchLayout={() => setEditTouchLayout(false)}
              onOpenModal={(m) => setActiveModal(m)}
              onTriggerSkill={(slot) => engineRef.current?.triggerSkillFromUI(slot)}
              onToggleDragon={() => engineRef.current?.toggleDragonFromUI()}
              onDragonCommand={handleDragonCommand}
              onExitTrial={() => engineRef.current?.exitTrial()}
              onToggleMinimalHud={() =>
                setSettings((prev) => ({ ...prev, minimalHud: !prev.minimalHud }))
              }
              onUsePotion={(kind) => handleUseConsumable(kind)}
              onToggleCamera={handleToggleCamera}
              onVirtualInput={(mx, mz, asc, spr) =>
                engineRef.current?.setVirtualInput(mx, mz, asc, spr)
              }
              onTouchBlocking={(blocking) => engineRef.current?.setTouchBlocking(blocking)}
              onTouchHeavyCharge={(holding) => engineRef.current?.setTouchHeavyCharge(holding)}
              onQuickComboHold={(holding) => engineRef.current?.setQuickComboHold(holding)}
              onCombatAction={(action) => engineRef.current?.triggerCombatActionFromUI(action)}
              onQuickSwitchLoadout={handleApplyLoadout}
              onQuickSwitchStyle={handleSelectFightingStyle}
            />
          )}

          {/* Photo Mode Studio Overlay */}
          {activeModal === 'photo' && (
            <PhotoModeOverlay
              value={photoState}
              progress={progress}
              currentKingdomId={hud.kingdom}
              currentKingdomName={hud.kingdomName}
              onChange={setPhotoState}
              nearbyWildlife={engineRef.current?.getNearbyWildlifeForPhoto() ?? null}
              onWildlifePhotographed={handleWildlifePhotographed}
              onCompletePhotoChallenge={handleCompletePhotoChallenge}
              onSavePreset={handleSavePhotoPreset}
              onSaveToAlbum={handleSavePhotoToAlbum}
              onToggleFavoritePhoto={handleToggleFavoritePhoto}
              onCaptureScreenshot={() => engineRef.current?.captureScreenshotDataUrl() ?? null}
              onClose={() => setActiveModal(null)}
            />
          )}

          {/* Interactive NPC Dialogue */}
          {activeDialogueNpc && (
            <DialogueOverlay
              npcId={activeDialogueNpc}
              progress={progress}
              settings={settings}
              onSelectChoice={handleDialogueChoice}
              onClose={handleCloseDialogue}
            />
          )}

          {/* Cinematic Chapter Cutscene Letterbox */}
          {cutscene && (
            <CutsceneBanner
              label={cutscene.label}
              title={cutscene.title}
              caption={cutscene.caption}
              settings={settings}
              onDismiss={() => setCutscene(null)}
            />
          )}

          {/* Gameplay Modals */}
          {activeModal === 'map' && (
            <WorldMapModal
              hud={hud}
              progress={progress}
              onFastTravel={handleFastTravel}
              onSetCustomMarker={(marker) =>
                setProgress((prev) => ({ ...prev, customMapMarker: marker }))
              }
              onUpdateCustomPins={(pins) =>
                setProgress((prev) => ({ ...prev, customPins: pins }))
              }
              onOpenTrials={() => setActiveModal('trials')}
              onClose={() => setActiveModal(null)}
            />
          )}

          {(activeModal === 'quests' || activeModal === 'quest_board') && (
            <QuestJournalModal
              key={activeModal}
              progress={progress}
              initialTab={activeModal === 'quest_board' ? 'board' : 'main'}
              onFastTravelToObjective={handleFastTravel}
              onJumpToChapter={handleJumpToChapter}
              onAdvanceCompanionStage={handleAdvanceCompanionStage}
              onClaimKingdomMastery={handleClaimKingdomMastery}
              onClaimReputation={handleClaimReputation}
              onClaimKingdomChallenge={handleClaimKingdomChallenge}
              onCampInteraction={handleCampInteraction}
              onActivateCompanionExpedition={handleSelectExpeditionCompanion}
              onCompleteCompanionExpedition={handleCompleteCompanionExpedition}
              onCompleteLivingContract={handleCompleteLivingContract}
              onClaimFrontierChallenge={handleClaimFrontierChallenge}
              onOpenCamp={() => setActiveModal('camp')}
              onOpenFestival={() => setActiveModal('festival')}
              onOpenRelicCodex={() => setActiveModal('relic_codex')}
              onOpenTrials={() => setActiveModal('trials')}
              onStartLivingThreat={(eventId) => {
                setActiveModal(null);
                engineRef.current?.startLivingThreatEvent(eventId);
              }}
              onAdvanceCompanionStory={handleAdvanceCompanionStory}
              onCompleteHeroRequest={handleCompleteHeroRequest}
              onAttendCeremony={handleAttendCeremony}
              onCompleteCrownfallChapter={handleCompleteCrownfallChapter}
              onStartSiegeOperation={(siegeId) => {
                setActiveModal(null);
                engineRef.current?.startSiegeOperation(siegeId);
              }}
              onBuildRegionalProject={handleBuildRegionalProject}
              onClaimSettlementRequest={handleClaimSettlementRequest}
              onClose={() => setActiveModal(null)}
            />
          )}

          {activeModal === 'character' && (
            <CharacterModal
              progress={progress}
              onUpdateCustomization={handleUpdateCustomization}
              onUpgradeSkill={handleUpgradeSkill}
              onUseConsumable={handleUseConsumable}
              onUpgradeEquipment={handleUpgradeEquipment}
              onAscendEquipment={handleAscendEquipment}
              onEternalForgeEquipment={handleEternalForgeEquipment}
              onImprintSpecialization={handleImprintSpecialization}
              onApplyEternalImprint={handleApplyEternalImprint}
              onApplyHorizontalTrait={handleApplyHorizontalTrait}
              onSelectImprintVisualStyle={handleSelectImprintVisualStyle}
              onClaimEquipmentChallenge={handleClaimEquipmentChallenge}
              onUnlockMasteryNode={handleUnlockMasteryNode}
              onClaimMasteryChallenge={handleClaimMasteryChallenge}
              onResetSkills={handleResetSkills}
              onSaveNamedBuild={handleSaveNamedBuild}
              onApplyNamedBuild={handleApplyNamedBuild}
              onDeleteNamedBuild={handleDeleteNamedBuild}
              onSaveVisualPreset={handleSaveVisualPreset}
              onApplyVisualPreset={handleApplyVisualPreset}
              onDeleteVisualPreset={handleDeleteVisualPreset}
              onApplyStyleCollection={handleApplyStyleCollection}
              onCraftRecipe={handleCraftRecipe}
              onEquipTitle={handleEquipTitle}
              onSelectFightingStyle={handleSelectFightingStyle}
              onUnlockOrUpgradeStyle={handleUnlockOrUpgradeStyle}
              onUnlockOrSelectSignature={handleUnlockOrSelectSignature}
              onSaveLoadout={handleSaveLoadout}
              onApplyLoadout={handleApplyLoadout}
              onRenameLoadout={handleRenameLoadout}
              isInBossCombat={Boolean(hud.activeBoss)}
              onClose={() => setActiveModal(null)}
            />
          )}

          {activeModal === 'dragons' && (
            <DragonRosterModal
              progress={progress}
              isRidingDragon={hud.isRidingDragon}
              dragonCommandMode={hud.dragonCommandMode}
              onDragonCommand={handleDragonCommand}
              onSelectDragon={handleSelectDragon}
              onCustomizeDragon={handleCustomizeDragon}
              onUpgradeDragon={handleUpgradeDragon}
              onUpgradeDragonCombat={handleUpgradeDragonCombat}
              onUnlockAscendedDragonAbility={handleUnlockAscendedDragonAbility}
              onFastTravelToRoost={handleFastTravel}
              onOpenDragonArena={() => setActiveModal('trials')}
              onClose={() => setActiveModal(null)}
            />
          )}

          {activeModal === 'trials' && (
            <LegendaryTrialsModal
              progress={progress}
              onStartTrial={(trialId) => {
                setActiveModal(null);
                engineRef.current?.startTrial(trialId);
              }}
              onStartEndless={() => {
                setActiveModal(null);
                engineRef.current?.startEndlessArena();
              }}
              onStartDragonArena={(arenaId) => {
                setActiveModal(null);
                engineRef.current?.startDragonArena(arenaId);
              }}
              onStartBossRematch={(bossId, mythic, modifiers) => {
                setActiveModal(null);
                engineRef.current?.startBossRematch(bossId, Boolean(mythic), modifiers ?? []);
              }}
              onStartWarEncounter={(warId) => {
                setActiveModal(null);
                engineRef.current?.startWarEncounter(warId);
              }}
              onStartTrainingDrill={(drillId) => {
                setActiveModal(null);
                engineRef.current?.startTrainingArena(drillId);
              }}
              onStartCovenantTrial={(trialId, ascended, modifiers) => {
                setActiveModal(null);
                engineRef.current?.startCovenantTrial(trialId, ascended, modifiers);
              }}
              onStartEternalCrucible={(gauntletId) => {
                setActiveModal(null);
                engineRef.current?.startEternalCrucible(gauntletId);
              }}
              onStartGrandmasterExam={(examId) => {
                setActiveModal(null);
                engineRef.current?.startGrandmasterExam(examId);
              }}
              onStartDragonCoopTrial={(trialId) => {
                setActiveModal(null);
                engineRef.current?.startDragonCoopTrial(trialId);
              }}
              onStartWorldRaid={(raidId, modifiers) => {
                setActiveModal(null);
                engineRef.current?.startWorldRaid(raidId, modifiers);
              }}
              onStartChampionTrial={(challengeId, tier) => {
                setActiveModal(null);
                engineRef.current?.startChampionTrial(challengeId, tier);
              }}
              onStartFlightCourse={(courseId) => {
                const fc = EXPANSION_XIV_FLIGHT_COURSES.find((c) => c.id === courseId);
                if (fc) {
                  setActiveModal(null);
                  engineRef.current?.fastTravelTo(fc.startPos.x, fc.startPos.z, fc.name);
                  engineRef.current?.summonAndMountDragon();
                }
              }}
              onStartCrownTrial={(trialId, mods) => {
                setActiveModal(null);
                engineRef.current?.startCrownTrial(trialId, mods);
              }}
              onStartEternalArena={(formatId, tier) => {
                setActiveModal(null);
                engineRef.current?.startEternalArena(formatId, tier);
              }}
              onClaimArenaDivisionReward={handleClaimArenaDivisionReward}
              onStartFermixLegacyTrial={(trialId) => {
                setActiveModal(null);
                engineRef.current?.startFermixLegacyTrial(trialId);
              }}
              onTravelToSanctuary={(x, z, label) => {
                setActiveModal(null);
                handleFastTravel(x, z, label);
              }}
              onClose={() => setActiveModal(null)}
            />
          )}

          {activeModal === 'camp' && (
            <AdventurerCampModal
              progress={progress}
              onClose={() => setActiveModal(null)}
              onRelocateCamp={handleRelocateCamp}
              onRestAtCamp={handleRestAtCamp}
              onBuyUpgrade={handleBuyCampUpgrade}
              onToggleOrBuyDecor={handleToggleOrBuyCampDecor}
              onToggleTrophy={handleToggleCampTrophy}
              onVisitFermixNest={handleVisitFermixNest}
              onSelectExpeditionCompanion={handleSelectExpeditionCompanion}
              onOpenForge={() => setActiveModal('character')}
              onOpenJournal={() => setActiveModal('quests')}
              onOpenPhotoMode={() => setActiveModal('photo')}
              onOpenTrials={() => setActiveModal('trials')}
              onSelectCampTheme={handleSelectCampTheme}
              onCookCampMeal={handleCookCampMeal}
              onPerformFermixMoment={handlePerformFermixMoment}
              onTriggerCampSparring={() => engineRef.current?.triggerCampSparring()}
              onTravelToInfiniteRegion={handleFastTravel}
              onOpenRelicCodex={() => setActiveModal('relic_codex')}
              onToggleHallRelic={handleToggleHallRelic}
              onToggleHallMilestone={handleToggleHallMilestone}
              onMeditateFermixSanctuary={handleMeditateFermixSanctuary}
              onSetCompanionTactic={handleSetCompanionTactic}
            />
          )}

          {activeModal === 'relic_codex' && (
            <RelicCodexModal
              progress={progress}
              onClose={() => setActiveModal(null)}
              onInspectRelic={handleInspectRelic}
              onRestoreRelic={handleRestoreRelic}
              onClaimRelicSet={handleClaimRelicSet}
              onTravelToRelic={handleFastTravel}
              onSpeakLore={handleSpeakLore}
              onStopLore={handleStopLore}
              onToggleHallRelic={handleToggleHallRelic}
              audioNarrationEnabled={settings.relicAudioNarration ?? true}
            />
          )}

          {activeModal === 'festival' && (
            <FestivalArenaModal
              progress={progress}
              initialKingdom={hud.kingdom}
              onClose={() => setActiveModal(null)}
              onCompleteActivity={handleCompleteFestivalActivity}
              onRedeemReward={handleRedeemFestivalReward}
              onCelebrateInWorld={handleCelebrateFestival}
            />
          )}

          {activeModal === 'shop' && (
            <ShopModal
              merchantId={activeMerchantId}
              progress={progress}
              onBuyItem={handleBuyItem}
              onBuyDeal={handleBuyRegionalDeal}
              onBuildSettlement={handleBuildSettlement}
              onBuyAetherShard={handleBuyAetherShard}
              onUpgradeDivingCharm={handleUpgradeDivingCharm}
              onCelebrateFestival={handleCelebrateFestival}
              onSellItem={handleSellItem}
              onClose={() => setActiveModal(null)}
            />
          )}

          {activeModal === 'pause' && (
            <PauseMenuModal
              onResume={() => setActiveModal(null)}
              onOpenTrials={() => setActiveModal('trials')}
              onOpenPhotoMode={() => setActiveModal('photo')}
              onOpenSave={() => setActiveModal('save')}
              onOpenLoad={() => setActiveModal('load')}
              onOpenSettings={() => setActiveModal('settings')}
              onOpenCredits={() => setActiveModal('credits')}
              canStartNgPlus={canStartNgPlusFromCurrent}
              onOpenNgPlus={() => setActiveModal('ngplus')}
              onReturnMainMenu={() => {
                setActiveModal(null);
                setScreen('menu');
              }}
            />
          )}
        </>
      )}

      {screen === 'epilogue' && (
        <EpilogueScreen
          endingChoice={progress.endingChoice}
          onContinueExploring={() => {
            setScreen('playing');
          }}
          onOpenNgPlus={() => setActiveModal('ngplus')}
          onReturnMenu={() => {
            setScreen('menu');
          }}
        />
      )}

      {/* Global System Modals */}
      {(activeModal === 'save' || activeModal === 'load') && (
        <SaveLoadModal
          mode={activeModal}
          slots={saveSlots}
          onSaveSlot={handleSaveSlot}
          onLoadSlot={handleLoadSlot}
          onDeleteSlot={handleDeleteSlot}
          onRestoreBackup={handleRestoreBackup}
          onClose={() => setActiveModal(screen === 'playing' ? 'pause' : null)}
        />
      )}

      {activeModal === 'settings' && (
        <SettingsModal
          settings={settings}
          inGame={screen === 'playing'}
          onChange={setSettings}
          onCustomizeTouchLayout={() => {
            setActiveModal(null);
            setEditTouchLayout(true);
          }}
          onReloadSaves={refreshSaveSlots}
          onClose={() => setActiveModal(screen === 'playing' ? 'pause' : null)}
        />
      )}

      {activeModal === 'credits' && (
        <CreditsModal
          onClose={() => setActiveModal(screen === 'playing' ? 'pause' : null)}
        />
      )}

      {activeModal === 'ngplus' && ngPlusSourceProgress && (
        <NewGamePlusModal
          nextCycle={(ngPlusSourceProgress.ngPlusCycle ?? 0) + 1}
          onConfirm={handleConfirmNewGamePlus}
          onCancel={() => setActiveModal(screen === 'playing' ? 'pause' : null)}
        />
      )}
    </div>
  );
}
