import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Flame,
  Gift,
  Music,
  Play,
  Sparkles,
  Target,
  Trophy,
  Utensils,
  X,
} from 'lucide-react';
import {
  FESTIVAL_TOKEN_REWARDS,
  GRAND_FESTIVAL_ACTIVITIES,
} from '../game/eternalWorldData';
import { KingdomId, PlayerProgress } from '../game/types';

interface FestivalArenaModalProps {
  progress: PlayerProgress;
  initialKingdom?: KingdomId;
  onClose: () => void;
  onCompleteActivity: (activityId: string, score: number, tokensEarned: number) => void;
  onRedeemReward: (rewardId: string) => void;
  onCelebrateInWorld: (kingdom: KingdomId) => void;
}

const CHIME_LABELS = ['Dawn', 'Silver', 'Mist', 'Star'];
const CHIME_COLORS = ['#f5b942', '#2dd4bf', '#a855f7', '#38bdf8'];

function createSolvableLanternGrid(): boolean[] {
  // Start with all 9 lit and apply 4 random cross-toggles so every puzzle is 100% solvable
  const grid = Array(9).fill(true);
  const toggles = [0, 2, 4, 6, 8];
  const picks = [1, 3, 5, 7];
  const seed = [...picks, toggles[Math.floor(Math.random() * toggles.length)]].slice(0, 3);
  for (const idx of seed) {
    applyCrossToggle(grid, idx);
  }
  return grid;
}

function applyCrossToggle(grid: boolean[], idx: number): boolean[] {
  const r = Math.floor(idx / 3);
  const c = idx % 3;
  const dirs = [
    [0, 0],
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  for (const [dr, dc] of dirs) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) {
      grid[nr * 3 + nc] = !grid[nr * 3 + nc];
    }
  }
  return grid;
}

export const FestivalArenaModal: React.FC<FestivalArenaModalProps> = ({
  progress,
  initialKingdom = 'aurevian',
  onClose,
  onCompleteActivity,
  onRedeemReward,
  onCelebrateInWorld,
}) => {
  const [viewMode, setViewMode] = useState<'games' | 'shop'>('games');
  const [selectedKingdom, setSelectedKingdom] = useState<KingdomId>(initialKingdom);
  const [foodTasted, setFoodTasted] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<{
    title: string;
    score: number;
    tokens: number;
  } | null>(null);

  const activity =
    GRAND_FESTIVAL_ACTIVITIES.find((a) => a.kingdom === selectedKingdom) ??
    GRAND_FESTIVAL_ACTIVITIES[0];

  // --- Shared Round State ---
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(14);

  // --- Archery & Obstacle Rings targets ---
  const [targets, setTargets] = useState<Array<{ id: number; x: number; y: number; value: number }>>([]);
  const nextTargetId = useRef(1);

  // --- Music Chimes Simon sequence ---
  const [chimeSeq, setChimeSeq] = useState<number[]>([]);
  const [chimeInput, setChimeInput] = useState<number[]>([]);
  const [chimeFlash, setChimeFlash] = useState<number | null>(null);
  const [chimeRound, setChimeRound] = useState(1);

  // --- Ebonreach 3x3 Lantern Board ---
  const [lanternGrid, setLanternGrid] = useState<boolean[]>(() => createSolvableLanternGrid());
  const [lanternMoves, setLanternMoves] = useState(0);

  // --- Drakemoor Anvil Rhythm Bar ---
  const [anvilPos, setAnvilPos] = useState(50);
  const [anvilStrikesLeft, setAnvilStrikesLeft] = useState(6);
  const [anvilFeedback, setAnvilFeedback] = useState<string>('Strike when the spark enters the golden zone!');

  const finishRound = (finalScore: number) => {
    setPlaying(false);
    const tokens =
      finalScore >= activity.targetScoreForGold
        ? 3
        : finalScore >= Math.round(activity.targetScoreForGold * 0.65)
        ? 2
        : 1;
    setLastResult({ title: activity.activityTitle, score: finalScore, tokens });
    onCompleteActivity(activity.id, finalScore, tokens);
  };

  // Timer for Archery & Obstacle Rings
  useEffect(() => {
    if (!playing) return;
    if (activity.activityKind !== 'archery' && activity.activityKind !== 'obstacle_rings') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
      setTargets((prev) => {
        if (prev.length < 3) {
          const nid = nextTargetId.current++;
          return [
            ...prev,
            {
              id: nid,
              x: 12 + Math.floor(Math.random() * 76),
              y: 16 + Math.floor(Math.random() * 64),
              value: Math.random() < 0.35 ? 25 : 15,
            },
          ];
        }
        return prev;
      });
    }, 900);
    return () => window.clearInterval(id);
  }, [playing, activity.activityKind]);

  useEffect(() => {
    if (
      playing &&
      (activity.activityKind === 'archery' || activity.activityKind === 'obstacle_rings') &&
      timeLeft <= 0
    ) {
      finishRound(score);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, playing]);

  // Oscillator for Anvil Rhythm
  useEffect(() => {
    if (!playing || activity.activityKind !== 'anvil_rhythm') return;
    let frameId = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = (now - start) * 0.0036;
      setAnvilPos(50 + Math.sin(t) * 44);
      frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [playing, activity.activityKind]);

  const playChimePreview = (seq: number[]) => {
    seq.forEach((pad, idx) => {
      window.setTimeout(() => {
        setChimeFlash(pad);
        window.setTimeout(() => setChimeFlash(null), 320);
      }, 420 * (idx + 1));
    });
  };

  const startActivity = () => {
    setLastResult(null);
    setScore(0);
    setPlaying(true);

    if (activity.activityKind === 'archery' || activity.activityKind === 'obstacle_rings') {
      setTimeLeft(14);
      setTargets([
        { id: nextTargetId.current++, x: 28, y: 42, value: 25 },
        { id: nextTargetId.current++, x: 68, y: 55, value: 15 },
      ]);
    } else if (activity.activityKind === 'music_chimes') {
      const seq = [0, 1, 2].map(() => Math.floor(Math.random() * 4));
      setChimeRound(1);
      setChimeSeq(seq);
      setChimeInput([]);
      playChimePreview(seq);
    } else if (activity.activityKind === 'board_strategy') {
      setLanternGrid(createSolvableLanternGrid());
      setLanternMoves(0);
    } else if (activity.activityKind === 'anvil_rhythm') {
      setAnvilStrikesLeft(6);
      setAnvilFeedback('Strike on the golden center zone!');
    }
  };

  const handleHitTarget = (tid: number, val: number) => {
    if (!playing) return;
    setScore((s) => s + val);
    setTargets((prev) => [
      ...prev.filter((t) => t.id !== tid),
      {
        id: nextTargetId.current++,
        x: 12 + Math.floor(Math.random() * 76),
        y: 16 + Math.floor(Math.random() * 64),
        value: Math.random() < 0.35 ? 25 : 15,
      },
    ]);
  };

  const handleChimeTap = (padIdx: number) => {
    if (!playing || chimeFlash !== null) return;
    setChimeFlash(padIdx);
    window.setTimeout(() => setChimeFlash(null), 180);
    const nextIn = [...chimeInput, padIdx];
    const stepIdx = nextIn.length - 1;
    if (chimeSeq[stepIdx] !== padIdx) {
      finishRound(Math.max(40, score));
      return;
    }
    const gained = score + 15;
    setScore(gained);
    if (nextIn.length >= chimeSeq.length) {
      if (chimeRound >= 3) {
        finishRound(gained + 30);
      } else {
        const nextR = chimeRound + 1;
        const nextSeq = [...chimeSeq, Math.floor(Math.random() * 4)];
        setChimeRound(nextR);
        setChimeSeq(nextSeq);
        setChimeInput([]);
        playChimePreview(nextSeq);
      }
    } else {
      setChimeInput(nextIn);
    }
  };

  const handleLanternClick = (idx: number) => {
    if (!playing) return;
    const next = applyCrossToggle([...lanternGrid], idx);
    const moves = lanternMoves + 1;
    setLanternGrid(next);
    setLanternMoves(moves);
    if (next.every(Boolean)) {
      const calcScore = Math.max(70, 150 - moves * 8);
      setScore(calcScore);
      finishRound(calcScore);
    }
  };

  const handleAnvilStrike = () => {
    if (!playing || anvilStrikesLeft <= 0) return;
    const dist = Math.abs(anvilPos - 50);
    let pts = 8;
    let msg = 'Glancing Blow (+8)';
    if (dist <= 9) {
      pts = 30;
      msg = 'Perfect Golden Temper! (+30)';
    } else if (dist <= 20) {
      pts = 18;
      msg = 'Clean Hammer Strike (+18)';
    }
    const nextScore = score + pts;
    const rem = anvilStrikesLeft - 1;
    setScore(nextScore);
    setAnvilStrikesLeft(rem);
    setAnvilFeedback(msg);
    if (rem <= 0) {
      finishRound(nextScore);
    }
  };

  const bestRecord = progress.festivalMinigameRecords?.[activity.id];
  const tokens = progress.festivalTokens ?? 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6">
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-amber-500/35 bg-[#0d0f17] text-stone-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/20 bg-[#141724] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-400/45 bg-amber-500/15 text-amber-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold tracking-wide text-amber-100">
                The Grand Kingdom Celebration
              </h2>
              <p className="text-xs text-stone-400">
                5 Regional Festival Games · {tokens} Festival Tokens · Replayable Anytime
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode(viewMode === 'games' ? 'shop' : 'games')}
              className="flex items-center gap-1.5 rounded-lg border border-amber-400/45 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/30"
            >
              <Gift className="h-3.5 w-3.5" />
              {viewMode === 'games' ? `Token Shop (${tokens})` : 'Back to Games'}
            </button>
            <button
              onClick={onClose}
              className="rounded-lg border border-stone-700 bg-stone-800/80 p-2 text-stone-300 hover:border-amber-400/50 hover:text-amber-200"
              aria-label="Close Festival Pavilion"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Kingdom Selector Strip */}
        {viewMode === 'games' && (
          <div className="flex flex-wrap gap-1.5 border-b border-stone-800 bg-[#10131e] px-4 py-2">
            {GRAND_FESTIVAL_ACTIVITIES.map((act) => {
              const active = act.kingdom === selectedKingdom;
              const rec = progress.festivalMinigameRecords?.[act.id];
              return (
                <button
                  key={act.id}
                  onClick={() => {
                    setSelectedKingdom(act.kingdom);
                    setPlaying(false);
                    setLastResult(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border border-amber-400/50 bg-amber-500/20 text-amber-100'
                      : 'border border-transparent text-stone-400 hover:bg-stone-800/60 hover:text-stone-200'
                  }`}
                >
                  {act.kingdom.charAt(0).toUpperCase() + act.kingdom.slice(1)}
                  {rec ? ` · Best ${rec.bestScore}` : ''}
                </button>
              );
            })}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {viewMode === 'shop' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-amber-100">
                    Festival Token Exchange
                  </h3>
                  <p className="text-xs text-stone-400">
                    Earn 1–3 Festival Tokens every time you play a regional celebration game.
                  </p>
                </div>
                <div className="rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-sm font-bold text-amber-200">
                  {tokens} Tokens Available
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {FESTIVAL_TOKEN_REWARDS.map((rew) => {
                  const alreadyOwned =
                    (rew.campDecorId &&
                      progress.campState?.unlockedDecorations.includes(rew.campDecorId)) ||
                    (rew.cosmeticId &&
                      (progress.inventory.unlockedCosmetics ?? []).includes(rew.cosmeticId)) ||
                    (rew.titleText && (progress.unlockedTitles ?? []).includes(rew.titleText));
                  const canAfford = tokens >= rew.costTokens;
                  return (
                    <div
                      key={rew.id}
                      className="rounded-xl border border-stone-800 bg-[#131622] p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div
                            className="text-[11px] font-semibold uppercase"
                            style={{ color: rew.accentHex }}
                          >
                            {rew.kind}
                          </div>
                          <h4 className="font-serif text-base font-bold text-stone-100">
                            {rew.name}
                          </h4>
                        </div>
                        <span className="text-xs font-bold text-amber-300">
                          {rew.costTokens} Tokens
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-stone-400">{rew.description}</p>
                      <button
                        onClick={() => onRedeemReward(rew.id)}
                        disabled={Boolean(alreadyOwned) || !canAfford}
                        className={`mt-3 w-full rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          alreadyOwned
                            ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                            : canAfford
                            ? 'border border-amber-400/50 bg-amber-500/20 text-amber-100 hover:bg-amber-500/30'
                            : 'cursor-not-allowed border border-stone-800 bg-stone-900 text-stone-500'
                        }`}
                      >
                        {alreadyOwned
                          ? 'Collected'
                          : canAfford
                          ? 'Redeem Festival Reward'
                          : `Need ${rew.costTokens - tokens} More Tokens`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-5">
              {/* Left: Tradition Info, Food Stall & World Celebration */}
              <div className="space-y-4 lg:col-span-2">
                <div className="rounded-xl border border-stone-800 bg-[#131622] p-4">
                  <div
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: activity.accentHex }}
                  >
                    {activity.festivalName}
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-bold text-stone-100">
                    {activity.activityTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-300">
                    {activity.traditionDescription}
                  </p>
                  <p className="mt-3 rounded-lg border border-stone-800 bg-[#0f121c] p-2.5 text-xs italic text-amber-100/90">
                    {activity.npcFestivalQuote}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs text-stone-400">
                    <span>Gold Target: {activity.targetScoreForGold} pts</span>
                    <span>Best: {bestRecord ? `${bestRecord.bestScore} pts` : 'Not played'}</span>
                  </div>
                </div>

                {/* Regional Food Stall */}
                <div className="rounded-xl border border-stone-800 bg-[#131622] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase text-amber-300">
                    <Utensils className="h-3.5 w-3.5" />
                    Regional Festival Food Stall
                  </div>
                  <div className="mt-1 text-sm font-bold text-stone-100">
                    {activity.foodStallItem}
                  </div>
                  <button
                    onClick={() =>
                      setFoodTasted(
                        `Shared warm ${activity.foodStallItem} with the townsfolk — spirits lifted!`
                      )
                    }
                    className="mt-2.5 w-full rounded-lg border border-amber-500/35 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/25"
                  >
                    Sample Regional Delicacy (Free)
                  </button>
                  {foodTasted && (
                    <p className="mt-2 text-[11px] text-emerald-300">{foodTasted}</p>
                  )}
                </div>

                <button
                  onClick={() => onCelebrateInWorld(activity.kingdom)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/45 bg-amber-500/15 px-4 py-2.5 text-xs font-semibold text-amber-100 transition hover:bg-amber-500/25"
                >
                  <Flame className="h-4 w-4 text-amber-300" />
                  Light 3D Celebration Lanterns in {activity.kingdom.toUpperCase()}
                </button>
              </div>

              {/* Right: Live Interactive Mini-Game Arena */}
              <div className="flex flex-col rounded-xl border border-amber-500/30 bg-[#121521] p-4 lg:col-span-3">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-amber-100">
                    {activity.activityKind === 'music_chimes' ? (
                      <Music className="h-4 w-4 text-teal-300" />
                    ) : (
                      <Target className="h-4 w-4 text-amber-300" />
                    )}
                    Interactive Contest Arena
                  </div>
                  <div className="text-xs font-semibold text-amber-300">
                    Score: {score}
                    {(activity.activityKind === 'archery' ||
                      activity.activityKind === 'obstacle_rings') &&
                      playing &&
                      ` · ${timeLeft}s`}
                  </div>
                </div>

                {!playing ? (
                  <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-stone-800 bg-[#0d1019] p-6 text-center">
                    {lastResult ? (
                      <>
                        <Trophy className="h-10 w-10 text-amber-300" />
                        <h4 className="mt-2 font-serif text-lg font-bold text-amber-100">
                          {lastResult.title} Complete!
                        </h4>
                        <p className="mt-1 text-sm text-stone-300">
                          Score: <strong className="text-amber-300">{lastResult.score}</strong> ·
                          Earned{' '}
                          <strong className="text-emerald-300">
                            +{lastResult.tokens} Festival Token{lastResult.tokens > 1 ? 's' : ''}
                          </strong>
                        </p>
                      </>
                    ) : (
                      <>
                        <Award className="h-10 w-10 text-amber-400/80" />
                        <h4 className="mt-2 font-serif text-lg font-bold text-stone-100">
                          Ready for {activity.activityTitle}?
                        </h4>
                        <p className="mt-1 max-w-md text-xs text-stone-400">
                          {activity.activityKind === 'archery' &&
                            'Tap appearing sun-targets swiftly before the 14-second horn sounds. Golden bullseyes grant +25 pts!'}
                          {activity.activityKind === 'music_chimes' &&
                            'Watch the silver chime sequence light up, then tap the 4 crystals back in exact order across 3 rounds.'}
                          {activity.activityKind === 'board_strategy' &&
                            'Tap any lantern to flip it and its orthogonal neighbors until all 9 dusk lanterns glow brightly.'}
                          {activity.activityKind === 'obstacle_rings' &&
                            'Strike the flashing frost-shields across Thornhelm’s ring range before time runs out!'}
                          {activity.activityKind === 'anvil_rhythm' &&
                            'Tap Strike Hammer 6 times right as the glowing ember enters the golden center sweet-spot.'}
                        </p>
                      </>
                    )}
                    <button
                      onClick={startActivity}
                      className="mt-5 flex items-center gap-2 rounded-lg border border-amber-400/60 bg-amber-500/25 px-5 py-2.5 text-sm font-bold text-amber-100 transition hover:bg-amber-500/35"
                    >
                      <Play className="h-4 w-4" />
                      {lastResult ? 'Play Again' : 'Start Festival Game'}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-1 flex-col justify-between rounded-lg border border-stone-800 bg-[#0c0f18] p-4">
                    {/* 1 & 4: Archery / Frost Ring Strike */}
                    {(activity.activityKind === 'archery' ||
                      activity.activityKind === 'obstacle_rings') && (
                      <div className="relative h-64 w-full overflow-hidden rounded-lg border border-stone-800 bg-[#111726]">
                        {targets.map((t) => (
                          <button
                            key={t.id}
                            onClick={() => handleHitTarget(t.id, t.value)}
                            style={{ left: `${t.x}%`, top: `${t.y}%` }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border-2 text-xs font-bold shadow-lg transition active:scale-90 ${
                              t.value >= 25
                                ? 'border-amber-300 bg-amber-500/30 text-amber-100'
                                : 'border-sky-300 bg-sky-500/25 text-sky-100'
                            }`}
                          >
                            +{t.value}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* 2: Silverwyn Chime Resonance */}
                    {activity.activityKind === 'music_chimes' && (
                      <div className="flex flex-1 flex-col items-center justify-center gap-4">
                        <div className="text-xs text-teal-200">
                          Round {chimeRound}/3 · Repeat {chimeSeq.length} Chimes ({chimeInput.length}/
                          {chimeSeq.length})
                        </div>
                        <div className="grid w-full max-w-sm grid-cols-2 gap-3">
                          {CHIME_LABELS.map((lbl, idx) => {
                            const lit = chimeFlash === idx;
                            return (
                              <button
                                key={lbl}
                                onClick={() => handleChimeTap(idx)}
                                style={{
                                  borderColor: lit ? '#ffffff' : CHIME_COLORS[idx],
                                  backgroundColor: lit
                                    ? `${CHIME_COLORS[idx]}55`
                                    : `${CHIME_COLORS[idx]}18`,
                                }}
                                className="h-20 rounded-xl border-2 text-sm font-bold text-stone-100 transition active:scale-95"
                              >
                                {lbl} Chime
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* 3: Ebonreach 3x3 Lantern Strategy Board */}
                    {activity.activityKind === 'board_strategy' && (
                      <div className="flex flex-1 flex-col items-center justify-center gap-3">
                        <div className="text-xs text-purple-200">
                          Light all 9 Dusk Lanterns · Moves: {lanternMoves}
                        </div>
                        <div className="grid grid-cols-3 gap-2.5">
                          {lanternGrid.map((lit, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleLanternClick(idx)}
                              className={`h-16 w-16 rounded-xl border-2 text-xs font-bold transition ${
                                lit
                                  ? 'border-amber-300 bg-amber-500/35 text-amber-100 shadow-md'
                                  : 'border-stone-700 bg-stone-900 text-stone-500 hover:border-purple-400/50'
                              }`}
                            >
                              {lit ? 'Lit' : 'Dim'}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 5: Drakemoor Anvil Rhythm */}
                    {activity.activityKind === 'anvil_rhythm' && (
                      <div className="flex flex-1 flex-col items-center justify-center gap-4">
                        <div className="text-xs text-orange-200">
                          Strikes Remaining: {anvilStrikesLeft} · {anvilFeedback}
                        </div>
                        <div className="relative h-10 w-full max-w-md overflow-hidden rounded-lg border border-stone-700 bg-stone-900">
                          {/* Sweet-spot center band */}
                          <div
                            className="absolute inset-y-0 bg-amber-500/35 border-x border-amber-300"
                            style={{ left: '41%', width: '18%' }}
                          />
                          {/* Moving spark */}
                          <div
                            className="absolute inset-y-1 w-3 -translate-x-1/2 rounded bg-orange-400 shadow-lg"
                            style={{ left: `${anvilPos}%` }}
                          />
                        </div>
                        <button
                          onClick={handleAnvilStrike}
                          className="rounded-xl border border-orange-400/60 bg-orange-500/25 px-8 py-3 text-sm font-bold text-orange-100 transition hover:bg-orange-500/35 active:scale-95"
                        >
                          Strike Anvil!
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
