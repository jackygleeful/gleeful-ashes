import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Camera,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Focus,
  Frame,
  Image as ImageIcon,
  RotateCcw,
  Sliders,
  Sparkles,
  Star,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { PHOTO_CHALLENGES } from '../game/eternalWorldData';
import {
  EXPANSION_XIV_PHOTO_CHALLENGES,
  PHOTO_ALBUM_CATEGORIES,
  PHOTO_LIGHTING_PRESETS,
} from '../game/infiniteLegendsData';
import { PHOTO_SCENE_TEMPLATES } from '../game/eternalCrownData';
import {
  KingdomId,
  PhotoAlbumCategory,
  PhotoAlbumEntry,
  PhotoAtmosphereId,
  PhotoCameraPathId,
  PhotoFilterId,
  PhotoFramingGuideId,
  PhotoLightingPresetId,
  PhotoPoseId,
  PhotoSavedPreset,
  PhotoSceneTemplateId,
  PlayerProgress,
} from '../game/types';

const ALL_PHOTO_CHALLENGES = [...PHOTO_CHALLENGES, ...EXPANSION_XIV_PHOTO_CHALLENGES];

const ALL_LIGHTING_PRESETS: Array<{
  id: PhotoLightingPresetId;
  label: string;
  exposure: number;
  contrast: number;
  warmth: number;
}> = [
  ...PHOTO_LIGHTING_PRESETS,
  { id: 'ancient_vault', label: 'Ancient Vault', exposure: 1.08, contrast: 1.18, warmth: 0.48 },
  { id: 'royal_twilight', label: 'Royal Twilight', exposure: 0.96, contrast: 1.15, warmth: 0.25 },
  { id: 'arena_spotlight', label: 'Arena Spotlight', exposure: 1.22, contrast: 1.28, warmth: 0.15 },
];

const ALL_ALBUM_CATEGORIES: Array<{ id: PhotoAlbumCategory; label: string }> = [
  ...PHOTO_ALBUM_CATEGORIES,
  { id: 'raids', label: 'Raids & Sieges' },
  { id: 'festivals', label: 'Festivals' },
  { id: 'expeditions', label: 'Expeditions' },
];

const FRAMING_GUIDES: Array<{ id: PhotoFramingGuideId; label: string }> = [
  { id: 'none', label: 'No Guide' },
  { id: 'thirds', label: 'Rule of Thirds' },
  { id: 'golden', label: 'Golden Ratio' },
  { id: 'letterbox', label: '2.39:1 Letterbox' },
];

export const PHOTO_FILTER_STYLES: Record<PhotoFilterId, { label: string; cssFilter: string }> = {
  none: { label: 'Natural', cssFilter: 'none' },
  golden_hour: { label: 'Golden Hour', cssFilter: 'sepia(0.26) saturate(1.28) brightness(1.06) contrast(1.05)' },
  moonlit: { label: 'Moonlit', cssFilter: 'hue-rotate(192deg) saturate(0.85) brightness(0.95) contrast(1.12)' },
  ember: { label: 'Drakemoor Ember', cssFilter: 'sepia(0.35) hue-rotate(-18deg) saturate(1.42) contrast(1.14)' },
  parchment: { label: 'Chronicle', cssFilter: 'sepia(0.52) contrast(0.96) brightness(1.03)' },
  dramatic: { label: 'Cinematic', cssFilter: 'contrast(1.26) saturate(1.12) brightness(0.94)' },
  aurora: { label: 'Northern Aurora', cssFilter: 'hue-rotate(145deg) saturate(1.22) contrast(1.08) brightness(1.02)' },
  sepia_legend: { label: 'Ancient Folio', cssFilter: 'sepia(0.75) contrast(1.1) brightness(0.96)' },
  emerald_mist: { label: 'Silverwyn Mist', cssFilter: 'hue-rotate(75deg) saturate(1.1) brightness(1.03)' },
  ash_noir: { label: 'Ashen Noir', cssFilter: 'grayscale(0.85) contrast(1.32) brightness(0.92)' },
  five_flames: { label: 'Five Flames', cssFilter: 'saturate(1.38) contrast(1.14) brightness(1.06) sepia(0.18)' },
  celestial_dawn: { label: 'Celestial Dawn', cssFilter: 'hue-rotate(-10deg) saturate(1.25) brightness(1.1) contrast(1.08)' },
  covenant_gold: { label: 'Covenant Gold', cssFilter: 'sepia(0.38) saturate(1.45) contrast(1.12) brightness(1.05)' },
  volcanic_hdr: { label: 'Volcanic HDR', cssFilter: 'contrast(1.35) saturate(1.48) hue-rotate(-14deg) brightness(0.97)' },
};

const POSES: { id: PhotoPoseId; label: string }[] = [
  { id: 'idle', label: 'Heroic Stance' },
  { id: 'blade_ready', label: 'Blade Guard' },
  { id: 'salute', label: 'Covenant Salute' },
  { id: 'dragon_bond', label: 'Dragon Bond' },
  { id: 'sky_gaze', label: 'Sky Gaze' },
  { id: 'victory_stance', label: 'Victory' },
  { id: 'ascended_flame', label: 'Ascended Flame' },
  { id: 'twin_dragon_bond', label: 'Twin Dragon Bond' },
  { id: 'campfire_rest', label: 'Campfire Rest' },
  { id: 'companion_group', label: 'Companion Group' },
  { id: 'fermix_nuzzle', label: 'Fermix Nuzzle' },
  { id: 'raid_victory', label: 'Raid Victory' },
  { id: 'flight_salute', label: 'Flight Salute' },
  { id: 'relic_inspection', label: 'Relic Study' },
  { id: 'crown_salute', label: 'Crown Salute' },
  { id: 'ancient_scholar', label: 'Ancient Scholar' },
  { id: 'dragon_guardian_stance', label: 'Dragon Guardian' },
  { id: 'arena_champion', label: 'Arena Champion' },
];

const CAMERA_PATHS: { id: PhotoCameraPathId; label: string }[] = [
  { id: 'none', label: 'Static Frame' },
  { id: 'orbit_slow', label: 'Slow Hero Orbit' },
  { id: 'hero_dolly', label: 'Hero Dolly Zoom' },
  { id: 'sky_sweep', label: 'Sky Horizon Sweep' },
  { id: 'crown_pan', label: 'Crown Monument Pan' },
  { id: 'epic_pullback', label: 'Epic Pullback' },
];

const ATMOSPHERES: { id: PhotoAtmosphereId; label: string }[] = [
  { id: 'none', label: 'Clear' },
  { id: 'mist', label: 'Valley Mist' },
  { id: 'leaves', label: 'Drifting Leaves' },
  { id: 'embers', label: 'Warm Embers' },
  { id: 'snow', label: 'Alpine Snow' },
  { id: 'aether_sparks', label: 'Aether Sparks' },
  { id: 'golden_dust', label: 'Golden Dust' },
  { id: 'starfall', label: 'Starfall Motes' },
];

export interface PhotoCameraState {
  yaw: number;
  pitch: number;
  distance: number;
  fov: number;
  panX: number;
  panY: number;
  focusTarget: 'jacky' | 'fermix' | 'group';
  vignette: boolean;
  pose: PhotoPoseId;
  filter: PhotoFilterId;
  exposure?: number;
  contrast?: number;
  dofBlur?: number;
  warmth?: number;
  hideNpcs?: boolean;
  atmosphere?: PhotoAtmosphereId;
  lightingPreset?: PhotoLightingPresetId;
  cameraPath?: PhotoCameraPathId;
  framingGuide?: PhotoFramingGuideId;
  sceneTemplate?: PhotoSceneTemplateId;
}

interface PhotoModeOverlayProps {
  value: PhotoCameraState;
  progress?: PlayerProgress;
  currentKingdomId?: KingdomId;
  currentKingdomName?: string;
  nearbyWildlife?: { id: string; name: string } | null;
  onWildlifePhotographed?: (id: string, name: string) => void;
  onCompletePhotoChallenge?: (challengeId: string) => void;
  onSavePreset?: (preset: PhotoSavedPreset) => void;
  onSaveToAlbum?: (entry: PhotoAlbumEntry) => void;
  onToggleFavoritePhoto?: (entryId: string) => void;
  onChange: (next: PhotoCameraState) => void;
  onCaptureScreenshot: () => string | null;
  onClose: () => void;
}

type StudioTab = 'camera' | 'lighting' | 'challenges' | 'album';

export const PhotoModeOverlay: React.FC<PhotoModeOverlayProps> = ({
  value,
  progress,
  currentKingdomId = 'aurevian',
  currentKingdomName = 'Eldoria',
  nearbyWildlife,
  onWildlifePhotographed,
  onCompletePhotoChallenge,
  onSavePreset,
  onSaveToAlbum,
  onToggleFavoritePhoto,
  onChange,
  onCaptureScreenshot,
  onClose,
}) => {
  const [hideUi, setHideUi] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('camera');
  const [presetName, setPresetName] = useState('');
  const [captureNotice, setCaptureNotice] = useState<string | null>(null);
  const [selectedAlbumCategory, setSelectedAlbumCategory] = useState<PhotoAlbumCategory>('personal');
  const [albumCategoryFilter, setAlbumCategoryFilter] = useState<'All' | 'Favorites' | PhotoAlbumCategory>('All');

  const exposure = value.exposure ?? 1.05;
  const contrast = value.contrast ?? 1.0;
  const dofBlur = value.dofBlur ?? 0;
  const warmth = value.warmth ?? 0;
  const hideNpcs = value.hideNpcs ?? false;
  const atmosphere: PhotoAtmosphereId = value.atmosphere ?? 'none';
  const lightingPreset: PhotoLightingPresetId = value.lightingPreset ?? 'natural';
  const cameraPath: PhotoCameraPathId = value.cameraPath ?? 'none';
  const framingGuide: PhotoFramingGuideId = value.framingGuide ?? 'none';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.code === 'KeyH' && document.activeElement?.tagName !== 'INPUT') {
        setHideUi((h) => !h);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const buildCompositeCssFilter = () => {
    const base = PHOTO_FILTER_STYLES[value.filter]?.cssFilter ?? 'none';
    const parts: string[] = base === 'none' ? [] : [base];
    if (Math.abs(contrast - 1) > 0.02) parts.push(`contrast(${contrast.toFixed(2)})`);
    if (warmth > 0.02) parts.push(`sepia(${(warmth * 0.4).toFixed(2)})`);
    return parts.length > 0 ? parts.join(' ') : 'none';
  };

  const evaluatePhotoChallenges = () => {
    if (!onCompletePhotoChallenge || !progress) return;
    const completed = progress.completedPhotoChallenges ?? [];
    for (const ch of ALL_PHOTO_CHALLENGES) {
      if (completed.includes(ch.id)) continue;
      const poseMatch = !ch.requiredPose || ch.requiredPose === value.pose;
      const reqAtmo = 'requiredAtmosphere' in ch ? ch.requiredAtmosphere : undefined;
      const atmoMatch = !reqAtmo || reqAtmo === atmosphere;
      if (poseMatch && atmoMatch) {
        onCompletePhotoChallenge(ch.id);
      }
    }
  };

  const handleDownloadShot = (saveAlbumOnly = false) => {
    const rawDataUrl = onCaptureScreenshot();
    if (!rawDataUrl) {
      setCaptureNotice('Unable to capture frame right now.');
      return;
    }

    if (nearbyWildlife && onWildlifePhotographed) {
      onWildlifePhotographed(nearbyWildlife.id, nearbyWildlife.name);
    }
    evaluatePhotoChallenges();

    const filterCss = buildCompositeCssFilter();
    const finalize = (href: string) => {
      if (onSaveToAlbum) {
        onSaveToAlbum({
          id: `mem_${Date.now()}`,
          title: nearbyWildlife
            ? `${nearbyWildlife.name} · ${currentKingdomName}`
            : `${POSES.find((p) => p.id === value.pose)?.label ?? 'Memory'} · ${currentKingdomName}`,
          kingdom: currentKingdomId,
          capturedAt: new Date().toLocaleDateString(),
          filter: value.filter,
          pose: value.pose,
          atmosphere,
          album: selectedAlbumCategory,
          sceneTemplate: value.sceneTemplate,
        });
      }
      if (!saveAlbumOnly) {
        const a = document.createElement('a');
        a.href = href;
        a.download = `gleeful_ashes_${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
      setCaptureNotice(
        saveAlbumOnly
          ? 'Saved to Memories of Eldoria Album!'
          : nearbyWildlife
          ? `Wildlife Photo logged: ${nearbyWildlife.name}! Saved PNG & Album.`
          : 'Screenshot saved to device & Memories Album.'
      );
      window.setTimeout(() => setCaptureNotice(null), 3200);
    };

    if (filterCss === 'none' && !value.vignette) {
      finalize(rawDataUrl);
      return;
    }

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.filter = filterCss;
        ctx.drawImage(img, 0, 0);
        if (value.vignette) {
          ctx.filter = 'none';
          const grad = ctx.createRadialGradient(
            canvas.width * 0.5,
            canvas.height * 0.5,
            canvas.width * 0.25,
            canvas.width * 0.5,
            canvas.height * 0.5,
            canvas.width * 0.65
          );
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(1, 'rgba(6,8,14,0.58)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        finalize(canvas.toDataURL('image/png'));
      } else {
        finalize(rawDataUrl);
      }
    };
    img.onerror = () => finalize(rawDataUrl);
    img.src = rawDataUrl;
  };

  const resetCamera = () => {
    onChange({
      yaw: 0,
      pitch: 0.25,
      distance: 8.5,
      fov: 55,
      panX: 0,
      panY: 0,
      focusTarget: 'jacky',
      vignette: false,
      pose: 'idle',
      filter: 'none',
      exposure: 1.05,
      contrast: 1.0,
      dofBlur: 0,
      warmth: 0,
      hideNpcs: false,
      atmosphere: 'none',
    });
  };

  const handleSavePreset = () => {
    if (!onSavePreset) return;
    const trimmed = presetName.trim() || `Preset ${(progress?.savedPhotoPresets?.length ?? 0) + 1}`;
    onSavePreset({
      id: `preset_${Date.now()}`,
      name: trimmed,
      yaw: value.yaw,
      pitch: value.pitch,
      distance: value.distance,
      fov: value.fov,
      filter: value.filter,
      pose: value.pose,
      atmosphere,
      exposure,
      contrast,
      dofBlur,
    });
    setPresetName('');
    setCaptureNotice(`Saved favorite preset "${trimmed}"!`);
    window.setTimeout(() => setCaptureNotice(null), 2400);
  };

  const completedChallenges = progress?.completedPhotoChallenges ?? [];
  const savedPresets = progress?.savedPhotoPresets ?? [];
  const albumEntries = progress?.photoAlbum ?? [];

  return (
    <div className="fixed inset-0 z-30 pointer-events-none flex flex-col justify-between p-4 sm:p-5">
      {/* Subtle Depth-of-Field Edge Softness & Vignette Frame */}
      {(value.vignette || dofBlur > 0.05) && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background: value.vignette
              ? 'radial-gradient(circle at center, transparent 48%, rgba(6,8,14,0.62) 100%)'
              : 'none',
            boxShadow:
              dofBlur > 0.05
                ? `inset 0 0 ${Math.round(dofBlur * 90)}px rgba(10, 12, 20, ${(dofBlur * 0.48).toFixed(2)})`
                : 'none',
          }}
        />
      )}

      {/* Cinematic Framing Guides Overlay (Rule of Thirds, Golden Ratio, 2.39:1 Letterbox) */}
      {framingGuide === 'thirds' && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute left-1/3 top-0 bottom-0 w-px bg-amber-300/30" />
          <div className="absolute left-2/3 top-0 bottom-0 w-px bg-amber-300/30" />
          <div className="absolute top-1/3 left-0 right-0 h-px bg-amber-300/30" />
          <div className="absolute top-2/3 left-0 right-0 h-px bg-amber-300/30" />
        </div>
      )}
      {framingGuide === 'golden' && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute left-[38.2%] top-0 bottom-0 w-px bg-amber-400/35" />
          <div className="absolute left-[61.8%] top-0 bottom-0 w-px bg-amber-400/35" />
          <div className="absolute top-[38.2%] left-0 right-0 h-px bg-amber-400/35" />
          <div className="absolute top-[61.8%] left-0 right-0 h-px bg-amber-400/35" />
        </div>
      )}
      {framingGuide === 'letterbox' && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-0 right-0 h-[10vh] bg-black/85 border-b border-amber-400/20" />
          <div className="absolute bottom-0 left-0 right-0 h-[10vh] bg-black/85 border-t border-amber-400/20" />
        </div>
      )}

      {hideUi ? (
        <div className="fixed inset-0 z-30 pointer-events-none flex items-end justify-end p-5">
          <button
            onClick={() => setHideUi(false)}
            className="pointer-events-auto px-3.5 py-2 rounded bg-[#0E1119]/92 border border-[#D4A359]/45 text-xs font-semibold text-[#F5EFE2] flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#D4A359]" />
            Show Photo Controls (H)
          </button>
        </div>
      ) : (
        <>
          {/* Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <div className="pointer-events-auto px-4 py-2 rounded-md bg-[#0E1119]/92 border border-[#D4A359]/40 flex items-center gap-2.5">
              <Camera className="w-4 h-4 text-[#D4A359]" />
              <div>
                <div className="font-display text-sm font-bold text-[#F5EFE2]">
                  Memories of Eldoria — Photo Studio
                </div>
                <div className="text-[11px] text-[#9E9785]">
                  {nearbyWildlife ? (
                    <span className="text-[#5CC9B3] font-semibold">
                      Wildlife in Frame: {nearbyWildlife.name} — Capture to log!
                    </span>
                  ) : (
                    `${currentKingdomName} · ${completedChallenges.length}/${ALL_PHOTO_CHALLENGES.length} Challenges · ${albumEntries.length} Memories`
                  )}
                </div>
              </div>
            </div>

            <div className="pointer-events-auto flex flex-wrap items-center gap-2">
              <button
                onClick={() =>
                  onChange({
                    ...value,
                    focusTarget:
                      value.focusTarget === 'jacky'
                        ? 'fermix'
                        : value.focusTarget === 'fermix'
                        ? 'group'
                        : 'jacky',
                  })
                }
                className="px-3 py-2 rounded bg-[#0E1119]/92 hover:bg-[#191F2E] border border-[#D4A359]/40 text-xs text-[#F5E6C8] flex items-center gap-1.5 cursor-pointer"
              >
                <Focus className="w-3.5 h-3.5 text-[#D4A359]" />
                <span>
                  Focus:{' '}
                  {value.focusTarget === 'jacky'
                    ? 'Jacky'
                    : value.focusTarget === 'fermix'
                    ? 'Dragon'
                    : 'Group'}
                </span>
              </button>
              <button
                onClick={() => onChange({ ...value, hideNpcs: !hideNpcs })}
                className={`px-3 py-2 rounded border text-xs flex items-center gap-1.5 cursor-pointer ${
                  hideNpcs
                    ? 'bg-[#262016] border-[#D4A359] text-[#F5D69B]'
                    : 'bg-[#0E1119]/92 border-white/15 text-[#E8E2D4]'
                }`}
              >
                <Users className="w-3.5 h-3.5 text-[#D4A359]" />
                <span>NPCs: {hideNpcs ? 'Hidden' : 'Visible'}</span>
              </button>
              <button
                onClick={() => setHideUi(true)}
                className="px-3 py-2 rounded bg-[#0E1119]/92 hover:bg-[#191F2E] border border-white/15 text-xs text-[#E8E2D4] flex items-center gap-1.5 cursor-pointer"
              >
                <EyeOff className="w-3.5 h-3.5 text-[#D4A359]" />
                <span>Hide UI</span>
              </button>
              <button
                onClick={resetCamera}
                className="px-3 py-2 rounded bg-[#0E1119]/92 hover:bg-[#191F2E] border border-white/15 text-xs text-[#E8E2D4] flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#D4A359]" />
                <span>Reset</span>
              </button>
              <button
                onClick={onClose}
                className="px-3.5 py-2 rounded bg-[#1B171D]/94 hover:bg-[#2B1D24] border border-white/15 text-xs font-semibold text-[#F5EFE2] flex items-center gap-1.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Exit</span>
              </button>
            </div>
          </div>

          {/* Bottom Studio Dock */}
          <div className="relative z-10 flex flex-col items-center gap-2">
            {captureNotice && (
              <div className="pointer-events-auto px-4 py-1.5 rounded bg-[#0E1119]/95 border border-[#5CC9B3]/60 text-xs text-[#CCFBF1]">
                {captureNotice}
              </div>
            )}

            <div className="pointer-events-auto w-full max-w-5xl rounded-md bg-[#0E1119]/94 border border-[#D4A359]/35 p-3.5 space-y-3">
              {/* Studio Sub-tabs + Capture Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'camera', label: 'Camera & Poses', icon: Camera },
                      { id: 'lighting', label: 'Lighting & Atmospheres', icon: Sliders },
                      { id: 'challenges', label: `Challenges (${completedChallenges.length}/${ALL_PHOTO_CHALLENGES.length})`, icon: Trophy },
                      { id: 'album', label: `Presets & Album (${albumEntries.length})`, icon: ImageIcon },
                    ] as const
                  ).map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setStudioTab(t.id)}
                        className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                          studioTab === t.id
                            ? 'bg-[#262016] text-[#F5D69B] border border-[#D4A359]/60'
                            : 'bg-[#161A25] text-[#A8A18F] border border-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDownloadShot(true)}
                    className="px-3 py-1.5 rounded bg-[#182032] hover:bg-[#232e46] border border-[#38bdf8]/45 text-sky-200 font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>Save Memory</span>
                  </button>
                  <button
                    onClick={() => handleDownloadShot(false)}
                    className="px-3.5 py-1.5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{nearbyWildlife ? 'Snap Wildlife PNG' : 'Capture PNG'}</span>
                  </button>
                </div>
              </div>

              {studioTab === 'camera' && (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Orbit</span>
                        <span className="font-mono-num">{Math.round((value.yaw * 180) / Math.PI)}°</span>
                      </div>
                      <input
                        type="range"
                        min={-Math.PI}
                        max={Math.PI}
                        step={0.04}
                        value={value.yaw}
                        onChange={(e) => onChange({ ...value, yaw: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Pitch</span>
                        <span className="font-mono-num">{Math.round((value.pitch * 180) / Math.PI)}°</span>
                      </div>
                      <input
                        type="range"
                        min={-0.35}
                        max={1.05}
                        step={0.03}
                        value={value.pitch}
                        onChange={(e) => onChange({ ...value, pitch: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Distance</span>
                        <span className="font-mono-num">{value.distance.toFixed(1)}m</span>
                      </div>
                      <input
                        type="range"
                        min={3.5}
                        max={24}
                        step={0.5}
                        value={value.distance}
                        onChange={(e) => onChange({ ...value, distance: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Lens FOV</span>
                        <span className="font-mono-num">{value.fov}°</span>
                      </div>
                      <input
                        type="range"
                        min={32}
                        max={80}
                        step={1}
                        value={value.fov}
                        onChange={(e) => onChange({ ...value, fov: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Pan X</span>
                        <span className="font-mono-num">{value.panX.toFixed(1)}m</span>
                      </div>
                      <input
                        type="range"
                        min={-8}
                        max={8}
                        step={0.25}
                        value={value.panX}
                        onChange={(e) => onChange({ ...value, panX: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Pan Y</span>
                        <span className="font-mono-num">{value.panY.toFixed(1)}m</span>
                      </div>
                      <input
                        type="range"
                        min={-4}
                        max={6}
                        step={0.25}
                        value={value.panY}
                        onChange={(e) => onChange({ ...value, panY: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/8">
                    <span className="text-[11px] text-[#9E9785] mr-1">Pose:</span>
                    {POSES.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => onChange({ ...value, pose: p.id })}
                        className={`px-2 py-1 rounded text-[11px] font-medium border cursor-pointer whitespace-nowrap ${
                          value.pose === p.id
                            ? 'bg-[#D4A359] text-[#0B0D12] border-[#D4A359]'
                            : 'bg-[#161A25] text-[#C8C2B4] border-white/10 hover:text-white'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/8">
                    <span className="text-[11px] text-[#9E9785] mr-1">Cinematic Path:</span>
                    {CAMERA_PATHS.map((cp) => (
                      <button
                        key={cp.id}
                        onClick={() => onChange({ ...value, cameraPath: cp.id })}
                        className={`px-2 py-1 rounded text-[11px] font-medium border cursor-pointer whitespace-nowrap ${
                          cameraPath === cp.id
                            ? 'bg-sky-500/25 text-sky-100 border-sky-400'
                            : 'bg-[#161A25] text-[#C8C2B4] border-white/10 hover:text-white'
                        }`}
                      >
                        {cp.label}
                      </button>
                    ))}
                    <span className="text-[11px] text-[#9E9785] ml-2 mr-1 flex items-center gap-1">
                      <Frame className="w-3 h-3 text-[#D4A359]" /> Guide:
                    </span>
                    {FRAMING_GUIDES.map((fg) => (
                      <button
                        key={fg.id}
                        onClick={() => onChange({ ...value, framingGuide: fg.id })}
                        className={`px-2 py-1 rounded text-[11px] font-medium border cursor-pointer whitespace-nowrap ${
                          framingGuide === fg.id
                            ? 'bg-amber-500/25 text-amber-100 border-amber-400'
                            : 'bg-[#161A25] text-[#C8C2B4] border-white/10 hover:text-white'
                        }`}
                      >
                        {fg.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/8">
                    <span className="text-[11px] text-amber-300 font-semibold mr-1">Scene Templates:</span>
                    {PHOTO_SCENE_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.id}
                        onClick={() => {
                          const lp = ALL_LIGHTING_PRESETS.find((l) => l.id === tpl.lighting);
                          onChange({
                            ...value,
                            pose: tpl.pose,
                            filter: tpl.filter,
                            lightingPreset: tpl.lighting,
                            exposure: lp?.exposure ?? exposure,
                            contrast: lp?.contrast ?? contrast,
                            warmth: lp?.warmth ?? warmth,
                            atmosphere: tpl.atmosphere,
                            cameraPath: tpl.cameraPath,
                            framingGuide: tpl.framingGuide,
                            fov: tpl.fov,
                            sceneTemplate: tpl.id,
                          });
                        }}
                        className={`px-2 py-1 rounded text-[11px] font-medium border cursor-pointer whitespace-nowrap ${
                          value.sceneTemplate === tpl.id
                            ? 'bg-amber-500/25 text-amber-100 border-amber-400'
                            : 'bg-[#161A25] text-[#C8C2B4] border-white/10 hover:border-amber-400/50'
                        }`}
                        title={tpl.subtitle}
                      >
                        {tpl.name}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {studioTab === 'lighting' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Exposure</span>
                        <span className="font-mono-num">{exposure.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min={0.6}
                        max={1.75}
                        step={0.05}
                        value={exposure}
                        onChange={(e) => onChange({ ...value, exposure: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Contrast</span>
                        <span className="font-mono-num">{contrast.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min={0.75}
                        max={1.45}
                        step={0.05}
                        value={contrast}
                        onChange={(e) => onChange({ ...value, contrast: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Depth Focus Softness</span>
                        <span className="font-mono-num">{Math.round(dofBlur * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={dofBlur}
                        onChange={(e) => onChange({ ...value, dofBlur: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-[#DFD8C8] mb-1">
                        <span>Lighting Warmth</span>
                        <span className="font-mono-num">{Math.round(warmth * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={warmth}
                        onChange={(e) => onChange({ ...value, warmth: Number(e.target.value) })}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/8">
                    <span className="text-[11px] text-[#9E9785] mr-1">Lighting Preset:</span>
                    {ALL_LIGHTING_PRESETS.map((lp) => (
                      <button
                        key={lp.id}
                        onClick={() =>
                          onChange({
                            ...value,
                            lightingPreset: lp.id,
                            exposure: lp.exposure,
                            contrast: lp.contrast,
                            warmth: lp.warmth,
                          })
                        }
                        className={`px-2 py-1 rounded text-[11px] font-medium border cursor-pointer ${
                          lightingPreset === lp.id
                            ? 'bg-[#262016] text-[#F5D69B] border-[#D4A359]'
                            : 'bg-[#161A25] text-[#A8A18F] border-white/10 hover:text-white'
                        }`}
                      >
                        {lp.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/8">
                    <span className="text-[11px] text-[#9E9785] mr-1">Particle Atmosphere:</span>
                    {ATMOSPHERES.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => onChange({ ...value, atmosphere: a.id })}
                        className={`px-2.5 py-1 rounded text-[11px] font-medium border cursor-pointer ${
                          atmosphere === a.id
                            ? 'bg-[#262016] text-[#F5D69B] border-[#D4A359]'
                            : 'bg-[#161A25] text-[#A8A18F] border-white/10 hover:text-white'
                        }`}
                      >
                        {a.label}
                      </button>
                    ))}
                    <button
                      onClick={() => onChange({ ...value, vignette: !value.vignette })}
                      className={`ml-auto px-2.5 py-1 rounded text-[11px] border cursor-pointer ${
                        value.vignette
                          ? 'bg-[#262016] text-[#F5D69B] border-[#D4A359]'
                          : 'bg-[#161A25] text-[#A8A18F] border-white/10'
                      }`}
                    >
                      Vignette: {value.vignette ? 'On' : 'Off'}
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/8">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4A359] mr-0.5" />
                    {(Object.keys(PHOTO_FILTER_STYLES) as PhotoFilterId[]).map((fid) => (
                      <button
                        key={fid}
                        onClick={() => onChange({ ...value, filter: fid })}
                        className={`px-2 py-1 rounded text-[11px] font-medium border cursor-pointer whitespace-nowrap ${
                          value.filter === fid
                            ? 'bg-[#262016] text-[#F5D69B] border-[#D4A359]'
                            : 'bg-[#161A25] text-[#A8A18F] border-white/10 hover:text-white'
                        }`}
                      >
                        {PHOTO_FILTER_STYLES[fid].label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {studioTab === 'challenges' && (
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 max-h-44 overflow-y-auto">
                  {ALL_PHOTO_CHALLENGES.map((ch) => {
                    const done = completedChallenges.includes(ch.id);
                    return (
                      <div
                        key={ch.id}
                        className={`rounded border p-2.5 text-xs ${
                          done
                            ? 'border-emerald-500/40 bg-emerald-500/10'
                            : 'border-white/10 bg-[#141824]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#F5EFE2]">{ch.title}</span>
                          {done ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          ) : (
                            <span className="text-[10px] text-amber-300">
                              +{ch.rewardTokens} Tokens
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[11px] text-[#A8A18F]">{ch.prompt}</p>
                        {!done && (
                          <button
                            onClick={() =>
                              onChange({
                                ...value,
                                pose: ch.requiredPose ?? value.pose,
                                atmosphere: ('requiredAtmosphere' in ch ? ch.requiredAtmosphere : undefined) ?? atmosphere,
                              })
                            }
                            className="mt-1.5 text-[11px] font-semibold text-amber-300 hover:underline cursor-pointer"
                          >
                            Apply Suggested Pose & Atmosphere →
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {studioTab === 'album' && (
                <div className="grid gap-3 md:grid-cols-2 max-h-44 overflow-y-auto">
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-amber-200">
                      Favorite Camera Presets ({savedPresets.length})
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={presetName}
                        onChange={(e) => setPresetName(e.target.value)}
                        placeholder="Preset name (e.g. Dusk Portrait)"
                        className="flex-1 rounded border border-white/15 bg-[#141824] px-2.5 py-1 text-xs text-stone-100 outline-none focus:border-[#D4A359]"
                      />
                      <button
                        onClick={handleSavePreset}
                        className="rounded border border-[#D4A359]/60 bg-[#262016] px-3 py-1 text-xs font-semibold text-[#F5D69B] cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {savedPresets.length === 0 ? (
                        <span className="text-[11px] text-[#8E8878]">No saved presets yet.</span>
                      ) : (
                        savedPresets.map((pr) => (
                          <button
                            key={pr.id}
                            onClick={() =>
                              onChange({
                                ...value,
                                yaw: pr.yaw,
                                pitch: pr.pitch,
                                distance: pr.distance,
                                fov: pr.fov,
                                filter: pr.filter,
                                pose: pr.pose,
                                atmosphere: pr.atmosphere,
                                exposure: pr.exposure,
                                contrast: pr.contrast,
                                dofBlur: pr.dofBlur,
                              })
                            }
                            className="rounded border border-white/15 bg-[#161A25] px-2 py-1 text-[11px] text-[#E8E2D4] hover:border-[#D4A359] cursor-pointer"
                          >
                            {pr.name}
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <div className="text-xs font-semibold text-sky-200">
                        Memories Album ({albumEntries.length})
                      </div>
                      <div className="flex items-center gap-1 text-[10px]">
                        <span className="text-[#9E9785]">Save to:</span>
                        <select
                          value={selectedAlbumCategory}
                          onChange={(e) => setSelectedAlbumCategory(e.target.value as PhotoAlbumCategory)}
                          className="rounded bg-[#141824] border border-white/15 px-1.5 py-0.5 text-[10px] text-amber-100"
                        >
                          {ALL_ALBUM_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <button
                        onClick={() => setAlbumCategoryFilter('All')}
                        className={`px-2 py-0.5 rounded text-[10px] border cursor-pointer ${
                          albumCategoryFilter === 'All'
                            ? 'bg-sky-500/20 border-sky-400 text-sky-100'
                            : 'bg-[#141824] border-white/10 text-[#9E9785]'
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => setAlbumCategoryFilter('Favorites')}
                        className={`px-2 py-0.5 rounded text-[10px] border cursor-pointer flex items-center gap-0.5 ${
                          albumCategoryFilter === 'Favorites'
                            ? 'bg-amber-500/25 border-amber-400 text-amber-100'
                            : 'bg-[#141824] border-white/10 text-[#9E9785]'
                        }`}
                      >
                        <Star className="w-2.5 h-2.5" /> Favorites
                      </button>
                      {ALL_ALBUM_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setAlbumCategoryFilter(cat.id)}
                          className={`px-2 py-0.5 rounded text-[10px] border cursor-pointer ${
                            albumCategoryFilter === cat.id
                              ? 'bg-sky-500/20 border-sky-400 text-sky-100'
                              : 'bg-[#141824] border-white/10 text-[#9E9785]'
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                    {albumEntries.length === 0 ? (
                      <p className="text-[11px] text-[#8E8878]">
                        Capture a photo or click Save Memory to record memories in your Chronicle.
                      </p>
                    ) : (
                      <div className="space-y-1">
                        {albumEntries
                          .filter((m) => {
                            if (albumCategoryFilter === 'All') return true;
                            if (albumCategoryFilter === 'Favorites') return Boolean(m.isFavorite);
                            return m.category === albumCategoryFilter || m.album === albumCategoryFilter;
                          })
                          .slice(0, 8)
                          .map((mem) => (
                            <div
                              key={mem.id}
                              className="flex items-center justify-between gap-2 rounded border border-white/8 bg-[#141824] px-2.5 py-1 text-[11px]"
                            >
                              <div className="flex items-center gap-1.5 min-w-0">
                                {onToggleFavoritePhoto && (
                                  <button
                                    type="button"
                                    onClick={() => onToggleFavoritePhoto(mem.id)}
                                    className={`cursor-pointer shrink-0 ${
                                      mem.isFavorite ? 'text-amber-400' : 'text-slate-500 hover:text-amber-300'
                                    }`}
                                    title={mem.isFavorite ? 'Remove Favorite' : 'Mark Favorite'}
                                  >
                                    <Star className={`w-3 h-3 ${mem.isFavorite ? 'fill-amber-400' : ''}`} />
                                  </button>
                                )}
                                <span className="text-[#F5EFE2] truncate">
                                  [{mem.album}] {mem.title}
                                </span>
                              </div>
                              <span className="text-[#9E9785] shrink-0">
                                {PHOTO_FILTER_STYLES[mem.filter]?.label ?? mem.filter}
                              </span>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
