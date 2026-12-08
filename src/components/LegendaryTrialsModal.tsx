import React, { useState } from 'react';
import { Award, CheckCircle2, Crosshair, Crown, Flame, Infinity as InfinityIcon, Shield, Skull, Sparkles, Sword, Swords, Target, Trophy, Wind, X } from 'lucide-react';
import {
  ANCIENT_COVENANT_TRIALS,
  COVENANT_TRIAL_MODIFIERS,
  ETERNAL_CRUCIBLE_GAUNTLETS,
} from '../game/ascensionData';
import {
  GUARDIAN_TRIALS,
  LegendaryTrialDef,
  TRIALS_OF_KINGDOMS,
} from '../game/legendData';
import { BOSS_CODEX_ENTRIES, DRAGON_ARENA_CHALLENGES } from '../game/legacyData';
import {
  ALL_CRUCIBLE_MODIFIERS,
  computeCrucibleEmberReward,
} from '../game/eternalChampionData';
import { getBossTacticalProfile } from '../game/livingLegendData';
import {
  ARENA_DIVISIONS,
  CROWN_TRIAL_MODIFIERS,
  CROWN_TRIALS,
  ETERNAL_ARENA_FORMATS,
  FERMIX_ANCIENT_MEMORIES,
  FERMIX_LEGACY_TRIALS,
} from '../game/eternalCrownData';
import {
  ArenaDivisionId,
  BossModifierId,
  ChampionDifficultyTier,
  CovenantTrialModifierId,
  CrownTrialId,
  CrownTrialModifierId,
  EternalArenaFormatId,
  FermixLegacyTrialId,
  FightingStyleId,
  PlayerProgress,
  RaidDifficultyModifierId,
  WorldRaidId,
} from '../game/types';
import { DRAGON_COOP_TRIALS, GRANDMASTER_EXAMS } from '../game/eternalWorldData';
import {
  EXPANSION_XIV_FLIGHT_COURSES,
  HALL_OF_CHAMPIONS_CHALLENGES,
  HIDDEN_SKY_LANDMARKS,
  LEGENDARY_WORLD_RAIDS,
  RAID_DIFFICULTY_MODIFIERS,
} from '../game/infiniteLegendsData';
import { COMBAT_TECHNIQUES, TRAINING_DRILLS, WAR_ENCOUNTERS } from '../game/warData';
import { KINGDOMS } from '../game/worldData';

interface LegendaryTrialsModalProps {
  progress: PlayerProgress;
  onStartTrial: (trialId: string) => void;
  onStartDragonArena: (arenaId: string) => void;
  onStartEndless: () => void;
  onStartBossRematch: (bossId: string, mythic?: boolean, modifiers?: BossModifierId[]) => void;
  onStartWarEncounter?: (warId: string) => void;
  onStartTrainingDrill?: (drillId: string) => void;
  onStartCovenantTrial?: (
    trialId: string,
    ascended: boolean,
    modifiers: CovenantTrialModifierId[]
  ) => void;
  onStartEternalCrucible?: (gauntletId: string) => void;
  onStartGrandmasterExam?: (examId: string) => void;
  onStartDragonCoopTrial?: (trialId: string) => void;
  onStartWorldRaid?: (raidId: WorldRaidId, modifiers: RaidDifficultyModifierId[]) => void;
  onStartChampionTrial?: (challengeId: string, tier: ChampionDifficultyTier) => void;
  onStartFlightCourse?: (courseId: string) => void;
  // Expansion XV — Crown Trials, Eternal Arena & Fermix Legacy
  onStartCrownTrial?: (trialId: CrownTrialId, modifiers: CrownTrialModifierId[]) => void;
  onStartEternalArena?: (formatId: EternalArenaFormatId, tier: ChampionDifficultyTier) => void;
  onClaimArenaDivisionReward?: (divisionId: ArenaDivisionId) => void;
  onStartFermixLegacyTrial?: (trialId: FermixLegacyTrialId) => void;
  onTravelToSanctuary?: (x: number, z: number, label: string) => void;
  onClose: () => void;
}

export const LegendaryTrialsModal: React.FC<LegendaryTrialsModalProps> = ({
  progress,
  onStartTrial,
  onStartDragonArena,
  onStartEndless,
  onStartBossRematch,
  onStartWarEncounter,
  onStartTrainingDrill,
  onStartCovenantTrial,
  onStartEternalCrucible,
  onStartGrandmasterExam,
  onStartDragonCoopTrial,
  onStartWorldRaid,
  onStartChampionTrial,
  onStartFlightCourse,
  onStartCrownTrial,
  onStartEternalArena,
  onClaimArenaDivisionReward,
  onStartFermixLegacyTrial,
  onTravelToSanctuary,
  onClose,
}) => {
  const [tab, setTab] = useState<
    | 'crown_trials'
    | 'eternal_arena'
    | 'fermix_legacy'
    | 'world_raids'
    | 'hall_of_champions'
    | 'grandmaster'
    | 'dragon_coop'
    | 'covenant'
    | 'eternal_crucible'
    | 'war_of_dragons'
    | 'training_arena'
    | 'kingdoms'
    | 'dragon_arena'
    | 'guardians'
    | 'rematches'
    | 'endless'
  >('crown_trials');
  const [selectedModifiers, setSelectedModifiers] = useState<BossModifierId[]>([]);
  const [covenantAscended, setCovenantAscended] = useState(false);
  const [covenantMods, setCovenantMods] = useState<CovenantTrialModifierId[]>([]);
  const [raidMods, setRaidMods] = useState<RaidDifficultyModifierId[]>([]);
  const [crownMods, setCrownMods] = useState<CrownTrialModifierId[]>([]);
  const [arenaTier, setArenaTier] = useState<ChampionDifficultyTier>('standard');
  const [championStyleFilter, setChampionStyleFilter] = useState<'all' | FightingStyleId>('all');
  const [championTier, setChampionTier] = useState<ChampionDifficultyTier>('standard');

  const toggleCrownMod = (id: CrownTrialModifierId) => {
    setCrownMods((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));
  };

  const toggleRaidMod = (id: RaidDifficultyModifierId) => {
    setRaidMods((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));
  };

  const toggleCovenantMod = (id: CovenantTrialModifierId) => {
    setCovenantMods((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const toggleModifier = (id: BossModifierId) => {
    setSelectedModifiers((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };
  const totalModGoldPct = ALL_CRUCIBLE_MODIFIERS.filter((m) =>
    selectedModifiers.includes(m.id)
  ).reduce((s, m) => s + m.bonusGoldPct, 0);
  const totalModShards = ALL_CRUCIBLE_MODIFIERS.filter((m) =>
    selectedModifiers.includes(m.id)
  ).reduce((s, m) => s + m.bonusShards, 0);
  const previewEmbersStd = computeCrucibleEmberReward(selectedModifiers.length, false);
  const previewEmbersMythic = computeCrucibleEmberReward(selectedModifiers.length, true);

  const completedWarEncounters = WAR_ENCOUNTERS.filter(
    (w) => (progress.completedWarEncounters?.[w.id]?.completions ?? 0) > 0
  ).length;
  const completedDrills = TRAINING_DRILLS.filter((d) =>
    (progress.completedTrainingDrills ?? []).includes(d.id)
  ).length;
  const completedKingdomTrials = TRIALS_OF_KINGDOMS.filter(
    (t) => (progress.completedTrials?.[t.id]?.completions ?? 0) > 0
  ).length;
  const completedGuardians = GUARDIAN_TRIALS.filter(
    (t) => (progress.completedTrials?.[t.id]?.completions ?? 0) > 0
  ).length;
  const completedArenas = DRAGON_ARENA_CHALLENGES.filter(
    (a) => (progress.dragonArenaRecords?.[a.id]?.completions ?? 0) > 0
  ).length;
  const completedCovenants = ANCIENT_COVENANT_TRIALS.filter(
    (c) => (progress.covenantTrialRecords?.[c.id]?.completions ?? 0) > 0
  ).length;
  const completedGauntlets = ETERNAL_CRUCIBLE_GAUNTLETS.filter(
    (g) => (progress.eternalCrucibleRecords?.[g.id]?.clears ?? 0) > 0
  ).length;

  const renderTrialCard = (trial: LegendaryTrialDef) => {
    const rec = progress.completedTrials?.[trial.id];
    const isCompleted = Boolean(rec && rec.completions > 0);
    const kInfo = KINGDOMS[trial.kingdom];
    const hasCosmetic = progress.inventory.unlockedCosmetics.includes(trial.rewardCosmeticId);

    return (
      <div
        key={trial.id}
        className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between gap-4 ${
          isCompleted
            ? 'bg-[#151A27] border-[#D4A359]/45'
            : 'bg-[#121621] border-white/10'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-medium flex items-center gap-1.5 flex-wrap">
                <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                <span className="text-[#6E695E]">·</span>
                <span className="text-[#B6B0A0]">{trial.subtitle}</span>
                <span className="text-[#6E695E]">·</span>
                <span className="font-mono-num text-[#9E9785]">Rec. Lv {trial.recommendedLevel}</span>
              </div>
              <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] mt-1">
                {trial.title}
              </h3>
            </div>

            {isCompleted && rec ? (
              <div className="shrink-0 text-right">
                <div className="inline-flex items-center gap-1 text-xs font-bold uppercase font-mono-num">
                  <Award
                    className={`w-4 h-4 ${
                      rec.medal === 'gold'
                        ? 'text-[#F5B942]'
                        : rec.medal === 'silver'
                        ? 'text-[#CBD5E1]'
                        : 'text-[#CD7F32]'
                    }`}
                  />
                  <span className="text-[#F5E6C8]">{rec.medal}</span>
                </div>
                <div className="text-[11px] text-[#9E9785] font-mono-num">{rec.bestTimeSec}s</div>
              </div>
            ) : (
              <span className="text-[11px] text-[#8E8878] shrink-0">Unclaimed</span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#C8C3B6] leading-relaxed mt-2">
            {trial.description}
          </p>

          <div className="mt-3 pt-3 border-t border-white/8 text-xs space-y-1">
            <div className="text-[#D8D2C5] flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="text-[#9E9785]">Guardian:</span>
              <span className="font-semibold text-[#F5EFE2]">{trial.guardianName}</span>
              <span className="text-[#6E695E]">·</span>
              <span className="font-mono-num text-[#A8A18F]">
                {trial.waves} {trial.waves === 1 ? 'Duel' : 'Waves'} · Gold ≤ {trial.goldTimeSec}s
              </span>
            </div>
            <div className="text-[#D4A359] font-mono-num flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>+{trial.rewardXp} XP</span>
              <span>·</span>
              <span>+{trial.rewardGold} Gold</span>
              <span>·</span>
              <span className={hasCosmetic ? 'text-[#5CC9B3]' : 'text-[#F5D69B]'}>
                Wardrobe: {trial.rewardCosmeticName} {hasCosmetic ? '(Unlocked)' : ''}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => onStartTrial(trial.id)}
          className="w-full py-2.5 px-4 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Sword className="w-4 h-4" />
          <span>{isCompleted ? 'Replay Trial' : 'Begin Trial'}</span>
        </button>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-6 bg-black/78">
      <div className="w-full max-w-5xl max-h-[90vh] rounded-md bg-[#0E1119] border border-[#D4A359]/40 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F5EFE2] flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#D4A359]" />
              Legendary Trials &amp; Endgame Arena
            </h2>
            <p className="text-xs text-[#A8A18F] mt-0.5 font-mono-num">
              {completedCovenants}/{ANCIENT_COVENANT_TRIALS.length} Covenant Trials ·{' '}
              {completedGauntlets}/{ETERNAL_CRUCIBLE_GAUNTLETS.length} Eternal Crucible ·{' '}
              {completedWarEncounters}/{WAR_ENCOUNTERS.length} War Battles ·{' '}
              {completedDrills}/{TRAINING_DRILLS.length} Drills ·{' '}
              {completedKingdomTrials}/{TRIALS_OF_KINGDOMS.length} Kingdom ·{' '}
              {completedArenas}/{DRAGON_ARENA_CHALLENGES.length} Arena ·{' '}
              {completedGuardians}/{GUARDIAN_TRIALS.length} Guardians · Essence:{' '}
              {progress.covenantEssence ?? 0}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Legendary Trials"
            className="p-2 rounded text-[#A8A18F] hover:text-[#F5EFE2] hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-3.5 pb-3 border-b border-white/10 flex flex-wrap items-center gap-1.5">
          {(
            [
              ['crown_trials', 'Crown Trials (5)', Crown],
              ['eternal_arena', 'Eternal Arena (8)', Swords],
              ['fermix_legacy', 'Fermix Legacy', Flame],
              ['world_raids', 'World Raids (6)', Skull],
              ['hall_of_champions', 'Hall of Champions (16)', Crown],
              ['grandmaster', 'Grandmaster Exams', Award],
              ['dragon_coop', 'Dragon Flight & Co-op', Crosshair],
              ['covenant', 'Five Flames Covenant', Flame],
              ['eternal_crucible', 'Eternal Crucible', Crown],
              ['war_of_dragons', 'War of Dragons', Swords],
              ['training_arena', 'Training Arena', Target],
              ['kingdoms', 'Five Kingdom Trials', Shield],
              ['dragon_arena', 'Dragon Arena', Wind],
              ['guardians', 'Ancient Guardians', Sparkles],
              ['rematches', 'Boss Codex & Rematches', Skull],
              ['endless', 'Endless Challenge', InfinityIcon],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`px-3.5 py-2 rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                tab === id
                  ? 'bg-[#D4A359] text-[#0B0D12]'
                  : 'bg-[#161A25] text-[#C8C2B4] hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {tab === 'crown_trials' && (
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-[#141824] border border-amber-400/40 space-y-3">
                <div>
                  <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                    The Eternal Crown · Royal Examinations of the Five Kingdoms
                  </div>
                  <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                    Five legendary multi-stage examinations testing sword discipline, spell control, defense, puzzles, and Fermix cooperation. Activate optional Crown Modifiers to multiply Examination Scores toward Gold &amp; Platinum grades.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {CROWN_TRIAL_MODIFIERS.map((mod) => {
                    const active = crownMods.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleCrownMod(mod.id)}
                        className={`text-left p-2.5 rounded border cursor-pointer transition ${
                          active
                            ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                            : 'border-white/10 bg-[#0E1119] text-[#B8B2A2] hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                          <span style={{ color: active ? '#FEF3C7' : mod.accentHex }}>{mod.name}</span>
                          <span className="font-mono-num text-[10px] text-amber-300">
                            {Math.round(mod.scoreMultiplier * 100)}%
                          </span>
                        </div>
                        <p className="text-[10px] text-[#9E9785] mt-1 leading-snug">{mod.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CROWN_TRIALS.map((tr) => {
                  const rec = progress.crownTrialRecords?.[tr.id];
                  const kInfo = KINGDOMS[tr.kingdom];
                  return (
                    <div
                      key={tr.id}
                      className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between gap-3 ${
                        rec ? 'bg-[#151A27] border-amber-400/50' : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-medium flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#B6B0A0]">{tr.disciplines.join(' · ')}</span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] mt-1">
                              {tr.title}
                            </h3>
                          </div>
                          {rec ? (
                            <div className="text-right shrink-0">
                              <div className="text-xs font-bold uppercase text-amber-300">
                                {rec.grade} Grade
                              </div>
                              <div className="text-[11px] text-[#9E9785] font-mono-num">
                                {rec.bestScore} pts · {rec.bestTimeSec}s
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-amber-200 font-semibold shrink-0">
                              Par {tr.parTimeSec}s
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#C8C3B6] mt-2 leading-relaxed">{tr.description}</p>
                        <div className="mt-2.5 pt-2.5 border-t border-white/8 text-xs space-y-1">
                          <div className="text-sky-200">
                            <span className="font-semibold">Stages:</span> {tr.stages.join(' → ')}
                          </div>
                          <div className="text-[#D4A359] font-mono-num">
                            +{tr.rewardXp} XP · +{tr.rewardGold}g · +{tr.rewardEssence} Essence · Platinum ≥ {tr.platinumScore}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => onStartCrownTrial?.(tr.id, crownMods)}
                        className="w-full py-2.5 px-4 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Crown className="w-4 h-4" />
                        <span>{rec ? 'Retake Crown Trial' : 'Begin Royal Examination'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'eternal_arena' && (
            <div className="space-y-4">
              {(() => {
                const ladder = progress.eternalArenaLadder ?? {
                  rating: 1000,
                  division: 'initiate',
                  currentStreak: 0,
                  bestStreak: 0,
                  totalWins: 0,
                  claimedDivisionRewards: [],
                };
                const curDiv =
                  ARENA_DIVISIONS.find((d) => d.id === ladder.division) ?? ARENA_DIVISIONS[0];
                return (
                  <div className="p-4 rounded-md bg-[#141824] border border-sky-400/40 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
                          The Eternal Arena · Single-Player Championship Ladder
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-sm">
                          <span className="font-display font-bold" style={{ color: curDiv.accentHex }}>
                            {curDiv.name}
                          </span>
                          <span className="font-mono-num text-amber-200 font-bold">
                            Rating {ladder.rating}
                          </span>
                          <span className="text-xs text-[#B6B0A0] font-mono-num">
                            Wins: {ladder.totalWins} · Streak: {ladder.currentStreak} (Best {ladder.bestStreak})
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] text-[#9E9785]">Difficulty:</span>
                        {(['standard', 'master', 'legendary'] as const).map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setArenaTier(tier)}
                            className={`px-2.5 py-1 rounded text-xs font-semibold uppercase border cursor-pointer ${
                              arenaTier === tier
                                ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                                : 'border-white/10 bg-[#0E1119] text-[#A8A18F]'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 5 Divisions Progress & Claimable Rewards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                      {ARENA_DIVISIONS.map((div) => {
                        const reached = ladder.rating >= div.minRating;
                        const claimed = (ladder.claimedDivisionRewards ?? []).includes(div.id);
                        return (
                          <div
                            key={div.id}
                            className={`p-2.5 rounded border text-xs flex flex-col justify-between gap-1.5 ${
                              reached
                                ? 'border-amber-400/45 bg-[#171D2D]'
                                : 'border-white/8 bg-[#0E1119] opacity-70'
                            }`}
                          >
                            <div>
                              <div className="font-semibold text-[11px]" style={{ color: div.accentHex }}>
                                {div.name}
                              </div>
                              <div className="text-[10px] font-mono-num text-[#9E9785]">
                                {div.minRating}+ Rating · +{div.rewardGold}g
                              </div>
                              <div className="text-[10px] text-amber-200/90 mt-0.5 truncate">
                                “{div.rewardTitle}”
                              </div>
                            </div>
                            {claimed ? (
                              <span className="text-[10px] font-semibold text-emerald-300">Claimed</span>
                            ) : reached && onClaimArenaDivisionReward ? (
                              <button
                                type="button"
                                onClick={() => onClaimArenaDivisionReward(div.id)}
                                className="w-full py-1 rounded bg-amber-500 hover:bg-amber-400 text-[#0B0D12] font-bold text-[10px] cursor-pointer"
                              >
                                Claim Reward
                              </button>
                            ) : (
                              <span className="text-[10px] text-[#7A7569]">Locked</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ETERNAL_ARENA_FORMATS.map((fmt) => {
                  const rec = progress.eternalArenaRecords?.[fmt.id];
                  return (
                    <div
                      key={fmt.id}
                      className={`p-4 rounded-md border flex flex-col justify-between gap-3 ${
                        rec ? 'bg-[#151A27] border-sky-400/45' : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-medium flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: fmt.accentHex }}>{fmt.categoryLabel}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#B6B0A0]">{fmt.waves} Waves</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="font-mono-num text-[#9E9785]">Par {fmt.parTimeSec}s</span>
                            </div>
                            <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-1">
                              {fmt.title}
                            </h3>
                          </div>
                          {rec ? (
                            <div className="text-right shrink-0">
                              <div className="text-xs font-bold text-amber-300">
                                {rec.bestScore} pts
                              </div>
                              <div className="text-[10px] text-[#9E9785] font-mono-num">
                                {rec.bestTimeSec}s · {rec.clears}x
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#8E8878]">+{fmt.rewardRatingBase} Rating</span>
                          )}
                        </div>
                        <p className="text-xs text-[#C8C3B6] mt-1.5">{fmt.description}</p>
                        <div className="mt-2 text-[11px] text-amber-200">
                          Optional Goal: {fmt.optionalGoalLabel}
                          {rec?.optionalCleared ? ' ✓' : ''}
                        </div>
                        {rec && (
                          <div className="mt-2 grid grid-cols-4 gap-1 text-[10px] font-mono-num text-sky-200 bg-[#0E1119] p-1.5 rounded border border-white/8">
                            <span>Parries: {rec.bestParries}</span>
                            <span>Acc: {rec.bestAccuracyPct}%</span>
                            <span>Var: {rec.bestComboVariety}</span>
                            <span>Avoid: {rec.bestDamageAvoidedPct}%</span>
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => onStartEternalArena?.(fmt.id, arenaTier)}
                        className="w-full py-2 px-3 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Swords className="w-3.5 h-3.5" />
                        <span>Enter Arena ({arenaTier.toUpperCase()})</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'fermix_legacy' && (
            <div className="space-y-5">
              <div className="p-4 rounded-md bg-[#141824] border border-orange-400/40">
                <div className="text-xs font-semibold text-orange-300 uppercase tracking-wider">
                  Fermix · The Ancient Guardian’s Legacy
                </div>
                <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                  Visit five ancient Dragon Sanctuaries across Eldoria to unlock Fermix’s personal Chronicle Memories (preserving Bond Level 12 &amp; Ascended abilities), and complete three specialized Dragon Legacy Trials using Fermix’s six tactical commands.
                </p>
              </div>

              {/* 5 Ancient Dragon Sanctuaries */}
              <div>
                <h3 className="font-display text-sm font-bold text-amber-200 mb-2.5">
                  Five Ancient Dragon Sanctuaries ({(progress.discoveredFermixMemories ?? []).length}/5 Discovered)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {FERMIX_ANCIENT_MEMORIES.map((mem) => {
                    const found = (progress.discoveredFermixMemories ?? []).includes(mem.id);
                    const kInfo = KINGDOMS[mem.kingdom];
                    return (
                      <div
                        key={mem.id}
                        className={`p-4 rounded-md border flex flex-col justify-between gap-2.5 ${
                          found ? 'bg-[#171622] border-orange-400/50' : 'bg-[#121621] border-white/10'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-[11px] font-semibold" style={{ color: kInfo.accentHex }}>
                                {kInfo.name} · {mem.eraTitle}
                              </div>
                              <div className="font-display text-sm font-bold text-[#F5EFE2] mt-0.5">
                                {mem.sanctuaryName}
                              </div>
                            </div>
                            <span className={`text-[11px] font-semibold ${found ? 'text-emerald-300' : 'text-orange-300'}`}>
                              {found ? 'Memory Awakened' : `+${mem.rewardBondXp} Bond XP`}
                            </span>
                          </div>
                          {found ? (
                            <div className="mt-2 space-y-1.5">
                              <p className="text-xs italic text-amber-100/90">{mem.memorySceneText}</p>
                              <p className="text-[11px] text-sky-200/90">{mem.chronicleNote}</p>
                            </div>
                          ) : (
                            <p className="text-xs text-[#9E9785] mt-1.5">
                              Travel to the sanctuary roost in {kInfo.name} and commune with Fermix [E] to awaken this ancient memory.
                            </p>
                          )}
                        </div>
                        {onTravelToSanctuary && (
                          <button
                            onClick={() => {
                              onTravelToSanctuary(mem.pos.x, mem.pos.z + 6, mem.sanctuaryName);
                              onClose();
                            }}
                            className="w-full py-1.5 px-3 rounded border border-orange-400/50 bg-orange-500/15 hover:bg-orange-500/25 text-orange-100 text-xs font-semibold cursor-pointer"
                          >
                            Fast Travel Near Sanctuary
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3 Fermix Legacy Trials */}
              <div>
                <h3 className="font-display text-sm font-bold text-orange-200 mb-2.5">
                  Fermix Legacy Trials (3)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {FERMIX_LEGACY_TRIALS.map((lt) => {
                    const rec = progress.completedFermixLegacyTrials?.[lt.id];
                    return (
                      <div
                        key={lt.id}
                        className={`p-4 rounded-md border flex flex-col justify-between gap-3 ${
                          rec ? 'bg-[#171622] border-amber-400/45' : 'bg-[#121621] border-white/10'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[11px] font-semibold" style={{ color: lt.accentHex }}>
                              {KINGDOMS[lt.kingdom].name}
                            </span>
                            {rec ? (
                              <span className="text-xs font-bold text-amber-300">
                                Rank {rec.grade} · {rec.bestTimeSec}s
                              </span>
                            ) : (
                              <span className="text-[10px] text-[#9E9785]">S ≤ {lt.sRankTimeSec}s</span>
                            )}
                          </div>
                          <h4 className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                            {lt.title}
                          </h4>
                          <p className="text-xs text-[#C8C3B6] mt-1">{lt.description}</p>
                          <div className="mt-2 text-[11px] font-mono-num text-[#D4A359]">
                            +{lt.rewardXp} XP · +{lt.rewardGold}g · +{lt.rewardBondXp} Bond XP
                          </div>
                        </div>
                        <button
                          onClick={() => onStartFermixLegacyTrial?.(lt.id)}
                          className="w-full py-2 px-3 rounded bg-orange-500 hover:bg-orange-400 text-[#0B0D12] font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Flame className="w-3.5 h-3.5" />
                          <span>{rec ? 'Replay Legacy Trial' : 'Begin Legacy Trial'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'world_raids' && (
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-[#141824] border border-red-400/35 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-red-300 uppercase tracking-wider">
                      Expansion XIV · Legendary World Raids (Jacky &amp; Fermix Co-op)
                    </div>
                    <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                      Six multi-phase elder threats across Eldoria with unique arena objectives. Command Fermix to draw aggro, fortify seals, or shatter raid structures. First clear grants full unique trophy &amp; title; replays award repeat mastery rewards.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {RAID_DIFFICULTY_MODIFIERS.map((mod) => {
                    const active = raidMods.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleRaidMod(mod.id)}
                        className={`px-3 py-1.5 rounded border text-xs font-semibold cursor-pointer transition ${
                          active
                            ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                            : 'border-white/10 bg-[#0E1119] text-[#A8A18F] hover:border-white/25'
                        }`}
                      >
                        {mod.name} (+{mod.scoreBonusPct}% Score · +{mod.essenceBonus}E)
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {LEGENDARY_WORLD_RAIDS.map((raid) => {
                  const rec = progress.worldRaidRecords?.[raid.id];
                  const kInfo = KINGDOMS[raid.kingdom];
                  return (
                    <div
                      key={raid.id}
                      className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between gap-3 ${
                        rec?.firstClearClaimed ? 'bg-[#151A27] border-amber-400/45' : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-medium flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: raid.accentHex }}>{raid.bossTitle}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#9E9785]">{raid.phases} Phases</span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] mt-1">
                              {raid.title} — {raid.bossName}
                            </h3>
                          </div>
                          {rec ? (
                            <div className="text-right shrink-0">
                              <div className="text-sm font-bold text-amber-300">Rank {rec.bestRank}</div>
                              <div className="text-[11px] text-[#9E9785] font-mono-num">
                                {rec.bestTimeSec}s · {rec.clears}x
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-amber-200 font-semibold shrink-0">First Clear Ready</span>
                          )}
                        </div>
                        <p className="text-xs text-[#C8C3B6] mt-2 leading-relaxed">{raid.chronicleLore}</p>
                        <div className="mt-3 pt-2.5 border-t border-white/8 space-y-1 text-xs">
                          <div className="text-sky-200">
                            <span className="font-semibold">Arena Mechanic:</span> {raid.mechanicTitle} — {raid.mechanicDescription}
                          </div>
                          <div className="text-orange-200">
                            <span className="font-semibold">Fermix Co-op:</span> {raid.fermixCoopRole}
                          </div>
                          <div className="text-[#D4A359] font-mono-num">
                            {rec?.firstClearClaimed
                              ? `Repeat Clear: +${raid.repeatRewardGold}g · +1 Essence`
                              : `First Clear: +${raid.firstClearRewardGold}g · +${raid.firstClearEssence} Essence · Title: “${raid.rewardTitle}”`}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => onStartWorldRaid?.(raid.id, raidMods)}
                        className="w-full py-2.5 px-4 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Swords className="w-4 h-4" />
                        <span>{rec ? 'Challenge Raid Again' : 'Launch Legendary World Raid'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'hall_of_champions' && (
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-[#141824] border border-amber-400/35 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                      Expansion XIV · The Hall of Champions (16 Fighting-Style Trials)
                    </div>
                    <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                      Four escalating challenges per Fighting Style scored on 7 combat metrics: Accuracy, Dodge Timing, Parry Precision, Combo Variety, Clear Speed, Damage Taken, and Fermix Dragon Synergy.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        ['all', 'All 16'],
                        ['swift_blade', 'Swift Blade (4)'],
                        ['heavy_vanguard', 'Heavy Vanguard (4)'],
                        ['arcane_warrior', 'Arcane Warrior (4)'],
                        ['dragon_guardian', 'Dragon Guardian (4)'],
                      ] as const
                    ).map(([sid, label]) => (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => setChampionStyleFilter(sid)}
                        className={`px-2.5 py-1 rounded text-xs font-semibold border cursor-pointer ${
                          championStyleFilter === sid
                            ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                            : 'border-white/10 bg-[#0E1119] text-[#A8A18F]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-[#9E9785]">Tier:</span>
                    {(['standard', 'master', 'legendary'] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setChampionTier(tier)}
                        className={`px-2.5 py-1 rounded text-xs font-semibold uppercase border cursor-pointer ${
                          championTier === tier
                            ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                            : 'border-white/10 bg-[#0E1119] text-[#A8A18F]'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {HALL_OF_CHAMPIONS_CHALLENGES.filter(
                  (c) => championStyleFilter === 'all' || c.styleId === championStyleFilter
                ).map((ch) => {
                  const rec = progress.hallOfChampionsRecords?.[ch.id];
                  const kInfo = KINGDOMS[ch.kingdom];
                  return (
                    <div
                      key={ch.id}
                      className={`p-4 rounded-md border flex flex-col justify-between gap-3 ${
                        rec ? 'bg-[#151A27] border-sky-400/45' : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-medium flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: ch.accentHex }}>{ch.styleId.replace('_', ' ').toUpperCase()}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#9E9785]">{ch.waveCount} Waves</span>
                            </div>
                            <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-1">{ch.title}</h3>
                          </div>
                          {rec ? (
                            <div className="text-right shrink-0">
                              <div className="text-xs font-bold uppercase text-amber-300">
                                {rec.medal} Medal
                              </div>
                              <div className="text-[11px] text-[#9E9785] font-mono-num">
                                {rec.bestScore}/1000 · {rec.highestTierCleared}
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#8E8878]">Gold ≥ {ch.targetScoreGold}</span>
                          )}
                        </div>
                        <p className="text-xs text-[#C8C3B6] mt-1.5">{ch.description}</p>
                        {rec?.bestMetrics && (
                          <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[10px] font-mono-num text-sky-200 bg-[#0E1119] p-2 rounded border border-white/8">
                            <span>Timing: {rec.bestMetrics.timingAccuracy}%</span>
                            <span>Variety: {rec.bestMetrics.comboVariety}%</span>
                            <span>Defense: {rec.bestMetrics.defensivePrecision}%</span>
                            <span>Avoid: {rec.bestMetrics.damageAvoidance}%</span>
                            <span>Tactics: {rec.bestMetrics.tacticalWeaknesses}%</span>
                            <span>Ability: {rec.bestMetrics.abilityEfficiency}%</span>
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => onStartChampionTrial?.(ch.id, championTier)}
                        className="w-full py-2 px-3 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>Begin ({championTier.toUpperCase()})</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'grandmaster' && (
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-[#141824] border border-sky-400/35">
                <div className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
                  Combat Evolution · The Grandmaster’s Challenge
                </div>
                <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                  Four Fighting-Style examinations evaluating precision, defensive timing, combo variety, and situational Signature Follow-Up branches against coordinated enemy formations.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GRANDMASTER_EXAMS.map((gm) => {
                  const rec = progress.grandmasterExamRecords?.[gm.id];
                  const kInfo = KINGDOMS[gm.kingdom];
                  return (
                    <div
                      key={gm.id}
                      className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between gap-4 ${
                        rec ? 'bg-[#151A27] border-sky-400/45' : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-medium flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: gm.accentHex }}>{gm.subtitle}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] mt-1">
                              {gm.title}
                            </h3>
                          </div>
                          {rec ? (
                            <div className="text-right shrink-0">
                              <div className="text-sm font-bold text-amber-300">Rank {rec.bestRank}</div>
                              <div className="text-[11px] text-[#9E9785] font-mono-num">{rec.bestScore} pts</div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#8E8878] shrink-0">Unexamined</span>
                          )}
                        </div>
                        <p className="text-xs text-[#C8C3B6] mt-2 leading-relaxed">{gm.description}</p>
                        <div className="mt-3 pt-2.5 border-t border-white/8 space-y-1 text-xs">
                          <div className="text-sky-200">
                            <span className="font-semibold">Signature Branch:</span> {gm.signatureBranchName} —{' '}
                            <span className="text-[#B6B0A0]">{gm.signatureBranchEffect}</span>
                          </div>
                          <div className="text-amber-200">
                            {gm.optionalObjectiveLabel}
                            {rec?.objectiveBonusMet ? ' (Cleared)' : ''}
                          </div>
                          <div className="text-[#D4A359] font-mono-num">
                            +{gm.rewardXp} XP · +{gm.rewardGold} Gold · +{gm.rewardEssence} Essence · Title: “{gm.rewardTitle}”
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => onStartGrandmasterExam?.(gm.id)}
                        className="w-full py-2.5 px-4 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Award className="w-4 h-4" />
                        <span>{rec ? 'Retake Grandmaster Exam' : 'Begin Grandmaster Exam'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'dragon_coop' && (
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-[#141824] border border-orange-400/35">
                <div className="text-xs font-semibold text-orange-300 uppercase tracking-wider">
                  Fermix · The Eternal Guardian Cooperative Dragon Trials
                </div>
                <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                  Master precision slalom flight, aerial lantern accuracy, thermal symphonies, and controlled beacon landings together with Fermix to earn Bond XP and Covenant Essence.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DRAGON_COOP_TRIALS.map((dt) => {
                  const rec = progress.dragonCoopTrialRecords?.[dt.id];
                  const kInfo = KINGDOMS[dt.kingdom];
                  return (
                    <div
                      key={dt.id}
                      className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between gap-4 ${
                        rec ? 'bg-[#151A27] border-orange-400/45' : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-medium flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: dt.accentHex }}>{dt.focus}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#9E9785]">{dt.ringCount} Beacons</span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] mt-1">
                              {dt.title}
                            </h3>
                          </div>
                          {rec ? (
                            <div className="text-right shrink-0">
                              <div className="text-sm font-bold text-amber-300">Rank {rec.bestRank}</div>
                              <div className="text-[11px] text-[#9E9785] font-mono-num">{rec.bestTimeSec}s</div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#8E8878] shrink-0">S ≤ {dt.sRankTimeSec}s</span>
                          )}
                        </div>
                        <p className="text-xs text-[#C8C3B6] mt-2 leading-relaxed">{dt.description}</p>
                        <div className="mt-3 pt-2.5 border-t border-white/8 text-xs font-mono-num text-[#D4A359]">
                          +{dt.rewardXp} XP · +{dt.rewardGold} Gold · +{dt.rewardBondXp} Bond XP · +{dt.rewardEssence} Essence
                        </div>
                      </div>
                      <button
                        onClick={() => onStartDragonCoopTrial?.(dt.id)}
                        className="w-full py-2.5 px-4 rounded bg-orange-500 hover:bg-orange-400 text-[#0B0D12] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Wind className="w-4 h-4" />
                        <span>{rec ? 'Fly Trial Again' : 'Launch with Fermix'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Expansion XIV — Dragonflight Mastery Courses (10–13) & Hidden Sky Landmarks */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
                  Expansion XIV · Dragonflight Mastery Sky-Ring Courses (Courses 10–13)
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {EXPANSION_XIV_FLIGHT_COURSES.map((fc) => {
                    const rec = progress.flightCourseRecords?.[fc.id];
                    return (
                      <div key={fc.id} className="p-4 rounded-md border border-sky-400/25 bg-[#121621] flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-[11px] text-sky-300 font-semibold">
                                {fc.difficulty} · Wind: {fc.windCondition}
                              </div>
                              <h4 className="font-display text-sm sm:text-base font-bold text-[#F5EFE2] mt-0.5">
                                {fc.name}
                              </h4>
                            </div>
                            {rec ? (
                              <span className="text-xs font-bold text-amber-300 uppercase">
                                {rec.medal} · {rec.bestTime.toFixed(1)}s
                              </span>
                            ) : (
                              <span className="text-[11px] text-[#9E9785]">Gold ≤ {fc.goldTimeSec}s</span>
                            )}
                          </div>
                          <p className="text-xs text-[#B8B2A2] mt-1">{fc.subtitle} — {fc.visibilityNote}</p>
                        </div>
                        {onStartFlightCourse && (
                          <button
                            onClick={() => onStartFlightCourse(fc.id)}
                            className="w-full py-2 px-3 rounded bg-sky-500 hover:bg-sky-400 text-[#0B0D12] font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Wind className="w-3.5 h-3.5" />
                            <span>Launch Flight Course</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {HIDDEN_SKY_LANDMARKS.map((sl) => {
                    const found = (progress.discoveredSkyLandmarks ?? []).includes(sl.id);
                    return (
                      <div key={sl.id} className="p-3 rounded border border-white/10 bg-[#10141F] text-xs">
                        <div className="font-semibold flex items-center justify-between" style={{ color: sl.accentHex }}>
                          <span>{sl.name}</span>
                          {found && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        </div>
                        <p className="text-[11px] text-[#9E9785] mt-1">
                          {found ? sl.description : `Alt ~${sl.pos.y}m · Fly high above ${KINGDOMS[sl.kingdom].name}`}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'covenant' && (
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-[#141824] border border-[#D4A359]/45 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#F5B942] uppercase tracking-wider">
                      Five Flames Mastery · Ancient Covenant Challenges
                    </div>
                    <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                      Optional kingdom-forged trials honoring the Five Flames as living promises. Harmonize three Ancient Oath Pylons amidst elite defenders and triumph over each Covenant Guardian to earn Covenant Essence, regalia, and titles.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="px-3 py-1.5 rounded bg-[#0E1119] border border-[#D4A359]/40 font-mono-num text-xs text-[#F5D69B]">
                      {progress.covenantEssence ?? 0} Covenant Essence
                    </div>
                    <button
                      type="button"
                      onClick={() => setCovenantAscended((v) => !v)}
                      className={`px-3 py-1.5 rounded border text-xs font-bold cursor-pointer ${
                        covenantAscended
                          ? 'bg-[#3A1A14] border-[#F97316] text-[#FDE68A]'
                          : 'bg-[#161B28] border-white/15 text-[#CBD5E1]'
                      }`}
                    >
                      {covenantAscended ? 'Mode: Ascended (1.6x Essence)' : 'Mode: Standard'}
                    </button>
                  </div>
                </div>

                {/* 4 Optional Covenant Modifiers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
                  {COVENANT_TRIAL_MODIFIERS.map((mod) => {
                    const active = covenantMods.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleCovenantMod(mod.id)}
                        className={`text-left p-2.5 rounded border cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#281C14] border-[#F5B942] text-[#FEF3C7]'
                            : 'bg-[#0E1119] border-white/10 text-[#C8C2B4] hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                          <span>{mod.name}</span>
                          <span className="font-mono-num text-[10px] text-[#5CC9B3]">
                            +{mod.bonusEssence} Ess
                          </span>
                        </div>
                        <div className="text-[10px] font-mono-num mt-0.5" style={{ color: mod.accentHex }}>
                          {mod.shortTag} · +{mod.bonusGoldPct}% Gold
                        </div>
                        <p className="text-[10px] text-[#9E9785] mt-1 leading-snug">{mod.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ANCIENT_COVENANT_TRIALS.map((trial) => {
                  const rec = progress.covenantTrialRecords?.[trial.id];
                  const kInfo = KINGDOMS[trial.kingdom];
                  const hasCos = progress.inventory.unlockedCosmetics.includes(trial.rewardCosmeticId);
                  return (
                    <div
                      key={trial.id}
                      className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between gap-4 ${
                        rec?.ascendedCleared
                          ? 'bg-[#171C2A] border-[#F5B942]/60'
                          : rec
                          ? 'bg-[#141925] border-[#5CC9B3]/45'
                          : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[11px] flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#F5B942] font-medium">{trial.promiseName}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="font-mono-num text-[#9E9785]">Rec. Lv {trial.recommendedLevel}</span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] mt-1">
                              {trial.title}
                            </h3>
                          </div>
                          {rec ? (
                            <div className="text-right shrink-0">
                              <div className="font-mono-num text-xs font-bold text-[#FDE047]">
                                Rank {rec.bestRank} {rec.ascendedCleared ? '★ Asc' : ''}
                              </div>
                              <div className="font-mono-num text-[11px] text-[#9E9785]">
                                Best {rec.bestTimeSec}s
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#8E8878] shrink-0">Unclaimed</span>
                          )}
                        </div>

                        <p className="text-xs italic text-[#F5D69B] mt-2">{trial.promiseQuote}</p>
                        <p className="text-xs text-[#C8C3B6] leading-relaxed mt-1.5">{trial.environmentSummary}</p>

                        <div className="mt-3 pt-2.5 border-t border-white/8 text-xs space-y-1">
                          <div className="text-[#5CC9B3]">
                            <span className="font-semibold">Puzzle:</span> {trial.puzzleDescription}
                          </div>
                          <div className="text-[#D8D2C5]">
                            <span className="text-[#9E9785]">Guardian:</span>{' '}
                            <span className="font-semibold text-[#F5EFE2]">{trial.guardianName}</span>{' '}
                            <span className="text-[#9E9785]">({trial.guardianTitle})</span>
                          </div>
                          <div className="font-mono-num text-[11px] text-[#D4A359] flex flex-wrap gap-x-2">
                            <span>+{trial.rewardEssence} Essence</span>
                            <span>·</span>
                            <span>+{trial.rewardGold}g</span>
                            <span>·</span>
                            <span className={hasCos ? 'text-[#5CC9B3]' : 'text-[#F5D69B]'}>
                              {trial.rewardCosmeticName} {hasCos ? '(Owned)' : ''}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        disabled={!onStartCovenantTrial}
                        onClick={() => onStartCovenantTrial?.(trial.id, covenantAscended, covenantMods)}
                        className="w-full py-2.5 px-4 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Flame className="w-4 h-4" />
                        <span>
                          {covenantAscended ? 'Enter Ascended Covenant Trial' : 'Enter Covenant Trial'}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'eternal_crucible' && (
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-[#141824] border border-[#F5B942]/45 flex flex-wrap items-center justify-between gap-3">
                <div className="max-w-2xl">
                  <div className="text-xs font-semibold text-[#F5B942] uppercase tracking-wider">
                    Legendary Endgame · The Eternal Crucible
                  </div>
                  <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                    Multi-stage pinnacle gauntlets testing Style Mastery, Dragon Co-op Synergy, Survival Endurance, and the Ascension Apex. Earn S/A/B/C performance ranks, Covenant Essence, and Eternal Embers.
                  </p>
                </div>
                <div className="font-mono-num text-xs bg-[#0E1119] border border-white/10 px-3 py-2 rounded shrink-0 space-y-0.5">
                  <div className="text-[#F5D69B]">{progress.covenantEssence ?? 0} Covenant Essence</div>
                  <div className="text-[#FB923C]">{progress.eternalEmbers ?? 0} Eternal Embers</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ETERNAL_CRUCIBLE_GAUNTLETS.map((g) => {
                  const rec = progress.eternalCrucibleRecords?.[g.id];
                  const kInfo = KINGDOMS[g.kingdom];
                  const hasCos = Boolean(
                    g.rewardCosmeticId &&
                      progress.inventory.unlockedCosmetics.includes(g.rewardCosmeticId)
                  );
                  return (
                    <div
                      key={g.id}
                      className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between gap-4 ${
                        rec?.bestRank === 'S'
                          ? 'bg-[#191B2B] border-[#FDE047]/65'
                          : rec
                          ? 'bg-[#151A27] border-[#D4A359]/45'
                          : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[11px] flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#F5B942] font-semibold">{g.modeTag}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="font-mono-num text-[#9E9785]">Rec. Lv {g.recommendedLevel}</span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] mt-1">
                              {g.title}
                            </h3>
                          </div>
                          {rec ? (
                            <div className="text-right shrink-0">
                              <div className="font-mono-num text-sm font-extrabold text-[#FDE047]">
                                Rank {rec.bestRank}
                              </div>
                              <div className="font-mono-num text-[11px] text-[#9E9785]">
                                {rec.bestTimeSec}s · {rec.clears} Clear{rec.clears === 1 ? '' : 's'}
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#8E8878] shrink-0">Unranked</span>
                          )}
                        </div>

                        <p className="text-xs text-[#C8C3B6] leading-relaxed mt-2">{g.description}</p>

                        <div className="mt-3 pt-2.5 border-t border-white/8 text-xs space-y-1.5">
                          <div className="text-[#5CC9B3]">
                            <span className="font-semibold">Style Condition:</span> {g.styleConditionLabel}
                          </div>
                          <div className="text-[11px] text-[#A8A18F]">
                            <span className="text-[#F5EFE2] font-semibold">{g.stages.length} Stages:</span>{' '}
                            {g.stages.map((s) => s.label).join(' → ')}
                          </div>
                          <div className="font-mono-num text-[11px] text-[#D4A359] flex flex-wrap gap-x-2">
                            <span>S-Rank ≤ {g.sRankTimeSec}s</span>
                            <span>·</span>
                            <span>+{g.rewardEssence} Essence</span>
                            <span>·</span>
                            <span className="text-[#FB923C]">+{g.rewardEternalEmbers} Embers</span>
                            {g.rewardCosmeticName && (
                              <>
                                <span>·</span>
                                <span className={hasCos ? 'text-[#5CC9B3]' : 'text-[#F5D69B]'}>
                                  {g.rewardCosmeticName} {hasCos ? '(Owned)' : ''}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        disabled={!onStartEternalCrucible}
                        onClick={() => onStartEternalCrucible?.(g.id)}
                        className="w-full py-2.5 px-4 rounded bg-gradient-to-r from-[#D4A359] to-[#EA580C] hover:brightness-110 text-[#0B0D12] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Crown className="w-4 h-4" />
                        <span>{rec ? 'Challenge Personal Best' : 'Enter Eternal Crucible'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'war_of_dragons' && (
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-[#141824] border border-[#D4A359]/35 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#F5B942] uppercase tracking-wider">
                    Ultimate Expansion VII · Rise of the Eternal Champion
                  </div>
                  <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                    Lead Fermix and your companions into large-scale kingdom battles against elite
                    enemy Commanders, siege devices, and coordinated warbands. Earn Dragonsteel,
                    Ember Cores, Hero Combat Mastery techniques, and legendary titles.
                  </p>
                </div>
                <div className="font-mono-num text-xs text-[#F5D69B] bg-[#0E1119] border border-white/10 px-3 py-2 rounded shrink-0">
                  <div>{progress.warMaterials?.dragonsteel ?? 0} Dragonsteel</div>
                  <div className="text-[#FB923C]">{progress.warMaterials?.emberCores ?? 0} Ember Cores</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {WAR_ENCOUNTERS.map((war) => {
                  const rec = progress.completedWarEncounters?.[war.id];
                  const isCompleted = Boolean(rec && rec.completions > 0);
                  const kInfo = KINGDOMS[war.kingdom];
                  const hasCos = progress.inventory.unlockedCosmetics.includes(war.rewardCosmeticId);
                  const techDef = war.unlockTechniqueId
                    ? COMBAT_TECHNIQUES.find((t) => t.id === war.unlockTechniqueId)
                    : null;
                  const hasTech = Boolean(
                    war.unlockTechniqueId &&
                      (progress.unlockedTechniques ?? []).includes(war.unlockTechniqueId)
                  );

                  return (
                    <div
                      key={war.id}
                      className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between gap-4 ${
                        isCompleted
                          ? 'bg-[#151A27] border-[#D4A359]/50'
                          : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[11px] flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#FB923C] font-medium">{war.factionName}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="font-mono-num text-[#9E9785]">
                                Rec. Lv {war.recommendedLevel}
                              </span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] mt-1">
                              {war.title}
                            </h3>
                          </div>
                          {isCompleted && rec ? (
                            <div className="text-right shrink-0">
                              <div className="inline-flex items-center gap-1 text-xs font-bold text-[#5CC9B3]">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Victory</span>
                              </div>
                              <div className="text-[11px] text-[#9E9785] font-mono-num">
                                Best {rec.bestTimeSec}s{rec.bonusCleared ? ' · ★ Bonus' : ''}
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#8E8878] shrink-0">Active Front</span>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm text-[#C8C3B6] leading-relaxed mt-2">
                          {war.description}
                        </p>

                        <div className="mt-3 pt-3 border-t border-white/8 text-xs space-y-1.5">
                          <div className="text-[#D8D2C5] flex flex-wrap gap-x-2 gap-y-0.5">
                            <span className="text-[#9E9785]">Commander:</span>
                            <span className="font-semibold text-[#F5EFE2]">
                              {war.commanderName}
                            </span>
                            <span className="text-[#9E9785]">({war.commanderTitle})</span>
                          </div>
                          <div className="text-[#C8C3B6]">
                            <span className="text-[#D4A359] font-semibold">Primary: </span>
                            {war.primaryObjectiveText}
                          </div>
                          <div className="text-[#A8A18F]">
                            <span className="text-[#5CC9B3] font-semibold">Bonus Tactic: </span>
                            {war.optionalObjectiveText}
                          </div>
                          <div className="text-[#D4A359] font-mono-num flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-1">
                            <span>+{war.rewardXp} XP</span>
                            <span>·</span>
                            <span>+{war.rewardGold}g</span>
                            <span>·</span>
                            <span className="text-[#E2E8F0]">+{war.rewardDragonsteel} Dragonsteel</span>
                            <span>·</span>
                            <span className="text-[#FB923C]">+{war.rewardEmberCores} Ember Cores</span>
                          </div>
                          <div className="text-[11px] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className={hasCos ? 'text-[#5CC9B3]' : 'text-[#F5D69B]'}>
                              Regalia: {war.rewardCosmeticName} {hasCos ? '(Unlocked)' : ''}
                            </span>
                            {techDef && (
                              <>
                                <span className="text-[#6E695E]">·</span>
                                <span className={hasTech ? 'text-[#5CC9B3]' : 'text-[#F5B942]'}>
                                  Technique: {techDef.name} {hasTech ? '(Mastered)' : ''}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        disabled={!onStartWarEncounter}
                        onClick={() => onStartWarEncounter?.(war.id)}
                        className="w-full py-2.5 px-4 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Swords className="w-4 h-4" />
                        <span>{isCompleted ? 'Replay War Encounter' : 'Launch War Battle'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'training_arena' && (
            <div className="space-y-5">
              <div className="p-4 rounded-md bg-[#141824] border border-[#5CC9B3]/35 flex flex-wrap items-center justify-between gap-3">
                <div className="max-w-2xl">
                  <div className="text-xs font-semibold text-[#5CC9B3] uppercase tracking-wider">
                    Tiered Combat Training Arena · Beginner to Legendary
                  </div>
                  <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                    Hone directional combos, flanking, Heavy-to-Magic cancels, multi-enemy tactics,
                    and adaptive Sovereign Sentinel patterns with zero risk to campaign progress.
                  </p>
                </div>
                <div className="font-mono-num text-xs bg-[#0E1119] border border-white/10 px-3 py-2 rounded shrink-0 space-y-0.5">
                  <div className="text-[#5CC9B3]">
                    Best Accuracy: {progress.combatRecords?.highestAccuracyPct ?? 0}%
                  </div>
                  <div className="text-[#F5B942]">
                    Longest Combo: {progress.combatRecords?.longestCombo ?? 0} Hits
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {TRAINING_DRILLS.map((drill) => {
                  const done = (progress.completedTrainingDrills ?? []).includes(drill.id);
                  const bestRec = progress.trainingDrillRecords?.[drill.id];
                  const techDef = drill.unlockTechniqueId
                    ? COMBAT_TECHNIQUES.find((t) => t.id === drill.unlockTechniqueId)
                    : null;
                  const tierColor =
                    drill.tier === 'Legendary'
                      ? '#F59E0B'
                      : drill.tier === 'Advanced'
                      ? '#F97316'
                      : drill.tier === 'Intermediate'
                      ? '#38BDF8'
                      : '#5CC9B3';
                  return (
                    <div
                      key={drill.id}
                      className={`p-4 rounded-md border flex flex-col justify-between gap-3.5 ${
                        done
                          ? 'bg-[#151D26] border-[#5CC9B3]/50'
                          : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-semibold flex items-center gap-1.5">
                              <span style={{ color: tierColor }}>{drill.tier}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#9E9785] font-normal">{drill.subtitle}</span>
                            </div>
                            <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-0.5">
                              {drill.title}
                            </h3>
                          </div>
                          {bestRec ? (
                            <span className="px-1.5 py-0.5 rounded bg-[#0E1119] border border-[#D4A359]/45 font-mono-num text-xs font-bold text-[#F5B942] shrink-0">
                              Rank {bestRec.grade}
                            </span>
                          ) : done ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5CC9B3] shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Cleared
                            </span>
                          ) : null}
                        </div>
                        <p className="text-xs text-[#C8C3B6] leading-relaxed mt-2">
                          {drill.description}
                        </p>
                        <div className="mt-3 pt-2.5 border-t border-white/8 text-xs space-y-1">
                          <div className="text-[#F5EFE2] font-medium">
                            Objective: <span className="text-[#D4A359]">{drill.goalLabel}</span>
                          </div>
                          <div className="font-mono-num text-[11px] text-[#A8A18F]">
                            +{drill.rewardXp} XP · +{drill.rewardGold} Gold
                          </div>
                          {bestRec && (
                            <div className="font-mono-num text-[11px] text-[#5CC9B3]">
                              Best {bestRec.bestTimeSec}s · Acc {bestRec.bestAccuracyPct}% · Variety {bestRec.bestVarietyScore}
                            </div>
                          )}
                          {techDef && (
                            <div className="text-[11px] text-[#F5B942]">
                              Unlocks: {techDef.name} ({techDef.inputHint})
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        disabled={!onStartTrainingDrill}
                        onClick={() => onStartTrainingDrill?.(drill.id)}
                        className="w-full py-2 px-3 rounded bg-[#1A2932] hover:bg-[#233844] border border-[#5CC9B3]/55 text-[#99F6E4] font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Crosshair className="w-3.5 h-3.5" />
                        <span>{done ? 'Retry for Rank S' : 'Start Challenge'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Hero Combat Mastery Technique Overview */}
              <div className="p-4 rounded-md bg-[#111520] border border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-[#F5EFE2]">
                    Hero Combat Mastery Techniques ({(progress.unlockedTechniques ?? []).length}/
                    {COMBAT_TECHNIQUES.length})
                  </h4>
                  <span className="text-[11px] text-[#9E9785]">
                    Active immediately across all battles once unlocked
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {COMBAT_TECHNIQUES.map((tech) => {
                    const unlocked = (progress.unlockedTechniques ?? []).includes(tech.id);
                    return (
                      <div
                        key={tech.id}
                        className={`p-3 rounded border text-xs ${
                          unlocked
                            ? 'bg-[#171E2C] border-[#D4A359]/45'
                            : 'bg-[#0E1119] border-white/8 opacity-75'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#F5EFE2]">{tech.name}</span>
                          <span
                            className={`text-[10px] font-mono-num ${
                              unlocked ? 'text-[#5CC9B3]' : 'text-[#8E8878]'
                            }`}
                          >
                            {unlocked ? 'UNLOCKED' : 'LOCKED'}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono-num text-[#F5B942] mt-0.5">
                          {tech.inputHint}
                        </div>
                        <p className="text-[11px] text-[#B6B0A0] mt-1 leading-snug">
                          {unlocked ? tech.description : tech.unlockHint}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'kingdoms' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TRIALS_OF_KINGDOMS.map(renderTrialCard)}
            </div>
          )}

          {tab === 'dragon_arena' && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-[#B8B2A2]">
                Master aerial dragon-vs-dragon duels and hybrid sword-and-flame gauntlets across Drakemoor, the Skyborne Ruins, and the Forgotten Realms.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DRAGON_ARENA_CHALLENGES.map((arena) => {
                  const rec = progress.dragonArenaRecords?.[arena.id];
                  const kInfo = KINGDOMS[arena.kingdom];
                  const hasCos = progress.inventory.unlockedCosmetics.includes(arena.rewardCosmeticId);
                  return (
                    <div
                      key={arena.id}
                      className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between gap-4 ${
                        rec ? 'bg-[#151A27] border-[#D4A359]/45' : 'bg-[#121621] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] flex items-center gap-1.5 flex-wrap">
                              <span style={{ color: kInfo.accentHex }}>{kInfo.name}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="text-[#F5B942] font-medium">{arena.modeLabel}</span>
                              <span className="text-[#6E695E]">·</span>
                              <span className="font-mono-num text-[#9E9785]">Rec. Lv {arena.recommendedLevel}</span>
                            </div>
                            <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] mt-1">
                              {arena.title}
                            </h3>
                          </div>
                          {rec ? (
                            <div className="text-right shrink-0">
                              <div className="text-xs font-bold uppercase text-[#F5B942] font-mono-num">{rec.medal}</div>
                              <div className="text-[11px] text-[#9E9785] font-mono-num">{rec.bestTimeSec}s</div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#8E8878]">Unclaimed</span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-[#C8C3B6] leading-relaxed mt-2">
                          {arena.description}
                        </p>
                        <div className="mt-3 pt-3 border-t border-white/8 text-xs text-[#D4A359] font-mono-num flex flex-wrap gap-x-2 gap-y-0.5">
                          <span>{arena.waves} Waves</span>
                          <span>·</span>
                          <span>Gold ≤ {arena.goldTimeSec}s</span>
                          <span>·</span>
                          <span>+{arena.rewardXp} XP</span>
                          <span>·</span>
                          <span>+{arena.rewardGold} Gold</span>
                          <span>·</span>
                          <span className={hasCos ? 'text-[#5CC9B3]' : 'text-[#F5D69B]'}>
                            {arena.rewardCosmeticName} {hasCos ? '(Unlocked)' : ''}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => onStartDragonArena(arena.id)}
                        className="w-full py-2.5 px-4 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Wind className="w-4 h-4" />
                        <span>{rec ? 'Replay Dragon Arena' : 'Enter Dragon Arena'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'guardians' && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-[#B8B2A2]">
                Optional endgame duels against ancient echoes of the First Covenant. Victory grants
                prestige Wardrobe appearances and high gold bounties.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {GUARDIAN_TRIALS.map(renderTrialCard)}
              </div>
            </div>
          )}

          {tab === 'rematches' && (
            <div className="space-y-4">
              {/* Expansion X + XI — 8 Legendary Crucible Modifiers */}
              <div className="p-4 rounded-md bg-[#141824] border border-[#D4A359]/35 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#F5B942]">
                      Legendary Crucible Modifiers ({selectedModifiers.length}/{ALL_CRUCIBLE_MODIFIERS.length} Active)
                    </div>
                    <p className="text-[11px] text-[#B8B2A2] mt-0.5">
                      Stack optional challenge modifiers onto Standard or Mythic Boss Rematches to earn Gold, Aether Shards, and Eternal Embers for +9/+10 Eternal Forging.
                    </p>
                  </div>
                  <div className="font-mono-num text-xs text-right">
                    {selectedModifiers.length > 0 ? (
                      <div className="font-bold text-[#5CC9B3]">
                        +{totalModGoldPct}% Gold · +{totalModShards} Shards · +{previewEmbersStd}/{previewEmbersMythic} Embers
                      </div>
                    ) : (
                      <div className="text-[#FDE047]">
                        Eternal Embers Held: {progress.eternalEmbers ?? 0}
                      </div>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {ALL_CRUCIBLE_MODIFIERS.map((mod) => {
                    const active = selectedModifiers.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleModifier(mod.id)}
                        className={`text-left p-2.5 rounded border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#261D14] border-[#F5B942] text-[#FEF3C7]'
                            : 'bg-[#0E1119] border-white/10 text-[#C8C2B4] hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                          <span>{mod.name}</span>
                          <span className="font-mono-num text-[10px] text-[#5CC9B3]">
                            +{mod.bonusGoldPct}%g
                          </span>
                        </div>
                        <div className="text-[10px] font-mono-num mt-0.5" style={{ color: mod.accentHex }}>
                          {mod.shortTag}
                        </div>
                        <p className="text-[10px] text-[#9E9785] mt-1 leading-snug">
                          {mod.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {BOSS_CODEX_ENTRIES.map((boss) => {
                  const defeatedInStory = progress.defeatedBosses.includes(boss.id);
                  const defeatedMythic = (progress.defeatedMythicBosses ?? []).includes(boss.id);
                  const clearedMods = progress.completedBossModifiers?.[boss.id] ?? [];
                  const cRec = progress.crucibleRecords?.[boss.id];
                  const weaknessFound = (progress.discoveredBossWeaknesses ?? []).includes(boss.id);
                  const kInfo = KINGDOMS[boss.kingdom];
                  const profile = getBossTacticalProfile(boss.id);
                  return (
                    <div
                      key={boss.id}
                      className={`p-4 rounded-md border flex flex-col justify-between gap-3 ${
                        defeatedMythic
                          ? 'bg-[#171926] border-[#F5B942]/50'
                          : 'bg-[#131722] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span style={{ color: kInfo.accentHex }}>
                            {kInfo.name} {boss.isWorldBoss ? '· World Boss' : ''}
                          </span>
                          <span className={defeatedMythic ? 'text-[#F5B942] font-semibold' : defeatedInStory ? 'text-[#5CC9B3]' : 'text-[#9E9785]'}>
                            {defeatedMythic ? 'Mythic Cleared' : defeatedInStory ? 'Vanquished' : 'Active Threat'}
                          </span>
                        </div>
                        <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-1">
                          {boss.name}
                        </h3>
                        <div className="text-[11px] text-[#B6B0A0]">
                          {boss.title}
                          {clearedMods.length > 0 && (
                            <span className="ml-1.5 font-mono-num text-[#5CC9B3]">
                              · {clearedMods.length} Mod{clearedMods.length > 1 ? 's' : ''} Cleared
                            </span>
                          )}
                        </div>
                        {cRec && (
                          <div className="mt-1.5 px-2 py-1 rounded bg-[#0E1119] border border-[#D4A359]/30 text-[10px] font-mono-num text-[#FDE047] flex items-center justify-between gap-2">
                            <span>Crucible Rank {cRec.bestRank}</span>
                            <span className="text-[#CBD5E1]">
                              Best {cRec.bestTimeSec}s · Max {cRec.maxModifiers} Mods
                            </span>
                          </div>
                        )}
                        <p className="text-xs text-[#C8C3B6] mt-2 leading-relaxed">{boss.lore}</p>
                        {profile && (
                          <div className="mt-2 pt-2 border-t border-white/8 text-[11px] space-y-1">
                            <div className="text-[#5CC9B3]">
                              <span className="font-semibold">
                                {weaknessFound ? 'Weakness Exploited:' : 'Weakness:'}
                              </span>{' '}
                              {profile.weaknessLabel}
                            </div>
                            <div className="text-[#F87171]">
                              <span className="font-semibold">Strength:</span> {profile.strengthLabel}
                            </div>
                            <div className="text-[#F5D69B]">
                              <span className="font-semibold">Fermix Coop:</span> {profile.fermixCoopTip}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => onStartBossRematch(boss.id, false, selectedModifiers)}
                          className="py-2 px-2.5 rounded bg-[#1E2434] hover:bg-[#2A334A] border border-white/15 text-xs font-semibold text-[#F5E6C8] flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Flame className="w-3.5 h-3.5 text-[#D4A359]" />
                          <span>Rematch</span>
                        </button>
                        <button
                          onClick={() => onStartBossRematch(boss.id, true, selectedModifiers)}
                          className="py-2 px-2.5 rounded bg-[#2B1B18] hover:bg-[#3B231D] border border-[#F5B942]/50 text-xs font-semibold text-[#F5D69B] flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Skull className="w-3.5 h-3.5 text-[#F97316]" />
                          <span>Mythic</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'endless' && (
            <div className="max-w-2xl mx-auto p-6 rounded-md bg-[#131722] border border-[#D4A359]/35 space-y-5">
              <div>
                <div className="text-xs text-[#D4A359] tracking-wide">
                  Aurevian Arena · Escalating Survival
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F5EFE2] mt-1">
                  Endless Flame Challenge
                </h3>
                <p className="text-sm text-[#C8C3B6] leading-relaxed mt-2">
                  Face escalating waves of royal constructs, shadow raiders, volcanic champions,
                  and arena bosses. Between every wave your vitality and Aether recover partially,
                  and every cleared wave increases your score, gold bounty, and wave record.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded bg-[#0E1119] border border-white/10">
                  <div className="text-xs text-[#9E9785]">Best Wave Reached</div>
                  <div className="font-mono-num text-2xl font-bold text-[#F5B942] mt-1">
                    Wave {progress.endlessBestWave}
                  </div>
                </div>
                <div className="p-4 rounded bg-[#0E1119] border border-white/10">
                  <div className="text-xs text-[#9E9785]">Highest Arena Score</div>
                  <div className="font-mono-num text-2xl font-bold text-[#5CC9B3] mt-1">
                    {progress.endlessBestScore}
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#A8A18F]">
                Milestone Reward: Reach <span className="text-[#F5D69B] font-semibold">Wave 5</span>{' '}
                to unlock the <span className="text-[#F5D69B]">Eternal Dawn Blade Style</span> and
                the <span className="text-[#F5D69B]">Unbroken Flame</span> achievement.
              </div>

              <button
                onClick={onStartEndless}
                className="w-full py-3 px-5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <InfinityIcon className="w-4 h-4" />
                <span>Enter Endless Arena</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
