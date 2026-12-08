import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  CheckCircle2,
  Compass,
  Eye,
  Landmark,
  Lock,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from 'lucide-react';
import {
  RELIC_CODEX_ARTIFACTS,
  RELIC_SET_REWARDS,
  RelicCodexArtifactDef,
} from '../game/infiniteLegendsData';
import {
  ANCIENT_RELIC_CODEX_ARTIFACTS,
  ANCIENT_RELIC_CODEX_SETS,
} from '../game/eternalCrownData';
import { KingdomId, PlayerProgress } from '../game/types';
import { KINGDOMS } from '../game/worldData';
import { buildRelic3DModel } from '../game/worldExpansionBuilders';

interface RelicCodexModalProps {
  progress: PlayerProgress;
  onClose: () => void;
  onInspectRelic: (relicId: string) => void;
  onRestoreRelic: (relicId: string) => void;
  onClaimRelicSet: (setId: string) => void;
  onTravelToRelic: (x: number, z: number, label: string) => void;
  // Expansion XV — Audio Lore Narration & Hall of Memories Display
  onSpeakLore?: (text: string) => void;
  onStopLore?: () => void;
  onToggleHallRelic?: (relicId: string) => void;
  audioNarrationEnabled?: boolean;
}

const ALL_RELIC_ARTIFACTS: RelicCodexArtifactDef[] = [
  ...RELIC_CODEX_ARTIFACTS,
  ...ANCIENT_RELIC_CODEX_ARTIFACTS,
];

const ALL_RELIC_SETS = [...RELIC_SET_REWARDS, ...ANCIENT_RELIC_CODEX_SETS];

const ANCIENT_RELIC_ID_SET = new Set(ANCIENT_RELIC_CODEX_ARTIFACTS.map((a) => a.id));

type RelicFilterId = 'all' | 'ancient_history' | KingdomId;

const KINGDOM_FILTERS: Array<{ id: RelicFilterId; label: string }> = [
  { id: 'all', label: `All ${ALL_RELIC_ARTIFACTS.length}` },
  { id: 'ancient_history', label: `Ancient History (${ANCIENT_RELIC_CODEX_ARTIFACTS.length})` },
  { id: 'aurevian', label: 'Aurevian' },
  { id: 'silverwyn', label: 'Silverwyn' },
  { id: 'ebonreach', label: 'Ebonreach' },
  { id: 'thornhelm', label: 'Thornhelm' },
  { id: 'drakemoor', label: 'Drakemoor' },
];

type StudioAnglePreset = 'full' | 'closeup' | 'inscription';

function RelicStudioCanvas({
  artifact,
  restored,
  discovered,
}: {
  artifact: RelicCodexArtifactDef;
  restored: boolean;
  discovered: boolean;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [zoom, setZoom] = useState(3.4);
  const [anglePreset, setAnglePreset] = useState<StudioAnglePreset>('full');
  const rotRef = useRef({ yaw: 0.45, pitch: 0.18 });
  const targetYRef = useRef(0.05);
  const dragRef = useRef({ active: false, x: 0, y: 0 });
  const zoomRef = useRef(3.4);
  const autoSpinRef = useRef(true);
  const requestRenderRef = useRef<(() => void) | null>(null);

  const applyStudioPreset = (preset: StudioAnglePreset) => {
    setAnglePreset(preset);
    if (preset === 'full') {
      rotRef.current = { yaw: 0.45, pitch: 0.18 };
      targetYRef.current = 0.05;
      setZoom(3.4);
    } else if (preset === 'closeup') {
      rotRef.current = { yaw: 0.15, pitch: 0.12 };
      targetYRef.current = 0.24;
      setZoom(2.15);
      setAutoSpin(false);
    } else {
      rotRef.current = { yaw: -0.68, pitch: 0.42 };
      targetYRef.current = -0.15;
      setZoom(2.35);
      setAutoSpin(false);
    }
    requestRenderRef.current?.();
  };

  useEffect(() => {
    zoomRef.current = zoom;
    requestRenderRef.current?.();
  }, [zoom]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
    requestRenderRef.current?.();
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = Math.max(260, container.clientWidth);
    const height = Math.max(240, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software|Mesa OffScreen/i.test(rendererStr);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0c1018');

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);

    // 3-point museum studio lighting
    const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x1e1b2e, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(new THREE.Color(artifact.accentHex), 1.6);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    // Pedestal disc
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.32, 0.24, 32),
      new THREE.MeshStandardMaterial({
        color: 0x1a1e28,
        roughness: 0.45,
        metalness: 0.6,
      })
    );
    pedestal.position.y = -1.05;
    scene.add(pedestal);

    const accentRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.16, 0.028, 10, 48),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(artifact.accentHex),
        emissive: new THREE.Color(artifact.accentHex),
        emissiveIntensity: restored ? 1.8 : 0.45,
        roughness: 0.25,
        metalness: 0.7,
      })
    );
    accentRing.rotation.x = Math.PI / 2;
    accentRing.position.y = -0.92;
    scene.add(accentRing);

    const relicModel = buildRelic3DModel(
      artifact.shapeKind,
      artifact.primaryHex,
      artifact.accentHex,
      restored && discovered
    );
    if (!discovered) {
      relicModel.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
          obj.material.color.setHex(0x1e2430);
          obj.material.emissive.setHex(0x000000);
          obj.material.roughness = 0.95;
          obj.material.metalness = 0.1;
        }
      });
    }
    scene.add(relicModel);

    let rafId = 0;
    let disposed = false;

    const renderFrame = () => {
      if (disposed) return;
      const dist = zoomRef.current;
      const yaw = rotRef.current.yaw;
      const pitch = rotRef.current.pitch;
      const ty = targetYRef.current;
      camera.position.set(
        Math.sin(yaw) * Math.cos(pitch) * dist,
        Math.sin(pitch) * dist + ty + 0.1,
        Math.cos(yaw) * Math.cos(pitch) * dist
      );
      camera.lookAt(0, ty, 0);
      renderer.render(scene, camera);
    };

    const requestRender = () => {
      if (disposed) return;
      if (isSoftwareGl) {
        renderFrame();
      }
    };
    requestRenderRef.current = requestRender;

    const tick = () => {
      if (disposed) return;
      if (autoSpinRef.current && !dragRef.current.active) {
        rotRef.current.yaw += 0.009;
      }
      renderFrame();
      if (!isSoftwareGl) {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      renderFrame();
    } else {
      rafId = requestAnimationFrame(tick);
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      if (!mountRef.current || disposed) return;
      const w = Math.max(240, mountRef.current.clientWidth);
      const h = Math.max(220, mountRef.current.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderFrame();
    };
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material?.dispose();
        }
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      requestRenderRef.current = null;
    };
  }, [artifact.id, artifact.primaryHex, artifact.accentHex, artifact.shapeKind, restored, discovered]);

  return (
    <div className="relative rounded-xl border border-amber-500/30 bg-[#0c1018] overflow-hidden">
      <div
        ref={mountRef}
        className="w-full h-64 sm:h-72 cursor-grab active:cursor-grabbing touch-none select-none"
        onPointerDown={(e) => {
          dragRef.current = { active: true, x: e.clientX, y: e.clientY };
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.x;
          const dy = e.clientY - dragRef.current.y;
          dragRef.current.x = e.clientX;
          dragRef.current.y = e.clientY;
          rotRef.current.yaw -= dx * 0.012;
          rotRef.current.pitch = THREE.MathUtils.clamp(rotRef.current.pitch + dy * 0.009, -0.6, 0.95);
          requestRenderRef.current?.();
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerCancel={() => {
          dragRef.current.active = false;
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#111622] border-t border-amber-500/20 text-[11px] text-amber-100/80">
        <div className="flex items-center gap-1.5">
          {(
            [
              { id: 'full', label: 'Full View' },
              { id: 'closeup', label: 'Close-Up Detail' },
              { id: 'inscription', label: 'Inscription Angle' },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyStudioPreset(p.id)}
              className={`px-2 py-0.5 rounded border text-[10px] font-semibold transition ${
                anglePreset === p.id
                  ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                  : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-amber-500/40'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5">
            <span className="text-amber-300/80">Zoom</span>
            <input
              type="range"
              min={1.9}
              max={5.0}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-20 accent-amber-400"
            />
          </label>
          <button
            type="button"
            onClick={() => setAutoSpin((v) => !v)}
            className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${
              autoSpin
                ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                : 'border-slate-600 bg-slate-800/70 text-slate-300'
            }`}
          >
            {autoSpin ? 'Turntable On' : 'Turntable Off'}
          </button>
          <button
            type="button"
            onClick={() => {
              applyStudioPreset('full');
              setAutoSpin(true);
            }}
            className="p-1 rounded border border-slate-700 text-slate-300 hover:text-amber-200"
            title="Reset View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export const RelicCodexModal: React.FC<RelicCodexModalProps> = ({
  progress,
  onClose,
  onInspectRelic,
  onRestoreRelic,
  onClaimRelicSet,
  onTravelToRelic,
  onSpeakLore,
  onStopLore,
  onToggleHallRelic,
  audioNarrationEnabled = true,
}) => {
  const [kingdomFilter, setKingdomFilter] = useState<RelicFilterId>('all');
  const [selectedId, setSelectedId] = useState<string>(ALL_RELIC_ARTIFACTS[0].id);
  const [restoreFeedback, setRestoreFeedback] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      onStopLore?.();
    };
  }, [onStopLore]);

  const codex = progress.relicCodex ?? {};
  const claimedSets = progress.claimedRelicSetRewards ?? [];
  const hallRelics = progress.campState?.hallOfMemoriesRelics ?? [];
  const hasHallOfMemories = (progress.campState?.unlockedUpgrades ?? []).includes('camp_hall_of_memories');

  const filteredArtifacts = useMemo(() => {
    if (kingdomFilter === 'all') return ALL_RELIC_ARTIFACTS;
    if (kingdomFilter === 'ancient_history') return ANCIENT_RELIC_CODEX_ARTIFACTS;
    return ALL_RELIC_ARTIFACTS.filter((a) => a.kingdom === kingdomFilter);
  }, [kingdomFilter]);

  const selectedArtifact = useMemo(
    () => ALL_RELIC_ARTIFACTS.find((a) => a.id === selectedId) ?? ALL_RELIC_ARTIFACTS[0],
    [selectedId]
  );

  const selectedState = codex[selectedArtifact.id] ?? {
    discovered: false,
    restored: false,
    discoveredVia: '',
  };

  const discoveredCount = ALL_RELIC_ARTIFACTS.filter((a) => codex[a.id]?.discovered).length;
  const restoredCount = ALL_RELIC_ARTIFACTS.filter((a) => codex[a.id]?.restored).length;

  const activeSetReward =
    ALL_RELIC_SETS.find((s) => s.setId === selectedArtifact.setId) ??
    ALL_RELIC_SETS.find((s) => s.kingdom === selectedArtifact.kingdom);
  const setArtifacts = activeSetReward
    ? ALL_RELIC_ARTIFACTS.filter((a) => activeSetReward.artifactIds.includes(a.id))
    : ALL_RELIC_ARTIFACTS.filter((a) => a.kingdom === selectedArtifact.kingdom);
  const setRestoredCount = setArtifacts.filter((a) => codex[a.id]?.restored).length;
  const canClaimSet =
    Boolean(activeSetReward) &&
    setRestoredCount === setArtifacts.length &&
    !claimedSets.includes(activeSetReward!.setId);

  const isDisplayedInHall = hallRelics.includes(selectedArtifact.id);
  const isAncientRelic = ANCIENT_RELIC_ID_SET.has(selectedArtifact.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5">
      <div className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl border border-amber-500/40 bg-[#0f141e] text-amber-50 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-amber-500/25 bg-[#151c29]">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-amber-400 font-semibold">
              Ancient Artifacts &amp; Royal History Archive · {ALL_RELIC_ARTIFACTS.length} 3D Relics
            </div>
            <h2 className="text-xl font-bold text-amber-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              The Relic Codex
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right text-xs">
              <div className="text-amber-300 font-semibold">
                {discoveredCount} / {ALL_RELIC_ARTIFACTS.length} Recovered
              </div>
              <div className="text-emerald-300/90">
                {restoredCount} / {ALL_RELIC_ARTIFACTS.length} Restored
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onStopLore?.();
                onClose();
              }}
              className="p-2 rounded-lg border border-amber-500/30 bg-slate-900/80 text-amber-200 hover:bg-amber-500/20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Kingdom & Ancient History Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 px-5 py-2.5 border-b border-slate-800 bg-[#121824]">
          {KINGDOM_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setKingdomFilter(f.id)}
              className={`px-3 py-1 rounded-md text-xs font-semibold border transition ${
                kingdomFilter === f.id
                  ? f.id === 'ancient_history'
                    ? 'border-amber-300 bg-amber-500/25 text-amber-100'
                    : 'border-amber-400 bg-amber-500/20 text-amber-100'
                  : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-amber-500/40'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Main 2-column content */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-4 p-5">
          {/* Left column: Relic List + Set Rewards */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {filteredArtifacts.map((art) => {
                const st = codex[art.id];
                const isSelected = art.id === selectedArtifact.id;
                const isAncient = ANCIENT_RELIC_ID_SET.has(art.id);
                const inHall = hallRelics.includes(art.id);
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(art.id);
                      setRestoreFeedback(null);
                      if (isSpeaking) {
                        onStopLore?.();
                        setIsSpeaking(false);
                      }
                      if (st?.discovered) {
                        onInspectRelic(art.id);
                      }
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition ${
                      isSelected
                        ? 'border-amber-400 bg-amber-500/15'
                        : 'border-slate-800 bg-[#141a26] hover:border-amber-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-amber-100">
                        {st?.discovered
                          ? art.name
                          : `Unrecovered ${isAncient ? 'Ancient ' : ''}Relic (${KINGDOMS[art.kingdom].name})`}
                      </span>
                      {st?.restored ? (
                        <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1 shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {inHall ? 'In Hall' : 'Restored'}
                        </span>
                      ) : st?.discovered ? (
                        <span className="text-[11px] font-semibold text-amber-300 shrink-0">Weathered</span>
                      ) : (
                        <span className="text-[11px] text-slate-400 flex items-center gap-1 shrink-0">
                          <Lock className="w-3 h-3" /> Unfound
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 flex items-center justify-between gap-2">
                      <span className="truncate">
                        {art.discoverySource} · {KINGDOMS[art.kingdom].name}
                      </span>
                      {isAncient && (
                        <span className="text-[10px] font-semibold text-amber-300/90 shrink-0">
                          Ancient Era
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Relic Set Completion Tracker (Kingdom & Ancient History Collections) */}
            {activeSetReward && (
              <div className="rounded-xl border border-amber-500/30 bg-[#141b28] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-amber-400 font-semibold">
                      Relic Collection ({setRestoredCount}/{setArtifacts.length} Restored)
                    </div>
                    <div className="text-sm font-bold text-amber-100">{activeSetReward.title}</div>
                  </div>
                  {claimedSets.includes(activeSetReward.setId) ? (
                    <span className="text-xs font-semibold text-emerald-300">Claimed</span>
                  ) : (
                    <button
                      type="button"
                      disabled={!canClaimSet}
                      onClick={() => onClaimRelicSet(activeSetReward.setId)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                        canClaimSet
                          ? 'border-amber-300 bg-amber-500 text-slate-950 hover:bg-amber-400'
                          : 'border-slate-700 bg-slate-800/70 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Claim Set Reward
                    </button>
                  )}
                </div>
                <div className="text-xs text-slate-300 mt-2">
                  Rewards: Title <span className="text-amber-200 font-semibold">{activeSetReward.rewardTitle}</span> ·{' '}
                  {activeSetReward.rewardGold} Gold · {activeSetReward.rewardCampDecorName}
                </div>
              </div>
            )}
          </div>

          {/* Right column: 3D Artifact Viewer + Lore & Restoration */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <RelicStudioCanvas
              artifact={selectedArtifact}
              restored={selectedState.restored}
              discovered={selectedState.discovered}
            />

            <div className="rounded-xl border border-slate-800 bg-[#141a26] p-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
                    {isAncientRelic ? 'Ancient History · ' : ''}
                    {KINGDOMS[selectedArtifact.kingdom].name} · {selectedArtifact.discoverySource}
                  </div>
                  <h3 className="text-lg font-bold text-amber-50">
                    {selectedState.discovered ? selectedArtifact.name : 'Unrecovered Ancient Artifact'}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedState.discovered && onSpeakLore && audioNarrationEnabled && (
                    <button
                      type="button"
                      onClick={() => {
                        if (isSpeaking) {
                          onStopLore?.();
                          setIsSpeaking(false);
                        } else {
                          const narration = selectedState.restored
                            ? `${selectedArtifact.name}. ${selectedArtifact.loreText} Inscription: ${selectedArtifact.inscription}`
                            : `${selectedArtifact.name}. ${selectedArtifact.loreText}`;
                          onSpeakLore(narration);
                          setIsSpeaking(true);
                        }
                      }}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition ${
                        isSpeaking
                          ? 'border-sky-400 bg-sky-500/25 text-sky-100'
                          : 'border-slate-700 bg-slate-900/80 text-slate-200 hover:border-sky-400/50'
                      }`}
                    >
                      {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      {isSpeaking ? 'Stop Narration' : 'Audio Lore'}
                    </button>
                  )}
                  {selectedState.restored && onToggleHallRelic && (
                    <button
                      type="button"
                      onClick={() => onToggleHallRelic(selectedArtifact.id)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition ${
                        isDisplayedInHall
                          ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-200'
                          : 'border-amber-400/50 bg-amber-500/15 text-amber-100 hover:bg-amber-500/25'
                      }`}
                      title={
                        hasHallOfMemories
                          ? 'Showcase this restored relic in Adventurer’s Haven Hall of Memories'
                          : 'Pin to Hall of Memories showcase (build Hall of Memories in Haven Facilities to view in 3D)'
                      }
                    >
                      <Landmark className="w-3.5 h-3.5" />
                      {isDisplayedInHall
                        ? `Displayed in Hall (${hallRelics.length}/6)`
                        : 'Display in Hall of Memories'}
                    </button>
                  )}
                  {!selectedState.discovered && selectedArtifact.worldPos && (
                    <button
                      type="button"
                      onClick={() => {
                        if (!selectedArtifact.worldPos) return;
                        onStopLore?.();
                        onTravelToRelic(
                          selectedArtifact.worldPos.x,
                          selectedArtifact.worldPos.z,
                          `Relic Pedestal · ${selectedArtifact.name}`
                        );
                        onClose();
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-400/60 bg-amber-500/20 text-amber-100 text-xs font-semibold hover:bg-amber-500/30"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      Travel Near Relic Site
                    </button>
                  )}
                </div>
              </div>

              {!selectedState.discovered ? (
                <div className="text-sm text-slate-300 space-y-2">
                  <p>
                    This artifact rests on an ancient stone pedestal in{' '}
                    <span className="text-amber-200 font-semibold">
                      {KINGDOMS[selectedArtifact.kingdom].name}
                    </span>
                    . Explore the realm or travel near its site and press <strong className="text-amber-300">[E]</strong> to recover it.
                  </p>
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-amber-200/90">
                    Field Note: {selectedArtifact.clueText}
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm text-slate-200 leading-relaxed">{selectedArtifact.loreText}</p>

                  <div className="p-3 rounded-lg bg-[#0d121c] border border-amber-500/25">
                    <div className="text-[10px] uppercase tracking-wider text-amber-400 font-semibold mb-1 flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" /> Hidden Inscription
                    </div>
                    <p className="text-xs italic text-amber-100/90">
                      {selectedState.restored
                        ? `“${selectedArtifact.inscription}”`
                        : 'Surface tarnish obscures the ancient script. Complete the Restoration Resonance below to reveal the inscription.'}
                    </p>
                  </div>

                  {!selectedState.restored ? (
                    <div className="p-3.5 rounded-lg border border-sky-500/30 bg-sky-950/20 space-y-2.5">
                      <div className="text-xs font-bold text-sky-200 flex items-center gap-1.5">
                        <Wrench className="w-4 h-4 text-sky-400" />
                        Artifact Restoration Activity — {selectedArtifact.restorationActivityLabel || 'Choose the True Kingdom Harmonic'}
                      </div>
                      <p className="text-xs text-slate-300">{selectedArtifact.restorationPrompt}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {selectedArtifact.restorationChoices.map((choiceLabel, idx) => (
                          <button
                            key={choiceLabel}
                            type="button"
                            onClick={() => {
                              if (idx === selectedArtifact.restorationCorrectChoice) {
                                setRestoreFeedback('Harmonic aligned! The artifact shines with ancient luster.');
                                onRestoreRelic(selectedArtifact.id);
                              } else {
                                setRestoreFeedback(
                                  'That resonance clashes with the artifact’s origin. Consider the kingdom’s lore and craft.'
                                );
                              }
                            }}
                            className="px-2.5 py-2 rounded-lg border border-sky-400/35 bg-slate-900/80 text-xs text-sky-100 hover:bg-sky-500/20 text-left font-medium"
                          >
                            {choiceLabel}
                          </button>
                        ))}
                      </div>
                      {restoreFeedback && (
                        <div className="text-xs text-amber-300 font-medium">{restoreFeedback}</div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 rounded-lg border border-emerald-500/30 bg-emerald-950/20 text-xs text-emerald-200">
                      <span className="font-semibold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        Artifact Restored — Hidden Clue Decoded:
                      </span>
                      <span className="text-amber-200/90 text-right max-w-[58%]">{selectedArtifact.clueText}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

