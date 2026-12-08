import { AchievementDef, CosmeticItemDef } from './legendData';
import {
  CampLocationId,
  CampUpgradeId,
  EternalFrontierZoneId,
  FightingStyleId,
  HorizontalEquipmentTraitId,
  ImprintVisualStyleId,
  KingdomId,
  PhotoAtmosphereId,
  PhotoPoseId,
  PlayerProgress,
  SettlementConditionLevel,
  Vec2,
} from './types';

// ============================================================================
// ULTIMATE EXPANSION XIII — THE ETERNAL WORLD: BEYOND THE FIVE FLAMES
// 100% additive data registries for Eternal Frontier, Living World Simulation,
// Adventurer's Haven Personal Camp, Companion Expeditions, Grandmaster's
// Challenge, Dragon Co-op Trials, Horizontal Equipment Mastery, Grand Kingdom
// Festivals, Memories of Eldoria Photo Challenges & Complete Chronicle Archive.
// ============================================================================

// ----------------------------------------------------------------------------
// 1. THE ETERNAL FRONTIER — 6 Exploration Zones, Mechanisms, Treasure Routes
// ----------------------------------------------------------------------------

export interface FrontierMechanismDef {
  id: string;
  label: string;
  kind: 'switch' | 'breakable_barrier' | 'pressure_plate' | 'magic_platform' | 'covenant_seal';
  pos: Vec2;
  hint: string;
  rewardXp: number;
  rewardGold: number;
}

export interface EternalFrontierZoneDef {
  id: EternalFrontierZoneId;
  name: string;
  subtitle: string;
  kingdom: KingdomId;
  kind: 'mountain_pass' | 'underground_cavern' | 'abandoned_fortress' | 'astronomy_observatory' | 'wilderness_village' | 'volcanic_ridge';
  center: Vec2;
  radius: number;
  secondEntrancePos?: Vec2;
  atmosphereLabel: string;
  soundtrackMood: string;
  description: string;
  covenantReactionText: string;
  requiredCovenantClearsForResonance: number;
  mechanisms: FrontierMechanismDef[];
  loreEntry: string;
  accentHex: string;
}

export const ETERNAL_FRONTIER_ZONES: EternalFrontierZoneDef[] = [
  {
    id: 'frontier_shattered_pass',
    name: 'Shattered Pass of Thornhelm',
    subtitle: 'High-Altitude Mountain Passage & Glacial Ice-Barriers',
    kingdom: 'thornhelm',
    kind: 'mountain_pass',
    center: { x: -86, z: -156 },
    radius: 30,
    atmosphereLabel: 'Crisp Alpine Gale & Sun-Caught Ice Crystals',
    soundtrackMood: 'Nordic Horn & Glacial Wind Chimes',
    description:
      'A long-sealed glacial corridor winding behind Thornhelm’s outer ridges, blocked by ancient frost barriers and rune-weighted stone plates.',
    covenantReactionText:
      'With Thornhelm’s Covenant honored, the ancient frost arches shimmer with warm blue starlight, revealing an old giant-carved shortcut.',
    requiredCovenantClearsForResonance: 1,
    mechanisms: [
      {
        id: 'fmech_pass_ice_barrier',
        label: 'Shatter Glacial Crystal Barrier',
        kind: 'breakable_barrier',
        pos: { x: -82, z: -148 },
        hint: 'Strike or interact with the fractured ice-ward to open the mountain shelf.',
        rewardXp: 150,
        rewardGold: 130,
      },
      {
        id: 'fmech_pass_pressure',
        label: 'Align Mountain Counterweight Plate',
        kind: 'pressure_plate',
        pos: { x: -91, z: -162 },
        hint: 'Stand on the ancient froststone plate to raise the cliffside rune bridge.',
        rewardXp: 165,
        rewardGold: 145,
      },
    ],
    loreEntry:
      'Long before the Frost War, mountain messengers used the Shattered Pass to carry winter grain between Thornhelm and northern Silverwyn.',
    accentHex: '#38bdf8',
  },
  {
    id: 'frontier_sunken_aqueduct',
    name: 'Sunken Aqueduct Cavern',
    subtitle: 'Interconnected Underground Passage (Aurevian ↔ Silverwyn)',
    kingdom: 'silverwyn',
    kind: 'underground_cavern',
    center: { x: -74, z: 96 },
    radius: 28,
    secondEntrancePos: { x: -42, z: 102 },
    atmosphereLabel: 'Bioluminescent Mist & Echoing Subterranean Waters',
    soundtrackMood: 'Resonant Water-Harp & Deep Cavern Ambience',
    description:
      'A mossy two-entrance cavern beneath the Silver River valley where ancient water-gates, glowing lily pools, and crystal conduits connect two kingdoms.',
    covenantReactionText:
      'Completed Covenant Trials awaken the emerald aqueduct crystals, calming the currents and illuminating hidden underwater carvings.',
    requiredCovenantClearsForResonance: 1,
    mechanisms: [
      {
        id: 'fmech_aqueduct_valve',
        label: 'Turn Ancient Water-Gate Wheel',
        kind: 'switch',
        pos: { x: -71, z: 92 },
        hint: 'Rotate the bronze sluice wheel to lower the flooded chamber barrier.',
        rewardXp: 155,
        rewardGold: 135,
      },
      {
        id: 'fmech_aqueduct_platform',
        label: 'Awaken Luminous Stepping Platform',
        kind: 'magic_platform',
        pos: { x: -80, z: 101 },
        hint: 'Channel Aether into the crystal plinth to materialize the floating lily bridge.',
        rewardXp: 170,
        rewardGold: 150,
      },
    ],
    loreEntry:
      'Elven hydrologists and Aurevian masons built this shared aqueduct in the Era of First Peace, engraving both kingdoms’ seals side by side.',
    accentHex: '#2dd4bf',
  },
  {
    id: 'frontier_hollow_bastion',
    name: 'Citadel of the Hollow Bastion',
    subtitle: 'Abandoned Frontier Fortress & Ancient Seal Vault',
    kingdom: 'ebonreach',
    kind: 'abandoned_fortress',
    center: { x: -128, z: -62 },
    radius: 30,
    atmosphereLabel: 'Violet Twilight Haze & Whispering Watchtower Banners',
    soundtrackMood: 'Low Cello & Lantern-Bell Harmonics',
    description:
      'An ivy-wrapped stone bastion overlooking Ebonreach’s outer marsh, where watchmen once kept vigil with lantern telegraphs and ward gates.',
    covenantReactionText:
      'Your proven Covenant victories light the bastion’s violet watch-braziers automatically, turning old shadows into peaceful lantern light.',
    requiredCovenantClearsForResonance: 2,
    mechanisms: [
      {
        id: 'fmech_bastion_gate',
        label: 'Break Corrupted Iron Ward',
        kind: 'breakable_barrier',
        pos: { x: -124, z: -56 },
        hint: 'Shatter the overgrown dusk-ward blocking the inner fortress courtyard.',
        rewardXp: 175,
        rewardGold: 155,
      },
      {
        id: 'fmech_bastion_covenant',
        label: 'Harmonize Bastion Covenant Seal',
        kind: 'covenant_seal',
        pos: { x: -133, z: -68 },
        hint: 'Touch the dormant lantern seal to unlock the old sentinel’s chronicle chest.',
        rewardXp: 195,
        rewardGold: 180,
      },
    ],
    loreEntry:
      'The Hollow Bastion never fell to an enemy army—its garrison voluntarily opened its gates to shelter marsh refugees and never left them.',
    accentHex: '#c084fc',
  },
  {
    id: 'frontier_starfall_observatory',
    name: 'Starfall Astral Observatory',
    subtitle: 'Forgotten Cliffside Dome & Covenant-Reactive Orrery',
    kingdom: 'aurevian',
    kind: 'astronomy_observatory',
    center: { x: 96, z: 74 },
    radius: 28,
    atmosphereLabel: 'Golden Brass Rings & Drifting Starlight Motes',
    soundtrackMood: 'Celestial Harp & Warm Brass Swells',
    description:
      'A forgotten hilltop observatory east of Aurevian Citadel whose giant brass rings align with the five living Covenant stars whenever trials are mastered.',
    covenantReactionText:
      'Every Covenant Trial you complete adds a glowing golden ring to the rotating celestial dome above the observatory.',
    requiredCovenantClearsForResonance: 1,
    mechanisms: [
      {
        id: 'fmech_obs_lens',
        label: 'Rotate Celestial Brass Switch',
        kind: 'switch',
        pos: { x: 94, z: 70 },
        hint: 'Align the sun-dial lever to focus starlight onto the central pedestal.',
        rewardXp: 165,
        rewardGold: 145,
      },
      {
        id: 'fmech_obs_platform',
        label: 'Activate Astral Elevation Disc',
        kind: 'magic_platform',
        pos: { x: 101, z: 79 },
        hint: 'Step onto the star-disc to elevate toward the observatory’s upper balcony.',
        rewardXp: 185,
        rewardGold: 165,
      },
    ],
    loreEntry:
      'Court astronomers charted Elder Dragon migration paths from this hill, proving that dragons always circled settlements threatened by storms.',
    accentHex: '#f5b942',
  },
  {
    id: 'frontier_whispering_hollow',
    name: 'Whispering Hollow Settlement',
    subtitle: 'Hidden Wilderness Hamlet & Quiet Craftsmen',
    kingdom: 'silverwyn',
    kind: 'wilderness_village',
    center: { x: -154, z: 24 },
    radius: 28,
    atmosphereLabel: 'Warm Cedar Smoke, Hanging Herb Bundles & Forest Songbirds',
    soundtrackMood: 'Acoustic Lute & Forest Flute',
    description:
      'A tucked-away woodland village of woodcarvers, herbalists, and retired dragon-watchers living peacefully beneath towering silver-bark trees.',
    covenantReactionText:
      'Word of your deeds in the Five Kingdoms brings festive paper lanterns and warm songs from the woodcarvers’ porches.',
    requiredCovenantClearsForResonance: 0,
    mechanisms: [
      {
        id: 'fmech_hollow_chime',
        label: 'Ring the Woodland Greeting Bell',
        kind: 'switch',
        pos: { x: -151, z: 21 },
        hint: 'Sound the carved cedar chime to greet the villagers and reveal their supply cache.',
        rewardXp: 145,
        rewardGold: 130,
      },
      {
        id: 'fmech_hollow_plate',
        label: 'Step on the Mossy Root-Stone',
        kind: 'pressure_plate',
        pos: { x: -159, z: 29 },
        hint: 'Activate the mossy stone circle hidden behind the herbalist’s cottage.',
        rewardXp: 160,
        rewardGold: 145,
      },
    ],
    loreEntry:
      'Founded by travelers from all five kingdoms who refused to take sides in old feuds, Whispering Hollow remembers every dialect of Eldoria.',
    accentHex: '#4ade80',
  },
  {
    id: 'frontier_caldera_forgepaths',
    name: 'Caldera Abyssal Forge-Paths',
    subtitle: 'Volcanic Basalt Bridges & Thermal Gliding Vents',
    kingdom: 'drakemoor',
    kind: 'volcanic_ridge',
    center: { x: 142, z: -26 },
    radius: 30,
    atmosphereLabel: 'Glowing Basalt Arches & Updraft Ember Plumes',
    soundtrackMood: 'Deep Taiko Pulse & Ringing Anvil Overtones',
    description:
      'An ancient volcanic ridge of suspended basalt spans and thermal vents where early smiths quenched blades using pure updraft wind.',
    covenantReactionText:
      'With Drakemoor’s Promise honored, the magma vents calm into luminous golden forging braziers safe for travelers and dragon wings alike.',
    requiredCovenantClearsForResonance: 2,
    mechanisms: [
      {
        id: 'fmech_caldera_barrier',
        label: 'Shatter Obsidian Slag Wall',
        kind: 'breakable_barrier',
        pos: { x: 138, z: -22 },
        hint: 'Break through the cooled obsidian wall concealing the ancient smithy alcove.',
        rewardXp: 185,
        rewardGold: 170,
      },
      {
        id: 'fmech_caldera_seal',
        label: 'Awaken Thermal Bridge Seal',
        kind: 'covenant_seal',
        pos: { x: 147, z: -31 },
        hint: 'Ignite the basalt keystone to stabilize the ridge’s glowing glide path.',
        rewardXp: 210,
        rewardGold: 195,
      },
    ],
    loreEntry:
      'The oldest dragonsteel tools in Eldoria were shaped here—not as instruments of conquest, but to bridge chasms split by ancient earthquakes.',
    accentHex: '#f97316',
  },
];

export interface HiddenTreasureRouteDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  pos: Vec2;
  observationClue: string;
  visualLandmarkHint: string;
  rewardGold: number;
  rewardShards: number;
  rewardEssence: number;
  rewardCampDecorId?: string;
}

export const HIDDEN_TREASURE_ROUTES: HiddenTreasureRouteDef[] = [
  {
    id: 'treasure_briar_millstone',
    name: 'Wayfarer’s Brass Satchel',
    kingdom: 'aurevian',
    pos: { x: 82, z: 86 },
    observationClue: 'Follow the pair of sunlit stone lanterns east of the observatory hill—look where the moss forms a golden crescent.',
    visualLandmarkHint: 'Half-buried gilded coffer beneath a tilted brass ring.',
    rewardGold: 240,
    rewardShards: 2,
    rewardEssence: 1,
    rewardCampDecorId: 'decor_astral_orrery',
  },
  {
    id: 'treasure_aqueduct_pearl',
    name: 'Aqueduct Builder’s Pearl Box',
    kingdom: 'silverwyn',
    pos: { x: -64, z: 108 },
    observationClue: 'Listen for water chimes between the two entrances of the Sunken Aqueduct and follow the teal glow toward the riverbank.',
    visualLandmarkHint: 'Luminous silver chest resting on dry river stones.',
    rewardGold: 260,
    rewardShards: 2,
    rewardEssence: 1,
    rewardCampDecorId: 'decor_silverwyn_chimes',
  },
  {
    id: 'treasure_hollow_carver',
    name: 'Woodcarver’s Dragon-Scale Keepsake',
    kingdom: 'silverwyn',
    pos: { x: -162, z: 14 },
    observationClue: 'Count three carved cedar owls southwest of Whispering Hollow’s greeting bell.',
    visualLandmarkHint: 'Ribbon-tied cedar coffer beside glowing moss.',
    rewardGold: 250,
    rewardShards: 2,
    rewardEssence: 1,
    rewardCampDecorId: 'decor_woodcarver_totem',
  },
  {
    id: 'treasure_bastion_lantern',
    name: 'Sentinel’s Dusk-Silver Cache',
    kingdom: 'ebonreach',
    pos: { x: -138, z: -74 },
    observationClue: 'Behind the Hollow Bastion’s broken western parapet, follow the unbroken line of violet fireflies.',
    visualLandmarkHint: 'Iron-bound lantern chest aglow with soft amethyst embers.',
    rewardGold: 280,
    rewardShards: 3,
    rewardEssence: 1,
    rewardCampDecorId: 'decor_ebonreach_brazier',
  },
  {
    id: 'treasure_thornhelm_cairn',
    name: 'Ice-Runner’s Mountain Trove',
    kingdom: 'thornhelm',
    pos: { x: -96, z: -168 },
    observationClue: 'Past the Shattered Pass counterweight plate, scan the snowdrift beneath the twin frost arches.',
    visualLandmarkHint: 'Blue-etched froststeel trunk crowned with icicles.',
    rewardGold: 295,
    rewardShards: 3,
    rewardEssence: 1,
    rewardCampDecorId: 'decor_thornhelm_tapestry',
  },
  {
    id: 'treasure_caldera_ingot',
    name: 'First-Smith’s Ember Reliquary',
    kingdom: 'drakemoor',
    pos: { x: 152, z: -18 },
    observationClue: 'Glide east from the Caldera Forge-Paths keystone toward the lone golden thermal pillar.',
    visualLandmarkHint: 'Obsidian coffer encircled by warm amber sparks.',
    rewardGold: 320,
    rewardShards: 3,
    rewardEssence: 2,
    rewardCampDecorId: 'decor_caldera_hearthstone',
  },
];

export interface FrontierExplorationChallengeDef {
  id: string;
  title: string;
  discipline: 'Navigation' | 'Climbing & Agility' | 'Swimming' | 'Dragon Gliding' | 'Puzzle Mastery';
  description: string;
  rewardGold: number;
  rewardEssence: number;
  rewardTitle?: string;
  check: (p: PlayerProgress) => { current: number; target: number; completed: boolean };
}

export const FRONTIER_EXPLORATION_CHALLENGES: FrontierExplorationChallengeDef[] = [
  {
    id: 'exp_frontier_cartographer',
    title: 'Cartographer of the Eternal Frontier',
    discipline: 'Navigation',
    description: 'Discover at least 4 of the 6 Eternal Frontier zones across Eldoria.',
    rewardGold: 420,
    rewardEssence: 2,
    rewardTitle: 'Frontier Trailblazer',
    check: (p) => {
      const c = (p.discoveredFrontierZones ?? []).length;
      return { current: c, target: 4, completed: c >= 4 };
    },
  },
  {
    id: 'exp_frontier_mechanisms',
    title: 'Keeper of Ancient Mechanisms',
    discipline: 'Puzzle Mastery',
    description: 'Activate 6 Frontier switches, breakable barriers, pressure plates, or Covenant seals.',
    rewardGold: 460,
    rewardEssence: 2,
    check: (p) => {
      const c = (p.activatedFrontierMechanisms ?? []).length;
      return { current: c, target: 6, completed: c >= 6 };
    },
  },
  {
    id: 'exp_frontier_treasures',
    title: 'Sharp-Eyed Seeker',
    discipline: 'Navigation',
    description: 'Uncover 3 Hidden Treasure Routes using environmental observation clues.',
    rewardGold: 440,
    rewardEssence: 2,
    check: (p) => {
      const c = (p.discoveredTreasureRoutes ?? []).length;
      return { current: c, target: 3, completed: c >= 3 };
    },
  },
  {
    id: 'exp_frontier_sky_glide',
    title: 'Master of High Winds & Peaks',
    discipline: 'Dragon Gliding',
    description: 'Chart 3 Sky Currents and reach 3,500m total flight distance with Fermix.',
    rewardGold: 450,
    rewardEssence: 2,
    check: (p) => {
      const done = (p.discoveredSkyRoutes ?? []).length >= 3 && (p.totalFlightDistance ?? 0) >= 3500;
      const cur = Math.min(3, (p.discoveredSkyRoutes ?? []).length);
      return { current: cur, target: 3, completed: done };
    },
  },
  {
    id: 'exp_frontier_deep_waters',
    title: 'Tide & Cavern Diver',
    discipline: 'Swimming',
    description: 'Explore the Sunken Aqueduct Cavern or recover 2 underwater discoveries.',
    rewardGold: 390,
    rewardEssence: 1,
    check: (p) => {
      const done =
        (p.discoveredFrontierZones ?? []).includes('frontier_sunken_aqueduct') ||
        (p.underwaterDiscoveries ?? []).length >= 2;
      return { current: done ? 1 : 0, target: 1, completed: done };
    },
  },
];

// ----------------------------------------------------------------------------
// 2. THE LIVING WORLD SIMULATION — Settlement Conditions & Patrol Contracts
// ----------------------------------------------------------------------------

export function computeSettlementCondition(
  p: PlayerProgress,
  kingdom: KingdomId
): {
  level: SettlementConditionLevel;
  score: number;
  summary: string;
  merchantBonusText: string;
} {
  let score = 15;
  if (p.awakenedFlames.includes(kingdom)) score += 25;
  if ((p.completedSanctuaries ?? []).includes(kingdom)) score += 15;
  if ((p.celebratedFestivals ?? []).includes(kingdom)) score += 15;
  const kingdomProjects = (p.settlementUpgrades ?? []).filter((id) => id.includes(kingdom)).length;
  score += kingdomProjects * 18;
  const repTier = p.claimedReputationTiers?.[kingdom] ?? 0;
  score += repTier * 8;
  const contracts = (p.completedLivingContracts ?? []).filter((id) => id.includes(kingdom)).length;
  score += contracts * 12;

  if (score >= 85) {
    return {
      level: 'Radiant Legend',
      score: Math.min(100, score),
      summary: 'Lanterns burn bright every evening, caravans thrive, and townsfolk greet you and Fermix with songs.',
      merchantBonusText: 'Traveling Caravans stock rare festival keepsakes & +15% bonus contract Gold.',
    };
  }
  if (score >= 55) {
    return {
      level: 'Flourishing',
      score,
      summary: 'Markets bustle with returning artisans, wildlife roams peacefully, and patrols keep roads safe.',
      merchantBonusText: 'Extra regional elixirs & restoration work orders open.',
    };
  }
  if (score >= 30) {
    return {
      level: 'Steady',
      score,
      summary: 'Rebuilding is underway; travelers and messengers are steadily returning along the main roads.',
      merchantBonusText: 'Standard merchant inventory with occasional traveling caravans.',
    };
  }
  return {
    level: 'Recovering',
    score,
    summary: 'Communities are cautious after recent storms and raids, welcoming heroes who lend a hand.',
    merchantBonusText: 'Basic supplies available; complete contracts & restoration to help them thrive.',
  };
}

export interface LivingWorldContractDef {
  id: string;
  title: string;
  kingdom: KingdomId;
  kind: 'Rescue' | 'Supply Delivery' | 'Patrol Assistance' | 'Caravan Protection' | 'Royal Dispatch' | 'Wildlife Calm';
  giverName: string;
  description: string;
  targetPos: Vec2;
  rewardXp: number;
  rewardGold: number;
  rewardTokens: number;
  worldEffectSummary: string;
}

export const LIVING_WORLD_CONTRACTS: LivingWorldContractDef[] = [
  {
    id: 'contract_aurevian_caravan',
    title: 'Escort the Briar Glen Silk Caravan',
    kingdom: 'aurevian',
    kind: 'Caravan Protection',
    giverName: 'Merchant Bram',
    description: 'Check in with the golden supply wagon outside Briar Glen and ensure the crossroads are clear of prowlers.',
    targetPos: { x: 18, z: 84 },
    rewardXp: 210,
    rewardGold: 220,
    rewardTokens: 2,
    worldEffectSummary: 'Boosts Aurevian merchant abundance & triggers traveling lantern patrols.',
  },
  {
    id: 'contract_silverwyn_herbs',
    title: 'Moonlit Herb Delivery to Whispering Hollow',
    kingdom: 'silverwyn',
    kind: 'Supply Delivery',
    giverName: 'Herbalist Liora',
    description: 'Carry freshly pressed starlight tinctures along the river road to the woodland crafters of Silverwyn.',
    targetPos: { x: -134, z: 42 },
    rewardXp: 230,
    rewardGold: 240,
    rewardTokens: 2,
    worldEffectSummary: 'Calms Silverwyn forest wildlife and unlocks woodland festival cheer.',
  },
  {
    id: 'contract_ebonreach_rescue',
    title: 'Guide Lost Lantern-Bearers Through the Fen',
    kingdom: 'ebonreach',
    kind: 'Rescue',
    giverName: 'Warden Taren',
    description: 'Meet the stranded marsh messengers near the dusk causeway and light their return path safely.',
    targetPos: { x: -86, z: -64 },
    rewardXp: 250,
    rewardGold: 260,
    rewardTokens: 2,
    worldEffectSummary: 'Increases friendly patrol lights across Ebonreach crossings.',
  },
  {
    id: 'contract_thornhelm_patrol',
    title: 'Reinforce the Frost-Gate Ridge Patrol',
    kingdom: 'thornhelm',
    kind: 'Patrol Assistance',
    giverName: 'Captain Halvard',
    description: 'Assist Thornhelm’s mountain scouts watching the snowy pass for stray Void Stalkers.',
    targetPos: { x: -48, z: -124 },
    rewardXp: 265,
    rewardGold: 275,
    rewardTokens: 2,
    worldEffectSummary: 'Strengthens Thornhelm watch-beacons and opens alpine caravan rest stops.',
  },
  {
    id: 'contract_drakemoor_dispatch',
    title: 'Royal Covenant Dispatch to Ashbourne',
    kingdom: 'drakemoor',
    kind: 'Royal Dispatch',
    giverName: 'Royal Messenger Corin',
    description: 'Deliver the Five Kingdoms’ peace-trade charter swiftly across Drakemoor’s volcanic roads.',
    targetPos: { x: 108, z: -54 },
    rewardXp: 280,
    rewardGold: 295,
    rewardTokens: 3,
    worldEffectSummary: 'Draws master dragonsteel traders and festive ember lanterns to Ashbourne.',
  },
  {
    id: 'contract_eldoria_wildlife',
    title: 'Soothe the Migrating Sky-Stags',
    kingdom: 'aurevian',
    kind: 'Wildlife Calm',
    giverName: 'Naturalist Maren',
    description: 'Visit the eastern meadows with Fermix calm at your side to guide a startled herd back to grazing grounds.',
    targetPos: { x: 56, z: 92 },
    rewardXp: 225,
    rewardGold: 230,
    rewardTokens: 2,
    worldEffectSummary: 'Rare wildlife appears more frequently near your Adventurer’s Haven camp.',
  },
];

export interface TravelingCaravanDef {
  id: string;
  name: string;
  role: string;
  kingdom: KingdomId;
  pos: Vec2;
  quote: string;
  dragonReaction: string;
  accentHex: string;
}

export const TRAVELING_CARAVANS: TravelingCaravanDef[] = [
  {
    id: 'caravan_aurevian_lantern',
    name: 'Golden Wheel Caravan',
    role: 'Traveling Merchant & Song-Keeper',
    kingdom: 'aurevian',
    pos: { x: 14, z: 86 },
    quote: '“Road dust is lighter when the Five Kingdoms trade in peace! Need elixirs or camp trimmings, Jacky?”',
    dragonReaction: '“Whoa there, Fermix! Easy with the warm breath—my spiced apples are already roasted!”',
    accentHex: '#f5b942',
  },
  {
    id: 'caravan_silverwyn_scholar',
    name: 'Wandering Archivist Lyra',
    role: 'Chronicle Collector & Star-Reader',
    kingdom: 'silverwyn',
    pos: { x: -92, z: 54 },
    quote: '“I’ve been charting ancient ruins that light up whenever you honor a Covenant Trial. Fascinating!”',
    dragonReaction: '“Seeing an Elder Dragon resting calmly beside a human rider—history books will never believe this.”',
    accentHex: '#2dd4bf',
  },
  {
    id: 'caravan_thornhelm_messenger',
    name: 'Royal Messenger Corin',
    role: 'Five Kingdoms Courier',
    kingdom: 'thornhelm',
    pos: { x: -34, z: -112 },
    quote: '“Letters from Briar Glen to Thornhelm now arrive in three days instead of three weeks thanks to your bridges!”',
    dragonReaction: '“If Fermix ever wants a courier job, my boots would gladly retire!”',
    accentHex: '#38bdf8',
  },
];

// ----------------------------------------------------------------------------
// 3. THE ADVENTURER'S HAVEN — Personal Camp Sites, Upgrades, Decor & Trophies
// ----------------------------------------------------------------------------

export interface CampSiteDef {
  id: CampLocationId;
  name: string;
  kingdom: KingdomId;
  pos: Vec2;
  scenery: string;
  ambientMood: string;
  accentHex: string;
}

export const CAMP_SITES: CampSiteDef[] = [
  {
    id: 'camp_aurevian_overlook',
    name: 'Briar Glen Meadow Overlook',
    kingdom: 'aurevian',
    pos: { x: 12, z: 118 },
    scenery: 'Sunlit grassy bluff overlooking Briar Glen’s rooftops and the Silver River bend.',
    ambientMood: 'Warm firelight, crickets, and gentle meadow breeze.',
    accentHex: '#f5b942',
  },
  {
    id: 'camp_silverwyn_shore',
    name: 'Moonlit Glade Shore',
    kingdom: 'silverwyn',
    pos: { x: -124, z: 76 },
    scenery: 'Quiet silver-sand cove framed by bioluminescent ferns and crystal lake ripples.',
    ambientMood: 'Soft water chimes, floating fireflies, and calm emerald canopy.',
    accentHex: '#2dd4bf',
  },
  {
    id: 'camp_ebonreach_clearing',
    name: 'Lantern-Watch Clearing',
    kingdom: 'ebonreach',
    pos: { x: -72, z: -48 },
    scenery: 'Dry stone terrace above the marsh surrounded by peaceful glowing violet lanterns.',
    ambientMood: 'Crackling cedar logs, soft mist, and distant owl calls.',
    accentHex: '#c084fc',
  },
  {
    id: 'camp_thornhelm_hearth',
    name: 'Pine-Shelter Hearth Ridge',
    kingdom: 'thornhelm',
    pos: { x: -24, z: -102 },
    scenery: 'Sheltered evergreen hollow looking out across aurora-lit snow peaks.',
    ambientMood: 'Roaring hearth warmth against crisp mountain snow.',
    accentHex: '#38bdf8',
  },
  {
    id: 'camp_drakemoor_caldera',
    name: 'Amber-Glow Caldera Shelf',
    kingdom: 'drakemoor',
    pos: { x: 96, z: -32 },
    scenery: 'Warm basalt terrace overlooking golden thermal springs and distant obsidian peaks.',
    ambientMood: 'Cozy volcanic warmth beloved by Fermix and Elder Dragons.',
    accentHex: '#f97316',
  },
];

export interface CampUpgradeDef {
  id: CampUpgradeId;
  name: string;
  description: string;
  convenienceBenefit: string;
  costGold: number;
  costShards: number;
}

export const CAMP_UPGRADES: CampUpgradeDef[] = [
  {
    id: 'camp_sleeping_pavilion',
    name: 'Traveler’s Canvas Pavilion',
    description: 'A sturdy weathered-wool tent with warm blankets and a travel chest.',
    convenienceBenefit: 'Rest anytime to fully restore Vitality, Magic & Stamina and advance time of day.',
    costGold: 0,
    costShards: 0,
  },
  {
    id: 'camp_field_forge',
    name: 'Portable Field Anvil & Rack',
    description: 'Compact sharpening wheel, armor stand, and loadout chest beside the campfire.',
    convenienceBenefit: 'Direct access to Equipment Forging, Imprints & 6 Combat Loadouts right from camp.',
    costGold: 220,
    costShards: 1,
  },
  {
    id: 'camp_fermix_nest',
    name: 'Fermix’s Warm Ember Nest',
    description: 'Ring of sun-warmed basalt stones and soft dry moss crafted specifically for Fermix.',
    convenienceBenefit: 'Unlocks Fermix resting animations, cozy nuzzle moments & +25 Dragon Bond XP per visit.',
    costGold: 260,
    costShards: 1,
  },
  {
    id: 'camp_trophy_hall',
    name: 'Chronicle Trophy Pedestals',
    description: 'Carved oak-and-brass display stands to showcase relics, boss trophies, and festival keepsakes.',
    convenienceBenefit: 'Displays up to 6 chosen artifacts and trophies physically in your 3D camp.',
    costGold: 240,
    costShards: 1,
  },
  {
    id: 'camp_companion_table',
    name: 'Companions’ Tea & Strategy Table',
    description: 'Warm timber table with carved stools, travel maps, and spiced Aurevian tea.',
    convenienceBenefit: 'Invites companions to gather for stories, expedition briefings & bonus Trust.',
    costGold: 280,
    costShards: 2,
  },
  {
    id: 'camp_starlight_lantern',
    name: 'Starlight Wayfinder Arch',
    description: 'Tall Covenant lantern post that shines gently across the hillside at twilight.',
    convenienceBenefit: 'Unlocks instant free Fast Travel back to your Camp from the World Map.',
    costGold: 300,
    costShards: 2,
  },
  {
    id: 'camp_training_ground',
    name: 'Champion’s Sparring & Combo Ground',
    description: 'Reinforced timber dummy ring and parry-practice posts beside Adventurer’s Haven.',
    convenienceBenefit: 'Launch quick combo & parry practice directly from your camp.',
    costGold: 260,
    costShards: 2,
  },
  {
    id: 'camp_expedition_board',
    name: 'Infinite Frontier Expedition Board',
    description: 'Detailed cedar map-table pinned with region clues, raid scouting notices, and flight charts.',
    convenienceBenefit: 'Track all 6 Infinite Frontier regions, secret clues, and replay completed expeditions.',
    costGold: 240,
    costShards: 1,
  },
  // Expansion XV — Hall of Memories & Dragon Sanctuary
  {
    id: 'camp_hall_of_memories',
    name: 'Hall of Memories Pavilion',
    description: 'Gilded colonnade showcasing campaign milestone plaques, restored Relic Codex treasures, and Crown Trial laurels.',
    convenienceBenefit: 'Organize up to 8 restored relics & milestone plaques physically inside Adventurer’s Haven.',
    costGold: 320,
    costShards: 2,
  },
  {
    id: 'camp_fermix_sanctuary',
    name: 'Fermix’s Ancient Roost Sanctuary',
    description: 'Warm basalt terrace lined with Conclave dragon-chimes and glowing hearth-stones for Fermix.',
    convenienceBenefit: 'Unlocks Sanctuary reflections, instant Dragon Bond meditation (+25 XP) & Challenge Planning Board.',
    costGold: 300,
    costShards: 2,
  },
];

export interface CampDecorationDef {
  id: string;
  name: string;
  category: 'Lighting' | 'Banners' | 'Craftwork' | 'Festival' | 'Dragon';
  description: string;
  unlockSource: string;
  accentHex: string;
  costGold?: number;
}

export const CAMP_DECORATIONS: CampDecorationDef[] = [
  { id: 'decor_golden_lanterns', name: 'Aurevian Golden String Lanterns', category: 'Lighting', description: 'Warm paper lanterns strung across wooden poles.', unlockSource: 'Starter Camp Kit', accentHex: '#f5b942' },
  { id: 'decor_briar_banners', name: 'Briar Glen Hearth Pennants', category: 'Banners', description: 'Hand-stitched crimson and cream ribbons from home.', unlockSource: 'Starter Camp Kit', accentHex: '#ef4444' },
  { id: 'decor_astral_orrery', name: 'Miniature Brass Star-Orrery', category: 'Craftwork', description: 'Spinning brass planets recovered from the Starfall Observatory trail.', unlockSource: 'Frontier Treasure or 180g', accentHex: '#fbbf24', costGold: 180 },
  { id: 'decor_silverwyn_chimes', name: 'Silverwyn Wind Chimes', category: 'Craftwork', description: 'Soft silver-glass tubes that sing in forest breezes.', unlockSource: 'Frontier Treasure or 180g', accentHex: '#2dd4bf', costGold: 180 },
  { id: 'decor_woodcarver_totem', name: 'Whispering Hollow Cedar Owl', category: 'Craftwork', description: 'Intricately whittled woodland guardian figurine.', unlockSource: 'Frontier Treasure or 190g', accentHex: '#4ade80', costGold: 190 },
  { id: 'decor_ebonreach_brazier', name: 'Dusk-Lantern Mist Brazier', category: 'Lighting', description: 'Smokeless amethyst flame bowl honoring Ebonreach’s Truth.', unlockSource: 'Frontier Treasure or 210g', accentHex: '#c084fc', costGold: 210 },
  { id: 'decor_thornhelm_tapestry', name: 'Thornhelm Giant-Loom Rug', category: 'Banners', description: 'Thick indigo wool rug woven with frost-flower motifs.', unlockSource: 'Frontier Treasure or 210g', accentHex: '#38bdf8', costGold: 210 },
  { id: 'decor_caldera_hearthstone', name: 'Drakemoor Ember Hearthstone', category: 'Dragon', description: 'Self-warming obsidian stone that Fermix loves curling beside.', unlockSource: 'Frontier Treasure or 230g', accentHex: '#f97316', costGold: 230 },
  { id: 'decor_festival_garland', name: 'Five Kingdoms Festival Garland', category: 'Festival', description: 'Colorful silk ribbons gathered from all regional festivals.', unlockSource: 'Festival Token Shop', accentHex: '#fde047' },
  { id: 'decor_elder_crest', name: 'Twin-Flame Dragon Standard', category: 'Dragon', description: 'Ceremonial banner honoring the bond between Jacky and Fermix.', unlockSource: 'Festival Token Shop', accentHex: '#fb923c' },
  // Expansion XV — Ancient History & Hall of Memories Decor
  { id: 'decor_xv_crown_pedestal', name: 'Sovereign Crown Display Pedestal', category: 'Craftwork', description: 'Carved marble plinth built for Ancient Rulers relics.', unlockSource: 'Ancient Rulers Set or 240g', accentHex: '#f5b942', costGold: 240 },
  { id: 'decor_xv_dragon_sanctuary_bell', name: 'First-Conclave Dragon Chime', category: 'Dragon', description: 'Resonant obsidian wind-bell tuned to Fermix’s harmonic call.', unlockSource: 'Elder Dragons Set or 240g', accentHex: '#f97316', costGold: 240 },
  { id: 'decor_xv_concord_tapestry', name: 'Tapestry of the Five Lineages', category: 'Banners', description: 'Woven silk banner illustrating Eldoria’s earliest peaceful alliance.', unlockSource: 'Royal Lineages Set or 250g', accentHex: '#2dd4bf', costGold: 250 },
  { id: 'decor_xv_covenant_orrery', name: 'Five-Flames Refraction Stand', category: 'Lighting', description: 'Splits candlelight into five gentle kingdom hues across the Haven.', unlockSource: 'Ancient Covenant Set or 260g', accentHex: '#c084fc', costGold: 260 },
];

export interface CampTrophyDef {
  id: string;
  name: string;
  category: 'Boss Trophy' | 'Artifact' | 'Wildlife Record' | 'Festival Keepsake';
  description: string;
  isUnlocked: (p: PlayerProgress) => boolean;
  unlockHint: string;
  accentHex: string;
}

export const CAMP_TROPHIES: CampTrophyDef[] = [
  { id: 'trophy_malrik_helm', name: 'Malrik’s Shattered Visor', category: 'Boss Trophy', description: 'Polished iron crest symbolizing the liberation of Aurevian.', isUnlocked: (p) => p.defeatedBosses.includes('boss_malrik'), unlockHint: 'Defeat Commander Malrik', accentHex: '#f5b942' },
  { id: 'trophy_cindermaw_scale', name: 'Cindermaw’s Molten Crest', category: 'Boss Trophy', description: 'Cooling volcanic horn radiating gentle hearth warmth.', isUnlocked: (p) => p.defeatedBosses.includes('boss_cindermaw'), unlockHint: 'Defeat Cindermaw', accentHex: '#f97316' },
  { id: 'trophy_vaelthar_seal', name: 'Covenant Crown of Five Flames', category: 'Boss Trophy', description: 'Commemorative emblem celebrating Eldoria’s restored peace.', isUnlocked: (p) => p.defeatedBosses.includes('boss_vaelthar') || p.endingChoice !== null, unlockHint: 'Complete the main campaign', accentHex: '#fde047' },
  { id: 'trophy_five_relics', name: 'Reliquary of the Old Kings', category: 'Artifact', description: 'Velvet-lined display holding five recovered ancient relics.', isUnlocked: (p) => p.collectedRelics.length >= 5, unlockHint: 'Recover 5 Ancient Relics', accentHex: '#38bdf8' },
  { id: 'trophy_covenant_prism', name: 'Five Promises Starlight Prism', category: 'Artifact', description: 'Refracts five gentle colors representing living promises.', isUnlocked: (p) => Object.keys(p.covenantTrialRecords ?? {}).length >= 2, unlockHint: 'Clear 2 Ancient Covenant Trials', accentHex: '#2dd4bf' },
  { id: 'trophy_wildlife_atlas', name: 'Illustrated Bestiary & Wildlife Folio', category: 'Wildlife Record', description: 'Hand-sketched portraits of Eldoria’s rarest wild creatures.', isUnlocked: (p) => (p.observedWildlife ?? []).length >= 3 || (p.photographedWildlife ?? []).length >= 2, unlockHint: 'Observe 3 rare wildlife or take 2 wildlife photos', accentHex: '#4ade80' },
  { id: 'trophy_sky_compass', name: 'Ascended Sky-Rider’s Astrolabe', category: 'Artifact', description: 'Precision dragon-flight instrument from the Floating Sky Chambers.', isUnlocked: (p) => (p.discoveredSkyChambers ?? []).length >= 1 || (p.completedFlightCourses ?? []).length >= 3, unlockHint: 'Discover a Sky Chamber or clear 3 flight courses', accentHex: '#60a5fa' },
  { id: 'trophy_festival_chalice', name: 'Grand Festival Golden Chalice', category: 'Festival Keepsake', description: 'Engraved cup awarded to champions of Eldoria’s kingdom games.', isUnlocked: (p) => Object.keys(p.festivalMinigameRecords ?? {}).length >= 1, unlockHint: 'Play any Grand Kingdom Festival activity', accentHex: '#fbbf24' },
  // Expansion XIV — Raid, Champion & Relic Codex Trophies
  { id: 'trophy_raid_leviathan', name: 'Obsidian Horn of Ignis-Veyr', category: 'Boss Trophy', description: 'Volcanic horn trophy from Raid I · Crucible of the Cinder Leviathan.', isUnlocked: (p) => (p.worldRaidRecords?.raid_cinder_leviathan?.clears ?? 0) > 0, unlockHint: 'Clear Raid I · Cinder Leviathan', accentHex: '#f97316' },
  { id: 'trophy_raid_matriarch', name: 'Silver Veil Crown of Morveth', category: 'Boss Trophy', description: 'Luminous twilight crown from Raid II · Veil of the Dusk Matriarch.', isUnlocked: (p) => (p.worldRaidRecords?.raid_void_matriarch?.clears ?? 0) > 0, unlockHint: 'Clear Raid II · Dusk Matriarch', accentHex: '#a855f7' },
  { id: 'trophy_raid_monolith', name: 'Aurora Core of Kaelgor', category: 'Boss Trophy', description: 'Warm frost-crystal relic from Raid III · Wrath of the Glacial Monolith.', isUnlocked: (p) => (p.worldRaidRecords?.raid_frost_monolith?.clears ?? 0) > 0, unlockHint: 'Clear Raid III · Glacial Monolith', accentHex: '#38bdf8' },
  { id: 'trophy_raid_conclave', name: 'Eternal Crown of the Infinite Legend', category: 'Boss Trophy', description: 'Apex sovereign trophy commemorating victory over the Eclipse Conclave.', isUnlocked: (p) => (p.worldRaidRecords?.raid_eclipse_conclave?.clears ?? 0) > 0, unlockHint: 'Clear Raid VI · The Eclipse Conclave', accentHex: '#f5b942' },
  { id: 'trophy_champion_laurel', name: 'Platinum Laurel of the Hall of Champions', category: 'Artifact', description: 'Awarded to masters who earn Gold or Platinum medals across Fighting Style trials.', isUnlocked: (p) => Object.values(p.hallOfChampionsRecords ?? {}).some((r) => r.medal === 'gold' || r.medal === 'platinum'), unlockHint: 'Earn a Gold or Platinum medal in Hall of Champions', accentHex: '#fde047' },
  { id: 'trophy_relic_codex_folio', name: 'Illuminated Relic Codex Folio', category: 'Artifact', description: 'Leather-bound archival display holding notes on restored Eldorian relics.', isUnlocked: (p) => Object.values(p.relicCodex ?? {}).filter((r) => r.restored).length >= 3, unlockHint: 'Restore 3+ Ancient Artifacts in the Relic Codex', accentHex: '#2dd4bf' },
  // Expansion XV — Eternal Crown Trophies
  { id: 'trophy_xv_crown_trial', name: 'Platinum Seal of the Crown Trials', category: 'Artifact', description: 'Royal examination emblem honoring mastery across Eldoria’s Crown Trials.', isUnlocked: (p) => Object.keys(p.crownTrialRecords ?? {}).length >= 1, unlockHint: 'Clear any Crown Trial', accentHex: '#f5b942' },
  { id: 'trophy_xv_eternal_arena', name: 'Sovereign Wreath of the Eternal Arena', category: 'Boss Trophy', description: 'Championship wreath awarded to victorious Eternal Arena contenders.', isUnlocked: (p) => (p.eternalArenaLadder?.totalWins ?? 0) >= 1, unlockHint: 'Win an Eternal Arena Championship match', accentHex: '#38bdf8' },
  { id: 'trophy_xv_crownfall_scroll', name: 'Scroll of the Five Shared Hearths', category: 'Artifact', description: 'Archival copy of the forgotten treaty uncovered in the Crownfall Chronicles.', isUnlocked: (p) => (p.crownfallChaptersCompleted ?? []).length >= 1, unlockHint: 'Complete Chapter I of the Crownfall Chronicles', accentHex: '#c084fc' },
  { id: 'trophy_xv_fermix_feather', name: 'First-Conclave Obsidian Crest', category: 'Artifact', description: 'Ancient sanctuary emblem commemorating Fermix’s Guardian Legacy.', isUnlocked: (p) => (p.discoveredFermixMemories ?? []).length >= 1, unlockHint: 'Discover any Fermix Ancient Memory Sanctuary', accentHex: '#f97316' },
];

// ----------------------------------------------------------------------------
// 4. ADVANCED COMPANION ADVENTURES — Expeditions, Contextual Support & Bonds
// ----------------------------------------------------------------------------

export interface CompanionExpeditionDef {
  id: string;
  companionId: 'zevurika' | 'fermix' | 'kael' | 'seraphina' | 'eryndor' | 'gorthak';
  companionName: string;
  roleTitle: string;
  expeditionTitle: string;
  requestSummary: string;
  scenicDialogue: string;
  abilityName: string;
  abilityDescription: string;
  abilityCooldownSec: number;
  targetKingdom: KingdomId;
  targetPos: Vec2;
  rewardXp: number;
  rewardGold: number;
  rewardTitle?: string;
  accentHex: string;
}

export const COMPANION_EXPEDITIONS: CompanionExpeditionDef[] = [
  {
    id: 'exp_zevurika_dawn',
    companionId: 'zevurika',
    companionName: 'Zevurika Valerienne',
    roleTitle: 'Keeper of the Radiant Light',
    expeditionTitle: 'Lanterns Along the Old River Road',
    requestSummary: 'Walk with Zevurika to the Starfall Observatory ridge to dedicate a quiet memorial to the travelers who sheltered you both.',
    scenicDialogue: '“No matter how vast Eldoria becomes, Jacky, I am always glad we chose mercy over vengeance. Look how peaceful the valley glows tonight.”',
    abilityName: 'Dawnlight Sanctuary Pulse',
    abilityDescription: 'Every 16s in combat, Zevurika weaves a golden ward that restores +18 Vitality and cleanses stagger.',
    abilityCooldownSec: 16,
    targetKingdom: 'aurevian',
    targetPos: { x: 96, z: 74 },
    rewardXp: 320,
    rewardGold: 260,
    accentHex: '#fbbf24',
  },
  {
    id: 'exp_fermix_skysong',
    companionId: 'fermix',
    companionName: 'Fermix',
    roleTitle: 'The Eternal Black-Flame Guardian',
    expeditionTitle: 'Where the First Updrafts Meet',
    requestSummary: 'Soar alongside Fermix to the Caldera Forge-Paths so he can answer an ancient greeting call echoing from the high vents.',
    scenicDialogue: 'Fermix lowers his horned brow gently against your shoulder, rumbling a low harmonic purr that resonates with your sword’s hilt.',
    abilityName: 'Twin-Flame Ember Guidance',
    abilityDescription: 'Fermix highlights nearby hidden treasures & mechanisms and boosts combo synergy regeneration by +20%.',
    abilityCooldownSec: 14,
    targetKingdom: 'drakemoor',
    targetPos: { x: 142, z: -26 },
    rewardXp: 360,
    rewardGold: 280,
    rewardTitle: 'Eternal Partner of Fermix',
    accentHex: '#f97316',
  },
  {
    id: 'exp_kael_bastion',
    companionId: 'kael',
    companionName: 'Kael Draven',
    roleTitle: 'Sworn Vanguard & Tactician',
    expeditionTitle: 'Echoes of the Hollow Bastion',
    requestSummary: 'Join Kael at the abandoned Hollow Bastion to recover his mentor’s wooden sparring sword and test new counter formations.',
    scenicDialogue: '“My old captain told me a real swordsman protects people first and counts trophies never. Seeing you lead the Five Kingdoms—he’d be grinning ear to ear.”',
    abilityName: 'Vanguard Flanking Strike',
    abilityDescription: 'Every 15s during battle, Kael dashes in to stagger your locked target and expose a riposte opening.',
    abilityCooldownSec: 15,
    targetKingdom: 'ebonreach',
    targetPos: { x: -128, z: -62 },
    rewardXp: 340,
    rewardGold: 270,
    accentHex: '#38bdf8',
  },
  {
    id: 'exp_seraphina_aqueduct',
    companionId: 'seraphina',
    companionName: 'Seraphina Vey',
    roleTitle: 'Archivist of Living Promises',
    expeditionTitle: 'Inscriptions Beneath the Silver River',
    requestSummary: 'Accompany Seraphina into the Sunken Aqueduct Cavern to transcribe a pre-war poem honoring the Five Flames as living vows.',
    scenicDialogue: '“Read this line, Jacky: ‘A flame held in a fist burns out; a flame shared across five hearths lights an age.’ You lived that truth.”',
    abilityName: 'Aether Resonance Wave',
    abilityDescription: 'Every 16s, Seraphina sends a calm teal pulse that restores +22 Magic and slows aggressive enemies.',
    abilityCooldownSec: 16,
    targetKingdom: 'silverwyn',
    targetPos: { x: -74, z: 96 },
    rewardXp: 340,
    rewardGold: 275,
    accentHex: '#2dd4bf',
  },
  {
    id: 'exp_eryndor_hollow',
    companionId: 'eryndor',
    companionName: 'Eryndor',
    roleTitle: 'Silverwyn Star-Navigator (Continuation)',
    expeditionTitle: 'The Woodland Luthiers of Whispering Hollow',
    requestSummary: 'Continuing from Eryndor’s Expansion XII starlight charts, visit Whispering Hollow to commission a star-chime harp for Silverwyn’s observatory.',
    scenicDialogue: '“Remember when I thought the old charts were only for scholars? Watching the village children learn the constellations proves the sky belongs to everyone.”',
    abilityName: 'Starlight Insight',
    abilityDescription: 'Every 18s, Eryndor reveals enemy weaknesses and grants +15% critical precision for 8 seconds.',
    abilityCooldownSec: 18,
    targetKingdom: 'silverwyn',
    targetPos: { x: -154, z: 24 },
    rewardXp: 350,
    rewardGold: 285,
    accentHex: '#a855f7',
  },
  {
    id: 'exp_gorthak_pass',
    companionId: 'gorthak',
    companionName: 'Gorthak',
    roleTitle: 'Thornhelm Stone-Warden (Continuation)',
    expeditionTitle: 'Reopening the Giant’s Grain Road',
    requestSummary: 'Building upon Gorthak’s Expansion XII mountain oath, clear the Shattered Pass so winter caravans can cross Thornhelm safely again.',
    scenicDialogue: '“Hah! Feel that mountain wind, Jacky! My ancestors built this pass for friends, not fortresses—and today it carries warm bread and laughter once more!”',
    abilityName: 'Mountain-Breaker Quake',
    abilityDescription: 'Every 18s in battle, Gorthak slams his runic hammer to shatter nearby shields and bolster your guard.',
    abilityCooldownSec: 18,
    targetKingdom: 'thornhelm',
    targetPos: { x: -86, z: -156 },
    rewardXp: 360,
    rewardGold: 295,
    accentHex: '#60a5fa',
  },
];

// ----------------------------------------------------------------------------
// 5. COMBAT EVOLUTION — Grandmaster's Challenge (4 Style Exams & Objectives)
// ----------------------------------------------------------------------------

export interface GrandmasterExamDef {
  id: string;
  styleId: FightingStyleId;
  title: string;
  subtitle: string;
  arenaCenter: Vec2;
  kingdom: KingdomId;
  description: string;
  signatureBranchName: string;
  signatureBranchEffect: string;
  optionalObjectiveId: string;
  optionalObjectiveLabel: string;
  enemyWaves: Array<{
    label: string;
    count: number;
    includeShield: boolean;
    includeCommander: boolean;
    bossVariationName?: string;
  }>;
  sRankScore: number;
  rewardXp: number;
  rewardGold: number;
  rewardEssence: number;
  rewardTitle: string;
  accentHex: string;
}

export const GRANDMASTER_EXAMS: GrandmasterExamDef[] = [
  {
    id: 'gm_swift_blade',
    styleId: 'swift_blade',
    title: 'Grandmaster Exam: Tempest Precision',
    subtitle: 'Swift Blade · Parries, Directional Dodges & Aerial Chains',
    arenaCenter: { x: 34, z: 96 },
    kingdom: 'aurevian',
    description:
      'Outmaneuver agile Void Stalkers and coordinated shield-flankers with clean dodges, Perfect Parries, and swift aerial sword follow-ups.',
    signatureBranchName: 'Whirlwind Reposition Branch',
    signatureBranchEffect: 'Tap Dodge right after Zephyr Flurry to vault behind armored foes with zero stamina cost.',
    optionalObjectiveId: 'obj_parry_duelist',
    optionalObjectiveLabel: 'Mastery Bonus: Land 2+ Perfect Parries or Dodges without using a healing potion',
    enemyWaves: [
      { label: 'Phase I · Coordinated Flankers', count: 3, includeShield: true, includeCommander: false },
      { label: 'Phase II · Echo Duelist Commander', count: 3, includeShield: true, includeCommander: true, bossVariationName: 'Tactical Duelist Echo' },
    ],
    sRankScore: 1450,
    rewardXp: 680,
    rewardGold: 520,
    rewardEssence: 2,
    rewardTitle: 'Grandmaster of the Swift Blade',
    accentHex: '#38bdf8',
  },
  {
    id: 'gm_heavy_vanguard',
    styleId: 'heavy_vanguard',
    title: 'Grandmaster Exam: Unbroken Bastion',
    subtitle: 'Heavy Vanguard · Shield Breaking, Posture & Counter-Impact',
    arenaCenter: { x: -34, z: -132 },
    kingdom: 'thornhelm',
    description:
      'Break fortified phalanx shields and Flamebreaker juggernauts by reading heavy telegraphs and punishing openings with Charged Cleaves.',
    signatureBranchName: 'Guard-Shatter Disarm Branch',
    signatureBranchEffect: 'Follow Sunder Quake with Heavy Strike to stagger shielded commanders for 3.5s.',
    optionalObjectiveId: 'obj_unyielding_wall',
    optionalObjectiveLabel: 'Mastery Bonus: Complete exam with > 60% Vitality remaining',
    enemyWaves: [
      { label: 'Phase I · Shield Phalanx', count: 3, includeShield: true, includeCommander: false },
      { label: 'Phase II · Iron Breaker Captain', count: 3, includeShield: true, includeCommander: true, bossVariationName: 'Bastion Breaker Echo' },
    ],
    sRankScore: 1500,
    rewardXp: 710,
    rewardGold: 550,
    rewardEssence: 2,
    rewardTitle: 'Grandmaster of the Iron Vanguard',
    accentHex: '#f59e0b',
  },
  {
    id: 'gm_arcane_warrior',
    styleId: 'arcane_warrior',
    title: 'Grandmaster Exam: Aether-Blade Harmony',
    subtitle: 'Arcane Warrior · Spell-to-Sword Transitions & Interrupts',
    arenaCenter: { x: -108, z: 58 },
    kingdom: 'silverwyn',
    description:
      'Disrupt channeling Covenant Sentinels and elemental ward-guards by weaving spells seamlessly between sword combos.',
    signatureBranchName: 'Arcane Purge Pulse Branch',
    signatureBranchEffect: 'Weaving a spell after Aether Converge strips enemy rune-wards and restores 25 Magic.',
    optionalObjectiveId: 'obj_arcane_tempo',
    optionalObjectiveLabel: 'Mastery Bonus: Weave 3+ Spell-to-Sword transitions or Arcane Interrupts',
    enemyWaves: [
      { label: 'Phase I · Runic Sentinels', count: 3, includeShield: true, includeCommander: false },
      { label: 'Phase II · Astral Arch-Sentinel', count: 3, includeShield: true, includeCommander: true, bossVariationName: 'Astral Sentinel Echo' },
    ],
    sRankScore: 1520,
    rewardXp: 720,
    rewardGold: 560,
    rewardEssence: 2,
    rewardTitle: 'Grandmaster of Aether & Steel',
    accentHex: '#2dd4bf',
  },
  {
    id: 'gm_dragon_guardian',
    styleId: 'dragon_guardian',
    title: 'Grandmaster Exam: Sovereign Twin-Flame',
    subtitle: 'Dragon Guardian · Fermix Synchronization & Battlefield Control',
    arenaCenter: { x: 118, z: -62 },
    kingdom: 'drakemoor',
    description:
      'Command Fermix’s ground wards, Elder Roar interrupts, and aerial strikes in harmony with your blade against a Dread Commander battalion.',
    signatureBranchName: 'Twin-Flame Lift Branch',
    signatureBranchEffect: 'Triggering Fermix Roar or Wing Guard during Draconic Ascension extends synergy by +4s.',
    optionalObjectiveId: 'obj_twin_harmony',
    optionalObjectiveLabel: 'Mastery Bonus: Trigger 2+ Fermix Tactical Assists or Ascended Dragon Arts',
    enemyWaves: [
      { label: 'Phase I · Vanguard & Sky Reavers', count: 3, includeShield: true, includeCommander: false },
      { label: 'Phase II · Dread Warhorn Sovereign', count: 4, includeShield: true, includeCommander: true, bossVariationName: 'Dread Sovereign Echo' },
    ],
    sRankScore: 1600,
    rewardXp: 780,
    rewardGold: 610,
    rewardEssence: 3,
    rewardTitle: 'Eternal Grandmaster of Eldoria',
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 6. FERMIX — THE ETERNAL GUARDIAN (4 Cooperative Dragon Trials)
// ----------------------------------------------------------------------------

export interface DragonCoopTrialDef {
  id: string;
  title: string;
  subtitle: string;
  kingdom: KingdomId;
  focus: 'Precision Navigation' | 'Aerial Targets' | 'Co-op Ground & Sky' | 'Controlled Landing';
  startPos: Vec2;
  description: string;
  sRankTimeSec: number;
  ringCount: number;
  rewardXp: number;
  rewardGold: number;
  rewardBondXp: number;
  rewardEssence: number;
  accentHex: string;
}

export const DRAGON_COOP_TRIALS: DragonCoopTrialDef[] = [
  {
    id: 'dcoop_silver_slalom',
    title: 'Silver River Precision Slalom',
    subtitle: 'Low-Altitude Obstacle & Wind-Roll Control',
    kingdom: 'silverwyn',
    focus: 'Precision Navigation',
    startPos: { x: -94, z: 72 },
    description: 'Thread Fermix smoothly through 7 luminous canopy gates above Moonlit Lake without stalling, finishing with a clean river-bank touchdown.',
    sRankTimeSec: 44,
    ringCount: 7,
    rewardXp: 360,
    rewardGold: 290,
    rewardBondXp: 130,
    rewardEssence: 1,
    accentHex: '#2dd4bf',
  },
  {
    id: 'dcoop_aurevian_targets',
    title: 'Golden Spire Aerial Target Exercise',
    subtitle: 'Flame-Breath Accuracy & Dive Timing',
    kingdom: 'aurevian',
    focus: 'Aerial Targets',
    startPos: { x: 42, z: 68 },
    description: 'Soar above Aurevian’s towers and ignite 6 floating lantern targets using Fermix’s breath and swift wing-rolls.',
    sRankTimeSec: 48,
    ringCount: 6,
    rewardXp: 390,
    rewardGold: 310,
    rewardBondXp: 145,
    rewardEssence: 1,
    accentHex: '#f5b942',
  },
  {
    id: 'dcoop_thornhelm_landing',
    title: 'Frost-Peak Controlled Touchdown',
    subtitle: 'High-Altitude Glide & Precision Landing',
    kingdom: 'thornhelm',
    focus: 'Controlled Landing',
    startPos: { x: -58, z: -138 },
    description: 'Ride Thornhelm’s alpine updrafts through 7 glacial arches and execute a controlled glide-landing inside the beacon ring.',
    sRankTimeSec: 52,
    ringCount: 7,
    rewardXp: 420,
    rewardGold: 340,
    rewardBondXp: 160,
    rewardEssence: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'dcoop_caldera_symphony',
    title: 'Twin-Flame Thermal Symphony',
    subtitle: 'Ultimate Co-op Timing Across Drakemoor',
    kingdom: 'drakemoor',
    focus: 'Co-op Ground & Sky',
    startPos: { x: 136, z: -42 },
    description: 'Chain volcanic thermal drafts through 8 high-speed fiery rings in tight rhythm with Fermix’s Ascended wing-boost.',
    sRankTimeSec: 56,
    ringCount: 8,
    rewardXp: 480,
    rewardGold: 390,
    rewardBondXp: 190,
    rewardEssence: 2,
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 7. THE ETERNAL FORGE — Horizontal Specializations, Imprint Auras & Challenges
// ----------------------------------------------------------------------------

export interface HorizontalEquipmentTraitDef {
  id: HorizontalEquipmentTraitId;
  name: string;
  focusStyle: FightingStyleId | 'all';
  strengthText: string;
  tradeoffText: string;
  damageMult: number;
  defenseDelta: number;
  mobilityDeltaPct: number;
  staminaCostDeltaPct: number;
  magicBonusPct: number;
  dragonCoopPct: number;
  costGold: number;
  costShards: number;
  accentHex: string;
}

export const HORIZONTAL_EQUIPMENT_TRAITS: HorizontalEquipmentTraitDef[] = [
  {
    id: 'trait_zephyr_edge',
    name: 'Zephyr Featherweight Temper',
    focusStyle: 'swift_blade',
    strengthText: '+14% Mobility & Combo Fluidity · -14% Dodge Stamina',
    tradeoffText: '-5 Raw Armor Rating (lightweight balance)',
    damageMult: 1.04,
    defenseDelta: -5,
    mobilityDeltaPct: 14,
    staminaCostDeltaPct: -14,
    magicBonusPct: 0,
    dragonCoopPct: 0,
    costGold: 260,
    costShards: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'trait_bulwark_temper',
    name: 'Thornhelm Bulwark Laminate',
    focusStyle: 'heavy_vanguard',
    strengthText: '+16 Defense · +15% Guard & Heavy Posture',
    tradeoffText: '-6% Sprint Mobility (reinforced plate)',
    damageMult: 1.03,
    defenseDelta: 16,
    mobilityDeltaPct: -6,
    staminaCostDeltaPct: 6,
    magicBonusPct: 0,
    dragonCoopPct: 0,
    costGold: 260,
    costShards: 2,
    accentHex: '#f59e0b',
  },
  {
    id: 'trait_aether_conduit',
    name: 'Silverwyn Aether Filigree',
    focusStyle: 'arcane_warrior',
    strengthText: '+18% Spell & Skill Resonance · Faster Magic Recovery',
    tradeoffText: '-4% Basic Physical Swing Damage',
    damageMult: 0.96,
    defenseDelta: 4,
    mobilityDeltaPct: 4,
    staminaCostDeltaPct: 0,
    magicBonusPct: 18,
    dragonCoopPct: 4,
    costGold: 260,
    costShards: 2,
    accentHex: '#2dd4bf',
  },
  {
    id: 'trait_dragonfire_alloy',
    name: 'Drakemoor Twin-Flame Alloy',
    focusStyle: 'dragon_guardian',
    strengthText: '+22% Fermix Synergy & Aerial Strike Power',
    tradeoffText: '+8% Heavy Attack Stamina Cost',
    damageMult: 1.05,
    defenseDelta: 6,
    mobilityDeltaPct: 0,
    staminaCostDeltaPct: 8,
    magicBonusPct: 6,
    dragonCoopPct: 22,
    costGold: 280,
    costShards: 2,
    accentHex: '#f97316',
  },
  {
    id: 'trait_shadowstep_weave',
    name: 'Ebonreach Shadowstep Weave',
    focusStyle: 'swift_blade',
    strengthText: '+16% Flank & Counter Precision · +10% Mobility',
    tradeoffText: '-6 Raw Armor Rating',
    damageMult: 1.06,
    defenseDelta: -6,
    mobilityDeltaPct: 10,
    staminaCostDeltaPct: -10,
    magicBonusPct: 4,
    dragonCoopPct: 0,
    costGold: 270,
    costShards: 2,
    accentHex: '#c084fc',
  },
  {
    id: 'trait_covenant_balance',
    name: 'Five Flames Balanced Temper',
    focusStyle: 'all',
    strengthText: '+6 Defense · +6% Mobility · +8% Magic · +8% Dragon Co-op',
    tradeoffText: 'Balanced utility with no extreme penalty',
    damageMult: 1.03,
    defenseDelta: 6,
    mobilityDeltaPct: 6,
    staminaCostDeltaPct: -4,
    magicBonusPct: 8,
    dragonCoopPct: 8,
    costGold: 290,
    costShards: 2,
    accentHex: '#fde047',
  },
  // Expansion XIV — Eternal Equipment Mastery Horizontal Traits
  {
    id: 'trait_stormcaller_edge',
    name: 'Sunspire Stormcaller Temper',
    focusStyle: 'swift_blade',
    strengthText: '+16% Aerial & Counter Velocity · +10% Magic Surge',
    tradeoffText: '-7 Raw Armor Rating (feather-gale edge)',
    damageMult: 1.07,
    defenseDelta: -7,
    mobilityDeltaPct: 16,
    staminaCostDeltaPct: -10,
    magicBonusPct: 10,
    dragonCoopPct: 4,
    costGold: 300,
    costShards: 2,
    accentHex: '#60a5fa',
  },
  {
    id: 'trait_aegis_resonance',
    name: 'Frostveil Aegis Resonance',
    focusStyle: 'heavy_vanguard',
    strengthText: '+20 Defense · +12% Perfect Parry & Guard Stability',
    tradeoffText: '-8% Sprint Mobility (heavy bastion alloy)',
    damageMult: 1.02,
    defenseDelta: 20,
    mobilityDeltaPct: -8,
    staminaCostDeltaPct: 8,
    magicBonusPct: 4,
    dragonCoopPct: 6,
    costGold: 310,
    costShards: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'trait_skyhunter_balance',
    name: 'Celestial Skyhunter Balance',
    focusStyle: 'dragon_guardian',
    strengthText: '+25% Fermix Co-op & Aerial Strike Synergy · +8% Mobility',
    tradeoffText: '-4% Base Ground Heavy Damage',
    damageMult: 0.98,
    defenseDelta: 4,
    mobilityDeltaPct: 8,
    staminaCostDeltaPct: -4,
    magicBonusPct: 8,
    dragonCoopPct: 25,
    costGold: 320,
    costShards: 2,
    accentHex: '#fbbf24',
  },
  {
    id: 'trait_relic_harmonic',
    name: 'Relic Codex Harmonic Inlay',
    focusStyle: 'arcane_warrior',
    strengthText: '+22% Aether Resonance · +10% Ability Efficiency',
    tradeoffText: '-6% Basic Physical Swing Damage',
    damageMult: 0.95,
    defenseDelta: 6,
    mobilityDeltaPct: 6,
    staminaCostDeltaPct: -6,
    magicBonusPct: 22,
    dragonCoopPct: 8,
    costGold: 320,
    costShards: 3,
    accentHex: '#a855f7',
  },
];

export interface ImprintVisualStyleDef {
  id: ImprintVisualStyleId;
  name: string;
  description: string;
  bladeTintHex: number;
  glowTintHex: number;
  accentHex: string;
}

export const IMPRINT_VISUAL_STYLES: ImprintVisualStyleDef[] = [
  { id: 'aura_radiant_filigree', name: 'Radiant Covenant Filigree', description: 'Warm golden arcs tracing every blade edge.', bladeTintHex: 0xfef08a, glowTintHex: 0xf5b942, accentHex: '#f5b942' },
  { id: 'aura_starlight_ribbon', name: 'Silverwyn Starlight Ribbon', description: 'Luminous silver-teal ribbons drifting softly from steel.', bladeTintHex: 0xccfbf1, glowTintHex: 0x2dd4bf, accentHex: '#2dd4bf' },
  { id: 'aura_obsidian_flame', name: 'Fermix Obsidian Ember', description: 'Deep indigo-orange dragonfire sparks honoring Fermix.', bladeTintHex: 0xfdba74, glowTintHex: 0xf97316, accentHex: '#f97316' },
  { id: 'aura_prismatic_promise', name: 'Five Flames Prismatic Glow', description: 'Harmonized starlight sheen blending all five living promises.', bladeTintHex: 0xe0e7ff, glowTintHex: 0xc084fc, accentHex: '#c084fc' },
  { id: 'aura_eclipse_corona', name: 'Eclipse Corona Radiance', description: 'Royal obsidian-violet halo ringed in burnished solar gold.', bladeTintHex: 0xfde68a, glowTintHex: 0xa855f7, accentHex: '#a855f7' },
  { id: 'aura_emerald_tempest', name: 'Emerald Tempest Swirl', description: 'Vibrant forest wind-sparks echoing the Jade Root Labyrinth.', bladeTintHex: 0xa7f3d0, glowTintHex: 0x10b981, accentHex: '#10b981' },
  { id: 'aura_glacial_prism', name: 'Frostveil Glacial Prism', description: 'Refracted aurora ice crystals gliding along forged steel.', bladeTintHex: 0xe0f2fe, glowTintHex: 0x38bdf8, accentHex: '#38bdf8' },
  // Expansion XV — Legendary Style Collection Auras
  { id: 'aura_sovereign_crown', name: 'Sovereign Eternal Crown', description: 'Regal golden filigree crowned with five rotating ember-motes.', bladeTintHex: 0xfef08a, glowTintHex: 0xf59e0b, accentHex: '#f59e0b' },
  { id: 'aura_ancient_constellation', name: 'Ancient Star-Canopy Halo', description: 'Silver-indigo constellation ribbons echoing the Forgotten Kingdoms.', bladeTintHex: 0xe0f2fe, glowTintHex: 0x6366f1, accentHex: '#818cf8' },
  { id: 'aura_covenant_eclipse', name: 'Covenant Prism Eclipse', description: 'Harmonized twilight-and-teal refraction halo from the Umbral Vaults.', bladeTintHex: 0xf5d0fe, glowTintHex: 0x14b8a6, accentHex: '#2dd4bf' },
];

export interface EquipmentChallengeDef {
  id: string;
  title: string;
  description: string;
  rewardGold: number;
  rewardShards: number;
  rewardCosmeticId?: string;
  check: (p: PlayerProgress) => { current: number; target: number; completed: boolean };
}

export const EQUIPMENT_MASTERY_CHALLENGES: EquipmentChallengeDef[] = [
  {
    id: 'eqch_horizontal_artisan',
    title: 'Artisan of Horizontal Balance',
    description: 'Apply 2 Horizontal Equipment Specializations across your weapons or armors.',
    rewardGold: 360,
    rewardShards: 3,
    check: (p) => {
      const c =
        Object.keys(p.weaponHorizontalTraits ?? {}).length +
        Object.keys(p.armorHorizontalTraits ?? {}).length;
      return { current: c, target: 2, completed: c >= 2 };
    },
  },
  {
    id: 'eqch_loadout_strategist',
    title: 'Master of Six Builds',
    description: 'Configure at least 4 distinct Combat Loadouts.',
    rewardGold: 340,
    rewardShards: 2,
    check: (p) => {
      const c = (p.combatLoadouts ?? []).length;
      return { current: c, target: 4, completed: c >= 4 };
    },
  },
  {
    id: 'eqch_collection_curator',
    title: 'Armory Archivist',
    description: 'Collect at least 6 Weapons and 5 Armor sets in your collection archive.',
    rewardGold: 420,
    rewardShards: 3,
    check: (p) => {
      const w = p.inventory.ownedWeapons.length;
      const a = p.inventory.ownedArmors.length;
      return { current: Math.min(11, w + a), target: 11, completed: w >= 6 && a >= 5 };
    },
  },
  // Expansion XIV — Infinite Legends Forge Challenges
  {
    id: 'eqch_named_build_architect',
    title: 'Architect of Named Builds',
    description: 'Save at least 2 custom Named Equipment Builds combining horizontal traits and visual auras.',
    rewardGold: 420,
    rewardShards: 3,
    check: (p) => {
      const c = (p.namedEquipmentBuilds ?? []).length;
      return { current: c, target: 2, completed: c >= 2 };
    },
  },
  {
    id: 'eqch_raid_visual_mastery',
    title: 'Aura of the Elder Threats',
    description: 'Clear 1+ Legendary World Raid and equip one of the new Visual Identity Auras.',
    rewardGold: 480,
    rewardShards: 3,
    check: (p) => {
      const hasRaid = Object.values(p.worldRaidRecords ?? {}).some((r) => r.clears > 0) ? 1 : 0;
      const hasNewAura = ['aura_eclipse_corona', 'aura_emerald_tempest', 'aura_glacial_prism'].includes(
        p.imprintVisualStyle
      )
        ? 1
        : 0;
      return { current: hasRaid + hasNewAura, target: 2, completed: hasRaid === 1 && hasNewAura === 1 };
    },
  },
  {
    id: 'eqch_infinite_armorer',
    title: 'Infinite Legends Armorer',
    description: 'Apply 4+ Horizontal Equipment Traits across your arsenal without resetting Eternal Rank +10.',
    rewardGold: 520,
    rewardShards: 4,
    check: (p) => {
      const c =
        Object.keys(p.weaponHorizontalTraits ?? {}).length +
        Object.keys(p.armorHorizontalTraits ?? {}).length;
      return { current: Math.min(4, c), target: 4, completed: c >= 4 };
    },
  },
];

// ----------------------------------------------------------------------------
// 8. THE GRAND KINGDOM CELEBRATION — 5 Interactive Festival Mini-Games & Shop
// ----------------------------------------------------------------------------

export interface FestivalActivityDef {
  id: string;
  kingdom: KingdomId;
  festivalName: string;
  activityTitle: string;
  activityKind: 'archery' | 'music_chimes' | 'board_strategy' | 'obstacle_rings' | 'anvil_rhythm';
  traditionDescription: string;
  foodStallItem: string;
  npcFestivalQuote: string;
  targetScoreForGold: number;
  accentHex: string;
}

export const GRAND_FESTIVAL_ACTIVITIES: FestivalActivityDef[] = [
  {
    id: 'fest_game_aurevian_archery',
    kingdom: 'aurevian',
    festivalName: 'Festival of the Golden Dawn',
    activityTitle: 'Golden Dawn Archery Range',
    activityKind: 'archery',
    traditionDescription: 'Aurevian townsfolk hang painted wooden sun-targets across Briar Glen’s meadow for friendly marksmanship contests.',
    foodStallItem: 'Honey-Glazed Briar Tart',
    npcFestivalQuote: '“Take your aim, Jacky! Even Zevurika hit three bullseyes earlier!” — Archer Talia',
    targetScoreForGold: 120,
    accentHex: '#f5b942',
  },
  {
    id: 'fest_game_silverwyn_chimes',
    kingdom: 'silverwyn',
    festivalName: 'Starlight Canopy Vigil',
    activityTitle: 'Starlight Harp & Chime Resonance',
    activityKind: 'music_chimes',
    traditionDescription: 'Follow the glowing four-note silver chime melodies reflected across Moonlit Lake.',
    foodStallItem: 'Moonberry Blossom Tea',
    npcFestivalQuote: '“Listen closely—the lake echoes every pure chord back to the stars.” — Musician Elyra',
    targetScoreForGold: 100,
    accentHex: '#2dd4bf',
  },
  {
    id: 'fest_game_ebonreach_board',
    kingdom: 'ebonreach',
    festivalName: 'Night of a Thousand Dusk Lanterns',
    activityTitle: 'Five Flames Lantern-Board',
    activityKind: 'board_strategy',
    traditionDescription: 'A cherished Ebonreach tavern strategy game: light all 9 lanterns in harmony by toggling cross-linked lantern tiles.',
    foodStallItem: 'Spiced Marsh-Ginger Cake',
    npcFestivalQuote: '“Patience and pattern-sight beat haste every time at the Dusk Board!” — Elder Merek',
    targetScoreForGold: 110,
    accentHex: '#c084fc',
  },
  {
    id: 'fest_game_thornhelm_rings',
    kingdom: 'thornhelm',
    festivalName: 'Winter-Hearth Giant’s Feast',
    activityTitle: 'Frost-Peak Target & Ring Strike',
    activityKind: 'obstacle_rings',
    traditionDescription: 'Strike swiftly moving frost-carved shields before the mountain horn sounds in Thornhelm’s jovial winter test.',
    foodStallItem: 'Roasted Pine-Nut Flatbread',
    npcFestivalQuote: '“Gorthak’s record is ten clean strikes in one breath—show us what you’ve got!” — Smith Borda',
    targetScoreForGold: 120,
    accentHex: '#38bdf8',
  },
  {
    id: 'fest_game_drakemoor_anvil',
    kingdom: 'drakemoor',
    festivalName: 'Festival of the First Ember',
    activityTitle: 'Ember-Forge Anvil Rhythm',
    activityKind: 'anvil_rhythm',
    traditionDescription: 'Strike the glowing dragonsteel bar right as the amber spark enters the sweet-spot hammer zone.',
    foodStallItem: 'Caldera Cinnamon Ember-Skewers',
    npcFestivalQuote: '“Strike on the golden beat, never too soon—that’s how legends temper steel!” — Master Smith Oren',
    targetScoreForGold: 130,
    accentHex: '#f97316',
  },
];

export interface FestivalRewardDef {
  id: string;
  name: string;
  kind: 'Camp Decor' | 'Outfit' | 'Title' | 'Supply Bundle';
  costTokens: number;
  description: string;
  campDecorId?: string;
  cosmeticId?: string;
  titleText?: string;
  accentHex: string;
}

export const FESTIVAL_TOKEN_REWARDS: FestivalRewardDef[] = [
  {
    id: 'frep_garland',
    name: 'Five Kingdoms Festival Garland',
    kind: 'Camp Decor',
    costTokens: 3,
    description: 'Vibrant celebratory ribbons and lanterns to hang across your Adventurer’s Haven camp.',
    campDecorId: 'decor_festival_garland',
    accentHex: '#fde047',
  },
  {
    id: 'frep_elder_crest',
    name: 'Twin-Flame Dragon Standard',
    kind: 'Camp Decor',
    costTokens: 4,
    description: 'Hand-embroidered ceremonial banner honoring Jacky and Fermix.',
    campDecorId: 'decor_elder_crest',
    accentHex: '#fb923c',
  },
  {
    id: 'frep_outfit_celebrant',
    name: 'Five Kingdoms Festival Finery',
    kind: 'Outfit',
    costTokens: 5,
    description: 'Embroidered cobalt-and-gold ceremonial cloak worn during the Grand Kingdom Celebrations.',
    cosmeticId: 'outfit_festival_celebrant',
    accentHex: '#f5b942',
  },
  {
    id: 'frep_title_celebrant',
    name: 'Title: “Beloved of the Five Kingdoms”',
    kind: 'Title',
    costTokens: 4,
    description: 'A warm honor bestowed by the festival guilds of Eldoria.',
    titleText: 'Beloved of the Five Kingdoms',
    accentHex: '#2dd4bf',
  },
  {
    id: 'frep_elixir_hamper',
    name: 'Grand Festival Feast Hamper',
    kind: 'Supply Bundle',
    costTokens: 2,
    description: 'Replenishes +3 Vitality Draughts, +3 Aether Elixirs, +2 Pine Tonics & +1 Aether Shard.',
    accentHex: '#4ade80',
  },
];

// ----------------------------------------------------------------------------
// 9. PHOTO CREATOR — 5 Kingdom Photo Challenges & Atmospheres
// ----------------------------------------------------------------------------

export interface PhotoChallengeDef {
  id: string;
  title: string;
  kingdom: KingdomId;
  prompt: string;
  requiredPose?: PhotoPoseId;
  requiredAtmosphere?: PhotoAtmosphereId;
  rewardTokens: number;
  rewardGold: number;
  accentHex: string;
}

export const PHOTO_CHALLENGES: PhotoChallengeDef[] = [
  {
    id: 'photo_ch_golden_camp',
    title: 'Hearthlight at Dusk',
    kingdom: 'aurevian',
    prompt: 'Capture a photograph using the Campfire Rest pose with warm Embers or Golden Hour atmosphere.',
    requiredPose: 'campfire_rest',
    rewardTokens: 2,
    rewardGold: 160,
    accentHex: '#f5b942',
  },
  {
    id: 'photo_ch_fermix_bond',
    title: 'Portrait of the Eternal Guardian',
    kingdom: 'drakemoor',
    prompt: 'Capture a close portrait using the Fermix Nuzzle or Twin Dragon Bond pose.',
    requiredPose: 'fermix_nuzzle',
    rewardTokens: 2,
    rewardGold: 180,
    accentHex: '#f97316',
  },
  {
    id: 'photo_ch_silverwyn_leaves',
    title: 'Drifting Canopy Leaves',
    kingdom: 'silverwyn',
    prompt: 'Frame a tranquil portrait using Falling Leaves or Aether Sparks atmospheric particles.',
    requiredAtmosphere: 'leaves',
    rewardTokens: 2,
    rewardGold: 170,
    accentHex: '#2dd4bf',
  },
  {
    id: 'photo_ch_thornhelm_snow',
    title: 'Winter Sentinel of the North',
    kingdom: 'thornhelm',
    prompt: 'Take a dramatic snowfall snapshot with the Snow atmosphere enabled.',
    requiredAtmosphere: 'snow',
    rewardTokens: 2,
    rewardGold: 185,
    accentHex: '#38bdf8',
  },
  {
    id: 'photo_ch_companions',
    title: 'Fellowship of Eldoria',
    kingdom: 'ebonreach',
    prompt: 'Capture a commemorative shot using the Companion Group framing pose.',
    requiredPose: 'companion_group',
    rewardTokens: 3,
    rewardGold: 210,
    accentHex: '#c084fc',
  },
];

// ----------------------------------------------------------------------------
// 10. EXPANSION XIII COSMETICS & ACHIEVEMENTS
// ----------------------------------------------------------------------------

export const EXPANSION_XIII_COSMETICS: CosmeticItemDef[] = [
  {
    id: 'outfit_festival_celebrant',
    name: 'Five Kingdoms Festival Finery',
    slot: 'outfit',
    description: 'Deep twilight-indigo ceremonial attire accented with gold embroidery from all five kingdoms.',
    unlockHint: 'Redeem at the Grand Kingdom Festival Token Shop',
    tunicColor: 0x1a223b,
    trimColor: 0xf5b942,
    cloakHex: '#b45309',
  },
  {
    id: 'blade_frontier_aurora',
    name: 'Eternal Frontier Aurora Edge',
    slot: 'blade_style',
    description: 'Gentle northern-lights sheen forged for explorers who chart Eldoria’s hidden passes.',
    unlockHint: 'Discover 4 Eternal Frontier zones',
    bladeColor: 0xe0f2fe,
    glowColor: 0x38bdf8,
  },
];

export const EXPANSION_XIII_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_eternal_frontier_seeker',
    title: 'Beyond the Five Flames',
    category: 'exploration',
    description: 'Discover at least 4 Eternal Frontier zones across Eldoria.',
    rewardGold: 620,
    rewardCosmeticId: 'blade_frontier_aurora',
  },
  {
    id: 'ach_adventurers_haven',
    title: 'Home Beneath the Stars',
    category: 'story',
    description: 'Unlock 4 Adventurer’s Haven camp upgrades and display 2 trophies at camp.',
    rewardGold: 520,
  },
  {
    id: 'ach_bonds_beyond_battle',
    title: 'Bonds Beyond Battle',
    category: 'story',
    description: 'Complete 3 Companion Expeditions alongside your friends.',
    rewardGold: 580,
  },
  {
    id: 'ach_grandmaster_challenger',
    title: 'Eldoria’s Grandmaster',
    category: 'combat',
    description: 'Clear 2 Fighting-Style Grandmaster Examinations.',
    rewardGold: 650,
  },
  {
    id: 'ach_eternal_guardian_coop',
    title: 'Wings in Perfect Harmony',
    category: 'dragon',
    description: 'Complete 2 Cooperative Dragon Trials with Fermix.',
    rewardGold: 560,
  },
  {
    id: 'ach_festival_champion',
    title: 'Heart of the Grand Celebration',
    category: 'exploration',
    description: 'Play 3 Grand Kingdom Festival activities and claim a Festival Token reward.',
    rewardGold: 500,
  },
  {
    id: 'ach_memories_historian',
    title: 'Memories of Eldoria',
    category: 'exploration',
    description: 'Complete 2 Kingdom Photo Challenges and save a photograph to your Album.',
    rewardGold: 480,
  },
  {
    id: 'ach_living_world_guardian',
    title: 'Eldoria Remembers',
    category: 'story',
    description: 'Complete 3 Living World Settlement & Patrol Contracts.',
    rewardGold: 540,
  },
];

export function computeEternalWorldSummary(p: PlayerProgress): {
  overallPct: number;
  frontierDone: number;
  mechanismsDone: number;
  treasuresDone: number;
  contractsDone: number;
  campUpgradesDone: number;
  expeditionsDone: number;
  grandmasterDone: number;
  dragonCoopDone: number;
  festivalsPlayed: number;
  photoChallengesDone: number;
} {
  const frontierDone = (p.discoveredFrontierZones ?? []).length;
  const mechanismsDone = (p.activatedFrontierMechanisms ?? []).length;
  const treasuresDone = (p.discoveredTreasureRoutes ?? []).length;
  const contractsDone = (p.completedLivingContracts ?? []).length;
  const campUpgradesDone = (p.campState?.unlockedUpgrades ?? []).length;
  const expeditionsDone = (p.completedExpeditions ?? []).length;
  const grandmasterDone = GRANDMASTER_EXAMS.filter(
    (e) => (p.grandmasterExamRecords?.[e.id]?.clears ?? 0) > 0
  ).length;
  const dragonCoopDone = DRAGON_COOP_TRIALS.filter(
    (d) => (p.dragonCoopTrialRecords?.[d.id]?.clears ?? 0) > 0
  ).length;
  const festivalsPlayed = Object.keys(p.festivalMinigameRecords ?? {}).length;
  const photoChallengesDone = (p.completedPhotoChallenges ?? []).length;

  const ratios = [
    frontierDone / ETERNAL_FRONTIER_ZONES.length,
    Math.min(1, mechanismsDone / 12),
    treasuresDone / HIDDEN_TREASURE_ROUTES.length,
    contractsDone / LIVING_WORLD_CONTRACTS.length,
    campUpgradesDone / CAMP_UPGRADES.length,
    expeditionsDone / COMPANION_EXPEDITIONS.length,
    grandmasterDone / GRANDMASTER_EXAMS.length,
    dragonCoopDone / DRAGON_COOP_TRIALS.length,
    festivalsPlayed / GRAND_FESTIVAL_ACTIVITIES.length,
    photoChallengesDone / PHOTO_CHALLENGES.length,
  ];
  const overallPct = Math.round((ratios.reduce((a, b) => a + b, 0) / ratios.length) * 100);
  return {
    overallPct,
    frontierDone,
    mechanismsDone,
    treasuresDone,
    contractsDone,
    campUpgradesDone,
    expeditionsDone,
    grandmasterDone,
    dragonCoopDone,
    festivalsPlayed,
    photoChallengesDone,
  };
}
