import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Crown,
  Download,
  Eye,
  Flame,
  Gamepad2,
  HardDrive,
  Monitor,
  Move,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import {
  ColorblindMode,
  CombatDifficulty,
  FramePacingMode,
  GameSettings,
  GraphicsQuality,
  SaveSlotMeta,
  WeatherType,
} from '../game/types';
import { DIFFICULTY_PROFILES } from '../game/legendData';
import {
  detectDeviceCapabilities,
  detectRecommendedGraphicsPreset,
  exportSavesBackupJson,
  getGraphicsPresetValues,
  getStorageDiagnostics,
  importSavesBackupJson,
  restoreFromBackupStorage,
  StorageDiagnostics,
} from '../game/saveSystem';
import { PWAInstallButton } from './PWAInstallButton';

const EPILOGUE_ART = '/src/assets/images/eldoria_epilogue_dawn_1796615009880.jpg';

interface PauseMenuProps {
  onResume: () => void;
  onOpenTrials?: () => void;
  onOpenPhotoMode?: () => void;
  onOpenSave: () => void;
  onOpenLoad: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
  canStartNgPlus?: boolean;
  onOpenNgPlus?: () => void;
  onReturnMainMenu: () => void;
}

export const PauseMenuModal: React.FC<PauseMenuProps> = ({
  onResume,
  onOpenTrials,
  onOpenPhotoMode,
  onOpenSave,
  onOpenLoad,
  onOpenSettings,
  onOpenCredits,
  canStartNgPlus,
  onOpenNgPlus,
  onReturnMainMenu,
}) => (
  <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/75">
    <div className="w-full max-w-sm rounded-md bg-[#0E1119] border border-[#D4A359]/35 p-6">
      <h2 className="font-display text-2xl font-bold text-[#F5EFE2] text-center">
        Game Paused
      </h2>
      <p className="text-xs text-[#9E9785] text-center mt-1">
        Gleeful Ashes: The Last Flame of Eldoria
      </p>

      <div className="mt-6 flex flex-col gap-2.5">
        <button
          onClick={onResume}
          className="w-full py-2.5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-sm cursor-pointer"
        >
          Resume Journey
        </button>
        {(onOpenTrials || onOpenPhotoMode) && (
          <div className="grid grid-cols-2 gap-2">
            {onOpenTrials && (
              <button
                onClick={onOpenTrials}
                className="py-2.5 rounded bg-[#1B1F2E] hover:bg-[#262C42] border border-[#D4A359]/40 text-xs font-semibold text-[#F5D69B] cursor-pointer"
              >
                Legendary Trials
              </button>
            )}
            {onOpenPhotoMode && (
              <button
                onClick={onOpenPhotoMode}
                className="py-2.5 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/12 text-xs font-semibold text-[#EFEAE0] cursor-pointer"
              >
                Photo Mode
              </button>
            )}
          </div>
        )}
        <button
          onClick={onOpenSave}
          className="w-full py-2.5 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/10 text-sm text-[#EFEAE0] cursor-pointer"
        >
          Save Game
        </button>
        <button
          onClick={onOpenLoad}
          className="w-full py-2.5 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/10 text-sm text-[#EFEAE0] cursor-pointer"
        >
          Load Game
        </button>
        <button
          onClick={onOpenSettings}
          className="w-full py-2.5 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/10 text-sm text-[#EFEAE0] cursor-pointer"
        >
          Settings
        </button>
        <button
          onClick={onOpenCredits}
          className="w-full py-2.5 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/10 text-sm text-[#EFEAE0] cursor-pointer"
        >
          Credits
        </button>
        {canStartNgPlus && onOpenNgPlus && (
          <button
            onClick={onOpenNgPlus}
            className="w-full py-2.5 rounded bg-[#21192E] hover:bg-[#2E2242] border border-[#C084FC]/50 text-sm font-semibold text-[#E9D5FF] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Crown className="w-4 h-4 text-[#F5B942]" />
            Begin New Game Plus
          </button>
        )}
        <button
          onClick={onReturnMainMenu}
          className="w-full py-2.5 mt-2 rounded bg-[#1C1418] hover:bg-[#2A1B21] border border-[#C93B3B]/35 text-sm text-[#EAB6AE] cursor-pointer"
        >
          Return to Title Screen
        </button>
      </div>
    </div>
  </div>
);

interface SaveLoadModalProps {
  mode: 'save' | 'load';
  slots: Record<string, SaveSlotMeta>;
  onSaveSlot: (slotId: string) => void;
  onLoadSlot: (slot: SaveSlotMeta) => void;
  onDeleteSlot: (slotId: string) => void;
  onRestoreBackup?: () => void;
  onClose: () => void;
}

export const SaveLoadModal: React.FC<SaveLoadModalProps> = ({
  mode,
  slots,
  onSaveSlot,
  onLoadSlot,
  onDeleteSlot,
  onRestoreBackup,
  onClose,
}) => {
  const slotDefs = [
    { id: 'autosave', label: 'Auto-Save Chronicle' },
    { id: 'slot_1', label: 'Chronicle Slot 1' },
    { id: 'slot_2', label: 'Chronicle Slot 2' },
    { id: 'slot_3', label: 'Chronicle Slot 3' },
  ];

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/80">
      <div className="w-full max-w-xl max-h-[90vh] rounded-md bg-[#0E1119] border border-[#D4A359]/35 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="font-display text-lg font-bold text-[#F5EFE2] flex items-center gap-2">
            {mode === 'save' ? (
              <Save className="w-4 h-4 text-[#D4A359]" />
            ) : (
              <RotateCcw className="w-4 h-4 text-[#D4A359]" />
            )}
            {mode === 'save' ? 'Save Chronicle' : 'Load Chronicle'}
          </h2>
          <button onClick={onClose} className="p-1.5 text-[#A8A18F] hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {slotDefs.map((sd) => {
            const meta = slots[sd.id];
            const disabled = mode === 'load' && !meta;
            return (
              <div
                key={sd.id}
                className="p-4 rounded bg-[#141824] border border-white/10 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="text-xs text-[#D4A359]">{sd.label}</div>
                  {meta ? (
                    <>
                      <div className="text-sm font-semibold text-[#F4EFE4] truncate mt-0.5">
                        {meta.chapterLabel}: {meta.chapterTitle}
                      </div>
                      <div className="text-xs text-[#9E9785] mt-0.5 font-mono-num">
                        Lv {meta.level} · {meta.kingdomName} · {meta.savedAt}
                      </div>
                    </>
                  ) : (
                    <div className="text-sm text-[#7D776A] mt-0.5">Empty Slot</div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {mode === 'save' && sd.id !== 'autosave' && (
                    <button
                      onClick={() => onSaveSlot(sd.id)}
                      className="px-3.5 py-2 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] text-xs font-semibold cursor-pointer"
                    >
                      Save
                    </button>
                  )}
                  {mode === 'load' && (
                    <button
                      disabled={disabled}
                      onClick={() => meta && onLoadSlot(meta)}
                      className={`px-3.5 py-2 rounded text-xs font-semibold ${
                        disabled
                          ? 'bg-[#1B202C] text-[#666055] cursor-not-allowed'
                          : 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                      }`}
                    >
                      Load
                    </button>
                  )}
                  {meta && (
                    <button
                      onClick={() => onDeleteSlot(sd.id)}
                      title="Delete slot"
                      className="p-2 rounded bg-[#1C171B] hover:bg-[#2E1E24] text-[#D48D84] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9E9785]">
            <span className="inline-flex items-center gap-1.5 text-[#5EEAD4]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Save Schema v9 · Lossless v8→v9 Migration · Checksum-Verified
            </span>
            {onRestoreBackup && (
              <button
                onClick={onRestoreBackup}
                className="px-3 py-1.5 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/12 text-[11px] font-medium text-[#DFD8C8] cursor-pointer"
              >
                Restore Backup Snapshot
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface SettingsModalProps {
  settings: GameSettings;
  inGame?: boolean;
  onChange: (next: GameSettings) => void;
  onCustomizeTouchLayout?: () => void;
  onReloadSaves?: () => void;
  onClose: () => void;
}

type SettingsTab = 'graphics' | 'controls' | 'audio' | 'interface' | 'storage';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  inGame = false,
  onChange,
  onCustomizeTouchLayout,
  onReloadSaves,
  onClose,
}) => {
  const [tab, setTab] = useState<SettingsTab>('graphics');
  const [diag, setDiag] = useState<StorageDiagnostics | null>(null);
  const [storageMsg, setStorageMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState('');

  const caps = useMemo(() => detectDeviceCapabilities(), []);

  useEffect(() => {
    if (tab !== 'storage') return;
    let alive = true;
    getStorageDiagnostics().then((d) => {
      if (alive) setDiag(d);
    });
    return () => {
      alive = false;
    };
  }, [tab]);

  const effectivePixelRatio = Math.min(
    2.0,
    Math.max(0.55, (typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1) * settings.resolutionScale)
  );
  const renderWidth =
    typeof window !== 'undefined' ? Math.round(window.innerWidth * effectivePixelRatio) : 1280;
  const renderHeight =
    typeof window !== 'undefined' ? Math.round(window.innerHeight * effectivePixelRatio) : 720;

  const gpuLoadScore =
    (settings.graphicsQuality === 'ultra'
      ? 4
      : settings.graphicsQuality === 'high'
      ? 3
      : settings.graphicsQuality === 'medium'
      ? 2
      : 1) +
    (settings.bloomEnabled ? 1 : 0) +
    (settings.shadowQuality === 'high' ? 1 : 0) +
    (settings.targetFps >= 90 ? 1 : 0);

  const loadProfile =
    gpuLoadScore >= 6
      ? { label: 'Extreme Visuals', color: '#F59E0B', barPct: 92 }
      : gpuLoadScore >= 4
      ? { label: 'High Fidelity', color: '#D4A359', barPct: 72 }
      : gpuLoadScore >= 2
      ? { label: 'Balanced Mobile', color: '#5EEAD4', barPct: 48 }
      : { label: 'Cool & Battery Friendly', color: '#4ADE80', barPct: 26 };

  const hasCustomTouchOffsets =
    (settings.touchCustomOffsets?.joystick?.x ?? 0) !== 0 ||
    (settings.touchCustomOffsets?.joystick?.y ?? 0) !== 0 ||
    (settings.touchCustomOffsets?.combat?.x ?? 0) !== 0 ||
    (settings.touchCustomOffsets?.combat?.y ?? 0) !== 0 ||
    (settings.touchCustomOffsets?.magic?.x ?? 0) !== 0 ||
    (settings.touchCustomOffsets?.magic?.y ?? 0) !== 0;

  const handleExportBackup = () => {
    const json = exportSavesBackupJson();
    try {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `eldoria_chronicles_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(json).catch(() => {});
      }
      setStorageMsg({
        kind: 'ok',
        text: 'Backup JSON downloaded and copied to clipboard.',
      });
    } catch {
      setStorageMsg({
        kind: 'err',
        text: 'Unable to export backup file on this browser.',
      });
    }
  };

  const handleRestoreBackup = async () => {
    const res = restoreFromBackupStorage();
    if (res.ok) {
      onReloadSaves?.();
      setDiag(await getStorageDiagnostics());
      setStorageMsg({
        kind: 'ok',
        text: `Restored ${res.restoredCount} verified chronicle slot(s) from auto-backup.`,
      });
    } else {
      setStorageMsg({
        kind: 'err',
        text: 'No backup snapshot found yet. Save your game to create one automatically.',
      });
    }
  };

  const handleImportBackup = async () => {
    if (!importText.trim()) return;
    const res = importSavesBackupJson(importText);
    if (res.ok) {
      onReloadSaves?.();
      setDiag(await getStorageDiagnostics());
      setImportText('');
      setImportOpen(false);
      setStorageMsg({
        kind: 'ok',
        text: `Verified and imported ${res.count} chronicle slot(s).`,
      });
    } else {
      setStorageMsg({
        kind: 'err',
        text: res.error ?? 'Import failed.',
      });
    }
  };

  const tabItems: Array<{ id: SettingsTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'graphics', label: 'Graphics', icon: Monitor },
    { id: 'controls', label: 'Controls', icon: Gamepad2 },
    { id: 'audio', label: 'Audio', icon: Volume2 },
    { id: 'interface', label: 'Interface', icon: Eye },
    { id: 'storage', label: 'Storage', icon: HardDrive },
  ];

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-2.5 sm:p-4 bg-black/82">
      <div className="w-full max-w-2xl max-h-[92vh] rounded-md bg-[#0E1119] border border-[#D4A359]/40 flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-white/10">
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#F5EFE2] flex items-center gap-2">
              <Settings className="w-4 h-4 text-[#D4A359]" />
              Settings &amp; Android Performance
            </h2>
            <p className="text-[11px] text-[#9E9785] hidden sm:block">
              {caps.tierLabel} · {caps.cores} CPU Cores · ~{caps.memoryGb} GB RAM
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 text-[#A8A18F] hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="grid grid-cols-5 border-b border-white/10 bg-[#121622]">
          {tabItems.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`py-2.5 px-1.5 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#D4A359] text-[#F5D69B] bg-[#191E2D]'
                    : 'border-transparent text-[#9E9785] hover:text-[#EAE4D8]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-sm">
          {tab === 'graphics' && (
            <>
              {/* Live Visual Profile Preview Card */}
              <div className="rounded-md bg-[#131824] border border-[#D4A359]/30 p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#5EEAD4] shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#F4EFE4]">
                        {caps.tierLabel} · {loadProfile.label}
                      </div>
                      <div className="text-[10px] text-[#9E9785] truncate max-w-[260px] sm:max-w-[380px]">
                        {caps.gpuRenderer}
                      </div>
                    </div>
                  </div>
                  <div className="text-right font-mono-num">
                    <div className="text-xs font-bold text-[#F5D69B]">
                      {renderWidth}×{renderHeight}
                    </div>
                    <div className="text-[10px] text-[#9E9785]">
                      {settings.targetFps} FPS · {Math.round(settings.resolutionScale * 100)}% Scale
                    </div>
                  </div>
                </div>

                {/* Estimated GPU / Thermal Load Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-[#B8B2A2]">
                    <span>Visual Fidelity &amp; Thermal Demand</span>
                    <span className="font-mono-num" style={{ color: loadProfile.color }}>
                      {settings.thermalScaling ? 'Thermal Guard ON' : 'Thermal Guard OFF'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded bg-[#1E2434] overflow-hidden">
                    <div
                      className="h-full transition-all duration-200"
                      style={{ width: `${loadProfile.barPct}%`, backgroundColor: loadProfile.color }}
                    />
                  </div>
                </div>

                {/* Active Rendering Features Strip */}
                <div className="flex flex-wrap gap-1.5 text-[10px] font-mono-num text-[#C8C2B4]">
                  <span className="px-1.5 py-0.5 rounded bg-[#1B2233] border border-white/10">
                    PBR Normal Maps
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#1B2233] border border-white/10">
                    Lighting: {settings.lightingQuality}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#1B2233] border border-white/10">
                    Shadows: {settings.shadowQuality}
                  </span>
                  {settings.bloomEnabled && !caps.isSoftwareGl && (
                    <span className="px-1.5 py-0.5 rounded bg-[#272014] border border-[#D4A359]/45 text-[#F5D69B]">
                      HDR Bloom
                    </span>
                  )}
                  {settings.ambientOcclusion && (
                    <span className="px-1.5 py-0.5 rounded bg-[#162426] border border-[#5EEAD4]/35 text-[#99F6E4]">
                      Ambient Occlusion
                    </span>
                  )}
                  {settings.dynamicResolution && (
                    <span className="px-1.5 py-0.5 rounded bg-[#162426] border border-[#5EEAD4]/35 text-[#99F6E4]">
                      Dynamic Res
                    </span>
                  )}
                  {settings.cinematicLighting && (
                    <span className="px-1.5 py-0.5 rounded bg-[#272014] border border-[#D4A359]/45 text-[#F5D69B]">
                      Cinematic Light
                    </span>
                  )}
                  {settings.batterySaverAutoThrottle && (
                    <span className="px-1.5 py-0.5 rounded bg-[#162426] border border-[#5EEAD4]/35 text-[#99F6E4]">
                      Battery Throttle
                    </span>
                  )}
                </div>

                {(caps.lowResourceWarning ||
                  ((caps.isSoftwareGl || caps.memoryGb <= 3) &&
                    (settings.graphicsQuality === 'high' || settings.graphicsQuality === 'ultra'))) && (
                  <div className="rounded bg-[#2A1B12] border border-[#F59E0B]/45 px-2.5 py-1.5 flex items-start gap-2 text-[11px] text-[#FDE68A]">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span>
                      {caps.lowResourceWarning ??
                        'High/Ultra settings may increase heat on low-RAM mobile devices. Battery Saver or Medium is recommended.'}
                    </span>
                  </div>
                )}
              </div>

              {/* 5 Presets + Auto-Recommend */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label className="text-xs font-semibold text-[#D4A359]">
                    Graphics Quality Preset
                  </label>
                  <button
                    onClick={() => {
                      const rec = detectRecommendedGraphicsPreset();
                      onChange({
                        ...settings,
                        ...getGraphicsPresetValues(rec),
                        cinematicLighting: rec === 'high' || rec === 'ultra',
                        batterySaverAutoThrottle: rec === 'battery_saver' || rec === 'low' || caps.isMobile,
                      });
                    }}
                    className="px-2.5 py-1 rounded bg-[#161A25] hover:bg-[#22283A] border border-[#5EEAD4]/40 text-[11px] font-medium text-[#99F6E4] cursor-pointer"
                  >
                    Auto-Recommend Device ({caps.recommendedPreset.replace('_', ' ')})
                  </button>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  {(
                    [
                      ['battery_saver', 'Battery'],
                      ['low', 'Low'],
                      ['medium', 'Medium'],
                      ['high', 'High'],
                      ['ultra', 'Ultra'],
                    ] as Array<[GraphicsQuality, string]>
                  ).map(([q, label]) => (
                    <button
                      key={q}
                      onClick={() => onChange({ ...settings, ...getGraphicsPresetValues(q) })}
                      className={`py-2 rounded text-xs font-semibold border cursor-pointer transition-colors ${
                        settings.graphicsQuality === q
                          ? 'bg-[#D4A359] text-[#0B0D12] border-[#D4A359]'
                          : 'bg-[#161A25] text-[#C8C2B4] border-white/10 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resolution, FPS, Frame Pacing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Resolution Scale</span>
                    <span className="font-mono-num">
                      {Math.round(settings.resolutionScale * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.6}
                    max={2.0}
                    step={0.05}
                    value={settings.resolutionScale}
                    onChange={(e) =>
                      onChange({ ...settings, resolutionScale: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Target Frame Rate</span>
                    <span className="text-[10px] text-[#9E9785] font-mono-num">
                      Display ~{caps.estimatedMaxRefreshHz}Hz
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {([30, 60, 90, 120] as const).map((fps) => (
                      <button
                        key={fps}
                        onClick={() => onChange({ ...settings, targetFps: fps })}
                        className={`py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                          settings.targetFps === fps
                            ? 'bg-[#262016] border-[#D4A359] text-[#F5D69B]'
                            : 'bg-[#161A25] border-white/10 text-[#A8A18F] hover:text-white'
                        }`}
                      >
                        {fps}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Granular Quality Selectors */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="block text-[11px] text-[#A8A18F] mb-1">Textures</label>
                  <select
                    value={settings.textureQuality}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        textureQuality: e.target.value as GameSettings['textureQuality'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2 py-1.5 text-xs text-[#F4EFE4]"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-[#A8A18F] mb-1">Shadows</label>
                  <select
                    value={settings.shadowQuality}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        shadowQuality: e.target.value as GameSettings['shadowQuality'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2 py-1.5 text-xs text-[#F4EFE4]"
                  >
                    <option value="off">Off</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-[#A8A18F] mb-1">Lighting</label>
                  <select
                    value={settings.lightingQuality}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        lightingQuality: e.target.value as GameSettings['lightingQuality'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2 py-1.5 text-xs text-[#F4EFE4]"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-[#A8A18F] mb-1">Reflections</label>
                  <select
                    value={settings.reflectionQuality}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        reflectionQuality: e.target.value as GameSettings['reflectionQuality'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2 py-1.5 text-xs text-[#F4EFE4]"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-[#A8A18F] mb-1">Visual Effects</label>
                  <select
                    value={settings.effectsQuality}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        effectsQuality: e.target.value as GameSettings['effectsQuality'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2 py-1.5 text-xs text-[#F4EFE4]"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-[#A8A18F] mb-1">Grass &amp; Foliage</label>
                  <select
                    value={settings.vegetationQuality}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        vegetationQuality: e.target.value as GameSettings['vegetationQuality'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2 py-1.5 text-xs text-[#F4EFE4]"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-[#A8A18F] mb-1">View Distance</label>
                  <select
                    value={settings.viewDistance}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        viewDistance: e.target.value as GameSettings['viewDistance'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2 py-1.5 text-xs text-[#F4EFE4]"
                  >
                    <option value="near">Near</option>
                    <option value="medium">Medium</option>
                    <option value="far">Far</option>
                    <option value="ultra">Ultra</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-[#A8A18F] mb-1">Frame Pacing</label>
                  <select
                    value={settings.framePacing}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        framePacing: e.target.value as FramePacingMode,
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2 py-1.5 text-xs text-[#F4EFE4]"
                  >
                    <option value="vsync">Smooth V-Sync</option>
                    <option value="balanced">Balanced</option>
                    <option value="low_latency">Low Latency</option>
                  </select>
                </div>
              </div>

              {/* Shader & Thermal Optimization Toggles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    ['dynamicResolution', 'Dynamic Res', false],
                    ['thermalScaling', 'Thermal Guard', true],
                    ['batterySaverAutoThrottle', 'Battery Throttle', true],
                    ['cinematicLighting', 'Cinematic Light', false],
                    ['antiAliasing', 'Anti-Aliasing', false],
                    ['ambientOcclusion', 'Ambient Occ.', false],
                    ['bloomEnabled', 'HDR Bloom', false],
                    ['depthOfField', 'Depth of Field', false],
                    ['motionBlur', 'Motion Blur', false],
                    ['showDevMonitor', 'Perf Monitor', true],
                  ] as const
                ).map(([key, label, teal]) => {
                  const val = Boolean(settings[key]);
                  return (
                    <button
                      key={key}
                      onClick={() => onChange({ ...settings, [key]: !val })}
                      className={`px-2.5 py-2 rounded text-xs font-medium border cursor-pointer text-left flex items-center justify-between ${
                        val
                          ? teal
                            ? 'bg-[#132624] border-[#5EEAD4]/60 text-[#99F6E4]'
                            : 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                          : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                      }`}
                    >
                      <span className="truncate">{label}</span>
                      <span className="font-semibold ml-1">{val ? 'ON' : 'OFF'}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {tab === 'controls' && (
            <>
              {/* Mobile Touch Controls Header + Live Drag Customizer Launch */}
              <div className="rounded-md bg-[#131824] border border-white/10 p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#D4A359]">
                      Android Touch Controls
                    </div>
                    <div className="text-[11px] text-[#8E897B]">
                      Multi-touch analog joystick, combat pad &amp; dragon glide controls
                    </div>
                  </div>
                  <button
                    onClick={() => onChange({ ...settings, touchControls: !settings.touchControls })}
                    className={`px-3.5 py-1.5 rounded text-xs font-semibold border cursor-pointer shrink-0 ${
                      settings.touchControls
                        ? 'bg-[#D4A359] border-[#D4A359] text-[#0B0D12]'
                        : 'bg-[#161A25] border-white/12 text-[#A8A18F]'
                    }`}
                  >
                    {settings.touchControls ? 'Enabled' : 'Disabled'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {inGame && onCustomizeTouchLayout ? (
                    <button
                      onClick={() => {
                        if (!settings.touchControls) {
                          onChange({ ...settings, touchControls: true });
                        }
                        onCustomizeTouchLayout();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#231D14] hover:bg-[#332A1C] border border-[#D4A359]/60 text-xs font-semibold text-[#F5D69B] cursor-pointer"
                    >
                      <Move className="w-3.5 h-3.5" />
                      Customize Button Positions (Drag on Screen)
                    </button>
                  ) : (
                    <span className="text-[11px] text-[#8E897B]">
                      Enter Eldoria to drag-reposition touch clusters directly on screen.
                    </span>
                  )}

                  {hasCustomTouchOffsets && (
                    <button
                      onClick={() =>
                        onChange({
                          ...settings,
                          touchCustomOffsets: {
                            joystick: { x: 0, y: 0 },
                            combat: { x: 0, y: 0 },
                            magic: { x: 0, y: 0 },
                          },
                        })
                      }
                      className="px-2.5 py-2 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/12 text-xs text-[#DFD8C8] cursor-pointer"
                    >
                      Reset Custom Offsets
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#A8A18F] mb-1.5">Touch Layout Preset</label>
                    <select
                      value={settings.touchLayoutPreset}
                      onChange={(e) =>
                        onChange({
                          ...settings,
                          touchLayoutPreset: e.target.value as GameSettings['touchLayoutPreset'],
                        })
                      }
                      className="w-full rounded bg-[#161A25] border border-white/12 px-3 py-2 text-xs text-[#F4EFE4]"
                    >
                      <option value="standard">Standard (Left Stick / Right Combat)</option>
                      <option value="compact">Compact Phone (Tighter Spacing)</option>
                      <option value="left_handed">Left-Handed (Mirrored Sides)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#A8A18F] mb-1.5">Android Touch Layout Mode</label>
                    <select
                      value={settings.touchLayoutMode ?? 'balanced'}
                      onChange={(e) =>
                        onChange({
                          ...settings,
                          touchLayoutMode: e.target.value as GameSettings['touchLayoutMode'],
                        })
                      }
                      className="w-full rounded bg-[#161A25] border border-white/12 px-3 py-2 text-xs text-[#F4EFE4]"
                    >
                      <option value="balanced">Balanced (All-Purpose)</option>
                      <option value="combat_pro">Combat Pro (Larger Sword/Parry)</option>
                      <option value="exploration">Exploration Focus (Open Viewport)</option>
                      <option value="dragon_flight">Dragon Flight Focus (Sky Controls)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label className="block text-xs text-[#A8A18F]">
                      Combat Difficulty &amp; Enemy Intelligence
                    </label>
                    <span className="text-[11px] font-semibold text-[#F5D69B]">
                      {(
                        DIFFICULTY_PROFILES[settings.combatDifficulty] ?? DIFFICULTY_PROFILES.normal
                      ).label}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['story', 'normal', 'hard', 'legendary'] as CombatDifficulty[]).map(
                      (tier) => {
                        const profile = DIFFICULTY_PROFILES[tier];
                        const active = settings.combatDifficulty === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => onChange({ ...settings, combatDifficulty: tier })}
                            className={`px-2.5 py-2 rounded border text-left transition-colors cursor-pointer ${
                              active
                                ? tier === 'legendary'
                                  ? 'bg-[#2B1519] border-[#EF4444] text-[#FEE2E2]'
                                  : tier === 'hard'
                                  ? 'bg-[#2B1D13] border-[#F59E0B] text-[#FEF3C7]'
                                  : 'bg-[#252014] border-[#D4A359] text-[#F5EFE2]'
                                : 'bg-[#161A25] border-white/12 text-[#BDB6A4] hover:border-white/30'
                            }`}
                          >
                            <div className="text-xs font-semibold">{profile.label}</div>
                            <div className="text-[10px] opacity-80 font-mono-num mt-0.5">
                              {Math.round(profile.enemyDamageMult * 100)}% DMG ·{' '}
                              {Math.round(profile.blockChance * 100)}% Guard
                            </div>
                          </button>
                        );
                      }
                    )}
                  </div>
                  {(() => {
                    const activeProfile =
                      DIFFICULTY_PROFILES[settings.combatDifficulty] ?? DIFFICULTY_PROFILES.normal;
                    return (
                      <div className="mt-2 rounded bg-[#141824] border border-white/10 px-3 py-2.5">
                        <div className="text-xs font-semibold text-[#F5D69B]">
                          {activeProfile.tagline}
                        </div>
                        <p className="text-[11px] text-[#BDB6A4] mt-1 leading-relaxed">
                          {activeProfile.description}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-mono-num text-[#9E9785]">
                          <span>Enemy HP {Math.round(activeProfile.enemyHpMult * 100)}%</span>
                          <span>Aggression {Math.round(activeProfile.aggressionMult * 100)}%</span>
                          <span>
                            Boss Adapts After {activeProfile.bossAdaptHits} Light Hits
                          </span>
                          <span>
                            Anti-Air Rate {Math.round(activeProfile.antiAirRateMult * 100)}%
                          </span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Touch Button Size</span>
                    <span className="font-mono-num">
                      {Math.round(settings.touchButtonScale * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.8}
                    max={1.35}
                    step={0.05}
                    value={settings.touchButtonScale}
                    onChange={(e) =>
                      onChange({ ...settings, touchButtonScale: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Touch Button Spacing</span>
                    <span className="font-mono-num">
                      {Math.round((settings.touchButtonSpacing ?? 1.0) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.8}
                    max={1.4}
                    step={0.05}
                    value={settings.touchButtonSpacing ?? 1.0}
                    onChange={(e) =>
                      onChange({ ...settings, touchButtonSpacing: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Touch Button Opacity</span>
                    <span className="font-mono-num">
                      {Math.round((settings.touchButtonOpacity ?? 0.92) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.45}
                    max={1.0}
                    step={0.05}
                    value={settings.touchButtonOpacity ?? 0.92}
                    onChange={(e) =>
                      onChange({ ...settings, touchButtonOpacity: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Bottom Edge Offset</span>
                    <span className="font-mono-num">{settings.touchButtonOffsetY}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={56}
                    step={4}
                    value={settings.touchButtonOffsetY}
                    onChange={(e) =>
                      onChange({ ...settings, touchButtonOffsetY: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Virtual Joystick Sensitivity</span>
                    <span className="font-mono-num">
                      {(settings.joystickSensitivity ?? 1.0).toFixed(1)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.6}
                    max={1.6}
                    step={0.1}
                    value={settings.joystickSensitivity ?? 1.0}
                    onChange={(e) =>
                      onChange({ ...settings, joystickSensitivity: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Touch Camera Sensitivity</span>
                    <span className="font-mono-num">
                      {settings.touchCameraSensitivity.toFixed(1)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2.2}
                    step={0.1}
                    value={settings.touchCameraSensitivity}
                    onChange={(e) =>
                      onChange({ ...settings, touchCameraSensitivity: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Targeting Lock-On Reach</span>
                    <span className="font-mono-num">
                      {(settings.targetingSensitivity ?? 1.0).toFixed(1)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.7}
                    max={1.5}
                    step={0.1}
                    value={settings.targetingSensitivity ?? 1.0}
                    onChange={(e) =>
                      onChange({ ...settings, targetingSensitivity: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Mouse / Bluetooth Gamepad Sensitivity</span>
                    <span className="font-mono-num">{settings.mouseSensitivity.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={2.0}
                    step={0.1}
                    value={settings.mouseSensitivity}
                    onChange={(e) =>
                      onChange({ ...settings, mouseSensitivity: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Combat Camera Distance</span>
                    <span className="font-mono-num">
                      {Math.round((settings.cameraDistance ?? 1.0) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.75}
                    max={1.35}
                    step={0.05}
                    value={settings.cameraDistance ?? 1.0}
                    onChange={(e) =>
                      onChange({ ...settings, cameraDistance: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  onClick={() =>
                    onChange({ ...settings, autoTargetAssist: !settings.autoTargetAssist })
                  }
                  className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer flex items-center justify-between ${
                    settings.autoTargetAssist
                      ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                      : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                  }`}
                >
                  <span>Auto-Target Assist</span>
                  <span className="font-semibold">{settings.autoTargetAssist ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  onClick={() =>
                    onChange({ ...settings, hapticsEnabled: !settings.hapticsEnabled })
                  }
                  className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer flex items-center justify-between ${
                    settings.hapticsEnabled
                      ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                      : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                  }`}
                >
                  <span>Haptic Vibration</span>
                  <span className="font-semibold">{settings.hapticsEnabled ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  onClick={() =>
                    onChange({ ...settings, slowMoFinishers: !settings.slowMoFinishers })
                  }
                  className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer flex items-center justify-between ${
                    settings.slowMoFinishers
                      ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                      : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                  }`}
                >
                  <span>Slow-Mo Finishers</span>
                  <span className="font-semibold">{settings.slowMoFinishers ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  onClick={() =>
                    onChange({ ...settings, quickComboAssist: !settings.quickComboAssist })
                  }
                  className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer flex items-center justify-between ${
                    settings.quickComboAssist
                      ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                      : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                  }`}
                >
                  <span>Quick-Combo Hold</span>
                  <span className="font-semibold">{settings.quickComboAssist ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  onClick={() =>
                    onChange({ ...settings, showCombatFeedback: !settings.showCombatFeedback })
                  }
                  className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer flex items-center justify-between ${
                    settings.showCombatFeedback
                      ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                      : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                  }`}
                >
                  <span>Timing Feedback</span>
                  <span className="font-semibold">{settings.showCombatFeedback ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  onClick={() =>
                    onChange({ ...settings, cinematicFinishers: !settings.cinematicFinishers })
                  }
                  className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer flex items-center justify-between ${
                    settings.cinematicFinishers
                      ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                      : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                  }`}
                >
                  <span>Cinematic Finishers</span>
                  <span className="font-semibold">{settings.cinematicFinishers ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  onClick={() =>
                    onChange({ ...settings, showDamageNumbers: !settings.showDamageNumbers })
                  }
                  className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer flex items-center justify-between ${
                    settings.showDamageNumbers
                      ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                      : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                  }`}
                >
                  <span>Damage Numbers</span>
                  <span className="font-semibold">{settings.showDamageNumbers ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  onClick={() =>
                    onChange({
                      ...settings,
                      simplifiedCombatAssist: !settings.simplifiedCombatAssist,
                    })
                  }
                  className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer flex items-center justify-between ${
                    settings.simplifiedCombatAssist
                      ? 'bg-[#132624] border-[#5EEAD4]/60 text-[#99F6E4]'
                      : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                  }`}
                >
                  <span>Combat Assist</span>
                  <span className="font-semibold">
                    {settings.simplifiedCombatAssist ? 'ON' : 'OFF'}
                  </span>
                </button>
                <button
                  onClick={() =>
                    onChange({
                      ...settings,
                      touchTimingOverlay: !(settings.touchTimingOverlay ?? false),
                    })
                  }
                  className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer flex items-center justify-between ${
                    settings.touchTimingOverlay
                      ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                      : 'bg-[#161A25] border-white/10 text-[#9E9785]'
                  }`}
                >
                  <span>Touch Timing Overlay</span>
                  <span className="font-semibold">
                    {settings.touchTimingOverlay ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>
            </>
          )}

          {tab === 'audio' && (
            <div className="space-y-4">
              <div className="rounded-md bg-[#131824] border border-white/10 p-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#D4A359]">
                    Spatial 3D Stereo Soundscape
                  </div>
                  <div className="text-[11px] text-[#8E897B]">
                    Directional combat impacts, dragon roars, wingbeats &amp; kingdom ambience
                  </div>
                </div>
                <button
                  onClick={() =>
                    onChange({ ...settings, spatialAudio: !(settings.spatialAudio ?? true) })
                  }
                  className={`px-3.5 py-1.5 rounded text-xs font-semibold border cursor-pointer shrink-0 ${
                    settings.spatialAudio ?? true
                      ? 'bg-[#132624] border-[#5EEAD4]/60 text-[#99F6E4]'
                      : 'bg-[#161A25] border-white/12 text-[#A8A18F]'
                  }`}
                >
                  {settings.spatialAudio ?? true ? 'Spatial ON' : 'Mono / Flat'}
                </button>
              </div>

              <div className="rounded-md bg-[#131824] border border-white/10 p-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#D4A359]">
                    Relic Codex Audio Lore Narration
                  </div>
                  <div className="text-[11px] text-[#8E897B]">
                    Optional spoken historical narration when inspecting restored 3D artifacts
                  </div>
                </div>
                <button
                  onClick={() =>
                    onChange({
                      ...settings,
                      relicAudioNarration: !(settings.relicAudioNarration ?? true),
                    })
                  }
                  className={`px-3.5 py-1.5 rounded text-xs font-semibold border cursor-pointer shrink-0 ${
                    settings.relicAudioNarration ?? true
                      ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                      : 'bg-[#161A25] border-white/12 text-[#A8A18F]'
                  }`}
                >
                  {settings.relicAudioNarration ?? true ? 'Narration ON' : 'Muted'}
                </button>
              </div>

              {(
                [
                  ['masterVolume', 'Master Volume', settings.masterVolume],
                  ['musicVolume', 'Orchestral Music', settings.musicVolume],
                  ['sfxVolume', 'World, Dragon & Footstep SFX', settings.sfxVolume],
                  ['combatVolume', 'Combat Steel & Spell Impact Volume', settings.combatVolume ?? 0.85],
                  ['uiVolume', 'Interface & Festival Chimes Volume', settings.uiVolume ?? 0.75],
                  ['dialogueVolume', 'Dialogue & Storytelling', settings.dialogueVolume ?? 0.85],
                  ['ambientVolume', 'Kingdom Ambience (Wind, Water, Lava)', settings.ambientVolume ?? 0.55],
                ] as const
              ).map(([key, label, value]) => (
                <div key={key}>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>{label}</span>
                    <span className="font-mono-num">{Math.round(value * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={value}
                    onChange={(e) => onChange({ ...settings, [key]: Number(e.target.value) })}
                    className="w-full accent-[#D4A359]"
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'interface' && (
            <div className="space-y-4">
              {/* Camera, World Time & Weather */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[#A8A18F] mb-1">Camera Perspective</label>
                  <select
                    value={settings.cameraMode}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        cameraMode: e.target.value as GameSettings['cameraMode'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2.5 py-2 text-xs text-[#F4EFE4]"
                  >
                    <option value="third_person">Third-Person</option>
                    <option value="first_person">First-Person</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A8A18F] mb-1">Time of Day</label>
                  <select
                    value={settings.timeOfDayMode}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        timeOfDayMode: e.target.value as GameSettings['timeOfDayMode'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2.5 py-2 text-xs text-[#F4EFE4]"
                  >
                    <option value="dynamic">Dynamic Cycle</option>
                    <option value="dawn">Dawn</option>
                    <option value="day">Midday</option>
                    <option value="dusk">Dusk</option>
                    <option value="night">Night &amp; Auroras</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A8A18F] mb-1">Weather</label>
                  <select
                    value={settings.weatherMode}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        weatherMode: e.target.value as 'auto' | WeatherType,
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2.5 py-2 text-xs text-[#F4EFE4]"
                  >
                    <option value="auto">Biome Auto</option>
                    <option value="clear">Clear Skies</option>
                    <option value="rain">Rain</option>
                    <option value="snow">Snowfall</option>
                    <option value="ash">Volcanic Ash</option>
                    <option value="spores">Forest Spores</option>
                  </select>
                </div>
              </div>

              {/* HUD Scaling & Minimap */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10">
                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>HUD Scale</span>
                    <span className="font-mono-num">
                      {Math.round((settings.hudScale ?? 1.0) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.85}
                    max={1.2}
                    step={0.05}
                    value={settings.hudScale ?? 1.0}
                    onChange={(e) => onChange({ ...settings, hudScale: Number(e.target.value) })}
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A8A18F] mb-1">Mini-Map Size</label>
                  <select
                    value={settings.minimapSize ?? 'medium'}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        minimapSize: e.target.value as GameSettings['minimapSize'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2.5 py-2 text-xs text-[#F4EFE4]"
                  >
                    <option value="small">Compact</option>
                    <option value="medium">Standard</option>
                    <option value="large">Large</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A8A18F] mb-1">Mini-Map &amp; HUD</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={() => onChange({ ...settings, showMinimap: !settings.showMinimap })}
                      className={`rounded px-2 py-2 text-[11px] font-semibold border cursor-pointer ${
                        settings.showMinimap
                          ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                          : 'bg-[#161A25] border-white/12 text-[#A8A18F]'
                      }`}
                    >
                      Map {settings.showMinimap ? 'ON' : 'OFF'}
                    </button>
                    <button
                      onClick={() => onChange({ ...settings, minimalHud: !settings.minimalHud })}
                      className={`rounded px-2 py-2 text-[11px] font-semibold border cursor-pointer ${
                        settings.minimalHud
                          ? 'bg-[#262016] border-[#D4A359]/60 text-[#F5D69B]'
                          : 'bg-[#161A25] border-white/12 text-[#A8A18F]'
                      }`}
                    >
                      {settings.minimalHud ? 'Minimal' : 'Full'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Accessibility: Text, Subtitles, Colorblind, Motion & Effects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/10">
                <div>
                  <label className="block text-xs text-[#A8A18F] mb-1">
                    Colorblind &amp; High-Contrast Filter
                  </label>
                  <select
                    value={settings.colorblindMode ?? 'none'}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        colorblindMode: e.target.value as ColorblindMode,
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2.5 py-2 text-xs text-[#F4EFE4]"
                  >
                    <option value="none">Standard Palette</option>
                    <option value="high_contrast">High Contrast</option>
                    <option value="protanopia">Protanopia Friendly</option>
                    <option value="deuteranopia">Deuteranopia Friendly</option>
                    <option value="tritanopia">Tritanopia Friendly</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A8A18F] mb-1">UI Text Size</label>
                  <select
                    value={settings.textSize}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        textSize: e.target.value as GameSettings['textSize'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2.5 py-2 text-xs text-[#F4EFE4]"
                  >
                    <option value="normal">Normal Size</option>
                    <option value="large">Large Readable</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A8A18F] mb-1">Subtitle Size</label>
                  <select
                    value={settings.subtitleSize ?? 'normal'}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        subtitleSize: e.target.value as GameSettings['subtitleSize'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2.5 py-2 text-xs text-[#F4EFE4]"
                  >
                    <option value="normal">Standard</option>
                    <option value="large">Large</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#A8A18F] mb-1">Subtitle Backdrop</label>
                  <select
                    value={settings.subtitleBg ?? 'solid'}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        subtitleBg: e.target.value as GameSettings['subtitleBg'],
                      })
                    }
                    className="w-full rounded bg-[#161A25] border border-white/12 px-2.5 py-2 text-xs text-[#F4EFE4]"
                  >
                    <option value="none">No Box</option>
                    <option value="translucent">Translucent</option>
                    <option value="solid">Solid Contrast</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Camera Shake</span>
                    <span className="font-mono-num">
                      {Math.round((settings.cameraShake ?? 0.75) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={settings.cameraShake ?? 0.75}
                    onChange={(e) =>
                      onChange({ ...settings, cameraShake: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <button
                  onClick={() =>
                    onChange({
                      ...settings,
                      reducedMotion: !settings.reducedMotion,
                      cameraShake: !settings.reducedMotion ? 0 : settings.cameraShake,
                      motionBlur: !settings.reducedMotion ? false : settings.motionBlur,
                    })
                  }
                  className={`px-3 py-2 rounded text-xs font-semibold border cursor-pointer ${
                    settings.reducedMotion
                      ? 'bg-[#132624] border-[#5EEAD4]/60 text-[#99F6E4]'
                      : 'bg-[#161A25] border-white/12 text-[#A8A18F]'
                  }`}
                >
                  {settings.reducedMotion ? 'Reduced Motion: ON' : 'Reduced Motion: OFF'}
                </button>

                <button
                  onClick={() =>
                    onChange({
                      ...settings,
                      reducedEffects: !settings.reducedEffects,
                    })
                  }
                  className={`px-3 py-2 rounded text-xs font-semibold border cursor-pointer ${
                    settings.reducedEffects
                      ? 'bg-[#132624] border-[#5EEAD4]/60 text-[#99F6E4]'
                      : 'bg-[#161A25] border-white/12 text-[#A8A18F]'
                  }`}
                >
                  {settings.reducedEffects ? 'Reduced Effects: ON' : 'Reduced Effects: OFF'}
                </button>
              </div>

              {/* Expansion XIII: Fine-Grained Accessibility & Comfort */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/10">
                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Subtitle Box Opacity</span>
                    <span className="font-mono-num">
                      {Math.round((settings.subtitleBgOpacity ?? 0.9) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={0.95}
                    step={0.05}
                    value={settings.subtitleBgOpacity ?? 0.9}
                    onChange={(e) =>
                      onChange({ ...settings, subtitleBgOpacity: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1.5 text-xs text-[#DFD8C8]">
                    <span>Visual Effect Intensity</span>
                    <span className="font-mono-num">
                      {Math.round((settings.effectIntensity ?? 1.0) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.3}
                    max={1.0}
                    step={0.05}
                    value={settings.effectIntensity ?? 1.0}
                    onChange={(e) =>
                      onChange({ ...settings, effectIntensity: Number(e.target.value) })
                    }
                    className="w-full accent-[#D4A359]"
                  />
                </div>

                <button
                  onClick={() =>
                    onChange({
                      ...settings,
                      showSpeakerNames: !(settings.showSpeakerNames ?? true),
                    })
                  }
                  className={`px-3 py-2 rounded text-xs font-semibold border cursor-pointer ${
                    settings.showSpeakerNames ?? true
                      ? 'bg-[#132624] border-[#5EEAD4]/60 text-[#99F6E4]'
                      : 'bg-[#161A25] border-white/12 text-[#A8A18F]'
                  }`}
                >
                  Speaker Names: {settings.showSpeakerNames ?? true ? 'ON' : 'OFF'}
                </button>

                <button
                  onClick={() =>
                    onChange({
                      ...settings,
                      showHazardIndicators: !(settings.showHazardIndicators ?? true),
                    })
                  }
                  className={`px-3 py-2 rounded text-xs font-semibold border cursor-pointer ${
                    settings.showHazardIndicators ?? true
                      ? 'bg-[#132624] border-[#5EEAD4]/60 text-[#99F6E4]'
                      : 'bg-[#161A25] border-white/12 text-[#A8A18F]'
                  }`}
                >
                  Combat Hazard Indicators: {settings.showHazardIndicators ?? true ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          )}

          {tab === 'storage' && (
            <div className="space-y-4">
              {/* Storage Diagnostics Card */}
              <div className="rounded-md bg-[#131824] border border-white/12 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-[#D4A359] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#5EEAD4]" />
                    Save Integrity &amp; Device Storage
                  </div>
                  <span className="text-[11px] font-mono-num text-[#5EEAD4]">
                    {diag?.backupProtected ? 'Backup Verified' : 'Auto-Backup Ready'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="rounded bg-[#0E1119] border border-white/8 p-2.5">
                    <div className="text-[10px] text-[#9E9785]">Chronicle Slots</div>
                    <div className="font-mono-num text-sm font-bold text-[#F4EFE4] mt-0.5">
                      {diag ? diag.slotCount : '—'}
                    </div>
                  </div>
                  <div className="rounded bg-[#0E1119] border border-white/8 p-2.5">
                    <div className="text-[10px] text-[#9E9785]">Save Data</div>
                    <div className="font-mono-num text-sm font-bold text-[#F4EFE4] mt-0.5">
                      {diag ? `${(diag.saveBytes / 1024).toFixed(1)} KB` : '—'}
                    </div>
                  </div>
                  <div className="rounded bg-[#0E1119] border border-white/8 p-2.5">
                    <div className="text-[10px] text-[#9E9785]">Auto-Backup</div>
                    <div className="font-mono-num text-sm font-bold text-[#5EEAD4] mt-0.5">
                      {diag ? `${(diag.backupBytes / 1024).toFixed(1)} KB` : '—'}
                    </div>
                  </div>
                  <div className="rounded bg-[#0E1119] border border-white/8 p-2.5">
                    <div className="text-[10px] text-[#9E9785]">Device Quota</div>
                    <div className="font-mono-num text-sm font-bold text-[#F4EFE4] mt-0.5">
                      {diag?.quotaMb !== null && diag?.usageMb !== null
                        ? `${diag?.usageMb} / ${diag?.quotaMb} MB`
                        : 'Local OK'}
                    </div>
                  </div>
                </div>

                {diag?.lowStorageWarning && (
                  <div className="rounded bg-[#2A1414] border border-[#EF4444]/55 px-3 py-2 flex items-center gap-2 text-xs text-[#FECACA]">
                    <AlertTriangle className="w-4 h-4 text-[#F87171] shrink-0" />
                    <span>
                      Low device storage detected. Export a backup JSON to protect your chronicles.
                    </span>
                  </div>
                )}
              </div>

              {/* Backup / Restore / Export / Import Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  onClick={handleRestoreBackup}
                  className="px-3 py-2.5 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/12 text-xs font-semibold text-[#F4EFE4] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#5EEAD4]" />
                  Restore Auto-Backup
                </button>
                <button
                  onClick={handleExportBackup}
                  className="px-3 py-2.5 rounded bg-[#161A25] hover:bg-[#22283A] border border-[#D4A359]/45 text-xs font-semibold text-[#F5D69B] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export Backup JSON
                </button>
                <button
                  onClick={() => setImportOpen((v) => !v)}
                  className="px-3 py-2.5 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/12 text-xs font-semibold text-[#F4EFE4] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-[#D4A359]" />
                  Import Backup JSON
                </button>
              </div>

              {importOpen && (
                <div className="rounded-md bg-[#121622] border border-white/12 p-3 space-y-2">
                  <label className="block text-xs text-[#DFD8C8]">
                    Paste Verified Eldoria Backup JSON
                  </label>
                  <textarea
                    rows={4}
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    placeholder='{"version":5,"checksum":"...","slots":{...}}'
                    className="w-full rounded bg-[#0B0E16] border border-white/12 p-2 text-xs font-mono-num text-[#E6E0D3]"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setImportOpen(false)}
                      className="px-3 py-1.5 rounded bg-[#181D2B] text-xs text-[#A8A18F] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleImportBackup}
                      className="px-3.5 py-1.5 rounded bg-[#D4A359] text-[#0B0D12] text-xs font-bold cursor-pointer"
                    >
                      Verify &amp; Import
                    </button>
                  </div>
                </div>
              )}

              {storageMsg && (
                <div
                  className={`rounded px-3 py-2 text-xs flex items-center gap-2 border ${
                    storageMsg.kind === 'ok'
                      ? 'bg-[#102621] border-[#5EEAD4]/45 text-[#99F6E4]'
                      : 'bg-[#2A1516] border-[#EF4444]/45 text-[#FECACA]'
                  }`}
                >
                  {storageMsg.kind === 'ok' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{storageMsg.text}</span>
                </div>
              )}

              <div className="rounded-md bg-[#131824] border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#F4EFE4]">
                    Offline Android / Home Screen App
                  </div>
                  <div className="text-[11px] text-[#9E9785]">
                    Install Gleeful Ashes for fullscreen play and cached offline access
                  </div>
                </div>
                <PWAInstallButton compact />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-5 py-3 border-t border-white/10 bg-[#111520] flex flex-wrap items-center justify-between gap-3">
          <PWAInstallButton compact />
          <button
            onClick={onClose}
            className="ml-auto px-5 py-2 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-sm cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export const CreditsModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/85">
    <div className="w-full max-w-lg rounded-md bg-[#0E1119] border border-[#D4A359]/35 p-8 text-center">
      <p className="text-xs tracking-[0.22em] text-[#D4A359]">Presented By</p>
      <h2 className="font-display text-2xl font-bold text-[#F5EFE2] mt-1">
        Gleeful Studios
      </h2>

      <div className="my-6 py-5 border-y border-white/10 space-y-4">
        <div>
          <div className="text-xs text-[#9E9785]">Original Fantasy Novel &amp; Creator</div>
          <div className="font-display text-lg text-[#F4EFE4] mt-0.5">Jacky Gleeful</div>
        </div>
        <div>
          <div className="text-xs text-[#9E9785]">Title</div>
          <div className="text-sm text-[#DFD8C8] mt-0.5">
            Gleeful Ashes: The Last Flame of Eldoria
          </div>
        </div>
        <div>
          <div className="text-xs text-[#9E9785]">Principal Characters</div>
          <div className="text-xs text-[#B6B0A0] mt-1 leading-relaxed">
            Jacky Gleeful · Zevurika Valerienne · Fermix · King Vaelthar · Seraphina Vey ·
            Lord Theron Valerienne · Kael Draven · Eryndor · Gorthak
          </div>
        </div>
      </div>

      <p className="font-display text-sm text-[#D4A359]">
        Five Kingdoms. Five Flames. One Destiny.
      </p>

      <button
        onClick={onClose}
        className="mt-6 px-6 py-2.5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-sm cursor-pointer"
      >
        Close
      </button>
    </div>
  </div>
);

interface NewGamePlusModalProps {
  nextCycle: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export const NewGamePlusModal: React.FC<NewGamePlusModalProps> = ({
  nextCycle,
  onConfirm,
  onCancel,
}) => (
  <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/85">
    <div className="w-full max-w-lg rounded-md bg-[#0E1119] border border-[#D4A359]/45 p-6 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#C084FC] font-semibold flex items-center gap-1.5">
            <Crown className="w-3.5 h-3.5 text-[#F5B942]" />
            The Eternal Legacy · Cycle NG+{nextCycle}
          </p>
          <h2 className="font-display text-2xl font-bold text-[#F5EFE2] mt-1">
            Begin New Game Plus?
          </h2>
        </div>
        <button onClick={onCancel} className="p-1.5 text-[#A8A18F] hover:text-white cursor-pointer">
          <X className="w-5 h-5" />
        </button>
      </div>

      <p className="text-xs sm:text-sm text-[#D2CCC0] leading-relaxed">
        Relive the full 29-chapter saga of Eldoria with heightened enemy strength and richer rewards
        while carrying forward your hard-won legacy. Your original completed chronicle will be safely
        preserved in your save archive.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3.5 rounded bg-[#131F22] border border-[#5CC9B3]/35 space-y-1">
          <div className="font-semibold text-[#5CC9B3] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Carried Over
          </div>
          <ul className="text-[#C8C2B4] space-y-0.5 list-disc list-inside">
            <li>Bonded Elder Dragons &amp; Mastery</li>
            <li>Forged Gear, Upgrades (+1..+5) &amp; Cosmetics</li>
            <li>Level, Skills, Gold &amp; Aether Shards</li>
            <li>Recipes, Titles, Achievements &amp; Records</li>
          </ul>
        </div>
        <div className="p-3.5 rounded bg-[#181522] border border-[#C084FC]/30 space-y-1">
          <div className="font-semibold text-[#E9D5FF] flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[#F5B942]" /> Fresh NG+{nextCycle} Challenge
          </div>
          <ul className="text-[#C8C2B4] space-y-0.5 list-disc list-inside">
            <li>Story Chapters, Flames &amp; Sanctuaries reset</li>
            <li>Stronger enemies &amp; Legendary World Bosses</li>
            <li>Bonus Eternal Legacy Title &amp; Achievement</li>
            <li>Original completed save archived safely</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-white/10">
        <button
          onClick={onCancel}
          className="px-4 py-2 rounded bg-[#161A25] hover:bg-[#22283A] border border-white/12 text-xs font-medium text-[#DFD8C8] cursor-pointer"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs sm:text-sm cursor-pointer"
        >
          <Crown className="w-4 h-4" />
          Start New Game Plus (NG+{nextCycle})
        </button>
      </div>
    </div>
  </div>
);

interface EpilogueScreenProps {
  endingChoice: 'covenant_restored' | 'last_flame_sacrifice' | null;
  onContinueExploring: () => void;
  onOpenNgPlus?: () => void;
  onReturnMenu: () => void;
}

export const EpilogueScreen: React.FC<EpilogueScreenProps> = ({
  endingChoice,
  onContinueExploring,
  onOpenNgPlus,
  onReturnMenu,
}) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0B0D12] flex flex-col justify-end p-6 sm:p-12">
      {!imgErr ? (
        <img
          src={EPILOGUE_ART}
          alt="Sunrise over the restored kingdoms of Eldoria with Fermix ascending"
          referrerPolicy="no-referrer"
          onError={() => setImgErr(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b1f16] to-[#0b0d12]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/65 to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto text-center pb-4">
        <p className="text-xs tracking-[0.22em] text-[#D4A359] mb-2">
          Epilogue · Ashes and Dawn
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#F5EFE2]">
          The Last Flame of Eldoria
        </h1>

        <p className="mt-5 text-sm sm:text-base text-[#E2DCD0] leading-relaxed">
          {endingChoice === 'last_flame_sacrifice'
            ? 'When Aetherion released the Last Flame into the twilight sky, Vaelthar’s iron siphon shattered into harmless embers. Zevurika caught Jacky as the covenant fire mended what fear had broken—proving that the flames were never meant to be mastered, only freely given. Above Aurevian’s white stone, Fermix’s golden eyes shone like dawn as the five kingdoms breathed freely once more.'
            : 'Standing shoulder to shoulder before the broken throne, Jacky Gleeful and Zevurika Valerienne returned all Five Flames to the realms that birthed them. Vaelthar knelt in the silent ash of his fallen crown while Gorthak’s northern banners and Silverwyn’s lanterns lit the valley below. With a single resonant roar, Fermix ascended into the morning gold—guardian of an unbroken Covenant.'}
        </p>

        <p className="mt-4 font-display text-sm text-[#D4A359]">
          Five Kingdoms. Five Flames. One Destiny.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onContinueExploring}
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-sm cursor-pointer"
          >
            <Flame className="w-4 h-4" />
            Continue Exploring Eldoria
          </button>
          {onOpenNgPlus && (
            <button
              onClick={onOpenNgPlus}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#21182E] hover:bg-[#2F2142] border border-[#C084FC]/55 text-sm font-semibold text-[#E9D5FF] cursor-pointer"
            >
              <Crown className="w-4 h-4 text-[#F5B942]" />
              Begin New Game Plus
            </button>
          )}
          <button
            onClick={onReturnMenu}
            className="px-6 py-3 rounded bg-[#151924] hover:bg-[#22283A] border border-white/15 text-sm text-[#F4EFE4] cursor-pointer"
          >
            Return to Title Screen
          </button>
        </div>
      </div>
    </div>
  );
};
