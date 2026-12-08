import React, { useState } from 'react';
import {
  Check,
  Coins,
  Compass,
  Crown,
  Edit3,
  Flame,
  FlaskConical,
  Hammer,
  Lock,
  Plus,
  RotateCcw,
  Scale,
  Shield,
  Sparkles,
  Sword,
  Wand2,
  X,
} from 'lucide-react';
import { ETERNAL_IMPRINTS, MAX_LOADOUT_SLOTS } from '../game/ascensionData';
import {
  EQUIPMENT_MASTERY_CHALLENGES,
  HORIZONTAL_EQUIPMENT_TRAITS,
  IMPRINT_VISUAL_STYLES,
} from '../game/eternalWorldData';
import { LEGENDARY_STYLE_COLLECTIONS } from '../game/eternalCrownData';
import {
  FIGHTING_STYLES,
  getArmorCombatAttrs,
  getFightingStyleBonuses,
  getStyleUpgradeCost,
  getWeaponCombatAttrs,
} from '../game/combatMasteryData';
import {
  computeMasteryRank,
  EQUIPMENT_SPECIALIZATIONS,
  getAnyStyleSignatureById,
  getEternalForgeCost,
  getStyleSignaturesForStyle,
  LEGENDARY_MASTERY_NODES,
  MASTERY_CHALLENGES,
  MASTERY_SPECIALIZATIONS,
  SIGNATURE_BRANCH_LABELS,
} from '../game/eternalChampionData';
import {
  CRAFTING_RECIPES,
  EQUIPMENT_SETS,
  EXPANSION_IV_COSMETICS,
  getActiveEquipmentSet,
} from '../game/legacyData';
import { COSMETIC_ITEMS } from '../game/legendData';
import { ARMORS, CLOAK_SWATCHES, HAIR_SWATCHES, SKILLS, WEAPONS } from '../game/storyData';
import { getAscensionCost } from '../game/livingLegendData';
import {
  CharacterCustomization,
  EternalImprintId,
  FightingStyleId,
  HorizontalEquipmentTraitId,
  ImprintVisualStyleId,
  PlayerProgress,
  SkillDef,
  StyleSignatureId,
} from '../game/types';
import { COMBAT_TECHNIQUES, WAR_COSMETICS } from '../game/warData';
import { RELICS } from '../game/worldData';

const ALL_COSMETIC_ITEMS = [...COSMETIC_ITEMS, ...EXPANSION_IV_COSMETICS, ...WAR_COSMETICS];

const AETHERION_ART = '/src/assets/images/aetherion_emblem_art_1796615009096.jpg';

const SKILL_PATH_META: Record<
  SkillDef['path'],
  { label: string; subtitle: string; color: string; icon: React.ComponentType<{ className?: string }> }
> = {
  'Sword Mastery': {
    label: 'Sword Mastery',
    subtitle: 'Blade strikes, parries & stamina',
    color: '#D4A359',
    icon: Sword,
  },
  'Elemental Mastery': {
    label: 'Elemental Mastery',
    subtitle: 'Aether spells, shield & mana flow',
    color: '#60A5FA',
    icon: Wand2,
  },
  'Dragon Bond': {
    label: 'Dragon Bond',
    subtitle: 'Dragon fire, flight & command power',
    color: '#F97316',
    icon: Flame,
  },
  Exploration: {
    label: 'Exploration',
    subtitle: 'Movement, diving & world fortune',
    color: '#5EEAD4',
    icon: Compass,
  },
};

interface CharacterModalProps {
  progress: PlayerProgress;
  onUpdateCustomization: (c: CharacterCustomization) => void;
  onUpgradeSkill: (skillId: SkillDef['id']) => void;
  onUseConsumable: (kind: 'health' | 'magic' | 'stamina') => void;
  onUpgradeEquipment?: (kind: 'weapon' | 'armor', id: string) => void;
  onCraftRecipe?: (recipeId: string) => void;
  onEquipTitle?: (title: string) => void;
  onSelectFightingStyle?: (styleId: FightingStyleId) => void;
  onUnlockOrUpgradeStyle?: (styleId: FightingStyleId) => void;
  onSaveLoadout?: (slotIndex: number) => void;
  onApplyLoadout?: (slotIndex: number) => void;
  onRenameLoadout?: (slotIndex: number, name: string) => void;
  onUnlockOrSelectSignature?: (sigId: StyleSignatureId) => void;
  onAscendEquipment?: (kind: 'weapon' | 'armor', id: string) => void;
  onEternalForgeEquipment?: (kind: 'weapon' | 'armor', id: string) => void;
  onImprintSpecialization?: (kind: 'weapon' | 'armor', id: string, styleId: FightingStyleId) => void;
  onApplyEternalImprint?: (kind: 'weapon' | 'armor', id: string, imprintId: EternalImprintId) => void;
  onApplyHorizontalTrait?: (kind: 'weapon' | 'armor', id: string, traitId: HorizontalEquipmentTraitId) => void;
  onSelectImprintVisualStyle?: (styleId: ImprintVisualStyleId) => void;
  onClaimEquipmentChallenge?: (challengeId: string) => void;
  onUnlockMasteryNode?: (nodeId: string) => void;
  onClaimMasteryChallenge?: (challengeId: string) => void;
  onResetSkills?: () => void;
  onSaveNamedBuild?: (name: string) => void;
  onApplyNamedBuild?: (buildId: string) => void;
  onDeleteNamedBuild?: (buildId: string) => void;
  // Expansion XV — Independent Visual Presets & Style Collections
  onSaveVisualPreset?: (name: string) => void;
  onApplyVisualPreset?: (presetId: string) => void;
  onDeleteVisualPreset?: (presetId: string) => void;
  onApplyStyleCollection?: (collectionId: string) => void;
  isInBossCombat?: boolean;
  onClose: () => void;
}

export const CharacterModal: React.FC<CharacterModalProps> = ({
  progress,
  onUpdateCustomization,
  onUpgradeSkill,
  onUseConsumable,
  onUpgradeEquipment,
  onCraftRecipe,
  onEquipTitle,
  onSelectFightingStyle,
  onUnlockOrUpgradeStyle,
  onSaveLoadout,
  onApplyLoadout,
  onRenameLoadout,
  onUnlockOrSelectSignature,
  onAscendEquipment,
  onEternalForgeEquipment,
  onImprintSpecialization,
  onApplyEternalImprint,
  onApplyHorizontalTrait,
  onSelectImprintVisualStyle,
  onClaimEquipmentChallenge,
  onUnlockMasteryNode,
  onClaimMasteryChallenge,
  onResetSkills,
  onSaveNamedBuild,
  onApplyNamedBuild,
  onDeleteNamedBuild,
  onSaveVisualPreset,
  onApplyVisualPreset,
  onDeleteVisualPreset,
  onApplyStyleCollection,
  isInBossCombat = false,
  onClose,
}) => {
  const [tab, setTab] = useState<'gear' | 'styles' | 'forge' | 'wardrobe' | 'pouch' | 'skills' | 'relics'>('gear');
  const [imgErr, setImgErr] = useState(false);
  const [gearFilter, setGearFilter] = useState<'all' | 'owned'>('all');
  const [gearSort, setGearSort] = useState<'default' | 'power' | 'speed' | 'stagger'>('default');
  const [editingLoadoutIdx, setEditingLoadoutIdx] = useState<number | null>(null);
  const [editingLoadoutName, setEditingLoadoutName] = useState('');
  const [compareWeaponId, setCompareWeaponId] = useState<string>('');
  const [compareArmorId, setCompareArmorId] = useState<string>('');
  const [compareTraitA, setCompareTraitA] = useState<HorizontalEquipmentTraitId>(
    HORIZONTAL_EQUIPMENT_TRAITS[0].id
  );
  const [compareTraitB, setCompareTraitB] = useState<HorizontalEquipmentTraitId>(
    HORIZONTAL_EQUIPMENT_TRAITS[1].id
  );
  const [previewAuraId, setPreviewAuraId] = useState<ImprintVisualStyleId>(
    progress.imprintVisualStyle ?? 'aura_radiant_filigree'
  );
  const [newBuildName, setNewBuildName] = useState('');
  const [newVisualPresetName, setNewVisualPresetName] = useState('');

  const c = progress.customization;
  const inv = progress.inventory;
  const unlockedCosmetics = inv.unlockedCosmetics ?? ['outfit_default', 'blade_default', 'accessory_none'];
  const weaponUpgrades = progress.weaponUpgrades ?? {};
  const armorUpgrades = progress.armorUpgrades ?? {};
  const weaponSpecs = progress.weaponSpecializations ?? {};
  const armorSpecs = progress.armorSpecializations ?? {};
  const weaponImprints = progress.weaponEternalImprints ?? {};
  const armorImprints = progress.armorEternalImprints ?? {};
  const weaponTraits = progress.weaponHorizontalTraits ?? {};
  const armorTraits = progress.armorHorizontalTraits ?? {};
  const imprintVisualStyle = progress.imprintVisualStyle ?? 'aura_radiant_filigree';
  const completedEquipmentChallenges = progress.completedEquipmentChallenges ?? [];
  const eternalEmbers = progress.eternalEmbers ?? 0;
  const covenantEssence = progress.covenantEssence ?? 0;
  const masteryInfo = computeMasteryRank(progress);
  const unlockedMasteryNodes = progress.unlockedMasteryNodes ?? [];
  const claimedMasteryChallenges = progress.claimedMasteryChallenges ?? [];
  const spentSkillPoints = SKILLS.reduce(
    (sum, sk) => sum + Math.max(0, (progress.skills[sk.id] ?? 1) - 1),
    0
  );
  const unlockedRecipes = progress.unlockedRecipes ?? [];
  const unlockedTitles = progress.unlockedTitles ?? ['Bearer of the Last Flame'];
  const activeSet = getActiveEquipmentSet(c.weaponId, c.armorId);
  const equippedWeapon = WEAPONS.find((w) => w.id === c.weaponId) ?? WEAPONS[0];
  const equippedArmor = ARMORS.find((a) => a.id === c.armorId) ?? ARMORS[0];
  const equippedWeaponRank = weaponUpgrades[equippedWeapon.id] ?? 0;
  const equippedArmorRank = armorUpgrades[equippedArmor.id] ?? 0;
  const equippedWeaponAtk = equippedWeapon.damage + equippedWeaponRank * 5;
  const equippedArmorDef = equippedArmor.defense + equippedArmorRank * 4;
  const equippedWAttrs = getWeaponCombatAttrs(equippedWeapon.id, equippedWeaponRank);
  const equippedAAttrs = getArmorCombatAttrs(equippedArmor.id, equippedArmorRank);
  const activeStyleId = progress.activeFightingStyle ?? 'swift_blade';
  const unlockedStyles = progress.unlockedFightingStyles ?? ['swift_blade'];
  const styleRanks = progress.fightingStyleRanks ?? {
    swift_blade: 1,
    heavy_vanguard: 1,
    arcane_warrior: 1,
    dragon_guardian: 1,
  };
  const loadouts = progress.combatLoadouts ?? [];
  const unlockedSignatures = progress.unlockedSignatures ?? ['sig_zephyr_flurry'];
  const activeSignatureId = progress.activeSignatureId ?? 'sig_zephyr_flurry';
  const activeStyleMeta = FIGHTING_STYLES.find((s) => s.id === activeStyleId) ?? FIGHTING_STYLES[0];
  const activeSigMeta = getAnyStyleSignatureById(activeSignatureId);

  const renderCosmeticSlot = (
    slot: 'outfit' | 'blade_style' | 'accessory',
    heading: string,
    activeId: string,
    onSelect: (id: string) => void
  ) => {
    const items = ALL_COSMETIC_ITEMS.filter((item) => item.slot === slot);
    return (
      <div>
        <h3 className="font-display text-sm font-semibold text-[#D4A359] mb-2.5">{heading}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((item) => {
            const unlocked = item.unlockedByDefault || unlockedCosmetics.includes(item.id);
            const equipped = activeId === item.id;
            return (
              <button
                key={item.id}
                disabled={!unlocked}
                onClick={() => onSelect(item.id)}
                className={`text-left p-3.5 rounded border transition-colors ${
                  equipped
                    ? 'bg-[#1D2333] border-[#D4A359] cursor-pointer'
                    : unlocked
                    ? 'bg-[#131722] border-white/10 hover:border-white/25 cursor-pointer'
                    : 'bg-[#10131C] border-white/6 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#F4EFE4] truncate">{item.name}</span>
                  {equipped ? (
                    <Check className="w-4 h-4 text-[#D4A359] shrink-0" />
                  ) : !unlocked ? (
                    <Lock className="w-3.5 h-3.5 text-[#8E8878] shrink-0" />
                  ) : null}
                </div>
                <p className="text-xs text-[#A8A18F] mt-1.5 leading-relaxed">
                  {unlocked ? item.description : `Unlock: ${item.unlockHint}`}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-6 bg-black/75">
      <div className="w-full max-w-5xl max-h-[90vh] rounded-md bg-[#0E1119] border border-[#D4A359]/35 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl font-bold text-[#F5EFE2]">
                  Jacky Gleeful
                </h2>
                {progress.activeTitle && (
                  <span className="text-xs text-[#D4A359] font-medium">
                    · {progress.activeTitle}
                  </span>
                )}
                {(progress.ngPlusCycle ?? 0) > 0 && (
                  <span className="px-1.5 py-0.5 rounded bg-[#251A34] border border-[#C084FC]/45 text-[10px] font-mono-num text-[#E9D5FF]">
                    NG+{progress.ngPlusCycle}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#A8A18F] mt-0.5 font-mono-num">
                Level {progress.level} · {progress.xp} / {progress.xpToNext} XP ·{' '}
                {progress.skillPoints} Skill Pts · {inv.gold} Gold · {inv.aetherShards} Shards
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 rounded bg-[#161A25]">
              {(
                [
                  ['gear', 'Gear & Loadouts'],
                  ['styles', 'Fighting Styles'],
                  ['forge', 'Crafting Forge'],
                  ['wardrobe', 'Wardrobe'],
                  ['pouch', 'Pouch'],
                  ['skills', 'Mastery & Records'],
                  ['relics', `Relics (${progress.collectedRelics.length}/${RELICS.length})`],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer whitespace-nowrap ${
                    tab === id ? 'bg-[#D4A359] text-[#0B0D12]' : 'text-[#BDB6A4] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close character menu"
            className="p-2 rounded text-[#A8A18F] hover:text-[#F5EFE2] hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'gear' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-6">
                {/* Active Equipment Set Bonus Banner */}
                <div
                  className={`p-3.5 rounded border ${
                    activeSet
                      ? 'bg-[#142322] border-[#5CC9B3]/50'
                      : 'bg-[#131722] border-white/10'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F5EFE2] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#5CC9B3]" />
                      {activeSet
                        ? `Active Set Bonus: ${activeSet.name}`
                        : 'Equipment Set Bonuses (Pair Matching Sword & Armor)'}
                    </span>
                    {activeSet && (
                      <span className="text-xs font-mono-num text-[#5CC9B3]">
                        {activeSet.bonusSummary}
                      </span>
                    )}
                  </div>
                  {!activeSet && (
                    <div className="mt-1.5 text-[11px] text-[#9E9785]">
                      {EQUIPMENT_SETS.map((s) => `${s.name} (${s.bonusSummary})`).join(' · ')}
                    </div>
                  )}
                </div>

                {/* 6-Slot Saveable Combat Loadouts */}
                <div className="p-3.5 rounded bg-[#131722] border border-[#D4A359]/30 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F5EFE2]">
                      Combat Loadouts ({MAX_LOADOUT_SLOTS} Slots · Weapon · Armor · Style · Dragon)
                    </span>
                    {isInBossCombat && (
                      <span className="text-[11px] text-[#F97316]">
                        Loadout swap locked during active boss clash
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {Array.from({ length: MAX_LOADOUT_SLOTS }, (_, idx) => idx).map((idx) => {
                      const slot = loadouts[idx];
                      const wName = slot
                        ? WEAPONS.find((w) => w.id === slot.weaponId)?.name.split(' ')[0] ?? slot.weaponId
                        : null;
                      const sName = slot
                        ? FIGHTING_STYLES.find((s) => s.id === slot.fightingStyle)?.name ?? slot.fightingStyle
                        : null;
                      const sigName = slot?.preferredSignatureId
                        ? getAnyStyleSignatureById(slot.preferredSignatureId).name.split(' ')[0]
                        : null;
                      return (
                        <div
                          key={idx}
                          className="p-2.5 rounded bg-[#0E1119] border border-white/10 flex flex-col justify-between gap-2"
                        >
                          <div>
                            {editingLoadoutIdx === idx && slot ? (
                              <div className="flex items-center gap-1">
                                <input
                                  type="text"
                                  value={editingLoadoutName}
                                  maxLength={24}
                                  onChange={(e) => setEditingLoadoutName(e.target.value)}
                                  className="flex-1 min-w-0 px-1.5 py-0.5 rounded bg-[#161B28] border border-[#D4A359]/50 text-[11px] text-[#F5EFE2] focus:outline-none"
                                  placeholder={`Loadout ${idx + 1}`}
                                />
                                <button
                                  onClick={() => {
                                    const trimmed = editingLoadoutName.trim();
                                    if (trimmed) onRenameLoadout?.(idx, trimmed);
                                    setEditingLoadoutIdx(null);
                                  }}
                                  className="px-1.5 py-0.5 rounded bg-[#D4A359] text-[#0B0D12] text-[10px] font-semibold cursor-pointer"
                                >
                                  Save
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between gap-1">
                                <div className="text-[11px] font-semibold text-[#D4A359] truncate">
                                  {slot?.name || `Loadout ${idx + 1}`} {slot ? `· ${sName}` : '· Empty'}
                                </div>
                                {slot && onRenameLoadout && (
                                  <button
                                    onClick={() => {
                                      setEditingLoadoutIdx(idx);
                                      setEditingLoadoutName(slot.name || `Loadout ${idx + 1}`);
                                    }}
                                    title="Rename Loadout"
                                    className="p-0.5 rounded text-[#9E9785] hover:text-[#F5EFE2] cursor-pointer shrink-0"
                                  >
                                    <Edit3 className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            )}
                            <div className="text-[11px] text-[#A8A18F] mt-0.5 truncate">
                              {slot
                                ? `${wName} · ${slot.activeDragonId}${sigName ? ` · ${sigName}` : ''}`
                                : 'Save current build'}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            {slot && (
                              <button
                                disabled={isInBossCombat}
                                onClick={() => onApplyLoadout?.(idx)}
                                className={`flex-1 py-1 px-2 rounded text-[11px] font-semibold ${
                                  isInBossCombat
                                    ? 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                                    : 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                }`}
                              >
                                Equip
                              </button>
                            )}
                            <button
                              onClick={() => onSaveLoadout?.(idx)}
                              className="flex-1 py-1 px-2 rounded bg-[#1A2233] hover:bg-[#242F47] border border-white/10 text-[11px] text-[#E6E0D0] cursor-pointer"
                            >
                              {slot ? 'Overwrite' : 'Save Current'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Build Synergy Summary + Gear Filter & Sort Bar */}
                <div className="p-3 rounded bg-[#111520] border border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="text-[11px] text-[#C8C2B4] font-mono-num">
                    <span className="text-[#D4A359] font-semibold">Build Synergy:</span>{' '}
                    {equippedWeapon.name} (+{equippedWeaponRank}) · {equippedArmor.name} (+{equippedArmorRank}) ·{' '}
                    {activeStyleMeta.name} · {activeSigMeta.name}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <button
                      onClick={() => setGearFilter(gearFilter === 'all' ? 'owned' : 'all')}
                      className={`px-2 py-1 rounded border cursor-pointer ${
                        gearFilter === 'owned'
                          ? 'bg-[#262016] border-[#D4A359] text-[#F5D69B]'
                          : 'bg-[#161A25] border-white/12 text-[#BDB6A4]'
                      }`}
                    >
                      {gearFilter === 'owned' ? 'Owned Only' : 'All Gear'}
                    </button>
                    {(['default', 'power', 'speed', 'stagger'] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setGearSort(s)}
                        className={`px-2 py-1 rounded border capitalize cursor-pointer ${
                          gearSort === s
                            ? 'bg-[#D4A359] border-[#D4A359] text-[#0B0D12] font-semibold'
                            : 'bg-[#161A25] border-white/10 text-[#A8A18F]'
                        }`}
                      >
                        {s === 'default' ? 'Tier' : s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Side-by-Side Stat Comparison & Collection Archive */}
                {(() => {
                  const cmpW = WEAPONS.find((w) => w.id === compareWeaponId) ?? null;
                  const cmpA = ARMORS.find((a) => a.id === compareArmorId) ?? null;
                  const cmpWRank = cmpW ? weaponUpgrades[cmpW.id] ?? 0 : 0;
                  const cmpARank = cmpA ? armorUpgrades[cmpA.id] ?? 0 : 0;
                  const cmpWAtk = cmpW ? cmpW.damage + cmpWRank * 5 : 0;
                  const cmpWAttrs = cmpW ? getWeaponCombatAttrs(cmpW.id, cmpWRank) : null;
                  const cmpADef = cmpA ? cmpA.defense + cmpARank * 4 : 0;
                  const cmpAAttrs = cmpA ? getArmorCombatAttrs(cmpA.id, cmpARank) : null;
                  const ownedWCount = WEAPONS.filter(
                    (w) =>
                      w.unlockChapter <= progress.currentChapterIndex ||
                      inv.ownedWeapons.includes(w.id) ||
                      (w.isAetherion && progress.aetherionUnlocked)
                  ).length;
                  const ownedACount = ARMORS.filter(
                    (a) => a.unlockChapter <= progress.currentChapterIndex || inv.ownedArmors.includes(a.id)
                  ).length;
                  const fmtDelta = (d: number, suffix = '') =>
                    d === 0 ? `0${suffix}` : d > 0 ? `+${d}${suffix}` : `${d}${suffix}`;
                  return (
                    <div className="p-3 rounded bg-[#10141F] border border-[#5EEAD4]/20 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-semibold text-[#5EEAD4] flex items-center gap-1.5">
                          <Scale className="w-3.5 h-3.5" /> Side-by-Side Gear Comparison &amp; Collection Archive
                        </div>
                        <div className="text-[11px] font-mono-num text-[#C8C2B4]">
                          Archive: {ownedWCount}/{WEAPONS.length} Swords · {ownedACount}/{ARMORS.length} Armors
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px]">
                        <div className="p-2.5 rounded bg-[#0C1018] border border-white/10 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#9E9785]">Compare Sword vs. {equippedWeapon.name}</span>
                            <select
                              value={compareWeaponId}
                              onChange={(e) => setCompareWeaponId(e.target.value)}
                              className="px-2 py-0.5 rounded bg-[#161B28] border border-white/15 text-[11px] text-[#F5EFE2]"
                            >
                              <option value="">Select weapon...</option>
                              {WEAPONS.map((w) => (
                                <option key={w.id} value={w.id}>
                                  {w.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          {cmpW && cmpWAttrs && (
                            <div className="flex flex-wrap gap-3 font-mono-num pt-1 border-t border-white/5">
                              <span className={cmpWAtk - equippedWeaponAtk >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>
                                Atk {cmpWAtk} ({fmtDelta(cmpWAtk - equippedWeaponAtk)})
                              </span>
                              <span className={cmpWAttrs.attackSpeedMult - equippedWAttrs.attackSpeedMult >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>
                                Spd {cmpWAttrs.attackSpeedMult.toFixed(2)}x ({fmtDelta(Math.round((cmpWAttrs.attackSpeedMult - equippedWAttrs.attackSpeedMult) * 100))}%)
                              </span>
                              <span className={cmpWAttrs.staggerPower - equippedWAttrs.staggerPower >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>
                                Stagger {cmpWAttrs.staggerPower.toFixed(2)}x ({fmtDelta(Math.round((cmpWAttrs.staggerPower - equippedWAttrs.staggerPower) * 100))}%)
                              </span>
                              <span className={cmpWAttrs.counterBonusPct - equippedWAttrs.counterBonusPct >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>
                                Counter +{cmpWAttrs.counterBonusPct}% ({fmtDelta(cmpWAttrs.counterBonusPct - equippedWAttrs.counterBonusPct)}%)
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="p-2.5 rounded bg-[#0C1018] border border-white/10 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#9E9785]">Compare Armor vs. {equippedArmor.name}</span>
                            <select
                              value={compareArmorId}
                              onChange={(e) => setCompareArmorId(e.target.value)}
                              className="px-2 py-0.5 rounded bg-[#161B28] border border-white/15 text-[11px] text-[#F5EFE2]"
                            >
                              <option value="">Select armor...</option>
                              {ARMORS.map((a) => (
                                <option key={a.id} value={a.id}>
                                  {a.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          {cmpA && cmpAAttrs && (
                            <div className="flex flex-wrap gap-3 font-mono-num pt-1 border-t border-white/5">
                              <span className={cmpADef - equippedArmorDef >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>
                                Def {cmpADef} ({fmtDelta(cmpADef - equippedArmorDef)})
                              </span>
                              <span className={cmpAAttrs.dodgeEfficiencyPct - equippedAAttrs.dodgeEfficiencyPct >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>
                                Dodge +{cmpAAttrs.dodgeEfficiencyPct}% ({fmtDelta(cmpAAttrs.dodgeEfficiencyPct - equippedAAttrs.dodgeEfficiencyPct)}%)
                              </span>
                              <span className={cmpAAttrs.guardStabilityPct - equippedAAttrs.guardStabilityPct >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>
                                Guard +{cmpAAttrs.guardStabilityPct}% ({fmtDelta(cmpAAttrs.guardStabilityPct - equippedAAttrs.guardStabilityPct)}%)
                              </span>
                              <span className={cmpAAttrs.elementalWardPct - equippedAAttrs.elementalWardPct >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}>
                                Ward +{cmpAAttrs.elementalWardPct}% ({fmtDelta(cmpAAttrs.elementalWardPct - equippedAAttrs.elementalWardPct)}%)
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                <div>
                  <h3 className="font-display text-sm font-semibold text-[#D4A359] mb-3 flex items-center gap-2">
                    <Sword className="w-4 h-4" /> Swords &amp; Legendary Weapons
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[...WEAPONS]
                      .filter((w) => {
                        if (gearFilter === 'all') return true;
                        return (
                          w.unlockChapter <= progress.currentChapterIndex ||
                          inv.ownedWeapons.includes(w.id) ||
                          (w.isAetherion && progress.aetherionUnlocked)
                        );
                      })
                      .sort((a, b) => {
                        if (gearSort === 'default') return 0;
                        const rA = weaponUpgrades[a.id] ?? 0;
                        const rB = weaponUpgrades[b.id] ?? 0;
                        if (gearSort === 'power') return b.damage + rB * 5 - (a.damage + rA * 5);
                        if (gearSort === 'speed')
                          return (
                            getWeaponCombatAttrs(b.id, rB).attackSpeedMult -
                            getWeaponCombatAttrs(a.id, rA).attackSpeedMult
                          );
                        return (
                          getWeaponCombatAttrs(b.id, rB).staggerPower -
                          getWeaponCombatAttrs(a.id, rA).staggerPower
                        );
                      })
                      .map((w) => {
                      const unlocked =
                        w.unlockChapter <= progress.currentChapterIndex ||
                        inv.ownedWeapons.includes(w.id) ||
                        (w.isAetherion && progress.aetherionUnlocked);
                      const equipped = c.weaponId === w.id;
                      const rank = weaponUpgrades[w.id] ?? 0;
                      const atk = w.damage + rank * 5;
                      const atkDelta = atk - equippedWeaponAtk;
                      const attrs = getWeaponCombatAttrs(w.id, rank);
                      const spdDelta = Math.round((attrs.attackSpeedMult - equippedWAttrs.attackSpeedMult) * 100);
                      const stagDelta = Math.round((attrs.staggerPower - equippedWAttrs.staggerPower) * 100);
                      return (
                        <button
                          key={w.id}
                          disabled={!unlocked}
                          onClick={() => onUpdateCustomization({ ...c, weaponId: w.id })}
                          className={`text-left p-4 rounded border transition-colors ${
                            equipped
                              ? 'bg-[#1D2333] border-[#D4A359] cursor-pointer'
                              : unlocked
                              ? 'bg-[#131722] border-white/10 hover:border-white/25 cursor-pointer'
                              : 'bg-[#10131C] border-white/5 opacity-60 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-sm text-[#F4EFE4]">
                              {w.name}
                              {rank > 0 && (
                                <span className="ml-1.5 font-mono-num text-xs text-[#F5B942]">
                                  +{rank}
                                </span>
                              )}
                            </span>
                            {equipped ? (
                              <Check className="w-4 h-4 text-[#D4A359] shrink-0" />
                            ) : !unlocked ? (
                              <Lock className="w-3.5 h-3.5 text-[#8E8878] shrink-0" />
                            ) : null}
                          </div>
                          <div className="text-xs text-[#D4A359] font-mono-num mt-1 flex flex-wrap items-center gap-x-2">
                            <span>
                              Atk {atk}
                              {!equipped && atkDelta !== 0 && (
                                <span className={atkDelta > 0 ? 'text-[#5CC9B3] ml-1' : 'text-[#F87171] ml-1'}>
                                  ({atkDelta > 0 ? `+${atkDelta}` : atkDelta})
                                </span>
                              )}
                            </span>
                            <span>· Mag +{w.magicBonus + rank * 2}</span>
                            <span className="text-[#9E9785]">· {attrs.archetypeLabel}</span>
                          </div>
                          <div className="text-[11px] font-mono-num text-[#B6B0A0] mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5">
                            <span>
                              Spd {Math.round(attrs.attackSpeedMult * 100)}%
                              {!equipped && spdDelta !== 0 && (
                                <span className={spdDelta > 0 ? 'text-[#5CC9B3]' : 'text-[#F87171]'}>
                                  {spdDelta > 0 ? `+${spdDelta}` : spdDelta}
                                </span>
                              )}
                            </span>
                            <span>
                              Stagger {Math.round(attrs.staggerPower * 100)}%
                              {!equipped && stagDelta !== 0 && (
                                <span className={stagDelta > 0 ? 'text-[#5CC9B3]' : 'text-[#F87171]'}>
                                  {stagDelta > 0 ? `+${stagDelta}` : stagDelta}
                                </span>
                              )}
                            </span>
                            <span>Counter +{attrs.counterBonusPct}%</span>
                            <span>Mag Eff +{attrs.magicEfficiencyPct}%</span>
                          </div>
                          <p className="text-xs text-[#A8A18F] mt-1.5 leading-relaxed">
                            {unlocked
                              ? w.description
                              : w.shopPrice
                              ? `Buy from a travelling merchant (${w.shopPrice} Gold) or reach Chapter ${w.unlockChapter}.`
                              : `Unlocks at Chapter ${w.unlockChapter} (or awaken Drakemoor’s Flame).`}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-[#D4A359] mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4" /> Armor &amp; Attire
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ARMORS.map((a) => {
                      const unlocked =
                        a.unlockChapter <= progress.currentChapterIndex ||
                        inv.ownedArmors.includes(a.id);
                      const equipped = c.armorId === a.id;
                      const rank = armorUpgrades[a.id] ?? 0;
                      const def = a.defense + rank * 4;
                      const defDelta = def - equippedArmorDef;
                      const aAttrs = getArmorCombatAttrs(a.id, rank);
                      const guardDelta = aAttrs.guardStabilityPct - equippedAAttrs.guardStabilityPct;
                      const dodgeDelta = aAttrs.dodgeEfficiencyPct - equippedAAttrs.dodgeEfficiencyPct;
                      return (
                        <button
                          key={a.id}
                          disabled={!unlocked}
                          onClick={() => onUpdateCustomization({ ...c, armorId: a.id })}
                          className={`text-left p-4 rounded border transition-colors ${
                            equipped
                              ? 'bg-[#1D2333] border-[#D4A359] cursor-pointer'
                              : unlocked
                              ? 'bg-[#131722] border-white/10 hover:border-white/25 cursor-pointer'
                              : 'bg-[#10131C] border-white/5 opacity-60 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-sm text-[#F4EFE4]">
                              {a.name}
                              {rank > 0 && (
                                <span className="ml-1.5 font-mono-num text-xs text-[#5CC9B3]">
                                  +{rank}
                                </span>
                              )}
                            </span>
                            {equipped ? (
                              <Check className="w-4 h-4 text-[#D4A359] shrink-0" />
                            ) : !unlocked ? (
                              <Lock className="w-3.5 h-3.5 text-[#8E8878] shrink-0" />
                            ) : null}
                          </div>
                          <div className="text-xs text-[#5CC9B3] font-mono-num mt-1 flex flex-wrap items-center gap-x-2">
                            <span>
                              Def {def}
                              {!equipped && defDelta !== 0 && (
                                <span className={defDelta > 0 ? 'text-[#5CC9B3] ml-1' : 'text-[#F87171] ml-1'}>
                                  ({defDelta > 0 ? `+${defDelta}` : defDelta})
                                </span>
                              )}
                            </span>
                            <span>· Stam +{a.staminaBonus + rank * 4}</span>
                            <span className="text-[#9E9785]">· {aAttrs.archetypeLabel}</span>
                          </div>
                          <div className="text-[11px] font-mono-num text-[#B6B0A0] mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5">
                            <span>
                              Guard +{aAttrs.guardStabilityPct}%
                              {!equipped && guardDelta !== 0 && (
                                <span className={guardDelta > 0 ? 'text-[#5CC9B3]' : 'text-[#F87171]'}>
                                  {guardDelta > 0 ? `+${guardDelta}` : guardDelta}
                                </span>
                              )}
                            </span>
                            <span>
                              Dodge +{aAttrs.dodgeEfficiencyPct}%
                              {!equipped && dodgeDelta !== 0 && (
                                <span className={dodgeDelta > 0 ? 'text-[#5CC9B3]' : 'text-[#F87171]'}>
                                  {dodgeDelta > 0 ? `+${dodgeDelta}` : dodgeDelta}
                                </span>
                              )}
                            </span>
                            <span>Ward +{aAttrs.elementalWardPct}%</span>
                          </div>
                          <p className="text-xs text-[#A8A18F] mt-1.5 leading-relaxed">
                            {unlocked
                              ? a.description
                              : a.shopPrice
                              ? `Buy from a travelling merchant (${a.shopPrice} Gold) or reach Chapter ${a.unlockChapter}.`
                              : `Unlocks at Chapter ${a.unlockChapter}.`}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Appearance Swatches & Aetherion Covenant Card */}
              <div className="lg:col-span-4 space-y-5">
                <div className="rounded bg-[#131722] border border-white/10 overflow-hidden">
                  {!imgErr ? (
                    <img
                      src={AETHERION_ART}
                      alt="Aetherion, legendary sword of the ancient covenant"
                      referrerPolicy="no-referrer"
                      onError={() => setImgErr(true)}
                      className="w-full aspect-square object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-square bg-gradient-to-b from-[#1b1f2e] to-[#0e1119] flex items-center justify-center">
                      <Sword className="w-12 h-12 text-[#D4A359]" />
                    </div>
                  )}
                  <div className="p-4">
                    <div className="font-display text-sm font-bold text-[#F5EFE2]">
                      Aetherion Covenant Status
                    </div>
                    <p className="text-xs text-[#B6B0A0] mt-1">
                      {progress.aetherionUnlocked
                        ? 'Awakened. Covenant runes blaze gold near the Five Flames.'
                        : 'Dormant. Journey to Drakemoor’s Flame of Rebirth (Chapter 16) to claim Aetherion.'}
                    </p>
                  </div>
                </div>

                <div className="rounded bg-[#131722] border border-white/10 p-4 space-y-4">
                  <div>
                    <div className="text-xs font-medium text-[#C8C2B4] mb-2">Cloak Dye</div>
                    <div className="flex flex-wrap gap-2">
                      {CLOAK_SWATCHES.map((sw) => (
                        <button
                          key={sw.hex}
                          title={sw.label}
                          onClick={() => onUpdateCustomization({ ...c, cloakColor: sw.hex })}
                          style={{ backgroundColor: sw.hex }}
                          className={`w-7 h-7 rounded-full border-2 cursor-pointer ${
                            c.cloakColor === sw.hex ? 'border-[#F5D393] scale-110' : 'border-white/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#C8C2B4] mb-2">Hair Tone</div>
                    <div className="flex flex-wrap gap-2">
                      {HAIR_SWATCHES.map((sw) => (
                        <button
                          key={sw.hex}
                          title={sw.label}
                          onClick={() => onUpdateCustomization({ ...c, hairColor: sw.hex })}
                          style={{ backgroundColor: sw.hex }}
                          className={`w-7 h-7 rounded-full border-2 cursor-pointer ${
                            c.hairColor === sw.hex ? 'border-[#F5D393] scale-110' : 'border-white/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Earned Character Titles */}
                <div className="rounded bg-[#131722] border border-white/10 p-4 space-y-2.5">
                  <div className="text-xs font-semibold text-[#D4A359] flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5" /> Earned Titles ({unlockedTitles.length})
                  </div>
                  <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                    {unlockedTitles.map((t) => {
                      const active = progress.activeTitle === t;
                      return (
                        <button
                          key={t}
                          onClick={() => onEquipTitle?.(t)}
                          className={`w-full text-left px-2.5 py-1.5 rounded text-xs flex items-center justify-between gap-2 cursor-pointer border ${
                            active
                              ? 'bg-[#1F2536] border-[#D4A359] text-[#F5EFE2] font-semibold'
                              : 'bg-[#0F131D] border-white/8 text-[#BDB6A4] hover:text-white'
                          }`}
                        >
                          <span className="truncate">{t}</span>
                          {active && <Check className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Crafting & Equipment Upgrade Forge Tab */}
          {tab === 'forge' && (
            <div className="space-y-6">
              <div className="p-4 rounded bg-[#141926] border border-[#D4A359]/35 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2">
                    <Hammer className="w-4 h-4 text-[#D4A359]" />
                    Covenant Forge &amp; Crafting Bench
                  </h3>
                  <p className="text-xs text-[#B8B2A2] mt-0.5">
                    Temper gear (+5), Ascend (+8), or Eternal-Forge up to +10 using Crucible Eternal
                    Embers and imprint Fighting Style Specializations onto equipped gear.
                  </p>
                </div>
                <div className="font-mono-num text-xs text-[#F5D69B] flex flex-wrap items-center gap-2.5">
                  <span>{inv.gold} Gold</span>
                  <span>·</span>
                  <span className="text-[#5CC9B3]">{inv.aetherShards} Shards</span>
                  <span>·</span>
                  <span className="text-[#E2E8F0]">{progress.warMaterials?.dragonsteel ?? 0} Steel</span>
                  <span>·</span>
                  <span className="text-[#FB923C]">{progress.warMaterials?.emberCores ?? 0} Cores</span>
                  <span>·</span>
                  <span className="text-[#FDE047] font-bold">{eternalEmbers} Eternal Embers</span>
                  <span>·</span>
                  <span className="text-[#E9D5FF] font-bold">{covenantEssence} Covenant Essence</span>
                </div>
              </div>

              {/* Equipment Style Specialization Imprinting & Comparison */}
              <div className="p-4 rounded bg-[#121622] border border-[#D4A359]/30 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#F5B942]">
                      Style Specialization Imprinting (160g · 1 Shard)
                    </div>
                    <p className="text-[11px] text-[#B8B2A2] mt-0.5">
                      Imprint a permanent combat specialization onto your currently equipped weapon or armor.
                    </p>
                  </div>
                  <div className="text-[11px] font-mono-num text-[#9E9785]">
                    Equipped: <span className="text-[#F5EFE2]">{equippedWeapon.name} (+{equippedWeaponRank})</span> ·{' '}
                    <span className="text-[#5CC9B3]">{equippedArmor.name} (+{equippedArmorRank})</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(
                    [
                      {
                        kind: 'weapon' as const,
                        id: equippedWeapon.id,
                        name: equippedWeapon.name,
                        currentSpec: weaponSpecs[equippedWeapon.id],
                      },
                      {
                        kind: 'armor' as const,
                        id: equippedArmor.id,
                        name: equippedArmor.name,
                        currentSpec: armorSpecs[equippedArmor.id],
                      },
                    ]
                  ).map((slot) => (
                    <div key={slot.kind} className="p-3 rounded bg-[#0E1119] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#F5EFE2]">{slot.name}</span>
                        <span className="text-[11px] font-mono-num text-[#5CC9B3]">
                          {slot.currentSpec
                            ? EQUIPMENT_SPECIALIZATIONS.find((s) => s.styleId === slot.currentSpec)?.label ?? slot.currentSpec
                            : 'No Imprint'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {EQUIPMENT_SPECIALIZATIONS.map((spec) => {
                          const active = slot.currentSpec === spec.styleId;
                          const canPay = inv.gold >= spec.goldCost && inv.aetherShards >= spec.shardCost;
                          return (
                            <button
                              key={spec.styleId}
                              disabled={active || !canPay || !onImprintSpecialization}
                              onClick={() => onImprintSpecialization?.(slot.kind, slot.id, spec.styleId)}
                              className={`text-left p-2 rounded border text-[10px] transition-colors ${
                                active
                                  ? 'bg-[#1A2530] border-[#5CC9B3] text-[#CCFBF1] cursor-default'
                                  : canPay
                                  ? 'bg-[#141825] hover:bg-[#1E2436] border-white/10 text-[#DFD8C8] cursor-pointer'
                                  : 'bg-[#10131B] border-white/5 text-[#6E695E] cursor-not-allowed'
                              }`}
                            >
                              <div className="font-semibold" style={{ color: active ? '#5EEAD4' : spec.accentHex }}>
                                {spec.label}
                              </div>
                              <div className="text-[9px] text-[#A8A18F] mt-0.5 leading-snug">
                                {slot.kind === 'weapon' ? spec.weaponBonus : spec.armorBonus}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expansion XII — Five Flames Eternal Covenant Imprints */}
              <div className="p-4 rounded bg-[#141726] border border-[#F5B942]/40 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#FDE047] flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
                      Five Flames Eternal Imprints (Optional Ascended Forging)
                    </div>
                    <p className="text-[11px] text-[#B8B2A2] mt-0.5">
                      Channel Covenant Essence and Eternal Embers to etch a Living Promise onto your equipped weapon or armor with permanent stat bonuses.
                    </p>
                  </div>
                  <div className="text-[11px] font-mono-num text-[#E9D5FF]">
                    {covenantEssence} Essence · {eternalEmbers} Embers
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(
                    [
                      {
                        kind: 'weapon' as const,
                        id: equippedWeapon.id,
                        name: equippedWeapon.name,
                        baseStatLabel: `Atk ${equippedWeaponAtk}`,
                        currentImprint: weaponImprints[equippedWeapon.id],
                      },
                      {
                        kind: 'armor' as const,
                        id: equippedArmor.id,
                        name: equippedArmor.name,
                        baseStatLabel: `Def ${equippedArmorDef}`,
                        currentImprint: armorImprints[equippedArmor.id],
                      },
                    ]
                  ).map((slot) => (
                    <div key={slot.kind} className="p-3 rounded bg-[#0E1119] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#F5EFE2]">
                          {slot.name}{' '}
                          <span className="font-mono-num text-[11px] text-[#9E9785]">({slot.baseStatLabel})</span>
                        </span>
                        <span className="text-[11px] font-mono-num text-[#FDE047]">
                          {slot.currentImprint
                            ? ETERNAL_IMPRINTS.find((x) => x.id === slot.currentImprint)?.name ?? slot.currentImprint
                            : 'Unimprinted'}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {ETERNAL_IMPRINTS.map((imp) => {
                          const active = slot.currentImprint === imp.id;
                          const canPay =
                            inv.gold >= imp.costGold &&
                            covenantEssence >= imp.costEssence &&
                            eternalEmbers >= imp.costEternalEmbers;
                          return (
                            <button
                              key={imp.id}
                              disabled={active || !canPay || !onApplyEternalImprint}
                              onClick={() => onApplyEternalImprint?.(slot.kind, slot.id, imp.id)}
                              className={`w-full text-left p-2 rounded border text-[10px] transition-colors flex items-center justify-between gap-2 ${
                                active
                                  ? 'bg-[#261E12] border-[#FDE047] text-[#FEF3C7] cursor-default'
                                  : canPay
                                  ? 'bg-[#141825] hover:bg-[#1E2436] border-white/10 text-[#DFD8C8] cursor-pointer'
                                  : 'bg-[#10131B] border-white/5 text-[#6E695E] cursor-not-allowed'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="font-semibold" style={{ color: active ? '#FDE047' : imp.accentHex }}>
                                  {imp.name}
                                </div>
                                <div className="text-[9px] text-[#C8C2B4] mt-0.5">
                                  {slot.kind === 'weapon' ? imp.weaponBonus : imp.armorBonus}
                                </div>
                              </div>
                              <span className="font-mono-num text-[10px] shrink-0 text-[#D4A359]">
                                {active ? 'ETCHED' : `${imp.costGold}g · ${imp.costEssence}E · ${imp.costEternalEmbers}Emb`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expansion XIII: The Eternal Forge — Horizontal Specializations, Imprint Auras & Challenges */}
              <div className="p-4 rounded bg-[#121623] border border-[#5EEAD4]/35 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#5EEAD4] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> The Eternal Forge — Horizontal Mastery &amp; Imprint Auras
                    </div>
                    <p className="text-[11px] text-[#B8B2A2] mt-0.5">
                      Tune your weapon and armor with meaningful horizontal strengths &amp; trade-offs—no vertical power creep required.
                    </p>
                  </div>
                  <div className="text-[11px] font-mono-num text-[#D4A359]">
                    {inv.gold}g · {inv.aetherShards} Shards
                  </div>
                </div>

                {/* 7 Eternal Imprint Visual Aura Styles with Live Visual Preview */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[11px] font-semibold text-[#E8DFC8]">
                      Eternal Imprint Blade Aura Style (Visual Preview Before Applying)
                    </div>
                    {(() => {
                      const pv =
                        IMPRINT_VISUAL_STYLES.find((s) => s.id === previewAuraId) ?? IMPRINT_VISUAL_STYLES[0];
                      const alreadyEquipped = imprintVisualStyle === pv.id;
                      return (
                        <button
                          type="button"
                          disabled={alreadyEquipped}
                          onClick={() => onSelectImprintVisualStyle?.(pv.id)}
                          className={`px-3 py-1 rounded text-[11px] font-semibold border transition ${
                            alreadyEquipped
                              ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 cursor-default'
                              : 'border-amber-400 bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer'
                          }`}
                        >
                          {alreadyEquipped ? `Active: ${pv.name}` : `Apply "${pv.name}" to Blade`}
                        </button>
                      );
                    })()}
                  </div>

                  {(() => {
                    const pv =
                      IMPRINT_VISUAL_STYLES.find((s) => s.id === previewAuraId) ?? IMPRINT_VISUAL_STYLES[0];
                    return (
                      <div
                        className="p-3 rounded-lg border bg-[#0B0E16] flex items-center justify-between gap-4"
                        style={{ borderColor: `${pv.accentHex}70` }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                            style={{
                              borderColor: pv.accentHex,
                              background: `radial-gradient(circle, ${pv.accentHex}45 0%, #0B0E16 80%)`,
                            }}
                          >
                            <Sword className="w-5 h-5" style={{ color: pv.accentHex }} />
                          </div>
                          <div>
                            <div className="text-xs font-bold" style={{ color: pv.accentHex }}>
                              Previewing: {pv.name}
                            </div>
                            <div className="text-[11px] text-[#C8C3B6]">{pv.description}</div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono-num text-[#9E9785] shrink-0">
                          {equippedWeapon.name}
                        </span>
                      </div>
                    );
                  })()}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {IMPRINT_VISUAL_STYLES.map((style) => {
                      const active = imprintVisualStyle === style.id;
                      const previewing = previewAuraId === style.id;
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => setPreviewAuraId(style.id)}
                          className={`text-left p-2.5 rounded border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1B2233] border-[#FDE047]'
                              : previewing
                              ? 'bg-[#161E2E] border-sky-400/70'
                              : 'bg-[#0E1119] border-white/10 hover:border-white/25'
                          }`}
                        >
                          <div className="text-[11px] font-semibold flex items-center justify-between gap-1" style={{ color: style.accentHex }}>
                            <span>{style.name}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />}
                          </div>
                          <div className="text-[10px] text-[#A8A18F] mt-0.5">{style.description}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Expansion XIV — Named Equipment Builds (integrated with Combat Loadouts) */}
                {onSaveNamedBuild && (
                  <div className="p-3 rounded bg-[#0E1119] border border-amber-500/25 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold text-amber-200">
                          Named Equipment Builds ({(progress.namedEquipmentBuilds ?? []).length}/8)
                        </div>
                        <div className="text-[10px] text-[#9E9785]">
                          Save your current weapon, armor, style, traits, aura &amp; cosmetics as a named build for instant swapping.
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={newBuildName}
                          onChange={(e) => setNewBuildName(e.target.value)}
                          placeholder="e.g. Raid Breaker"
                          maxLength={28}
                          className="px-2.5 py-1 rounded bg-[#141825] border border-white/15 text-xs text-amber-50 placeholder:text-slate-500 w-36"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const trimmed = newBuildName.trim() || `Legend Build ${(progress.namedEquipmentBuilds ?? []).length + 1}`;
                            onSaveNamedBuild(trimmed);
                            setNewBuildName('');
                          }}
                          className="px-2.5 py-1 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] text-xs font-semibold cursor-pointer"
                        >
                          Save Build
                        </button>
                      </div>
                    </div>
                    {(progress.namedEquipmentBuilds ?? []).length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(progress.namedEquipmentBuilds ?? []).map((b) => (
                          <div key={b.id} className="p-2.5 rounded border border-white/10 bg-[#141825] flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-amber-100 truncate">{b.name}</div>
                              <div className="text-[10px] text-[#9E9785] truncate">
                                {b.imprintVisualStyle.replace('aura_', '').replace(/_/g, ' ')} · {b.weaponId} · {b.armorId}
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => onApplyNamedBuild?.(b.id)}
                                className="px-2 py-1 rounded bg-sky-500/20 border border-sky-400/40 text-[10px] font-semibold text-sky-100 hover:bg-sky-500/30 cursor-pointer"
                              >
                                Equip
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteNamedBuild?.(b.id)}
                                className="px-2 py-1 rounded bg-red-500/15 border border-red-400/30 text-[10px] font-semibold text-red-200 hover:bg-red-500/25 cursor-pointer"
                              >
                                Del
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Side-by-Side Horizontal Trait Comparison & Live Aura Preview */}
                {(() => {
                  const tA =
                    HORIZONTAL_EQUIPMENT_TRAITS.find((t) => t.id === compareTraitA) ??
                    HORIZONTAL_EQUIPMENT_TRAITS[0];
                  const tB =
                    HORIZONTAL_EQUIPMENT_TRAITS.find((t) => t.id === compareTraitB) ??
                    HORIZONTAL_EQUIPMENT_TRAITS[1];
                  const activeAuraDef =
                    IMPRINT_VISUAL_STYLES.find((a) => a.id === imprintVisualStyle) ??
                    IMPRINT_VISUAL_STYLES[0];
                  return (
                    <div className="p-3 rounded bg-[#0E1119] border border-sky-400/25 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-semibold text-sky-200 flex items-center gap-1.5">
                          <Scale className="w-3.5 h-3.5 text-sky-400" />
                          Side-by-Side Horizontal Trait Comparison (Balanced Trade-Offs · No Power Creep)
                        </div>
                        <span
                          className="px-2 py-0.5 rounded border text-[10px] font-semibold animate-pulse"
                          style={{
                            borderColor: activeAuraDef.accentHex,
                            color: activeAuraDef.accentHex,
                            backgroundColor: 'rgba(15, 23, 42, 0.85)',
                          }}
                        >
                          Live Aura: {activeAuraDef.name}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px]">
                        {[
                          { label: 'Trait A', val: compareTraitA, set: setCompareTraitA, def: tA },
                          { label: 'Trait B', val: compareTraitB, set: setCompareTraitB, def: tB },
                        ].map((col) => (
                          <div key={col.label} className="p-2.5 rounded bg-[#141825] border border-white/10 space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[#9E9785]">{col.label}</span>
                              <select
                                value={col.val}
                                onChange={(e) => col.set(e.target.value as HorizontalEquipmentTraitId)}
                                className="px-2 py-0.5 rounded bg-[#0E1119] border border-white/15 text-[11px] text-[#F5EFE2]"
                              >
                                {HORIZONTAL_EQUIPMENT_TRAITS.map((tr) => (
                                  <option key={tr.id} value={tr.id}>
                                    {tr.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="font-semibold text-xs" style={{ color: col.def.accentHex }}>
                              {col.def.name}
                            </div>
                            <div className="text-[10px] text-[#86EFAC]">+ {col.def.strengthText}</div>
                            <div className="text-[10px] text-[#FCA5A5]">− {col.def.tradeoffText}</div>
                            <div className="text-[10px] font-mono-num text-[#D4A359]">
                              Cost: {col.def.costGold}g · {col.def.costShards} Shards
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                {/* 6 Horizontal Equipment Traits */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(
                    [
                      {
                        kind: 'weapon' as const,
                        id: equippedWeapon.id,
                        name: equippedWeapon.name,
                        currentTrait: weaponTraits[equippedWeapon.id],
                      },
                      {
                        kind: 'armor' as const,
                        id: equippedArmor.id,
                        name: equippedArmor.name,
                        currentTrait: armorTraits[equippedArmor.id],
                      },
                    ]
                  ).map((slot) => (
                    <div key={slot.kind} className="p-3 rounded bg-[#0E1119] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#F5EFE2]">{slot.name}</span>
                        <span className="text-[10px] font-mono-num text-[#5EEAD4]">
                          {slot.currentTrait
                            ? HORIZONTAL_EQUIPMENT_TRAITS.find((t) => t.id === slot.currentTrait)?.name ?? slot.currentTrait
                            : 'Standard Balance'}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {HORIZONTAL_EQUIPMENT_TRAITS.map((tr) => {
                          const active = slot.currentTrait === tr.id;
                          const canPay = inv.gold >= tr.costGold && inv.aetherShards >= tr.costShards;
                          return (
                            <button
                              key={tr.id}
                              disabled={active || !canPay || !onApplyHorizontalTrait}
                              onClick={() => onApplyHorizontalTrait?.(slot.kind, slot.id, tr.id)}
                              className={`w-full text-left p-2 rounded border text-[10px] flex items-center justify-between gap-2 transition-colors ${
                                active
                                  ? 'bg-[#15242B] border-[#5EEAD4] text-[#CCFBF1] cursor-default'
                                  : canPay
                                  ? 'bg-[#141825] hover:bg-[#1E2436] border-white/10 text-[#DFD8C8] cursor-pointer'
                                  : 'bg-[#10131B] border-white/5 text-[#6E695E] cursor-not-allowed'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="font-semibold" style={{ color: active ? '#5EEAD4' : tr.accentHex }}>
                                  {tr.name}
                                </div>
                                <div className="text-[9px] text-[#86EFAC] mt-0.5">+ {tr.strengthText}</div>
                                <div className="text-[9px] text-[#FCA5A5]">− {tr.tradeoffText}</div>
                              </div>
                              <span className="font-mono-num text-[10px] shrink-0 text-[#D4A359]">
                                {active ? 'ACTIVE' : `${tr.costGold}g · ${tr.costShards}S`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 3 Equipment Mastery Challenges */}
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-[#E8DFC8]">Equipment Mastery Challenges</div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {EQUIPMENT_MASTERY_CHALLENGES.map((ch) => {
                      const status = ch.check(progress);
                      const claimed = completedEquipmentChallenges.includes(ch.id);
                      return (
                        <div key={ch.id} className="p-2.5 rounded bg-[#0E1119] border border-white/10 flex flex-col justify-between gap-2">
                          <div>
                            <div className="text-xs font-semibold text-[#F5EFE2]">{ch.title}</div>
                            <div className="text-[10px] text-[#A8A18F] mt-0.5">{ch.description}</div>
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-white/5">
                            <span className="text-[10px] font-mono-num text-[#D4A359]">
                              {status.current}/{status.target} · +{ch.rewardGold}g +{ch.rewardShards}S
                            </span>
                            {claimed ? (
                              <span className="text-[10px] font-semibold text-[#4ADE80] flex items-center gap-1">
                                <Check className="w-3 h-3" /> Claimed
                              </span>
                            ) : (
                              <button
                                disabled={!status.completed || !onClaimEquipmentChallenge}
                                onClick={() => onClaimEquipmentChallenge?.(ch.id)}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                  status.completed
                                    ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                    : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                                }`}
                              >
                                {status.completed ? 'Claim' : 'In Progress'}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Tempering, Ascension & Eternal Forging (+1 to +10) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                    Forge Swords (+5 Attack / +2 Magic · Up to Eternal +10)
                  </div>
                  {WEAPONS.filter(
                    (w) =>
                      w.unlockChapter <= progress.currentChapterIndex ||
                      inv.ownedWeapons.includes(w.id) ||
                      (w.isAetherion && progress.aetherionUnlocked)
                  ).map((w) => {
                    const rank = weaponUpgrades[w.id] ?? 0;
                    const goldCost = 70 + rank * 55;
                    const shardCost = rank >= 2 ? 2 : 1;
                    const ascCost = rank >= 5 && rank < 8 ? getAscensionCost(rank) : null;
                    const eternalCost = rank >= 8 && rank < 10 ? getEternalForgeCost(rank) : null;
                    const isMaxed = rank >= 10;
                    const canTemper = rank < 5 && inv.gold >= goldCost && inv.aetherShards >= shardCost;
                    const canAscend =
                      Boolean(ascCost) &&
                      inv.gold >= ascCost!.gold &&
                      inv.aetherShards >= ascCost!.shards &&
                      (progress.warMaterials?.dragonsteel ?? 0) >= ascCost!.dragonsteel &&
                      (progress.warMaterials?.emberCores ?? 0) >= ascCost!.emberCores;
                    const canEternal =
                      Boolean(eternalCost) &&
                      inv.gold >= eternalCost!.gold &&
                      inv.aetherShards >= eternalCost!.shards &&
                      (progress.warMaterials?.dragonsteel ?? 0) >= eternalCost!.dragonsteel &&
                      (progress.warMaterials?.emberCores ?? 0) >= eternalCost!.emberCores &&
                      eternalEmbers >= eternalCost!.eternalEmbers;
                    const spec = weaponSpecs[w.id];
                    return (
                      <div
                        key={w.id}
                        className="p-3.5 rounded bg-[#131722] border border-white/10 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#F5EFE2]">
                            {w.name}{' '}
                            <span
                              className={`font-mono-num text-xs ${
                                rank >= 9 ? 'text-[#FDE047]' : rank >= 6 ? 'text-[#C084FC]' : 'text-[#F5B942]'
                              }`}
                            >
                              +{rank}/10
                            </span>
                            {spec && (
                              <span className="ml-1.5 text-[10px] font-mono-num text-[#5CC9B3]">
                                · {EQUIPMENT_SPECIALIZATIONS.find((s) => s.styleId === spec)?.shortTag}
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-mono-num text-[#9E9785] mt-0.5">
                            Attack {w.damage + rank * 5}
                            {!isMaxed ? ` → ${w.damage + (rank + 1) * 5}` : ' (ETERNAL MAX)'}
                          </div>
                        </div>
                        {rank < 5 ? (
                          <button
                            disabled={!canTemper || !onUpgradeEquipment}
                            onClick={() => onUpgradeEquipment?.('weapon', w.id)}
                            className={`px-3 py-1.5 rounded text-xs font-semibold shrink-0 ${
                              canTemper
                                ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            Temper ({goldCost}g · {shardCost}s)
                          </button>
                        ) : ascCost ? (
                          <button
                            disabled={!canAscend || !onAscendEquipment}
                            onClick={() => onAscendEquipment?.('weapon', w.id)}
                            className={`px-2.5 py-1.5 rounded text-[11px] font-semibold shrink-0 ${
                              canAscend
                                ? 'bg-[#6D28D9] hover:bg-[#7C3AED] text-white cursor-pointer'
                                : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            Ascend +{rank + 1} ({ascCost.gold}g · {ascCost.dragonsteel} St · {ascCost.emberCores} Cr)
                          </button>
                        ) : eternalCost ? (
                          <button
                            disabled={!canEternal || !onEternalForgeEquipment}
                            onClick={() => onEternalForgeEquipment?.('weapon', w.id)}
                            className={`px-2.5 py-1.5 rounded text-[11px] font-bold shrink-0 ${
                              canEternal
                                ? 'bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-[#0B0D12] cursor-pointer'
                                : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            Eternal +{rank + 1} ({eternalCost.gold}g · {eternalCost.eternalEmbers} Emb)
                          </button>
                        ) : (
                          <span className="px-2.5 py-1.5 rounded bg-[#272011] border border-[#FDE047]/40 text-[#FDE047] text-xs font-bold shrink-0">
                            Eternal +10
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#5CC9B3]">
                    Forge Armor (+4 Defense / +4 Stamina · Up to Eternal +10)
                  </div>
                  {ARMORS.filter(
                    (a) =>
                      a.unlockChapter <= progress.currentChapterIndex ||
                      inv.ownedArmors.includes(a.id)
                  ).map((a) => {
                    const rank = armorUpgrades[a.id] ?? 0;
                    const goldCost = 70 + rank * 55;
                    const shardCost = rank >= 2 ? 2 : 1;
                    const ascCost = rank >= 5 && rank < 8 ? getAscensionCost(rank) : null;
                    const eternalCost = rank >= 8 && rank < 10 ? getEternalForgeCost(rank) : null;
                    const isMaxed = rank >= 10;
                    const canReinforce = rank < 5 && inv.gold >= goldCost && inv.aetherShards >= shardCost;
                    const canAscend =
                      Boolean(ascCost) &&
                      inv.gold >= ascCost!.gold &&
                      inv.aetherShards >= ascCost!.shards &&
                      (progress.warMaterials?.dragonsteel ?? 0) >= ascCost!.dragonsteel &&
                      (progress.warMaterials?.emberCores ?? 0) >= ascCost!.emberCores;
                    const canEternal =
                      Boolean(eternalCost) &&
                      inv.gold >= eternalCost!.gold &&
                      inv.aetherShards >= eternalCost!.shards &&
                      (progress.warMaterials?.dragonsteel ?? 0) >= eternalCost!.dragonsteel &&
                      (progress.warMaterials?.emberCores ?? 0) >= eternalCost!.emberCores &&
                      eternalEmbers >= eternalCost!.eternalEmbers;
                    const spec = armorSpecs[a.id];
                    return (
                      <div
                        key={a.id}
                        className="p-3.5 rounded bg-[#131722] border border-white/10 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#F5EFE2]">
                            {a.name}{' '}
                            <span
                              className={`font-mono-num text-xs ${
                                rank >= 9 ? 'text-[#FDE047]' : rank >= 6 ? 'text-[#C084FC]' : 'text-[#5CC9B3]'
                              }`}
                            >
                              +{rank}/10
                            </span>
                            {spec && (
                              <span className="ml-1.5 text-[10px] font-mono-num text-[#F5B942]">
                                · {EQUIPMENT_SPECIALIZATIONS.find((s) => s.styleId === spec)?.shortTag}
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-mono-num text-[#9E9785] mt-0.5">
                            Defense {a.defense + rank * 4}
                            {!isMaxed ? ` → ${a.defense + (rank + 1) * 4}` : ' (ETERNAL MAX)'}
                          </div>
                        </div>
                        {rank < 5 ? (
                          <button
                            disabled={!canReinforce || !onUpgradeEquipment}
                            onClick={() => onUpgradeEquipment?.('armor', a.id)}
                            className={`px-3 py-1.5 rounded text-xs font-semibold shrink-0 ${
                              canReinforce
                                ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            Reinforce ({goldCost}g · {shardCost}s)
                          </button>
                        ) : ascCost ? (
                          <button
                            disabled={!canAscend || !onAscendEquipment}
                            onClick={() => onAscendEquipment?.('armor', a.id)}
                            className={`px-2.5 py-1.5 rounded text-[11px] font-semibold shrink-0 ${
                              canAscend
                                ? 'bg-[#6D28D9] hover:bg-[#7C3AED] text-white cursor-pointer'
                                : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            Ascend +{rank + 1} ({ascCost.gold}g · {ascCost.dragonsteel} St · {ascCost.emberCores} Cr)
                          </button>
                        ) : eternalCost ? (
                          <button
                            disabled={!canEternal || !onEternalForgeEquipment}
                            onClick={() => onEternalForgeEquipment?.('armor', a.id)}
                            className={`px-2.5 py-1.5 rounded text-[11px] font-bold shrink-0 ${
                              canEternal
                                ? 'bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-[#0B0D12] cursor-pointer'
                                : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            Eternal +{rank + 1} ({eternalCost.gold}g · {eternalCost.eternalEmbers} Emb)
                          </button>
                        ) : (
                          <span className="px-2.5 py-1.5 rounded bg-[#272011] border border-[#FDE047]/40 text-[#FDE047] text-xs font-bold shrink-0">
                            Eternal +10
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {(progress.forgingHistory ?? []).length > 0 && (
                <div className="p-3.5 rounded bg-[#111520] border border-white/10 space-y-1.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D4A359]">
                    Recent Covenant Forging Ledger
                  </div>
                  <div className="space-y-1 max-h-28 overflow-y-auto">
                    {(progress.forgingHistory ?? []).slice(0, 8).map((entry) => (
                      <div key={entry.id} className="text-xs text-[#C8C3B6] font-mono-num flex items-center justify-between gap-2">
                        <span>
                          · {entry.itemLabel} (+{entry.rank})
                          {entry.spec ? ` · ${entry.spec.replace('_', ' ')}` : ''}
                        </span>
                        <span className="text-[10px] text-[#8E8778] shrink-0">{entry.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Crafting Recipes */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#F5D69B] mb-3">
                  Crafting Schematics &amp; Relics
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {CRAFTING_RECIPES.map((rec) => {
                    const unlocked = rec.unlockedByDefault || unlockedRecipes.includes(rec.id);
                    const alreadyOwnedUnique =
                      (rec.id === 'recipe_diving_charm_t2' && (inv.divingCharmTier ?? 0) >= 2) ||
                      (Boolean(rec.cosmeticId) && unlockedCosmetics.includes(rec.cosmeticId!));
                    const canAfford =
                      unlocked &&
                      !alreadyOwnedUnique &&
                      inv.gold >= rec.goldCost &&
                      inv.aetherShards >= rec.shardCost;
                    return (
                      <div
                        key={rec.id}
                        className={`p-4 rounded border flex flex-col justify-between gap-3 ${
                          unlocked
                            ? 'bg-[#131722] border-white/10'
                            : 'bg-[#10131C] border-white/6 opacity-65'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#F5EFE2]">
                              {rec.name}
                            </span>
                            {!unlocked ? (
                              <Lock className="w-3.5 h-3.5 text-[#8E8878]" />
                            ) : alreadyOwnedUnique ? (
                              <span className="text-xs text-[#5CC9B3] font-semibold">Crafted</span>
                            ) : null}
                          </div>
                          <div className="text-xs text-[#5CC9B3] mt-1">{rec.effectText}</div>
                          <p className="text-xs text-[#A8A18F] mt-1">
                            {unlocked ? rec.description : `Unlock: ${rec.unlockHint}`}
                          </p>
                        </div>
                        <button
                          disabled={!canAfford || !onCraftRecipe}
                          onClick={() => onCraftRecipe?.(rec.id)}
                          className={`w-full py-2 rounded text-xs font-semibold ${
                            alreadyOwnedUnique
                              ? 'bg-[#182226] text-[#5CC9B3] cursor-default'
                              : canAfford
                              ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                              : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                          }`}
                        >
                          {alreadyOwnedUnique
                            ? 'Already Forged'
                            : !unlocked
                            ? 'Recipe Locked'
                            : `Craft (${rec.goldCost} Gold · ${rec.shardCost} Shards)`}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Wardrobe Transmog Tab (Visuals Separate From Stats) */}
          {tab === 'wardrobe' && (
            <div className="space-y-6">
              <div className="p-4 rounded bg-[#131722] border border-[#D4A359]/30 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-display text-sm font-bold text-[#F5EFE2]">
                    Appearance Wardrobe (Separate from Gear Stats)
                  </div>
                  <p className="text-xs text-[#A8A18F] mt-0.5">
                    Equip any unlocked regalia, blade visual, or cloak clasp while keeping your
                    strongest equipped weapon and armor stats active.
                  </p>
                </div>
                <span className="font-mono-num text-xs text-[#F5D69B]">
                  {unlockedCosmetics.length}/{ALL_COSMETIC_ITEMS.length} Unlocked
                </span>
              </div>

              {/* Expansion XV — Legendary Fighting-Style Visual Collections (4) */}
              <div className="p-4 rounded bg-[#121622] border border-amber-400/30 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-display text-sm font-bold text-amber-100">
                      Legendary Fighting-Style Visual Collections (4 Pure Cosmetic Ensembles)
                    </div>
                    <p className="text-xs text-[#A8A18F] mt-0.5">
                      Apply a cohesive outfit, blade illusion, cloak dye, and weapon aura inspired by each Fighting Style without changing your stats.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {LEGENDARY_STYLE_COLLECTIONS.map((col) => {
                    const unlocked = col.checkUnlocked(progress);
                    return (
                      <div
                        key={col.id}
                        className={`p-3.5 rounded border flex flex-col justify-between gap-2.5 ${
                          unlocked
                            ? 'bg-[#161B2A] border-amber-400/35'
                            : 'bg-[#10131C] border-white/8 opacity-75'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold uppercase" style={{ color: col.accentHex }}>
                              {col.themeLabel}
                            </span>
                            <span className={`text-[10px] font-semibold ${unlocked ? 'text-emerald-300' : 'text-[#8E8878]'}`}>
                              {unlocked ? 'Unlocked' : 'Locked'}
                            </span>
                          </div>
                          <div className="font-display text-sm font-bold text-[#F5EFE2] mt-0.5">
                            {col.name}
                          </div>
                          <p className="text-[11px] text-[#B6B0A0] mt-1">
                            {unlocked ? col.setBonusNote : `Requirement: ${col.requirementLabel}`}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={!unlocked || !onApplyStyleCollection}
                          onClick={() => onApplyStyleCollection?.(col.id)}
                          className={`w-full py-1.5 rounded text-xs font-semibold ${
                            unlocked
                              ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                              : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                          }`}
                        >
                          {unlocked ? 'Apply Visual Ensemble' : 'Complete Milestone to Unlock'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Expansion XV — Named Visual Presets (Independent of Combat Loadouts) */}
              {onSaveVisualPreset && (
                <div className="p-4 rounded bg-[#121622] border border-sky-400/30 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-display text-sm font-bold text-sky-100">
                        Named Visual Presets ({(progress.namedVisualPresets ?? []).length} Saved Looks)
                      </div>
                      <p className="text-xs text-[#A8A18F] mt-0.5">
                        Save &amp; switch favorite cosmetic ensembles independently of your combat stats and equipment loadouts.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={newVisualPresetName}
                        onChange={(e) => setNewVisualPresetName(e.target.value)}
                        placeholder="e.g. Royal Archivist"
                        maxLength={28}
                        className="px-2.5 py-1 rounded bg-[#0E1119] border border-white/15 text-xs text-amber-50 placeholder:text-slate-500 w-40"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const trimmed =
                            newVisualPresetName.trim() ||
                            `Visual Look ${(progress.namedVisualPresets ?? []).length + 1}`;
                          onSaveVisualPreset(trimmed);
                          setNewVisualPresetName('');
                        }}
                        className="px-3 py-1 rounded bg-sky-500 hover:bg-sky-400 text-[#0B0D12] text-xs font-semibold cursor-pointer"
                      >
                        Save Look
                      </button>
                    </div>
                  </div>
                  {(progress.namedVisualPresets ?? []).length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {(progress.namedVisualPresets ?? []).map((vp) => (
                        <div
                          key={vp.id}
                          className="p-2.5 rounded bg-[#0E1119] border border-white/10 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-amber-100 truncate">{vp.name}</div>
                            <div className="text-[10px] text-[#9E9785] truncate">
                              {(vp.imprintVisualStyle ?? 'aura_radiant_filigree').replace('aura_', '').replace(/_/g, ' ')}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onApplyVisualPreset?.(vp.id)}
                              className="px-2 py-1 rounded bg-sky-500/20 border border-sky-400/40 text-[10px] font-semibold text-sky-100 hover:bg-sky-500/30 cursor-pointer"
                            >
                              Wear
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteVisualPreset?.(vp.id)}
                              className="px-2 py-1 rounded bg-red-500/15 border border-red-400/30 text-[10px] font-semibold text-red-200 hover:bg-red-500/25 cursor-pointer"
                            >
                              Del
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {renderCosmeticSlot(
                'outfit',
                'Armor & Regalia Appearance',
                c.cosmeticOutfitId ?? 'outfit_default',
                (id) => onUpdateCustomization({ ...c, cosmeticOutfitId: id })
              )}

              {renderCosmeticSlot(
                'blade_style',
                'Blade Visual Styles',
                c.cosmeticBladeId ?? 'blade_default',
                (id) => onUpdateCustomization({ ...c, cosmeticBladeId: id })
              )}

              {renderCosmeticSlot(
                'accessory',
                'Cloak Clasps & Royal Crests',
                c.cosmeticAccessoryId ?? 'accessory_none',
                (id) => onUpdateCustomization({ ...c, cosmeticAccessoryId: id })
              )}
            </div>
          )}

          {tab === 'pouch' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded bg-[#131722] border border-[#D4A359]/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Coins className="w-6 h-6 text-[#F5B942]" />
                    <div>
                      <div className="text-xs text-[#9E9785]">Coin Purse</div>
                      <div className="font-mono-num text-xl font-bold text-[#F5EFE2]">
                        {inv.gold} Gold
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded bg-[#131722] border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-[#5CC9B3]" />
                    <div>
                      <div className="text-xs text-[#9E9785]">Aether Shards</div>
                      <div className="font-mono-num text-xl font-bold text-[#F5EFE2]">
                        {inv.aetherShards}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#A8A18F]">65g each</span>
                </div>

                <div className="p-4 rounded bg-[#131722] border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#9E9785]">Underwater Blessing</div>
                    <div className="text-sm font-semibold text-[#F5EFE2] mt-0.5">
                      {(inv.divingCharmTier ?? 0) >= 2
                        ? 'Abyssal Tide-Singer Charm (Tier II)'
                        : inv.hasDivingCharm
                        ? 'Tide-Singer’s Charm (Tier I)'
                        : 'No Diving Charm'}
                    </div>
                    <div className="text-[11px] text-[#5EEAD4]">
                      {(inv.divingCharmTier ?? 0) >= 2
                        ? '3x Deep-Dive Breath & +25% Swim Speed'
                        : inv.hasDivingCharm
                        ? '2x Deep-Dive Breath · Upgrade at Forge'
                        : 'Sold by Lyra in Silverwyn or Craft at Forge'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded bg-[#131722] border border-[#E2E8F0]/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-[#CBD5E1]" />
                    <div>
                      <div className="text-xs text-[#9E9785]">Tempered Dragonsteel</div>
                      <div className="font-mono-num text-lg font-bold text-[#F5EFE2]">
                        {progress.warMaterials?.dragonsteel ?? 0}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#A8A18F]">War Encounters · Rank 4–5 Dragon</span>
                </div>

                <div className="p-4 rounded bg-[#131722] border border-[#FB923C]/25 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Flame className="w-5 h-5 text-[#FB923C]" />
                    <div>
                      <div className="text-xs text-[#9E9785]">Volcanic Ember Cores</div>
                      <div className="font-mono-num text-lg font-bold text-[#F5EFE2]">
                        {progress.warMaterials?.emberCores ?? 0}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#A8A18F]">War Encounters · Rank 4–5 Dragon</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    kind: 'health' as const,
                    name: 'Crimson Vitality Draught',
                    count: inv.healthPotions,
                    effect: 'Restores +75 Vitality (Hotkey V)',
                    color: '#E05252',
                  },
                  {
                    kind: 'magic' as const,
                    name: 'Silverwyn Aether Elixir',
                    count: inv.magicElixirs,
                    effect: 'Restores +75 Aether Magic (Hotkey G)',
                    color: '#5FA3F5',
                  },
                  {
                    kind: 'stamina' as const,
                    name: 'Thornhelm Pine Tonic',
                    count: inv.staminaTonics,
                    effect: 'Restores Full Stamina Immediately',
                    color: '#5CC9B3',
                  },
                ].map((pot) => (
                  <div
                    key={pot.kind}
                    className="p-4 rounded bg-[#131722] border border-white/10 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <FlaskConical className="w-5 h-5" style={{ color: pot.color }} />
                        <span className="font-mono-num text-sm font-bold text-[#F4EFE4]">
                          × {pot.count}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-2">
                        {pot.name}
                      </h3>
                      <p className="text-xs text-[#A8A18F] mt-1">{pot.effect}</p>
                    </div>

                    <button
                      disabled={pot.count <= 0}
                      onClick={() => onUseConsumable(pot.kind)}
                      className={`w-full py-2 rounded text-xs font-semibold transition-colors ${
                        pot.count > 0
                          ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                          : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                      }`}
                    >
                      Drink Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Legendary Fighting Styles (Expansion IX) */}
          {tab === 'styles' && (
            <div className="space-y-5">
              <div className="p-4 rounded bg-[#131722] border border-[#D4A359]/35">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                  The Art of Legendary Combat · Four Fighting Styles
                </div>
                <p className="text-xs sm:text-sm text-[#C8C3B6] mt-1">
                  Master four distinct martial stances tailored to speed, guard-breaking poise,
                  spell-blade flow, or coordinated dragon guardianship. Switch freely anytime and
                  upgrade each style up to Rank 5.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FIGHTING_STYLES.map((st) => {
                  const unlocked = unlockedStyles.includes(st.id);
                  const active = activeStyleId === st.id;
                  const rank = styleRanks[st.id] ?? 1;
                  const bonuses = getFightingStyleBonuses(st.id, rank);
                  const upCost = getStyleUpgradeCost(rank);
                  const canUnlock = inv.gold >= st.unlockCostGold && inv.aetherShards >= st.unlockCostShards;
                  const canUpgrade = unlocked && rank < st.maxRank && inv.gold >= upCost.gold && inv.aetherShards >= upCost.shards;

                  return (
                    <div
                      key={st.id}
                      className={`p-4 rounded border flex flex-col justify-between gap-4 ${
                        active
                          ? 'bg-[#171E2E] border-[#D4A359]'
                          : unlocked
                          ? 'bg-[#131722] border-white/12'
                          : 'bg-[#10131C] border-white/8'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div
                              className="text-[11px] font-semibold uppercase tracking-wider"
                              style={{ color: st.accentHex }}
                            >
                              {st.subtitle}
                            </div>
                            <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-0.5">
                              {st.name}
                            </h3>
                          </div>
                          <span
                            className="font-mono-num text-xs px-2 py-0.5 rounded bg-[#0E1119] border border-white/10"
                            style={{ color: unlocked ? st.accentHex : '#8E8878' }}
                          >
                            {unlocked ? `Rank ${rank}/${st.maxRank}` : 'Locked'}
                          </span>
                        </div>

                        <p className="text-xs text-[#C8C3B6] leading-relaxed">{st.description}</p>
                        <div className="p-2.5 rounded bg-[#0E1119] border border-white/8 text-[11px] text-[#F5D69B]">
                          {st.signaturePerk}
                        </div>

                        <div className="grid grid-cols-3 gap-1.5 font-mono-num text-[11px]">
                          <div className="p-1.5 rounded bg-[#0E1119] text-center">
                            <div className="text-[#9E9785] text-[10px]">Speed</div>
                            <div className="text-[#F5EFE2] font-bold">
                              {Math.round(bonuses.attackSpeedMult * 100)}%
                            </div>
                          </div>
                          <div className="p-1.5 rounded bg-[#0E1119] text-center">
                            <div className="text-[#9E9785] text-[10px]">Heavy / Stagger</div>
                            <div className="text-[#F5EFE2] font-bold">
                              {Math.round(bonuses.heavyDamageMult * 100)}% / {Math.round(bonuses.staggerMult * 100)}%
                            </div>
                          </div>
                          <div className="p-1.5 rounded bg-[#0E1119] text-center">
                            <div className="text-[#9E9785] text-[10px]">Synergy / Cost</div>
                            <div className="text-[#F5EFE2] font-bold">
                              {Math.round(bonuses.synergyGainMult * 100)}% / {Math.round(bonuses.magicCostMult * 100)}%
                            </div>
                          </div>
                        </div>

                        {/* Tier I & Tier II Style Signature Moves (8 Total — Unleash & Branch with [R]) */}
                        <div className="space-y-2">
                          {getStyleSignaturesForStyle(st.id).map((sig, sIdx) => {
                            const sigUnlocked = unlockedSignatures.includes(sig.id);
                            const sigEquipped = activeSignatureId === sig.id;
                            const canUnlockSig =
                              !sigUnlocked &&
                              inv.gold >= sig.unlockCostGold &&
                              inv.aetherShards >= sig.unlockCostShards;
                            const branchName = SIGNATURE_BRANCH_LABELS[sig.id] ?? 'Follow-Up';
                            return (
                              <div
                                key={sig.id}
                                className="p-2.5 rounded bg-[#0D1018] border border-white/10 space-y-1.5"
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px]">
                                  <span className="font-semibold" style={{ color: sig.accentHex }}>
                                    {sIdx === 0 ? 'Tier I' : 'Tier II'} [R]: {sig.name}
                                  </span>
                                  <span className="font-mono-num text-[#9E9785]">
                                    {sig.momentumCost} Mom · {sig.cooldownSec}s CD
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#B6B0A0] leading-snug">{sig.description}</p>
                                <div className="text-[10px] text-[#5EEAD4]">
                                  Branch Follow-Up [R within 2.5s]: {branchName}
                                </div>
                                <button
                                  disabled={sigEquipped || (!sigUnlocked && !canUnlockSig)}
                                  onClick={() => onUnlockOrSelectSignature?.(sig.id)}
                                  className={`w-full py-1.5 px-2.5 rounded text-[11px] font-semibold ${
                                    sigEquipped
                                      ? 'bg-[#1D2434] text-[#5CC9B3] border border-[#5CC9B3]/40 cursor-default'
                                      : sigUnlocked
                                      ? 'bg-[#1B2435] hover:bg-[#26334A] text-[#F5EFE2] border border-white/15 cursor-pointer'
                                      : canUnlockSig
                                      ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                      : 'bg-[#161924] text-[#6E695E] cursor-not-allowed'
                                  }`}
                                >
                                  {sigEquipped
                                    ? 'Equipped Signature [R]'
                                    : sigUnlocked
                                    ? 'Equip Signature Move'
                                    : `Unlock Signature (${sig.unlockCostGold}g · ${sig.unlockCostShards} Shards)`}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {unlocked ? (
                          <>
                            <button
                              disabled={active}
                              onClick={() => onSelectFightingStyle?.(st.id)}
                              className={`flex-1 py-2 px-3 rounded text-xs font-semibold ${
                                active
                                  ? 'bg-[#21293B] text-[#D4A359] border border-[#D4A359]/40 cursor-default'
                                  : 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                              }`}
                            >
                              {active ? 'Active Stance' : 'Adopt Stance'}
                            </button>
                            <button
                              disabled={!canUpgrade}
                              onClick={() => onUnlockOrUpgradeStyle?.(st.id)}
                              className={`flex-1 py-2 px-3 rounded text-xs font-semibold ${
                                rank >= st.maxRank
                                  ? 'bg-[#171C28] text-[#5CC9B3] cursor-default'
                                  : canUpgrade
                                  ? 'bg-[#1D2838] hover:bg-[#28364C] border border-[#38BDF8]/50 text-[#E0F2FE] cursor-pointer'
                                  : 'bg-[#171B26] text-[#6E695E] cursor-not-allowed'
                              }`}
                            >
                              {rank >= st.maxRank
                                ? 'Mastered'
                                : `Rank ${rank + 1} (${upCost.gold}g · ${upCost.shards} Shards)`}
                            </button>
                          </>
                        ) : (
                          <button
                            disabled={!canUnlock}
                            onClick={() => onUnlockOrUpgradeStyle?.(st.id)}
                            className={`w-full py-2 px-3 rounded text-xs font-semibold ${
                              canUnlock
                                ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                : 'bg-[#171B26] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            Unlock Style ({st.unlockCostGold} Gold · {st.unlockCostShards} Shards)
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Legendary Mastery Track + 4-Path Skill Tree + Combat Records */}
          {tab === 'skills' && (
            <div className="space-y-6">
              {/* Expansion XI — Legendary Hero Mastery Track & Passive Specializations */}
              <div className="p-4 rounded bg-[#141825] border border-[#D4A359]/45 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#F5B942] flex items-center gap-1.5">
                      <Crown className="w-3.5 h-3.5" />
                      Legendary Mastery · Rank {masteryInfo.rank} · {masteryInfo.rankTitle}
                    </div>
                    <p className="text-xs text-[#C2BCB0] mt-0.5">
                      Earn Mastery XP from levels, bosses, Crucible rematches, chambers, and Sky Monoliths to unlock permanent passive specializations.
                    </p>
                  </div>
                  <div className="text-right font-mono-num text-xs shrink-0">
                    <div className="text-[#FDE047] font-bold">
                      {masteryInfo.availablePoints} Mastery Pt{masteryInfo.availablePoints === 1 ? '' : 's'} Ready
                    </div>
                    <div className="text-[#9E9785]">
                      {masteryInfo.currentRankXp}/{masteryInfo.nextRankXp} Mastery XP
                    </div>
                  </div>
                </div>

                <div className="h-1.5 w-full rounded bg-[#1E2434] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#D4A359] to-[#FDE047]"
                    style={{
                      width: `${Math.min(100, (masteryInfo.currentRankXp / Math.max(1, masteryInfo.nextRankXp)) * 100)}%`,
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  {MASTERY_SPECIALIZATIONS.map((spec) => {
                    const specNodes = LEGENDARY_MASTERY_NODES.filter((n) => n.specialization === spec.id);
                    return (
                      <div
                        key={spec.id}
                        className="p-3 rounded bg-[#0E1119] border border-white/10 space-y-2"
                      >
                        <div>
                          <div className="text-xs font-bold" style={{ color: spec.accentHex }}>
                            {spec.name}
                          </div>
                          <div className="text-[10px] text-[#8E897B] leading-snug">{spec.subtitle}</div>
                        </div>
                        {specNodes.map((node) => {
                          const owned = unlockedMasteryNodes.includes(node.id);
                          const canUnlock =
                            !owned &&
                            masteryInfo.rank >= node.requiredRank &&
                            masteryInfo.availablePoints >= node.pointCost;
                          return (
                            <div
                              key={node.id}
                              className={`p-2 rounded border text-[11px] space-y-1 ${
                                owned
                                  ? 'bg-[#162226] border-[#5CC9B3]/50'
                                  : 'bg-[#131722] border-white/8'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-semibold text-[#F5EFE2] leading-tight">
                                  {node.name}
                                </span>
                                <span className="font-mono-num text-[9px] text-[#9E9785] shrink-0">
                                  T{node.tier}
                                </span>
                              </div>
                              <div className="text-[10px] text-[#5EEAD4] leading-snug">
                                {node.effectText}
                              </div>
                              <button
                                disabled={owned || !canUnlock || !onUnlockMasteryNode}
                                onClick={() => onUnlockMasteryNode?.(node.id)}
                                className={`w-full py-1 px-2 rounded text-[10px] font-semibold ${
                                  owned
                                    ? 'bg-[#132624] text-[#5CC9B3] cursor-default'
                                    : canUnlock
                                    ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                    : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                                }`}
                              >
                                {owned
                                  ? 'Active'
                                  : masteryInfo.rank < node.requiredRank
                                  ? `Req. Rank ${node.requiredRank}`
                                  : `Unlock (${node.pointCost} Pt)`}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                {/* Rare Legendary Mastery Challenges */}
                <div className="pt-3 border-t border-white/10 space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#F5D69B]">
                    Rare Mastery Challenges ({claimedMasteryChallenges.length}/{MASTERY_CHALLENGES.length})
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {MASTERY_CHALLENGES.map((ch) => {
                      const st = ch.check(progress);
                      const claimed = claimedMasteryChallenges.includes(ch.id);
                      return (
                        <div
                          key={ch.id}
                          className={`p-3 rounded border flex flex-col justify-between gap-2 ${
                            claimed
                              ? 'bg-[#132122] border-[#5CC9B3]/45'
                              : st.completed
                              ? 'bg-[#211B12] border-[#F5B942]/60'
                              : 'bg-[#0E1119] border-white/10'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-1 text-xs">
                              <span className="font-semibold text-[#F5EFE2]">{ch.title}</span>
                              <span className="font-mono-num text-[10px] text-[#F5D69B]">
                                {st.current}/{st.target}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#A8A18F] mt-1 leading-snug">
                              {ch.description}
                            </p>
                            <div className="text-[10px] font-mono-num text-[#5CC9B3] mt-1.5">
                              +{ch.rewardGold}g · +{ch.rewardShards} Shards · +{ch.rewardEternalEmbers} Embers · Title “{ch.rewardTitle}”
                            </div>
                          </div>
                          <button
                            disabled={claimed || !st.completed || !onClaimMasteryChallenge}
                            onClick={() => onClaimMasteryChallenge?.(ch.id)}
                            className={`w-full py-1.5 rounded text-[11px] font-semibold ${
                              claimed
                                ? 'bg-[#142525] text-[#5CC9B3] cursor-default'
                                : st.completed
                                ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                : 'bg-[#171B26] text-[#6E695E] cursor-not-allowed'
                            }`}
                          >
                            {claimed ? 'Mastery Reward Claimed' : st.completed ? 'Claim Mastery Reward' : ch.goalLabel}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Hero Combat Mastery Techniques */}
              <div className="p-4 rounded bg-[#131722] border border-[#D4A359]/35 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#F5EFE2] flex items-center gap-2">
                      <Sword className="w-4 h-4 text-[#D4A359]" />
                      Hero Combat Mastery Techniques ({(progress.unlockedTechniques ?? []).length}/
                      {COMBAT_TECHNIQUES.length})
                    </h3>
                    <p className="text-xs text-[#A8A18F] mt-0.5">
                      Unlock advanced sword chains, Riposte Flash, Spell-Blade Infusion, Aerial
                      Plunge Smash, and Dragon/Signature arts through War Encounters or Training Drills.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {COMBAT_TECHNIQUES.map((tech) => {
                    const unlocked = (progress.unlockedTechniques ?? []).includes(tech.id);
                    return (
                      <div
                        key={tech.id}
                        className={`p-3 rounded border text-xs ${
                          unlocked
                            ? 'bg-[#182030] border-[#D4A359]/50'
                            : 'bg-[#0E1119] border-white/8 opacity-70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#F5EFE2]">{tech.name}</span>
                          <span
                            className={`text-[10px] font-mono-num ${
                              unlocked ? 'text-[#5CC9B3]' : 'text-[#8E8878]'
                            }`}
                          >
                            {unlocked ? 'ACTIVE' : 'LOCKED'}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono-num text-[#F5B942] mt-0.5">
                          {tech.inputHint}
                        </div>
                        <p className="text-[11px] text-[#BDB6A4] mt-1 leading-snug">
                          {unlocked ? tech.description : tech.unlockHint}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Legendary Combat Records */}
              <div className="p-4 rounded bg-[#121621] border border-white/10 space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                  Eldoria Career Combat Records
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-center">
                  {[
                    { label: 'Foes Defeated', value: progress.combatRecords?.totalEnemiesDefeated ?? 0, color: '#F5EFE2' },
                    { label: 'Boss Victories', value: Math.max(progress.combatRecords?.bossVictories ?? 0, progress.defeatedBosses.length), color: '#F59E0B' },
                    { label: 'Perfect Parries', value: progress.combatRecords?.perfectParries ?? 0, color: '#5CC9B3' },
                    { label: 'Perfect Dodges', value: progress.combatRecords?.perfectDodges ?? 0, color: '#60A5FA' },
                    { label: 'Longest Combo', value: progress.combatRecords?.longestCombo ?? 0, color: '#F43F5E' },
                    { label: 'Best Accuracy', value: `${progress.combatRecords?.highestAccuracyPct ?? 0}%`, color: '#38BDF8' },
                    { label: 'Signature Arts', value: progress.combatRecords?.signatureMovesUsed ?? 0, color: '#C084FC' },
                    { label: 'Branches Landed', value: progress.combatRecords?.signatureBranchesLanded ?? 0, color: '#5EEAD4' },
                    { label: 'Weaknesses Found', value: (progress.discoveredBossWeaknesses ?? []).length, color: '#FDE047' },
                    { label: 'Arcane Interrupts', value: progress.combatRecords?.arcaneInterrupts ?? 0, color: '#A78BFA' },
                    { label: 'Team Finishers', value: progress.combatRecords?.teamFinishersExecuted ?? 0, color: '#F97316' },
                    { label: 'War Victories', value: progress.combatRecords?.warEncountersCleared ?? 0, color: '#F5B942' },
                  ].map((rec) => (
                    <div
                      key={rec.label}
                      className="p-2.5 rounded bg-[#0E1119] border border-white/8"
                    >
                      <div
                        className="font-mono-num text-base font-bold"
                        style={{ color: rec.color }}
                      >
                        {rec.value}
                      </div>
                      <div className="text-[10px] text-[#9E9785] mt-0.5">{rec.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4-Path Skill Tree Header + Safe Respec */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#D4A359]">
                  Four-Path Hero Skill Tree ({progress.skillPoints} Skill Points Available)
                </div>
                {onResetSkills && (
                  <button
                    disabled={spentSkillPoints <= 0}
                    onClick={onResetSkills}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-semibold ${
                      spentSkillPoints > 0
                        ? 'bg-[#1C1822] hover:bg-[#292234] border-[#D4A359]/45 text-[#F5D69B] cursor-pointer'
                        : 'bg-[#12151E] border-white/8 text-[#6E695E] cursor-not-allowed'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Skill Tree (Refund {spentSkillPoints} Pts · Keeps Achievements)
                  </button>
                )}
              </div>

              {(['Sword Mastery', 'Elemental Mastery', 'Dragon Bond', 'Exploration'] as const).map((pathKey) => {
                const meta = SKILL_PATH_META[pathKey];
                const PathIcon = meta.icon;
                const pathSkills = SKILLS.filter((sk) => sk.path === pathKey);
                if (pathSkills.length === 0) return null;
                return (
                  <div key={pathKey} className="space-y-3">
                    <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <PathIcon className="w-4 h-4" />
                        <h3
                          className="font-display text-sm sm:text-base font-bold"
                          style={{ color: meta.color }}
                        >
                          {meta.label}
                        </h3>
                        <span className="text-xs text-[#8E897B]">· {meta.subtitle}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {pathSkills.map((sk) => {
                        const rank = progress.skills[sk.id] ?? 1;
                        const canUpgrade = progress.skillPoints > 0 && rank < sk.maxRank;
                        const nextPreview =
                          rank < sk.maxRank ? sk.nextRankPreviews?.[rank] ?? sk.effectPerRank : null;
                        return (
                          <div
                            key={sk.id}
                            className="p-4 rounded bg-[#131722] border border-white/10 flex flex-col justify-between gap-3.5"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="font-display text-base font-bold text-[#F5EFE2]">
                                  {sk.name}
                                </h4>
                                <span className="font-mono-num text-xs text-[#D4A359]">
                                  Rank {rank} / {sk.maxRank}
                                </span>
                              </div>

                              {/* Rank progress pips */}
                              <div className="flex items-center gap-1 mt-2">
                                {Array.from({ length: sk.maxRank }).map((_, idx) => (
                                  <div
                                    key={idx}
                                    className="h-1.5 flex-1 rounded-sm"
                                    style={{
                                      backgroundColor: idx < rank ? meta.color : '#1F2433',
                                    }}
                                  />
                                ))}
                              </div>

                              <p className="text-xs sm:text-sm text-[#C8C3B6] mt-2.5">
                                {sk.description}
                              </p>
                              <p className="text-xs text-[#9E9785] mt-1.5">{sk.effectPerRank}</p>

                              {nextPreview && (
                                <div className="mt-2.5 px-2.5 py-1.5 rounded bg-[#0E121B] border border-[#D4A359]/25 text-xs text-[#F5D69B]">
                                  Next Rank ({rank + 1}): {nextPreview}
                                </div>
                              )}
                            </div>

                            <button
                              disabled={!canUpgrade}
                              onClick={() => onUpgradeSkill(sk.id)}
                              className={`inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded text-xs font-semibold transition-colors ${
                                canUpgrade
                                  ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                                  : 'bg-[#1A1E2B] text-[#6E695E] cursor-not-allowed'
                              }`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                              {rank >= sk.maxRank ? 'Mastered' : 'Upgrade Skill (1 Point)'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'relics' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {RELICS.map((r) => {
                const found = progress.collectedRelics.includes(r.id);
                return (
                  <div
                    key={r.id}
                    className={`p-4 rounded border ${
                      found
                        ? 'bg-[#141926] border-[#D4A359]/35'
                        : 'bg-[#10131C] border-white/6 opacity-65'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-[#F4EFE4] flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#D4A359]" />
                        {found ? r.name : 'Undiscovered Ancient Relic'}
                      </span>
                      <span className="text-xs text-[#9E9785] capitalize">{r.kingdom}</span>
                    </div>
                    <p className="text-xs text-[#B6B0A0] mt-1.5">
                      {found ? r.lore : `Explore ${r.kingdom} to uncover this ancient relic chest.`}
                    </p>
                    {found && (
                      <div className="text-xs text-[#5CC9B3] mt-1.5 font-mono-num">
                        {r.bonusText} · +{r.goldValue} Gold
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
