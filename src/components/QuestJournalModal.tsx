import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Camera,
  Check,
  Compass,
  Crown,
  Feather,
  Flame,
  Heart,
  History,
  KeyRound,
  MapPin,
  Navigation,
  PartyPopper,
  Search,
  Sparkles,
  Tent,
  Trophy,
  Users,
  Wind,
  X,
} from 'lucide-react';
import {
  COMPANION_EXPEDITIONS,
  computeEternalWorldSummary,
  computeSettlementCondition,
  ETERNAL_FRONTIER_ZONES,
  FRONTIER_EXPLORATION_CHALLENGES,
  HIDDEN_TREASURE_ROUTES,
  LIVING_WORLD_CONTRACTS,
  TRAVELING_CARAVANS,
} from '../game/eternalWorldData';
import {
  ANCIENT_COVENANT_TRIALS,
  CAMP_INTERACTIONS,
  computeCompleteLegendPct,
  ETERNAL_CRUCIBLE_GAUNTLETS,
  EXPANSION_XII_FLIGHT_COURSES,
  FLOATING_SKY_CHAMBERS,
  KINGDOM_FESTIVALS,
  LEGENDARY_ENEMY_CODEX,
  SKY_CURRENTS_AND_ROUTES,
} from '../game/ascensionData';
import {
  COMPANION_QUESTLINES,
  computeDragonMastery,
  EXPANSION_IV_ACHIEVEMENTS,
  EXTRA_RARE_WILDLIFE,
  FORGOTTEN_REALMS,
  KINGDOM_MASTERY_REWARDS,
  SECRET_DUNGEONS,
} from '../game/legacyData';
import {
  ACHIEVEMENTS,
  ALL_TRIALS,
  computeDragonBondLevel,
  RARE_WILDLIFE,
  SECRET_DISCOVERIES,
} from '../game/legendData';
import {
  ALL_EXTENDED_WILDLIFE,
  ALL_HIDDEN_CHAMBERS,
  computeMasteryRank,
  EXPANSION_XI_FLIGHT_COURSES,
  KINGDOM_EXPLORATION_CHALLENGES,
  SKY_MONOLITHS,
} from '../game/eternalChampionData';
import {
  computeKingdomReputationScore,
  KINGDOM_LEGEND_TITLES,
  KINGDOM_REPUTATION_TIERS,
} from '../game/livingLegendData';
import { CAMPAIGN_CHAPTERS, SIDE_QUESTS } from '../game/storyData';
import { KingdomId, PlayerProgress } from '../game/types';
import { WAR_ACHIEVEMENTS } from '../game/warData';
import { COVENANT_SANCTUARIES, KINGDOM_LIST, KINGDOMS, LANDMARKS } from '../game/worldData';
import {
  COMPANION_STORYLINES,
  computeInfiniteLegendsSummary,
  EXPANSION_XIV_FLIGHT_COURSES,
  INFINITE_EXPEDITION_REGIONS,
  KINGDOM_HERO_REQUESTS,
  KINGDOM_RECOGNITION_CEREMONIES,
  LIVING_THREAT_EVENTS,
} from '../game/infiniteLegendsData';
import {
  ANCIENT_CIV_REGIONS,
  COMPANION_ALLIANCE_PROFILES,
  computeEternalCrownSummary,
  CROWNFALL_CHAPTERS,
  ETERNAL_CROWN_ACHIEVEMENTS,
  FERMIX_ANCIENT_MEMORIES,
  getKingdomThreatBadge,
  REGIONAL_DEVELOPMENT_PROJECTS,
  SETTLEMENT_REQUESTS_XV,
  SIEGE_OPERATIONS,
} from '../game/eternalCrownData';
import {
  CrownfallChapterId,
  RegionalProjectId,
  SiegeOperationId,
} from '../game/types';

const COURSE_CATALOG = [
  { id: 'course_aurevian', name: 'Aurevian Spire Slalom', difficulty: 'Beginner', x: -16, z: 86, goldTarget: '22s' },
  { id: 'course_silverwyn', name: 'Silverwyn Canopy Dive', difficulty: 'Advanced', x: -64, z: 68, goldTarget: '24s' },
  { id: 'course_drakemoor', name: 'Drakemoor Caldera Run', difficulty: 'Expert', x: 92, z: -56, goldTarget: '26s' },
  ...EXPANSION_XI_FLIGHT_COURSES.map((fc) => ({
    id: fc.id,
    name: fc.name,
    difficulty: fc.difficulty,
    x: fc.points[0][0],
    z: fc.points[0][2],
    goldTarget: `${fc.goldTimeSec}s`,
  })),
  ...EXPANSION_XII_FLIGHT_COURSES.map((fc) => ({
    id: fc.id,
    name: fc.name,
    difficulty: fc.difficulty,
    x: fc.points[0][0],
    z: fc.points[0][2],
    goldTarget: `${fc.goldTimeSec}s`,
  })),
  ...EXPANSION_XIV_FLIGHT_COURSES.map((fc) => ({
    id: fc.id,
    name: fc.name,
    difficulty: fc.difficulty,
    x: fc.startPos.x,
    z: fc.startPos.z,
    goldTarget: `${fc.goldTimeSec}s`,
  })),
];

const ALLY_LIST = [
  { id: 'zevurika', name: 'Zevurika Valerienne', role: 'Light Magic Partner' },
  { id: 'fermix', name: 'Fermix', role: 'Last Ancient Dragon' },
  { id: 'kael', name: 'Kael Draven', role: 'Loyal Ranger Ally' },
  { id: 'seraphina', name: 'Seraphina Vey', role: 'Keeper of Aetherion' },
  { id: 'eryndor', name: 'Eryndor', role: 'Silverwyn Seer' },
  { id: 'gorthak', name: 'Gorthak', role: 'Thornhelm Giant Chieftain' },
];

type JournalTab =
  | 'main'
  | 'side'
  | 'eternal_crown'
  | 'frontier'
  | 'infinite_legends'
  | 'companions'
  | 'mastery'
  | 'discoveries'
  | 'board'
  | 'achievements'
  | 'history';

interface QuestJournalModalProps {
  progress: PlayerProgress;
  initialTab?: 'main' | 'side' | 'eternal_crown' | 'frontier' | 'infinite_legends' | 'board' | 'companions' | 'mastery';
  onFastTravelToObjective: (x: number, z: number, label: string) => void;
  onJumpToChapter: (chapterIndex: number) => void;
  onAdvanceCompanionStage?: (companionId: string) => void;
  onCampInteraction?: (campId: string) => void;
  onClaimKingdomMastery?: (kingdom: KingdomId) => void;
  onClaimReputation?: (kingdom: KingdomId, tier: 1 | 2 | 3) => void;
  onClaimKingdomChallenge?: (challengeId: string) => void;
  onActivateCompanionExpedition?: (companionId: string | null) => void;
  onCompleteCompanionExpedition?: (expeditionId: string) => void;
  onCompleteLivingContract?: (contractId: string) => void;
  onClaimFrontierChallenge?: (challengeId: string) => void;
  onOpenCamp?: () => void;
  onOpenFestival?: () => void;
  // Expansion XIV — Infinite Legends Archive Actions
  onOpenRelicCodex?: () => void;
  onOpenTrials?: () => void;
  onStartLivingThreat?: (eventId: string) => void;
  onAdvanceCompanionStory?: (storyId: string, choiceId?: string) => void;
  onCompleteHeroRequest?: (requestId: string) => void;
  onAttendCeremony?: (kingdom: KingdomId) => void;
  // Expansion XV — The Eternal Crown Actions
  onCompleteCrownfallChapter?: (chapterId: CrownfallChapterId, choiceId: string) => void;
  onStartSiegeOperation?: (siegeId: SiegeOperationId) => void;
  onBuildRegionalProject?: (projectId: RegionalProjectId) => void;
  onClaimSettlementRequest?: (requestId: string) => void;
  onClose: () => void;
}

export const QuestJournalModal: React.FC<QuestJournalModalProps> = ({
  progress,
  initialTab = 'main',
  onFastTravelToObjective,
  onJumpToChapter,
  onAdvanceCompanionStage,
  onCampInteraction,
  onClaimKingdomMastery,
  onClaimReputation,
  onClaimKingdomChallenge,
  onActivateCompanionExpedition,
  onCompleteCompanionExpedition,
  onCompleteLivingContract,
  onClaimFrontierChallenge,
  onOpenCamp,
  onOpenFestival,
  onOpenRelicCodex,
  onOpenTrials,
  onStartLivingThreat,
  onAdvanceCompanionStory,
  onCompleteHeroRequest,
  onAttendCeremony,
  onCompleteCrownfallChapter,
  onStartSiegeOperation,
  onBuildRegionalProject,
  onClaimSettlementRequest,
  onClose,
}) => {
  const [tab, setTab] = useState<JournalTab>(initialTab);
  const [selectedIdx, setSelectedIdx] = useState<number>(progress.currentChapterIndex);
  const [searchQuery, setSearchQuery] = useState('');
  const [statsFilter, setStatsFilter] = useState<'all' | 'combat' | 'dragon' | 'crucible' | 'exploration'>('all');
  const [infFilter, setInfFilter] = useState<'all' | 'expeditions' | 'threats' | 'companions' | 'kingdoms'>('all');
  const [crownFilter, setCrownFilter] = useState<'all' | 'civs' | 'crownfall' | 'sieges' | 'governance' | 'alliance'>('all');
  const infiniteSummary = computeInfiniteLegendsSummary(progress);
  const crownSummary = computeEternalCrownSummary(progress);

  const selectedChapter = CAMPAIGN_CHAPTERS[selectedIdx] ?? CAMPAIGN_CHAPTERS[0];
  const dragonBond = computeDragonBondLevel(progress.dragonBondXp ?? 0);
  const dragonMastery = computeDragonMastery(progress.dragonBondXp ?? 0);
  const masteryInfo = computeMasteryRank(progress);
  const unlockedAchievements = progress.unlockedAchievements ?? [];
  const discoveredSecrets = progress.discoveredSecrets ?? [];
  const discoveredChambers = progress.discoveredChambers ?? [];
  const discoveredSkyMonoliths = progress.discoveredSkyMonoliths ?? [];
  const completedKingdomChallenges = progress.completedKingdomChallenges ?? [];
  const observedWildlife = progress.observedWildlife ?? [];
  const photographedWildlife = progress.photographedWildlife ?? [];
  const discoveredRealms = progress.discoveredRealms ?? [];
  const completedDungeons = progress.completedDungeons ?? [];
  const claimedMastery = progress.claimedKingdomMastery ?? [];
  const claimedRepTiers = progress.claimedReputationTiers ?? {};
  const companionStages = progress.completedCompanionStages ?? {};
  const completedCamps = progress.completedCampInteractions ?? [];
  const discoveredSkyChambers = progress.discoveredSkyChambers ?? [];
  const discoveredSkyRoutes = progress.discoveredSkyRoutes ?? [];
  const completeLegend = computeCompleteLegendPct(progress);
  const eternalSummary = computeEternalWorldSummary(progress);
  const discoveredFrontierZones = progress.discoveredFrontierZones ?? [];
  const activatedFrontierMechs = progress.activatedFrontierMechanisms ?? [];
  const discoveredTreasures = progress.discoveredTreasureRoutes ?? [];
  const completedExplorationChallenges = progress.completedExplorationChallenges ?? [];
  const completedLivingContracts = progress.completedLivingContracts ?? [];
  const completedExpeditions = progress.completedExpeditions ?? [];
  const activeExpeditionCompanion = progress.activeExpeditionCompanion ?? null;
  const covenantClears = Object.values(progress.covenantTrialRecords ?? {}).filter(
    (r) => r.standardCleared || r.ascendedCleared
  ).length;
  const historyEntries = progress.journalHistory ?? [];
  const allAchievements = [
    ...ACHIEVEMENTS,
    ...EXPANSION_IV_ACHIEVEMENTS,
    ...WAR_ACHIEVEMENTS,
    ...ETERNAL_CROWN_ACHIEVEMENTS,
  ];
  const allWildlife = [...RARE_WILDLIFE, ...EXTRA_RARE_WILDLIFE, ...ALL_EXTENDED_WILDLIFE];
  const query = searchQuery.trim().toLowerCase();

  const matchesQuery = (...parts: Array<string | undefined>) => {
    if (!query) return true;
    return parts.some((p) => (p ?? '').toLowerCase().includes(query));
  };

  const computeKingdomMastery = (kId: KingdomId) => {
    const kLandmarks = LANDMARKS.filter((l) => l.kingdom === kId);
    const kSecrets = SECRET_DISCOVERIES.filter((s) => s.kingdom === kId);
    const kTrials = ALL_TRIALS.filter((t) => t.category === 'kingdom_trial' && t.kingdom === kId);
    const discLandmarks = kLandmarks.filter((l) => progress.discoveredLandmarks.includes(l.id)).length;
    const discSecrets = kSecrets.filter((s) => discoveredSecrets.includes(s.id)).length;
    const flameDone = progress.awakenedFlames.includes(kId);
    const sanctDone = progress.completedSanctuaries.includes(kId);
    const trialDone = kTrials.some((t) => (progress.completedTrials?.[t.id]?.completions ?? 0) > 0);
    const earned =
      discLandmarks +
      discSecrets +
      (flameDone ? 1 : 0) +
      (sanctDone ? 1 : 0) +
      (trialDone ? 1 : 0);
    const total = kLandmarks.length + kSecrets.length + 3;
    const pct = Math.min(100, Math.round((earned / Math.max(1, total)) * 100));
    return {
      discLandmarks,
      totalLandmarks: kLandmarks.length,
      discSecrets,
      totalSecrets: kSecrets.length,
      flameDone,
      sanctDone,
      trialDone,
      pct,
      eligible: pct >= 60,
    };
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-6 bg-black/75">
      <div className="w-full max-w-6xl max-h-[90vh] rounded-md bg-[#0E1119] border border-[#D4A359]/35 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F5EFE2]">
              Adventure Journal &amp; Chronicle of Eldoria
            </h2>
            <p className="text-xs text-[#A8A18F] mt-0.5 font-mono-num">
              {progress.completedChapters.length}/29 Chapters · {discoveredRealms.length}/
              {FORGOTTEN_REALMS.length} Realms · Eternal World {eternalSummary.overallPct}% · {unlockedAchievements.length}/
              {allAchievements.length} Achievements · Bond Lv {dragonBond.level}
              {dragonMastery.isMasteryUnlocked ? ` (Mastery ${dragonMastery.tierRoman})` : ''}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#8E897B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search journal..."
                className="w-40 sm:w-52 pl-8 pr-2.5 py-1.5 rounded bg-[#141824] border border-white/12 text-xs text-[#F5EFE2] placeholder-[#7B766A] focus:outline-none focus:border-[#D4A359]/60"
              />
            </div>
            <button
              onClick={onClose}
              aria-label="Close journal"
              className="p-2 rounded text-[#A8A18F] hover:text-[#F5EFE2] hover:bg-white/5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="px-6 py-2.5 border-b border-white/10 flex flex-wrap items-center gap-1.5 bg-[#0B0E16]">
          {(
            [
              ['main', 'Main Story'],
              ['side', `Side Quests (${progress.completedSideQuests.length}/${SIDE_QUESTS.length})`],
              ['eternal_crown', `Eternal Crown (${crownSummary.overallCompletionPct}%)`],
              ['infinite_legends', `Infinite Legends (${infiniteSummary.overallPct}%)`],
              ['frontier', `Eternal Frontier (${eternalSummary.overallPct}%)`],
              ['companions', 'Companions'],
              ['mastery', `Kingdom Mastery (${claimedMastery.length}/5)`],
              ['discoveries', 'Realms & Wildlife'],
              ['board', 'Dragons & Sanctuaries'],
              ['achievements', `Achievements (${unlockedAchievements.length}/${allAchievements.length})`],
              ['history', 'Records & Log'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
                tab === id
                  ? 'bg-[#D4A359] text-[#0B0D12]'
                  : 'bg-[#151924] text-[#BDB6A4] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Expansion XV — The Eternal Crown: Reign of the Forgotten Kingdoms Tab */}
        {tab === 'eternal_crown' && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Summary Dashboard & Quick Portals */}
            <div className="p-4 rounded-lg bg-[#141926] border border-[#D4A359]/45 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#F5B942]">
                  Expansion XV · The Eternal Crown: Reign of the Forgotten Kingdoms
                </div>
                <div className="text-sm text-[#EFEAE0] mt-1 font-mono-num">
                  Crown Chronicle: <strong className="text-amber-300">{crownSummary.overallCompletionPct}%</strong> ·{' '}
                  {crownSummary.ancientRegionsFound}/{crownSummary.ancientRegionsTotal} Ancient Civs ·{' '}
                  {crownSummary.crownfallDone}/{crownSummary.crownfallTotal} Crownfall ·{' '}
                  {crownSummary.crownTrialsCleared}/{crownSummary.crownTrialsTotal} Crown Trials ·{' '}
                  {crownSummary.siegeOpsCleared}/{crownSummary.siegeOpsTotal} Sieges ·{' '}
                  {crownSummary.fermixMemoriesFound}/{crownSummary.fermixMemoriesTotal} Fermix Memories ·{' '}
                  {crownSummary.regionalProjectsBuilt}/{crownSummary.regionalProjectsTotal} Projects ·{' '}
                  Arena: <span className="text-sky-300">{crownSummary.arenaDivisionLabel} ({crownSummary.arenaRating})</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {onOpenRelicCodex && (
                  <button
                    onClick={onOpenRelicCodex}
                    className="px-3 py-1.5 rounded bg-amber-500/20 border border-amber-400/50 text-xs font-semibold text-amber-100 hover:bg-amber-500/30 cursor-pointer"
                  >
                    Relic Codex ({crownSummary.ancientRelicsRestored}/{crownSummary.ancientRelicsTotal} Ancient)
                  </button>
                )}
                {onOpenTrials && (
                  <button
                    onClick={onOpenTrials}
                    className="px-3 py-1.5 rounded bg-sky-500/20 border border-sky-400/50 text-xs font-semibold text-sky-100 hover:bg-sky-500/30 cursor-pointer"
                  >
                    Crown Trials &amp; Arena
                  </button>
                )}
                {onOpenCamp && (
                  <button
                    onClick={onOpenCamp}
                    className="px-3 py-1.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-xs font-semibold text-emerald-100 hover:bg-emerald-500/30 cursor-pointer"
                  >
                    Hall of Memories
                  </button>
                )}
              </div>
            </div>

            {/* Sub-filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', 'All Systems'],
                  ['civs', `Ancient Civs (${crownSummary.ancientRegionsFound}/5)`],
                  ['crownfall', `Crownfall (${crownSummary.crownfallDone}/5)`],
                  ['sieges', `Sieges (${crownSummary.siegeOpsCleared}/8)`],
                  ['governance', `Governance (${crownSummary.regionalProjectsBuilt}/10)`],
                  ['alliance', 'Fermix & Alliance'],
                ] as const
              ).map(([fid, flabel]) => (
                <button
                  key={fid}
                  onClick={() => setCrownFilter(fid)}
                  className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer border ${
                    crownFilter === fid
                      ? 'bg-[#D4A359]/25 border-[#D4A359] text-[#F7E0B0]'
                      : 'bg-[#121622] border-white/10 text-[#A8A18F] hover:text-white'
                  }`}
                >
                  {flabel}
                </button>
              ))}
            </div>

            {/* Recent Eternal Crown Discoveries */}
            {(progress.recentEternalCrownDiscoveries ?? []).length > 0 && crownFilter === 'all' && (
              <div className="p-3.5 rounded-lg bg-[#10141F] border border-white/10">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D4A359] mb-2">
                  Recent Eternal Crown Chronicle Entries
                </div>
                <div className="space-y-1 text-xs text-[#D5CFC0]">
                  {(progress.recentEternalCrownDiscoveries ?? []).slice(0, 5).map((entry) => (
                    <div key={entry.id} className="truncate">
                      • <span className="text-[#F5D69B]">[{entry.category}]</span> {entry.title}{' '}
                      <span className="text-[10px] text-[#8E897B]">({entry.timestamp})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 1. Five Ancient Civilization Regions */}
            {(crownFilter === 'all' || crownFilter === 'civs') && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#F5EFE2]">
                    The Forgotten Kingdoms — 5 Ancient Civilization Regions
                  </h3>
                  <span className="text-xs font-mono-num text-[#B6B0A0]">
                    Puzzles: {crownSummary.ancientPuzzlesSolved}/10 · Inscriptions: {crownSummary.ancientInscriptionsRead}/10
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ANCIENT_CIV_REGIONS.filter((r) =>
                    matchesQuery(r.name, r.civilizationName, r.description, r.kingdom)
                  ).map((region) => {
                    const discovered = (progress.discoveredAncientRegions ?? []).includes(region.id);
                    const puzDone = region.puzzles.filter((pz) =>
                      (progress.solvedAncientPuzzles ?? []).includes(pz.id)
                    ).length;
                    const inscDone = region.inscriptions.filter((ins) =>
                      (progress.readAncientInscriptions ?? []).includes(ins.id)
                    ).length;
                    return (
                      <div
                        key={region.id}
                        className="p-3.5 rounded-lg bg-[#111521] border border-white/10 flex flex-col justify-between gap-2.5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#F5EFE2]">
                              {region.name}
                            </span>
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                                discovered
                                  ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                                  : 'bg-white/5 border-white/10 text-[#9E9785]'
                              }`}
                            >
                              {discovered ? 'Discovered' : 'Uncharted'}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#D4A359] mt-0.5">
                            {region.civilizationName} · {region.eraLabel} · {KINGDOMS[region.kingdom].name}
                          </div>
                          <p className="text-xs text-[#BDB6A4] mt-1.5 leading-relaxed">
                            {region.description}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-mono-num text-[#A8A18F]">
                            <span>Puzzles {puzDone}/{region.puzzles.length}</span>
                            <span>·</span>
                            <span>Inscriptions {inscDone}/{region.inscriptions.length}</span>
                            <span>·</span>
                            <span>Guardian: {region.guardianName}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-white/10">
                          <span className="text-[10px] text-[#8E897B] truncate max-w-[65%]">
                            Motif: {region.musicalMotif}
                          </span>
                          <button
                            onClick={() => {
                              onFastTravelToObjective(region.center.x, region.center.z, region.name);
                              onClose();
                            }}
                            className="px-2.5 py-1 rounded bg-[#1E2436] hover:bg-[#2A3248] border border-[#D4A359]/45 text-[11px] font-semibold text-[#F5D69B] cursor-pointer inline-flex items-center gap-1"
                          >
                            <Navigation className="w-3 h-3" /> Travel
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. The Crownfall Chronicles (5-Chapter Optional Storyline) */}
            {(crownFilter === 'all' || crownFilter === 'crownfall') && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#F5EFE2]">
                    The Crownfall Chronicles — 5-Chapter Optional Post-Campaign Storyline
                  </h3>
                  <span className="text-xs text-[#9E9785]">
                    Preserves the original novel &amp; ending intact
                  </span>
                </div>
                <div className="space-y-3">
                  {CROWNFALL_CHAPTERS.filter((ch) =>
                    matchesQuery(ch.title, ch.subtitle, ch.storyText, ch.companionSpeaker)
                  ).map((ch) => {
                    const completed = (progress.crownfallChaptersCompleted ?? []).includes(ch.id);
                    const chosenId = (progress.crownfallChoices ?? {})[ch.id];
                    const ready = ch.checkReady(progress);
                    const chosenDef = ch.choices.find((c) => c.id === chosenId);
                    return (
                      <div
                        key={ch.id}
                        className={`p-4 rounded-lg border ${
                          completed
                            ? 'bg-[#121922] border-emerald-500/35'
                            : 'bg-[#111521] border-white/10'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="font-display text-sm font-bold text-[#F5EFE2]">
                              {ch.title}
                            </div>
                            <div className="text-[11px] text-[#D4A359]">
                              {ch.subtitle} · {KINGDOMS[ch.kingdom].name}
                            </div>
                          </div>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                              completed
                                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                                : ready
                                ? 'bg-amber-500/20 border-amber-400/40 text-amber-200'
                                : 'bg-white/5 border-white/10 text-[#8E897B]'
                            }`}
                          >
                            {completed ? 'Completed' : ready ? 'Ready to Resolve' : 'Locked'}
                          </span>
                        </div>
                        <p className="text-xs italic text-[#E7D8B5] mt-2">
                          {ch.companionSpeaker}: {ch.companionQuote}
                        </p>
                        <p className="text-xs text-[#BDB6A4] mt-1.5 leading-relaxed">{ch.storyText}</p>
                        {completed && chosenDef ? (
                          <div className="mt-2.5 p-2.5 rounded bg-emerald-950/35 border border-emerald-500/30 text-xs text-emerald-100">
                            <strong>Recorded Decision:</strong> {chosenDef.label} — {chosenDef.outcomeSummary}
                          </div>
                        ) : ready ? (
                          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {ch.choices.map((choice) => (
                              <button
                                key={choice.id}
                                onClick={() => onCompleteCrownfallChapter?.(ch.id, choice.id)}
                                className="p-2.5 rounded text-left bg-[#181E2E] hover:bg-[#232B42] border border-[#D4A359]/45 cursor-pointer transition-colors"
                              >
                                <div className="text-xs font-semibold text-[#F5EFE2]">{choice.label}</div>
                                <div className="text-[11px] text-[#B6B0A0] mt-0.5">{choice.worldImpactNote}</div>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="mt-2 text-[11px] text-[#8E897B]">
                            Requirement: {ch.requirementLabel}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. Kingdoms Under Siege — World Threat Evolution */}
            {(crownFilter === 'all' || crownFilter === 'sieges') && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-[#F5EFE2]">
                    Kingdoms Under Siege — Live Regional Threats &amp; 8 Operations
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {KINGDOM_LIST.map((k) => {
                      const threat = (progress.kingdomThreatLevels ?? {})[k.id] ?? 10;
                      const badge = getKingdomThreatBadge(threat);
                      return (
                        <span
                          key={k.id}
                          className="text-[10px] font-mono-num px-2 py-0.5 rounded bg-[#141824] border border-white/10"
                          style={{ color: badge.colorHex }}
                        >
                          {k.name.split(' ')[0]}: {badge.label} ({threat}%)
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SIEGE_OPERATIONS.filter((op) =>
                    matchesQuery(op.title, op.category, op.description, op.kingdom)
                  ).map((op) => {
                    const rec = (progress.siegeOperationRecords ?? {})[op.id];
                    return (
                      <div
                        key={op.id}
                        className="p-3.5 rounded-lg bg-[#111521] border border-white/10 flex flex-col justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#F5EFE2]">{op.title}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/15 border border-red-400/35 text-red-200">
                              {op.category}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#D4A359] mt-0.5">
                            {KINGDOMS[op.kingdom].name} · {op.stages.length} Stages · {op.timeLimitSec}s · Threat -{op.threatReduction}%
                          </div>
                          <p className="text-xs text-[#BDB6A4] mt-1.5">{op.description}</p>
                          <div className="text-[11px] text-[#8E897B] mt-1">
                            Clears: {rec?.clears ?? 0}
                            {rec?.bestTimeSec ? ` · Best ${rec.bestTimeSec.toFixed(1)}s` : ''}
                            {op.chainedFollowUpLabel ? ` · ${op.chainedFollowUpLabel}` : ''}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-white/10">
                          <span className="text-[11px] font-mono-num text-amber-300">
                            +{op.rewardXp} XP · +{op.rewardGold}G
                          </span>
                          <button
                            onClick={() => {
                              onStartSiegeOperation?.(op.id);
                              onClose();
                            }}
                            className="px-3 py-1 rounded bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 text-xs font-semibold text-red-100 cursor-pointer"
                          >
                            {rec && rec.clears > 0 ? 'Replay Siege' : 'Deploy Defense'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. Kingdom Governance — 10 Regional Projects & 5 Settlement Requests */}
            {(crownFilter === 'all' || crownFilter === 'governance') && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#F5EFE2]">
                    Kingdom Governance — 10 Visible Regional Development Projects
                  </h3>
                  <span className="text-xs font-mono-num text-amber-300">
                    Treasury: {progress.inventory.gold} Gold · {progress.inventory.aetherShards} Aether Shards
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {REGIONAL_DEVELOPMENT_PROJECTS.filter((proj) =>
                    matchesQuery(proj.name, proj.description, proj.kingdom, proj.unlockedServiceLabel)
                  ).map((proj) => {
                    const built = (progress.completedRegionalProjects ?? []).includes(proj.id);
                    const canAfford = progress.inventory.gold >= proj.costGold && progress.inventory.aetherShards >= proj.costShards;
                    return (
                      <div
                        key={proj.id}
                        className={`p-3.5 rounded-lg border flex flex-col justify-between gap-2 ${
                          built ? 'bg-[#121A1F] border-emerald-500/35' : 'bg-[#111521] border-white/10'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#F5EFE2]">{proj.name}</span>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded border ${
                                built
                                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                                  : 'bg-white/5 border-white/10 text-[#9E9785]'
                              }`}
                            >
                              {built ? 'Constructed' : proj.structureKind.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#D4A359] mt-0.5">
                            {KINGDOMS[proj.kingdom].name} · Threat -{proj.threatReduction}%
                          </div>
                          <p className="text-xs text-[#BDB6A4] mt-1">{proj.description}</p>
                          <div className="text-[11px] text-teal-200/90 mt-1">
                            Unlocks: {proj.unlockedServiceLabel}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-white/10">
                          <span className="text-[11px] font-mono-num text-[#B6B0A0]">
                            {built ? proj.visibleWorldChange : `${proj.costGold}G · ${proj.costShards} Shards`}
                          </span>
                          {built ? (
                            <button
                              onClick={() => {
                                onFastTravelToObjective(proj.pos.x, proj.pos.z, proj.name);
                                onClose();
                              }}
                              className="px-2.5 py-1 rounded bg-[#1A2433] border border-emerald-400/40 text-[11px] text-emerald-200 cursor-pointer shrink-0"
                            >
                              Visit
                            </button>
                          ) : (
                            <button
                              disabled={!canAfford}
                              onClick={() => onBuildRegionalProject?.(proj.id)}
                              className={`px-3 py-1 rounded text-xs font-semibold shrink-0 ${
                                canAfford
                                  ? 'bg-[#D4A359] text-[#0B0D12] hover:bg-[#E5B870] cursor-pointer'
                                  : 'bg-white/5 text-[#6F6A5F] cursor-not-allowed'
                              }`}
                            >
                              Construct
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Settlement Civic Requests */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                    Settlement Civic Requests ({(progress.completedSettlementRequests ?? []).length}/{SETTLEMENT_REQUESTS_XV.length})
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {SETTLEMENT_REQUESTS_XV.map((req) => {
                      const claimed = (progress.completedSettlementRequests ?? []).includes(req.id);
                      const ready = req.checkReady(progress);
                      return (
                        <div
                          key={req.id}
                          className="p-3 rounded-lg bg-[#111521] border border-white/10 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#F5EFE2] truncate">{req.title}</div>
                            <div className="text-[11px] text-[#9E9785]">{req.requesterName}</div>
                            <div className="text-[11px] text-[#BDB6A4] mt-0.5">{req.requirementLabel}</div>
                          </div>
                          {claimed ? (
                            <span className="text-[11px] text-emerald-300 font-semibold shrink-0">Claimed</span>
                          ) : (
                            <button
                              disabled={!ready}
                              onClick={() => onClaimSettlementRequest?.(req.id)}
                              className={`px-2.5 py-1 rounded text-xs font-semibold shrink-0 ${
                                ready
                                  ? 'bg-emerald-500/25 border border-emerald-400/50 text-emerald-100 cursor-pointer'
                                  : 'bg-white/5 text-[#6F6A5F] cursor-not-allowed'
                              }`}
                            >
                              +{req.rewardGold}G
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 5. Fermix Dragon Chronicle & Eternal Alliance Team Records */}
            {(crownFilter === 'all' || crownFilter === 'alliance') && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  <h3 className="font-display text-sm font-bold text-[#F5EFE2]">
                    Fermix — The Ancient Guardian&apos;s Legacy ({crownSummary.fermixMemoriesFound}/5 Sanctuaries)
                  </h3>
                  {FERMIX_ANCIENT_MEMORIES.map((mem) => {
                    const found = (progress.discoveredFermixMemories ?? []).includes(mem.id);
                    return (
                      <div
                        key={mem.id}
                        className={`p-3 rounded-lg border ${
                          found ? 'bg-[#17141C] border-amber-400/35' : 'bg-[#111521] border-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#F5EFE2]">
                            {mem.sanctuaryName} · {mem.eraTitle}
                          </span>
                          <button
                            onClick={() => {
                              onFastTravelToObjective(mem.pos.x, mem.pos.z, mem.sanctuaryName);
                              onClose();
                            }}
                            className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/15 text-[10px] text-amber-200 cursor-pointer shrink-0"
                          >
                            Fly There
                          </button>
                        </div>
                        <p className="text-xs text-[#BDB6A4] mt-1">
                          {found ? mem.memorySceneText : 'Visit this Ancient Dragon Sanctuary with Fermix to awaken the memory.'}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#F5EFE2]">
                      The Eternal Alliance — Companion Team Records
                    </h3>
                    <span className="text-[11px] text-teal-300 font-semibold">
                      Tactic: {(progress.companionTacticMode ?? 'balanced').toUpperCase()}
                    </span>
                  </div>
                  {COMPANION_ALLIANCE_PROFILES.map((prof) => {
                    const rec = (progress.companionTeamRecords ?? {})[prof.companionId];
                    return (
                      <div
                        key={prof.companionId}
                        className="p-3 rounded-lg bg-[#111521] border border-white/10"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#F5EFE2]">{prof.name}</span>
                          <span className="text-[10px] font-mono-num text-[#B6B0A0]">
                            Missions: {rec?.expeditionsCompleted ?? 0} · Assists: {rec?.coordinatedAssists ?? 0} · Mechs: {rec?.mechanismsSolved ?? 0}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#D4A359]">{prof.role}</div>
                        <div className="text-[11px] text-[#BDB6A4] mt-0.5">{prof.teamCoopSkill}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Expansion XIV — Infinite Legends Archive Tab */}
        {tab === 'infinite_legends' && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Summary Dashboard & Quick Portals */}
            <div className="p-4 rounded-lg bg-[#141926] border border-[#D4A359]/40 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#F5B942]">
                  Expansion XIV · The Age of Infinite Legends Archive
                </div>
                <div className="text-sm text-[#EFEAE0] mt-1 font-mono-num">
                  Overall Archive: <strong className="text-amber-300">{infiniteSummary.overallPct}%</strong> ·{' '}
                  {infiniteSummary.regionsDone}/6 Frontier · {infiniteSummary.raidsDone}/6 Raids ·{' '}
                  {infiniteSummary.championTrialsDone}/16 Champions · {infiniteSummary.relicsRestored}/15 Relics Restored ·{' '}
                  {infiniteSummary.companionStoriesDone}/6 Companion Stories · {infiniteSummary.ceremoniesDone}/5 Ceremonies
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {onOpenRelicCodex && (
                  <button
                    onClick={onOpenRelicCodex}
                    className="px-3 py-1.5 rounded bg-amber-500/20 border border-amber-400/50 text-xs font-semibold text-amber-100 hover:bg-amber-500/30 cursor-pointer"
                  >
                    Open Relic Codex
                  </button>
                )}
                {onOpenTrials && (
                  <button
                    onClick={onOpenTrials}
                    className="px-3 py-1.5 rounded bg-red-500/20 border border-red-400/50 text-xs font-semibold text-red-100 hover:bg-red-500/30 cursor-pointer"
                  >
                    World Raids &amp; Champions
                  </button>
                )}
                {onOpenCamp && (
                  <button
                    onClick={onOpenCamp}
                    className="px-3 py-1.5 rounded bg-sky-500/20 border border-sky-400/50 text-xs font-semibold text-sky-100 hover:bg-sky-500/30 cursor-pointer"
                  >
                    Adventurer’s Haven
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', 'All Categories'],
                  ['expeditions', 'Infinite Frontier (6)'],
                  ['threats', 'Living Threats (8)'],
                  ['companions', 'Companion Storylines (6)'],
                  ['kingdoms', 'Hero Requests & Ceremonies'],
                ] as const
              ).map(([fid, label]) => (
                <button
                  key={fid}
                  onClick={() => setInfFilter(fid)}
                  className={`px-3 py-1 rounded text-xs font-semibold border cursor-pointer ${
                    infFilter === fid
                      ? 'bg-[#D4A359] text-[#0B0D12] border-[#D4A359]'
                      : 'bg-[#151924] text-[#BDB6A4] border-white/10'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* 1. Infinite Frontier Regions */}
            {(infFilter === 'all' || infFilter === 'expeditions') && (
              <div className="space-y-2.5">
                <h3 className="font-display text-base font-bold text-[#F5EFE2]">
                  The Infinite Frontier — Six Legendary Expedition Regions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {INFINITE_EXPEDITION_REGIONS.map((reg) => {
                    const charted = (progress.discoveredInfiniteRegions ?? []).includes(reg.id);
                    const solved = reg.puzzles.filter((p) =>
                      (progress.solvedInfinitePuzzles ?? []).includes(p.id)
                    ).length;
                    const secretDone = (progress.discoveredSecretClueSites ?? []).includes(reg.secretClueId);
                    return (
                      <div key={reg.id} className="p-3.5 rounded bg-[#131722] border border-white/10 flex flex-col justify-between gap-2.5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-sm text-amber-100">{reg.name}</span>
                            <span className={`text-xs font-semibold ${charted ? 'text-emerald-300' : 'text-slate-400'}`}>
                              {charted ? 'Charted' : 'Uncharted'}
                            </span>
                          </div>
                          <div className="text-[11px] text-amber-300/80">{reg.subtitle}</div>
                          <p className="text-xs text-[#B6B0A0] mt-1">{reg.description}</p>
                          <div className="mt-2 text-[11px] text-[#D4A359]">
                            Puzzles: {solved}/{reg.puzzles.length} · Secret Clue: {secretDone ? reg.secretClueTitle : reg.secretClueHint}
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            onFastTravelToObjective(reg.center.x, reg.center.z + 18, reg.name);
                            onClose();
                          }}
                          className="w-full py-1.5 rounded bg-[#1D2434] hover:bg-[#273147] border border-amber-500/35 text-xs font-semibold text-amber-100 cursor-pointer"
                        >
                          Travel to Expedition Region
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. Living Threats World Events (8) */}
            {(infFilter === 'all' || infFilter === 'threats') && (
              <div className="space-y-2.5">
                <h3 className="font-display text-base font-bold text-[#F5EFE2]">
                  Living Threats — Dynamic World Events (8)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {LIVING_THREAT_EVENTS.map((ev) => {
                    const rec = progress.livingThreatRecords?.[ev.id];
                    return (
                      <div key={ev.id} className="p-3.5 rounded bg-[#131722] border border-white/10 flex flex-col justify-between gap-2.5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-sm text-amber-100">{ev.title}</span>
                            <span className="text-[11px] font-mono-num text-amber-300">
                              {rec ? `${rec.completions}x Cleared${rec.bonusObjectivesCleared > 0 ? ' ★' : ''}` : KINGDOMS[ev.kingdom].name}
                            </span>
                          </div>
                          <p className="text-xs text-[#B6B0A0] mt-1">{ev.description}</p>
                          <div className="text-[11px] text-sky-300 mt-1">{ev.bonusObjectiveLabel}</div>
                          <div className="text-[11px] text-emerald-300/90 mt-0.5">{ev.worldReactionVictory}</div>
                        </div>
                        {onStartLivingThreat && (
                          <button
                            onClick={() => {
                              onStartLivingThreat(ev.id);
                              onClose();
                            }}
                            className="w-full py-1.5 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-xs font-semibold text-amber-100 cursor-pointer"
                          >
                            Engage Living Threat (+{ev.rewardXp} XP · +{ev.rewardGold}g)
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. Companion Multi-Stage Storylines (6) with Decisions */}
            {(infFilter === 'all' || infFilter === 'companions') && (
              <div className="space-y-2.5">
                <h3 className="font-display text-base font-bold text-[#F5EFE2]">
                  Companion Expedition Storylines &amp; Campfire Decisions (6)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {COMPANION_STORYLINES.map((st) => {
                    const stage = progress.companionStoryProgress?.[st.id] ?? 0;
                    const isComplete = stage >= st.stages.length;
                    const currentStageDef = st.stages[Math.min(stage, st.stages.length - 1)];
                    return (
                      <div key={st.id} className="p-4 rounded bg-[#131722] border border-white/10 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-semibold uppercase" style={{ color: st.accentHex }}>
                              {st.companionName} · Stage {Math.min(stage, st.stages.length)}/{st.stages.length}
                            </div>
                            <div className="font-display text-sm font-bold text-amber-50">{st.storyTitle}</div>
                          </div>
                          {isComplete && (
                            <span className="text-xs font-semibold text-emerald-300 flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> Complete
                            </span>
                          )}
                        </div>
                        {!isComplete ? (
                          <>
                            <div className="text-xs font-semibold text-amber-200">{currentStageDef.title}</div>
                            <p className="text-xs text-[#B6B0A0]">{currentStageDef.objectiveSummary}</p>
                            <div className="space-y-1.5 pt-1">
                              <div className="text-[11px] font-semibold text-sky-200">{currentStageDef.dialoguePrompt}</div>
                              <div className="grid grid-cols-1 gap-1.5">
                                {currentStageDef.choices.map((ch) => (
                                  <button
                                    key={ch.id}
                                    onClick={() => onAdvanceCompanionStory?.(st.id, ch.id)}
                                    className="text-left p-2 rounded border border-sky-400/40 bg-sky-950/25 hover:bg-sky-500/20 text-xs text-sky-100 cursor-pointer"
                                  >
                                    <span className="font-semibold">{ch.label}</span> — {ch.outcomeText}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </>
                        ) : (
                          <div className="p-2.5 rounded bg-[#0E1119] border border-emerald-500/25 text-xs italic text-amber-100/90">
                            Campfire Reflection: “{st.campfireEpilogue}”
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. Kingdom Hero Requests (10) & Recognition Ceremonies (5) */}
            {(infFilter === 'all' || infFilter === 'kingdoms') && (
              <div className="space-y-4">
                <div className="space-y-2.5">
                  <h3 className="font-display text-base font-bold text-[#F5EFE2]">
                    Kingdom Hero Requests (10)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {KINGDOM_HERO_REQUESTS.map((req) => {
                      const done = (progress.completedHeroRequests ?? []).includes(req.id);
                      return (
                        <div key={req.id} className="p-3 rounded bg-[#131722] border border-white/10 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-amber-100">
                              {req.title} · <span className="text-amber-300/80">{KINGDOMS[req.kingdom].name}</span>
                            </div>
                            <div className="text-[11px] text-[#A8A18F] mt-0.5">{req.description}</div>
                            <div className="text-[10px] text-[#D4A359] mt-0.5">
                              +{req.rewardXp} XP · +{req.rewardGold}g · +{req.rewardTokens} Tokens
                            </div>
                          </div>
                          {done ? (
                            <span className="text-xs font-semibold text-emerald-300 shrink-0">Fulfilled</span>
                          ) : (
                            <button
                              onClick={() => onCompleteHeroRequest?.(req.id)}
                              className="px-3 py-1.5 rounded bg-amber-500/20 border border-amber-400/50 text-xs font-semibold text-amber-100 hover:bg-amber-500/30 shrink-0 cursor-pointer"
                            >
                              Fulfill Request
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-base font-bold text-[#F5EFE2]">
                    Kingdom Recognition Ceremonies (5)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {KINGDOM_RECOGNITION_CEREMONIES.map((cer) => {
                      const attended = (progress.completedKingdomCeremonies ?? []).includes(cer.kingdom);
                      const kReqsDone = KINGDOM_HERO_REQUESTS.filter(
                        (r) => r.kingdom === cer.kingdom && (progress.completedHeroRequests ?? []).includes(r.id)
                      ).length;
                      const ready = kReqsDone >= 1;
                      return (
                        <div key={cer.kingdom} className="p-3.5 rounded bg-[#141926] border border-amber-500/25 flex flex-col justify-between gap-2.5">
                          <div>
                            <div className="text-xs font-bold text-amber-200">{cer.ceremonyTitle}</div>
                            <div className="text-[11px] text-sky-300 mt-0.5">{KINGDOMS[cer.kingdom].name}</div>
                            <p className="text-xs italic text-[#C8C3B6] mt-1.5">“{cer.ceremonySpeech}”</p>
                            <div className="text-[11px] text-[#D4A359] mt-1.5">Title: “{cer.awardedTitle}”</div>
                          </div>
                          {attended ? (
                            <span className="text-xs font-semibold text-emerald-300">Ceremony Honored</span>
                          ) : (
                            <button
                              disabled={!ready}
                              onClick={() => onAttendCeremony?.(cer.kingdom)}
                              className={`w-full py-1.5 rounded text-xs font-semibold ${
                                ready
                                  ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                  : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                              }`}
                            >
                              {ready ? 'Attend Recognition Ceremony' : 'Fulfill 1 Kingdom Request First'}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Main Campaign Tab */}
        {tab === 'main' && (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
            <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-white/10 overflow-y-auto p-4 space-y-1.5">
              {CAMPAIGN_CHAPTERS.filter((ch) =>
                matchesQuery(ch.title, ch.label, ch.summary, KINGDOMS[ch.kingdom].name)
              ).map((ch) => {
                const isDone = progress.completedChapters.includes(ch.index);
                const isCurrent = progress.currentChapterIndex === ch.index;
                const isSelected = selectedIdx === ch.index;
                return (
                  <button
                    key={ch.index}
                    onClick={() => setSelectedIdx(ch.index)}
                    className={`w-full text-left px-3.5 py-2.5 rounded border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-[#1C2232] border-[#D4A359]/55 text-[#F6EFE2]'
                        : 'bg-[#121620] border-transparent hover:bg-[#181D2B] text-[#C8C2B4]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#9E9785]">
                        {ch.label} · {KINGDOMS[ch.kingdom].name}
                      </div>
                      <div className="text-sm font-medium truncate">{ch.title}</div>
                    </div>
                    <div className="shrink-0">
                      {isDone ? (
                        <Check className="w-4 h-4 text-[#5CC9B3]" />
                      ) : isCurrent ? (
                        <Compass className="w-4 h-4 text-[#D4A359]" />
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="md:col-span-7 p-6 overflow-y-auto flex flex-col justify-between gap-6">
              <div>
                <div className="text-xs text-[#D4A359]">
                  {selectedChapter.act} · {KINGDOMS[selectedChapter.kingdom].name}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F5EFE2] mt-1">
                  {selectedChapter.label}: {selectedChapter.title}
                </h3>

                <p className="mt-4 text-sm sm:text-[15px] text-[#D8D2C5] leading-relaxed">
                  {selectedChapter.summary}
                </p>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <div className="text-xs text-[#9E9785] mb-1">Mission Objective</div>
                  <div className="text-sm font-semibold text-[#F4EFE4]">
                    {selectedChapter.objectiveText}
                  </div>
                  <div className="mt-2 text-xs text-[#A8A18F] font-mono-num">
                    Reward: +{selectedChapter.rewardXp} XP
                    {selectedChapter.unlocksDragon ? ' · Unlocks Fermix Dragon Riding' : ''}
                    {selectedChapter.unlocksAetherion ? ' · Unlocks Legendary Sword Aetherion' : ''}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() =>
                    onFastTravelToObjective(
                      selectedChapter.targetPos.x,
                      selectedChapter.targetPos.z,
                      selectedChapter.title
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-sm cursor-pointer whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  Travel to Chapter Location
                </button>

                {selectedChapter.index !== progress.currentChapterIndex && (
                  <button
                    onClick={() => onJumpToChapter(selectedChapter.index)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#181D2B] hover:bg-[#232A3D] border border-white/12 text-sm text-[#EFEAE0] cursor-pointer whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4 text-[#D4A359]" />
                    Set as Active Chapter
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Side Quests Tab */}
        {tab === 'side' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {SIDE_QUESTS.filter((sq) =>
              matchesQuery(sq.title, sq.description, sq.giverName, KINGDOMS[sq.kingdom].name)
            ).map((sq) => {
              const count = progress.sideQuestProgress[sq.id] ?? 0;
              const done = progress.completedSideQuests.includes(sq.id);
              return (
                <div
                  key={sq.id}
                  className="p-5 rounded bg-[#131722] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs text-[#D4A359]">
                      {KINGDOMS[sq.kingdom].name} · Given by {sq.giverName}
                      {sq.category ? ` · ${sq.category.toUpperCase()}` : ''}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F5EFE2] mt-0.5">
                      {sq.title}
                    </h3>
                    <p className="text-sm text-[#C8C3B6] mt-1.5">{sq.description}</p>
                    <div className="mt-2.5 text-xs text-[#A8A18F] font-mono-num">
                      {sq.objectiveText} ({Math.min(count, sq.requiredCount)}/{sq.requiredCount}) ·
                      Reward +{sq.rewardXp} XP · +{sq.rewardGold} Gold
                    </div>
                  </div>
                  <div className="shrink-0">
                    {done ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5CC9B3]">
                        <Check className="w-4 h-4" /> Completed
                      </span>
                    ) : (
                      <button
                        onClick={() =>
                          onFastTravelToObjective(sq.targetPos.x, sq.targetPos.z, sq.title)
                        }
                        className="px-4 py-2 rounded bg-[#1D2333] hover:bg-[#283047] border border-[#D4A359]/35 text-xs font-medium text-[#F5E6C8] cursor-pointer whitespace-nowrap"
                      >
                        Travel
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Companion Stories & Assist Perks Tab */}
        {tab === 'companions' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-5">
            {COMPANION_QUESTLINES.filter((cq) =>
              matchesQuery(cq.companionName, cq.companionTitle, cq.assistPerkName)
            ).map((cq) => {
              const completedCount = companionStages[cq.companionId] ?? 0;
              const perkUnlocked = completedCount >= cq.stages.length;
              const trust = Math.min(100, progress.npcTrust?.[cq.companionId] ?? 15);
              return (
                <div
                  key={cq.id}
                  className="p-5 rounded-md bg-[#131722] border border-white/10 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" style={{ color: cq.themeColor }} />
                        <h3 className="font-display text-lg font-bold text-[#F5EFE2]">
                          {cq.companionName}
                        </h3>
                        <span className="text-xs text-[#A8A18F]">· {cq.companionTitle}</span>
                      </div>
                      <div className="text-xs mt-1">
                        <span className={perkUnlocked ? 'text-[#5CC9B3] font-semibold' : 'text-[#9E9785]'}>
                          {perkUnlocked ? 'ACTIVE PERK: ' : 'Final Bond Perk: '}
                          {cq.assistPerkName}
                        </span>
                        <span className="text-[#BDB6A4]"> — {cq.assistPerkDesc}</span>
                      </div>
                    </div>
                    <div className="text-right font-mono-num text-xs">
                      <div className="text-[#F5D69B]">
                        Story Arc: {completedCount}/{cq.stages.length}
                      </div>
                      <div className="text-[#9E9785]">Trust: {trust}/100</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {cq.stages.map((st) => {
                      const isDone = completedCount >= st.stage;
                      const isCurrent = completedCount + 1 === st.stage;
                      return (
                        <div
                          key={st.stage}
                          className={`p-3.5 rounded border flex flex-col justify-between gap-3 ${
                            isDone
                              ? 'bg-[#132124] border-[#5CC9B3]/40'
                              : isCurrent
                              ? 'bg-[#191E2D] border-[#D4A359]/50'
                              : 'bg-[#10131C] border-white/8 opacity-65'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold" style={{ color: cq.themeColor }}>
                                Stage {st.stage} · {KINGDOMS[st.kingdom].name}
                              </span>
                              {isDone && (
                                <span className="text-[#5CC9B3] flex items-center gap-1 font-semibold">
                                  <Check className="w-3.5 h-3.5" /> Done
                                </span>
                              )}
                            </div>
                            <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                              {st.title}
                            </div>
                            <p className="text-xs text-[#C2BCB0] mt-1 leading-relaxed">{st.summary}</p>
                            {(isDone || isCurrent) && (
                              <p className="text-[11px] italic text-[#E6D3A8] mt-2">
                                {st.dialogueQuote}
                              </p>
                            )}
                            <div className="text-[11px] font-mono-num text-[#9E9785] mt-2">
                              +{st.rewardXp} XP · +{st.rewardGold} Gold
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                onFastTravelToObjective(st.targetPos.x, st.targetPos.z, st.title)
                              }
                              className="flex-1 py-1.5 px-2.5 rounded bg-[#1B2233] hover:bg-[#27314A] border border-white/12 text-[11px] text-[#E8E2D4] cursor-pointer"
                            >
                              Travel
                            </button>
                            {isCurrent && onAdvanceCompanionStage && (
                              <button
                                onClick={() => onAdvanceCompanionStage(cq.companionId)}
                                className="flex-1 py-1.5 px-2.5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-[11px] cursor-pointer"
                              >
                                Complete Bond
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Expansion XII — Campfire & Exploration Bond Moments (All 6 Companions) */}
            <div className="p-5 rounded-md bg-[#141926] border border-[#D4A359]/35 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#F59E0B]" />
                    Campfire &amp; Quiet Bond Moments ({completedCamps.length}/{CAMP_INTERACTIONS.length})
                  </h3>
                  <p className="text-xs text-[#A8A18F] mt-0.5">
                    Share quiet moments beside the hearth with all six companions to deepen trust, learn personal stories, and strengthen your bond.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {CAMP_INTERACTIONS.map((camp) => {
                  const done = completedCamps.includes(camp.id);
                  return (
                    <div
                      key={camp.id}
                      className={`p-3.5 rounded border flex flex-col justify-between gap-2.5 ${
                        done
                          ? 'bg-[#132024] border-[#5CC9B3]/45'
                          : 'bg-[#0E1119] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-[#D4A359]">{camp.companionName}</span>
                          <span className={done ? 'text-[#5CC9B3] font-semibold' : 'text-[#8E8878]'}>
                            {done ? 'Shared' : 'Available'}
                          </span>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-0.5">
                          {camp.title}
                        </div>
                        <p className="text-[11px] italic text-[#E6D3A8] mt-1.5 leading-relaxed">
                          {camp.quote}
                        </p>
                        <div className="text-[10px] font-mono-num text-[#9E9785] mt-1.5">
                          +15 Trust · +{camp.rewardXp} XP
                          {camp.rewardBondXp ? ` · +${camp.rewardBondXp} Dragon Bond` : ''}
                        </div>
                      </div>
                      <button
                        disabled={done || !onCampInteraction}
                        onClick={() => onCampInteraction?.(camp.id)}
                        className={`w-full py-1.5 rounded text-xs font-semibold ${
                          done
                            ? 'bg-[#152627] text-[#5CC9B3] cursor-default'
                            : 'bg-[#2B1F14] hover:bg-[#3E2D1D] border border-[#D4A359]/55 text-[#FDE68A] cursor-pointer'
                        }`}
                      >
                        {done ? 'Memory Recorded' : 'Share Campfire Moment'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Five-Kingdom Regional Mastery Tab */}
        {tab === 'mastery' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            <div className="p-4 rounded bg-[#141926] border border-[#D4A359]/35 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-[#F5EFE2]">
                  Regional Mastery of the Five Kingdoms
                </h3>
                <p className="text-xs text-[#B8B2A2] mt-0.5">
                  Reach 60% Regional Mastery in any kingdom by exploring landmarks, awakening Sacred
                  Flames, harmonizing Covenant Sanctuaries, and clearing trials to claim exclusive
                  Titles, Wardrobe Cosmetics, Gold, and Aether Shards.
                </p>
              </div>
              <div className="font-mono-num text-sm font-bold text-[#F5B942]">
                {claimedMastery.length} / 5 Claimed
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {KINGDOM_LIST.map((k) => {
                const stats = computeKingdomMastery(k.id);
                const reward = KINGDOM_MASTERY_REWARDS.find((r) => r.kingdom === k.id)!;
                const claimed = claimedMastery.includes(k.id);
                return (
                  <div
                    key={k.id}
                    className={`p-5 rounded border flex flex-col justify-between gap-4 ${
                      claimed
                        ? 'bg-[#132022] border-[#5CC9B3]/45'
                        : 'bg-[#131722] border-white/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-semibold" style={{ color: k.accentHex }}>
                            {k.name} · {k.subtitle}
                          </div>
                          <div className="font-display text-base font-bold text-[#F5EFE2] mt-0.5">
                            Title: “{reward.title}”
                          </div>
                        </div>
                        <span className="font-mono-num text-base font-bold text-[#F5D69B]">
                          {stats.pct}%
                        </span>
                      </div>

                      <div className="h-2 w-full rounded bg-[#1D2333] overflow-hidden mt-2.5">
                        <div
                          className="h-full transition-[width] duration-300"
                          style={{ width: `${stats.pct}%`, backgroundColor: k.accentHex }}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-[#C4BEB0] font-mono-num">
                        <div>
                          Landmarks: {stats.discLandmarks}/{stats.totalLandmarks}
                        </div>
                        <div>
                          Secrets: {stats.discSecrets}/{stats.totalSecrets}
                        </div>
                        <div className={stats.flameDone ? 'text-[#5CC9B3]' : 'text-[#8E897B]'}>
                          Sacred Flame: {stats.flameDone ? 'Awakened' : 'Dormant'}
                        </div>
                        <div className={stats.sanctDone ? 'text-[#5CC9B3]' : 'text-[#8E897B]'}>
                          Sanctuary: {stats.sanctDone ? 'Harmonized' : 'Locked'}
                        </div>
                        <div className={stats.trialDone ? 'text-[#5CC9B3]' : 'text-[#8E897B]'}>
                          Kingdom Trial: {stats.trialDone ? 'Cleared' : 'Pending'}
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-white/10 text-xs text-[#B8B2A2]">
                        Reward: <span className="text-[#F5E6C8]">{reward.cosmeticName}</span> · +
                        {reward.rewardGold} Gold · +{reward.rewardShards} Aether Shards
                      </div>
                    </div>

                    <div>
                      {claimed ? (
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5CC9B3]">
                          <Check className="w-4 h-4" /> Kingdom Mastery Claimed
                        </div>
                      ) : (
                        <button
                          disabled={!stats.eligible || !onClaimKingdomMastery}
                          onClick={() => onClaimKingdomMastery?.(k.id)}
                          className={`w-full py-2 px-3 rounded text-xs font-semibold transition-colors ${
                            stats.eligible
                              ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                              : 'bg-[#191E2B] text-[#787266] cursor-not-allowed'
                          }`}
                        >
                          {stats.eligible
                            ? `Claim ${k.name} Mastery Reward`
                            : `Reach 60% Mastery to Claim (${stats.pct}%)`}
                        </button>
                      )}
                    </div>

                    {/* Expansion X — Kingdom Reputation Milestones (Trusted · Honored · Living Legend) */}
                    {(() => {
                      const repScore = computeKingdomReputationScore(progress, k.id);
                      const claimedTier = claimedRepTiers[k.id] ?? 0;
                      const legendTitle = KINGDOM_LEGEND_TITLES[k.id];
                      return (
                        <div className="pt-3 border-t border-white/10 space-y-2">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-[#F5D69B]">
                              Living Reputation · {repScore}/100
                            </span>
                            <span className="text-[#9E9785]">
                              Tier 3 Title: “{legendTitle}”
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            {KINGDOM_REPUTATION_TIERS.map((rt) => {
                              const already = claimedTier >= rt.tier;
                              const eligible = repScore >= rt.requiredScore && !already;
                              return (
                                <button
                                  key={rt.tier}
                                  disabled={!eligible || !onClaimReputation}
                                  onClick={() => onClaimReputation?.(k.id, rt.tier)}
                                  className={`py-1.5 px-2 rounded border text-[10px] font-semibold text-center transition-colors ${
                                    already
                                      ? 'bg-[#132224] border-[#5CC9B3]/40 text-[#5CC9B3] cursor-default'
                                      : eligible
                                      ? 'bg-[#D4A359] hover:bg-[#E4B872] border-[#D4A359] text-[#0B0D12] cursor-pointer'
                                      : 'bg-[#0E1119] border-white/8 text-[#7B766A] cursor-not-allowed'
                                  }`}
                                >
                                  <div>{rt.label}</div>
                                  <div className="font-mono-num text-[9px] opacity-85">
                                    {already ? 'Claimed' : eligible ? `Claim +${rt.rewardGold}g` : `${rt.requiredScore} pts`}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Discoveries, Forgotten Realms, Secret Dungeons & Rare Wildlife Tab */}
        {tab === 'discoveries' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {/* Four Forgotten Realms */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Crown className="w-4 h-4 text-[#F5B942]" />
                The Forgotten Realms ({discoveredRealms.length}/{FORGOTTEN_REALMS.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {FORGOTTEN_REALMS.filter((r) =>
                  matchesQuery(r.name, r.subtitle, r.description, KINGDOMS[r.kingdom].name)
                ).map((realm) => {
                  const found = discoveredRealms.includes(realm.id);
                  return (
                    <div
                      key={realm.id}
                      className={`p-4 rounded border flex flex-col justify-between gap-3 ${
                        found
                          ? 'bg-[#171B29] border-[#D4A359]/45'
                          : 'bg-[#121520] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span style={{ color: realm.accentHex }}>
                            {KINGDOMS[realm.kingdom].name} · {realm.subtitle}
                          </span>
                          <span className={found ? 'text-[#5CC9B3]' : 'text-[#9E9785]'}>
                            {found
                              ? 'Discovered'
                              : realm.requiresFlight
                              ? 'Requires Dragon Flight'
                              : 'Uncharted Frontier'}
                          </span>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                          {realm.name}
                        </div>
                        <p className="text-xs text-[#C2BCB0] mt-1.5 leading-relaxed">
                          {found ? realm.loreEntry : realm.description}
                        </p>
                      </div>
                      <button
                        onClick={() => onFastTravelToObjective(realm.pos.x, realm.pos.z, realm.name)}
                        className="self-start px-3 py-1.5 rounded bg-[#221E18] hover:bg-[#312A20] border border-[#D4A359]/45 text-xs text-[#F5E6C8] cursor-pointer"
                      >
                        {found ? 'Fast Travel' : 'Travel Toward Frontier'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Three Secret Dungeons */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <KeyRound className="w-4 h-4 text-[#F0ABFC]" />
                Secret Rune-Vault Dungeons ({completedDungeons.length}/{SECRET_DUNGEONS.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {SECRET_DUNGEONS.filter((d) =>
                  matchesQuery(d.name, d.description, KINGDOMS[d.kingdom].name)
                ).map((dg) => {
                  const cleared = completedDungeons.includes(dg.id);
                  return (
                    <div
                      key={dg.id}
                      className={`p-4 rounded border flex flex-col justify-between gap-3 ${
                        cleared
                          ? 'bg-[#142224] border-[#5EEAD4]/40'
                          : 'bg-[#171322] border-[#E879F9]/30'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#F0ABFC]">{KINGDOMS[dg.kingdom].name}</span>
                          <span className={cleared ? 'text-[#5EEAD4]' : 'text-[#C084FC]'}>
                            {cleared ? 'Vault Cleared' : '3-Rune Puzzle'}
                          </span>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                          {dg.name}
                        </div>
                        <p className="text-xs text-[#C2BCB0] mt-1.5 leading-relaxed">
                          {cleared ? dg.loreScroll : dg.description}
                        </p>
                        <div className="text-[11px] font-mono-num text-[#9E9785] mt-2">
                          +{dg.rewardXp} XP · +{dg.rewardGold} Gold · +{dg.rewardShards} Shards ·
                          Forge Recipe
                        </div>
                      </div>
                      <button
                        onClick={() => onFastTravelToObjective(dg.pos.x, dg.pos.z, dg.name)}
                        className="self-start px-3 py-1.5 rounded bg-[#221A30] hover:bg-[#312445] border border-[#E879F9]/40 text-xs text-[#F5D0FE] cursor-pointer"
                      >
                        Travel to Vault
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Expansion X + XI — Ten Hidden Chambers & Dragon Perches */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Compass className="w-4 h-4 text-[#F5B942]" />
                Hidden Chambers &amp; Dragon Perches ({discoveredChambers.length}/{ALL_HIDDEN_CHAMBERS.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {ALL_HIDDEN_CHAMBERS.filter((ch) =>
                  matchesQuery(ch.name, ch.clue, ch.loreEntry, KINGDOMS[ch.kingdom].name)
                ).map((ch) => {
                  const found = discoveredChambers.includes(ch.id);
                  return (
                    <div
                      key={ch.id}
                      className={`p-4 rounded border flex flex-col justify-between gap-3 ${
                        found
                          ? 'bg-[#151D26] border-[#F5B942]/45'
                          : 'bg-[#121620] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] gap-2">
                          <span style={{ color: KINGDOMS[ch.kingdom].accentHex }}>
                            {KINGDOMS[ch.kingdom].name}
                          </span>
                          <span className={found ? 'text-[#5CC9B3]' : 'text-[#8E8878]'}>
                            {found ? 'Discovered' : ch.requiresFlight ? 'Sky Perch' : 'Hidden Chamber'}
                          </span>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                          {found ? ch.name : 'Uncharted Chamber'}
                        </div>
                        <p className="text-xs text-[#C2BCB0] mt-1 leading-relaxed">
                          {found ? ch.loreEntry : `Clue: ${ch.clue}`}
                        </p>
                        <div className="text-[11px] font-mono-num text-[#9E9785] mt-2">
                          +{ch.rewardXp} XP · +{ch.rewardGold} Gold · +{ch.rewardShards} Shards
                        </div>
                      </div>
                      {found && (
                        <button
                          onClick={() => onFastTravelToObjective(ch.pos.x, ch.pos.z, ch.name)}
                          className="self-start px-3 py-1.5 rounded bg-[#1D2433] hover:bg-[#273145] border border-[#F5B942]/40 text-xs text-[#F5E6C8] cursor-pointer"
                        >
                          Fast Travel
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Expansion XI — Floating Sky Monoliths */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Wind className="w-4 h-4 text-[#38BDF8]" />
                Floating Sky Monoliths ({discoveredSkyMonoliths.length}/{SKY_MONOLITHS.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SKY_MONOLITHS.filter((sm) =>
                  matchesQuery(sm.name, sm.clue, sm.loreEntry, KINGDOMS[sm.kingdom].name)
                ).map((sm) => {
                  const found = discoveredSkyMonoliths.includes(sm.id);
                  return (
                    <div
                      key={sm.id}
                      className={`p-4 rounded border flex flex-col justify-between gap-3 ${
                        found
                          ? 'bg-[#121D29] border-[#38BDF8]/50'
                          : 'bg-[#111520] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span style={{ color: sm.accentHex }}>
                            {KINGDOMS[sm.kingdom].name} · Alt {sm.altitude}m
                          </span>
                          <span className={found ? 'text-[#5EEAD4]' : 'text-[#8E8878]'}>
                            {found ? 'Harmonized in Flight' : 'Aerial Discovery'}
                          </span>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                          {found ? sm.name : 'Uncharted Sky Monolith'}
                        </div>
                        <p className="text-xs text-[#C2BCB0] mt-1 leading-relaxed">
                          {found ? sm.loreEntry : `Clue: ${sm.clue}`}
                        </p>
                        <div className="text-[11px] font-mono-num text-[#9E9785] mt-2">
                          +{sm.rewardXp} XP · +{sm.rewardGold} Gold · +{sm.rewardShards} Shards
                        </div>
                      </div>
                      <button
                        onClick={() => onFastTravelToObjective(sm.pos.x, sm.pos.z, sm.name)}
                        className="self-start px-3 py-1.5 rounded bg-[#142536] hover:bg-[#1D354D] border border-[#38BDF8]/40 text-xs text-[#E0F2FE] cursor-pointer"
                      >
                        {found ? 'Travel Beneath Spire' : 'Travel Toward Spire'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Expansion XII — Floating Sky Chambers & High-Altitude Sky Currents */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-[#FDE047]" />
                Floating Sky Chambers ({discoveredSkyChambers.length}/{FLOATING_SKY_CHAMBERS.length}) &amp; Sky Currents ({discoveredSkyRoutes.length}/{SKY_CURRENTS_AND_ROUTES.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                {FLOATING_SKY_CHAMBERS.map((sc) => {
                  const found = discoveredSkyChambers.includes(sc.id);
                  return (
                    <div
                      key={sc.id}
                      className={`p-4 rounded border flex flex-col justify-between gap-2.5 ${
                        found
                          ? 'bg-[#171C2B] border-[#FDE047]/50'
                          : 'bg-[#111520] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span style={{ color: sc.accentHex }}>
                            {KINGDOMS[sc.kingdom].name} · Alt {sc.altitude}m
                          </span>
                          <span className={found ? 'text-[#5EEAD4]' : 'text-[#8E8878]'}>
                            {found ? 'Harmonized' : 'Requires High Flight'}
                          </span>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                          {found ? sc.name : 'Uncharted Floating Chamber'}
                        </div>
                        <p className="text-xs text-[#C2BCB0] mt-1 leading-relaxed">
                          {found ? sc.loreEntry : `Clue: ${sc.clue}`}
                        </p>
                        <div className="text-[10px] font-mono-num text-[#F5D69B] mt-1.5">
                          +{sc.rewardEssence} Covenant Essence · +{sc.rewardGold}g · +{sc.rewardXp} XP
                        </div>
                      </div>
                      <button
                        onClick={() => onFastTravelToObjective(sc.pos.x, sc.pos.z, sc.name)}
                        className="self-start px-3 py-1.5 rounded bg-[#1B2235] hover:bg-[#26304B] border border-[#F5B942]/40 text-xs text-[#FEF3C7] cursor-pointer"
                      >
                        Travel Beneath Chamber
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {SKY_CURRENTS_AND_ROUTES.map((rt) => {
                  const found = discoveredSkyRoutes.includes(rt.id);
                  return (
                    <div
                      key={rt.id}
                      className={`p-3 rounded border text-xs ${
                        found
                          ? 'bg-[#11202B] border-[#38BDF8]/50'
                          : 'bg-[#0E1119] border-white/8 opacity-75'
                      }`}
                    >
                      <div className="font-semibold text-[#E0F2FE] truncate">{rt.name}</div>
                      <div className="text-[10px] font-mono-num mt-0.5" style={{ color: rt.accentHex }}>
                        {rt.kind === 'storm_shear' ? 'Storm Shear' : 'Tailwind'} · {rt.altitude}m
                      </div>
                      <div className="text-[10px] text-[#9E9785] mt-1">
                        {found ? 'Route Charted' : `Fly above ${KINGDOMS[rt.kingdom].name}`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Expansion XII — Legendary Enemy Evolution Bestiary (5 Elite Archetypes) */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Trophy className="w-4 h-4 text-[#F97316]" />
                Legendary Enemy Bestiary ({Object.keys(progress.defeatedLegendaryEnemies ?? {}).length}/
                {LEGENDARY_ENEMY_CODEX.length} Vanquished)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {LEGENDARY_ENEMY_CODEX.map((le) => {
                  const seen = (progress.encounteredLegendaryEnemies ?? []).includes(le.id);
                  const kills = progress.defeatedLegendaryEnemies?.[le.id] ?? 0;
                  return (
                    <div
                      key={le.id}
                      className={`p-4 rounded border space-y-1.5 ${
                        kills > 0
                          ? 'bg-[#191622] border-[#F97316]/50'
                          : seen
                          ? 'bg-[#141722] border-white/15'
                          : 'bg-[#10131C] border-white/8 opacity-80'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span style={{ color: le.accentHex }} className="font-semibold">
                          {le.title}
                        </span>
                        <span className="font-mono-num text-[#F5D69B]">
                          {kills > 0 ? `${kills} Defeated` : seen ? 'Encountered' : 'Unseen'}
                        </span>
                      </div>
                      <div className="font-display text-sm font-bold text-[#F5EFE2]">{le.name}</div>
                      <p className="text-xs text-[#C2BCB0] leading-snug">{le.personality}</p>
                      <div className="pt-1.5 border-t border-white/8 text-[11px] space-y-0.5">
                        <div className="text-[#5CC9B3]">
                          <span className="font-semibold">Weakness:</span> {le.weakness}
                        </div>
                        <div className="text-[#FCA5A5]">
                          <span className="font-semibold">Signature:</span> {le.signatureAttack}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Expansion XI — Five Kingdoms Exploration Challenges */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-[#FDE047]" />
                Five Kingdoms Exploration Challenges ({completedKingdomChallenges.length}/{KINGDOM_EXPLORATION_CHALLENGES.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {KINGDOM_EXPLORATION_CHALLENGES.map((kc) => {
                  const st = kc.check(progress);
                  const claimed = completedKingdomChallenges.includes(kc.id);
                  const kInfo = KINGDOMS[kc.kingdom];
                  return (
                    <div
                      key={kc.id}
                      className={`p-4 rounded border flex flex-col justify-between gap-3 ${
                        claimed
                          ? 'bg-[#132122] border-[#5CC9B3]/45'
                          : st.completed
                          ? 'bg-[#211A12] border-[#F5B942]/60'
                          : 'bg-[#121620] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                          <span className="font-mono-num text-[#F5D69B]">
                            {st.current}/{st.target}
                          </span>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                          {kc.title}
                        </div>
                        <p className="text-xs text-[#B6B0A0] mt-1 leading-relaxed">{kc.description}</p>
                        <div className="text-[11px] font-mono-num text-[#5CC9B3] mt-2">
                          +{kc.rewardGold}g · +{kc.rewardShards} Shards · +{kc.rewardEternalEmbers} Eternal Ember{kc.rewardEternalEmbers > 1 ? 's' : ''}
                        </div>
                      </div>
                      <button
                        disabled={claimed || !st.completed || !onClaimKingdomChallenge}
                        onClick={() => onClaimKingdomChallenge?.(kc.id)}
                        className={`w-full py-1.5 rounded text-xs font-semibold ${
                          claimed
                            ? 'bg-[#142525] text-[#5CC9B3] cursor-default'
                            : st.completed
                            ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                            : 'bg-[#171B26] text-[#6E695E] cursor-not-allowed'
                        }`}
                      >
                        {claimed ? 'Challenge Claimed' : st.completed ? 'Claim Kingdom Reward' : 'In Progress'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-[#5EEAD4]" />
                Hidden Secret Locations ({discoveredSecrets.length}/{SECRET_DISCOVERIES.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SECRET_DISCOVERIES.filter((sec) =>
                  matchesQuery(sec.name, sec.clue, KINGDOMS[sec.kingdom].name)
                ).map((sec) => {
                  const found = discoveredSecrets.includes(sec.id);
                  return (
                    <div
                      key={sec.id}
                      className={`p-4 rounded border flex flex-col justify-between gap-3 ${
                        found
                          ? 'bg-[#131C24] border-[#5EEAD4]/40'
                          : 'bg-[#121620] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span style={{ color: KINGDOMS[sec.kingdom].accentHex }}>
                            {KINGDOMS[sec.kingdom].name}
                          </span>
                          <span className={found ? 'text-[#5EEAD4]' : 'text-[#8E8878]'}>
                            {found
                              ? 'Discovered'
                              : sec.requiresDive
                              ? 'Deep-Dive Secret'
                              : sec.requiresSky
                              ? 'High-Altitude Secret'
                              : 'Hidden Site'}
                          </span>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                          {found ? sec.name : 'Uncharted Secret Site'}
                        </div>
                        <p className="text-xs text-[#C2BCB0] mt-1.5 leading-relaxed">
                          {found ? sec.loreEntry : `Clue: ${sec.clue}`}
                        </p>
                      </div>
                      {found && (
                        <button
                          onClick={() => onFastTravelToObjective(sec.pos.x, sec.pos.z, sec.name)}
                          className="self-start px-3 py-1.5 rounded bg-[#142B2D] border border-[#5EEAD4]/40 text-xs text-[#CCFBF1] cursor-pointer"
                        >
                          Fast Travel
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Feather className="w-4 h-4 text-[#F5B942]" />
                Rare Wildlife Field Notes ({observedWildlife.length}/{allWildlife.length} Observed ·{' '}
                {photographedWildlife.length}/{allWildlife.length} Photographed)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {allWildlife
                  .filter((rw) => matchesQuery(rw.name, rw.notes, KINGDOMS[rw.kingdom].name))
                  .map((rw) => {
                    const seen = observedWildlife.includes(rw.id);
                    const snapped = photographedWildlife.includes(rw.id);
                    return (
                      <div
                        key={rw.id}
                        className={`p-4 rounded border ${
                          seen || snapped
                            ? 'bg-[#151A25] border-[#D4A359]/35'
                            : 'bg-[#11141E] border-white/8 opacity-80'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] gap-2">
                          <span style={{ color: KINGDOMS[rw.kingdom].accentHex }}>
                            {KINGDOMS[rw.kingdom].name}
                          </span>
                          <div className="flex items-center gap-2">
                            {snapped && (
                              <span className="inline-flex items-center gap-1 text-[#F5B942] font-semibold">
                                <Camera className="w-3 h-3" /> Photographed
                              </span>
                            )}
                            <span className={seen ? 'text-[#5CC9B3]' : 'text-[#8E8878]'}>
                              {seen ? 'Observed' : 'Unobserved'}
                            </span>
                          </div>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                          {seen || snapped ? rw.name : 'Rare Regional Creature'}
                        </div>
                        <p className="text-xs text-[#B6B0A0] mt-1 leading-relaxed">
                          {seen || snapped
                            ? rw.notes
                            : `Explore ${KINGDOMS[rw.kingdom].name} quietly or open Photo Mode (P) nearby to photograph this species.`}
                        </p>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 text-xs text-[#A8A18F] font-mono-num">
              Discovered Landmarks: {progress.discoveredLandmarks.length}/{LANDMARKS.length} ·
              Underwater Discoveries: {(progress.underwaterDiscoveries ?? []).length}
            </div>
          </div>
        )}

        {/* Dragons, Sanctuaries & Bonds Tab */}
        {tab === 'board' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {/* Fermix Dragon Bond Summary */}
            <div className="p-5 rounded-md bg-[#141926] border border-[#D4A359]/40">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-[#D4A359] flex items-center gap-1.5">
                    <Flame className="w-4 h-4" />
                    Dragon Bond Level {dragonBond.level} · {dragonBond.title}
                  </div>
                  <div className="text-xs text-[#C8C3B6] mt-1">
                    Active Perk: <span className="text-[#F5EFE2] font-semibold">{dragonBond.perkSummary}</span>
                  </div>
                </div>
                <div className="text-right font-mono-num text-xs text-[#B6B0A0]">
                  <div>Flight Logged: {Math.round(progress.totalFlightDistance ?? 0)}m</div>
                  <div>Aerial Victories: {progress.aerialKills ?? 0}</div>
                </div>
              </div>
              <div className="mt-3 h-2 w-full rounded bg-[#1E2433] overflow-hidden">
                <div
                  className="h-full bg-[#D4A359]"
                  style={{
                    width: `${Math.min(100, (dragonBond.currentXp / dragonBond.nextLevelXp) * 100)}%`,
                  }}
                />
              </div>
              <div className="mt-2.5 pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#F5B942] font-semibold">
                  Dragon Mastery {dragonMastery.isMasteryUnlocked ? `Tier ${dragonMastery.tierRoman}` : '(Post-Lv. 10)'}
                </span>
                <span className="text-[#BDB6A4]">{dragonMastery.perkLabel}</span>
              </div>
            </div>

            {/* Sky-Ring Flight Trials */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Wind className="w-4 h-4 text-[#7DD3FC]" />
                Sky-Ring Dragon Flight Trials
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {COURSE_CATALOG.map((c) => {
                  const rec = progress.flightCourseRecords?.[c.id];
                  return (
                    <div
                      key={c.id}
                      className="p-4 rounded bg-[#131722] border border-white/10 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#7DD3FC] font-medium">{c.difficulty}</span>
                          <span className="text-[#9E9785] font-mono-num">Gold ≤ {c.goldTarget}</span>
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                          {c.name}
                        </div>
                        {rec ? (
                          <div className="mt-2 flex items-center gap-2 text-xs font-mono-num">
                            <Award
                              className={`w-4 h-4 ${
                                rec.medal === 'gold'
                                  ? 'text-[#F5B942]'
                                  : rec.medal === 'silver'
                                  ? 'text-[#CBD5E1]'
                                  : 'text-[#CD7F32]'
                              }`}
                            />
                            <span className="text-[#F5E6C8] uppercase font-bold">{rec.medal}</span>
                            <span className="text-[#A8A18F]">
                              {rec.bestTime}s · {rec.bestScore} pts
                            </span>
                          </div>
                        ) : (
                          <div className="mt-2 text-xs text-[#8E897B]">Not yet flown</div>
                        )}
                      </div>
                      <button
                        onClick={() => onFastTravelToObjective(c.x, c.z, c.name)}
                        className="w-full py-1.5 rounded bg-[#1B2233] hover:bg-[#252E44] border border-[#7DD3FC]/35 text-xs text-[#DCF2FC] cursor-pointer"
                      >
                        Fly to Course
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Five Ancient Covenant Sanctuaries */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-[#C084FC]" />
                Five Ancient Covenant Sanctuaries ({progress.completedSanctuaries.length}/5)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COVENANT_SANCTUARIES.map((s) => {
                  const done = progress.completedSanctuaries.includes(s.kingdom);
                  return (
                    <div
                      key={s.id}
                      className="p-4 rounded bg-[#131722] border border-white/10 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] text-[#C084FC]">
                          {KINGDOMS[s.kingdom].name} · {done ? 'Harmonized' : 'Awaiting Aetherion'}
                        </div>
                        <div className="text-sm font-semibold text-[#F5EFE2] mt-0.5">{s.name}</div>
                        <p className="text-xs text-[#B6B0A0] mt-1 leading-relaxed">
                          {done ? `"${s.covenantRevelation}"` : s.puzzleHint}
                        </p>
                      </div>
                      <button
                        onClick={() => onFastTravelToObjective(s.pos.x, s.pos.z, s.name)}
                        className="px-3 py-1.5 rounded bg-[#1B1829] hover:bg-[#28223C] border border-[#C084FC]/35 text-xs text-[#E9D5FF] cursor-pointer shrink-0"
                      >
                        Travel
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Companion & Ally Trust */}
            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <Heart className="w-4 h-4 text-[#F5B942]" />
                Companion &amp; Kingdom Ally Trust
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ALLY_LIST.map((ally) => {
                  const trust = Math.min(100, progress.npcTrust?.[ally.id] ?? 10);
                  return (
                    <div
                      key={ally.id}
                      className="p-3.5 rounded bg-[#131722] border border-white/10"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="text-sm font-semibold text-[#F5EFE2]">{ally.name}</div>
                        <span className="font-mono-num text-xs text-[#F5D69B]">{trust}/100</span>
                      </div>
                      <div className="text-[11px] text-[#9E9785] mb-2">{ally.role}</div>
                      <div className="h-1.5 w-full rounded bg-[#1E2433] overflow-hidden">
                        <div
                          className="h-full bg-[#D4A359] transition-[width] duration-300"
                          style={{ width: `${trust}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Achievements Tab */}
        {tab === 'achievements' && (
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {allAchievements
                .filter((ach) => matchesQuery(ach.title, ach.description, ach.category))
                .map((ach) => {
                  const earned = unlockedAchievements.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      className={`p-4 rounded border flex items-start justify-between gap-3 ${
                        earned
                          ? 'bg-[#161C29] border-[#D4A359]/50'
                          : 'bg-[#11141E] border-white/8 opacity-75'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] uppercase tracking-wider text-[#D4A359]">
                          {ach.category}
                        </div>
                        <div className="font-display text-sm font-bold text-[#F5EFE2] mt-0.5 flex items-center gap-1.5">
                          <Trophy
                            className={`w-3.5 h-3.5 shrink-0 ${
                              earned ? 'text-[#F5B942]' : 'text-[#666055]'
                            }`}
                          />
                          <span>{ach.title}</span>
                        </div>
                        <p className="text-xs text-[#B8B2A2] mt-1">{ach.description}</p>
                        <div className="text-[11px] font-mono-num text-[#9E9785] mt-1.5">
                          Reward: +{ach.rewardGold} Gold
                          {ach.rewardCosmeticId ? ' · Exclusive Wardrobe Cosmetic' : ''}
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          earned ? 'text-[#5CC9B3]' : 'text-[#6E695E]'
                        }`}
                      >
                        {earned ? 'Earned' : 'Locked'}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Chronicle History & Comprehensive Hero Statistics Tab */}
        {tab === 'history' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {/* Expansion XII — Adventure Journal: The Complete Legend Dashboard */}
            <div className="p-4 sm:p-5 rounded-md bg-[#141825] border border-[#F5B942]/45 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#F5B942]">
                    The Complete Legend · Ascension Mastery Tracker
                  </div>
                  <p className="text-xs text-[#B8B2A2] mt-0.5">
                    Unified chronicle of every campaign chapter, Ancient Covenant trial, Eternal Crucible gauntlet, Ascended dragon bond, sky chamber, settlement, and legendary foe.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono-num text-2xl font-extrabold text-[#FDE047]">
                    {completeLegend.overallPct}%
                  </div>
                  <div className="text-[10px] text-[#9E9785] uppercase tracking-wider">
                    Legend Completion
                  </div>
                </div>
              </div>
              <div className="h-2 w-full rounded bg-[#1E2433] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D4A359] via-[#F59E0B] to-[#5EEAD4]"
                  style={{ width: `${completeLegend.overallPct}%` }}
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono-num">
                {[
                  { label: 'Covenant Trials', done: completeLegend.covenantDone, total: 5 },
                  { label: 'Eternal Crucible', done: completeLegend.crucibleDone, total: 5 },
                  { label: 'Ascended Fermix', done: completeLegend.ascendedAbilities, total: 6 },
                  { label: 'Sky Chambers', done: completeLegend.skyChambersDone, total: 4 },
                  { label: 'Legendary Elites', done: completeLegend.elitesDefeatedTypes, total: 5 },
                  { label: 'Eternal Imprints', done: completeLegend.eternalImprintsCount, total: 2 },
                  { label: 'Festivals', done: completeLegend.festivalsDone, total: 5 },
                  { label: 'Camp Moments', done: completeLegend.campDone, total: 6 },
                ].map((cat) => (
                  <div key={cat.label} className="p-2 rounded bg-[#0E1119] border border-white/8">
                    <div className="text-[#9E9785] truncate">{cat.label}</div>
                    <div className="text-[#F5EFE2] font-bold mt-0.5">
                      {cat.done}/{cat.total}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category Filter Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                Eternal Champion Hero Statistics
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', 'All Records'],
                    ['combat', 'Combat & Mastery'],
                    ['dragon', 'Dragon & Flight'],
                    ['crucible', 'Crucible & Bosses'],
                    ['exploration', 'Exploration & Forging'],
                  ] as const
                ).map(([fid, flabel]) => (
                  <button
                    key={fid}
                    onClick={() => setStatsFilter(fid)}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                      statsFilter === fid
                        ? 'bg-[#D4A359] text-[#0B0D12]'
                        : 'bg-[#151924] text-[#BDB6A4] hover:text-white'
                    }`}
                  >
                    {flabel}
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const crucibleEntries = Object.values(progress.crucibleRecords ?? {});
              const crucibleClears = crucibleEntries.reduce((s, r) => s + (r?.clears ?? 0), 0);
              const sRanks = crucibleEntries.filter((r) => r?.bestRank === 'S').length;
              const maxForgeRank = Math.max(
                0,
                ...Object.values(progress.weaponUpgrades ?? {}),
                ...Object.values(progress.armorUpgrades ?? {})
              );
              const statCards: Array<{
                cat: 'combat' | 'dragon' | 'crucible' | 'exploration';
                label: string;
                value: string | number;
                color: string;
              }> = [
                { cat: 'combat', label: 'Legendary Mastery', value: `Rank ${masteryInfo.rank}`, color: '#FDE047' },
                { cat: 'combat', label: 'Signature Arts Used', value: progress.combatRecords?.signatureMovesUsed ?? 0, color: '#C084FC' },
                { cat: 'combat', label: 'Signature Branches', value: progress.combatRecords?.signatureBranchesLanded ?? 0, color: '#5EEAD4' },
                { cat: 'combat', label: 'Perfect Parries', value: progress.combatRecords?.perfectParries ?? 0, color: '#5CC9B3' },
                { cat: 'combat', label: 'Longest Combo', value: `${progress.combatRecords?.longestCombo ?? 0} Hits`, color: '#F43F5E' },
                { cat: 'dragon', label: 'Dragon Bond Level', value: `Lv ${dragonBond.level}/12`, color: '#F97316' },
                { cat: 'dragon', label: 'Flight Courses Cleared', value: `${(progress.completedFlightCourses ?? []).length}/${COURSE_CATALOG.length}`, color: '#7DD3FC' },
                { cat: 'dragon', label: 'Aerial Wind Rolls', value: progress.combatRecords?.aerialBarrelRolls ?? 0, color: '#38BDF8' },
                { cat: 'dragon', label: 'Longest Single Flight', value: `${Math.round(progress.personalRecords?.longestSingleFlight ?? 0)}m`, color: '#93C5FD' },
                { cat: 'crucible', label: 'Crucible Victories', value: `${crucibleClears} (${sRanks} S)`, color: '#F59E0B' },
                { cat: 'crucible', label: 'Bosses Vanquished', value: progress.defeatedBosses.length, color: '#E06C58' },
                { cat: 'crucible', label: 'Weaknesses Found', value: (progress.discoveredBossWeaknesses ?? []).length, color: '#5EEAD4' },
                { cat: 'crucible', label: 'Arcane Interrupts', value: progress.combatRecords?.arcaneInterrupts ?? 0, color: '#A78BFA' },
                { cat: 'crucible', label: 'Endless Best Wave', value: `Wave ${progress.endlessBestWave ?? 0}`, color: '#5CC9B3' },
                { cat: 'exploration', label: 'Hidden Chambers', value: `${discoveredChambers.length}/${ALL_HIDDEN_CHAMBERS.length}`, color: '#F5B942' },
                { cat: 'exploration', label: 'Sky Monoliths', value: `${discoveredSkyMonoliths.length}/${SKY_MONOLITHS.length}`, color: '#38BDF8' },
                { cat: 'exploration', label: 'Peak Forged Gear', value: `+${maxForgeRank}/10`, color: '#FDE047' },
                { cat: 'exploration', label: 'Eternal Embers', value: progress.eternalEmbers ?? 0, color: '#FB923C' },
                { cat: 'crucible', label: 'Covenant Trials', value: `${Object.keys(progress.covenantTrialRecords ?? {}).length}/${ANCIENT_COVENANT_TRIALS.length}`, color: '#FDE047' },
                { cat: 'crucible', label: 'Eternal Crucible', value: `${Object.keys(progress.eternalCrucibleRecords ?? {}).length}/${ETERNAL_CRUCIBLE_GAUNTLETS.length}`, color: '#F59E0B' },
                { cat: 'dragon', label: 'Sky Chambers / Routes', value: `${discoveredSkyChambers.length}/${FLOATING_SKY_CHAMBERS.length} · ${discoveredSkyRoutes.length}/${SKY_CURRENTS_AND_ROUTES.length}`, color: '#38BDF8' },
                { cat: 'exploration', label: 'Kingdom Festivals', value: `${(progress.celebratedFestivals ?? []).length}/${KINGDOM_FESTIVALS.length}`, color: '#F5B942' },
                { cat: 'exploration', label: 'Covenant Essence', value: progress.covenantEssence ?? 0, color: '#E9D5FF' },
                { cat: 'exploration', label: 'Achievements', value: `${unlockedAchievements.length}/${allAchievements.length}`, color: '#D4A359' },
                { cat: 'exploration', label: 'Play Time / Cycle', value: `${Math.floor(progress.playTimeSeconds / 60)}m · ${(progress.ngPlusCycle ?? 0) > 0 ? `NG+${progress.ngPlusCycle}` : 'NG'}`, color: '#F5EFE2' },
              ];
              const visible = statsFilter === 'all' ? statCards : statCards.filter((s) => s.cat === statsFilter);
              return (
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
                  {visible.map((card) => (
                    <div key={card.label} className="p-3.5 rounded bg-[#131722] border border-white/10">
                      <div className="text-[11px] text-[#9E9785]">{card.label}</div>
                      <div className="font-mono-num text-base sm:text-lg font-bold mt-0.5" style={{ color: card.color }}>
                        {card.value}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

            <div>
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                <History className="w-4 h-4 text-[#D4A359]" />
                Living Legend Chronicle Log
              </h3>
              {historyEntries.length === 0 ? (
                <p className="text-sm text-[#9E9785]">
                  Your deeds across Eldoria—awakening flames, vanquishing tyrants, discovering
                  hidden realms, and conquering Legendary Trials—will be recorded here.
                </p>
              ) : (
                <div className="space-y-2">
                  {[...historyEntries].reverse().map((entry) => (
                    <div
                      key={entry.id}
                      className="px-4 py-2.5 rounded bg-[#131722] border border-white/8 text-xs sm:text-sm text-[#E2DCD0] flex items-center justify-between gap-3"
                    >
                      <span>{entry.text}</span>
                      <span className="font-mono-num text-[11px] text-[#8E897B] shrink-0">
                        {entry.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Expansion XIII: Eternal Frontier, Living World & Companion Expeditions Tab */}
        {tab === 'frontier' && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Unified Eternal World Summary Banner */}
            <div className="p-4 rounded bg-[#121726] border border-[#5EEAD4]/35 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#5EEAD4]">
                  The Eternal World Chronicle · {eternalSummary.overallPct}% Mastered
                </div>
                <div className="text-xs text-[#C8C2B4] mt-1 font-mono-num">
                  {eternalSummary.frontierDone}/{ETERNAL_FRONTIER_ZONES.length} Frontier Zones ·{' '}
                  {eternalSummary.mechanismsDone}/12 Mechanisms · {eternalSummary.treasuresDone}/{HIDDEN_TREASURE_ROUTES.length} Treasures ·{' '}
                  {eternalSummary.contractsDone}/{LIVING_WORLD_CONTRACTS.length} Living Contracts ·{' '}
                  {eternalSummary.expeditionsDone}/{COMPANION_EXPEDITIONS.length} Expeditions
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {onOpenCamp && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenCamp();
                    }}
                    className="px-3 py-1.5 rounded bg-[#1B2233] hover:bg-[#252F47] border border-[#D4A359]/40 text-xs font-semibold text-[#F5D69B] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Tent className="w-3.5 h-3.5" /> Adventurer’s Haven
                  </button>
                )}
                {onOpenFestival && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenFestival();
                    }}
                    className="px-3 py-1.5 rounded bg-[#261D12] hover:bg-[#342718] border border-[#F5B942]/45 text-xs font-semibold text-[#FDE047] flex items-center gap-1.5 cursor-pointer"
                  >
                    <PartyPopper className="w-3.5 h-3.5" /> Grand Festivals ({progress.festivalTokens ?? 0} Tokens)
                  </button>
                )}
              </div>
            </div>

            {/* 1. Eternal Frontier Exploration Zones */}
            <section className="space-y-3">
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#5EEAD4]" /> Eternal Frontier — 6 Uncharted Zones
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {ETERNAL_FRONTIER_ZONES.filter((z) =>
                  matchesQuery(z.name, z.subtitle, z.description, z.loreEntry, KINGDOMS[z.kingdom].name)
                ).map((zone) => {
                  const found = discoveredFrontierZones.includes(zone.id);
                  const mechCount = zone.mechanisms.filter((m) => activatedFrontierMechs.includes(m.id)).length;
                  const resonant = covenantClears >= zone.requiredCovenantClearsForResonance;
                  return (
                    <div
                      key={zone.id}
                      className={`p-3.5 rounded border space-y-2 ${
                        found ? 'bg-[#131926] border-white/15' : 'bg-[#0F131D] border-white/8'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: zone.accentHex }}>
                            {KINGDOMS[zone.kingdom].name} · {zone.atmosphereLabel}
                          </div>
                          <div className="text-sm font-semibold text-[#F5EFE2] mt-0.5">{zone.name}</div>
                          <div className="text-[11px] text-[#9E9785]">{zone.subtitle}</div>
                        </div>
                        <span
                          className={`text-[10px] font-mono-num px-2 py-0.5 rounded shrink-0 ${
                            found ? 'bg-[#152A26] text-[#5EEAD4]' : 'bg-[#191D29] text-[#8E897B]'
                          }`}
                        >
                          {found ? 'Charted' : 'Uncharted'}
                        </span>
                      </div>
                      <p className="text-xs text-[#C8C2B4]">{zone.description}</p>
                      <div className="text-[11px] p-2 rounded bg-[#0B0E16] border border-white/8 text-[#DFD8C8]">
                        <span className="text-[#FDE047] font-semibold">
                          {resonant ? 'Covenant Resonance Active:' : `Requires ${zone.requiredCovenantClearsForResonance} Covenant Clear:`}
                        </span>{' '}
                        {zone.covenantReactionText}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="text-[11px] font-mono-num text-[#D4A359]">
                          Mechanisms: {mechCount}/{zone.mechanisms.length}
                        </span>
                        <button
                          onClick={() => {
                            onFastTravelToObjective(zone.center.x, zone.center.z, zone.name);
                            onClose();
                          }}
                          className="px-2.5 py-1 rounded bg-[#1B2335] hover:bg-[#253048] border border-white/10 text-[11px] text-[#F5EFE2] flex items-center gap-1 cursor-pointer"
                        >
                          <Navigation className="w-3 h-3 text-[#5EEAD4]" /> Travel
                        </button>
                      </div>
                      {found && (
                        <div className="text-[11px] italic text-[#A8A18F] border-t border-white/5 pt-1.5">
                          “{zone.loreEntry}”
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 2. Hidden Treasure Observation Clues & Frontier Challenges */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <section className="space-y-2.5">
                <h3 className="font-display text-sm font-bold text-[#F5D69B] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#F5B942]" /> Hidden Treasure Observation Clues ({discoveredTreasures.length}/{HIDDEN_TREASURE_ROUTES.length})
                </h3>
                <div className="space-y-2">
                  {HIDDEN_TREASURE_ROUTES.filter((t) =>
                    matchesQuery(t.name, t.observationClue, KINGDOMS[t.kingdom].name)
                  ).map((tr) => {
                    const found = discoveredTreasures.includes(tr.id);
                    return (
                      <div key={tr.id} className="p-3 rounded bg-[#121622] border border-white/10 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#F5EFE2]">
                            {tr.name} <span className="text-[#9E9785] font-normal">· {KINGDOMS[tr.kingdom].name}</span>
                          </span>
                          <span className={`text-[10px] font-mono-num ${found ? 'text-[#4ADE80]' : 'text-[#D4A359]'}`}>
                            {found ? 'Recovered' : `+${tr.rewardGold}g · +${tr.rewardEssence}E`}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#C8C2B4]">{tr.observationClue}</p>
                        <div className="text-[10px] text-[#8E897B]">Look for: {tr.visualLandmarkHint}</div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="space-y-2.5">
                <h3 className="font-display text-sm font-bold text-[#5EEAD4] flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#5EEAD4]" /> Frontier Exploration Challenges
                </h3>
                <div className="space-y-2">
                  {FRONTIER_EXPLORATION_CHALLENGES.map((ch) => {
                    const st = ch.check(progress);
                    const claimed = completedExplorationChallenges.includes(ch.id);
                    return (
                      <div key={ch.id} className="p-3 rounded bg-[#121622] border border-white/10 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#F5EFE2]">
                            {ch.title}{' '}
                            <span className="text-[10px] text-[#5EEAD4] font-normal">· {ch.discipline}</span>
                          </div>
                          <div className="text-[11px] text-[#A8A18F] mt-0.5">{ch.description}</div>
                          <div className="text-[10px] font-mono-num text-[#D4A359] mt-1">
                            Progress: {st.current}/{st.target} · +{ch.rewardGold}g +{ch.rewardEssence} Essence
                            {ch.rewardTitle ? ` · Title: ${ch.rewardTitle}` : ''}
                          </div>
                        </div>
                        {claimed ? (
                          <span className="text-[11px] text-[#4ADE80] font-semibold flex items-center gap-1 shrink-0">
                            <Check className="w-3.5 h-3.5" /> Claimed
                          </span>
                        ) : (
                          <button
                            disabled={!st.completed || !onClaimFrontierChallenge}
                            onClick={() => onClaimFrontierChallenge?.(ch.id)}
                            className={`px-3 py-1.5 rounded text-xs font-semibold shrink-0 ${
                              st.completed
                                ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            {st.completed ? 'Claim' : 'Locked'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* 3. Living World Simulation — Settlement Conditions, Patrol Contracts & Caravans */}
            <section className="space-y-3">
              <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F5B942]" /> Living World Simulation — Kingdom Vitality &amp; Patrol Contracts
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                {KINGDOM_LIST.map((k) => {
                  const cond = computeSettlementCondition(progress, k.id);
                  return (
                    <div key={k.id} className="p-3 rounded bg-[#121622] border border-white/10 space-y-1">
                      <div className="text-xs font-semibold text-[#F5EFE2]">{k.name}</div>
                      <div className="text-[11px] font-mono-num text-[#FDE047]">
                        {cond.level} ({cond.score}%)
                      </div>
                      <p className="text-[10px] text-[#A8A18F]">{cond.summary}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {LIVING_WORLD_CONTRACTS.filter((ct) =>
                  matchesQuery(ct.title, ct.description, ct.giverName, KINGDOMS[ct.kingdom].name)
                ).map((ct) => {
                  const done = completedLivingContracts.includes(ct.id);
                  return (
                    <div key={ct.id} className="p-3 rounded bg-[#121622] border border-white/10 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[10px] uppercase tracking-wider text-[#D4A359]">
                            {KINGDOMS[ct.kingdom].name} · {ct.kind} · {ct.giverName}
                          </div>
                          <div className="text-xs font-semibold text-[#F5EFE2] mt-0.5">{ct.title}</div>
                        </div>
                        {done && (
                          <span className="text-[10px] text-[#4ADE80] font-semibold flex items-center gap-1 shrink-0">
                            <Check className="w-3 h-3" /> Completed
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#C8C2B4]">{ct.description}</p>
                      <div className="text-[10px] text-[#5EEAD4]">World Effect: {ct.worldEffectSummary}</div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="text-[10px] font-mono-num text-[#D4A359]">
                          +{ct.rewardXp} XP · +{ct.rewardGold}g · +{ct.rewardTokens} Festival Tokens
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              onFastTravelToObjective(ct.targetPos.x, ct.targetPos.z, ct.title);
                              onClose();
                            }}
                            className="px-2 py-1 rounded bg-[#1A2233] hover:bg-[#243047] border border-white/10 text-[10px] text-[#F5EFE2] cursor-pointer"
                          >
                            Travel
                          </button>
                          {!done && onCompleteLivingContract && (
                            <button
                              onClick={() => onCompleteLivingContract(ct.id)}
                              className="px-2.5 py-1 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[10px] font-semibold text-[#0B0D12] cursor-pointer"
                            >
                              Fulfill Contract
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 3 Traveling Caravans */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {TRAVELING_CARAVANS.map((caravan) => (
                  <div key={caravan.id} className="p-3 rounded bg-[#10141F] border border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-semibold" style={{ color: caravan.accentHex }}>
                          {caravan.name}
                        </div>
                        <div className="text-[10px] text-[#9E9785]">{caravan.role} · {KINGDOMS[caravan.kingdom].name}</div>
                      </div>
                      <button
                        onClick={() => {
                          onFastTravelToObjective(caravan.pos.x, caravan.pos.z, caravan.name);
                          onClose();
                        }}
                        className="px-2 py-1 rounded bg-[#1B2233] hover:bg-[#26314A] text-[10px] text-[#F5EFE2] cursor-pointer"
                      >
                        Visit
                      </button>
                    </div>
                    <p className="text-[11px] text-[#DFD8C8] italic">{caravan.quote}</p>
                    <p className="text-[10px] text-[#FDBA74]">When Fermix lands nearby: {caravan.dragonReaction}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Advanced Companion Expeditions & Live Support Abilities */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#F5B942]" /> Companion Expeditions &amp; Combat Support ({completedExpeditions.length}/{COMPANION_EXPEDITIONS.length})
                </h3>
                {activeExpeditionCompanion && onActivateCompanionExpedition && (
                  <button
                    onClick={() => onActivateCompanionExpedition(null)}
                    className="px-2.5 py-1 rounded bg-[#23191D] hover:bg-[#322228] border border-white/10 text-[11px] text-[#FCA5A5] cursor-pointer"
                  >
                    Dismiss Active Companion ({activeExpeditionCompanion})
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {COMPANION_EXPEDITIONS.filter((ex) =>
                  matchesQuery(ex.companionName, ex.expeditionTitle, ex.requestSummary, ex.abilityName)
                ).map((ex) => {
                  const isDone = completedExpeditions.includes(ex.id);
                  const isAccompanying = activeExpeditionCompanion === ex.companionId;
                  return (
                    <div
                      key={ex.id}
                      className={`p-3.5 rounded border space-y-2 ${
                        isAccompanying
                          ? 'bg-[#182032] border-[#D4A359]'
                          : 'bg-[#121622] border-white/10'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-semibold" style={{ color: ex.accentHex }}>
                            {ex.companionName} · {ex.roleTitle}
                          </div>
                          <div className="text-sm font-semibold text-[#F5EFE2]">{ex.expeditionTitle}</div>
                        </div>
                        {isDone && (
                          <span className="text-[10px] text-[#4ADE80] font-semibold flex items-center gap-1 shrink-0">
                            <Check className="w-3 h-3" /> Complete
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#C8C2B4]">{ex.requestSummary}</p>
                      <div className="p-2 rounded bg-[#0B0E16] border border-white/8 text-[11px]">
                        <span className="font-semibold text-[#5EEAD4]">Support Art — {ex.abilityName}:</span>{' '}
                        <span className="text-[#C8C2B4]">{ex.abilityDescription}</span>
                      </div>
                      {isDone && (
                        <p className="text-[11px] italic text-[#F5D69B]">{ex.scenicDialogue}</p>
                      )}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="text-[10px] font-mono-num text-[#D4A359]">
                          +{ex.rewardXp} XP · +{ex.rewardGold}g{ex.rewardTitle ? ` · Title: ${ex.rewardTitle}` : ''}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {onActivateCompanionExpedition && (
                            <button
                              onClick={() => onActivateCompanionExpedition(isAccompanying ? null : ex.companionId)}
                              className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                                isAccompanying
                                  ? 'bg-[#262016] border border-[#D4A359] text-[#FDE047]'
                                  : 'bg-[#1A2233] hover:bg-[#243047] border border-white/10 text-[#F5EFE2]'
                              }`}
                            >
                              {isAccompanying ? 'Accompanying You' : 'Invite Along'}
                            </button>
                          )}
                          <button
                            onClick={() => {
                              onFastTravelToObjective(ex.targetPos.x, ex.targetPos.z, ex.expeditionTitle);
                              onClose();
                            }}
                            className="px-2 py-1 rounded bg-[#182030] hover:bg-[#222D42] border border-white/10 text-[11px] text-[#DFD8C8] cursor-pointer"
                          >
                            Travel
                          </button>
                          {!isDone && onCompleteCompanionExpedition && (
                            <button
                              onClick={() => onCompleteCompanionExpedition(ex.id)}
                              className="px-2.5 py-1 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[11px] font-semibold text-[#0B0D12] cursor-pointer"
                            >
                              Complete
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
