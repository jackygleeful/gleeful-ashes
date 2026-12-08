import React, { useState } from 'react';
import {
  Check,
  Coins,
  FlaskConical,
  Hammer,
  Shield,
  Sparkles,
  Sword,
  Tag,
  Waves,
  X,
} from 'lucide-react';
import { KINGDOM_FESTIVALS } from '../game/ascensionData';
import { SETTLEMENT_PROJECTS } from '../game/legacyData';
import { REGIONAL_MERCHANT_DEALS, RegionalMerchantDeal } from '../game/legendData';
import { NPCS, SHOP_ITEMS } from '../game/storyData';
import { KingdomId, PlayerProgress, SettlementProjectId, ShopItemDef } from '../game/types';
import { KINGDOMS } from '../game/worldData';

interface ShopModalProps {
  merchantId: string;
  progress: PlayerProgress;
  onBuyItem: (item: ShopItemDef) => void;
  onBuyDeal?: (deal: RegionalMerchantDeal) => void;
  onBuildSettlement?: (projectId: SettlementProjectId) => void;
  onCelebrateFestival?: (kingdom: KingdomId) => void;
  onBuyAetherShard?: (price: number) => void;
  onUpgradeDivingCharm?: (price: number) => void;
  onSellItem: (kind: 'aetherShards' | 'healthPotions' | 'magicElixirs' | 'staminaTonics') => void;
  onClose: () => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  merchantId,
  progress,
  onBuyItem,
  onBuyDeal,
  onBuildSettlement,
  onCelebrateFestival,
  onBuyAetherShard,
  onUpgradeDivingCharm,
  onSellItem,
  onClose,
}) => {
  const [tab, setTab] = useState<'potions' | 'specials' | 'equipment' | 'settlements' | 'sell'>('potions');
  const merchant = NPCS.find((n) => n.id === merchantId);
  const inv = progress.inventory;
  const builtSettlements = progress.settlementUpgrades ?? [];
  const hasBazaarDiscount = builtSettlements.includes('ashbourne_bazaar');

  const potionItems = SHOP_ITEMS.filter((i) => i.category === 'potion');
  const equipItems = SHOP_ITEMS.filter((i) => i.category === 'weapon' || i.category === 'armor');

  // Show current merchant's regional specials first, followed by other traveling specials
  const sortedDeals = [...REGIONAL_MERCHANT_DEALS].sort((a, b) => {
    const aLocal = a.merchantId === merchantId || a.kingdom === merchant?.kingdom ? 0 : 1;
    const bLocal = b.merchantId === merchantId || b.kingdom === merchant?.kingdom ? 0 : 1;
    return aLocal - bLocal;
  });

  // World reactivity: 10% hero discount if Flame awakened + 15% if Grand Bazaar Pavilion is built
  const kingdomAwakened = merchant ? progress.awakenedFlames.includes(merchant.kingdom) : false;
  const discountMult = (kingdomAwakened ? 0.9 : 1.0) * (hasBazaarDiscount ? 0.85 : 1.0);
  const priceFor = (base: number) => Math.max(10, Math.round(base * discountMult));

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-4 sm:p-6 bg-black/75">
      <div className="w-full max-w-4xl max-h-[88vh] rounded-md bg-[#0E1119] border border-[#D4A359]/35 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F5EFE2]">
              {merchant ? `${merchant.name} — Outfitter` : 'Travelling Merchant'}
            </h2>
            <p className="text-xs text-[#A8A18F] mt-0.5">
              {merchant?.title ?? 'Provisions, Blades & Covenant Relics'}
              {kingdomAwakened ? ' · Flame Gratitude (-10%)' : ''}
              {hasBazaarDiscount ? ' · Grand Bazaar (-15%)' : ''}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded bg-[#141D28] border border-[#5CC9B3]/35 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#5CC9B3]" />
              <span className="font-mono-num text-xs font-bold text-[#CCFBF1]">
                {inv.aetherShards} Shards
              </span>
            </div>
            <div className="px-3.5 py-1.5 rounded bg-[#1A1F2D] border border-[#D4A359]/40 flex items-center gap-2">
              <Coins className="w-4 h-4 text-[#F5B942]" />
              <span className="font-mono-num text-sm font-bold text-[#F5E6C8]">
                {inv.gold} Gold
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close merchant shop"
              className="p-2 rounded text-[#A8A18F] hover:text-[#F5EFE2] hover:bg-white/5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-6 pt-4 flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-3">
          {(
            [
              ['potions', 'Potions & Elixirs'],
              ['specials', 'Regional Specials'],
              ['equipment', 'Weapons & Armor'],
              ['settlements', `Settlements & Artisans (${builtSettlements.length}/${SETTLEMENT_PROJECTS.length})`],
              ['sell', 'Sell Treasures'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold cursor-pointer whitespace-nowrap ${
                tab === id
                  ? 'bg-[#D4A359] text-[#0B0D12]'
                  : 'bg-[#161A25] text-[#BDB6A4] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'potions' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {potionItems.map((item) => {
                const ownedCount =
                  item.id === 'buy_health_potion'
                    ? inv.healthPotions
                    : item.id === 'buy_magic_elixir'
                    ? inv.magicElixirs
                    : inv.staminaTonics;
                const finalPrice = priceFor(item.price);
                const canAfford = inv.gold >= finalPrice;

                return (
                  <div
                    key={item.id}
                    className="p-4 rounded bg-[#131722] border border-white/10 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <FlaskConical className="w-5 h-5 text-[#D4A359]" />
                        <span className="font-mono-num text-xs text-[#9E9785]">
                          In Pouch: {ownedCount}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-2">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#5CC9B3] mt-1">{item.effectText}</p>
                      <p className="text-xs text-[#A8A18F] mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <button
                      disabled={!canAfford}
                      onClick={() => onBuyItem({ ...item, price: finalPrice })}
                      className={`w-full py-2.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                        canAfford
                          ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                          : 'bg-[#1B202C] text-[#6E695E] cursor-not-allowed'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5" />
                      Buy ({finalPrice} Gold)
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'specials' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sortedDeals.map((deal) => {
                const isLocal = deal.merchantId === merchantId || deal.kingdom === merchant?.kingdom;
                const alreadyOwnedCharm = deal.kind === 'diving_charm' && Boolean(inv.hasDivingCharm);
                const finalPrice = priceFor(deal.price);
                const canAfford = inv.gold >= finalPrice;

                return (
                  <div
                    key={deal.id}
                    className={`p-4 rounded border flex flex-col justify-between gap-4 ${
                      isLocal
                        ? 'bg-[#161B29] border-[#D4A359]/45'
                        : 'bg-[#131722] border-white/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="inline-flex items-center gap-1 text-[#D4A359]">
                          <Tag className="w-3.5 h-3.5" />
                          {KINGDOMS[deal.kingdom].name} Regional Deal
                        </span>
                        {alreadyOwnedCharm ? (
                          <span className="text-[#5CC9B3] font-semibold">Owned</span>
                        ) : isLocal ? (
                          <span className="text-[#5EEAD4]">Local Stock</span>
                        ) : null}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-1.5">
                        {deal.name}
                      </h3>
                      <p className="text-xs text-[#5CC9B3] mt-1">{deal.effectText}</p>
                      <p className="text-xs text-[#A8A18F] mt-2 leading-relaxed">
                        {deal.description}
                      </p>
                    </div>

                    <button
                      disabled={alreadyOwnedCharm || !canAfford || !onBuyDeal}
                      onClick={() => onBuyDeal?.({ ...deal, price: finalPrice })}
                      className={`w-full py-2.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                        alreadyOwnedCharm
                          ? 'bg-[#1A202D] text-[#5CC9B3] cursor-default'
                          : canAfford
                          ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                          : 'bg-[#1B202C] text-[#6E695E] cursor-not-allowed'
                      }`}
                    >
                      {alreadyOwnedCharm ? (
                        'Equipped in Pouch'
                      ) : (
                        <>
                          <Coins className="w-3.5 h-3.5" />
                          Buy Special ({finalPrice} Gold)
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'equipment' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {equipItems.map((item) => {
                const isWeapon = item.category === 'weapon';
                const alreadyOwned = isWeapon
                  ? inv.ownedWeapons.includes(item.refId ?? '')
                  : inv.ownedArmors.includes(item.refId ?? '');
                const finalPrice = priceFor(item.price);
                const canAfford = inv.gold >= finalPrice;

                return (
                  <div
                    key={item.id}
                    className="p-4 rounded bg-[#131722] border border-white/10 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#D4A359]">
                          {isWeapon ? <Sword className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
                          {isWeapon ? 'Forged Weapon' : 'Protective Armor'}
                        </span>
                        {alreadyOwned && (
                          <span className="inline-flex items-center gap-1 text-xs text-[#5CC9B3]">
                            <Check className="w-3.5 h-3.5" /> Owned
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-1.5">
                        {item.name}
                      </h3>
                      <div className="text-xs font-mono-num text-[#D4A359] mt-1">
                        {item.effectText}
                      </div>
                      <p className="text-xs text-[#A8A18F] mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <button
                      disabled={alreadyOwned || !canAfford}
                      onClick={() => onBuyItem({ ...item, price: finalPrice })}
                      className={`w-full py-2.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                        alreadyOwned
                          ? 'bg-[#1A202D] text-[#5CC9B3] cursor-default'
                          : canAfford
                          ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                          : 'bg-[#1B202C] text-[#6E695E] cursor-not-allowed'
                      }`}
                    >
                      {alreadyOwned ? (
                        'Purchased & Ready in Gear'
                      ) : (
                        <>
                          <Coins className="w-3.5 h-3.5" />
                          Purchase &amp; Equip ({finalPrice} Gold)
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'settlements' && (
            <div className="space-y-6">
              {/* Master Artisan Services */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded bg-[#141A28] border border-[#5CC9B3]/35 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#5CC9B3] flex items-center gap-1.5 font-semibold">
                      <Sparkles className="w-4 h-4" /> Specialist Artisan Stock
                    </div>
                    <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-1">
                      Refined Aether Crystal Shard
                    </h3>
                    <p className="text-xs text-[#A8A18F] mt-1">
                      Used at the Crafting Forge to temper weapons/armor up to +5, craft schematics,
                      and fund Settlement Development.
                    </p>
                  </div>
                  <button
                    disabled={inv.gold < priceFor(85) || !onBuyAetherShard}
                    onClick={() => onBuyAetherShard?.(priceFor(85))}
                    className={`w-full py-2 rounded text-xs font-semibold flex items-center justify-center gap-1.5 ${
                      inv.gold >= priceFor(85)
                        ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                        : 'bg-[#1B202C] text-[#6E695E] cursor-not-allowed'
                    }`}
                  >
                    <Coins className="w-3.5 h-3.5" />
                    Buy 1 Aether Shard ({priceFor(85)} Gold)
                  </button>
                </div>

                <div className="p-4 rounded bg-[#141A28] border border-[#38BDF8]/35 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#38BDF8] flex items-center gap-1.5 font-semibold">
                      <Waves className="w-4 h-4" /> Deep-Sea Relic Upgrade
                    </div>
                    <h3 className="font-display text-base font-bold text-[#F5EFE2] mt-1">
                      Abyssal Tide-Singer Charm (Tier II)
                    </h3>
                    <p className="text-xs text-[#A8A18F] mt-1">
                      Triples underwater breath capacity and boosts swimming speed for exploring
                      Moonlit Lake and the Whispering Isles Sunken Coral Sanctum.
                    </p>
                  </div>
                  <button
                    disabled={(inv.divingCharmTier ?? 0) >= 2 || inv.gold < priceFor(220) || !onUpgradeDivingCharm}
                    onClick={() => onUpgradeDivingCharm?.(priceFor(220))}
                    className={`w-full py-2 rounded text-xs font-semibold flex items-center justify-center gap-1.5 ${
                      (inv.divingCharmTier ?? 0) >= 2
                        ? 'bg-[#182226] text-[#5CC9B3] cursor-default'
                        : inv.gold >= priceFor(220)
                        ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                        : 'bg-[#1B202C] text-[#6E695E] cursor-not-allowed'
                    }`}
                  >
                    {(inv.divingCharmTier ?? 0) >= 2 ? (
                      'Tier II Active in Pouch'
                    ) : (
                      <>
                        <Coins className="w-3.5 h-3.5" />
                        Upgrade Charm ({priceFor(220)} Gold)
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Settlement Development Projects */}
              <div>
                <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                  <Hammer className="w-4 h-4 text-[#D4A359]" />
                  Settlement Development Projects (Persistent 3D Landmarks)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SETTLEMENT_PROJECTS.map((sp) => {
                    const built = builtSettlements.includes(sp.id);
                    const canAfford =
                      !built && inv.gold >= sp.costGold && inv.aetherShards >= sp.costShards;
                    return (
                      <div
                        key={sp.id}
                        className={`p-4 rounded border flex flex-col justify-between gap-3 ${
                          built
                            ? 'bg-[#132122] border-[#5CC9B3]/45'
                            : 'bg-[#131722] border-white/10'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span style={{ color: KINGDOMS[sp.kingdom].accentHex }}>
                              {KINGDOMS[sp.kingdom].name} · {sp.settlementName}
                            </span>
                            {built && (
                              <span className="text-[#5CC9B3] font-semibold inline-flex items-center gap-1">
                                <Check className="w-3.5 h-3.5" /> Constructed
                              </span>
                            )}
                          </div>
                          <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                            {sp.name}
                          </div>
                          <p className="text-xs text-[#C2BCB0] mt-1 leading-relaxed">
                            {sp.description}
                          </p>
                          <div className="text-xs text-[#5CC9B3] mt-1.5">{sp.benefitText}</div>
                        </div>

                        <button
                          disabled={built || !canAfford || !onBuildSettlement}
                          onClick={() => onBuildSettlement?.(sp.id)}
                          className={`w-full py-2 rounded text-xs font-semibold ${
                            built
                              ? 'bg-[#192425] text-[#5CC9B3] cursor-default'
                              : canAfford
                              ? 'bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] cursor-pointer'
                              : 'bg-[#1B202C] text-[#6E695E] cursor-not-allowed'
                          }`}
                        >
                          {built
                            ? 'Standing in Eldoria'
                            : `Fund Construction (${sp.costGold} Gold · ${sp.costShards} Shards)`}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Kingdom Restoration Festivals (5 Realms) */}
              <div>
                <h3 className="font-display text-base font-bold text-[#F5EFE2] flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-[#F5B942]" />
                  Kingdom Festivals &amp; Celebrations ({(progress.celebratedFestivals ?? []).length}/
                  {KINGDOM_FESTIVALS.length} Celebrated)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {KINGDOM_FESTIVALS.map((fest) => {
                    const projectBuilt = builtSettlements.includes(fest.requiredProjectId);
                    const flameAwakened = progress.awakenedFlames.includes(fest.kingdom);
                    const unlocked = projectBuilt || flameAwakened;
                    const celebrated = (progress.celebratedFestivals ?? []).includes(fest.kingdom);
                    const reqProj = SETTLEMENT_PROJECTS.find((p) => p.id === fest.requiredProjectId);
                    return (
                      <div
                        key={fest.kingdom}
                        className={`p-4 rounded border flex flex-col justify-between gap-3 ${
                          celebrated
                            ? 'bg-[#191C28] border-[#F5B942]/50'
                            : 'bg-[#131722] border-white/10'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span style={{ color: KINGDOMS[fest.kingdom].accentHex }}>
                              {KINGDOMS[fest.kingdom].name}
                            </span>
                            <span className={celebrated ? 'text-[#F5B942] font-semibold' : unlocked ? 'text-[#5CC9B3]' : 'text-[#8E8878]'}>
                              {celebrated ? '★ Celebrated' : unlocked ? 'Ready to Celebrate' : 'Locked'}
                            </span>
                          </div>
                          <div className="font-display text-sm font-bold text-[#F5EFE2] mt-1">
                            {fest.name}
                          </div>
                          <p className="text-xs text-[#C2BCB0] mt-1 leading-relaxed">
                            {fest.npcQuote}
                          </p>
                          <div className="text-xs text-[#5CC9B3] mt-1.5">{fest.blessingText}</div>
                          {!unlocked && reqProj && (
                            <div className="text-[11px] text-[#9E9785] mt-1">
                              Unlock by building {reqProj.name} or awakening this kingdom&apos;s Flame.
                            </div>
                          )}
                        </div>
                        <button
                          disabled={!unlocked || !onCelebrateFestival}
                          onClick={() => onCelebrateFestival?.(fest.kingdom)}
                          className={`w-full py-2 rounded text-xs font-semibold ${
                            unlocked
                              ? 'bg-[#2B1F14] hover:bg-[#3C2B1A] border border-[#F5B942]/60 text-[#FDE68A] cursor-pointer'
                              : 'bg-[#1B202C] text-[#6E695E] cursor-not-allowed'
                          }`}
                        >
                          {celebrated ? 'Revisit Festival & Refresh Blessing' : 'Begin Kingdom Festival'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'sell' && (
            <div className="space-y-3">
              {(
                [
                  {
                    key: 'aetherShards' as const,
                    name: 'Aether Crystal Shards',
                    desc: 'Luminous shards recovered from bosses, fallen foes, and ancient mechanisms.',
                    count: inv.aetherShards,
                    value: 65,
                    icon: Sparkles,
                  },
                  {
                    key: 'healthPotions' as const,
                    name: 'Crimson Vitality Draught',
                    desc: 'Spare healing draughts you can trade back for coin.',
                    count: inv.healthPotions,
                    value: 15,
                    icon: FlaskConical,
                  },
                  {
                    key: 'magicElixirs' as const,
                    name: 'Silverwyn Aether Elixir',
                    desc: 'Spare magic elixirs valued by scholars and travellers.',
                    count: inv.magicElixirs,
                    value: 18,
                    icon: FlaskConical,
                  },
                  {
                    key: 'staminaTonics' as const,
                    name: 'Thornhelm Pine Tonic',
                    desc: 'Spare northern stamina brews.',
                    count: inv.staminaTonics,
                    value: 12,
                    icon: FlaskConical,
                  },
                ] as const
              ).map((entry) => {
                const Icon = entry.icon;
                return (
                  <div
                    key={entry.key}
                    className="p-4 rounded bg-[#131722] border border-white/10 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <Icon className="w-5 h-5 text-[#D4A359] mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#F4EFE4]">
                          {entry.name}{' '}
                          <span className="font-mono-num text-xs text-[#D4A359]">
                            × {entry.count}
                          </span>
                        </div>
                        <p className="text-xs text-[#9E9785] mt-0.5">{entry.desc}</p>
                      </div>
                    </div>

                    <button
                      disabled={entry.count <= 0}
                      onClick={() => onSellItem(entry.key)}
                      className={`px-4 py-2 rounded text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap ${
                        entry.count > 0
                          ? 'bg-[#22293A] hover:bg-[#2F384F] border border-[#D4A359]/40 text-[#F5E6C8] cursor-pointer'
                          : 'bg-[#171A24] text-[#666055] cursor-not-allowed'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5 text-[#F5B942]" />
                      Sell 1 (+{entry.value} Gold)
                    </button>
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
