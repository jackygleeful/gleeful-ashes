import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Crosshair,
  Feather,
  Flame,
  Heart,
  Lock,
  Move,
  RotateCcw,
  RotateCw,
  Shield,
  Sparkles,
  Sword,
  Wind,
  Zap,
} from 'lucide-react';
import { DragonActionCommand, GameSettings, LiveHUDState } from '../game/types';

interface MobileTouchControlsProps {
  hud: LiveHUDState;
  settings: GameSettings;
  editLayoutMode?: boolean;
  onUpdateCustomOffsets?: (next: GameSettings['touchCustomOffsets']) => void;
  onExitEditLayout?: () => void;
  onVirtualInput: (moveX: number, moveZ: number, ascend?: number, sprint?: boolean) => void;
  onTouchBlocking: (blocking: boolean) => void;
  onTouchHeavyCharge?: (holding: boolean) => void;
  onQuickComboHold?: (holding: boolean) => void;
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
  onTriggerSkill: (slot: number) => void;
  onToggleDragon: () => void;
  onDragonCommand?: (cmd: DragonActionCommand) => void;
  unlockedAscendedAbilities?: string[];
}

type ClusterKey = 'joystick' | 'combat' | 'magic';

const DEFAULT_OFFSETS: GameSettings['touchCustomOffsets'] = {
  joystick: { x: 0, y: 0 },
  combat: { x: 0, y: 0 },
  magic: { x: 0, y: 0 },
};

function clampOffset(val: number): number {
  return Math.max(-180, Math.min(180, Math.round(val)));
}

export const MobileTouchControls: React.FC<MobileTouchControlsProps> = ({
  hud,
  settings,
  editLayoutMode = false,
  onUpdateCustomOffsets,
  onExitEditLayout,
  onVirtualInput,
  onTouchBlocking,
  onTouchHeavyCharge,
  onQuickComboHold,
  onCombatAction,
  onTriggerSkill,
  onToggleDragon,
  onDragonCommand,
  unlockedAscendedAbilities = [],
}) => {
  const stickBaseRef = useRef<HTMLDivElement | null>(null);
  const activeStickPointerId = useRef<number | null>(null);
  const ascendPointerId = useRef<number | null>(null);
  const boostPointerId = useRef<number | null>(null);
  const blockPointerId = useRef<number | null>(null);
  const heavyPointerId = useRef<number | null>(null);
  const attackPointerId = useRef<number | null>(null);
  const lastTapTimesRef = useRef<Record<string, number>>({});
  const dragStateRef = useRef<{
    cluster: ClusterKey;
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const ascendRef = useRef<number>(0);
  const boostRef = useRef<boolean>(false);
  const stickSprintRef = useRef<boolean>(false);
  const moveRef = useRef<{ x: number; z: number }>({ x: 0, z: 0 });

  const [knobOffset, setKnobOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [stickActive, setStickActive] = useState(false);
  const [blockPressed, setBlockPressed] = useState(false);
  const [boostPressed, setBoostPressed] = useState(false);
  const [heavyPressed, setHeavyPressed] = useState(false);
  const [attackPressed, setAttackPressed] = useState(false);
  const [draggingCluster, setDraggingCluster] = useState<ClusterKey | null>(null);
  const [tacticsOpen, setTacticsOpen] = useState(false);

  const offsets = settings.touchCustomOffsets ?? DEFAULT_OFFSETS;
  const layoutMode = settings.touchLayoutMode ?? 'balanced';
  const modeScaleMult =
    layoutMode === 'combat_pro' && !hud.isRidingDragon
      ? 1.07
      : layoutMode === 'exploration'
      ? 0.92
      : layoutMode === 'dragon_flight' && hud.isRidingDragon
      ? 1.08
      : 1.0;
  const scale = (settings.touchButtonScale || 1.0) * modeScaleMult;
  const spacing = Math.max(0.8, Math.min(1.4, settings.touchButtonSpacing ?? 1.0));
  const combatGapPx = Math.round(8 * spacing);
  const magicGapPx = Math.round(6 * spacing);
  const opacity = settings.touchButtonOpacity ?? 0.92;
  const compact = settings.touchLayoutPreset === 'compact' || layoutMode === 'exploration';
  const leftHanded = settings.touchLayoutPreset === 'left_handed';
  const offsetBottom = Math.max(0, settings.touchButtonOffsetY ?? 10);
  const nearDragonOnFoot =
    !hud.isRidingDragon &&
    Math.hypot(hud.playerPos.x - hud.fermixPos.x, hud.playerPos.z - hud.fermixPos.z) < 12;

  const stickDiameter = Math.round((compact ? 112 : 128) * scale);
  const maxTravel = stickDiameter * 0.37;

  const flushVirtualInput = () => {
    onVirtualInput(
      moveRef.current.x,
      moveRef.current.z,
      ascendRef.current,
      boostRef.current || (!hud.isRidingDragon && stickSprintRef.current)
    );
  };

  // --- Interactive Touch Layout Customizer Drag Handlers ---
  const handleClusterDragStart =
    (cluster: ClusterKey) => (e: React.PointerEvent<HTMLDivElement>) => {
      if (!editLayoutMode) return;
      e.stopPropagation();
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      const cur = offsets[cluster] ?? { x: 0, y: 0 };
      dragStateRef.current = {
        cluster,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        originX: cur.x,
        originY: cur.y,
      };
      setDraggingCluster(cluster);
    };

  const handleClusterDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!editLayoutMode || !d || d.pointerId !== e.pointerId) return;
    e.stopPropagation();
    const nx = clampOffset(d.originX + (e.clientX - d.startX));
    const ny = clampOffset(d.originY + (e.clientY - d.startY));
    onUpdateCustomOffsets?.({
      ...offsets,
      [d.cluster]: { x: nx, y: ny },
    });
  };

  const handleClusterDragEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    e.stopPropagation();
    dragStateRef.current = null;
    setDraggingCluster(null);
  };

  // --- Multi-Touch Virtual Joystick (Smooth Radial Deadzone & Precision Curve) ---
  const updateStickFromPointer = (clientX: number, clientY: number) => {
    const el = stickBaseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxTravel) {
      dx = (dx / dist) * maxTravel;
      dy = (dy / dist) * maxTravel;
    }
    setKnobOffset({ x: dx, y: dy });

    const radial = Math.min(1, dist / maxTravel);
    const deadzone = 0.1;
    if (radial <= deadzone) {
      moveRef.current = { x: 0, z: 0 };
      stickSprintRef.current = false;
    } else {
      const remapped = (radial - deadzone) / (1 - deadzone);
      // Smoothstep-weighted precision curve for fine walk vs crisp run/sprint
      const curved = Math.min(1, Math.pow(remapped, 1.28) * (settings.joystickSensitivity || 1.0));
      const invD = 1 / Math.max(0.0001, dist);
      moveRef.current = {
        x: Math.max(-1, Math.min(1, dx * invD * curved)),
        z: Math.max(-1, Math.min(1, -dy * invD * curved)),
      };
      stickSprintRef.current = radial > 0.88;
    }
    flushVirtualInput();
  };

  const handleStickDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (editLayoutMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    activeStickPointerId.current = e.pointerId;
    setStickActive(true);
    updateStickFromPointer(e.clientX, e.clientY);
  };

  const handleStickMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (editLayoutMode || activeStickPointerId.current !== e.pointerId) return;
    e.stopPropagation();
    updateStickFromPointer(e.clientX, e.clientY);
  };

  const handleStickUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeStickPointerId.current !== e.pointerId) return;
    e.stopPropagation();
    activeStickPointerId.current = null;
    setStickActive(false);
    setKnobOffset({ x: 0, y: 0 });
    moveRef.current = { x: 0, z: 0 };
    stickSprintRef.current = false;
    flushVirtualInput();
  };

  // --- Per-Pointer Multi-Touch Hold Helpers ---
  const handleAscendDown = (val: number) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (editLayoutMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    ascendPointerId.current = e.pointerId;
    ascendRef.current = val;
    flushVirtualInput();
  };

  const handleAscendUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (ascendPointerId.current !== e.pointerId) return;
    e.stopPropagation();
    ascendPointerId.current = null;
    ascendRef.current = 0;
    flushVirtualInput();
  };

  const handleBoostDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (editLayoutMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    boostPointerId.current = e.pointerId;
    boostRef.current = true;
    setBoostPressed(true);
    flushVirtualInput();
  };

  const handleBoostUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (boostPointerId.current !== e.pointerId) return;
    e.stopPropagation();
    boostPointerId.current = null;
    boostRef.current = false;
    setBoostPressed(false);
    flushVirtualInput();
  };

  const handleBlockDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (editLayoutMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    blockPointerId.current = e.pointerId;
    setBlockPressed(true);
    onTouchBlocking(true);
  };

  const handleBlockUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (blockPointerId.current !== e.pointerId) return;
    e.stopPropagation();
    blockPointerId.current = null;
    setBlockPressed(false);
    onTouchBlocking(false);
  };

  const handleHeavyDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (editLayoutMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    heavyPointerId.current = e.pointerId;
    setHeavyPressed(true);
    if (hud.isRidingDragon || !onTouchHeavyCharge) {
      onCombatAction('heavy');
    } else {
      onTouchHeavyCharge(true);
    }
  };

  const handleHeavyUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (heavyPointerId.current !== e.pointerId) return;
    e.stopPropagation();
    heavyPointerId.current = null;
    setHeavyPressed(false);
    if (!hud.isRidingDragon && onTouchHeavyCharge) {
      onTouchHeavyCharge(false);
    }
  };

  const handleAttackDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (editLayoutMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    attackPointerId.current = e.pointerId;
    setAttackPressed(true);
    if (!hud.isRidingDragon && settings.quickComboAssist && onQuickComboHold) {
      onQuickComboHold(true);
    } else {
      onCombatAction('light');
    }
  };

  const handleAttackUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (attackPointerId.current !== e.pointerId) return;
    e.stopPropagation();
    attackPointerId.current = null;
    setAttackPressed(false);
    if (onQuickComboHold) {
      onQuickComboHold(false);
    }
  };

  // Zero-latency instant tap handler with 35ms per-action duplicate-touch guard
  const fireTap =
    (fn: () => void, key = 'default') => (e: React.PointerEvent<HTMLButtonElement>) => {
      if (editLayoutMode) return;
      e.stopPropagation();
      const now = performance.now();
      const prev = lastTapTimesRef.current[key] ?? 0;
      if (now - prev < 35) return;
      lastTapTimesRef.current[key] = now;
      fn();
    };

  const btnBase = Math.round((compact ? 42 : 48) * scale);
  const primarySize = Math.round((compact ? 64 : 74) * scale);

  const dragFrameClass = (cluster: ClusterKey) =>
    editLayoutMode
      ? `rounded-xl p-1.5 border-2 border-dashed cursor-grab active:cursor-grabbing ${
          draggingCluster === cluster
            ? 'border-[#5EEAD4] bg-[#0B1E24]/75'
            : 'border-[#D4A359]/85 bg-[#0E1119]/65'
        }`
      : '';

  const joystickPanel = (
    <div
      onPointerDown={handleClusterDragStart('joystick')}
      onPointerMove={handleClusterDragMove}
      onPointerUp={handleClusterDragEnd}
      onPointerCancel={handleClusterDragEnd}
      style={{
        transform: `translate(${offsets.joystick.x}px, ${offsets.joystick.y}px)`,
      }}
      className={`pointer-events-auto flex flex-col items-center gap-2.5 touch-none ${dragFrameClass('joystick')}`}
    >
      {editLayoutMode && (
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#D4A359] text-[#0B0D12] text-[10px] font-bold">
          <Move className="w-3 h-3" />
          <span>Move Joystick</span>
        </div>
      )}

      {/* Dedicated Summon Dragon, Mount/Land & Lock-On Row above Joystick */}
      <div className="flex flex-wrap items-center gap-1.5">
        {!hud.isRidingDragon && (
          <button
            onPointerDown={fireTap(() => onCombatAction('summon'))}
            className={`px-2.5 py-1.5 rounded-full border text-[11px] font-bold flex items-center gap-1 shadow-md active:scale-95 ${
              hud.dragonSummon.state === 'restricted'
                ? 'bg-[#201417]/92 text-[#FCA5A5] border-[#EF4444]/45'
                : hud.dragonSummon.state === 'summoning'
                ? 'bg-[#F5B942] text-[#0B0D12] border-[#FFF2C2] animate-pulse'
                : hud.dragonSummon.state === 'cooldown'
                ? 'bg-[#161924]/92 text-[#A8A18F] border-white/15'
                : 'bg-gradient-to-r from-[#D4A359] to-[#EA580C] text-[#0B0D12] border-[#FDE68A]'
            }`}
          >
            {hud.dragonSummon.state === 'restricted' ? (
              <Lock className="w-3.5 h-3.5" />
            ) : (
              <Flame className="w-3.5 h-3.5" />
            )}
            <span>
              {hud.dragonSummon.state === 'summoning'
                ? 'Inbound'
                : hud.dragonSummon.state === 'restricted'
                ? 'No Sky'
                : hud.dragonSummon.state === 'cooldown'
                ? `Call ${Math.ceil(hud.dragonSummon.cooldownSec)}s`
                : 'Summon'}
            </span>
          </button>
        )}

        <button
          onPointerDown={fireTap(onToggleDragon)}
          className={`px-2.5 py-1.5 rounded-full border text-[11px] font-semibold flex items-center gap-1 shadow-md active:scale-95 ${
            hud.isRidingDragon
              ? 'bg-[#D4A359] text-[#0B0D12] border-[#F5D69B]'
              : 'bg-[#171B26]/94 text-[#F5D69B] border-[#D4A359]/55'
          }`}
        >
          <Wind className="w-3.5 h-3.5" />
          <span>{hud.isRidingDragon ? 'Land' : 'Ride'}</span>
        </button>

        <button
          onPointerDown={fireTap(() => onCombatAction('lockon'))}
          className={`px-2.5 py-1.5 rounded-full border text-[11px] font-semibold flex items-center gap-1 shadow-md active:scale-95 ${
            hud.lockedTarget
              ? 'bg-[#362018]/95 text-[#F5B942] border-[#F5B942]'
              : 'bg-[#121620]/92 text-[#DFD8C8] border-white/15'
          }`}
        >
          <Crosshair className="w-3.5 h-3.5" />
          <span>Lock</span>
        </button>

        {nearDragonOnFoot && (
          <button
            onPointerDown={fireTap(() => onCombatAction('bond'))}
            className="px-2 py-1.5 rounded-full border border-[#F5B942]/65 bg-[#2A1D12]/94 text-[#FBE09B] text-[11px] font-semibold flex items-center gap-1 shadow-md active:scale-95"
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Bond</span>
          </button>
        )}
      </div>

      {/* Dragon Combat Assist Commands when On Foot (with Expandable Tactical Drawer) */}
      {!hud.isRidingDragon && onDragonCommand && (
        <div className="flex flex-col items-center gap-1">
          {tacticsOpen && (
            <div className="flex flex-wrap items-center justify-center gap-1 max-w-[235px] px-1.5 py-1 rounded-lg bg-[#0E1119]/92 border border-[#D4A359]/40">
              <button
                onPointerDown={fireTap(() => onDragonCommand('focus_target'))}
                className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold active:scale-95 ${
                  hud.dragonCommandMode === 'focus'
                    ? 'bg-[#F97316] text-[#0B0D12] border-[#FED7AA]'
                    : 'bg-[#1D1518]/94 text-[#FDBA74] border-[#F97316]/45'
                }`}
              >
                Focus{hud.dragonCommandCooldowns.focus > 0 ? ` ${Math.ceil(hud.dragonCommandCooldowns.focus)}s` : ''}
              </button>
              <button
                onPointerDown={fireTap(() => onDragonCommand('protect_ally'))}
                className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold active:scale-95 ${
                  hud.dragonCommandMode === 'protect_ally'
                    ? 'bg-[#38BDF8] text-[#0B0D12] border-white'
                    : 'bg-[#101E2B]/94 text-[#BAE6FD] border-[#38BDF8]/45'
                }`}
              >
                Protect
              </button>
              <button
                onPointerDown={fireTap(() => onDragonCommand('hold_position'))}
                className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold active:scale-95 ${
                  hud.dragonCommandMode === 'hold'
                    ? 'bg-[#D4A359] text-[#0B0D12] border-[#FEF08A]'
                    : 'bg-[#181A24]/94 text-[#E6E0D3] border-white/20'
                }`}
              >
                Hold
              </button>
              <button
                onPointerDown={fireTap(() => onDragonCommand('aerial_support'))}
                className="px-2 py-0.5 rounded-full border border-[#F59E0B]/60 bg-[#2B1910]/94 text-[#FDE68A] text-[10px] font-semibold active:scale-95"
              >
                Air{hud.dragonCommandCooldowns.aerialSupport > 0 ? ` ${Math.ceil(hud.dragonCommandCooldowns.aerialSupport)}s` : ''}
              </button>
              <button
                onPointerDown={fireTap(() => onDragonCommand('sky_watch'))}
                className="px-2 py-0.5 rounded-full border border-[#38BDF8]/45 bg-[#111D29]/94 text-[#93C5FD] text-[10px] font-semibold active:scale-95"
              >
                Scout{hud.dragonCommandCooldowns.skyWatch > 0 ? ` ${Math.ceil(hud.dragonCommandCooldowns.skyWatch)}s` : ''}
              </button>
              {unlockedAscendedAbilities.includes('inferno_wing_guard') && (
                <button
                  onPointerDown={fireTap(() => onDragonCommand('inferno_wing_guard'))}
                  className={`px-2 py-0.5 rounded-full border text-[10px] font-bold active:scale-95 ${
                    (hud.ascendedDragon?.infernoWingGuardSec ?? 0) > 0
                      ? 'bg-[#EA580C] text-[#0B0D12] border-[#FEF08A]'
                      : 'border-[#FB923C]/65 bg-[#2C160E]/95 text-[#FDBA74]'
                  }`}
                >
                  Wing
                  {(hud.ascendedDragon?.infernoWingGuardCd ?? 0) > 0
                    ? ` ${Math.ceil(hud.ascendedDragon!.infernoWingGuardCd)}s`
                    : ''}
                </button>
              )}
              {unlockedAscendedAbilities.includes('celestial_flame_dive') && (
                <button
                  onPointerDown={fireTap(() => onDragonCommand('celestial_flame_dive'))}
                  className="px-2 py-0.5 rounded-full border border-[#FDE047]/65 bg-[#2A200E]/95 text-[#FEF08A] text-[10px] font-bold active:scale-95"
                >
                  Dive
                  {(hud.ascendedDragon?.celestialDiveCd ?? 0) > 0
                    ? ` ${Math.ceil(hud.ascendedDragon!.celestialDiveCd)}s`
                    : ''}
                </button>
              )}
              {unlockedAscendedAbilities.includes('elder_dragon_roar') && (
                <button
                  onPointerDown={fireTap(() => onDragonCommand('elder_dragon_roar'))}
                  className="px-2 py-0.5 rounded-full border border-[#7DD3FC]/65 bg-[#0F2030]/95 text-[#BAE6FD] text-[10px] font-bold active:scale-95"
                >
                  E.Roar
                  {(hud.ascendedDragon?.elderRoarCd ?? 0) > 0
                    ? ` ${Math.ceil(hud.ascendedDragon!.elderRoarCd)}s`
                    : ''}
                </button>
              )}
              <button
                onPointerDown={fireTap(() => onDragonCommand('co_op_launch'))}
                className="px-2 py-0.5 rounded-full border border-[#5EEAD4]/60 bg-[#0E2426]/95 text-[#CCFBF1] text-[10px] font-bold active:scale-95"
              >
                Lift
              </button>
              <button
                onPointerDown={fireTap(() => onDragonCommand('ember_beacon'))}
                className="px-2 py-0.5 rounded-full border border-[#F5B942]/60 bg-[#241B0E]/95 text-[#FEF08A] text-[10px] font-bold active:scale-95"
              >
                Beacon
              </button>
              <button
                onPointerDown={fireTap(() => onDragonCommand('guardian_perch'))}
                className="px-2 py-0.5 rounded-full border border-[#C084FC]/60 bg-[#1B1328]/95 text-[#E9D5FF] text-[10px] font-bold active:scale-95"
              >
                Perch
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1">
            <button
              onPointerDown={fireTap(() =>
                onDragonCommand(hud.dragonCommandMode === 'defend' ? 'follow' : 'defend')
              )}
              className={`px-2 py-1 rounded-full border text-[10px] font-semibold active:scale-95 ${
                hud.dragonCommandMode === 'defend'
                  ? 'bg-[#F59E0B] text-[#0B0D12] border-[#FDE68A]'
                  : hud.dragonCommandMode === 'follow'
                  ? 'bg-[#D4A359] text-[#0B0D12] border-[#F5D69B]'
                  : 'bg-[#121620]/92 text-[#DFD8C8] border-white/15'
              }`}
            >
              {hud.dragonCommandMode === 'defend' ? 'Guard' : 'Follow'}
            </button>
            <button
              onPointerDown={fireTap(() => onDragonCommand('sweep'))}
              className="px-2 py-1 rounded-full border border-[#F97316]/55 bg-[#2A1712]/94 text-[#FED7AA] text-[10px] font-semibold active:scale-95"
            >
              Sweep{hud.dragonCommandCooldowns.sweep > 0 ? ` ${Math.ceil(hud.dragonCommandCooldowns.sweep)}` : ''}
            </button>
            <button
              onPointerDown={fireTap(() => onDragonCommand('shield'))}
              className={`px-2 py-1 rounded-full border text-[10px] font-semibold active:scale-95 ${
                hud.dragonShieldActive
                  ? 'bg-[#F5B942] text-[#0B0D12] border-white'
                  : 'border-[#F5B942]/45 bg-[#241B14]/94 text-[#FCE09C]'
              }`}
            >
              Ward{hud.dragonCommandCooldowns.shield > 0 ? ` ${Math.ceil(hud.dragonCommandCooldowns.shield)}` : ''}
            </button>
            <button
              onPointerDown={fireTap(() => onDragonCommand('roar'))}
              className="px-2 py-1 rounded-full border border-[#F5B942]/45 bg-[#241B14]/94 text-[#FCE09C] text-[10px] font-semibold active:scale-95"
            >
              Roar{hud.dragonCommandCooldowns.roar > 0 ? ` ${Math.ceil(hud.dragonCommandCooldowns.roar)}` : ''}
            </button>
            <button
              onPointerDown={fireTap(() => setTacticsOpen((o) => !o))}
              className={`px-2 py-1 rounded-full border text-[10px] font-bold active:scale-95 ${
                tacticsOpen
                  ? 'bg-[#38BDF8] text-[#0B0D12] border-white'
                  : 'border-[#38BDF8]/50 bg-[#111D29]/92 text-[#BAE6FD]'
              }`}
            >
              {tacticsOpen ? 'Hide' : 'Tactics'}
            </button>
          </div>
        </div>
      )}

      {/* True Analog 360 Virtual Joystick */}
      <div
        ref={stickBaseRef}
        onPointerDown={handleStickDown}
        onPointerMove={handleStickMove}
        onPointerUp={handleStickUp}
        onPointerCancel={handleStickUp}
        style={{ width: stickDiameter, height: stickDiameter }}
        className={`relative rounded-full border-2 flex items-center justify-center touch-none select-none shadow-lg ${
          stickActive
            ? 'bg-[#0E1119]/84 border-[#D4A359]/85'
            : 'bg-[#0E1119]/70 border-white/20'
        }`}
      >
        <div className="w-[72%] h-[72%] rounded-full border border-white/10 pointer-events-none" />
        <div
          style={{
            width: Math.round(stickDiameter * 0.42),
            height: Math.round(stickDiameter * 0.42),
            transform: `translate(${knobOffset.x}px, ${knobOffset.y}px)`,
          }}
          className={`absolute rounded-full border-2 pointer-events-none transition-colors ${
            stickActive
              ? 'bg-[#D4A359]/92 border-[#FFF1CE]'
              : 'bg-[#2A3040]/92 border-[#D4A359]/55'
          }`}
        />
      </div>
    </div>
  );

  const magicAndFlightCluster = (
    <div
      onPointerDown={handleClusterDragStart('magic')}
      onPointerMove={handleClusterDragMove}
      onPointerUp={handleClusterDragEnd}
      onPointerCancel={handleClusterDragEnd}
      style={{
        transform: `translate(${offsets.magic.x}px, ${offsets.magic.y}px)`,
      }}
      className={`pointer-events-auto flex flex-col items-end gap-1 touch-none ${dragFrameClass('magic')}`}
    >
      {editLayoutMode && (
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#D4A359] text-[#0B0D12] text-[10px] font-bold">
          <Move className="w-3 h-3" />
          <span>Move Magic / Flight</span>
        </div>
      )}

      {hud.isRidingDragon ? (
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onPointerDown={handleAscendDown(1)}
            onPointerUp={handleAscendUp}
            onPointerCancel={handleAscendUp}
            style={{ width: btnBase, height: btnBase }}
            className="rounded-full bg-[#141A26]/94 border border-[#5CC9B3]/55 text-[#EAF8F4] flex flex-col items-center justify-center active:bg-[#5CC9B3] active:text-[#0B0D12] shadow-md"
            aria-label="Ascend"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="text-[9px] font-bold">UP</span>
          </button>

          <button
            onPointerDown={handleAscendDown(-1)}
            onPointerUp={handleAscendUp}
            onPointerCancel={handleAscendUp}
            style={{ width: btnBase, height: btnBase }}
            className="rounded-full bg-[#141A26]/94 border border-white/25 text-[#E8E2D4] flex flex-col items-center justify-center active:bg-[#D4A359] active:text-[#0B0D12] shadow-md"
            aria-label="Descend"
          >
            <ArrowDown className="w-4 h-4" />
            <span className="text-[9px] font-bold">DN</span>
          </button>

          <button
            onPointerDown={fireTap(() => onTriggerSkill(3))}
            style={{ width: btnBase, height: btnBase }}
            className={`rounded-full border flex flex-col items-center justify-center shadow-md active:scale-95 ${
              hud.dragonGlideActive
                ? 'bg-[#2DD4BF] text-[#0B0D12] border-white'
                : 'bg-[#122229]/94 border-[#5EEAD4]/55 text-[#CCFBF1]'
            }`}
            aria-label="Glide Cruise"
          >
            <Feather className="w-4 h-4" />
            <span className="text-[9px] font-bold">GLIDE</span>
          </button>

          <button
            onPointerDown={handleBoostDown}
            onPointerUp={handleBoostUp}
            onPointerCancel={handleBoostUp}
            style={{ width: btnBase, height: btnBase }}
            className={`rounded-full border flex flex-col items-center justify-center shadow-md ${
              boostPressed
                ? 'bg-[#F5B942] text-[#0B0D12] border-[#FFF2C2]'
                : 'bg-[#261D15]/94 border-[#F5B942]/60 text-[#F8DFAA]'
            }`}
            aria-label="Boost"
          >
            <Wind className="w-4 h-4" />
            <span className="text-[9px] font-bold">BOOST</span>
          </button>

          <button
            onPointerDown={fireTap(() => onTriggerSkill(2), 'roll')}
            style={{ width: btnBase, height: btnBase }}
            className={`rounded-full border flex flex-col items-center justify-center active:scale-95 shadow-md ${
              (hud.flightMastery?.barrelRollCooldown ?? 0) > 0
                ? 'bg-[#10131C]/90 border-white/12 text-[#736E63]'
                : 'bg-[#171C28]/94 border-[#5CC9B3]/60 text-[#D8F3EC]'
            }`}
            aria-label="Wind Barrel Roll"
          >
            <RotateCw className="w-4 h-4" />
            <span className="text-[9px] font-bold">
              {(hud.flightMastery?.barrelRollCooldown ?? 0) > 0
                ? `${Math.ceil(hud.flightMastery!.barrelRollCooldown)}s`
                : 'ROLL'}
            </span>
          </button>
        </div>
      ) : (
        <div className="flex items-center" style={{ gap: `${magicGapPx}px` }}>
          {[
            { icon: Sword, cd: hud.skillCooldowns[0], label: '1' },
            { icon: Shield, cd: hud.skillCooldowns[1], label: '2' },
            { icon: Flame, cd: hud.skillCooldowns[2], label: '3' },
            { icon: Sparkles, cd: hud.skillCooldowns[3], label: '4' },
            { icon: Zap, cd: hud.skillCooldowns[4], label: '5' },
          ].map((sk, idx) => {
            const Icon = sk.icon;
            const size = Math.round((compact ? 38 : 42) * scale);
            return (
              <button
                key={sk.label}
                onPointerDown={fireTap(() => onTriggerSkill(idx), `skill_${idx}`)}
                style={{ width: size, height: size }}
                className={`relative rounded-full border flex items-center justify-center active:scale-95 shadow-md ${
                  sk.cd > 0
                    ? 'bg-[#10131C]/90 border-white/10 text-[#6F6A5F]'
                    : idx === 4
                    ? 'bg-[#2C1F14]/95 border-[#F5B942]/75 text-[#FCE09C]'
                    : 'bg-[#171C29]/94 border-[#D4A359]/45 text-[#F4EFE4]'
                }`}
              >
                {sk.cd > 0 ? (
                  <span className="font-mono-num text-[11px] font-bold">{Math.ceil(sk.cd)}</span>
                ) : (
                  <Icon className="w-4 h-4 text-[#D4A359]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  const combatCluster = (
    <div
      onPointerDown={handleClusterDragStart('combat')}
      onPointerMove={handleClusterDragMove}
      onPointerUp={handleClusterDragEnd}
      onPointerCancel={handleClusterDragEnd}
      style={{
        transform: `translate(${offsets.combat.x}px, ${offsets.combat.y}px)`,
      }}
      className={`pointer-events-auto flex flex-col items-end gap-1.5 touch-none ${dragFrameClass('combat')}`}
    >
      {editLayoutMode && (
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#D4A359] text-[#0B0D12] text-[10px] font-bold">
          <Move className="w-3 h-3" />
          <span>Move Combat</span>
        </div>
      )}

      {/* Contextual Ash & Flame Finisher & Style Signature Move Touch Buttons */}
      {!hud.isRidingDragon && (
        <div className="flex items-center gap-1.5">
          {hud.signatureMove.unlocked && (
            <button
              onPointerDown={fireTap(() => onCombatAction('signature'), 'signature')}
              style={
                hud.signatureMove.branchReady
                  ? { borderColor: '#5EEAD4' }
                  : hud.signatureMove.ready
                  ? { borderColor: hud.signatureMove.accentHex }
                  : undefined
              }
              className={`px-3 py-1.5 rounded-full border-2 text-[11px] font-extrabold tracking-wide flex items-center gap-1 shadow-lg active:scale-95 ${
                hud.signatureMove.branchReady
                  ? 'bg-[#0E282F]/96 text-[#CCFBF1]'
                  : hud.signatureMove.ready
                  ? 'bg-[#1D1B2E]/96 text-[#F8FAFC]'
                  : 'bg-[#121622]/90 border-white/15 text-[#8E8878]'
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
                  ? 'BRANCH'
                  : hud.signatureMove.cooldownSec > 0
                  ? `${Math.ceil(hud.signatureMove.cooldownSec)}s`
                  : hud.signatureMove.parryEmpowered
                  ? 'COUNTER'
                  : hud.signatureMove.isAerialReady
                  ? 'AERIAL'
                  : hud.signatureMove.name.split(' ')[0].toUpperCase()}
              </span>
            </button>
          )}
          {(hud.canExecuteFinisher || hud.dragonSynergyPct >= 70) && (
            <button
              onPointerDown={fireTap(() => onCombatAction('finisher'), 'finisher')}
              className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#EA580C] to-[#F5B942] border-2 border-[#FEF08A] text-[#0B0D12] text-[11px] font-extrabold tracking-wide flex items-center gap-1.5 shadow-xl active:scale-95"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>FINISHER</span>
            </button>
          )}
        </div>
      )}

      <div className="flex items-end" style={{ gap: `${combatGapPx}px` }}>
        {!hud.isRidingDragon && (
          <div className="flex flex-col" style={{ gap: `${combatGapPx}px` }}>
            {/* Timed Parry (Tap/Initial Press) & Guard (Hold) */}
            <button
              onPointerDown={handleBlockDown}
              onPointerUp={handleBlockUp}
              onPointerCancel={handleBlockUp}
              style={{ width: btnBase, height: btnBase }}
              className={`rounded-full border-2 flex flex-col items-center justify-center shadow-md transition-colors ${
                hud.combatTelemetry.parryWindowActive
                  ? 'bg-[#38BDF8] text-[#0B0D12] border-white shadow-[0_0_16px_rgba(56,189,248,0.75)]'
                  : blockPressed
                  ? 'bg-[#5CC9B3] text-[#0B0D12] border-white'
                  : 'bg-[#151D2B]/94 border-[#5CC9B3]/50 text-[#DDF5F0]'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span className="text-[9px] font-bold">
                {hud.combatTelemetry.parryWindowActive ? 'PARRY' : blockPressed ? 'GUARD' : 'BLOCK'}
              </span>
            </button>

            {/* 360° Directional Dodge Roll */}
            <button
              onPointerDown={fireTap(() => onCombatAction('dodge'), 'dodge')}
              style={{ width: btnBase, height: btnBase }}
              className={`rounded-full border flex flex-col items-center justify-center active:bg-[#D4A359] active:text-[#0B0D12] shadow-md ${
                hud.combatTelemetry.unblockableWarning
                  ? 'bg-[#3A1418]/96 border-[#EF4444] text-[#FECACA]'
                  : 'bg-[#151A26]/94 border-white/22 text-[#EFEAE0]'
              }`}
            >
              <Wind className="w-4 h-4" />
              <span className="text-[9px] font-bold">DODGE</span>
            </button>
          </div>
        )}

        <div className="flex flex-col" style={{ gap: `${combatGapPx}px` }}>
          {/* Heavy Cleave (Tap OR Hold-to-Charge) / Dragon Special */}
          <button
            onPointerDown={handleHeavyDown}
            onPointerUp={handleHeavyUp}
            onPointerCancel={handleHeavyUp}
            style={{ width: Math.round(btnBase * 1.12), height: Math.round(btnBase * 1.12) }}
            className={`rounded-full border-2 flex flex-col items-center justify-center active:scale-95 shadow-md transition-colors ${
              heavyPressed && hud.chargedHeavyPct > 20
                ? 'bg-[#F59E0B] border-[#FEF08A] text-[#0B0D12]'
                : heavyPressed
                ? 'bg-[#6B21A8] border-[#E9D5FF] text-white'
                : 'bg-[#241B29]/95 border-[#C084FC]/55 text-[#F3E8FF]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-[9px] font-bold">
              {hud.isRidingDragon
                ? 'SPECIAL'
                : heavyPressed && hud.chargedHeavyPct > 15
                ? `${hud.chargedHeavyPct}%`
                : 'HEAVY'}
            </span>
          </button>

          {/* Jump (On Foot) OR Hold-to-Dive (In Deep Water) */}
          {!hud.isRidingDragon &&
            (hud.isSwimming ? (
              <button
                onPointerDown={handleAscendDown(-1)}
                onPointerUp={handleAscendUp}
                onPointerCancel={handleAscendUp}
                style={{ width: Math.round(btnBase * 1.12), height: Math.round(btnBase * 1.12) }}
                className={`rounded-full border flex flex-col items-center justify-center shadow-md ${
                  hud.isDiving
                    ? 'bg-[#2DD4BF] text-[#0B0D12] border-white'
                    : 'bg-[#10252E]/94 border-[#5EEAD4]/60 text-[#CCFBF1]'
                }`}
              >
                <ArrowDown className="w-4 h-4" />
                <span className="text-[9px] font-bold">DIVE</span>
              </button>
            ) : (
              <button
                onPointerDown={fireTap(() => onCombatAction('jump'), 'jump')}
                style={{ width: Math.round(btnBase * 1.12), height: Math.round(btnBase * 1.12) }}
                className="rounded-full bg-[#161D2A]/94 border border-white/25 text-[#EFEAE0] flex flex-col items-center justify-center active:bg-[#D4A359] active:text-[#0B0D12] shadow-md"
              >
                <ArrowUp className="w-4 h-4" />
                <span className="text-[9px] font-bold">JUMP</span>
              </button>
            ))}
        </div>

        {/* Primary Attack (Tap or Quick-Combo Hold) / Dragon Fire Big Thumb Button */}
        <button
          onPointerDown={handleAttackDown}
          onPointerUp={handleAttackUp}
          onPointerCancel={handleAttackUp}
          style={{ width: primarySize, height: primarySize }}
          className={`rounded-full bg-gradient-to-br from-[#D4A359] to-[#9E5B24] border-2 text-[#0B0D12] flex flex-col items-center justify-center shadow-xl transition-transform ${
            attackPressed ? 'scale-95 border-white' : 'border-[#FCE39D]'
          }`}
        >
          {hud.isRidingDragon ? (
            <Flame className="w-6 h-6" />
          ) : (
            <Sword className="w-6 h-6" />
          )}
          <span className="text-[10px] font-extrabold tracking-wide mt-0.5">
            {hud.isRidingDragon
              ? 'FIRE'
              : hud.riposteReady
              ? 'RIPOSTE'
              : 'ATTACK'}
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {editLayoutMode && (
        <div className="pointer-events-auto fixed top-3 left-1/2 -translate-x-1/2 z-40 rounded-md bg-[#0E1119] border border-[#D4A359]/75 px-3.5 py-2 flex flex-wrap items-center justify-center gap-2.5 shadow-2xl max-w-[94vw]">
          <span className="text-xs font-semibold text-[#F5E6C8] flex items-center gap-1.5">
            <Move className="w-3.5 h-3.5 text-[#D4A359]" />
            Drag Joystick, Magic, or Combat clusters to reposition
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onUpdateCustomOffsets?.(DEFAULT_OFFSETS)}
              className="px-2.5 py-1 rounded bg-[#181D2A] hover:bg-[#242B3E] border border-white/15 text-[11px] text-[#DFD8C8] inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
            <button
              onClick={onExitEditLayout}
              className="px-3 py-1 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              Done
            </button>
          </div>
        </div>
      )}

      <div
        style={{ paddingBottom: `${offsetBottom}px`, opacity: editLayoutMode ? 1 : opacity }}
        className={`pointer-events-none w-full flex items-end justify-between gap-2 px-1 sm:px-3 ${
          leftHanded ? 'flex-row-reverse' : 'flex-row'
        }`}
      >
        {joystickPanel}
        <div className="pointer-events-none flex flex-col items-end gap-2">
          {magicAndFlightCluster}
          {combatCluster}
        </div>
      </div>
    </>
  );
};
