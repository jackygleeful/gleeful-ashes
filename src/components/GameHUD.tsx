import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Camera,
  ChevronDown,
  ChevronUp,
  Coins,
  Compass,
  Crosshair,
  Eye,
  Flame,
  FlaskConical,
  Map as MapIcon,
  PartyPopper,
  Pause,
  RotateCw,
  Shield,
  Sparkles,
  Sword,
  Tent,
  Trophy,
  User,
  Users,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { FIGHTING_STYLES } from '../game/combatMasteryData';
import { ALL_CRUCIBLE_MODIFIERS } from '../game/eternalChampionData';
import { CAMPAIGN_CHAPTERS, WEAPONS } from '../game/storyData';
import {
  ActiveModal,
  DragonActionCommand,
  FightingStyleId,
  GameSettings,
  LiveHUDState,
  PlayerProgress,
} from '../game/types';
import { KINGDOMS } from '../game/worldData';
import { FERMIX_TACTICAL_COMMANDS_XV, getKingdomThreatBadge } from '../game/eternalCrownData';
import { MobileTouchControls } from './MobileTouchControls';

interface GameHUDProps {
  hud: LiveHUDState;
  progress: PlayerProgress;
  settings: GameSettings;
  editTouchLayout?: boolean;
  autoSavePulse?: boolean;
  onUpdateCustomOffsets?: (next: GameSettings['touchCustomOffsets']) => void;
  onExitEditTouchLayout?: () => void;
  onOpenModal: (modal: ActiveModal) => void;
  onTriggerSkill: (slot: number) => void;
  onToggleDragon: () => void;
  onDragonCommand?: (cmd: DragonActionCommand) => void;
  onExitTrial?: () => void;
  onToggleMinimalHud?: () => void;
  onUsePotion: (kind: 'health' | 'magic') => void;
  onToggleCamera: () => void;
  onVirtualInput: (moveX: number, moveZ: number, ascend?: number, sprint?: boolean) => void;
  onTouchBlocking: (blocking: boolean) => void;
  onTouchHeavyCharge?: (holding: boolean) => void;
  onQuickComboHold?: (holding: boolean) => void;
  onQuickSwitchLoadout?: (slotIndex: number) => void;
  onQuickSwitchStyle?: (styleId: FightingStyleId) => void;
  onCombatAction: (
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
  ) => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  hud,
  progress,
  settings,
  editTouchLayout = false,
  autoSavePulse = false,
  onUpdateCustomOffsets,
  onExitEditTouchLayout,
  onOpenModal,
  onTriggerSkill,
  onToggleDragon,
  onDragonCommand,
  onExitTrial,
  onToggleMinimalHud,
  onUsePotion,
  onToggleCamera,
  onVirtualInput,
  onTouchBlocking,
  onTouchHeavyCharge,
  onQuickComboHold,
  onQuickSwitchLoadout,
  onQuickSwitchStyle,
  onCombatAction,
}) => {
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [quickBuildOpen, setQuickBuildOpen] = useState(false);

  const chapter = CAMPAIGN_CHAPTERS[progress.currentChapterIndex] ?? CAMPAIGN_CHAPTERS[0];
  const equippedWeapon = WEAPONS.find((w) => w.id === progress.customization.weaponId) ?? WEAPONS[0];
  const kingdomAccent = KINGDOMS[hud.kingdom]?.accentHex ?? '#D4A359';

  const hpPct = Math.max(0, Math.min(100, (hud.hp / Math.max(1, hud.maxHp)) * 100));
  const stamPct = Math.max(0, Math.min(100, (hud.stamina / Math.max(1, hud.maxStamina)) * 100));
  const magPct = Math.max(0, Math.min(100, (hud.magic / Math.max(1, hud.maxMagic)) * 100));
  const dragonStamPct = Math.max(
    0,
    Math.min(100, (hud.dragonStamina / Math.max(1, hud.dragonMaxStamina)) * 100)
  );
  const oxygenPct = Math.max(0, Math.min(100, (hud.oxygen / Math.max(1, hud.maxOxygen)) * 100));
  const largeText = settings.textSize === 'large';

  const headingDeg = (((-hud.compassHeading * 180) / Math.PI) % 360 + 360) % 360;
  const cardinal =
    headingDeg >= 337.5 || headingDeg < 22.5
      ? 'N'
      : headingDeg < 67.5
      ? 'NE'
      : headingDeg < 112.5
      ? 'E'
      : headingDeg < 157.5
      ? 'SE'
      : headingDeg < 202.5
      ? 'S'
      : headingDeg < 247.5
      ? 'SW'
      : headingDeg < 292.5
      ? 'W'
      : 'NW';

  const hudScale = Math.max(0.85, Math.min(1.2, settings.hudScale ?? 1.0));
  const mapSizeTier = settings.minimapSize ?? 'medium';
  const minimapRadius =
    mapSizeTier === 'small'
      ? settings.touchControls
        ? 34
        : 44
      : mapSizeTier === 'large'
      ? settings.touchControls
        ? 52
        : 66
      : settings.touchControls
      ? 42
      : 54;
  const minimapWorldRange = 135;

  const toMinimapXY = (wx: number, wz: number) => {
    const dx = wx - hud.playerPos.x;
    const dz = wz - hud.playerPos.z;
    const dist = Math.hypot(dx, dz);
    const clamped = Math.min(dist, minimapWorldRange);
    const ratio = dist > 0.01 ? clamped / minimapWorldRange : 0;
    const nx = dist > 0.01 ? (dx / dist) * ratio * (minimapRadius - 6) : 0;
    const ny = dist > 0.01 ? (dz / dist) * ratio * (minimapRadius - 6) : 0;
    return { x: minimapRadius + nx, y: minimapRadius + ny };
  };

  const objTarget = progress.customMapMarker ?? chapter.targetPos;
  const objDot = toMinimapXY(objTarget.x, objTarget.z);

  // Minimal HUD Mode: clean cinematic view with discreet restore button & essential prompts
  if (settings.minimalHud) {
    return (
      <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between safe-hud select-none">
        <div className="flex items-start justify-end gap-1.5">
          {onToggleMinimalHud && (
            <button
              onClick={onToggleMinimalHud}
              className="pointer-events-auto px-3 py-1.5 rounded bg-[#0E1119]/85 hover:bg-[#191F2E] border border-white/15 text-[11px] text-[#E6E0D3] flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#D4A359]" />
              <span>Show HUD</span>
            </button>
          )}
          <button
            onClick={() => onOpenModal('pause')}
            aria-label="Pause"
            className="pointer-events-auto p-1.5 rounded bg-[#0E1119]/85 border border-white/15 text-[#E6E0D3] cursor-pointer"
          >
            <Pause className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-2">
          {hud.inDeepDiveZone && (
            <div className="w-56 rounded bg-[#0B1C24]/92 border border-[#5EEAD4]/55 px-3 py-1.5">
              <div className="flex justify-between text-[10px] text-[#99F6E4] mb-1">
                <span>Deep-Dive Breath</span>
                <span className="font-mono-num">{hud.oxygen}/{hud.maxOxygen}</span>
              </div>
              <div className="h-1.5 w-full rounded bg-[#142C36] overflow-hidden">
                <div className="h-full bg-[#2DD4BF]" style={{ width: `${oxygenPct}%` }} />
              </div>
            </div>
          )}

          {hud.interactionPrompt && (
            <button
              onClick={() => onCombatAction('interact')}
              className="pointer-events-auto rounded-md bg-[#0E1119]/95 border border-[#D4A359]/65 px-4 py-2 flex items-center gap-2.5 text-xs sm:text-sm text-[#F6EFE2] cursor-pointer"
            >
              <span className="font-mono-num text-xs font-bold px-2 py-0.5 rounded bg-[#D4A359] text-[#0B0D12]">
                {settings.touchControls ? 'TAP' : hud.interactionPrompt.key}
              </span>
              <span className="font-medium">{hud.interactionPrompt.label}</span>
            </button>
          )}

          {settings.touchControls && (
            <MobileTouchControls
              hud={hud}
              settings={settings}
              editLayoutMode={editTouchLayout}
              onUpdateCustomOffsets={onUpdateCustomOffsets}
              onExitEditLayout={onExitEditTouchLayout}
              onVirtualInput={onVirtualInput}
              onTouchBlocking={onTouchBlocking}
              onTouchHeavyCharge={onTouchHeavyCharge}
              onQuickComboHold={onQuickComboHold}
              onCombatAction={onCombatAction}
              onTriggerSkill={onTriggerSkill}
              onToggleDragon={onToggleDragon}
              onDragonCommand={onDragonCommand}
              unlockedAscendedAbilities={progress.unlockedAscendedDragonAbilities}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between safe-hud select-none">
      {/* Subtle aquatic vignette when swimming or diving */}
      {hud.isSwimming && (
        <div
          className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 ${
            hud.isDiving
              ? 'bg-[radial-gradient(ellipse_at_center,rgba(12,74,94,0.18)_20%,rgba(8,52,72,0.58)_100%)]'
              : 'bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(28,128,140,0.28)_100%)]'
          }`}
        />
      )}

      {/* Subtle motion-speed edge vignette when boosting on dragon or dodging */}
      {settings.motionBlur && !settings.reducedMotion && hud.isBoosting && (
        <div className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-150 bg-[radial-gradient(ellipse_at_center,transparent_54%,rgba(245,185,66,0.14)_86%,rgba(11,13,18,0.42)_100%)]" />
      )}

      {/* Subtle cinematic depth-of-field edge framing when enabled */}
      {settings.depthOfField && !settings.reducedEffects && !hud.isSwimming && (
        <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_64%,rgba(8,10,16,0.28)_100%)]" />
      )}

      {/* Floating 3D-Projected Combat Damage Numbers */}
      {settings.showDamageNumbers && hud.damageNumbers.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
          {hud.damageNumbers.map((d) => {
            const color =
              d.kind === 'crit'
                ? '#FDE047'
                : d.kind === 'flank'
                ? '#38BDF8'
                : d.kind === 'dragon'
                ? '#FB923C'
                : d.kind === 'magic'
                ? '#C084FC'
                : d.kind === 'blocked'
                ? '#94A3B8'
                : d.kind === 'heal'
                ? '#4ADE80'
                : d.kind === 'heavy'
                ? '#F59E0B'
                : '#F5EFE2';
            const isMajor =
              d.kind === 'crit' || d.kind === 'dragon' || d.kind === 'flank' || d.kind === 'heavy';
            const opacity = Math.max(0, Math.min(1, 1 - d.age * d.age));
            return (
              <div
                key={d.id}
                className="absolute font-mono-num font-extrabold leading-none text-center"
                style={{
                  left: `${d.xPct}%`,
                  top: `${d.yPct}%`,
                  transform: `translate(-50%, -50%) scale(${isMajor ? 1.08 : 0.96})`,
                  color,
                  opacity,
                  textShadow: '0 2px 6px rgba(0,0,0,0.92), 0 0 2px rgba(0,0,0,0.95)',
                }}
              >
                {d.label && (
                  <div className="text-[9px] font-display uppercase tracking-[0.14em] mb-0.5">
                    {d.label}
                  </div>
                )}
                <div className={isMajor ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'}>
                  {d.kind === 'heal' ? `+${d.value}` : d.value}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TOP BAR: Left Vitals | Center Compass, Trials & Boss | Right Minimap & Quick Actions */}
      <div className="relative z-10 flex items-start justify-between gap-2 sm:gap-3">
        {/* Top-Left: Vitals + Quick Potions + Gold + Deep-Dive Oxygen */}
        <div
          style={{
            transform: hudScale !== 1 ? `scale(${hudScale})` : undefined,
            transformOrigin: 'top left',
          }}
          className="pointer-events-auto w-48 sm:w-68 rounded-md bg-[#0E1119]/92 border border-white/10 px-3 py-2"
        >
          <div className="flex items-baseline justify-between gap-1.5 mb-1">
            <span className="font-display text-xs sm:text-sm font-semibold text-[#F4EFE4] tracking-wide truncate">
              Jacky
              {(progress.ngPlusCycle ?? 0) > 0 && (
                <span className="ml-1 text-[10px] font-mono-num text-[#E9D5FF]">
                  NG+{progress.ngPlusCycle}
                </span>
              )}
            </span>
            <span className="text-[10px] sm:text-[11px] text-[#C6BFA8] font-mono-num whitespace-nowrap shrink-0">
              Lv {progress.level} · {progress.awakenedFlames.length}/5
            </span>
          </div>

          {/* Vitality */}
          <div className="mb-1">
            <div className="flex justify-between text-[10px] text-[#C8C2B4] mb-0.5">
              <span>HP</span>
              <span className="font-mono-num">
                {hud.hp}/{hud.maxHp}
              </span>
            </div>
            <div className="h-1.5 sm:h-2 w-full rounded-sm bg-[#1E222E] overflow-hidden">
              <div
                className="h-full bg-[#C93B3B] transition-[width] duration-150"
                style={{ width: `${hpPct}%` }}
              />
            </div>
          </div>

          {/* Stamina & Magic */}
          <div className="grid grid-cols-2 sm:grid-cols-1 gap-1.5">
            <div>
              <div className="hidden sm:flex justify-between text-[10px] text-[#B8C4BC] mb-0.5">
                <span>Stamina</span>
                <span className="font-mono-num">
                  {hud.stamina}/{hud.maxStamina}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-sm bg-[#1E222E] overflow-hidden">
                <div
                  className="h-full bg-[#3B9B6D] transition-[width] duration-100"
                  style={{ width: `${stamPct}%` }}
                />
              </div>
            </div>
            <div>
              <div className="hidden sm:flex justify-between text-[10px] text-[#B3C6DF] mb-0.5">
                <span>Aether Magic</span>
                <span className="font-mono-num">
                  {hud.magic}/{hud.maxMagic}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-sm bg-[#1E222E] overflow-hidden">
                <div
                  className="h-full bg-[#4A8FE7] transition-[width] duration-150"
                  style={{ width: `${magPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Potions & Gold */}
          <div className="mt-1.5 pt-1.5 border-t border-white/10 flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1">
              <button
                onClick={() => onUsePotion('health')}
                title="Drink Vitality Draught (V)"
                className="px-1.5 py-0.5 rounded bg-[#1B171D] hover:bg-[#2A1D24] border border-[#C93B3B]/45 text-[10px] sm:text-[11px] text-[#F2D3CE] flex items-center gap-1 cursor-pointer font-mono-num whitespace-nowrap"
              >
                <FlaskConical className="w-3 h-3 text-[#E05252]" />
                <span>{progress.inventory.healthPotions}</span>
              </button>
              <button
                onClick={() => onUsePotion('magic')}
                title="Drink Aether Elixir (G)"
                className="px-1.5 py-0.5 rounded bg-[#151C28] hover:bg-[#1E293B] border border-[#4A8FE7]/45 text-[10px] sm:text-[11px] text-[#CFE2FA] flex items-center gap-1 cursor-pointer font-mono-num whitespace-nowrap"
              >
                <FlaskConical className="w-3 h-3 text-[#5FA3F5]" />
                <span>{progress.inventory.magicElixirs}</span>
              </button>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-mono-num text-[#F5D69B]">
              <Coins className="w-3 h-3 text-[#F5B942]" />
              <span>{progress.inventory.gold}</span>
            </div>
          </div>

          {/* Dragon Flight Stamina Bar while Mounted */}
          {hud.isRidingDragon && (
            <div className="mt-1.5 pt-1.5 border-t border-white/10">
              <div className="flex justify-between text-[10px] text-[#F5D69B] mb-0.5">
                <span>{hud.activeDragonName} Flight Stamina</span>
                <span className="font-mono-num">
                  {hud.dragonStamina}/{hud.dragonMaxStamina}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-sm bg-[#1E222E] overflow-hidden">
                <div
                  className="h-full bg-[#F5B942] transition-[width] duration-100"
                  style={{ width: `${dragonStamPct}%` }}
                />
              </div>
            </div>
          )}

          {/* Deep-Dive Oxygen Meter (ONLY inside the Submerged Moonlit Temple basin) */}
          {hud.inDeepDiveZone && (
            <div className="mt-1.5 pt-1.5 border-t border-[#5EEAD4]/25">
              <div className="flex justify-between text-[10px] text-[#99F6E4] mb-0.5">
                <span>Deep-Dive Breath</span>
                <span className="font-mono-num">
                  {hud.oxygen}/{hud.maxOxygen}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-sm bg-[#10252E] overflow-hidden">
                <div
                  className={`h-full transition-[width] duration-100 ${
                    oxygenPct < 30 ? 'bg-[#EF4444]' : 'bg-[#2DD4BF]'
                  }`}
                  style={{ width: `${oxygenPct}%` }}
                />
              </div>
            </div>
          )}

          {/* Dragon Synergy Meter (Ash & Flame Coordinated Finisher) */}
          <div className="mt-1.5 pt-1.5 border-t border-white/10">
            <div className="flex justify-between text-[10px] mb-0.5">
              <span className={hud.dragonSynergyPct >= 70 ? 'text-[#FDE68A] font-semibold' : 'text-[#D4A359]'}>
                {hud.dragonSynergyPct >= 70 ? 'Ash & Flame READY [Z]' : 'Dragon Synergy'}
              </span>
              <span className="font-mono-num text-[#F5D69B]">{hud.dragonSynergyPct}%</span>
            </div>
            <div className="h-1.5 w-full rounded-sm bg-[#1E222E] overflow-hidden">
              <div
                className={`h-full transition-[width] duration-150 ${
                  hud.dragonSynergyPct >= 70
                    ? 'bg-gradient-to-r from-[#F59E0B] via-[#FDE68A] to-[#EA580C]'
                    : 'bg-[#D97706]'
                }`}
                style={{ width: `${Math.max(0, Math.min(100, hud.dragonSynergyPct))}%` }}
              />
            </div>
            <div className="mt-1 flex items-center justify-between gap-1 text-[9px] text-[#A8A18F] truncate">
              <span className="text-[#F5D69B] truncate">{hud.fermixStatus.behaviorLabel}</span>
              <span className="font-mono-num shrink-0">
                {hud.fermixStatus.bondMilestoneLabel?.split(' · ')[0] ?? 'Bond Lv 1'}
              </span>
            </div>
          </div>

          {/* Combat Momentum & Active Fighting Style */}
          <div className="mt-1.5 pt-1.5 border-t border-white/10">
            <div className="flex items-center justify-between gap-1 text-[10px] mb-0.5">
              <span className="text-[#CBD5E1] font-medium truncate">
                {hud.momentum.activeStyleName}
              </span>
              {hud.momentum.surgeReady ? (
                <span className="font-mono-num font-extrabold text-[#FDE047] tracking-wider uppercase shrink-0">
                  SURGE READY
                </span>
              ) : (
                <span
                  className={`font-mono-num shrink-0 ${
                    hud.momentum.tier === 'legendary'
                      ? 'text-[#FDE047] font-bold'
                      : hud.momentum.tier === 'unstoppable'
                      ? 'text-[#FB923C] font-semibold'
                      : hud.momentum.tier === 'rising'
                      ? 'text-[#38BDF8]'
                      : 'text-[#94A3B8]'
                  }`}
                >
                  {hud.momentum.tierLabel} · {Math.round(hud.momentum.value)}%
                </span>
              )}
            </div>
            <div className="h-1.5 w-full rounded-sm bg-[#1E222E] overflow-hidden">
              <div
                className={`h-full transition-[width] duration-150 ${
                  hud.momentum.surgeReady || hud.momentum.tier === 'legendary'
                    ? 'bg-gradient-to-r from-[#F59E0B] via-[#FDE047] to-[#38BDF8]'
                    : hud.momentum.tier === 'unstoppable'
                    ? 'bg-gradient-to-r from-[#EA580C] to-[#F59E0B]'
                    : hud.momentum.tier === 'rising'
                    ? 'bg-[#38BDF8]'
                    : 'bg-[#64748B]'
                }`}
                style={{ width: `${Math.max(0, Math.min(100, hud.momentum.value))}%` }}
              />
            </div>
          </div>

          {hud.chargedHeavyPct > 12 && (
            <div className="mt-1">
              <div className="flex justify-between text-[9px] text-[#FDE68A]">
                <span>Charging Heavy Cleave</span>
                <span className="font-mono-num">{hud.chargedHeavyPct}%</span>
              </div>
              <div className="h-1 w-full rounded-sm bg-[#241B14] overflow-hidden">
                <div className="h-full bg-[#F59E0B]" style={{ width: `${hud.chargedHeavyPct}%` }} />
              </div>
            </div>
          )}

          {(hud.zevurikaShieldActive ||
            hud.dragonShieldActive ||
            (hud.ascendedDragon?.infernoWingGuardSec ?? 0) > 0 ||
            hud.aetherionResonance ||
            hud.spellBladeInfusionSec > 0 ||
            hud.riposteReady ||
            hud.isBlocking ||
            hud.isDiving) && (
            <div className="mt-1 pt-1 border-t border-white/10 text-[10px] text-[#D4A359] flex flex-wrap items-center gap-1.5">
              {hud.isBlocking && <span>Guard</span>}
              {hud.riposteReady && <span className="text-[#38BDF8] font-bold">Riposte Ready</span>}
              {hud.spellBladeInfusionSec > 0 && (
                <span className="text-[#7DD3FC] font-semibold font-mono-num">
                  Infused {hud.spellBladeInfusionSec.toFixed(0)}s
                </span>
              )}
              {(hud.ascendedDragon?.infernoWingGuardSec ?? 0) > 0 && (
                <span className="text-[#FB923C] font-bold font-mono-num">
                  Wing Guard {hud.ascendedDragon!.infernoWingGuardSec.toFixed(0)}s
                </span>
              )}
              {hud.dragonShieldActive && <span className="text-[#FDE68A] font-semibold">Aegis Ward</span>}
              {hud.zevurikaShieldActive && <span>Light Shield</span>}
              {hud.aetherionResonance && <span>Resonance</span>}
              {hud.isDiving && <span className="text-[#5EEAD4]">Underwater Diving</span>}
            </div>
          )}

          {autoSavePulse && (
            <div className="mt-1 pt-1 border-t border-white/10 text-[10px] text-[#5EEAD4] font-medium flex items-center gap-1">
              <Flame className="w-3 h-3 text-[#D4A359]" />
              <span>Chronicle Auto-Saved</span>
            </div>
          )}

          {settings.showDevMonitor && hud.perfStats && (
            <div className="mt-1.5 pt-1.5 border-t border-white/10 text-[10px] font-mono-num text-[#94A3B8] space-y-0.5">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[#5EEAD4] font-semibold">{hud.perfStats.fps} FPS</span>
                <span>{hud.perfStats.frameMs}ms</span>
                <span>{hud.perfStats.drawCalls} DC</span>
                <span>{Math.round(hud.perfStats.triangles / 1000)}k tri</span>
              </div>
              <div className="flex items-center justify-between text-[9px]">
                <span>Res {hud.perfStats.dynamicScalePct ?? 100}%</span>
                <span
                  className={
                    hud.perfStats.thermalState === 'Cooling'
                      ? 'text-[#FCA5A5]'
                      : hud.perfStats.thermalState === 'Adapting'
                      ? 'text-[#FDE68A]'
                      : 'text-[#86EFAC]'
                  }
                >
                  Thermal: {hud.perfStats.thermalState ?? 'Optimal'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Top-Center: Compass, Active Trial, Boss Bar, Aerial Warning & Toast */}
        <div className="flex flex-col items-center gap-1.5 flex-1 max-w-md min-w-0 mx-auto">
          <button
            onClick={() => onOpenModal('quests')}
            className="pointer-events-auto w-full rounded-md bg-[#0E1119]/92 border border-[#D4A359]/30 px-2.5 sm:px-4 py-1.5 sm:py-2 text-center hover:border-[#D4A359]/60 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] text-[#D4A359]">
              <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="font-mono-num">{cardinal}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">
                {progress.customMapMarker ? progress.customMapMarker.label : chapter.title}
              </span>
              {progress.currentChapterIndex < 29 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num shrink-0">{hud.objectiveDistance}m</span>
                </>
              )}
            </div>
            <p
              className={`${
                largeText ? 'text-xs sm:text-[15px]' : 'text-[11px] sm:text-[13px]'
              } text-[#EFEAE0] font-medium mt-0.5 truncate`}
            >
              {chapter.objectiveText}
            </p>
          </button>

          {/* Expansion XIV — Active World Raid Banner */}
          {hud.activeRaidState && (
            <div className="pointer-events-auto w-full rounded-md bg-[#1a1014]/95 border border-red-400/60 px-3 py-1.5 text-xs space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-red-200 truncate">
                  WORLD RAID · {hud.activeRaidState.title} (Phase {hud.activeRaidState.phase}/{hud.activeRaidState.totalPhases})
                </span>
                <span className="font-mono-num text-[11px] text-amber-300 shrink-0">
                  Structures: {hud.activeRaidState.structuresRemaining}/{hud.activeRaidState.structuresTotal} · Seal {hud.activeRaidState.sealIntegrityPct}%
                </span>
              </div>
              {hud.activeRaidState.fermixAssistLabel && (
                <div className="text-[11px] text-sky-200 truncate">
                  Fermix: {hud.activeRaidState.fermixAssistLabel}
                </div>
              )}
            </div>
          )}

          {/* Expansion XIV — Hall of Champions Live Evaluation Telemetry */}
          {hud.activeChampionMetrics && (
            <div className="pointer-events-auto w-full rounded-md bg-[#111827]/95 border border-sky-400/55 px-3 py-1.5 text-[11px] font-mono-num flex flex-wrap items-center justify-between gap-2 text-sky-100">
              <span className="font-bold text-amber-200 truncate">
                {hud.activeChampionMetrics.title} ({hud.activeChampionMetrics.tier.toUpperCase()})
              </span>
              <span>
                Score ~{hud.activeChampionMetrics.scoreEstimate} · Timing {hud.activeChampionMetrics.timingPct}% · Variety {hud.activeChampionMetrics.varietyPct}% · Defense {hud.activeChampionMetrics.defensePct}%
              </span>
            </div>
          )}

          {/* Expansion XIV — Infinite Frontier Region & Aerial Wind Condition */}
          {(hud.activeInfiniteRegion || hud.activeWindCondition) && (
            <div className="pointer-events-none flex flex-wrap items-center justify-center gap-2 text-[11px]">
              {hud.activeInfiniteRegion && (
                <span className="px-2.5 py-0.5 rounded bg-[#101622]/90 border border-amber-400/45 text-amber-200 font-medium">
                  Infinite Frontier: {hud.activeInfiniteRegion.name} ({hud.activeInfiniteRegion.puzzlesDone}/{hud.activeInfiniteRegion.puzzlesTotal} Puzzles)
                </span>
              )}
              {hud.activeWindCondition && (
                <span className="px-2.5 py-0.5 rounded bg-[#0f1c26]/90 border border-sky-400/45 text-sky-200 font-medium">
                  Wind: {hud.activeWindCondition}
                </span>
              )}
            </div>
          )}

          {/* Expansion XV — Active Siege Operation Banner */}
          {hud.activeSiegeState && (
            <div className="pointer-events-auto w-full rounded-md bg-[#1C1115]/95 border border-red-400/65 px-3 py-1.5 text-xs space-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-red-200 truncate">
                  SIEGE · {hud.activeSiegeState.title} (Stage {hud.activeSiegeState.stage}/{hud.activeSiegeState.totalStages})
                </span>
                <span className="font-mono-num text-[11px] text-amber-300 shrink-0">
                  Civilians {hud.activeSiegeState.civiliansSafePct}% · {Math.ceil(hud.activeSiegeState.timeRemainingSec)}s
                </span>
              </div>
              <div className="text-[11px] text-[#E5DFD2] truncate">
                {hud.activeSiegeState.objectiveLabel}
              </div>
            </div>
          )}

          {/* Expansion XV — Eternal Arena Championship Live Telemetry */}
          {hud.activeArenaState && (
            <div className="pointer-events-auto w-full rounded-md bg-[#121628]/95 border border-amber-400/60 px-3 py-1.5 text-[11px] font-mono-num space-y-0.5 text-amber-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-[#F5D69B] truncate">
                  ETERNAL ARENA · {hud.activeArenaState.title} ({hud.activeArenaState.division.toUpperCase()})
                </span>
                <span>
                  Streak {hud.activeArenaState.streak} · Parries {hud.activeArenaState.parries} · Acc {hud.activeArenaState.accuracyPct}%
                </span>
              </div>
              <div className={`text-[10px] truncate ${hud.activeArenaState.optionalDone ? 'text-emerald-300' : 'text-[#C8C0AE]'}`}>
                {hud.activeArenaState.optionalDone ? '✓ Optional Goal Complete: ' : 'Optional Goal: '}
                {hud.activeArenaState.optionalGoal}
              </div>
            </div>
          )}

          {/* Expansion XV — Ancient Civilization Region & Eternal Alliance Team Strip */}
          {(hud.activeAncientRegion || hud.activeCompanionTeam) && (
            <div className="pointer-events-none flex flex-wrap items-center justify-center gap-2 text-[11px]">
              {hud.activeAncientRegion && (
                <span className="px-2.5 py-0.5 rounded bg-[#141724]/92 border border-[#D4A359]/55 text-[#F5D69B] font-medium">
                  Ancient Civ: {hud.activeAncientRegion.name} · Puzzles {hud.activeAncientRegion.puzzlesDone}/{hud.activeAncientRegion.puzzlesTotal} · Inscriptions {hud.activeAncientRegion.inscriptionsDone}/{hud.activeAncientRegion.inscriptionsTotal}
                </span>
              )}
              {hud.activeCompanionTeam && (
                <span className="px-2.5 py-0.5 rounded bg-[#101C22]/92 border border-teal-400/45 text-teal-200 font-medium">
                  Alliance: {hud.activeCompanionTeam.name} [{hud.activeCompanionTeam.tactic.toUpperCase()}]
                  {hud.activeCompanionTeam.assistReady ? ' · Assist Ready' : ''}
                </span>
              )}
            </div>
          )}

          {/* Active Legendary Trial / Covenant Trial / Eternal Crucible Banner */}
          {hud.activeTrial && (
            <div className="pointer-events-auto w-full rounded-md bg-[#161926]/95 border border-[#D4A359]/60 px-3 py-1.5 flex items-center justify-between gap-2 text-xs">
              <div className="min-w-0">
                <div className="font-display font-bold text-[#F5E6C8] truncate flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-[#F5B942] shrink-0" />
                  <span className="truncate">{hud.activeTrial.title}</span>
                </div>
                <div className="font-mono-num text-[11px] text-[#C8C2B4]">
                  {hud.activeTrial.stageLabel
                    ? `${hud.activeTrial.stageLabel} · `
                    : `Wave ${hud.activeTrial.wave}${hud.activeTrial.mode === 'endless' ? '' : `/${hud.activeTrial.totalWaves}`} · `}
                  {hud.activeTrial.enemiesRemaining} Foes · {hud.activeTrial.elapsedSec.toFixed(1)}s
                  {hud.activeTrial.mode === 'endless' ? ` · ${hud.activeTrial.score} pts` : ''}
                </div>
                {hud.activeTrial.puzzleProgress && (
                  <div className="text-[10px] text-[#5EEAD4] font-semibold mt-0.5">
                    Oath Pylons Harmonized: {hud.activeTrial.puzzleProgress.lit}/{hud.activeTrial.puzzleProgress.total}
                  </div>
                )}
                {hud.activeTrial.styleConditionLabel && (
                  <div className="text-[10px] text-[#FDE68A] font-medium mt-0.5 truncate">
                    Bonus: {hud.activeTrial.styleConditionLabel}
                  </div>
                )}
              </div>
              {onExitTrial && (
                <button
                  onClick={onExitTrial}
                  className="px-2 py-1 rounded bg-[#2A1A1E] hover:bg-[#3A2228] border border-[#EF4444]/40 text-[11px] text-[#FCA5A5] flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <X className="w-3 h-3" />
                  Exit
                </button>
              )}
            </div>
          )}

          {/* Active Kingdom Festival Celebration Banner */}
          {hud.activeFestivalName && (
            <div className="w-full rounded-md bg-[#1C160E]/95 border border-[#F5B942]/70 px-3 py-1 text-center text-[11px] text-[#FDE68A] font-semibold shadow-md">
              ★ Festival Active: {hud.activeFestivalName} — Kingdom Blessing Empowered
            </div>
          )}

          {/* Expansion XIII: Active Eternal Frontier Zone, Companion Ally & Living World Strips */}
          {hud.activeFrontierZone && (
            <div className="w-full rounded-md bg-[#0E1822]/94 border border-[#5EEAD4]/50 px-3 py-1 flex items-center justify-between gap-2 text-[11px]">
              <span className="font-semibold text-[#CCFBF1] truncate">
                {hud.activeFrontierZone.name} · <span className="text-[#99F6E4]/80 font-normal">{hud.activeFrontierZone.subtitle}</span>
              </span>
              <span className="font-mono-num text-[10px] text-[#5EEAD4] shrink-0">
                Mechs {hud.activeFrontierZone.mechanismsDone}/{hud.activeFrontierZone.mechanismsTotal}
              </span>
            </div>
          )}
          {hud.activeExpeditionCompanion && (
            <div className="rounded-md bg-[#151826]/92 border border-[#D4A359]/45 px-3 py-0.5 flex items-center gap-2 text-[11px] text-[#F5D69B]">
              <Users className="w-3 h-3 text-[#D4A359] shrink-0" />
              <span className="font-semibold">{hud.activeExpeditionCompanion.name}</span>
              <span className="text-[#BDB6A4]">· {hud.activeExpeditionCompanion.abilityName}</span>
            </div>
          )}
          {hud.activeCombatObjectiveLabel && (
            <div className="rounded-md bg-[#1C1624]/94 border border-[#C084FC]/50 px-3 py-0.5 text-[10px] text-[#E9D5FF] font-medium text-center">
              {hud.activeCombatObjectiveLabel}
            </div>
          )}
          {hud.livingWorldCallout && (
            <div className="rounded-md bg-[#131922]/92 border border-white/15 px-3 py-0.5 text-[10px] text-[#DFD8C8] italic text-center">
              {hud.livingWorldCallout}
            </div>
          )}

          {/* Active Sky Current / Wind Stream Indicator during Dragon Flight */}
          {hud.isRidingDragon && hud.flightMastery?.activeSkyCurrent && (
            <div className="rounded-md bg-[#0E1E28]/94 border border-[#38BDF8]/65 px-3 py-1 flex items-center gap-1.5 text-[11px] text-[#BAE6FD] font-semibold">
              <Wind className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span>{hud.flightMastery.activeSkyCurrent}</span>
            </div>
          )}

          {/* Active War of Dragons Tactical Encounter Panel */}
          {hud.activeWarEncounter && (
            <div className="pointer-events-auto w-full rounded-md bg-[#16121A]/96 border border-[#F59E0B]/70 px-3 py-2 text-xs shadow-xl">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-display font-bold text-[#FDE68A] truncate flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                    <span className="truncate">{hud.activeWarEncounter.title}</span>
                  </div>
                  <div className="font-mono-num text-[10px] text-[#D8D0C0] mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>
                      Cmdr: {hud.activeWarEncounter.commanderAlive ? hud.activeWarEncounter.commanderName : 'DEFEATED'}
                    </span>
                    {hud.activeWarEncounter.siegeTotal > 0 && (
                      <span className="text-[#FBBF24]">
                        Siege {hud.activeWarEncounter.siegeDestroyed}/{hud.activeWarEncounter.siegeTotal}
                      </span>
                    )}
                    {hud.activeWarEncounter.captivesTotal > 0 && (
                      <span className="text-[#4ADE80]">
                        Rescued {hud.activeWarEncounter.captivesRescued}/{hud.activeWarEncounter.captivesTotal}
                      </span>
                    )}
                    <span>Foes: {hud.activeWarEncounter.enemiesRemaining}</span>
                    <span className="text-[#7DD3FC]">Allies {hud.activeWarEncounter.alliesHealthyPct}%</span>
                  </div>
                </div>
                {onExitTrial && (
                  <button
                    onClick={onExitTrial}
                    className="px-2 py-1 rounded bg-[#2A1A1E] hover:bg-[#3A2228] border border-[#EF4444]/40 text-[11px] text-[#FCA5A5] flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <X className="w-3 h-3" />
                    Retreat
                  </button>
                )}
              </div>
              <div className="mt-1 pt-1 border-t border-white/10 flex items-center justify-between gap-2 text-[10px]">
                <span
                  className={
                    hud.activeWarEncounter.optionalStatus === 'done'
                      ? 'text-[#4ADE80] font-semibold'
                      : hud.activeWarEncounter.optionalStatus === 'failed'
                      ? 'text-[#94A3B8] line-through'
                      : 'text-[#F5D69B]'
                  }
                >
                  Bonus: {hud.activeWarEncounter.optionalText}
                </span>
                <span className="font-mono-num text-[#A8A18F] shrink-0">
                  {hud.activeWarEncounter.elapsedSec.toFixed(0)}s
                </span>
              </div>
            </div>
          )}

          {/* Active Combat Training Arena Drill Panel */}
          {hud.activeTrainingDrill && (
            <div className="pointer-events-auto w-full rounded-md bg-[#0E1C26]/96 border border-[#38BDF8]/70 px-3 py-2 text-xs shadow-xl">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-display font-bold text-[#E0F2FE] truncate flex items-center gap-1.5">
                    <Sword className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                    <span className="truncate">Training: {hud.activeTrainingDrill.title}</span>
                  </div>
                  <div className="text-[10px] text-[#BAE6FD] mt-0.5">
                    {hud.activeTrainingDrill.goalLabel} ·{' '}
                    <span className="font-mono-num font-bold text-[#5EEAD4]">
                      {hud.activeTrainingDrill.current}/{hud.activeTrainingDrill.target}
                    </span>{' '}
                    · Risk-Free Sparring
                  </div>
                </div>
                {onExitTrial && (
                  <button
                    onClick={onExitTrial}
                    className="px-2 py-1 rounded bg-[#152836] hover:bg-[#1E3A4D] border border-[#38BDF8]/40 text-[11px] text-[#BAE6FD] flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <X className="w-3 h-3" />
                    Leave
                  </button>
                )}
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-sm bg-[#102533] overflow-hidden">
                <div
                  className="h-full bg-[#38BDF8] transition-[width] duration-150"
                  style={{
                    width: `${Math.min(
                      100,
                      (hud.activeTrainingDrill.current / Math.max(1, hud.activeTrainingDrill.target)) * 100
                    )}%`,
                  }}
                />
              </div>
              <div className="mt-1.5 pt-1 border-t border-white/10 flex items-center justify-between gap-2 text-[10px] font-mono-num text-[#93C5FD]">
                <span>
                  Hit Accuracy: <strong className="text-[#5EEAD4]">{hud.combatTelemetry.accuracyPct}%</strong> (
                  {hud.combatTelemetry.swingsLanded}/{hud.combatTelemetry.swingsAttempted})
                </span>
                <span>
                  {hud.combatTelemetry.parryWindowActive
                    ? 'PARRY WINDOW OPEN'
                    : hud.combatTelemetry.lastTimingLabel ?? 'Ready'}
                </span>
              </div>
            </div>
          )}

          {/* Victory Celebration Banner */}
          {hud.victoryCelebration && (
            <div className="w-full rounded-md bg-[#1A140C]/96 border-2 border-[#F5B942] px-4 py-2.5 text-center shadow-2xl">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5B942]">
                Eldoria Celebrates Your Triumph
              </div>
              <div className="font-display text-sm sm:text-base font-bold text-[#FFF7E0] mt-0.5">
                {hud.victoryCelebration.title}
              </div>
              <div className="text-[11px] text-[#F5D69B] mt-0.5">{hud.victoryCelebration.subtitle}</div>
              <div className="text-[10px] font-mono-num text-[#5EEAD4] mt-1">
                {hud.victoryCelebration.rewardSummary}
              </div>
            </div>
          )}

          {/* Sky Watch Dragon Recon Intel Report */}
          {hud.skyWatchReport && (
            <div className="w-full rounded-md bg-[#0E1924]/95 border border-[#38BDF8]/65 px-3 py-1.5 text-[11px] text-[#E0F2FE]">
              <div className="flex items-center justify-between gap-2 font-semibold text-[#7DD3FC]">
                <span>Sky Watch Recon · Minimap Boosted</span>
                <span className="font-mono-num text-[10px]">{hud.skyWatchReport.pointsOfInterest}</span>
              </div>
              <div className="text-[10px] text-[#CBD5E1] mt-0.5">{hud.skyWatchReport.summary}</div>
            </div>
          )}

          {/* Live Companion Battlefield Dialogue Callout */}
          {hud.battlefieldDialogue && (
            <div
              className="w-full rounded-md bg-[#10131C]/95 border px-3 py-1.5 text-xs shadow-md"
              style={{ borderColor: `${hud.battlefieldDialogue.accentHex}99` }}
            >
              <span
                className="font-display font-bold mr-1.5"
                style={{ color: hud.battlefieldDialogue.accentHex }}
              >
                {hud.battlefieldDialogue.speaker}:
              </span>
              <span className="text-[#EFEAE0]">“{hud.battlefieldDialogue.text}”</span>
            </div>
          )}

          {/* Cinematic Boss Encounter Intro Banner */}
          {hud.bossIntro && (
            <div className="w-full rounded-md bg-[#120A0E]/96 border-2 border-[#D4A359]/80 px-4 py-2.5 text-center shadow-2xl">
              <div className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F5B942]">
                {hud.bossIntro.isAerial ? 'Aerial Sovereign Boss' : 'Legendary Boss Encounter'}
              </div>
              <div className="font-display text-base sm:text-lg font-bold text-[#FAF4E8] tracking-wide mt-0.5">
                {hud.bossIntro.name}
              </div>
              <div className="text-xs text-[#E5B88B] font-medium">{hud.bossIntro.title}</div>
              <div className="text-[10px] text-[#B8AEA0] mt-0.5">{hud.bossIntro.subtitle}</div>
            </div>
          )}

          {/* Boss Health Bar with 3-Phase Ticks, Stagger, Mythic & Telegraph Indicators */}
          {hud.activeBoss && (
            <div className="w-full rounded-md bg-[#120D10]/95 border border-[#C93B3B]/55 px-3 py-1.5">
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <span className="font-display text-xs sm:text-sm font-bold text-[#F7ECE6] truncate">
                  {hud.activeBoss.isMythic && (
                    <span className="mr-1.5 text-[10px] font-mono-num uppercase text-[#E9D5FF]">
                      [MYTHIC]
                    </span>
                  )}
                  {hud.activeBoss.name}
                </span>
                <span className="text-[10px] shrink-0 font-semibold">
                  {hud.activeBoss.staggered ? (
                    <span className="text-[#F5B942]">STAGGERED — EXECUTE [Z]!</span>
                  ) : hud.activeBoss.telegraphLabel ? (
                    <span className="text-[#FCA5A5]">{hud.activeBoss.telegraphLabel}</span>
                  ) : (
                    <span className={hud.activeBoss.phase >= 3 ? 'text-[#F87171]' : 'text-[#D99B8A]'}>
                      Phase {hud.activeBoss.phase}/3
                    </span>
                  )}
                </span>
              </div>
              <div className="relative h-2 w-full rounded-sm bg-[#26161B] overflow-hidden">
                <div
                  className={`h-full transition-[width] duration-150 ${
                    hud.activeBoss.staggered
                      ? 'bg-gradient-to-r from-[#D4A359] to-[#F5E08A]'
                      : hud.activeBoss.phase >= 3
                      ? 'bg-gradient-to-r from-[#DC2626] via-[#F97316] to-[#F5B942]'
                      : 'bg-gradient-to-r from-[#9E2424] to-[#E85C33]'
                  }`}
                  style={{
                    width: `${Math.max(0, (hud.activeBoss.hp / hud.activeBoss.maxHp) * 100)}%`,
                  }}
                />
                <div className="absolute inset-y-0 left-[30%] w-px bg-black/60 pointer-events-none" />
                <div className="absolute inset-y-0 left-[65%] w-px bg-black/60 pointer-events-none" />
              </div>
              {(hud.activeBoss.weaknessLabel ||
                hud.activeBoss.bossFinisherReady ||
                hud.activeBoss.arenaOpportunityLabel ||
                hud.crucibleFlasksRemaining !== null ||
                (hud.activeBoss.activeModifiers && hud.activeBoss.activeModifiers.length > 0)) && (
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-num">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    {hud.activeBoss.weaknessLabel && (
                      <span className="text-[#5EEAD4]">
                        {hud.activeBoss.weaknessDiscovered ? 'Weakness Discovered' : 'Weakness'}:{' '}
                        {hud.activeBoss.weaknessLabel}
                      </span>
                    )}
                    {hud.activeBoss.bossFinisherReady && (
                      <span className="text-[#FDE047] font-bold">
                        · SOVEREIGN EXECUTE [R]
                      </span>
                    )}
                    {hud.activeBoss.arenaOpportunityLabel && (
                      <span className="text-[#7DD3FC]">
                        · {hud.activeBoss.arenaOpportunityLabel}
                      </span>
                    )}
                    {hud.crucibleFlasksRemaining !== null && (
                      <span className={hud.crucibleFlasksRemaining === 0 ? 'text-[#FCA5A5]' : 'text-[#F5D69B]'}>
                        · Flasks {hud.crucibleFlasksRemaining}/2
                      </span>
                    )}
                  </div>
                  {hud.activeBoss.activeModifiers && hud.activeBoss.activeModifiers.length > 0 && (
                    <span className="text-[#FDE68A]">
                      {hud.activeBoss.activeModifiers
                        .map((id) => ALL_CRUCIBLE_MODIFIERS.find((m) => m.id === id)?.name ?? id)
                        .join(' · ')}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Combat Opportunity Tactical Callout */}
          {hud.combatOpportunity && (
            <div
              className={`rounded-md px-3 py-1.5 flex items-center gap-2 text-[11px] shadow-md border ${
                hud.combatOpportunity.kind === 'counter'
                  ? 'bg-[#0E222C]/95 border-[#38BDF8]/75 text-[#E0F2FE]'
                  : hud.combatOpportunity.kind === 'finisher' || hud.combatOpportunity.kind === 'dragon'
                  ? 'bg-[#281A0D]/95 border-[#F5B942]/80 text-[#FEF3C7]'
                  : hud.combatOpportunity.kind === 'adapt' || hud.combatOpportunity.kind === 'break'
                  ? 'bg-[#2A1514]/95 border-[#F97316]/75 text-[#FFEDD5]'
                  : 'bg-[#17241D]/95 border-[#5EEAD4]/65 text-[#CCFBF1]'
              }`}
            >
              <span className="font-mono-num text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/35 shrink-0">
                {hud.combatOpportunity.label}
              </span>
              <span className="font-medium">{hud.combatOpportunity.hint}</span>
            </div>
          )}

          {/* Incoming Aerial Attack Warning */}
          {(settings.showHazardIndicators ?? true) && hud.aerialAttackWarning && (
            <div className="rounded-md bg-[#2A1214]/95 border border-[#EF4444]/75 px-3.5 py-1.5 flex items-center gap-2 text-xs font-semibold text-[#FECACA]">
              <AlertTriangle className="w-3.5 h-3.5 text-[#F87171] shrink-0" />
              <span>{hud.aerialAttackWarning}</span>
            </div>
          )}

          {/* Cinematic Finisher Banner */}
          {hud.finisherBanner && (
            <div
              className="w-full rounded-md bg-[#0E0B10]/96 border-y-2 px-4 py-2 text-center shadow-2xl"
              style={{ borderColor: hud.finisherBanner.accentHex }}
            >
              <div
                className="text-[10px] font-bold uppercase tracking-[0.26em]"
                style={{ color: hud.finisherBanner.accentHex }}
              >
                Legendary Execution
              </div>
              <div className="font-display text-sm sm:text-base font-bold text-[#FAF4E8] tracking-wide mt-0.5">
                {hud.finisherBanner.title}
              </div>
              <div className="text-[11px] text-[#D8D0C0] mt-0.5">{hud.finisherBanner.subtitle}</div>
            </div>
          )}

          {/* Locked-On Enemy Health Bar with Tactical Stagger, Guard & Adaptation States */}
          {hud.lockedTarget && (!hud.activeBoss || hud.activeBoss.id !== hud.lockedTarget.id) && (
            <div className="w-56 sm:w-80 rounded-md bg-[#0E1119]/94 border border-[#D4A359]/45 px-3 py-1.5">
              <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                <span className="inline-flex items-center gap-1 font-semibold text-[#F5EFE2] truncate">
                  <Crosshair className="w-3 h-3 text-[#F5B942] shrink-0" />
                  <span className="truncate">{hud.lockedTarget.name}</span>
                </span>
                <span className="font-mono-num text-[10px] text-[#C6BFA8] shrink-0">
                  {hud.lockedTarget.personalityLabel ? `${hud.lockedTarget.personalityLabel} · ` : ''}
                  {hud.lockedTarget.distance}m
                </span>
              </div>
              <div className="h-1.5 w-full rounded-sm bg-[#261A1E] overflow-hidden">
                <div
                  className={`h-full transition-[width] duration-100 ${
                    hud.lockedTarget.staggered
                      ? 'bg-gradient-to-r from-[#D4A359] to-[#FDE047]'
                      : 'bg-[#D94A38]'
                  }`}
                  style={{
                    width: `${Math.max(
                      0,
                      (hud.lockedTarget.hp / Math.max(1, hud.lockedTarget.maxHp)) * 100
                    )}%`,
                  }}
                />
              </div>
              {(hud.lockedTarget.staggered ||
                hud.lockedTarget.isGuarding ||
                hud.lockedTarget.adaptedHint) && (
                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[9px] font-mono-num font-bold uppercase tracking-wider">
                  {hud.lockedTarget.staggered && (
                    <span className="px-1.5 py-0.5 rounded bg-[#2B220F] border border-[#F5B942]/70 text-[#FDE047]">
                      STAGGERED
                    </span>
                  )}
                  {hud.lockedTarget.isGuarding && (
                    <span className="px-1.5 py-0.5 rounded bg-[#152232] border border-[#38BDF8]/60 text-[#BAE6FD]">
                      GUARDING · FLANK / HEAVY
                    </span>
                  )}
                  {hud.lockedTarget.adaptedHint && (
                    <span className="px-1.5 py-0.5 rounded bg-[#2B1612] border border-[#F97316]/65 text-[#FDBA74]">
                      {hud.lockedTarget.adaptedHint}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Timed Dragon Flight Challenge Sky Ring HUD */}
          {hud.flightChallengeProgress && (
            <div className="rounded-md bg-[#161A26]/95 border border-[#F5B942]/65 px-3.5 py-1.5 flex flex-wrap items-center justify-center gap-2 text-xs text-[#FCE6B0] shadow-md">
              <Wind className="w-3.5 h-3.5 text-[#F5B942] shrink-0" />
              <span className="font-semibold">{hud.flightChallengeProgress.courseName}</span>
              <span className="text-[10px] text-[#7DD3FC]">
                ({hud.flightChallengeProgress.difficulty})
              </span>
              <span className="font-mono-num text-[#F5B942] font-bold">
                {hud.flightChallengeProgress.current}/{hud.flightChallengeProgress.total}
              </span>
              <span className="font-mono-num text-[#E2E8F0]">
                {hud.flightChallengeProgress.elapsedSec.toFixed(1)}s
              </span>
              <span className="font-mono-num text-[#5EEAD4] font-semibold">
                {hud.flightChallengeProgress.score} pts (x{hud.flightChallengeProgress.multiplier})
              </span>
            </div>
          )}

          {/* Secret Dungeon Rune Puzzle Progress */}
          {hud.dungeonProgress && (
            <div className="rounded-md bg-[#1A1326]/95 border border-[#E879F9]/55 px-3.5 py-1 flex items-center gap-2 text-xs text-[#F5D0FE]">
              <Sparkles className="w-3.5 h-3.5 text-[#E879F9] shrink-0" />
              <span className="font-semibold">{hud.dungeonProgress.name}</span>
              <span className="font-mono-num text-[#5EEAD4]">
                Runes {hud.dungeonProgress.runesLit}/{hud.dungeonProgress.totalRunes}
              </span>
            </div>
          )}

          {/* Unblockable Crimson Strike Warning */}
          {(settings.showHazardIndicators ?? true) && hud.combatTelemetry.unblockableWarning && (
            <div className="rounded-md bg-[#321014]/96 border-2 border-[#EF4444] px-3.5 py-1 flex items-center gap-2 text-xs font-display font-bold tracking-wider text-[#FEE2E2] uppercase shadow-lg">
              <AlertTriangle className="w-3.5 h-3.5 text-[#F87171] shrink-0" />
              <span>Unblockable Crimson Strike — Dodge Now!</span>
            </div>
          )}

          {/* Live Combat Callout (Parry Counter, Perfect Dodge, Ash & Flame Finisher) */}
          {hud.combatCallout && (
            <div className="rounded-md bg-[#261B0D]/95 border border-[#F5B942]/75 px-3.5 py-1 text-xs font-display font-bold tracking-wider text-[#FDE68A] uppercase">
              {hud.combatCallout}
            </div>
          )}

          {/* Crisp Combat Timing & Flow Telemetry Feedback */}
          {settings.showCombatFeedback &&
            hud.combatTelemetry.lastTimingLabel &&
            hud.combatTelemetry.lastTimingLabel !== hud.combatCallout && (
              <div
                className={`rounded-md px-3 py-0.5 text-[11px] font-mono-num font-bold tracking-wider uppercase border ${
                  hud.combatTelemetry.timingQuality === 'perfect'
                    ? 'bg-[#0C2330]/94 border-[#38BDF8]/75 text-[#BAE6FD]'
                    : hud.combatTelemetry.timingQuality === 'flow'
                    ? 'bg-[#251A0D]/94 border-[#F5B942]/75 text-[#FDE68A]'
                    : hud.combatTelemetry.timingQuality === 'warn'
                    ? 'bg-[#2C1315]/94 border-[#EF4444]/75 text-[#FECACA]'
                    : 'bg-[#12241E]/94 border-[#4ADE80]/60 text-[#BBF7D0]'
                }`}
              >
                {hud.combatTelemetry.lastTimingLabel}
              </div>
            )}

          {/* Toast Notification */}
          {hud.toastMessage && (
            <div
              className={`rounded-md bg-[#0E1119]/95 border border-[#D4A359]/50 px-3 py-1 ${
                largeText ? 'text-xs sm:text-sm' : 'text-[11px] sm:text-xs'
              } text-[#F5E6C8] text-center max-w-md`}
            >
              {hud.toastMessage}
            </div>
          )}
        </div>

        {/* Top-Right: Live Circular Mini-Map + Mobile Quick Strip + Kingdom / World Event */}
        <div
          style={{
            transform: hudScale !== 1 ? `scale(${hudScale})` : undefined,
            transformOrigin: 'top right',
          }}
          className="flex flex-col items-end gap-1.5 shrink-0"
        >
          <div className="flex items-start gap-1.5">
            {settings.touchControls && (
              <div className="pointer-events-auto flex flex-col gap-1">
                <div className="flex items-center gap-1">
                  <button
                    onClick={onToggleCamera}
                    aria-label="Switch Camera"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-white/15 flex items-center justify-center text-[#5CC9B3]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenModal('trials')}
                    aria-label="Legendary Trials"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-[#D4A359]/45 flex items-center justify-center text-[#F5B942]"
                  >
                    <Trophy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenModal('photo')}
                    aria-label="Photo Mode"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-white/15 flex items-center justify-center text-[#D4A359]"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenModal('pause')}
                    aria-label="Pause Menu"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-white/15 flex items-center justify-center text-[#F4EFE4]"
                  >
                    <Pause className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onOpenModal('dragons')}
                    aria-label="Dragons"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-white/15 flex items-center justify-center text-[#F5B942]"
                  >
                    <Flame className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenModal('map')}
                    aria-label="World Map"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-white/15 flex items-center justify-center text-[#D4A359]"
                  >
                    <MapIcon className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenModal('quests')}
                    aria-label="Journal"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-white/15 flex items-center justify-center text-[#D4A359]"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenModal('character')}
                    aria-label="Gear & Skills"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-white/15 flex items-center justify-center text-[#D4A359]"
                  >
                    <User className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-end gap-1">
                  <button
                    onClick={() => onOpenModal('relic_codex')}
                    aria-label="Relic Codex"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-amber-400/45 flex items-center justify-center text-amber-300"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenModal('camp')}
                    aria-label="Adventurer's Haven Camp"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-[#5EEAD4]/40 flex items-center justify-center text-[#5EEAD4]"
                  >
                    <Tent className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenModal('festival')}
                    aria-label="Grand Kingdom Festivals"
                    className="w-8 h-8 rounded bg-[#0E1119]/92 border border-[#F5B942]/45 flex items-center justify-center text-[#FDE047]"
                  >
                    <PartyPopper className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {settings.showMinimap && (
              <button
                onClick={() => onOpenModal('map')}
                title="Open World Map (M)"
                className="pointer-events-auto relative rounded-full bg-[#0C1018]/94 border-2 p-0 cursor-pointer overflow-hidden shadow-lg shrink-0"
                style={{
                  width: minimapRadius * 2,
                  height: minimapRadius * 2,
                  borderColor: `${kingdomAccent}99`,
                }}
              >
                <svg
                  width={minimapRadius * 2}
                  height={minimapRadius * 2}
                  viewBox={`0 0 ${minimapRadius * 2} ${minimapRadius * 2}`}
                  className="block"
                >
                  <circle
                    cx={minimapRadius}
                    cy={minimapRadius}
                    r={minimapRadius * 0.52}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                  <line
                    x1={minimapRadius}
                    y1={5}
                    x2={minimapRadius}
                    y2={minimapRadius * 2 - 5}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />
                  <line
                    x1={5}
                    y1={minimapRadius}
                    x2={minimapRadius * 2 - 5}
                    y2={minimapRadius}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />

                  {hud.minimapBlips.map((b, i) => {
                    const pt = toMinimapXY(b.x, b.z);
                    const fill =
                      b.kind === 'boss'
                        ? '#EF4444'
                        : b.kind === 'enemy'
                        ? '#E06C58'
                        : b.kind === 'dragon'
                        ? '#F5B942'
                        : b.kind === 'flame'
                        ? '#5CC9B3'
                        : b.kind === 'merchant'
                        ? '#FDE047'
                        : b.kind === 'hearth'
                        ? '#FB923C'
                        : b.kind === 'world_event'
                        ? '#FBBF24'
                        : b.kind === 'dungeon'
                        ? '#E879F9'
                        : '#CBD5E1';
                    const r =
                      b.kind === 'boss' || b.kind === 'dragon' || b.kind === 'world_event'
                        ? 3.3
                        : b.kind === 'dungeon'
                        ? 2.8
                        : 2.2;
                    return <circle key={i} cx={pt.x} cy={pt.y} r={r} fill={fill} />;
                  })}

                  <circle
                    cx={objDot.x}
                    cy={objDot.y}
                    r={3.8}
                    fill="none"
                    stroke={progress.customMapMarker ? '#5EEAD4' : '#F5B942'}
                    strokeWidth="1.5"
                  />

                  <g
                    transform={`translate(${minimapRadius}, ${minimapRadius}) rotate(${
                      (-hud.playerYaw * 180) / Math.PI + 180
                    })`}
                  >
                    <polygon points="0,-5 4,4.5 0,2 -4,4.5" fill="#FFFFFF" />
                  </g>
                </svg>
                <span className="absolute top-0.5 left-1/2 -translate-x-1/2 text-[8px] font-bold text-[#D4A359]">
                  N
                </span>
              </button>
            )}
          </div>

          <div className="hidden sm:block pointer-events-auto rounded-md bg-[#0E1119]/92 border border-white/10 px-3 py-1.5 text-right min-w-[164px] max-w-[230px]">
            <div className="font-display text-xs sm:text-sm font-semibold text-[#F4EFE4]">
              {hud.activeForgottenRealm ? hud.activeForgottenRealm.name : hud.kingdomName}
            </div>
            <div className="text-[11px] text-[#B6B0A0] truncate">
              {hud.activeForgottenRealm
                ? `${hud.kingdomName} · ${hud.activeForgottenRealm.subtitle}`
                : hud.nearLandmark
                ? hud.nearLandmark
                : 'Open Wilds'}
            </div>
            <div className="text-[10px] text-[#8E897B] flex items-center justify-end gap-1.5">
              <span>
                {hud.timeOfDayLabel} · {hud.weatherLabel}
              </span>
              {typeof hud.kingdomThreatLevel === 'number' && (() => {
                const badge = getKingdomThreatBadge(hud.kingdomThreatLevel);
                return (
                  <span
                    className="px-1.5 py-0.2 rounded bg-white/5 border border-white/10 font-semibold"
                    style={{ color: badge.colorHex }}
                    title={`Regional Threat Level: ${hud.kingdomThreatLevel}%`}
                  >
                    {badge.label}
                  </span>
                );
              })()}
            </div>
            {hud.activeWorldEvent && (
              <button
                onClick={() => onOpenModal('map')}
                className="mt-1 pt-1 border-t border-white/10 w-full text-right text-[10px] text-[#FBBF24] hover:text-[#FDE68A] cursor-pointer block truncate"
                title={hud.activeWorldEvent.objectiveText ?? hud.activeWorldEvent.description}
              >
                ★ {hud.activeWorldEvent.title}
                {typeof hud.activeWorldEvent.distance === 'number'
                  ? ` (${Math.round(hud.activeWorldEvent.distance)}m)`
                  : ''}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* BOTTOM REGION */}
      <div className="flex flex-col items-center gap-2">
        {/* Expansion XV — Optional Android Touch Timing Training Overlay */}
        {settings.touchTimingOverlay && hud.touchTimingHint && (
          <div
            className={`pointer-events-none px-3 py-1 rounded-md border text-[11px] font-mono-num font-semibold shadow-md ${
              hud.touchTimingHint.quality === 'perfect'
                ? 'bg-emerald-950/92 border-emerald-400/70 text-emerald-200'
                : hud.touchTimingHint.quality === 'good'
                ? 'bg-amber-950/92 border-amber-400/65 text-amber-200'
                : 'bg-red-950/92 border-red-400/60 text-red-200'
            }`}
          >
            {hud.touchTimingHint.action} · {hud.touchTimingHint.quality.toUpperCase()} ({hud.touchTimingHint.msDelta >= 0 ? '+' : ''}{hud.touchTimingHint.msDelta}ms)
          </div>
        )}

        {hud.interactionPrompt && (
          <button
            onClick={() => onCombatAction('interact')}
            className="pointer-events-auto rounded-md bg-[#0E1119]/95 border border-[#D4A359]/65 px-4 py-2 flex items-center gap-2.5 text-xs sm:text-sm text-[#F6EFE2] cursor-pointer hover:border-[#F5D69B] shadow-lg active:scale-95"
          >
            <span className="font-mono-num text-xs font-bold px-2 py-0.5 rounded bg-[#D4A359] text-[#0B0D12]">
              {settings.touchControls ? 'TAP' : hud.interactionPrompt.key}
            </span>
            <span className="font-medium">{hud.interactionPrompt.label}</span>
          </button>
        )}

        {settings.touchControls ? (
          <MobileTouchControls
            hud={hud}
            settings={settings}
            editLayoutMode={editTouchLayout}
            onUpdateCustomOffsets={onUpdateCustomOffsets}
            onExitEditLayout={onExitEditTouchLayout}
            onVirtualInput={onVirtualInput}
            onTouchBlocking={onTouchBlocking}
            onTouchHeavyCharge={onTouchHeavyCharge}
            onQuickComboHold={onQuickComboHold}
            onCombatAction={onCombatAction}
            onTriggerSkill={onTriggerSkill}
            onToggleDragon={onToggleDragon}
            onDragonCommand={onDragonCommand}
            unlockedAscendedAbilities={progress.unlockedAscendedDragonAbilities}
          />
        ) : (
          <>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDockCollapsed((c) => !c)}
                className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-t-md bg-[#0E1119]/92 border border-b-0 border-white/10 text-[11px] text-[#B8B2A2] hover:text-[#F4EFE4] transition-colors cursor-pointer"
              >
                {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                <span>{dockCollapsed ? 'Show Action Bar' : 'Hide Action Bar'}</span>
              </button>

              {!dockCollapsed && !hud.isRidingDragon && onDragonCommand && (
                <div className="pointer-events-auto hidden md:flex items-center gap-1 px-2.5 py-0.5 rounded-t-md bg-[#0E1119]/92 border border-b-0 border-white/10 text-[10px]">
                  <span className="text-[#9E9785] mr-1">{hud.activeDragonName}:</span>
                  {(
                    [
                      ['defend', 'Guard', 0],
                      ['taunt_aggro', 'Taunt', 0],
                      ['guard_objective', 'Guard Obj', 0],
                      ['mechanism_assist', 'Mech Assist', 0],
                      ['focus_target', 'Focus', hud.dragonCommandCooldowns.focus],
                      ['sweep', 'Sweep', hud.dragonCommandCooldowns.sweep],
                      ['shield', 'Ward', hud.dragonCommandCooldowns.shield],
                      ['roar', 'Roar', hud.dragonCommandCooldowns.roar],
                      ['aerial_support', 'Air Strike', hud.dragonCommandCooldowns.aerialSupport],
                      ['sky_watch', 'Sky Watch', hud.dragonCommandCooldowns.skyWatch],
                      ...FERMIX_TACTICAL_COMMANDS_XV.filter((tc) => tc.command !== 'return').map(
                        (tc) => [tc.command, tc.shortLabel, 0] as const
                      ),
                      ['return', 'Return', 0],
                    ] as const
                  ).map(([cmd, label, cd]) => {
                    const isActiveMode =
                      (cmd === 'defend' && hud.dragonCommandMode === 'defend') ||
                      (cmd === 'focus_target' && hud.dragonCommandMode === 'focus');
                      return (
                        <button
                          key={cmd}
                          onClick={() => onDragonCommand(cmd)}
                          className={`px-1.5 py-0.5 rounded cursor-pointer font-medium whitespace-nowrap ${
                            isActiveMode
                              ? 'bg-[#D4A359] text-[#0B0D12]'
                              : cd > 0
                              ? 'text-[#736D60]'
                              : 'text-[#DFD8C8] hover:text-[#F5D69B]'
                          }`}
                        >
                          {label}
                          {cd > 0 ? ` ${Math.ceil(cd)}s` : ''}
                        </button>
                      );
                    })}
                    {(progress.unlockedAscendedDragonAbilities ?? []).includes('inferno_wing_guard') && (
                      <button
                        onClick={() => onDragonCommand('inferno_wing_guard')}
                        className={`px-1.5 py-0.5 rounded cursor-pointer font-semibold whitespace-nowrap ${
                          (hud.ascendedDragon?.infernoWingGuardSec ?? 0) > 0
                            ? 'bg-[#EA580C] text-[#0B0D12]'
                            : (hud.ascendedDragon?.infernoWingGuardCd ?? 0) > 0
                            ? 'text-[#736D60]'
                            : 'text-[#FDBA74] hover:text-[#FEF08A]'
                        }`}
                      >
                        Wing Guard
                        {(hud.ascendedDragon?.infernoWingGuardCd ?? 0) > 0
                          ? ` ${Math.ceil(hud.ascendedDragon!.infernoWingGuardCd)}s`
                          : ''}
                      </button>
                    )}
                    {(progress.unlockedAscendedDragonAbilities ?? []).includes('celestial_flame_dive') && (
                      <button
                        onClick={() => onDragonCommand('celestial_flame_dive')}
                        className={`px-1.5 py-0.5 rounded cursor-pointer font-semibold whitespace-nowrap ${
                          (hud.ascendedDragon?.celestialDiveCd ?? 0) > 0
                            ? 'text-[#736D60]'
                            : 'text-[#FDE68A] hover:text-white'
                        }`}
                      >
                        Celestial Dive
                        {(hud.ascendedDragon?.celestialDiveCd ?? 0) > 0
                          ? ` ${Math.ceil(hud.ascendedDragon!.celestialDiveCd)}s`
                          : ''}
                      </button>
                    )}
                    {(progress.unlockedAscendedDragonAbilities ?? []).includes('elder_dragon_roar') && (
                      <button
                        onClick={() => onDragonCommand('elder_dragon_roar')}
                        className={`px-1.5 py-0.5 rounded cursor-pointer font-semibold whitespace-nowrap ${
                          (hud.ascendedDragon?.elderRoarCd ?? 0) > 0
                            ? 'text-[#736D60]'
                            : 'text-[#7DD3FC] hover:text-white'
                        }`}
                      >
                        Elder Roar
                        {(hud.ascendedDragon?.elderRoarCd ?? 0) > 0
                          ? ` ${Math.ceil(hud.ascendedDragon!.elderRoarCd)}s`
                          : ''}
                      </button>
                    )}
                  </div>
                )}

              {/* Quick Style & Loadout Switcher (disabled during active boss combat) */}
              {!hud.isRidingDragon && !hud.activeBoss && (onQuickSwitchStyle || onQuickSwitchLoadout) && (
                <div className="pointer-events-auto flex items-center gap-1 rounded bg-[#0E1119]/92 border border-white/12 px-2 py-0.5 text-[10px]">
                  <button
                    onClick={() => setQuickBuildOpen((v) => !v)}
                    className="text-[#D4A359] font-semibold hover:text-[#F5E6C8] cursor-pointer whitespace-nowrap"
                  >
                    {quickBuildOpen ? 'Close Stance' : 'Stance / Loadout'}
                  </button>
                  {quickBuildOpen && (
                    <>
                      <span className="text-[#6E695E]">·</span>
                      {(progress.unlockedFightingStyles ?? ['swift_blade']).map((sid) => {
                        const meta = FIGHTING_STYLES.find((s) => s.id === sid);
                        if (!meta) return null;
                        const active = (progress.activeFightingStyle ?? 'swift_blade') === sid;
                        return (
                          <button
                            key={sid}
                            onClick={() => onQuickSwitchStyle?.(sid)}
                            className={`px-1.5 py-0.5 rounded cursor-pointer whitespace-nowrap ${
                              active ? 'bg-[#D4A359] text-[#0B0D12] font-bold' : 'text-[#DFD8C8] hover:text-white'
                            }`}
                          >
                            {meta.name.split(' ')[0]}
                          </button>
                        );
                      })}
                      {(progress.combatLoadouts ?? []).some(Boolean) && (
                        <>
                          <span className="text-[#6E695E]">·</span>
                          {[0, 1, 2, 3, 4, 5].map((idx) =>
                            progress.combatLoadouts?.[idx] ? (
                              <button
                                key={idx}
                                onClick={() => onQuickSwitchLoadout?.(idx)}
                                className="px-1.5 py-0.5 rounded bg-[#182032] hover:bg-[#24304B] text-[#BAE6FD] font-mono-num cursor-pointer"
                              >
                                L{idx + 1}
                              </button>
                            ) : null
                          )}
                        </>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            {!dockCollapsed && (
              <div className="pointer-events-auto w-full max-w-[1140px] rounded-md bg-[#0E1119]/94 border border-white/12 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded bg-[#181C28] border border-[#D4A359]/35 flex items-center justify-center shrink-0">
                    {hud.isRidingDragon ? (
                      <Wind className="w-4 h-4 text-[#F5B942]" />
                    ) : (
                      <Sword className="w-4 h-4 text-[#D4A359]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#F4EFE4] truncate max-w-[165px]">
                      {hud.isRidingDragon ? `Flying ${hud.activeDragonName}` : equippedWeapon.name}
                    </div>
                    <div className="text-[11px] text-[#9E9785] font-mono-num whitespace-nowrap">
                      {hud.isRidingDragon
                        ? `Alt ${hud.dragonAltitude}m · ${hud.dragonSpeed} kt${
                            hud.dragonGlideActive ? ' · GLIDE' : ''
                          } · Space/Ctrl`
                        : `Combo ${hud.comboCount}/${
                            (progress.unlockedTechniques ?? []).includes('tempest_chain') || hud.activeTrainingDrill
                              ? 5
                              : 4
                          } · LMB/RMB · Q Parry`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {hud.isRidingDragon ? (
                    <>
                      <button
                        onClick={() => onTriggerSkill(0)}
                        className="px-2.5 py-2 rounded bg-[#1A1F2C] hover:bg-[#252C3E] border border-[#D4A359]/35 text-xs text-[#F3ECE0] flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Flame className="w-3.5 h-3.5 text-[#FF8A33]" />
                        <span>Dragon Fire</span>
                        <span className="font-mono-num text-[11px] text-[#A8A18F]">
                          {hud.dragonFireCooldown > 0 ? `${hud.dragonFireCooldown}s` : 'LMB'}
                        </span>
                      </button>
                      <button
                        onClick={() => onTriggerSkill(1)}
                        className="px-2.5 py-2 rounded bg-[#1A1F2C] hover:bg-[#252C3E] border border-[#D4A359]/35 text-xs text-[#F3ECE0] flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#F5B942]" />
                        <span className="hidden lg:inline">{hud.activeDragonSpecial}</span>
                        <span className="lg:hidden">Special</span>
                        <span className="font-mono-num text-[11px] text-[#A8A18F]">
                          {hud.dragonPulseCooldown > 0 ? `${hud.dragonPulseCooldown}s` : 'RMB'}
                        </span>
                      </button>
                      <button
                        onClick={() => onTriggerSkill(2)}
                        className={`px-2.5 py-2 rounded border text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                          (hud.flightMastery?.barrelRollCooldown ?? 0) > 0
                            ? 'bg-[#12151E] border-white/8 text-[#736E63]'
                            : 'bg-[#1A1F2C] hover:bg-[#252C3E] border-[#5CC9B3]/45 text-[#ECE6DA]'
                        }`}
                      >
                        <RotateCw className="w-3.5 h-3.5 text-[#5CC9B3]" />
                        <span className="hidden xl:inline">Wind Roll</span>
                        <span className="font-mono-num text-[11px] text-[#A8A18F]">
                          {(hud.flightMastery?.barrelRollCooldown ?? 0) > 0
                            ? `${Math.ceil(hud.flightMastery!.barrelRollCooldown)}s`
                            : 'R'}
                        </span>
                      </button>
                    </>
                  ) : (
                    [
                      { label: 'Aether Wave', key: '1', icon: Sword, cd: hud.skillCooldowns[0] },
                      { label: 'Light Shield', key: '2', icon: Shield, cd: hud.skillCooldowns[1] },
                      { label: 'Rebirth Burst', key: '3', icon: Flame, cd: hud.skillCooldowns[2] },
                      { label: 'Covenant Nova', key: '4', icon: Sparkles, cd: hud.skillCooldowns[3] },
                      { label: 'Last Flame', key: '5', icon: Zap, cd: hud.skillCooldowns[4] },
                    ].map((sk, idx) => {
                      const Icon = sk.icon;
                      return (
                        <button
                          key={sk.key}
                          onClick={() => onTriggerSkill(idx)}
                          title={`${sk.label} (${sk.key})`}
                          className={`px-2 py-2 rounded border text-xs flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            sk.cd > 0
                              ? 'bg-[#12151E] border-white/8 text-[#736E63]'
                              : idx === 4
                              ? 'bg-[#281E15] hover:bg-[#3A2B1C] border-[#D4A359]/50 text-[#F7DFAC]'
                              : 'bg-[#1A1F2C] hover:bg-[#252C3E] border-white/12 text-[#ECE6DA]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 text-[#D4A359]" />
                          <span className="hidden xl:inline">{sk.label}</span>
                          <span className="font-mono-num text-[11px] text-[#A8A18F]">
                            {sk.cd > 0 ? `${sk.cd}s` : sk.key}
                          </span>
                        </button>
                      );
                    })
                  )}

                  {!hud.isRidingDragon && (
                    <button
                      onClick={() => onCombatAction('summon')}
                      title={
                        hud.dragonSummon.reason
                          ? `Summon blocked: ${hud.dragonSummon.reason}`
                          : `Call ${hud.activeDragonName} from the skies to your side (X)`
                      }
                      className={`px-2.5 py-2 rounded border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        hud.dragonSummon.state === 'restricted'
                          ? 'bg-[#201417] text-[#FCA5A5] border-[#EF4444]/40'
                          : hud.dragonSummon.state === 'summoning'
                          ? 'bg-[#F5B942] text-[#0B0D12] border-[#FEF08A]'
                          : hud.dragonSummon.state === 'cooldown'
                          ? 'bg-[#141722] text-[#94A3B8] border-white/10'
                          : 'bg-[#2C1B12] hover:bg-[#3E2417] text-[#FDE68A] border-[#F59E0B]/60'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>
                        {hud.dragonSummon.state === 'summoning'
                          ? 'Inbound...'
                          : hud.dragonSummon.state === 'restricted'
                          ? 'No Sky'
                          : hud.dragonSummon.state === 'cooldown'
                          ? `Call ${Math.ceil(hud.dragonSummon.cooldownSec)}s`
                          : 'Call [X]'}
                      </span>
                    </button>
                  )}

                  {!hud.isRidingDragon && hud.signatureMove.unlocked && (
                    <button
                      onClick={() => onCombatAction('signature')}
                      title={
                        hud.signatureMove.branchReady
                          ? `Follow-Up Branch: ${hud.signatureMove.branchLabel ?? 'Combo Finisher'} [R]`
                          : `${hud.signatureMove.name} [R] — Requires ${hud.signatureMove.momentumCost} Combat Momentum`
                      }
                      style={
                        hud.signatureMove.branchReady
                          ? { borderColor: '#5EEAD4' }
                          : hud.signatureMove.ready
                          ? { borderColor: hud.signatureMove.accentHex }
                          : undefined
                      }
                      className={`px-2.5 py-2 rounded border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        hud.signatureMove.branchReady
                          ? 'bg-[#10262B] hover:bg-[#17363D] text-[#CCFBF1]'
                          : hud.signatureMove.ready
                          ? 'bg-[#1D1B2E] hover:bg-[#2A2642] text-[#F8FAFC]'
                          : 'bg-[#131722] border-white/10 text-[#8E8878]'
                      }`}
                    >
                      <Sparkles
                        className="w-3.5 h-3.5"
                        style={{
                          color: hud.signatureMove.branchReady
                            ? '#5EEAD4'
                            : hud.signatureMove.ready
                            ? hud.signatureMove.accentHex
                            : '#7B766A',
                        }}
                      />
                      <span>
                        {hud.signatureMove.branchReady
                          ? `Branch: ${hud.signatureMove.branchLabel ?? 'Follow-Up'} [R]`
                          : hud.signatureMove.cooldownSec > 0
                          ? `${hud.signatureMove.name.split(' ')[0]} ${Math.ceil(hud.signatureMove.cooldownSec)}s`
                          : hud.signatureMove.parryEmpowered
                          ? 'Parry Counter [R]'
                          : hud.signatureMove.isAerialReady
                          ? 'Aerial Sig [R]'
                          : `${hud.signatureMove.name.split(' ')[0]} [R]`}
                      </span>
                    </button>
                  )}

                  {!hud.isRidingDragon && (hud.canExecuteFinisher || hud.dragonSynergyPct >= 70) && (
                    <button
                      onClick={() => onCombatAction('finisher')}
                      title="Ash & Flame Coordinated Finisher (Z)"
                      className="px-2.5 py-2 rounded border border-[#FEF08A] bg-gradient-to-r from-[#D97706] to-[#EA580C] text-[#0B0D12] text-xs font-extrabold flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 shadow-md"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Finisher [Z]</span>
                    </button>
                  )}

                  <button
                    onClick={onToggleDragon}
                    title="Mount or Land Active Dragon (F / E)"
                    className={`px-2.5 py-2 rounded border text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      hud.isRidingDragon
                        ? 'bg-[#D4A359] text-[#0B0D12] border-[#D4A359]'
                        : 'bg-[#261F17] hover:bg-[#362B1F] text-[#F5D69B] border-[#D4A359]/45'
                    }`}
                  >
                    <Wind className="w-3.5 h-3.5" />
                    <span>{hud.isRidingDragon ? 'Land [E]' : `Ride [F]`}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={onToggleCamera}
                    title="Toggle Third-Person / First-Person Camera (C)"
                    className="px-2 py-2 rounded bg-[#161A25] hover:bg-[#23293A] border border-white/10 text-xs text-[#DFD8C8] flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#5CC9B3]" />
                    <span className="hidden md:inline font-mono-num">
                      {hud.cameraMode === 'first_person' ? '1P' : '3P'}
                    </span>
                  </button>
                  {[
                    { id: 'relic_codex' as ActiveModal, label: 'Relics', key: 'L', icon: Sparkles },
                    { id: 'camp' as ActiveModal, label: 'Camp', key: 'H', icon: Tent },
                    { id: 'festival' as ActiveModal, label: 'Festival', key: 'U', icon: PartyPopper },
                    { id: 'trials' as ActiveModal, label: 'Trials', key: 'T', icon: Trophy },
                    { id: 'photo' as ActiveModal, label: 'Photo', key: 'P', icon: Camera },
                    { id: 'dragons' as ActiveModal, label: 'Dragons', key: 'N', icon: Flame },
                    { id: 'map' as ActiveModal, label: 'Map', key: 'M', icon: MapIcon },
                    { id: 'quests' as ActiveModal, label: 'Journal', key: 'J', icon: BookOpen },
                    { id: 'character' as ActiveModal, label: 'Gear', key: 'I', icon: User },
                    { id: 'pause' as ActiveModal, label: 'Menu', key: 'Esc', icon: Pause },
                  ].map((btn) => {
                    const Icon = btn.icon;
                    return (
                      <button
                        key={btn.label}
                        onClick={() => onOpenModal(btn.id)}
                        title={`${btn.label} (${btn.key})`}
                        className="px-2 py-2 rounded bg-[#161A25] hover:bg-[#23293A] border border-white/10 text-xs text-[#DFD8C8] flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#D4A359]" />
                        <span className="hidden xl:inline">{btn.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
