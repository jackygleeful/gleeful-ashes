import React from 'react';
import {
  Check,
  Coins,
  Compass,
  Crosshair,
  Crown,
  Eye,
  Flame,
  Lock,
  Shield,
  Sparkles,
  Swords,
  Volume2,
  Wind,
  X,
} from 'lucide-react';
import {
  ASCENDED_FERMIX_ABILITIES,
  computeAscendedDragonBond,
} from '../game/ascensionData';
import { computeDragonMastery } from '../game/legacyData';
import { computeDragonBondLevel, DRAGON_COMBAT_UPGRADES } from '../game/legendData';
import {
  AscendedFermixAbilityId,
  DragonActionCommand,
  DragonCombatUpgrades,
  DragonCommandMode,
  DragonCustomizationEntry,
  DragonSpeciesDef,
  PlayerProgress,
} from '../game/types';
import { DRAGON_SPECIES, KINGDOMS } from '../game/worldData';

interface DragonRosterModalProps {
  progress: PlayerProgress;
  isRidingDragon: boolean;
  dragonCommandMode?: DragonCommandMode;
  onDragonCommand?: (cmd: DragonActionCommand) => void;
  onSelectDragon: (dragonId: DragonSpeciesDef['id'], summonNow: boolean) => void;
  onCustomizeDragon: (
    dragonId: DragonSpeciesDef['id'],
    patch: Partial<DragonCustomizationEntry>
  ) => void;
  onUpgradeDragon: (dragonId: DragonSpeciesDef['id']) => void;
  onUpgradeDragonCombat?: (upgradeId: keyof DragonCombatUpgrades) => void;
  onUnlockAscendedDragonAbility?: (abilityId: AscendedFermixAbilityId) => void;
  onFastTravelToRoost: (x: number, z: number, label: string) => void;
  onOpenDragonArena?: () => void;
  onClose: () => void;
}

const SCALE_SWATCHES = [
  { label: 'Default', hex: null },
  { label: 'Obsidian', hex: '#161822' },
  { label: 'Crimson Ash', hex: '#631d19' },
  { label: 'Emerald Jade', hex: '#1d544a' },
  { label: 'Glacial Silver', hex: '#88abc2' },
  { label: 'Royal Gold', hex: '#8c6927' },
];

const FIRE_SWATCHES = [
  { label: 'Default', hex: null },
  { label: 'Golden Fire', hex: '#ffaa2b' },
  { label: 'Emerald Gale', hex: '#4be3b8' },
  { label: 'Frost Nova', hex: '#7dd3fc' },
  { label: 'Volcanic Magma', hex: '#ff451a' },
  { label: 'Violet Aether', hex: '#a855f7' },
];

function hexFromNumber(num: number): string {
  return `#${num.toString(16).padStart(6, '0')}`;
}

export const DragonRosterModal: React.FC<DragonRosterModalProps> = ({
  progress,
  isRidingDragon,
  dragonCommandMode = 'stay',
  onDragonCommand,
  onSelectDragon,
  onCustomizeDragon,
  onUpgradeDragon,
  onUpgradeDragonCombat,
  onUnlockAscendedDragonAbility,
  onFastTravelToRoost,
  onOpenDragonArena,
  onClose,
}) => {
  const bondInfo = computeDragonBondLevel(progress.dragonBondXp ?? 0);
  const masteryInfo = computeDragonMastery(progress.dragonBondXp ?? 0);
  const ascendedBond = computeAscendedDragonBond(progress.dragonBondXp ?? 0);
  const unlockedAscended = progress.unlockedAscendedDragonAbilities ?? [];
  const combatUpgrades: DragonCombatUpgrades = progress.dragonCombatUpgrades ?? {
    flameBreath: 0,
    clawTail: 0,
    aegisWard: 0,
    teamSynergy: 0,
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-6 bg-black/75">
      <div className="w-full max-w-5xl max-h-[90vh] rounded-md bg-[#0E1119] border border-[#D4A359]/35 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#F5EFE2] flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#D4A359]" />
              Elder Dragons &amp; Sky Mastery
            </h2>
            <p className="text-xs text-[#A8A18F] mt-0.5 font-mono-num">
              {progress.unlockedDragons.length}/{DRAGON_SPECIES.length} Bonded · Bond Lv{' '}
              {bondInfo.level}
              {masteryInfo.isMasteryUnlocked ? ` · Mastery ${masteryInfo.tierRoman}` : ''} ·{' '}
              {progress.inventory.gold} Gold · {progress.inventory.aetherShards} Shards ·{' '}
              {progress.warMaterials?.dragonsteel ?? 0} Dragonsteel ·{' '}
              {progress.warMaterials?.emberCores ?? 0} Ember Cores
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onOpenDragonArena && (
              <button
                onClick={onOpenDragonArena}
                className="px-3 py-1.5 rounded bg-[#271C14] hover:bg-[#38271B] border border-[#F5B942]/55 text-xs font-semibold text-[#FCE09C] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Swords className="w-3.5 h-3.5" />
                Dragon Arena
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Close dragon roster"
              className="p-2 rounded text-[#A8A18F] hover:text-[#F5EFE2] hover:bg-white/5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dragon Bond Mastery & Companion Commands Bar */}
        <div className="px-5 py-3.5 border-b border-white/10 bg-[#121622] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
              <span className="font-semibold text-[#F5D69B]">
                Bond Lv {bondInfo.level}: {bondInfo.title}
              </span>
              <span className="text-[#6E695E]">·</span>
              <span className="text-[#5CC9B3]">{bondInfo.perkSummary}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-3">
              <div className="h-1.5 flex-1 min-w-[140px] max-w-xs rounded bg-[#1E2433] overflow-hidden">
                <div
                  className="h-full bg-[#D4A359]"
                  style={{
                    width: `${
                      masteryInfo.isMasteryUnlocked
                        ? Math.min(100, (masteryInfo.tierXp / masteryInfo.nextTierXp) * 100)
                        : Math.min(100, (bondInfo.currentXp / bondInfo.nextLevelXp) * 100)
                    }%`,
                  }}
                />
              </div>
              <span className="font-mono-num text-[11px] text-[#A8A18F]">
                {Math.round(progress.totalFlightDistance ?? 0)}m Total · Longest{' '}
                {Math.round(progress.personalRecords?.longestSingleFlight ?? 0)}m ·{' '}
                {progress.aerialKills ?? 0} Aerial Kills
              </span>
            </div>
            <div className="mt-1 text-[11px] text-[#F5B942] flex items-center gap-1.5">
              <Crown className="w-3 h-3 shrink-0" />
              <span>
                {masteryInfo.isMasteryUnlocked
                  ? `Dragon Mastery Tier ${masteryInfo.tierRoman} — ${masteryInfo.perkLabel}`
                  : masteryInfo.perkLabel}
              </span>
            </div>
            <div className="mt-0.5 text-[11px] text-[#C8C3B6]">
              {bondInfo.unlockedCommandHint}
            </div>
          </div>

          {onDragonCommand && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => onDragonCommand('summon')}
                className="px-2.5 py-1.5 rounded text-[11px] font-semibold border border-[#D4A359]/60 bg-[#271E12] hover:bg-[#382B19] text-[#FCE09C] flex items-center gap-1 cursor-pointer"
              >
                <Wind className="w-3 h-3" />
                Call Dragon
              </button>
              {(
                [
                  ['defend', 'Guard'],
                  ['focus_target', 'Focus'],
                  ['protect_ally', 'Protect Ally'],
                  ['hold_position', 'Hold'],
                  ['follow', 'Follow'],
                  ['stay', 'Stay'],
                  ['patrol', 'Patrol'],
                ] as const
              ).map(([cmd, label]) => {
                const modeMatch =
                  (cmd === 'focus_target' && dragonCommandMode === 'focus') ||
                  (cmd === 'protect_ally' && dragonCommandMode === 'protect_ally') ||
                  (cmd === 'hold_position' && dragonCommandMode === 'hold') ||
                  dragonCommandMode === cmd;
                return (
                  <button
                    key={cmd}
                    onClick={() => onDragonCommand(cmd)}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-semibold border cursor-pointer ${
                      modeMatch
                        ? 'bg-[#D4A359] text-[#0B0D12] border-[#D4A359]'
                        : 'bg-[#171C2A] text-[#DFD8C8] border-white/12 hover:border-[#D4A359]/50'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
              <button
                onClick={() => onDragonCommand('aerial_support')}
                className="px-2.5 py-1.5 rounded text-[11px] font-semibold border border-[#FB923C]/55 bg-[#2A1810] hover:bg-[#3A2116] text-[#FDBA74] flex items-center gap-1 cursor-pointer"
              >
                <Crosshair className="w-3 h-3" />
                Aerial Support
              </button>
              <button
                onClick={() => onDragonCommand('sky_watch')}
                className="px-2.5 py-1.5 rounded text-[11px] font-semibold border border-[#38BDF8]/50 bg-[#112333] hover:bg-[#193248] text-[#BAE6FD] flex items-center gap-1 cursor-pointer"
              >
                <Eye className="w-3 h-3" />
                Sky Watch
              </button>
              <button
                onClick={() => onDragonCommand('sweep')}
                className="px-2.5 py-1.5 rounded text-[11px] font-semibold border border-[#F97316]/55 bg-[#2B1712] hover:bg-[#3B2018] text-[#FED7AA] flex items-center gap-1 cursor-pointer"
              >
                <Flame className="w-3 h-3" />
                Flame Sweep
              </button>
              <button
                onClick={() => onDragonCommand('shield')}
                className="px-2.5 py-1.5 rounded text-[11px] font-semibold border border-[#38BDF8]/50 bg-[#122230] hover:bg-[#193044] text-[#BAE6FD] flex items-center gap-1 cursor-pointer"
              >
                <Shield className="w-3 h-3" />
                Aegis Ward
              </button>
              <button
                onClick={() => onDragonCommand('roar')}
                className="px-2.5 py-1.5 rounded text-[11px] font-semibold border border-[#F5B942]/45 bg-[#241B14] hover:bg-[#33261B] text-[#FCE09C] flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3 h-3" />
                Roar
              </button>
              <button
                onClick={() => onDragonCommand('fire')}
                className="px-2.5 py-1.5 rounded text-[11px] font-semibold border border-[#F97316]/45 bg-[#241410] hover:bg-[#331B16] text-[#FDBA74] flex items-center gap-1 cursor-pointer"
              >
                <Flame className="w-3 h-3" />
                Fire Assist
              </button>
              <button
                onClick={() => onDragonCommand('recall')}
                className="px-2.5 py-1.5 rounded text-[11px] font-semibold border border-white/15 bg-[#171C2A] hover:bg-[#22293C] text-[#C8C3B6] cursor-pointer"
              >
                Recall
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Content: Combat Cooperation Upgrades + Dragon Cards Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Dragon Combat Cooperation Upgrades (Ranks 1-5) */}
          {onUpgradeDragonCombat && (
            <section className="rounded-md bg-[#121622] border border-[#D4A359]/25 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#F5EFE2] flex items-center gap-2">
                    <Swords className="w-4 h-4 text-[#D4A359]" />
                    Dragon Combat Cooperation Upgrades (Master Rank 5)
                  </h3>
                  <p className="text-[11px] text-[#A8A18F] mt-0.5">
                    Train joint battlefield tactics with Fermix &amp; Elder Dragons — Ranks 4 &amp; 5
                    unlock Siege-Breaker, Surround Auto-Ward, Trinity Covenant Surge &amp; Eternal
                    Champion Finishers using Dragonsteel &amp; Ember Cores from War Encounters.
                  </p>
                </div>
                <div className="text-xs font-mono-num text-[#F5D69B] bg-[#181D2B] border border-white/10 px-2.5 py-1 rounded flex flex-wrap gap-x-2">
                  <span>{progress.inventory.gold}g</span>
                  <span>·</span>
                  <span>{progress.inventory.aetherShards} Shards</span>
                  <span>·</span>
                  <span className="text-[#E2E8F0]">{progress.warMaterials?.dragonsteel ?? 0} Steel</span>
                  <span>·</span>
                  <span className="text-[#FB923C]">{progress.warMaterials?.emberCores ?? 0} Cores</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {DRAGON_COMBAT_UPGRADES.map((upg) => {
                  const rank = combatUpgrades[upg.id] ?? 0;
                  const isMax = rank >= upg.maxRank;
                  const goldCost = isMax ? 0 : upg.goldCosts[rank];
                  const shardCost = isMax ? 0 : upg.shardCosts[rank];
                  const steelCost = isMax ? 0 : (upg.dragonsteelCosts?.[rank] ?? 0);
                  const coreCost = isMax ? 0 : (upg.emberCoreCosts?.[rank] ?? 0);
                  const playerSteel = progress.warMaterials?.dragonsteel ?? 0;
                  const playerCores = progress.warMaterials?.emberCores ?? 0;
                  const canAfford =
                    !isMax &&
                    progress.inventory.gold >= goldCost &&
                    progress.inventory.aetherShards >= shardCost &&
                    playerSteel >= steelCost &&
                    playerCores >= coreCost;

                  return (
                    <div
                      key={upg.id}
                      className="rounded bg-[#0E1119] border border-white/10 p-3 flex flex-col justify-between gap-2.5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-xs font-semibold text-[#F5EFE2]">{upg.name}</div>
                          <span className="font-mono-num text-[11px] text-[#D4A359] shrink-0">
                            {rank}/{upg.maxRank}
                          </span>
                        </div>
                        <div className="text-[10px] text-[#5CC9B3] mt-0.5">{upg.subtitle}</div>
                        <div className="flex items-center gap-1 mt-2">
                          {Array.from({ length: upg.maxRank }).map((_, idx) => (
                            <span
                              key={idx}
                              className={`h-1.5 flex-1 rounded-sm ${
                                idx < rank
                                  ? idx >= 3
                                    ? 'bg-[#FB923C]'
                                    : 'bg-[#D4A359]'
                                  : 'bg-[#1E2433]'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-[11px] text-[#A8A18F] mt-2 leading-snug">
                          {upg.perRankText}
                        </p>
                        <div className="mt-2 pt-2 border-t border-white/8 space-y-1 text-[10px] leading-snug">
                          <div className={rank >= 4 ? 'text-[#5CC9B3]' : 'text-[#9E9785]'}>
                            {upg.tier4Perk}
                          </div>
                          <div className={rank >= 5 ? 'text-[#F5B942]' : 'text-[#8E8878]'}>
                            {upg.tier5Perk}
                          </div>
                        </div>
                      </div>

                      <button
                        disabled={!canAfford}
                        onClick={() => onUpgradeDragonCombat(upg.id)}
                        className={`w-full px-2.5 py-1.5 rounded text-[11px] font-semibold inline-flex flex-wrap items-center justify-center gap-1 ${
                          isMax
                            ? 'bg-[#17212A] text-[#5CC9B3] cursor-default'
                            : canAfford
                            ? 'bg-[#262017] hover:bg-[#382E1E] border border-[#D4A359]/55 text-[#F5D69B] cursor-pointer'
                            : 'bg-[#151924] text-[#6E695E] cursor-not-allowed'
                        }`}
                      >
                        {isMax ? (
                          <>
                            <Sparkles className="w-3 h-3" /> Mastered
                          </>
                        ) : (
                          <>
                            <Coins className="w-3 h-3 text-[#F5B942]" />
                            <span>
                              {goldCost}g · {shardCost}S
                              {steelCost > 0 ? ` · ${steelCost} Steel` : ''}
                              {coreCost > 0 ? ` · ${coreCost} Core` : ''}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Ascended Fermix Mastery — Beyond Bond Lv 12 (Expansion XII) */}
          <section className="rounded-md bg-[#131724] border border-[#F5B942]/40 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-sm sm:text-base font-bold text-[#FDE68A] flex items-center gap-2">
                  <Crown className="w-4 h-4 text-[#F5B942]" />
                  Ascended Fermix Mastery —{' '}
                  {ascendedBond.isAscendedUnlocked
                    ? `Tier ${ascendedBond.tierRoman}: ${ascendedBond.tierTitle}`
                    : ascendedBond.tierTitle}
                </h3>
                <p className="text-[11px] text-[#B8B2A2] mt-0.5">
                  +{ascendedBond.bonusFirePct}% Dragon Breath · +{ascendedBond.bonusWardSec}s Ward · +{ascendedBond.bonusSynergyPct}% Synergy · Unlock 6 Ascended dragon skills using Gold and Covenant Essence.
                </p>
              </div>
              <div className="font-mono-num text-xs bg-[#0E1119] border border-[#D4A359]/35 px-3 py-1.5 rounded text-[#F5D69B] shrink-0">
                {progress.covenantEssence ?? 0} Covenant Essence · {unlockedAscended.length}/{ASCENDED_FERMIX_ABILITIES.length} Unlocked
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ASCENDED_FERMIX_ABILITIES.map((ab) => {
                const isUnlocked = unlockedAscended.includes(ab.id);
                const canAfford =
                  !isUnlocked &&
                  progress.inventory.gold >= ab.unlockCostGold &&
                  (progress.covenantEssence ?? 0) >= ab.unlockCostEssence;
                const castCmd: DragonActionCommand | null =
                  ab.id === 'inferno_wing_guard'
                    ? 'inferno_wing_guard'
                    : ab.id === 'celestial_flame_dive'
                    ? 'celestial_flame_dive'
                    : ab.id === 'elder_dragon_roar'
                    ? 'elder_dragon_roar'
                    : null;

                return (
                  <div
                    key={ab.id}
                    className={`rounded border p-3 flex flex-col justify-between gap-2.5 ${
                      isUnlocked
                        ? 'bg-[#181D2B] border-[#F5B942]/50'
                        : 'bg-[#0E1119] border-white/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-bold text-[#F5EFE2]">{ab.name}</div>
                        <span
                          className={`text-[10px] font-mono-num px-1.5 py-0.5 rounded shrink-0 ${
                            ab.category === 'Defensive' || ab.category === 'Aerial Strike' || ab.category === 'Control'
                              ? 'bg-[#2B1B12] text-[#FDBA74]'
                              : ab.category === 'Emergency'
                              ? 'bg-[#122624] text-[#5EEAD4]'
                              : 'bg-[#1C1B2E] text-[#C4B5FD]'
                          }`}
                        >
                          {ab.category}
                        </span>
                      </div>
                      <div className="text-[10px] text-[#D4A359] mt-0.5">{ab.effectText}</div>
                      <p className="text-[11px] text-[#C2BCB0] mt-1.5 leading-snug">{ab.summary}</p>
                      <div className="text-[10px] font-mono-num text-[#7DD3FC] mt-1.5">{ab.hotkey}</div>
                    </div>

                    {isUnlocked ? (
                      castCmd && onDragonCommand ? (
                        <button
                          onClick={() => onDragonCommand(castCmd)}
                          className="w-full py-1.5 px-2.5 rounded bg-[#2B1D12] hover:bg-[#3D2818] border border-[#F5B942]/60 text-[#FEF08A] text-[11px] font-semibold cursor-pointer"
                        >
                          Trigger {ab.name}
                        </button>
                      ) : (
                        <div className="w-full py-1.5 px-2.5 rounded bg-[#142523] text-[#5CC9B3] text-[11px] font-semibold text-center">
                          Active in Battle
                        </div>
                      )
                    ) : (
                      <button
                        disabled={!canAfford || !onUnlockAscendedDragonAbility}
                        onClick={() => onUnlockAscendedDragonAbility?.(ab.id)}
                        className={`w-full py-1.5 px-2.5 rounded text-[11px] font-semibold inline-flex items-center justify-center gap-1 ${
                          canAfford
                            ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                            : 'bg-[#151924] text-[#6E695E] cursor-not-allowed'
                        }`}
                      >
                        <Coins className="w-3 h-3" />
                        <span>
                          Unlock ({ab.unlockCostGold}g · {ab.unlockCostEssence} Essence)
                        </span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DRAGON_SPECIES.map((sp) => {
              const unlocked = progress.unlockedDragons.includes(sp.id);
              const isActive = progress.activeDragonId === sp.id;
              const kingdom = KINGDOMS[sp.kingdom];
              const cust = progress.dragonCustomizations?.[sp.id] ?? {
                scaleColorHex: null,
                fireColorHex: null,
                upgradeRank: 0,
              };
              const rankBonus = cust.upgradeRank * 5;
              const upgradeCost = 90 + cust.upgradeRank * 65;
              const canUpgrade =
                unlocked && cust.upgradeRank < 5 && progress.inventory.gold >= upgradeCost;

              const scaleHex = cust.scaleColorHex ?? hexFromNumber(sp.scaleColor);
              const fireHex = cust.fireColorHex ?? hexFromNumber(sp.fireColor);
              const eyeHex = cust.fireColorHex ?? hexFromNumber(sp.eyeColor);

              return (
                <div
                  key={sp.id}
                  className={`rounded-md p-4 sm:p-5 border flex flex-col justify-between gap-4 transition-colors ${
                    isActive
                      ? 'bg-[#171C2A] border-[#D4A359]'
                      : unlocked
                      ? 'bg-[#131722] border-white/12'
                      : 'bg-[#10131C] border-white/8 opacity-85'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-11 h-11 rounded-md border border-white/15 flex items-center justify-center shrink-0"
                          style={{
                            background: `radial-gradient(circle at 35% 35%, ${eyeHex}, ${scaleHex} 75%)`,
                          }}
                        >
                          <Flame className="w-5 h-5 text-white drop-shadow" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] truncate">
                            {sp.name}{' '}
                            {unlocked && cust.upgradeRank > 0 && (
                              <span className="font-mono-num text-xs text-[#D4A359]">
                                +{cust.upgradeRank}
                              </span>
                            )}
                          </h3>
                          <p className="text-xs text-[#D4A359] truncate">{sp.title}</p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-medium" style={{ color: kingdom.accentHex }}>
                          {kingdom.name}
                        </span>
                        <div className="text-[11px] text-[#9E9785] mt-0.5 flex items-center justify-end gap-1">
                          {isActive ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#D4A359]" />
                              <span className="text-[#D4A359]">Active</span>
                            </>
                          ) : unlocked ? (
                            <span className="text-[#5CC9B3]">Bonded</span>
                          ) : (
                            <>
                              <Lock className="w-3 h-3 text-[#8E8878]" />
                              <span>Wild Roost</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#C8C3B6] mt-2.5 leading-relaxed">
                      {sp.description}
                    </p>

                    {/* Stat Bars */}
                    <div className="mt-3 space-y-1.5">
                      {[
                        {
                          label: 'Flight Speed',
                          value: Math.min(120, sp.speedRating + rankBonus),
                          icon: Wind,
                          color: '#5CC9B3',
                        },
                        {
                          label: 'Breath Power',
                          value: Math.min(125, sp.firePower + rankBonus),
                          icon: Flame,
                          color: fireHex,
                        },
                        {
                          label: 'Scale Armor',
                          value: Math.min(120, sp.armorRating + rankBonus),
                          icon: Shield,
                          color: '#D4A359',
                        },
                      ].map((stat) => {
                        const Icon = stat.icon;
                        return (
                          <div key={stat.label}>
                            <div className="flex items-center justify-between text-[11px] text-[#BDB6A4] mb-0.5">
                              <span className="inline-flex items-center gap-1.5">
                                <Icon className="w-3 h-3" style={{ color: stat.color }} />
                                {stat.label}
                              </span>
                              <span className="font-mono-num">{stat.value}</span>
                            </div>
                            <div className="h-1.5 w-full rounded-sm bg-[#1E222E] overflow-hidden">
                              <div
                                className="h-full rounded-sm"
                                style={{
                                  width: `${Math.min(100, (stat.value / 125) * 100)}%`,
                                  backgroundColor: stat.color,
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Signature Special Ability */}
                    <div className="mt-3 p-2.5 rounded bg-[#0E1119] border border-white/8">
                      <div className="text-xs font-semibold text-[#F4EFE4]">
                        Special: {sp.specialName}
                      </div>
                      <p className="text-[11px] text-[#9E9785] mt-0.5">{sp.specialDesc}</p>
                    </div>

                    {/* Dragon Appearance Customization & Bond Upgrades */}
                    {unlocked && (
                      <div className="mt-3 p-3 rounded bg-[#0E1119] border border-white/8 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-[#BDB6A4]">Scale Tint</span>
                          <div className="flex items-center gap-1.5">
                            {SCALE_SWATCHES.map((sw) => {
                              const activeSwatch = cust.scaleColorHex === sw.hex;
                              return (
                                <button
                                  key={sw.label}
                                  title={sw.label}
                                  onClick={() =>
                                    onCustomizeDragon(sp.id, { scaleColorHex: sw.hex })
                                  }
                                  style={{
                                    backgroundColor: sw.hex ?? hexFromNumber(sp.scaleColor),
                                  }}
                                  className={`w-5 h-5 rounded-full border-2 cursor-pointer ${
                                    activeSwatch ? 'border-[#F5D393] scale-110' : 'border-white/25'
                                  }`}
                                />
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-[#BDB6A4]">Breath &amp; Eye Flame</span>
                          <div className="flex items-center gap-1.5">
                            {FIRE_SWATCHES.map((sw) => {
                              const activeSwatch = cust.fireColorHex === sw.hex;
                              return (
                                <button
                                  key={sw.label}
                                  title={sw.label}
                                  onClick={() =>
                                    onCustomizeDragon(sp.id, { fireColorHex: sw.hex })
                                  }
                                  style={{
                                    backgroundColor: sw.hex ?? hexFromNumber(sp.fireColor),
                                  }}
                                  className={`w-5 h-5 rounded-full border-2 cursor-pointer ${
                                    activeSwatch ? 'border-[#F5D393] scale-110' : 'border-white/25'
                                  }`}
                                />
                              );
                            })}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-white/8 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-[#C8C2B4] font-mono-num">
                            Bond Rank {cust.upgradeRank}/5
                          </span>
                          <button
                            disabled={!canUpgrade}
                            onClick={() => onUpgradeDragon(sp.id)}
                            className={`px-2.5 py-1.5 rounded text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap ${
                              cust.upgradeRank >= 5
                                ? 'bg-[#19202B] text-[#5CC9B3] cursor-default'
                                : canUpgrade
                                ? 'bg-[#262017] hover:bg-[#382E1E] border border-[#D4A359]/55 text-[#F5D69B] cursor-pointer'
                                : 'bg-[#161923] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            {cust.upgradeRank >= 5 ? (
                              <>
                                <Sparkles className="w-3 h-3" /> Max Bond
                              </>
                            ) : (
                              <>
                                <Coins className="w-3 h-3 text-[#F5B942]" />
                                Upgrade ({upgradeCost}g)
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                    {unlocked ? (
                      <>
                        <button
                          onClick={() => onSelectDragon(sp.id, false)}
                          disabled={isActive}
                          className={`px-3 py-2 rounded text-xs font-semibold transition-colors whitespace-nowrap ${
                            isActive
                              ? 'bg-[#1D2230] text-[#8E8878] cursor-default'
                              : 'bg-[#1A2030] hover:bg-[#252D42] border border-white/12 text-[#F4EFE4] cursor-pointer'
                          }`}
                        >
                          {isActive ? 'Selected' : 'Select'}
                        </button>
                        <button
                          onClick={() => onSelectDragon(sp.id, true)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Flame className="w-3.5 h-3.5" />
                          {isActive && isRidingDragon ? 'Already Soaring' : `Summon & Fly ${sp.name}`}
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="text-xs text-[#9E9785]">
                          Visit roost in {kingdom.name} &amp; bond
                        </span>
                        <button
                          onClick={() =>
                            onFastTravelToRoost(
                              sp.roostPos.x,
                              sp.roostPos.z + 10,
                              `${sp.name}'s Roost`
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#1A2030] hover:bg-[#262E44] border border-[#D4A359]/40 text-[#F5D69B] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Compass className="w-3.5 h-3.5" />
                          Travel Near Roost
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
