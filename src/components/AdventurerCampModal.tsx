import React, { useState } from 'react';
import {
  Camera,
  Compass,
  Crown,
  Flame,
  Hammer,
  Heart,
  Landmark,
  MapPin,
  Moon,
  Shield,
  Sparkles,
  Sun,
  Swords,
  Tent,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  CAMP_DECORATIONS,
  CAMP_SITES,
  CAMP_TROPHIES,
  CAMP_UPGRADES,
  COMPANION_EXPEDITIONS,
} from '../game/eternalWorldData';
import {
  CAMP_MEAL_RECIPES,
  CAMP_THEMES,
  CAMP_VISITORS,
  FERMIX_CAMP_MOMENTS,
  INFINITE_EXPEDITION_REGIONS,
  RELIC_CODEX_ARTIFACTS,
} from '../game/infiniteLegendsData';
import {
  ANCIENT_RELIC_CODEX_ARTIFACTS,
  COMPANION_ALLIANCE_PROFILES,
  COMPANION_TACTIC_MODES,
  HALL_OF_MEMORIES_MILESTONES,
} from '../game/eternalCrownData';
import {
  CampLocationId,
  CampThemeId,
  CampUpgradeId,
  CompanionTacticMode,
  PlayerProgress,
} from '../game/types';

interface AdventurerCampModalProps {
  progress: PlayerProgress;
  onClose: () => void;
  onRelocateCamp: (siteId: CampLocationId, travelNow: boolean) => void;
  onRestAtCamp: (advanceTimeFraction: number, label: string) => void;
  onBuyUpgrade: (upgradeId: CampUpgradeId) => void;
  onToggleOrBuyDecor: (decorId: string) => void;
  onToggleTrophy: (trophyId: string) => void;
  onVisitFermixNest: () => void;
  onSelectExpeditionCompanion: (expeditionId: string | null) => void;
  onOpenForge: () => void;
  onOpenJournal: () => void;
  onOpenPhotoMode: () => void;
  // Expansion XIV Camp Activities & Expedition Board
  onSelectCampTheme?: (themeId: CampThemeId) => void;
  onCookCampMeal?: (mealId: string) => void;
  onPerformFermixMoment?: (momentId: string) => void;
  onTriggerCampSparring?: () => void;
  onTravelToInfiniteRegion?: (x: number, z: number, label: string) => void;
  onOpenRelicCodex?: () => void;
  // Expansion XV — Hall of Memories & Eternal Alliance Team
  onToggleHallRelic?: (relicId: string) => void;
  onToggleHallMilestone?: (milestoneId: string) => void;
  onMeditateFermixSanctuary?: () => void;
  onSetCompanionTactic?: (mode: CompanionTacticMode) => void;
  onOpenTrials?: () => void;
}

type CampTab =
  | 'hearth'
  | 'hall'
  | 'alliance'
  | 'expeditions'
  | 'activities'
  | 'sites'
  | 'upgrades'
  | 'decor'
  | 'trophies';

export const AdventurerCampModal: React.FC<AdventurerCampModalProps> = ({
  progress,
  onClose,
  onRelocateCamp,
  onRestAtCamp,
  onBuyUpgrade,
  onToggleOrBuyDecor,
  onToggleTrophy,
  onVisitFermixNest,
  onSelectExpeditionCompanion,
  onOpenForge,
  onOpenJournal,
  onOpenPhotoMode,
  onSelectCampTheme,
  onCookCampMeal,
  onPerformFermixMoment,
  onTriggerCampSparring,
  onTravelToInfiniteRegion,
  onOpenRelicCodex,
  onToggleHallRelic,
  onToggleHallMilestone,
  onMeditateFermixSanctuary,
  onSetCompanionTactic,
  onOpenTrials,
}) => {
  const [tab, setTab] = useState<CampTab>('hearth');
  const [activeVisitorQuote, setActiveVisitorQuote] = useState<string | null>(null);
  const [allianceQuote, setAllianceQuote] = useState<string | null>(null);
  const campState = progress.campState ?? {
    activeLocation: 'camp_aurevian_overlook' as CampLocationId,
    activeTheme: 'default_haven' as CampThemeId,
    unlockedUpgrades: ['camp_sleeping_pavilion'] as CampUpgradeId[],
    unlockedDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
    activeDecorations: ['decor_golden_lanterns', 'decor_briar_banners'],
    displayedTrophies: [],
    hallOfMemoriesRelics: [],
    hallOfMemoriesMilestones: ['milestone_briar_awakening'],
    fermixNestVisits: 0,
    restCount: 0,
    cookingCount: 0,
    unlockedThemes: ['default_haven', 'aurevian_gold'] as CampThemeId[],
  };

  const activeSite =
    CAMP_SITES.find((s) => s.id === campState.activeLocation) ?? CAMP_SITES[0];
  const hasNest = campState.unlockedUpgrades.includes('camp_fermix_nest');
  const hasForge = campState.unlockedUpgrades.includes('camp_field_forge');
  const hasTeaTable = campState.unlockedUpgrades.includes('camp_companion_table');
  const hasHallOfMemories = campState.unlockedUpgrades.includes('camp_hall_of_memories');
  const hasFermixSanctuary = campState.unlockedUpgrades.includes('camp_fermix_sanctuary');
  const hallRelics = campState.hallOfMemoriesRelics ?? [];
  const hallMilestones = campState.hallOfMemoriesMilestones ?? ['milestone_briar_awakening'];
  const allCodexRelics = [...RELIC_CODEX_ARTIFACTS, ...ANCIENT_RELIC_CODEX_ARTIFACTS];
  const restoredCodexRelics = allCodexRelics.filter((r) => progress.relicCodex?.[r.id]?.restored);
  const activeTactic: CompanionTacticMode = progress.companionTacticMode ?? 'balanced';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6">
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-amber-500/35 bg-[#0d0f17] text-stone-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/20 bg-[#141724] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/15 text-amber-300">
              <Tent className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold tracking-wide text-amber-100">
                The Adventurer’s Haven
              </h2>
              <p className="text-xs text-stone-400">
                {activeSite.name} · {progress.inventory.gold} Gold · {progress.inventory.aetherShards} Aether Shards ·{' '}
                {campState.unlockedUpgrades.length}/{CAMP_UPGRADES.length} Facilities
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg border border-stone-700 bg-stone-800/80 p-2 text-stone-300 transition hover:border-amber-400/50 hover:text-amber-200"
            aria-label="Close Adventurer's Haven"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-stone-800 bg-[#10131e] px-4 py-2">
          {(
            [
              { id: 'hearth', label: 'Hearth & Rest', icon: Flame },
              { id: 'hall', label: 'Hall of Memories', icon: Landmark },
              { id: 'alliance', label: 'Eternal Alliance', icon: Shield },
              { id: 'expeditions', label: 'Expeditions (6)', icon: Compass },
              { id: 'activities', label: 'Home Activities', icon: Heart },
              { id: 'sites', label: 'Camp Sites (5)', icon: MapPin },
              { id: 'upgrades', label: `Facilities (${CAMP_UPGRADES.length})`, icon: Hammer },
              { id: 'decor', label: 'Decorations', icon: Sparkles },
              { id: 'trophies', label: 'Trophies & Guests', icon: Trophy },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border border-amber-400/50 bg-amber-500/20 text-amber-200'
                    : 'border border-transparent text-stone-400 hover:bg-stone-800/60 hover:text-stone-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5">
          {tab === 'hearth' && (
            <div className="space-y-5">
              {/* Active Scenic Location Banner */}
              <div className="rounded-xl border border-amber-500/25 bg-[#151826] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      Current Encampment · {activeSite.kingdom.toUpperCase()}
                    </div>
                    <h3 className="mt-0.5 font-serif text-lg font-bold text-stone-100">
                      {activeSite.name}
                    </h3>
                    <p className="mt-1 text-sm text-stone-300">{activeSite.scenery}</p>
                    <p className="mt-1 text-xs text-stone-400">Atmosphere: {activeSite.ambientMood}</p>
                  </div>
                  <button
                    onClick={() => onRelocateCamp(activeSite.id, true)}
                    className="flex items-center gap-1.5 rounded-lg border border-amber-400/45 bg-amber-500/20 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/30"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    Fast Travel to Camp
                  </button>
                </div>
              </div>

              {/* Rest & Advance Time of Day */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-stone-800 bg-[#131622] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-amber-200">
                    <Sun className="h-4 w-4 text-amber-400" />
                    Rest & Restore at the Hearth
                  </div>
                  <p className="mt-1 text-xs text-stone-400">
                    Replenishes 100% Vitality, Stamina, and Aether Magic while advancing Eldoria’s
                    sky for photography or exploration. Total rests: {campState.restCount}.
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onRestAtCamp(0.25, 'Golden Dawn')}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-100 transition hover:bg-amber-500/25"
                    >
                      <Sun className="h-3.5 w-3.5" />
                      Rest Until Next Phase
                    </button>
                    <button
                      onClick={() => onRestAtCamp(0.5, 'Starlit Evening')}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-sky-500/35 bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-100 transition hover:bg-sky-500/25"
                    >
                      <Moon className="h-3.5 w-3.5" />
                      Rest Half-Day (12h)
                    </button>
                  </div>
                </div>

                {/* Fermix Ember Nest Interaction */}
                <div className="rounded-xl border border-orange-500/25 bg-[#17141e] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-orange-200">
                    <Heart className="h-4 w-4 text-orange-400" />
                    Fermix’s Warm Ember Nest
                  </div>
                  <p className="mt-1 text-xs text-stone-400">
                    {hasNest
                      ? 'Fermix curls peacefully in his sun-warmed basalt ring beside your hearth. Spend a quiet moment together to deepen your Eternal Bond (+25 Bond XP).'
                      : 'Build Fermix’s Warm Ember Nest under Facilities to unlock cozy dragon resting moments and +25 Bond XP per camp visit.'}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-xs text-stone-400">
                      Cozy Visits: {campState.fermixNestVisits}
                    </span>
                    {hasNest ? (
                      <button
                        onClick={onVisitFermixNest}
                        className="rounded-lg border border-orange-400/50 bg-orange-500/20 px-3.5 py-2 text-xs font-semibold text-orange-100 transition hover:bg-orange-500/30"
                      >
                        Nuzzle & Warm the Nest (+25 Bond XP)
                      </button>
                    ) : (
                      <button
                        onClick={() => setTab('upgrades')}
                        className="rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs font-semibold text-stone-200 hover:border-amber-400/50"
                      >
                        View Nest Upgrade
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Camp Convenience Stations */}
              <div className="grid gap-3 sm:grid-cols-3">
                <button
                  onClick={onOpenForge}
                  className="flex flex-col items-start rounded-xl border border-stone-800 bg-[#131622] p-3.5 text-left transition hover:border-amber-400/45"
                >
                  <Hammer className="h-4 w-4 text-amber-400" />
                  <span className="mt-2 text-sm font-semibold text-stone-100">
                    {hasForge ? 'Portable Field Forge' : 'Character & Loadouts'}
                  </span>
                  <span className="mt-0.5 text-xs text-stone-400">
                    Manage Horizontal Traits, Imprints & 6 Combat Loadouts.
                  </span>
                </button>
                <button
                  onClick={onOpenJournal}
                  className="flex flex-col items-start rounded-xl border border-stone-800 bg-[#131622] p-3.5 text-left transition hover:border-sky-400/45"
                >
                  <Users className="h-4 w-4 text-sky-400" />
                  <span className="mt-2 text-sm font-semibold text-stone-100">
                    Chronicle & Expeditions
                  </span>
                  <span className="mt-0.5 text-xs text-stone-400">
                    Review Eternal Frontier discoveries & companion journeys.
                  </span>
                </button>
                <button
                  onClick={onOpenPhotoMode}
                  className="flex flex-col items-start rounded-xl border border-stone-800 bg-[#131622] p-3.5 text-left transition hover:border-emerald-400/45"
                >
                  <Camera className="h-4 w-4 text-emerald-400" />
                  <span className="mt-2 text-sm font-semibold text-stone-100">
                    Campfire Memories Photo
                  </span>
                  <span className="mt-0.5 text-xs text-stone-400">
                    Try Campfire Rest &amp; Fermix Nuzzle poses with warm embers.
                  </span>
                </button>
              </div>
              {onOpenRelicCodex && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/25 bg-[#131724] p-3.5">
                  <div>
                    <div className="text-sm font-semibold text-amber-200">
                      Relic Codex &amp; Camp Training Ground
                    </div>
                    <div className="text-xs text-stone-400">
                      Inspect &amp; restore ancient 3D artifacts or spar at your personal training ring.
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {onTriggerCampSparring && (
                      <button
                        onClick={() => {
                          onTriggerCampSparring();
                          onClose();
                        }}
                        className="rounded-lg border border-sky-400/50 bg-sky-500/20 px-3 py-1.5 text-xs font-semibold text-sky-100 hover:bg-sky-500/30"
                      >
                        Practice at Training Ground
                      </button>
                    )}
                    <button
                      onClick={onOpenRelicCodex}
                      className="rounded-lg border border-amber-400/50 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/30"
                    >
                      Open Relic Codex
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'hall' && (
            <div className="space-y-5">
              {/* Hall of Memories Status & Challenge Planning Board */}
              <div className="rounded-xl border border-amber-500/35 bg-[#151927] p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                      Adventurer’s Haven · Hall of Memories &amp; Planning Room
                    </div>
                    <h3 className="font-serif text-lg font-bold text-amber-100 mt-0.5">
                      {hasHallOfMemories
                        ? 'Hall of Memories Sanctuary (Active in 3D Camp)'
                        : 'Plan Your Hall of Memories Pavilion'}
                    </h3>
                    <p className="mt-1 text-xs text-stone-300">
                      {hasHallOfMemories
                        ? 'Your marble memory gallery stands proudly beside camp, displaying curated campaign milestone plaques and restored 3D artifacts.'
                        : 'Construct the Hall of Memories under Facilities to manifest your personal relic showcase and milestone monument inside your 3D camp.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {!hasHallOfMemories && (
                      <button
                        onClick={() => setTab('upgrades')}
                        className="rounded-lg border border-amber-400/60 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/30"
                      >
                        Construct Hall of Memories
                      </button>
                    )}
                    {onOpenTrials && (
                      <button
                        onClick={onOpenTrials}
                        className="rounded-lg border border-sky-400/50 bg-sky-500/20 px-3 py-1.5 text-xs font-semibold text-sky-100 hover:bg-sky-500/30 flex items-center gap-1.5"
                      >
                        <Swords className="h-3.5 w-3.5" />
                        Crown Trials &amp; Arena
                      </button>
                    )}
                    {onOpenRelicCodex && (
                      <button
                        onClick={onOpenRelicCodex}
                        className="rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/25"
                      >
                        Relic Codex
                      </button>
                    )}
                    <button
                      onClick={onOpenJournal}
                      className="rounded-lg border border-stone-700 bg-stone-800/80 px-3 py-1.5 text-xs font-semibold text-stone-200 hover:border-amber-400/50"
                    >
                      Eternal Crown Journal
                    </button>
                  </div>
                </div>

                {/* Fermix Ancient Sanctuary Reflection */}
                <div className="rounded-lg border border-orange-500/30 bg-[#191522] p-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-orange-200 flex items-center gap-1.5">
                      <Crown className="h-3.5 w-3.5 text-orange-400" />
                      Fermix’s Ancient Sanctuary Corner
                    </div>
                    <p className="text-xs text-stone-400 mt-0.5">
                      {hasFermixSanctuary
                        ? `Sanctuary stone roost built. Ancient Memories witnessed: ${(progress.discoveredFermixMemories ?? []).length}/5. Reflect together for +35 Bond XP.`
                        : 'Construct Fermix’s Ancient Sanctuary under Facilities to unlock quiet dragon memory reflections at Haven.'}
                    </p>
                  </div>
                  {hasFermixSanctuary ? (
                    <button
                      onClick={() => onMeditateFermixSanctuary?.()}
                      className="rounded-lg border border-orange-400/60 bg-orange-500/20 px-3 py-1.5 text-xs font-semibold text-orange-100 hover:bg-orange-500/30"
                    >
                      Reflect with Fermix (+35 Bond XP)
                    </button>
                  ) : (
                    <button
                      onClick={() => setTab('upgrades')}
                      className="rounded-lg border border-stone-700 bg-stone-800 px-3 py-1.5 text-xs font-semibold text-stone-200 hover:border-orange-400/50"
                    >
                      View Sanctuary Facility
                    </button>
                  )}
                </div>
              </div>

              {/* Campaign & Legend Milestone Plaques */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-serif text-base font-bold text-amber-100">
                    Campaign &amp; Legend Milestone Plaques ({hallMilestones.length}/6 Pinned)
                  </h4>
                  <span className="text-xs text-stone-400">
                    Commemorates chapters &amp; feats without altering your original story
                  </span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {HALL_OF_MEMORIES_MILESTONES.map((ms) => {
                    const unlocked = ms.isUnlocked(progress);
                    const pinned = hallMilestones.includes(ms.id);
                    return (
                      <div
                        key={ms.id}
                        className={`rounded-xl border p-3.5 ${
                          pinned
                            ? 'border-amber-400/55 bg-amber-500/10'
                            : unlocked
                            ? 'border-stone-700 bg-[#131622]'
                            : 'border-stone-800/70 bg-[#10121c] opacity-70'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div
                              className="text-[10px] font-semibold uppercase tracking-wider"
                              style={{ color: ms.accentHex }}
                            >
                              {ms.era}
                            </div>
                            <div className="text-sm font-bold text-stone-100">{ms.title}</div>
                          </div>
                          {unlocked ? (
                            <button
                              onClick={() => onToggleHallMilestone?.(ms.id)}
                              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                                pinned
                                  ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                                  : 'border border-stone-700 bg-stone-800 text-stone-200 hover:border-amber-400/50'
                              }`}
                            >
                              {pinned ? 'Mounted' : 'Mount Plaque'}
                            </button>
                          ) : (
                            <span className="text-[11px] text-stone-500">Locked</span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-stone-400">{ms.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Restored Relic Showcase Organizer */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-serif text-base font-bold text-sky-200">
                    Restored Relic Showcase ({hallRelics.length}/6 Displayed)
                  </h4>
                  <span className="text-xs text-stone-400">
                    {restoredCodexRelics.length} restored artifacts available for display
                  </span>
                </div>
                {restoredCodexRelics.length === 0 ? (
                  <div className="rounded-xl border border-stone-800 bg-[#131622] p-4 text-xs text-stone-400 flex items-center justify-between gap-3">
                    <span>
                      Restore artifacts in the Relic Codex to curate them on your Hall of Memories pedestals.
                    </span>
                    {onOpenRelicCodex && (
                      <button
                        onClick={onOpenRelicCodex}
                        className="shrink-0 rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-100"
                      >
                        Open Relic Codex
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {restoredCodexRelics.map((rel) => {
                      const shown = hallRelics.includes(rel.id);
                      return (
                        <div
                          key={rel.id}
                          className={`rounded-xl border p-3 flex flex-col justify-between gap-2 ${
                            shown
                              ? 'border-emerald-400/55 bg-emerald-500/10'
                              : 'border-stone-800 bg-[#131622]'
                          }`}
                        >
                          <div>
                            <div
                              className="text-[10px] font-semibold uppercase"
                              style={{ color: rel.accentCss }}
                            >
                              {rel.kingdom}
                            </div>
                            <div className="text-xs font-bold text-stone-100 mt-0.5">{rel.name}</div>
                            <p className="text-[11px] text-stone-400 mt-1 line-clamp-2">
                              “{rel.inscription}”
                            </p>
                          </div>
                          <button
                            onClick={() => onToggleHallRelic?.(rel.id)}
                            className={`w-full rounded-lg px-2.5 py-1 text-xs font-semibold ${
                              shown
                                ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                                : 'border border-stone-700 bg-stone-800 text-stone-200 hover:border-amber-400/50'
                            }`}
                          >
                            {shown ? 'Showcased in Hall' : 'Place on Pedestal'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'alliance' && (
            <div className="space-y-5">
              {/* Tactical Mode Selector */}
              <div className="rounded-xl border border-sky-500/30 bg-[#141826] p-4 space-y-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                    The Eternal Alliance · Companion Tactical Command Style
                  </div>
                  <p className="text-xs text-stone-300 mt-0.5">
                    Set how your invited companion coordinates with you and Fermix during ancient ruin expeditions, sieges, and arena defense.
                  </p>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {COMPANION_TACTIC_MODES.map((tm) => {
                    const selected = activeTactic === tm.id;
                    return (
                      <button
                        key={tm.id}
                        onClick={() => onSetCompanionTactic?.(tm.id)}
                        className={`text-left rounded-xl border p-3 transition ${
                          selected
                            ? 'border-sky-400 bg-sky-500/15'
                            : 'border-stone-800 bg-[#101420] hover:border-sky-500/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold" style={{ color: tm.accentHex }}>
                            {tm.label}
                          </span>
                          {selected && (
                            <span className="text-[10px] font-semibold text-sky-200">Active</span>
                          )}
                        </div>
                        <p className="mt-1 text-[11px] text-stone-300">{tm.summary}</p>
                        <p className="mt-1 text-[10px] text-amber-200/85">{tm.combatEffect}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {allianceQuote && (
                <div className="rounded-xl border border-amber-400/40 bg-amber-950/20 p-3 text-xs italic text-amber-100">
                  {allianceQuote}
                </div>
              )}

              {/* Companion Team Roster */}
              <div className="grid gap-3 md:grid-cols-2">
                {COMPANION_ALLIANCE_PROFILES.map((prof) => {
                  const isActive =
                    progress.activeExpeditionCompanion === prof.companionId ||
                    progress.activeExpeditionCompanion === `exp_${prof.companionId}`;
                  const rec = progress.companionTeamRecords?.[prof.companionId];
                  return (
                    <div
                      key={prof.companionId}
                      className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                        isActive
                          ? 'border-sky-400/65 bg-sky-500/10'
                          : 'border-stone-800 bg-[#131622]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-bold text-stone-100">{prof.name}</div>
                            <div className="text-[11px] font-semibold" style={{ color: prof.accentHex }}>
                              {prof.role}
                            </div>
                          </div>
                          {prof.companionId !== 'fermix' ? (
                            <button
                              onClick={() =>
                                onSelectExpeditionCompanion(isActive ? null : prof.companionId)
                              }
                              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                                isActive
                                  ? 'border border-sky-400/60 bg-sky-500/25 text-sky-100'
                                  : 'border border-stone-700 bg-stone-800 text-stone-200 hover:border-sky-400/50'
                              }`}
                            >
                              {isActive ? 'Active Partner' : 'Form Team'}
                            </button>
                          ) : (
                            <span className="text-[11px] font-semibold text-orange-300">
                              Always Bonded
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-200">
                          <strong className="text-amber-300">Team Skill:</strong> {prof.teamCoopSkill}
                        </p>
                        <p className="text-[11px] text-stone-300">
                          <strong className="text-sky-300">Mechanism Specialty:</strong>{' '}
                          {prof.mechanismSpecialty}
                        </p>
                        <p className="text-[11px] text-stone-400">
                          <strong className="text-emerald-300">Optional Team Goal:</strong>{' '}
                          {prof.optionalTeamObjective}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-800 pt-2.5 text-[11px] text-stone-400">
                        <span>
                          Missions: <strong className="text-stone-200">{rec?.expeditionsCompleted ?? 0}</strong> ·
                          Assists: <strong className="text-stone-200">{rec?.coordinatedAssists ?? 0}</strong> ·
                          Mechanisms: <strong className="text-stone-200">{rec?.mechanismsSolved ?? 0}</strong>
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setAllianceQuote(`${prof.name} (Haven): ${prof.havenConversation}`)}
                            className="rounded border border-stone-700 bg-stone-800/80 px-2 py-0.5 text-[10px] font-semibold text-stone-200 hover:border-amber-400/50"
                          >
                            Haven Chat
                          </button>
                          <button
                            onClick={() => setAllianceQuote(`${prof.name} (After Mission): ${prof.postMissionLine}`)}
                            className="rounded border border-stone-700 bg-stone-800/80 px-2 py-0.5 text-[10px] font-semibold text-sky-200 hover:border-sky-400/50"
                          >
                            Field Quote
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'expeditions' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-amber-500/30 bg-[#141826] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  The Infinite Frontier · Legendary Expedition Board
                </div>
                <p className="mt-1 text-xs text-stone-300">
                  Chart six vast new expedition regions across Eldoria. Solve environmental puzzles, observe unique wildlife, and decode visual field clues to uncover hidden secrets without auto-markers.
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {INFINITE_EXPEDITION_REGIONS.map((reg) => {
                  const discovered = (progress.discoveredInfiniteRegions ?? []).includes(reg.id);
                  const solvedCount = reg.puzzles.filter((p) =>
                    (progress.solvedInfinitePuzzles ?? []).includes(p.id)
                  ).length;
                  const secretFound = (progress.discoveredSecretClueSites ?? []).includes(reg.secretClueId);
                  return (
                    <div
                      key={reg.id}
                      className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                        discovered
                          ? 'border-amber-400/45 bg-[#151a28]'
                          : 'border-stone-800 bg-[#131622]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div
                              className="text-[11px] font-semibold uppercase tracking-wider"
                              style={{ color: reg.accentHex }}
                            >
                              {reg.subtitle}
                            </div>
                            <h4 className="font-serif text-base font-bold text-stone-100 mt-0.5">
                              {reg.name}
                            </h4>
                          </div>
                          <span className={`text-xs font-semibold ${discovered ? 'text-emerald-300' : 'text-stone-400'}`}>
                            {discovered ? 'Charted' : 'Uncharted'}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-stone-300">{reg.description}</p>
                        <div className="mt-2.5 space-y-1 text-[11px] text-stone-300">
                          <div>
                            Puzzles Solved: <strong className="text-amber-200">{solvedCount}/{reg.puzzles.length}</strong> · Native Wildlife: <strong className="text-sky-200">{reg.uniqueWildlifeName}</strong>
                          </div>
                          <div className="p-2 rounded bg-[#0e121c] border border-stone-800 text-amber-100/90">
                            {secretFound ? (
                              <span className="text-emerald-300 font-semibold">
                                Secret Discovered: {reg.secretClueTitle}
                              </span>
                            ) : (
                              <span>Clue: {reg.secretClueHint}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      {onTravelToInfiniteRegion && (
                        <button
                          onClick={() => {
                            onTravelToInfiniteRegion(reg.center.x, reg.center.z + 18, reg.name);
                            onClose();
                          }}
                          className="w-full rounded-lg border border-amber-400/50 bg-amber-500/20 px-3 py-2 text-xs font-semibold text-amber-100 hover:bg-amber-500/30 flex items-center justify-center gap-1.5"
                        >
                          <Compass className="h-3.5 w-3.5" />
                          Depart on Expedition
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'activities' && (
            <div className="space-y-6">
              {/* Camp Themes */}
              <div>
                <h3 className="font-serif text-base font-bold text-amber-100 mb-2">
                  Kingdom &amp; Realm Camp Themes (7)
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {CAMP_THEMES.map((th) => {
                    const active = (campState.activeTheme ?? 'default_haven') === th.id;
                    return (
                      <button
                        key={th.id}
                        onClick={() => onSelectCampTheme?.(th.id)}
                        className={`text-left rounded-xl border p-3 transition ${
                          active
                            ? 'border-amber-400 bg-amber-500/15'
                            : 'border-stone-800 bg-[#131622] hover:border-amber-500/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold" style={{ color: th.accentCss }}>
                            {th.name}
                          </span>
                          {active && <span className="text-[10px] text-amber-200 font-semibold">Active</span>}
                        </div>
                        <p className="mt-1 text-[11px] text-stone-400">{th.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Camp Meals Cooking */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-base font-bold text-amber-100">
                    Hearth Cooking &amp; Feast Buffs
                  </h3>
                  <span className="text-xs text-stone-400">
                    Meals Cooked: {campState.cookingCount ?? 0}
                  </span>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {CAMP_MEAL_RECIPES.map((meal) => {
                    const canAfford = progress.inventory.gold >= meal.goldCost;
                    return (
                      <div key={meal.id} className="rounded-xl border border-stone-800 bg-[#131622] p-3.5 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-amber-100">{meal.name}</span>
                            <span className="text-xs font-mono text-amber-300">{meal.goldCost}g</span>
                          </div>
                          <p className="mt-1 text-xs text-emerald-300">{meal.benefitText}</p>
                        </div>
                        <button
                          disabled={!canAfford}
                          onClick={() => onCookCampMeal?.(meal.id)}
                          className={`w-full rounded-lg px-3 py-1.5 text-xs font-semibold ${
                            canAfford
                              ? 'border border-amber-400/50 bg-amber-500/20 text-amber-100 hover:bg-amber-500/30'
                              : 'border border-stone-800 bg-stone-900 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Cook &amp; Share Meal
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Fermix Camp Moments */}
              <div>
                <h3 className="font-serif text-base font-bold text-orange-200 mb-2">
                  Fermix Camp Interaction Moments
                </h3>
                <div className="grid gap-3 md:grid-cols-3">
                  {FERMIX_CAMP_MOMENTS.map((fm) => (
                    <div key={fm.id} className="rounded-xl border border-orange-500/25 bg-[#17141e] p-3.5 flex flex-col justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-orange-100">{fm.label}</div>
                        <p className="mt-1 text-xs text-stone-300">{fm.animationNote}</p>
                      </div>
                      <button
                        onClick={() => onPerformFermixMoment?.(fm.id)}
                        className="w-full rounded-lg border border-orange-400/50 bg-orange-500/20 px-3 py-1.5 text-xs font-semibold text-orange-100 hover:bg-orange-500/30"
                      >
                        Share Moment (+{fm.bondXp} Bond XP)
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Camp Visitors */}
              <div>
                <h3 className="font-serif text-base font-bold text-sky-200 mb-2">
                  Camp Visitors &amp; Lore Reading
                </h3>
                {activeVisitorQuote && (
                  <div className="mb-3 rounded-xl border border-sky-400/40 bg-sky-950/25 p-3 text-xs italic text-sky-100">
                    {activeVisitorQuote}
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2">
                  {CAMP_VISITORS.map((v) => (
                    <div key={v.id} className="rounded-xl border border-stone-800 bg-[#131622] p-3.5 flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-stone-100">{v.name}</div>
                        <div className="text-[11px] text-sky-300">{v.title}</div>
                        <p className="mt-1 text-xs text-stone-400">{v.unlockRequirementText}</p>
                      </div>
                      <button
                        onClick={() => setActiveVisitorQuote(`${v.name}: ${v.campQuote}`)}
                        className="shrink-0 rounded-lg border border-sky-400/40 bg-sky-500/15 px-2.5 py-1.5 text-xs font-semibold text-sky-100 hover:bg-sky-500/25"
                      >
                        Listen
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'sites' && (
            <div className="grid gap-3 md:grid-cols-2">
              {CAMP_SITES.map((site) => {
                const isCurrent = campState.activeLocation === site.id;
                return (
                  <div
                    key={site.id}
                    className={`rounded-xl border p-4 transition ${
                      isCurrent
                        ? 'border-amber-400/60 bg-amber-500/10'
                        : 'border-stone-800 bg-[#131622]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div
                          className="text-[11px] font-semibold uppercase tracking-wider"
                          style={{ color: site.accentHex }}
                        >
                          {site.kingdom} · Scenic Encampment
                        </div>
                        <h4 className="mt-0.5 font-serif text-base font-bold text-stone-100">
                          {site.name}
                        </h4>
                      </div>
                      {isCurrent && (
                        <span className="text-xs font-semibold text-amber-300">Active Site</span>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-stone-300">{site.scenery}</p>
                    <p className="mt-1 text-[11px] text-stone-400">{site.ambientMood}</p>
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => onRelocateCamp(site.id, false)}
                        className="flex-1 rounded-lg border border-stone-700 bg-stone-800/80 px-3 py-1.5 text-xs font-semibold text-stone-200 hover:border-amber-400/50"
                      >
                        {isCurrent ? 'Camp Pitched Here' : 'Relocate Camp Here'}
                      </button>
                      <button
                        onClick={() => onRelocateCamp(site.id, true)}
                        className="rounded-lg border border-amber-400/45 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/30"
                      >
                        Pitch & Travel
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'upgrades' && (
            <div className="grid gap-3 md:grid-cols-2">
              {CAMP_UPGRADES.map((up) => {
                const owned = campState.unlockedUpgrades.includes(up.id);
                const canAfford =
                  progress.inventory.gold >= up.costGold &&
                  progress.inventory.aetherShards >= up.costShards;
                return (
                  <div
                    key={up.id}
                    className={`rounded-xl border p-4 ${
                      owned ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-stone-800 bg-[#131622]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif text-base font-bold text-stone-100">{up.name}</h4>
                      <span
                        className={`text-xs font-semibold ${
                          owned ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        {owned ? 'Built in 3D Camp' : `${up.costGold}g · ${up.costShards} Shards`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone-300">{up.description}</p>
                    <p className="mt-2 text-xs text-amber-200/90">
                      Convenience: {up.convenienceBenefit}
                    </p>
                    {!owned && (
                      <button
                        onClick={() => onBuyUpgrade(up.id)}
                        disabled={!canAfford}
                        className={`mt-3 w-full rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          canAfford
                            ? 'border border-amber-400/50 bg-amber-500/20 text-amber-100 hover:bg-amber-500/30'
                            : 'cursor-not-allowed border border-stone-800 bg-stone-900 text-stone-500'
                        }`}
                      >
                        {canAfford ? 'Construct Facility' : 'Need More Gold or Aether Shards'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'decor' && (
            <div className="space-y-3">
              <p className="text-xs text-stone-400">
                Toggle unlocked ornaments to display them around your 3D camp perimeter (up to 6 active
                at once), or purchase craftwork keepsakes directly with Gold.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {CAMP_DECORATIONS.map((dec) => {
                  const unlocked = campState.unlockedDecorations.includes(dec.id);
                  const active = campState.activeDecorations.includes(dec.id);
                  const canBuy =
                    !unlocked && dec.costGold !== undefined && progress.inventory.gold >= dec.costGold;
                  return (
                    <div
                      key={dec.id}
                      className={`rounded-xl border p-3.5 ${
                        active ? 'border-amber-400/50 bg-amber-500/10' : 'border-stone-800 bg-[#131622]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div
                            className="text-[11px] font-semibold uppercase tracking-wider"
                            style={{ color: dec.accentHex }}
                          >
                            {dec.category} · {dec.unlockSource}
                          </div>
                          <h4 className="mt-0.5 text-sm font-bold text-stone-100">{dec.name}</h4>
                        </div>
                        <button
                          onClick={() => onToggleOrBuyDecor(dec.id)}
                          disabled={!unlocked && !canBuy}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                            unlocked
                              ? active
                                ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                                : 'border border-stone-700 bg-stone-800 text-stone-200 hover:border-amber-400/50'
                              : canBuy
                              ? 'border border-amber-400/50 bg-amber-500/20 text-amber-100'
                              : 'cursor-not-allowed border border-stone-800 bg-stone-900 text-stone-500'
                          }`}
                        >
                          {unlocked
                            ? active
                              ? 'Displayed'
                              : 'Place in Camp'
                            : dec.costGold
                            ? `Craft (${dec.costGold}g)`
                            : 'Locked'}
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs text-stone-400">{dec.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'trophies' && (
            <div className="space-y-6">
              {/* Trophy Pedestals */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-serif text-base font-bold text-amber-100">
                    Chronicle Trophy Pedestals ({campState.displayedTrophies.length}/6 Displayed)
                  </h3>
                  <span className="text-xs text-stone-400">
                    Unlocked trophies reflect your adventures across Eldoria
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {CAMP_TROPHIES.map((tr) => {
                    const unlocked = tr.isUnlocked(progress);
                    const displayed = campState.displayedTrophies.includes(tr.id);
                    return (
                      <div
                        key={tr.id}
                        className={`rounded-xl border p-3.5 ${
                          displayed
                            ? 'border-amber-400/50 bg-amber-500/10'
                            : unlocked
                            ? 'border-stone-700 bg-[#131622]'
                            : 'border-stone-800/70 bg-[#10121c] opacity-75'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div
                              className="text-[11px] font-semibold uppercase"
                              style={{ color: tr.accentHex }}
                            >
                              {tr.category}
                            </div>
                            <h4 className="text-sm font-bold text-stone-100">{tr.name}</h4>
                          </div>
                          {unlocked ? (
                            <button
                              onClick={() => onToggleTrophy(tr.id)}
                              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                                displayed
                                  ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                                  : 'border border-stone-700 bg-stone-800 text-stone-200 hover:border-amber-400/50'
                              }`}
                            >
                              {displayed ? 'On Pedestal' : 'Display'}
                            </button>
                          ) : (
                            <span className="text-[11px] text-stone-500">{tr.unlockHint}</span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-stone-400">{tr.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Companion Tea Table & Expedition Partner Picker */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-serif text-base font-bold text-sky-200">
                    Visiting Companions & Expedition Support
                  </h3>
                  <span className="text-xs text-stone-400">
                    {hasTeaTable
                      ? 'Tea & Strategy Table Active — Choose a companion to accompany you'
                      : 'Invite any companion to lend contextual support in the open world'}
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {COMPANION_EXPEDITIONS.map((exp) => {
                    const isActive =
                      progress.activeExpeditionCompanion === exp.companionId ||
                      progress.activeExpeditionCompanion === exp.id;
                    const done = (progress.completedExpeditions ?? []).includes(exp.id);
                    return (
                      <div
                        key={exp.id}
                        className={`rounded-xl border p-3.5 ${
                          isActive
                            ? 'border-sky-400/60 bg-sky-500/10'
                            : 'border-stone-800 bg-[#131622]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-bold text-stone-100">
                              {exp.companionName}
                              {done ? ' · Expedition Complete' : ''}
                            </div>
                            <div className="text-[11px]" style={{ color: exp.accentHex }}>
                              {exp.abilityName}
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              onSelectExpeditionCompanion(isActive ? null : exp.companionId)
                            }
                            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                              isActive
                                ? 'border border-sky-400/60 bg-sky-500/25 text-sky-100'
                                : 'border border-stone-700 bg-stone-800 text-stone-200 hover:border-sky-400/50'
                            }`}
                          >
                            {isActive ? 'Traveling With You' : 'Invite Along'}
                          </button>
                        </div>
                        <p className="mt-1.5 text-xs italic text-stone-300">{exp.scenicDialogue}</p>
                        <p className="mt-1 text-[11px] text-stone-400">{exp.abilityDescription}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
