import React, { useState } from 'react';
import {
  Compass,
  Crown,
  Flame,
  KeyRound,
  MapPin,
  Navigation,
  Pin,
  ScrollText,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  Wind,
  X,
} from 'lucide-react';
import {
  FORGOTTEN_REALMS,
  SECRET_DUNGEONS,
  SETTLEMENT_PROJECTS,
} from '../game/legacyData';
import { ALL_TRIALS, SECRET_DISCOVERIES } from '../game/legendData';
import { CAMPAIGN_CHAPTERS } from '../game/storyData';
import {
  CustomMapPin,
  CustomPinCategory,
  KingdomId,
  LiveHUDState,
  PlayerProgress,
} from '../game/types';
import {
  COVENANT_SANCTUARIES,
  KINGDOM_LIST,
  KINGDOMS,
  LANDMARKS,
  QUEST_BOARDS,
  WORLD_HALF_SIZE,
} from '../game/worldData';

const SKY_COURSE_PINS = [
  { id: 'course_aurevian', name: 'Aurevian Spire Slalom (Beginner)', kingdom: 'aurevian' as KingdomId, x: -16, z: 86 },
  { id: 'course_silverwyn', name: 'Silverwyn Canopy Dive (Advanced)', kingdom: 'silverwyn' as KingdomId, x: -64, z: 68 },
  { id: 'course_drakemoor', name: 'Drakemoor Caldera Run (Expert)', kingdom: 'drakemoor' as KingdomId, x: 92, z: -56 },
];

const PIN_CATEGORY_META: Record<CustomPinCategory, { label: string; color: string }> = {
  destination: { label: 'Route', color: '#5EEAD4' },
  treasure: { label: 'Treasure', color: '#F5B942' },
  danger: { label: 'Danger', color: '#EF4444' },
  scenic: { label: 'Scenic', color: '#C084FC' },
};

type MapFilterKey = 'landmarks' | 'quests' | 'sanctuaries' | 'secrets' | 'trials' | 'pins';

interface WorldMapModalProps {
  hud: LiveHUDState;
  progress: PlayerProgress;
  onFastTravel: (x: number, z: number, label: string) => void;
  onSetCustomMarker: (marker: { x: number; z: number; label: string } | null) => void;
  onUpdateCustomPins?: (pins: CustomMapPin[]) => void;
  onOpenTrials?: () => void;
  onClose: () => void;
}

export const WorldMapModal: React.FC<WorldMapModalProps> = ({
  hud,
  progress,
  onFastTravel,
  onSetCustomMarker,
  onUpdateCustomPins,
  onOpenTrials,
  onClose,
}) => {
  const [selectedKingdom, setSelectedKingdom] = useState<KingdomId>(hud.kingdom);
  const [pinMode, setPinMode] = useState(false);
  const [pinCategory, setPinCategory] = useState<CustomPinCategory>('destination');
  const [editingPinId, setEditingPinId] = useState<string | null>(null);
  const [editingLabel, setEditingLabel] = useState('');
  const [filters, setFilters] = useState<Record<MapFilterKey, boolean>>({
    landmarks: true,
    quests: true,
    sanctuaries: true,
    secrets: true,
    trials: true,
    pins: true,
  });

  const activeChapter = CAMPAIGN_CHAPTERS[progress.currentChapterIndex] ?? CAMPAIGN_CHAPTERS[0];
  const customPins = progress.customPins ?? [];

  const toggleFilter = (key: MapFilterKey) =>
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));

  const toPct = (v: number) => ((v + WORLD_HALF_SIZE) / (WORLD_HALF_SIZE * 2)) * 100;
  const kInfo = KINGDOMS[selectedKingdom];
  const kingdomLandmarks = LANDMARKS.filter((l) => l.kingdom === selectedKingdom);
  const kingdomSecrets = SECRET_DISCOVERIES.filter((s) => s.kingdom === selectedKingdom);
  const kingdomSanctuary = COVENANT_SANCTUARIES.find((s) => s.kingdom === selectedKingdom);
  const kingdomRealms = FORGOTTEN_REALMS.filter((r) => r.kingdom === selectedKingdom);
  const kingdomDungeons = SECRET_DUNGEONS.filter((d) => d.kingdom === selectedKingdom);
  const kingdomSettlements = SETTLEMENT_PROJECTS.filter((s) => s.kingdom === selectedKingdom);
  const discoveredRealms = progress.discoveredRealms ?? [];
  const completedDungeons = progress.completedDungeons ?? [];
  const builtSettlements = progress.settlementUpgrades ?? [];

  const getKingdomCompletionPct = (kId: KingdomId) => {
    const kLandmarks = LANDMARKS.filter((l) => l.kingdom === kId);
    const kSecrets = SECRET_DISCOVERIES.filter((s) => s.kingdom === kId);
    const discCount = kLandmarks.filter((l) => progress.discoveredLandmarks.includes(l.id)).length;
    const secretCount = kSecrets.filter((s) => (progress.discoveredSecrets ?? []).includes(s.id)).length;
    const flameDone = progress.awakenedFlames.includes(kId) ? 1 : 0;
    const sanctDone = progress.completedSanctuaries.includes(kId) ? 1 : 0;
    const total = kLandmarks.length + kSecrets.length + 2;
    return Math.round(((discCount + secretCount + flameDone + sanctDone) / Math.max(1, total)) * 100);
  };

  const totalCompletionPct = Math.round(
    KINGDOM_LIST.reduce((acc, k) => acc + getKingdomCompletionPct(k.id), 0) / KINGDOM_LIST.length
  );
  const selectedCompletionPct = getKingdomCompletionPct(selectedKingdom);

  const handleMapCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!pinMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const nz = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const wx = Math.round((nx * 2 - 1) * WORLD_HALF_SIZE);
    const wz = Math.round((nz * 2 - 1) * WORLD_HALF_SIZE);
    const label = `${PIN_CATEGORY_META[pinCategory].label} (${wx}, ${wz})`;
    const newPin: CustomMapPin = {
      id: `pin_${Date.now()}`,
      x: wx,
      z: wz,
      label,
      category: pinCategory,
    };
    const nextPins = [...customPins.slice(-11), newPin];
    onUpdateCustomPins?.(nextPins);
    onSetCustomMarker({ x: wx, z: wz, label });
    setPinMode(false);
  };

  const handleDeletePin = (pinId: string) => {
    const pin = customPins.find((p) => p.id === pinId);
    const nextPins = customPins.filter((p) => p.id !== pinId);
    onUpdateCustomPins?.(nextPins);
    if (
      pin &&
      progress.customMapMarker &&
      progress.customMapMarker.x === pin.x &&
      progress.customMapMarker.z === pin.z
    ) {
      onSetCustomMarker(null);
    }
  };

  const handleCommitPinLabel = (pinId: string) => {
    const trimmed = editingLabel.trim();
    if (!trimmed) {
      setEditingPinId(null);
      return;
    }
    const nextPins = customPins.map((p) => (p.id === pinId ? { ...p, label: trimmed } : p));
    onUpdateCustomPins?.(nextPins);
    const edited = nextPins.find((p) => p.id === pinId);
    if (
      edited &&
      progress.customMapMarker &&
      progress.customMapMarker.x === edited.x &&
      progress.customMapMarker.z === edited.z
    ) {
      onSetCustomMarker({ x: edited.x, z: edited.z, label: trimmed });
    }
    setEditingPinId(null);
  };

  const routeTarget =
    progress.customMapMarker ??
    (progress.currentChapterIndex < 29
      ? { x: activeChapter.targetPos.x, z: activeChapter.targetPos.z }
      : null);

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-6 bg-black/75">
      <div className="w-full max-w-6xl max-h-[92vh] rounded-md bg-[#0E1119] border border-[#D4A359]/35 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F5EFE2]">
              Atlas of Eldoria
            </h2>
            <p className="text-xs text-[#A8A18F] mt-0.5">
              Exploration: <span className="text-[#F5D69B] font-mono-num">{totalCompletionPct}%</span> ·{' '}
              {progress.discoveredLandmarks.length}/{LANDMARKS.length} Landmarks ·{' '}
              {discoveredRealms.length}/{FORGOTTEN_REALMS.length} Realms ·{' '}
              {completedDungeons.length}/{SECRET_DUNGEONS.length} Dungeons ·{' '}
              {(progress.discoveredSecrets ?? []).length}/{SECRET_DISCOVERIES.length} Secrets
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {pinMode && (
              <div className="flex items-center gap-1 p-1 rounded bg-[#161A25] border border-white/10">
                {(Object.keys(PIN_CATEGORY_META) as CustomPinCategory[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setPinCategory(cat)}
                    className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                      pinCategory === cat
                        ? 'bg-[#D4A359] text-[#0B0D12]'
                        : 'text-[#BDB6A4] hover:text-white'
                    }`}
                  >
                    {PIN_CATEGORY_META[cat].label}
                  </button>
                ))}
              </div>
            )}
            <button
              onClick={() => setPinMode((p) => !p)}
              className={`px-3 py-1.5 rounded text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${
                pinMode
                  ? 'bg-[#2DD4BF] text-[#0B0D12] border-[#5EEAD4]'
                  : 'bg-[#161A25] text-[#DFD8C8] border-white/12 hover:border-[#2DD4BF]/55'
              }`}
            >
              <Pin className="w-3.5 h-3.5" />
              <span>{pinMode ? 'Click Map to Drop Pin' : 'Add Custom Pin'}</span>
            </button>
            {progress.customMapMarker && (
              <button
                onClick={() => onSetCustomMarker(null)}
                title="Clear Active Route Beacon"
                className="px-2.5 py-1.5 rounded bg-[#1B171D] border border-white/12 text-xs text-[#D48D84] hover:text-white cursor-pointer flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Route</span>
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Close map"
              className="p-2 rounded text-[#A8A18F] hover:text-[#F5EFE2] hover:bg-white/5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="px-6 py-2.5 border-b border-white/10 flex flex-wrap items-center gap-1.5 bg-[#0B0E16]">
          <span className="text-[11px] text-[#9E9785] mr-1">Layers:</span>
          {(
            [
              ['landmarks', 'Landmarks'],
              ['quests', 'Story & Boards'],
              ['sanctuaries', 'Flames & Sanctuaries'],
              ['secrets', 'Hidden Secrets'],
              ['trials', 'Trials & Races'],
              ['pins', `Custom Pins (${customPins.length})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => toggleFilter(key)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium border cursor-pointer transition-colors ${
                filters[key]
                  ? 'bg-[#1E2434] border-[#D4A359]/50 text-[#F5E6C8]'
                  : 'bg-[#12151E] border-white/8 text-[#787266]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Body: 2-column Interactive Map + Kingdom Inspector */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* Interactive Cartography Canvas */}
          <div className="lg:col-span-7 p-4 sm:p-5 flex flex-col">
            <div
              onClick={handleMapCanvasClick}
              className={`relative aspect-square w-full max-h-[520px] mx-auto rounded bg-[#121721] border overflow-hidden ${
                pinMode ? 'border-[#2DD4BF] cursor-crosshair' : 'border-white/10'
              }`}
            >
              {/* Subtle parchment grid lines */}
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #D4A359 1px, transparent 1px), linear-gradient(to bottom, #D4A359 1px, transparent 1px)',
                  backgroundSize: '12.5% 12.5%',
                }}
              />

              {/* Route guidance SVG line from Jacky to active beacon */}
              {routeTarget && (
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                  <line
                    x1={`${toPct(hud.playerPos.x)}%`}
                    y1={`${toPct(hud.playerPos.z)}%`}
                    x2={`${toPct(routeTarget.x)}%`}
                    y2={`${toPct(routeTarget.z)}%`}
                    stroke={progress.customMapMarker ? '#5EEAD4' : '#F5B942'}
                    strokeWidth="2"
                    strokeDasharray="6 5"
                    strokeOpacity="0.8"
                  />
                </svg>
              )}

              {/* Kingdom territory washes */}
              {KINGDOM_LIST.map((k) => {
                const left = toPct(k.center.x);
                const top = toPct(k.center.z);
                const isSelected = selectedKingdom === k.id;
                return (
                  <button
                    key={k.id}
                    onClick={(e) => {
                      if (pinMode) return;
                      e.stopPropagation();
                      setSelectedKingdom(k.id);
                    }}
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      borderColor: isSelected ? k.accentHex : 'rgba(255,255,255,0.08)',
                      backgroundColor: `${k.accentHex}${isSelected ? '26' : '12'}`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-36 h-36 sm:w-44 sm:h-44 rounded-full border transition-colors flex flex-col items-center justify-center ${
                      pinMode ? 'pointer-events-none' : 'cursor-pointer'
                    }`}
                  >
                    <span className="font-display text-xs sm:text-sm font-semibold tracking-wider text-[#F4EFE4] pointer-events-none">
                      {k.name}
                    </span>
                    <span className="font-mono-num text-[10px] text-[#C8C2B4] pointer-events-none">
                      {getKingdomCompletionPct(k.id)}%
                    </span>
                  </button>
                );
              })}

              {/* Five Sacred Flame Shrine markers & Covenant Sanctuaries */}
              {filters.sanctuaries &&
                KINGDOM_LIST.map((k) => {
                  const awakened = progress.awakenedFlames.includes(k.id);
                  return (
                    <button
                      key={`flame_${k.id}`}
                      onClick={(e) => {
                        if (pinMode) return;
                        e.stopPropagation();
                        onFastTravel(k.flamePos.x, k.flamePos.z, k.flameName);
                      }}
                      title={`Fast Travel to ${k.flameName}`}
                      style={{ left: `${toPct(k.flamePos.x)}%`, top: `${toPct(k.flamePos.z)}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center border border-[#F5D393]/60 bg-[#1B1510] hover:scale-110 transition-transform z-10 ${
                        pinMode ? 'pointer-events-none' : 'cursor-pointer'
                      }`}
                    >
                      <Flame
                        className="w-3.5 h-3.5"
                        style={{ color: awakened ? '#F5B942' : '#7D766B' }}
                      />
                    </button>
                  );
                })}

              {filters.sanctuaries &&
                COVENANT_SANCTUARIES.map((s) => {
                  const done = progress.completedSanctuaries.includes(s.kingdom);
                  return (
                    <button
                      key={s.id}
                      onClick={(e) => {
                        if (pinMode) return;
                        e.stopPropagation();
                        onFastTravel(s.pos.x, s.pos.z, s.name);
                      }}
                      title={`${s.name}${done ? ' (Harmonized)' : ' (Requires Aetherion)'}`}
                      style={{ left: `${toPct(s.pos.x)}%`, top: `${toPct(s.pos.z)}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center border bg-[#141724] z-10 ${
                        done ? 'border-[#5EEAD4]' : 'border-[#C084FC]/65'
                      } ${pinMode ? 'pointer-events-none' : 'cursor-pointer'}`}
                    >
                      <Sparkles className={`w-3 h-3 ${done ? 'text-[#5EEAD4]' : 'text-[#C084FC]'}`} />
                    </button>
                  );
                })}

              {/* Trials & Sky Races */}
              {filters.trials &&
                SKY_COURSE_PINS.map((fc) => {
                  const rec = progress.flightCourseRecords?.[fc.id];
                  return (
                    <button
                      key={fc.id}
                      onClick={(e) => {
                        if (pinMode) return;
                        e.stopPropagation();
                        onFastTravel(fc.x, fc.z, fc.name);
                      }}
                      title={`${fc.name}${rec ? ` · Best ${rec.bestTime}s (${rec.medal.toUpperCase()})` : ''}`}
                      style={{ left: `${toPct(fc.x)}%`, top: `${toPct(fc.z)}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center border border-[#38BDF8]/70 bg-[#101C28] z-10 ${
                        pinMode ? 'pointer-events-none' : 'cursor-pointer'
                      }`}
                    >
                      <Wind className="w-3 h-3 text-[#7DD3FC]" />
                    </button>
                  );
                })}

              {filters.trials &&
                ALL_TRIALS.filter((t) => t.category === 'kingdom_trial').map((trial) => {
                  const cleared = (progress.completedTrials?.[trial.id]?.completions ?? 0) > 0;
                  return (
                    <button
                      key={trial.id}
                      onClick={(e) => {
                        if (pinMode) return;
                        e.stopPropagation();
                        if (onOpenTrials) onOpenTrials();
                        else onFastTravel(trial.arenaCenter.x, trial.arenaCenter.z, trial.title);
                      }}
                      title={`${trial.title}${cleared ? ' (Cleared)' : ''}`}
                      style={{
                        left: `${toPct(trial.arenaCenter.x)}%`,
                        top: `${toPct(trial.arenaCenter.z)}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded flex items-center justify-center border z-10 ${
                        cleared
                          ? 'bg-[#262014] border-[#F5B942] text-[#F5B942]'
                          : 'bg-[#1D1624] border-[#D4A359]/60 text-[#F5D69B]'
                      } ${pinMode ? 'pointer-events-none' : 'cursor-pointer'}`}
                    >
                      <Trophy className="w-3 h-3" />
                    </button>
                  );
                })}

              {/* Settlement Quest Boards */}
              {filters.quests &&
                QUEST_BOARDS.map((qb) => (
                  <button
                    key={qb.id}
                    onClick={(e) => {
                      if (pinMode) return;
                      e.stopPropagation();
                      onFastTravel(qb.pos.x, qb.pos.z, qb.name);
                    }}
                    title={qb.name}
                    style={{ left: `${toPct(qb.pos.x)}%`, top: `${toPct(qb.pos.z)}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-4.5 h-4.5 rounded flex items-center justify-center border border-[#D4A359]/60 bg-[#221A12] z-10 ${
                      pinMode ? 'pointer-events-none' : 'cursor-pointer'
                    }`}
                  >
                    <ScrollText className="w-2.5 h-2.5 text-[#F5D69B]" />
                  </button>
                ))}

              {/* Hidden Secret Sites */}
              {filters.secrets &&
                SECRET_DISCOVERIES.map((sec) => {
                  const found = (progress.discoveredSecrets ?? []).includes(sec.id);
                  return (
                    <button
                      key={sec.id}
                      onClick={(e) => {
                        if (pinMode) return;
                        e.stopPropagation();
                        if (found) onFastTravel(sec.pos.x, sec.pos.z, sec.name);
                        else setSelectedKingdom(sec.kingdom);
                      }}
                      title={
                        found
                          ? `Secret Discovered: ${sec.name} (Click to Travel)`
                          : `Hidden Secret Clue: ${sec.clue}`
                      }
                      style={{ left: `${toPct(sec.pos.x)}%`, top: `${toPct(sec.pos.z)}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 ${
                        pinMode ? 'pointer-events-none' : 'cursor-pointer'
                      }`}
                    >
                      {found ? (
                        <div className="w-4 h-4 rounded-full bg-[#0F2E2C] border border-[#5EEAD4] flex items-center justify-center">
                          <Sparkles className="w-2.5 h-2.5 text-[#5EEAD4]" />
                        </div>
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full bg-[#191D2A]/90 border border-[#5EEAD4]/40 text-[8px] font-bold text-[#5EEAD4] flex items-center justify-center">
                          ?
                        </div>
                      )}
                    </button>
                  );
                })}

              {/* Landmark pins */}
              {filters.landmarks &&
                LANDMARKS.map((lm) => {
                  const discovered = progress.discoveredLandmarks.includes(lm.id);
                  return (
                    <button
                      key={lm.id}
                      onClick={(e) => {
                        if (pinMode) return;
                        e.stopPropagation();
                        if (discovered) onFastTravel(lm.pos.x, lm.pos.z, lm.name);
                        else setSelectedKingdom(lm.kingdom);
                      }}
                      title={
                        discovered
                          ? `Fast Travel to ${lm.name}`
                          : 'Uncharted Site — Explore nearby to discover'
                      }
                      style={{ left: `${toPct(lm.pos.x)}%`, top: `${toPct(lm.pos.z)}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 group z-10 ${
                        pinMode ? 'pointer-events-none' : 'cursor-pointer'
                      }`}
                    >
                      {discovered ? (
                        <div className="w-3 h-3 rounded-sm rotate-45 bg-[#ECE6DA] border border-[#0B0D12] group-hover:bg-[#D4A359]" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full bg-[#1C2230]/90 border border-white/25 text-[8px] font-bold text-[#9E9785] flex items-center justify-center">
                          ?
                        </div>
                      )}
                    </button>
                  );
                })}

              {/* Forgotten Realms Markers */}
              {filters.landmarks &&
                FORGOTTEN_REALMS.map((realm) => {
                  const found = discoveredRealms.includes(realm.id);
                  return (
                    <button
                      key={realm.id}
                      onClick={(e) => {
                        if (pinMode) return;
                        e.stopPropagation();
                        if (found) onFastTravel(realm.pos.x, realm.pos.z, realm.name);
                        else setSelectedKingdom(realm.kingdom);
                      }}
                      title={
                        found
                          ? `Forgotten Realm: ${realm.name} (Click to Fast Travel)`
                          : `Uncharted Forgotten Realm${realm.requiresFlight ? ' (High Altitude — Fly by Dragon)' : ''}`
                      }
                      style={{
                        left: `${toPct(realm.pos.x)}%`,
                        top: `${toPct(realm.pos.z)}%`,
                        borderColor: found ? realm.accentHex : 'rgba(245,185,66,0.45)',
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 bg-[#141724] flex items-center justify-center z-15 ${
                        pinMode ? 'pointer-events-none' : 'cursor-pointer hover:scale-110 transition-transform'
                      }`}
                    >
                      {found ? (
                        <Crown className="w-3.5 h-3.5" style={{ color: realm.accentHex }} />
                      ) : (
                        <span className="text-[9px] font-bold text-[#F5D69B]">?</span>
                      )}
                    </button>
                  );
                })}

              {/* Secret Dungeon Vault Markers */}
              {filters.secrets &&
                SECRET_DUNGEONS.map((dg) => {
                  const cleared = completedDungeons.includes(dg.id);
                  return (
                    <button
                      key={dg.id}
                      onClick={(e) => {
                        if (pinMode) return;
                        e.stopPropagation();
                        onFastTravel(dg.pos.x, dg.pos.z, dg.name);
                      }}
                      title={`Secret Dungeon: ${dg.name}${cleared ? ' (Cleared)' : ' (Rune Puzzle Vault)'}`}
                      style={{ left: `${toPct(dg.pos.x)}%`, top: `${toPct(dg.pos.z)}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded border flex items-center justify-center z-15 ${
                        cleared
                          ? 'bg-[#132622] border-[#5EEAD4] text-[#5EEAD4]'
                          : 'bg-[#21152A] border-[#E879F9]/75 text-[#F0ABFC]'
                      } ${pinMode ? 'pointer-events-none' : 'cursor-pointer'}`}
                    >
                      <KeyRound className="w-3 h-3" />
                    </button>
                  );
                })}

              {/* Live Active Dynamic World Event Beacon */}
              {hud.activeWorldEvent?.pos && (
                <button
                  onClick={(e) => {
                    if (pinMode) return;
                    e.stopPropagation();
                    const ev = hud.activeWorldEvent;
                    if (ev?.pos) onFastTravel(ev.pos.x, ev.pos.z, ev.title);
                  }}
                  title={`Live World Event: ${hud.activeWorldEvent.title} (Click to Fast Travel)`}
                  style={{
                    left: `${toPct(hud.activeWorldEvent.pos.x)}%`,
                    top: `${toPct(hud.activeWorldEvent.pos.z)}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-2 border-[#FBBF24] bg-[#2C1E0B] flex items-center justify-center z-25 ${
                    pinMode ? 'pointer-events-none' : 'cursor-pointer hover:scale-110 transition-transform'
                  }`}
                >
                  <Star className="w-3.5 h-3.5 text-[#FBBF24]" />
                </button>
              )}

              {/* Multiple Custom Pins */}
              {filters.pins &&
                customPins.map((pin) => {
                  const meta = PIN_CATEGORY_META[pin.category];
                  const isActiveRoute =
                    progress.customMapMarker &&
                    progress.customMapMarker.x === pin.x &&
                    progress.customMapMarker.z === pin.z;
                  return (
                    <button
                      key={pin.id}
                      onClick={(e) => {
                        if (pinMode) return;
                        e.stopPropagation();
                        onSetCustomMarker({ x: pin.x, z: pin.z, label: pin.label });
                      }}
                      title={`${pin.label} (${meta.label}) — Click to route`}
                      style={{
                        left: `${toPct(pin.x)}%`,
                        top: `${toPct(pin.z)}%`,
                        borderColor: meta.color,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-5.5 h-5.5 rounded-full border-2 bg-[#0E131D] flex items-center justify-center z-20 ${
                        isActiveRoute ? 'scale-115' : ''
                      } ${pinMode ? 'pointer-events-none' : 'cursor-pointer'}`}
                    >
                      <Pin className="w-3 h-3" style={{ color: meta.color }} />
                    </button>
                  );
                })}

              {/* Active Chapter Objective Marker */}
              {filters.quests && progress.currentChapterIndex < 29 && (
                <div
                  style={{
                    left: `${toPct(activeChapter.targetPos.x)}%`,
                    top: `${toPct(activeChapter.targetPos.z)}%`,
                  }}
                  title={`Active Objective: ${activeChapter.objectiveText}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-2 border-[#F5B942] flex items-center justify-center pointer-events-none z-20"
                >
                  <Compass className="w-3.5 h-3.5 text-[#F5B942]" />
                </div>
              )}

              {/* Player Position Marker */}
              <div
                style={{ left: `${toPct(hud.playerPos.x)}%`, top: `${toPct(hud.playerPos.z)}%` }}
                title="Jacky Gleeful"
                className="absolute -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#38BDF8] border-2 border-white z-30 pointer-events-none"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-3.5 text-[11px] text-[#9E9785]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] inline-block" /> Jacky
              </span>
              <span className="inline-flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-[#F5B942]" /> Story
              </span>
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#F5B942]" /> Flame
              </span>
              <span className="inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#5EEAD4]" /> Secret
              </span>
              <span className="inline-flex items-center gap-1">
                <Trophy className="w-3 h-3 text-[#F5D69B]" /> Trial
              </span>
              <span className="inline-flex items-center gap-1">
                <Crown className="w-3 h-3 text-[#F5B942]" /> Realm
              </span>
              <span className="inline-flex items-center gap-1">
                <KeyRound className="w-3 h-3 text-[#F0ABFC]" /> Dungeon
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-3 h-3 text-[#FBBF24]" /> Event
              </span>
              <span className="inline-flex items-center gap-1">
                <Pin className="w-3 h-3 text-[#5EEAD4]" /> Pin
              </span>
            </div>
          </div>

          {/* Right Panel: Selected Kingdom Inspector, Secrets & Custom Pins */}
          <div className="lg:col-span-5 p-5 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between gap-5 overflow-y-auto">
            <div>
              {/* Live Active Dynamic World Event Card */}
              {hud.activeWorldEvent && (
                <div className="mb-4 p-3 rounded bg-[#1B1710] border border-[#FBBF24]/45 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-[#FBBF24] font-semibold flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      Active World Event · {KINGDOMS[hud.activeWorldEvent.kingdom].name}
                    </div>
                    <div className="text-xs font-bold text-[#F5EFE2] truncate mt-0.5">
                      {hud.activeWorldEvent.title}
                    </div>
                    {hud.activeWorldEvent.objectiveText && (
                      <div className="text-[11px] text-[#C8C2B4] truncate">
                        {hud.activeWorldEvent.objectiveText}
                      </div>
                    )}
                  </div>
                  {hud.activeWorldEvent.pos && (
                    <button
                      onClick={() =>
                        onFastTravel(
                          hud.activeWorldEvent!.pos!.x,
                          hud.activeWorldEvent!.pos!.z,
                          hud.activeWorldEvent!.title
                        )
                      }
                      className="px-2.5 py-1.5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] text-[11px] font-semibold cursor-pointer shrink-0"
                    >
                      Travel
                    </button>
                  )}
                </div>
              )}

              <div className="flex items-center gap-1.5 flex-wrap mb-4">
                {KINGDOM_LIST.map((k) => (
                  <button
                    key={k.id}
                    onClick={() => setSelectedKingdom(k.id)}
                    className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selectedKingdom === k.id
                        ? 'bg-[#D4A359] text-[#0B0D12]'
                        : 'bg-[#161A25] text-[#C6BFA8] hover:text-[#F5EFE2]'
                    }`}
                  >
                    {k.name}
                  </button>
                ))}
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F5EFE2]">{kInfo.name}</h3>
                  <p className="text-xs text-[#D4A359] mt-0.5">{kInfo.subtitle}</p>
                </div>
                <span className="font-mono-num text-xs font-semibold text-[#5EEAD4]">
                  {selectedCompletionPct}% Explored
                </span>
              </div>
              <div className="h-1.5 w-full rounded bg-[#1A1F2C] overflow-hidden mt-2">
                <div
                  className="h-full bg-[#D4A359] transition-[width] duration-300"
                  style={{ width: `${selectedCompletionPct}%` }}
                />
              </div>

              <p className="text-xs sm:text-sm text-[#C8C3B6] leading-relaxed mt-3">
                {kInfo.description}
              </p>

              {/* Flame & Sanctuary */}
              <div className="mt-4 pt-3.5 border-t border-white/10 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-[#9E9785]">Sacred Beacon</div>
                    <div className="text-sm font-semibold text-[#F4EFE4]">{kInfo.flameName}</div>
                  </div>
                  <button
                    onClick={() => onFastTravel(kInfo.flamePos.x, kInfo.flamePos.z, kInfo.flameName)}
                    className="px-3 py-1.5 rounded bg-[#1B202E] hover:bg-[#272F42] border border-[#D4A359]/35 text-xs text-[#F5E6C8] flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#D4A359]" />
                    Travel
                  </button>
                </div>

                {kingdomSanctuary && (
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/6">
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#C084FC]">
                        Covenant Sanctuary ·{' '}
                        {progress.completedSanctuaries.includes(selectedKingdom)
                          ? 'Harmonized'
                          : 'Awaiting Aetherion'}
                      </div>
                      <div className="text-xs font-semibold text-[#F4EFE4] truncate">
                        {kingdomSanctuary.name}
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        onFastTravel(
                          kingdomSanctuary.pos.x,
                          kingdomSanctuary.pos.z,
                          kingdomSanctuary.name
                        )
                      }
                      className="px-3 py-1.5 rounded bg-[#1A1626] hover:bg-[#262038] border border-[#C084FC]/40 text-xs text-[#E9D5FF] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Visit
                    </button>
                  </div>
                )}
              </div>

              {/* Forgotten Realms & Secret Dungeons in Selected Kingdom */}
              {(kingdomRealms.length > 0 || kingdomDungeons.length > 0 || kingdomSettlements.length > 0) && (
                <div className="mt-4 pt-3.5 border-t border-white/10 space-y-2">
                  {kingdomRealms.map((realm) => {
                    const found = discoveredRealms.includes(realm.id);
                    return (
                      <div
                        key={realm.id}
                        className="px-3 py-2 rounded bg-[#151826] border border-[#D4A359]/30 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: realm.accentHex }}>
                            Forgotten Realm · {found ? 'Discovered' : realm.requiresFlight ? 'Sky Frontier' : 'Uncharted'}
                          </div>
                          <div className="text-xs font-semibold text-[#F5EFE2] truncate">
                            {realm.name}
                          </div>
                          <p className="text-[11px] text-[#A8A18F] line-clamp-2">{realm.description}</p>
                        </div>
                        <button
                          onClick={() =>
                            found
                              ? onFastTravel(realm.pos.x, realm.pos.z, realm.name)
                              : onSetCustomMarker({ x: realm.pos.x, z: realm.pos.z, label: realm.name })
                          }
                          className="px-2.5 py-1 rounded bg-[#221E18] border border-[#D4A359]/45 text-[11px] text-[#F5D69B] cursor-pointer shrink-0"
                        >
                          {found ? 'Travel' : 'Track'}
                        </button>
                      </div>
                    );
                  })}

                  {kingdomDungeons.map((dg) => {
                    const cleared = completedDungeons.includes(dg.id);
                    return (
                      <div
                        key={dg.id}
                        className="px-3 py-2 rounded bg-[#181322] border border-[#E879F9]/30 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] uppercase tracking-wider text-[#F0ABFC] font-semibold">
                            Secret Dungeon · {cleared ? 'Vault Cleared' : '3-Rune Vault'}
                          </div>
                          <div className="text-xs font-semibold text-[#F5EFE2] truncate">{dg.name}</div>
                        </div>
                        <button
                          onClick={() => onFastTravel(dg.pos.x, dg.pos.z, dg.name)}
                          className="px-2.5 py-1 rounded bg-[#251A30] border border-[#E879F9]/45 text-[11px] text-[#F5D0FE] cursor-pointer shrink-0"
                        >
                          Travel
                        </button>
                      </div>
                    );
                  })}

                  {kingdomSettlements.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {kingdomSettlements.map((sp) => {
                        const built = builtSettlements.includes(sp.id);
                        return (
                          <span
                            key={sp.id}
                            className={`text-[10px] px-2 py-0.5 rounded border ${
                              built
                                ? 'bg-[#132520] border-[#5CC9B3]/45 text-[#99F6E4]'
                                : 'bg-[#141722] border-white/10 text-[#9E9785]'
                            }`}
                          >
                            {sp.name}: {built ? 'Built' : 'Available at Merchant'}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Hidden Secrets in Selected Kingdom */}
              {kingdomSecrets.length > 0 && (
                <div className="mt-4 pt-3.5 border-t border-white/10">
                  <div className="text-xs font-medium text-[#5EEAD4] mb-2">
                    Hidden Secret Sites ({kingdomSecrets.filter((s) => (progress.discoveredSecrets ?? []).includes(s.id)).length}/{kingdomSecrets.length})
                  </div>
                  <div className="space-y-1.5">
                    {kingdomSecrets.map((sec) => {
                      const found = (progress.discoveredSecrets ?? []).includes(sec.id);
                      return (
                        <div
                          key={sec.id}
                          className="px-3 py-2 rounded bg-[#121922] border border-white/8 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#EFEAE0] truncate">
                              {found ? sec.name : 'Undiscovered Secret'}
                            </div>
                            <p className="text-[11px] text-[#9E9785] line-clamp-2">
                              {found ? sec.loreEntry : sec.clue}
                            </p>
                          </div>
                          {found && (
                            <button
                              onClick={() => onFastTravel(sec.pos.x, sec.pos.z, sec.name)}
                              className="px-2.5 py-1 rounded bg-[#12292A] border border-[#5EEAD4]/40 text-[11px] text-[#99F6E4] cursor-pointer shrink-0"
                            >
                              Travel
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Landmarks in Selected Kingdom */}
              <div className="mt-4 pt-3.5 border-t border-white/10">
                <div className="text-xs font-medium text-[#9E9785] mb-2">
                  Fast Travel Landmarks
                </div>
                <div className="space-y-1.5">
                  {kingdomLandmarks.map((lm) => {
                    const discovered = progress.discoveredLandmarks.includes(lm.id);
                    return (
                      <button
                        key={lm.id}
                        disabled={!discovered}
                        onClick={() => discovered && onFastTravel(lm.pos.x, lm.pos.z, lm.name)}
                        className={`w-full text-left px-3 py-2 rounded border flex items-center justify-between gap-3 transition-colors ${
                          discovered
                            ? 'bg-[#141822] hover:bg-[#1E2434] border-white/8 cursor-pointer'
                            : 'bg-[#11141D] border-white/5 opacity-70 cursor-default'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-medium text-[#EFEAE0] flex items-center gap-1.5">
                            <MapPin
                              className={`w-3.5 h-3.5 shrink-0 ${
                                discovered ? 'text-[#D4A359]' : 'text-[#6A655A]'
                              }`}
                            />
                            <span className="truncate">
                              {discovered ? lm.name : 'Uncharted Landmark'}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`text-xs whitespace-nowrap shrink-0 ${
                            discovered ? 'text-[#D4A359]' : 'text-[#6A655A]'
                          }`}
                        >
                          {discovered ? 'Travel' : 'Uncharted'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Pins List */}
              {customPins.length > 0 && (
                <div className="mt-4 pt-3.5 border-t border-white/10">
                  <div className="text-xs font-medium text-[#9E9785] mb-2">
                    Your Custom Map Pins ({customPins.length})
                  </div>
                  <div className="space-y-1.5">
                    {customPins.map((pin) => {
                      const meta = PIN_CATEGORY_META[pin.category];
                      const isEditing = editingPinId === pin.id;
                      return (
                        <div
                          key={pin.id}
                          className="px-3 py-2 rounded bg-[#141822] border border-white/10 flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <Pin className="w-3.5 h-3.5 shrink-0" style={{ color: meta.color }} />
                            {isEditing ? (
                              <input
                                autoFocus
                                value={editingLabel}
                                onChange={(e) => setEditingLabel(e.target.value)}
                                onBlur={() => handleCommitPinLabel(pin.id)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleCommitPinLabel(pin.id);
                                  if (e.key === 'Escape') setEditingPinId(null);
                                }}
                                className="w-full bg-[#0B0E16] border border-[#D4A359]/50 rounded px-1.5 py-0.5 text-xs text-[#F5EFE2]"
                              />
                            ) : (
                              <button
                                onClick={() => {
                                  setEditingPinId(pin.id);
                                  setEditingLabel(pin.label);
                                }}
                                title="Click to rename pin"
                                className="text-xs text-[#EFEAE0] truncate text-left hover:text-[#F5D69B] cursor-pointer"
                              >
                                {pin.label}
                              </button>
                            )}
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() =>
                                onSetCustomMarker({ x: pin.x, z: pin.z, label: pin.label })
                              }
                              className="px-2 py-1 rounded bg-[#18222C] text-[10px] text-[#5EEAD4] cursor-pointer"
                            >
                              Route
                            </button>
                            <button
                              onClick={() => onFastTravel(pin.x, pin.z, pin.label)}
                              className="px-2 py-1 rounded bg-[#1F2433] text-[10px] text-[#F5D69B] cursor-pointer"
                            >
                              Go
                            </button>
                            <button
                              onClick={() => handleDeletePin(pin.id)}
                              aria-label="Delete pin"
                              className="p-1 rounded text-[#D48D84] hover:text-white cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {progress.currentChapterIndex < 29 && (
              <button
                onClick={() =>
                  onFastTravel(
                    activeChapter.targetPos.x,
                    activeChapter.targetPos.z,
                    `${activeChapter.label} Objective`
                  )
                }
                className="w-full py-2.5 px-4 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-sm transition-colors cursor-pointer"
              >
                Fast Travel Near Active Chapter Objective
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
