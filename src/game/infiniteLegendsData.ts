import { AchievementDef, CosmeticItemDef } from './legendData';
import {
  CampThemeId,
  ChampionDifficultyTier,
  ChampionMetricsBreakdown,
  EnemyArchetype,
  FightingStyleId,
  InfiniteExpeditionRegionId,
  KingdomId,
  PhotoAlbumCategory,
  PhotoLightingPresetId,
  PhotoPoseId,
  PlayerProgress,
  RaidDifficultyModifierId,
  Vec2,
  WorldRaidId,
} from './types';

// ============================================================================
// ULTIMATE EXPANSION XIV — THE AGE OF INFINITE LEGENDS
// 100% additive data registries for:
// 1. Infinite Frontier (6 large-scale expedition regions, 12 puzzles, 6 secret clue sites)
// 2. Living Threats of Eldoria (8 dynamic multi-kingdom & Forgotten Realm world events)
// 3. Legendary World Raids (6 elder threat raid encounters + 4 difficulty modifiers)
// 4. Hall of Champions (16 style mastery trials + 7-axis performance evaluation)
// 5. Dragonflight Mastery (4 additional Sky-Ring courses 10–13 + 4 sky landmarks + 4 aerial routes)
// 6. The Relic Codex (15 ancient artifacts in 5 Kingdom Relic Sets with 3D blueprints)
// 7. Adventurer's Haven Advanced Activities (7 themes, cooking, lore scrolls, visitors)
// 8. Companion Expedition Storylines (6 multi-stage stories with decisions & campfire talks)
// 9. Kingdom Hero Requests (10 regional requests) & 5 Recognition Ceremonies
// 10. Photo Creator Storytelling (6 new challenges, 5 lighting presets, album categories)
// 11. Expansion XIV Cosmetics, Achievements & Infinite Legends Completion Summary
// ============================================================================

// ----------------------------------------------------------------------------
// 1. THE INFINITE FRONTIER — 6 Legendary Expedition Regions
// ----------------------------------------------------------------------------

export interface InfinitePuzzleDef {
  id: string;
  label: string;
  kind: 'ancient_mechanism' | 'magical_barrier' | 'movable_structure' | 'elemental_interaction';
  pos: Vec2;
  hint: string;
  rewardXp: number;
  rewardGold: number;
}

export interface InfiniteExpeditionRegionDef {
  id: InfiniteExpeditionRegionId;
  name: string;
  subtitle: string;
  kingdom: KingdomId;
  kind: 'obsidian_chasm' | 'jade_labyrinth' | 'sunspire_cliffs' | 'drowned_sanctum' | 'frostveil_catacombs' | 'celestial_aerie';
  center: Vec2;
  radius: number;
  atmosphereLabel: string;
  soundtrackMood: string;
  layersSummary: string;
  description: string;
  puzzles: InfinitePuzzleDef[];
  secretClueId: string;
  secretClueTitle: string;
  secretClueHint: string;
  secretCluePos: Vec2;
  uniqueWildlifeId: string;
  uniqueWildlifeName: string;
  uniqueWildlifeNote: string;
  eliteGuardianName: string;
  treasureRouteNote: string;
  explorationObjectiveId: string;
  explorationObjectiveLabel: string;
  rewardXp: number;
  rewardGold: number;
  rewardRelicId: string;
  accentHex: string;
}

export const INFINITE_EXPEDITION_REGIONS: InfiniteExpeditionRegionDef[] = [
  {
    id: 'inf_obsidian_chasm',
    name: 'The Obsidian Chasm',
    subtitle: 'Volcanic Ravine · Basalt Caves · Magma-Bridge Ruins',
    kingdom: 'drakemoor',
    kind: 'obsidian_chasm',
    center: { x: 162, z: -84 },
    radius: 34,
    atmosphereLabel: 'Glowing Ember Updrafts & Resonant Basalt Chasms',
    soundtrackMood: 'Deep War-Drums & Molten Brass Resonance',
    layersSummary: 'Upper caldera rim, collapsed basalt bridge, and glowing underground forge-cave.',
    description:
      'A towering rift torn open beneath Drakemoor’s eastern peaks where ancient dragon-forged mechanisms span smoking vents and hidden magma galleries.',
    puzzles: [
      {
        id: 'ipuz_obsidian_bridge',
        label: 'Shift Basalt Counterweight Monolith',
        kind: 'movable_structure',
        pos: { x: 158, z: -78 },
        hint: 'Slide the rune-carved volcanic monolith into its socket to align the chasm bridge.',
        rewardXp: 190,
        rewardGold: 165,
      },
      {
        id: 'ipuz_obsidian_flame',
        label: 'Kindle Twin-Flame Elemental Conduit',
        kind: 'elemental_interaction',
        pos: { x: 168, z: -90 },
        hint: 'Channel fire or Fermix’s breath into the dormant obsidian lens to dispel the heat-veil.',
        rewardXp: 210,
        rewardGold: 185,
      },
    ],
    secretClueId: 'iclue_obsidian_vault',
    secretClueTitle: 'Forgemaster’s Hidden Alcove',
    secretClueHint: '“Where three cooled lava pillars point northeast beyond the basalt bridge, listen for the ringing anvil beneath the ash.”',
    secretCluePos: { x: 174, z: -95 },
    uniqueWildlifeId: 'iwild_ember_salamander',
    uniqueWildlifeName: 'Cinder-Crest Salamander',
    uniqueWildlifeNote: 'Basks calmly along cooling obsidian vents, trailing golden sparks when approached gently.',
    eliteGuardianName: 'Ashen Chasm Juggernaut',
    treasureRouteNote: 'Follow the stepped basalt ledges behind the eastern vent to uncover an unmarked Dragonsteel cache.',
    explorationObjectiveId: 'iobj_obsidian_chasm',
    explorationObjectiveLabel: 'Discover Chasm, solve both volcanic mechanisms & locate the Forgemaster’s Alcove',
    rewardXp: 460,
    rewardGold: 420,
    rewardRelicId: 'relic_obsidian_anvil',
    accentHex: '#f97316',
  },
  {
    id: 'inf_jade_labyrinth',
    name: 'The Jade Root Labyrinth',
    subtitle: 'Overgrown Canopy Ruins · Sunken Root Tunnels · Luminous Glades',
    kingdom: 'silverwyn',
    kind: 'jade_labyrinth',
    center: { x: -162, z: 86 },
    radius: 34,
    atmosphereLabel: 'Emerald Mist, Hanging Vine Lanterns & Soft Flute Echoes',
    soundtrackMood: 'Celtic Woodwind & Luminous Harp Arpeggios',
    layersSummary: 'Canopy root-bridges, terraced moss courtyards, and subterranean crystal hollows.',
    description:
      'An ancient elven botanical maze west of Moonlit Lake where living silverwood walls shift in response to harmonic chimes and starlight barriers.',
    puzzles: [
      {
        id: 'ipuz_jade_barrier',
        label: 'Harmonize Emerald Starlight Barrier',
        kind: 'magical_barrier',
        pos: { x: -156, z: 82 },
        hint: 'Dispel the woven emerald ward by aligning the harmonic crystal prism.',
        rewardXp: 185,
        rewardGold: 160,
      },
      {
        id: 'ipuz_jade_mechanism',
        label: 'Rotate Living Root Dial',
        kind: 'ancient_mechanism',
        pos: { x: -168, z: 92 },
        hint: 'Turn the carved silverwood dial to unseal the inner labyrinth garden.',
        rewardXp: 205,
        rewardGold: 180,
      },
    ],
    secretClueId: 'iclue_jade_grove',
    secretClueTitle: 'Heart of the First Sapling',
    secretClueHint: '“Count twelve paces southwest from the singing vine-arch where emerald fireflies circle without drifting.”',
    secretCluePos: { x: -172, z: 96 },
    uniqueWildlifeId: 'iwild_prism_stag',
    uniqueWildlifeName: 'Silver-Antler Prism Stag',
    uniqueWildlifeNote: 'Its translucent antlers refract moonlight into soft emerald trails across the moss.',
    eliteGuardianName: 'Briar-Crowned Sentinel',
    treasureRouteNote: 'Slip beneath the hollow weeping arch along the western root terrace.',
    explorationObjectiveId: 'iobj_jade_labyrinth',
    explorationObjectiveLabel: 'Chart the Jade Labyrinth, solve both elven mechanisms & discover the First Sapling',
    rewardXp: 440,
    rewardGold: 400,
    rewardRelicId: 'relic_sylvan_astrolabe',
    accentHex: '#10b981',
  },
  {
    id: 'inf_sunspire_cliffs',
    name: 'Sunspire Golden Cliffs',
    subtitle: 'Sea-Mist Precipices · Beacon Towers · Wind-Carved Arches',
    kingdom: 'aurevian',
    kind: 'sunspire_cliffs',
    center: { x: 124, z: 126 },
    radius: 34,
    atmosphereLabel: 'Warm Sea Breeze, Sun-Gilded Limestone & Circling Sea-Hawks',
    soundtrackMood: 'Soaring Strings & Bright Brass Fanfare',
    layersSummary: 'High coastal cliff trails, watchtower spiral ledges, and sea-cave tide vaults.',
    description:
      'Dramatic sunlit cliffs crowning Aurevian’s southeastern coast where ancient lighthouse mirrors once guided royal fleets and dragon couriers alike.',
    puzzles: [
      {
        id: 'ipuz_sunspire_mirror',
        label: 'Pivot Brass Heliograph Mirror',
        kind: 'movable_structure',
        pos: { x: 119, z: 122 },
        hint: 'Angle the gilded lighthouse reflector to illuminate the cliffside rune lock.',
        rewardXp: 180,
        rewardGold: 155,
      },
      {
        id: 'ipuz_sunspire_wind',
        label: 'Activate Sun-Crest Wind Chime',
        kind: 'elemental_interaction',
        pos: { x: 129, z: 132 },
        hint: 'Release the coastal draft seal to wake the cliffside updraft staircase.',
        rewardXp: 195,
        rewardGold: 175,
      },
    ],
    secretClueId: 'iclue_sunspire_grotto',
    secretClueTitle: 'Admiral’s Tide-Carved Grotto',
    secretClueHint: '“Below the southern sun-mirror where limestone turns amber at dusk, a narrow shelf hides the royal logbook.”',
    secretCluePos: { x: 135, z: 136 },
    uniqueWildlifeId: 'iwild_aurevian_osprey',
    uniqueWildlifeName: 'Gilded Crown Osprey',
    uniqueWildlifeNote: 'Nests atop brass lighthouse spires and greets soaring dragons with bright whistles.',
    eliteGuardianName: 'Sun-Ward Bastion Knight',
    treasureRouteNote: 'Glide from the upper beacon platform across the twin limestone arches.',
    explorationObjectiveId: 'iobj_sunspire_cliffs',
    explorationObjectiveLabel: 'Explore Sunspire Cliffs, align the lighthouse mirrors & locate the Tide-Carved Grotto',
    rewardXp: 430,
    rewardGold: 390,
    rewardRelicId: 'relic_covenant_chalice',
    accentHex: '#f5b942',
  },
  {
    id: 'inf_drowned_sanctum',
    name: 'The Drowned Sanctum of Ebonreach',
    subtitle: 'Mist-Veiled Crypts · Lantern Causeways · Submerged Vaults',
    kingdom: 'ebonreach',
    kind: 'drowned_sanctum',
    center: { x: -148, z: -102 },
    radius: 34,
    atmosphereLabel: 'Violet Will-o’-Wisps, Still Mirror Pools & Echoing Bells',
    soundtrackMood: 'Haunting Cello, Bell Chimes & Distant Choir',
    layersSummary: 'Sunken colonnades, floating lantern piers, and sealed twilight reliquary.',
    description:
      'Half-submerged sanctuary ruins deep inside Ebonreach’s northern basin where lantern-wards guard forgotten Covenant records from marsh corruption.',
    puzzles: [
      {
        id: 'ipuz_drowned_veil',
        label: 'Dissolve Dusk-Mist Barrier',
        kind: 'magical_barrier',
        pos: { x: -142, z: -96 },
        hint: 'Ignite the sanctuary’s violet ward-lantern to clear the impenetrable twilight veil.',
        rewardXp: 195,
        rewardGold: 170,
      },
      {
        id: 'ipuz_drowned_sluice',
        label: 'Raise Sunken Bell Mechanism',
        kind: 'ancient_mechanism',
        pos: { x: -154, z: -108 },
        hint: 'Winch the bronze marsh-bell above the waterline to unseal the inner sanctum steps.',
        rewardXp: 215,
        rewardGold: 190,
      },
    ],
    secretClueId: 'iclue_drowned_reliquary',
    secretClueTitle: 'Lantern-Keeper’s Quiet Reliquary',
    secretClueHint: '“Follow the reflection of three unbroken arches in the still black pool northwest of the sunken bell.”',
    secretCluePos: { x: -159, z: -112 },
    uniqueWildlifeId: 'iwild_lantern_moth',
    uniqueWildlifeName: 'Twilight Lantern Moth',
    uniqueWildlifeNote: 'Glides over calm marsh pools in synchronized violet spirals, guiding lost travelers.',
    eliteGuardianName: 'Drowned Choir Wraith',
    treasureRouteNote: 'Cross the half-submerged causeway stones beyond the northern willow arch.',
    explorationObjectiveId: 'iobj_drowned_sanctum',
    explorationObjectiveLabel: 'Unveil the Drowned Sanctum, raise the sunken bell & find the Lantern-Keeper’s Reliquary',
    rewardXp: 470,
    rewardGold: 430,
    rewardRelicId: 'relic_ebon_lantern',
    accentHex: '#c084fc',
  },
  {
    id: 'inf_frostveil_catacombs',
    name: 'Frostveil Glacial Catacombs',
    subtitle: 'Crystal Ice Caves · Giant-Carved Pillars · Aurora Vaults',
    kingdom: 'thornhelm',
    kind: 'frostveil_catacombs',
    center: { x: -12, z: -174 },
    radius: 34,
    atmosphereLabel: 'Crystalline Frost Echoes & Shimmering Blue Aurora Shafts',
    soundtrackMood: 'Nordic Horn, Glass Harmonica & Sub-Zero Wind',
    layersSummary: 'Ice-fissure descent, frost-giant hall of pillars, and buried glacier vault.',
    description:
      'Cathedral-sized ice caverns beneath Thornhelm’s northern glacier carved by the first giants to preserve winter grain, treaties, and ancient frost-runes.',
    puzzles: [
      {
        id: 'ipuz_frost_pillar',
        label: 'Slide Glacial Resonance Obelisk',
        kind: 'movable_structure',
        pos: { x: -8, z: -168 },
        hint: 'Push the frost-carved granite block onto the giant rune plate to unlock the crystal chamber.',
        rewardXp: 200,
        rewardGold: 175,
      },
      {
        id: 'ipuz_frost_prism',
        label: 'Refract Aurora Ice-Crystal',
        kind: 'elemental_interaction',
        pos: { x: -18, z: -180 },
        hint: 'Channel warm Covenant flame onto the frost lens to awaken the frozen mural.',
        rewardXp: 220,
        rewardGold: 195,
      },
    ],
    secretClueId: 'iclue_frostveil_throne',
    secretClueTitle: 'Hall of the First Treaty',
    secretClueHint: '“Behind the cracked blue ice wall where two giant spear-stones cross shadows at noon.”',
    secretCluePos: { x: -24, z: -184 },
    uniqueWildlifeId: 'iwild_aurora_fox',
    uniqueWildlifeName: 'Frostveil Aurora Fox',
    uniqueWildlifeNote: 'Its crystalline fur shimmers turquoise whenever the northern lights brighten overhead.',
    eliteGuardianName: 'Glacial Catacomb Warden',
    treasureRouteNote: 'Traverse the frozen crystal shelf above the central subterranean ravine.',
    explorationObjectiveId: 'iobj_frostveil_catacombs',
    explorationObjectiveLabel: 'Descend into Frostveil Catacombs, align the ice prism & find the Hall of the First Treaty',
    rewardXp: 480,
    rewardGold: 440,
    rewardRelicId: 'relic_frost_diadem',
    accentHex: '#38bdf8',
  },
  {
    id: 'inf_celestial_aerie',
    name: 'The Celestial Dragon Aerie',
    subtitle: 'High-Altitude Floating Spires · Star-Bridges · Elder Roost',
    kingdom: 'drakemoor',
    kind: 'celestial_aerie',
    center: { x: 84, z: -146 },
    radius: 36,
    atmosphereLabel: 'High-Altitude Starlight, Cloud-Sea Currents & Golden Wind-Bells',
    soundtrackMood: 'Ethereal Choir, Sweeping Horns & Celestial Chimes',
    layersSummary: 'Lower cloud cliffs, suspended sky-bridge pillars, and high Elder Dragon summit.',
    description:
      'A breathtaking high-mountain sanctuary linking Thornhelm’s aurora skies and Drakemoor’s thermal peaks, built where Elder Dragons first swore the Five Flames oath.',
    puzzles: [
      {
        id: 'ipuz_aerie_gate',
        label: 'Unseal Starlight Wind-Gate',
        kind: 'magical_barrier',
        pos: { x: 80, z: -140 },
        hint: 'Resonate with the skyward Covenant obelisk (or summon Fermix) to open the golden wind-gate.',
        rewardXp: 215,
        rewardGold: 190,
      },
      {
        id: 'ipuz_aerie_orrery',
        label: 'Align Five-Flame Sky Orrery',
        kind: 'ancient_mechanism',
        pos: { x: 90, z: -152 },
        hint: 'Rotate the suspended celestial rings until all five dragon crests align.',
        rewardXp: 235,
        rewardGold: 210,
      },
    ],
    secretClueId: 'iclue_aerie_sanctum',
    secretClueTitle: 'Nest of the First Wing',
    secretClueHint: '“Look north beyond the golden sky-orrery where a solitary cloud-stone floats level with the highest spire.”',
    secretCluePos: { x: 96, z: -158 },
    uniqueWildlifeId: 'iwild_sky_phoenix',
    uniqueWildlifeName: 'Gilded Cloud-Swallow',
    uniqueWildlifeNote: 'Flocks in luminous golden ribbons along mountain updrafts, guiding young dragons home.',
    eliteGuardianName: 'Celestial Oathkeeper Archon',
    treasureRouteNote: 'Soar through the twin wind-arches east of the orrery to reach the skyward reliquary.',
    explorationObjectiveId: 'iobj_celestial_aerie',
    explorationObjectiveLabel: 'Reach the Celestial Aerie, align the Sky Orrery & uncover the Nest of the First Wing',
    rewardXp: 520,
    rewardGold: 480,
    rewardRelicId: 'relic_first_wing_crest',
    accentHex: '#fbbf24',
  },
];

// ----------------------------------------------------------------------------
// 2. WORLD EVENTS — THE LIVING THREATS OF ELDORIA (8 Dynamic Events)
// ----------------------------------------------------------------------------

export interface LivingThreatEventDef {
  id: string;
  title: string;
  category:
    | 'Dragon Settlement Raid'
    | 'Caravan Protection'
    | 'Ancient Ruin Emergence'
    | 'Corrupted Wildlife'
    | 'Royal Patrol Ambush'
    | 'Magical Disturbance'
    | 'Storm Emergency Rescue'
    | 'Stranded Adventurers';
  kingdom: KingdomId;
  realmLabel: string;
  pos: Vec2;
  difficultyScaleNote: string;
  description: string;
  bonusObjectiveLabel: string;
  enemyArchetypes: EnemyArchetype[];
  worldReactionVictory: string;
  worldReactionAlternate: string;
  rewardXp: number;
  rewardGold: number;
  rewardEssence: number;
  rewardRelicId?: string;
  rewardCosmeticId?: string;
  accentHex: string;
}

export const LIVING_THREAT_EVENTS: LivingThreatEventDef[] = [
  {
    id: 'threat_briar_sky_raid',
    title: 'Rogue Wyvern Raid Over Briar Glen',
    category: 'Dragon Settlement Raid',
    kingdom: 'aurevian',
    realmLabel: 'Aurevian Heartland',
    pos: { x: 26, z: 112 },
    difficultyScaleNote: 'Scales enemy HP & count with Hero Level & NG+ Cycle',
    description:
      'Corrupted sky-drakes are diving toward Briar Glen’s grain barns. Intercept them in the air or on the ridge with Fermix before the roofs ignite!',
    bonusObjectiveLabel: 'Bonus: Repel the raid with Fermix’s Roar or Aerial Support',
    enemyArchetypes: ['sky_drake', 'corrupted_dragon', 'elite_sky_reaver'],
    worldReactionVictory: 'Briar Glen villagers hoist golden flame ribbons and offer discounted elixirs.',
    worldReactionAlternate: 'Village watchtowers light extra caution braziers until the next patrol clears the ridge.',
    rewardXp: 360,
    rewardGold: 320,
    rewardEssence: 1,
    rewardRelicId: 'relic_briar_oath_bell',
    accentHex: '#f59e0b',
  },
  {
    id: 'threat_silver_caravan_escort',
    title: 'Silverwyn Spice Caravan Under Siege',
    category: 'Caravan Protection',
    kingdom: 'silverwyn',
    realmLabel: 'Silverwyn Forest & Whispering Isles',
    pos: { x: -96, z: 68 },
    difficultyScaleNote: 'Varied ambush formations (riders, archers & dark knights)',
    description:
      'Masked raiders have cornered the Moonlit Shore merchant wagons along the mossy riverbank. Hold the perimeter until every raider breaks.',
    bonusObjectiveLabel: 'Bonus: Complete without dropping below 50% Vitality',
    enemyArchetypes: ['masked_rider', 'royal_soldier', 'elite_void_stalker'],
    worldReactionVictory: 'Traveling caravans open rare cosmetic & camp decor stock across Silverwyn.',
    worldReactionAlternate: 'Merchants reroute through the Sunken Aqueduct until roads are secured.',
    rewardXp: 340,
    rewardGold: 380,
    rewardEssence: 1,
    accentHex: '#10b981',
  },
  {
    id: 'threat_ebon_ruin_awakening',
    title: 'Ancient Sentinel Emergence in the Marsh',
    category: 'Ancient Ruin Emergence',
    kingdom: 'ebonreach',
    realmLabel: 'Ebonreach & Ashen Expanse Border',
    pos: { x: -102, z: -64 },
    difficultyScaleNote: 'Heavy stagger-resistant ruin guardians',
    description:
      'A sealed monolith beneath Ebonreach has cracked open, unleashing ancient armored wardens and marsh shades toward the lantern bridge.',
    bonusObjectiveLabel: 'Bonus: Break 2+ enemy guards with Heavy or Charged strikes',
    enemyArchetypes: ['magical_guardian', 'undead_warrior', 'elite_covenant_sentinel'],
    worldReactionVictory: 'Ebonreach’s lantern-keepers recover intact pre-war scrolls for the Relic Codex.',
    worldReactionAlternate: 'Marsh fog thickens temporarily around the outer ruins.',
    rewardXp: 390,
    rewardGold: 340,
    rewardEssence: 1,
    rewardRelicId: 'relic_marsh_signet',
    accentHex: '#a855f7',
  },
  {
    id: 'threat_thornhelm_blight_pack',
    title: 'Corrupted Alpine Beasts Near Frost-Mine',
    category: 'Corrupted Wildlife',
    kingdom: 'thornhelm',
    realmLabel: 'Thornhelm & Frostbound Reach',
    pos: { x: -54, z: -124 },
    difficultyScaleNote: 'Fast flanking predators with frost-surge attacks',
    description:
      'Aether-maddened shadow beasts have driven Thornhelm’s miners back to the watch-gate. Cleanse the corruption without harming local alpine wildlife.',
    bonusObjectiveLabel: 'Bonus: Use Aether Magic or Zevurika’s Light to purify the alpha',
    enemyArchetypes: ['dark_creature', 'dark_creature', 'elite_flamebreaker'],
    worldReactionVictory: 'Miners reopen the silver-ore vein, boosting Thornhelm’s flourishing condition.',
    worldReactionAlternate: 'Thornhelm horns sound across the valley calling extra giant guards.',
    rewardXp: 350,
    rewardGold: 310,
    rewardEssence: 1,
    accentHex: '#38bdf8',
  },
  {
    id: 'threat_aurevian_patrol_ambush',
    title: 'Royal Vanguard Ambush on the King’s Road',
    category: 'Royal Patrol Ambush',
    kingdom: 'aurevian',
    realmLabel: 'Aurevian Citadel Approaches',
    pos: { x: 64, z: 54 },
    difficultyScaleNote: 'Tactical commander squad with shieldbearers & casters',
    description:
      'A loyal Aurevian patrol carrying peace treaties has been boxed in by rogue Dread Vanguard knights. Break their commander’s formation!',
    bonusObjectiveLabel: 'Bonus: Defeat the Dread Commander before reinforcements rally',
    enemyArchetypes: ['dark_knight', 'masked_rider', 'elite_dread_commander'],
    worldReactionVictory: 'Royal patrols salute you on sight and award Aurevian Hero Reputation.',
    worldReactionAlternate: 'Citadel banners lower to half-alert until the highway is patrolled.',
    rewardXp: 400,
    rewardGold: 360,
    rewardEssence: 1,
    accentHex: '#eab308',
  },
  {
    id: 'threat_skyborne_aether_rift',
    title: 'Unstable Aether Rift Over Skyborne Ruins',
    category: 'Magical Disturbance',
    kingdom: 'silverwyn',
    realmLabel: 'Skyborne Ruins & Silverwyn Highlands',
    pos: { x: -46, z: 18 },
    difficultyScaleNote: 'Arcane casters & shimmering construct surges',
    description:
      'Wild leyline sparks are distorting nearby landmarks and conjuring rogue arcane constructs. Stabilize the disturbance and disperse the guardians.',
    bonusObjectiveLabel: 'Bonus: Trigger an Arcane Interrupt or Perfect Parry during the clash',
    enemyArchetypes: ['magical_guardian', 'elite_void_stalker', 'elite_covenant_sentinel'],
    worldReactionVictory: 'A golden starlight shimmer bathes nearby landmarks and grants +1 Aether Shard.',
    worldReactionAlternate: 'Sparks drift across the ridge until the leyline settles at dawn.',
    rewardXp: 410,
    rewardGold: 350,
    rewardEssence: 2,
    rewardRelicId: 'relic_skyborne_compass',
    accentHex: '#2dd4bf',
  },
  {
    id: 'threat_storm_cliff_rescue',
    title: 'Gale-Storm Rescue Along Thornhelm Ridge',
    category: 'Storm Emergency Rescue',
    kingdom: 'thornhelm',
    realmLabel: 'Thornhelm High Passes',
    pos: { x: -78, z: -134 },
    difficultyScaleNote: 'High-wind visibility challenge & frost ambushes',
    description:
      'A sudden mountain squall has trapped winter couriers near the shattered cliff trail while corrupted prowlers circle them. Escort them to warmth!',
    bonusObjectiveLabel: 'Bonus: Arrive rapidly via Fermix flight or sprint dash',
    enemyArchetypes: ['dark_creature', 'giant_warrior', 'elite_sky_reaver'],
    worldReactionVictory: 'Rescued couriers visit Adventurer’s Haven bearing rare alpine spice bundles.',
    worldReactionAlternate: 'Thornhelm scouts deploy rescue lanterns along the mountain pass.',
    rewardXp: 380,
    rewardGold: 345,
    rewardEssence: 1,
    accentHex: '#60a5fa',
  },
  {
    id: 'threat_drakemoor_adventurers',
    title: 'Stranded Scholars at the Caldera Rim',
    category: 'Stranded Adventurers',
    kingdom: 'drakemoor',
    realmLabel: 'Drakemoor & Ashen Expanse',
    pos: { x: 112, z: -76 },
    difficultyScaleNote: 'Multi-wave ash warriors & volcanic drakes',
    description:
      'Three relic-hunters studying ancient dragon murals are pinned down by ash-forged marauders. Shield them and clear the caldera overlook!',
    bonusObjectiveLabel: 'Bonus: Use Fermix’s Guard Objective or Aegis Flame Ward',
    enemyArchetypes: ['dark_knight', 'corrupted_dragon', 'elite_flamebreaker'],
    worldReactionVictory: 'Grateful scholars map a hidden Relic Codex inscription for your archive.',
    worldReactionAlternate: 'The scholars retreat safely to Adventurer’s Haven to regroup.',
    rewardXp: 420,
    rewardGold: 390,
    rewardEssence: 2,
    rewardRelicId: 'relic_caldera_tablet',
    accentHex: '#fb923c',
  },
];

// ----------------------------------------------------------------------------
// 3. LEGENDARY WORLD RAIDS — 6 THE ELDER THREATS (Single-Player + Fermix Co-op)
// ----------------------------------------------------------------------------

export interface RaidModifierDef {
  id: RaidDifficultyModifierId;
  name: string;
  description: string;
  scoreBonusPct: number;
  essenceBonus: number;
}

export const RAID_DIFFICULTY_MODIFIERS: RaidModifierDef[] = [
  {
    id: 'rmod_titan_fortitude',
    name: 'Titan Fortitude',
    description: 'Raid boss & corrupted structures gain +30% durability for a marathon tactical duel.',
    scoreBonusPct: 25,
    essenceBonus: 1,
  },
  {
    id: 'rmod_cataclysm_tempo',
    name: 'Cataclysm Tempo',
    description: 'Faster boss phase transitions and tighter environmental telegraph windows.',
    scoreBonusPct: 30,
    essenceBonus: 1,
  },
  {
    id: 'rmod_seal_guardian',
    name: 'Oath of the Unbroken Seal',
    description: 'Ancient Covenant seals take heavier ritual pressure — coordinate Fermix to defend them.',
    scoreBonusPct: 25,
    essenceBonus: 1,
  },
  {
    id: 'rmod_ascendant_fury',
    name: 'Ascendant Fury',
    description: 'Boss strikes deal +25% damage, rewarding Perfect Parries, dodges, and Aegis Wards.',
    scoreBonusPct: 35,
    essenceBonus: 2,
  },
];

export interface LegendaryWorldRaidDef {
  id: WorldRaidId;
  title: string;
  bossName: string;
  bossTitle: string;
  bossArchetype: EnemyArchetype;
  kingdom: KingdomId;
  arenaName: string;
  arenaCenter: Vec2;
  phases: number;
  mechanicKind: 'destroy_structures' | 'protect_seals' | 'interrupt_ritual';
  mechanicTitle: string;
  mechanicDescription: string;
  fermixCoopRole: string;
  recommendedLevel: number;
  sRankTimeSec: number;
  firstClearRewardXp: number;
  firstClearRewardGold: number;
  firstClearEssence: number;
  repeatRewardGold: number;
  rewardTrophyId: string;
  rewardTrophyName: string;
  rewardRelicId: string;
  rewardAuraOrTraitHint: string;
  rewardTitle: string;
  chronicleLore: string;
  accentHex: string;
}

export const LEGENDARY_WORLD_RAIDS: LegendaryWorldRaidDef[] = [
  {
    id: 'raid_cinder_leviathan',
    title: 'Raid I · Crucible of the Cinder Leviathan',
    bossName: 'Ignis-Veyr, Cinder Leviathan',
    bossTitle: 'Elder Molten Wyrm of the Deep Caldera',
    bossArchetype: 'boss_cindermaw',
    kingdom: 'drakemoor',
    arenaName: 'Obsidian Crucible Ring',
    arenaCenter: { x: 146, z: -58 },
    phases: 3,
    mechanicKind: 'destroy_structures',
    mechanicTitle: 'Shatter 3 Molten Conduit Pylons',
    mechanicDescription:
      'Three magma pylons feed Ignis-Veyr’s armored scales. Destroy each pylon during phase shifts while dodging wide lava shockwaves.',
    fermixCoopRole: 'Fermix dives on glowing pylons and shields Jacky during volcanic flare telegraphs.',
    recommendedLevel: 10,
    sRankTimeSec: 125,
    firstClearRewardXp: 950,
    firstClearRewardGold: 780,
    firstClearEssence: 4,
    repeatRewardGold: 240,
    rewardTrophyId: 'trophy_raid_leviathan',
    rewardTrophyName: 'Obsidian Horn of Ignis-Veyr',
    rewardRelicId: 'relic_ember_heartstone',
    rewardAuraOrTraitHint: 'Unlocks Eclipse Corona visual aura resonance & Drakemoor Raid Trophy',
    rewardTitle: 'Bane of the Cinder Leviathan',
    chronicleLore:
      'Awakened beneath the ancient vents of Drakemoor, Ignis-Veyr tested the bond between human steel and Elder Dragon flame.',
    accentHex: '#f97316',
  },
  {
    id: 'raid_void_matriarch',
    title: 'Raid II · Veil of the Dusk Matriarch',
    bossName: 'Morveth, Sovereign of the Pale Mist',
    bossTitle: 'Ancient Phantom of Ebonreach',
    bossArchetype: 'boss_vexor',
    kingdom: 'ebonreach',
    arenaName: 'Sunken Lantern Amphitheater',
    arenaCenter: { x: -116, z: -78 },
    phases: 3,
    mechanicKind: 'interrupt_ritual',
    mechanicTitle: 'Interrupt the Three Eclipse Rituals',
    mechanicDescription:
      'Morveth periodically retreats to channel an Eclipse Ritual. Strike the resonating dusk altars or unleash Fermix’s Elder Roar to shatter her incantation.',
    fermixCoopRole: 'Fermix’s Roar & Taunt disrupt Morveth’s shadow clones and expose her back for counters.',
    recommendedLevel: 12,
    sRankTimeSec: 135,
    firstClearRewardXp: 1050,
    firstClearRewardGold: 840,
    firstClearEssence: 4,
    repeatRewardGold: 260,
    rewardTrophyId: 'trophy_raid_matriarch',
    rewardTrophyName: 'Silver Veil Crown of Morveth',
    rewardRelicId: 'relic_eclipse_mirror',
    rewardAuraOrTraitHint: 'Unlocks Raid Victory Pose mastery & Shadowstep Chronicle Record',
    rewardTitle: 'Breaker of the Pale Veil',
    chronicleLore:
      'Born from centuries of sorrow in the drowned ruins, Morveth was laid to rest not by hatred, but by steady Covenant light.',
    accentHex: '#a855f7',
  },
  {
    id: 'raid_frost_monolith',
    title: 'Raid III · Wrath of the Glacial Monolith',
    bossName: 'Kaelgor, First-Winter Colossus',
    bossTitle: 'Frozen Titan of the Northern Glacier',
    bossArchetype: 'boss_ash_colossus',
    kingdom: 'thornhelm',
    arenaName: 'Aurora Glacier Basin',
    arenaCenter: { x: -46, z: -158 },
    phases: 3,
    mechanicKind: 'protect_seals',
    mechanicTitle: 'Protect the Ancient Hearth Seals',
    mechanicDescription:
      'Kaelgor marches to shatter Thornhelm’s warming Covenant seals. Draw his aggro, parry his avalanche cleaves, and command Fermix to guard the seals.',
    fermixCoopRole: 'Fermix holds the hearth perimeter with Aegis Flame Ward and melts Kaelgor’s ice armor.',
    recommendedLevel: 13,
    sRankTimeSec: 140,
    firstClearRewardXp: 1120,
    firstClearRewardGold: 890,
    firstClearEssence: 4,
    repeatRewardGold: 270,
    rewardTrophyId: 'trophy_raid_monolith',
    rewardTrophyName: 'Aurora Core of Kaelgor',
    rewardRelicId: 'relic_glacier_runestone',
    rewardAuraOrTraitHint: 'Unlocks Glacial Prism visual aura & Thornhelm Frost Trophy',
    rewardTitle: 'Shield of the Eternal Winter',
    chronicleLore:
      'Forged in the Dawn of Frost to test the giants’ courage, Kaelgor bowed at last before the united flame of Thornhelm.',
    accentHex: '#38bdf8',
  },
  {
    id: 'raid_briar_blight',
    title: 'Raid IV · The Blight-Root Sovereign',
    bossName: 'Sylvarox, Thorn-Crowned Wyrm',
    bossTitle: 'Corrupted Ancient of the Deep Woods',
    bossArchetype: 'boss_borealis_wyrm',
    kingdom: 'silverwyn',
    arenaName: 'Elder Root Colosseum',
    arenaCenter: { x: -138, z: 54 },
    phases: 3,
    mechanicKind: 'destroy_structures',
    mechanicTitle: 'Purify 3 Corrupted Spore-Nodes',
    mechanicDescription:
      'Toxic spore-nodes regenerate Sylvarox’s vitality. Sever each corrupted root pylon while dodging sweeping tail-whips and spore clouds.',
    fermixCoopRole: 'Fermix clears spore clouds with Sweeping Flame Arc and creates parry openings.',
    recommendedLevel: 14,
    sRankTimeSec: 135,
    firstClearRewardXp: 1180,
    firstClearRewardGold: 920,
    firstClearEssence: 5,
    repeatRewardGold: 280,
    rewardTrophyId: 'trophy_raid_sylvarox',
    rewardTrophyName: 'Purified Emerald Scale of Sylvarox',
    rewardRelicId: 'relic_emerald_seed',
    rewardAuraOrTraitHint: 'Unlocks Emerald Tempest visual aura & Silverwyn Camp Theme',
    rewardTitle: 'Purifier of the Silver Canopy',
    chronicleLore:
      'Once the forest’s guardian, Sylvarox was freed from creeping blight and vanished peacefully into the starlit canopy.',
    accentHex: '#10b981',
  },
  {
    id: 'raid_storm_sovereign',
    title: 'Raid V · Tempest of the Sky Archon',
    bossName: 'Zephyrus-Kahn, Storm Sovereign',
    bossTitle: 'Winged Thunder-Lord of the Golden Cliffs',
    bossArchetype: 'boss_tempest_archon',
    kingdom: 'aurevian',
    arenaName: 'Sunspire Tempest Platform',
    arenaCenter: { x: 108, z: 104 },
    phases: 3,
    mechanicKind: 'interrupt_ritual',
    mechanicTitle: 'Disrupt the Sky-Lightning Conduits',
    mechanicDescription:
      'Zephyrus-Kahn alternates between diving sword-storms and lightning rituals. Use aerial strikes, Fermix’s Sky Launch, and directional dodges to ground him.',
    fermixCoopRole: 'Fermix locks onto aerial dives and intercepts thunderbolts mid-flight.',
    recommendedLevel: 15,
    sRankTimeSec: 145,
    firstClearRewardXp: 1260,
    firstClearRewardGold: 980,
    firstClearEssence: 5,
    repeatRewardGold: 300,
    rewardTrophyId: 'trophy_raid_storm',
    rewardTrophyName: 'Gilded Gale Crest of Zephyrus-Kahn',
    rewardRelicId: 'relic_storm_scepter',
    rewardAuraOrTraitHint: 'Unlocks Stormcaller Edge mastery resonance & Aurevian Raid Trophy',
    rewardTitle: 'Sovereign of the Golden Gale',
    chronicleLore:
      'Commanding the cliffside tempests since before Aurevian’s walls stood, the Storm Sovereign yielded the skies to Jacky and Fermix.',
    accentHex: '#eab308',
  },
  {
    id: 'raid_eclipse_conclave',
    title: 'Raid VI · The Eclipse Conclave (Apex Elder Threat)',
    bossName: 'Vaelthar’s Shadow & The Twin Heralds',
    bossTitle: 'Echoes of the Broken Covenant',
    bossArchetype: 'boss_vaelthar',
    kingdom: 'drakemoor',
    arenaName: 'Crown of the Five Flames Summit',
    arenaCenter: { x: 132, z: -102 },
    phases: 4,
    mechanicKind: 'protect_seals',
    mechanicTitle: 'Defend the Five Flames Seal & Shatter the Eclipse',
    mechanicDescription:
      'The ultimate single-player raid encounter: defend the central Five Flames altar against four escalating phases of shadow heralds, dragon sweeps, and tactical counters.',
    fermixCoopRole: 'Full Ascended Fermix synchronization: Taunt, Guard Seal, Celestial Flame Dive & Twin-Flame Finisher.',
    recommendedLevel: 18,
    sRankTimeSec: 170,
    firstClearRewardXp: 1650,
    firstClearRewardGold: 1350,
    firstClearEssence: 6,
    repeatRewardGold: 380,
    rewardTrophyId: 'trophy_raid_conclave',
    rewardTrophyName: 'Eternal Crown of the Infinite Legend',
    rewardRelicId: 'relic_five_flames_codex',
    rewardAuraOrTraitHint: 'Unlocks Infinite Legend Cosmetic Armor & Apex Trophy Pedestal',
    rewardTitle: 'Champion of Infinite Legends',
    chronicleLore:
      'Even the deepest shadow left behind by the ancient war could not extinguish a realm defended by courage, mercy, and an unbroken dragon bond.',
    accentHex: '#f5b942',
  },
];

// ----------------------------------------------------------------------------
// 4. HALL OF CHAMPIONS — 16 Advanced Style Mastery Challenges + 7-Axis Scorer
// ----------------------------------------------------------------------------

export interface HallOfChampionsChallengeDef {
  id: string;
  styleId: FightingStyleId;
  category:
    | 'Precision Combo'
    | 'Perfect Parry & Defense'
    | 'Directional Dodge & Counter'
    | 'Aerial Combat'
    | 'Enemy-Class Tactics'
    | 'Signature Branching'
    | 'Fermix Cooperation';
  title: string;
  description: string;
  arenaCenter: Vec2;
  kingdom: KingdomId;
  waveCount: number;
  targetScoreGold: number;
  targetScorePlatinum: number;
  rewardXp: number;
  rewardGold: number;
  rewardEssence: number;
  accentHex: string;
}

export const HALL_OF_CHAMPIONS_CHALLENGES: HallOfChampionsChallengeDef[] = [
  // Swift Blade (4)
  {
    id: 'champ_swift_combo',
    styleId: 'swift_blade',
    category: 'Precision Combo',
    title: 'Zephyr Cadence · Precision Combo Trial',
    description: 'Chain fluid 5-hit sword combos with Dash-Slash transitions without dropping momentum.',
    arenaCenter: { x: 24, z: 96 },
    kingdom: 'aurevian',
    waveCount: 2,
    targetScoreGold: 1350,
    targetScorePlatinum: 1650,
    rewardXp: 420,
    rewardGold: 340,
    rewardEssence: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'champ_swift_dodge',
    styleId: 'swift_blade',
    category: 'Directional Dodge & Counter',
    title: 'Phantom Step · Dodge-Counter Exam',
    description: 'Evade rapid masked riders using directional dodges and punish with flank ripostes.',
    arenaCenter: { x: -82, z: 62 },
    kingdom: 'silverwyn',
    waveCount: 2,
    targetScoreGold: 1400,
    targetScorePlatinum: 1700,
    rewardXp: 450,
    rewardGold: 360,
    rewardEssence: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'champ_swift_aerial',
    styleId: 'swift_blade',
    category: 'Aerial Combat',
    title: 'Gale Crescent · Aerial Slash Test',
    description: 'Launch into jump-slashes and aerial finishers against swift sky-reaver skirmishers.',
    arenaCenter: { x: 96, z: 92 },
    kingdom: 'aurevian',
    waveCount: 2,
    targetScoreGold: 1420,
    targetScorePlatinum: 1720,
    rewardXp: 460,
    rewardGold: 375,
    rewardEssence: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'champ_swift_sig',
    styleId: 'swift_blade',
    category: 'Signature Branching',
    title: 'Tempest Branch · Signature Mastery',
    description: 'Trigger Zephyr Flurry or Tempest Counter with high timing accuracy and zero wasted stamina.',
    arenaCenter: { x: -102, z: 32 },
    kingdom: 'silverwyn',
    waveCount: 3,
    targetScoreGold: 1550,
    targetScorePlatinum: 1850,
    rewardXp: 520,
    rewardGold: 420,
    rewardEssence: 3,
    accentHex: '#38bdf8',
  },
  // Heavy Vanguard (4)
  {
    id: 'champ_heavy_parry',
    styleId: 'heavy_vanguard',
    category: 'Perfect Parry & Defense',
    title: 'Iron Bastion · Perfect Parry Gauntlet',
    description: 'Deflect relentless heavy knight blows with steel-timed Perfect Parries and counter-cleaves.',
    arenaCenter: { x: -38, z: -116 },
    kingdom: 'thornhelm',
    waveCount: 2,
    targetScoreGold: 1400,
    targetScorePlatinum: 1700,
    rewardXp: 440,
    rewardGold: 360,
    rewardEssence: 2,
    accentHex: '#f59e0b',
  },
  {
    id: 'champ_heavy_tactics',
    styleId: 'heavy_vanguard',
    category: 'Enemy-Class Tactics',
    title: 'Shieldbreaker · Armored Class Exam',
    description: 'Shatter shieldbearers and Flamebreaker elites using charged heavy attacks and guard breaks.',
    arenaCenter: { x: -56, z: -134 },
    kingdom: 'thornhelm',
    waveCount: 2,
    targetScoreGold: 1450,
    targetScorePlatinum: 1750,
    rewardXp: 470,
    rewardGold: 380,
    rewardEssence: 2,
    accentHex: '#f59e0b',
  },
  {
    id: 'champ_heavy_combo',
    styleId: 'heavy_vanguard',
    category: 'Precision Combo',
    title: 'Titan Cadence · Heavy Cleave Flow',
    description: 'Maintain unbroken heavy-light stagger chains while absorbing zero unblockable blows.',
    arenaCenter: { x: 48, z: 74 },
    kingdom: 'aurevian',
    waveCount: 2,
    targetScoreGold: 1460,
    targetScorePlatinum: 1760,
    rewardXp: 475,
    rewardGold: 390,
    rewardEssence: 2,
    accentHex: '#f59e0b',
  },
  {
    id: 'champ_heavy_sig',
    styleId: 'heavy_vanguard',
    category: 'Signature Branching',
    title: 'Cataclysm Breaker · Vanguard Apex',
    description: 'Land empowered Sunder Quake or Titan Cataclysm shockwaves on staggered elite commanders.',
    arenaCenter: { x: -24, z: -144 },
    kingdom: 'thornhelm',
    waveCount: 3,
    targetScoreGold: 1580,
    targetScorePlatinum: 1880,
    rewardXp: 540,
    rewardGold: 440,
    rewardEssence: 3,
    accentHex: '#f59e0b',
  },
  // Arcane Warrior (4)
  {
    id: 'champ_arcane_combo',
    styleId: 'arcane_warrior',
    category: 'Precision Combo',
    title: 'Spell-Blade Flow · Aether Sync Trial',
    description: 'Weave sword strikes directly into Aether spells for continuous elemental blade infusion.',
    arenaCenter: { x: -94, z: -56 },
    kingdom: 'ebonreach',
    waveCount: 2,
    targetScoreGold: 1420,
    targetScorePlatinum: 1720,
    rewardXp: 450,
    rewardGold: 365,
    rewardEssence: 2,
    accentHex: '#a855f7',
  },
  {
    id: 'champ_arcane_tactics',
    styleId: 'arcane_warrior',
    category: 'Enemy-Class Tactics',
    title: 'Arcane Disruptor · Caster & Sentinel Exam',
    description: 'Interrupt Void Stalkers and Covenant Sentinels by exploiting elemental timing windows.',
    arenaCenter: { x: -112, z: -72 },
    kingdom: 'ebonreach',
    waveCount: 2,
    targetScoreGold: 1480,
    targetScorePlatinum: 1780,
    rewardXp: 480,
    rewardGold: 390,
    rewardEssence: 2,
    accentHex: '#a855f7',
  },
  {
    id: 'champ_arcane_dodge',
    styleId: 'arcane_warrior',
    category: 'Directional Dodge & Counter',
    title: 'Starlight Shift · Evasive Spell-Counter',
    description: 'Sidestep dusk-blade barrages and counter immediately with Zevurika’s Light or Aether Bolt.',
    arenaCenter: { x: -124, z: 48 },
    kingdom: 'silverwyn',
    waveCount: 2,
    targetScoreGold: 1470,
    targetScorePlatinum: 1770,
    rewardXp: 475,
    rewardGold: 385,
    rewardEssence: 2,
    accentHex: '#a855f7',
  },
  {
    id: 'champ_arcane_sig',
    styleId: 'arcane_warrior',
    category: 'Signature Branching',
    title: 'Astral Convergence · Arch-Blade Mastery',
    description: 'Unleash Aether Convergence or Astral Judgment at peak momentum with efficient magic usage.',
    arenaCenter: { x: -130, z: -64 },
    kingdom: 'ebonreach',
    waveCount: 3,
    targetScoreGold: 1600,
    targetScorePlatinum: 1900,
    rewardXp: 550,
    rewardGold: 450,
    rewardEssence: 3,
    accentHex: '#a855f7',
  },
  // Dragon Guardian (4)
  {
    id: 'champ_dragon_coop',
    styleId: 'dragon_guardian',
    category: 'Fermix Cooperation',
    title: 'Twin-Flame Vanguard · Fermix Co-op Exercise',
    description: 'Synchronize Fermix’s Taunt, Flame Arc, and Aegis Ward with your melee combos.',
    arenaCenter: { x: 112, z: -52 },
    kingdom: 'drakemoor',
    waveCount: 2,
    targetScoreGold: 1460,
    targetScorePlatinum: 1760,
    rewardXp: 470,
    rewardGold: 385,
    rewardEssence: 2,
    accentHex: '#f97316',
  },
  {
    id: 'champ_dragon_aerial',
    styleId: 'dragon_guardian',
    category: 'Aerial Combat',
    title: 'Sky-Launch Precision · Aerial Co-op Test',
    description: 'Chain Fermix’s Sky-Launch and aerial strikes against corrupted drakes and sky reavers.',
    arenaCenter: { x: 128, z: -68 },
    kingdom: 'drakemoor',
    waveCount: 2,
    targetScoreGold: 1500,
    targetScorePlatinum: 1800,
    rewardXp: 490,
    rewardGold: 400,
    rewardEssence: 2,
    accentHex: '#f97316',
  },
  {
    id: 'champ_dragon_parry',
    styleId: 'dragon_guardian',
    category: 'Perfect Parry & Defense',
    title: 'Guardian’s Aegis · Shared Defense Exam',
    description: 'Alternate Perfect Parries with Inferno Wing Guard to neutralize Dread Commander assaults.',
    arenaCenter: { x: 96, z: -42 },
    kingdom: 'drakemoor',
    waveCount: 2,
    targetScoreGold: 1520,
    targetScorePlatinum: 1820,
    rewardXp: 510,
    rewardGold: 415,
    rewardEssence: 2,
    accentHex: '#f97316',
  },
  {
    id: 'champ_dragon_sig',
    styleId: 'dragon_guardian',
    category: 'Signature Branching',
    title: 'Eternal Bond · Draconic Ascension Apex',
    description: 'Master Fermix Cataclysm & Draconic Ascension across 3 escalating elite waves.',
    arenaCenter: { x: 120, z: -84 },
    kingdom: 'drakemoor',
    waveCount: 3,
    targetScoreGold: 1650,
    targetScorePlatinum: 1950,
    rewardXp: 580,
    rewardGold: 480,
    rewardEssence: 3,
    accentHex: '#f97316',
  },
];

export function computeChampionEvaluation(input: {
  accuracyPct: number;
  varietyStreak: number;
  parriesAndDodges: number;
  damageTakenRatio: number; // 0 = no damage, 1 = heavy damage
  weaknessesOrBreaks: number;
  objectivesMetRatio: number; // 0..1
  abilityUses: number;
  tier: ChampionDifficultyTier;
  targetGold: number;
  targetPlatinum: number;
}): {
  metrics: ChampionMetricsBreakdown;
  totalScore: number;
  medal: 'bronze' | 'silver' | 'gold' | 'platinum';
} {
  const clamp = (v: number) => Math.max(0, Math.min(100, Math.round(v)));
  const metrics: ChampionMetricsBreakdown = {
    timingAccuracy: clamp(input.accuracyPct),
    comboVariety: clamp(45 + input.varietyStreak * 9),
    defensivePrecision: clamp(50 + input.parriesAndDodges * 12),
    damageAvoidance: clamp((1 - Math.min(1, input.damageTakenRatio)) * 100),
    tacticalWeaknesses: clamp(55 + input.weaknessesOrBreaks * 15),
    objectiveCompletion: clamp(input.objectivesMetRatio * 100),
    abilityEfficiency: clamp(55 + Math.min(5, input.abilityUses) * 9),
  };
  const avg =
    (metrics.timingAccuracy +
      metrics.comboVariety +
      metrics.defensivePrecision +
      metrics.damageAvoidance +
      metrics.tacticalWeaknesses +
      metrics.objectiveCompletion +
      metrics.abilityEfficiency) /
    7;
  const tierMult = input.tier === 'legendary' ? 1.24 : input.tier === 'master' ? 1.12 : 1.0;
  const totalScore = Math.round(avg * 18.5 * tierMult);
  const medal: 'bronze' | 'silver' | 'gold' | 'platinum' =
    totalScore >= input.targetPlatinum
      ? 'platinum'
      : totalScore >= input.targetGold
      ? 'gold'
      : totalScore >= Math.round(input.targetGold * 0.78)
      ? 'silver'
      : 'bronze';
  return { metrics, totalScore, medal };
}

// ----------------------------------------------------------------------------
// 5. DRAGONFLIGHT MASTERY — 4 NEW SKY-RING COURSES (10–13) + SKY LANDMARKS
// ----------------------------------------------------------------------------

export interface InfiniteFlightCourseDef {
  id: string;
  name: string;
  subtitle: string;
  kingdom: KingdomId;
  difficulty: 'Beginner' | 'Advanced' | 'Expert';
  examFocus: 'Narrow Passage' | 'Timed Checkpoints' | 'Controlled Landing' | 'Dynamic Wind Storm';
  windCondition: string;
  visibilityNote: string;
  startPos: Vec2;
  ringPositions: Array<{ x: number; y: number; z: number }>;
  goldTimeSec: number;
  silverTimeSec: number;
  rewardXp: number;
  rewardGold: number;
  rewardBondXp: number;
  accentHex: string;
}

export const EXPANSION_XIV_FLIGHT_COURSES: InfiniteFlightCourseDef[] = [
  {
    id: 'flight_canyon_needle',
    name: 'Course X · Obsidian Needle Canyon',
    subtitle: 'Narrow Passage Precision Navigation',
    kingdom: 'drakemoor',
    difficulty: 'Expert',
    examFocus: 'Narrow Passage',
    windCondition: 'Rising Caldera Cross-Drafts',
    visibilityNote: 'Ember haze with luminous gold ring beacons',
    startPos: { x: 142, z: -64 },
    ringPositions: [
      { x: 148, y: 24, z: -72 },
      { x: 158, y: 28, z: -84 },
      { x: 164, y: 22, z: -96 },
      { x: 150, y: 31, z: -108 },
      { x: 136, y: 27, z: -96 },
      { x: 132, y: 23, z: -80 },
      { x: 142, y: 20, z: -68 },
    ],
    goldTimeSec: 36,
    silverTimeSec: 48,
    rewardXp: 440,
    rewardGold: 360,
    rewardBondXp: 160,
    accentHex: '#f97316',
  },
  {
    id: 'flight_sunspire_gale',
    name: 'Course XI · Sunspire Cliff Checkpoints',
    subtitle: 'High-Speed Timed Coastal Slalom',
    kingdom: 'aurevian',
    difficulty: 'Advanced',
    examFocus: 'Timed Checkpoints',
    windCondition: 'Steady Seaward Tailwind',
    visibilityNote: 'Clear golden coastal sunbeams',
    startPos: { x: 102, z: 108 },
    ringPositions: [
      { x: 112, y: 26, z: 118 },
      { x: 126, y: 34, z: 128 },
      { x: 138, y: 28, z: 116 },
      { x: 130, y: 22, z: 98 },
      { x: 116, y: 30, z: 88 },
      { x: 104, y: 25, z: 98 },
    ],
    goldTimeSec: 32,
    silverTimeSec: 44,
    rewardXp: 400,
    rewardGold: 330,
    rewardBondXp: 145,
    accentHex: '#f5b942',
  },
  {
    id: 'flight_frostveil_touchdown',
    name: 'Course XII · Aurora Descent & Precision Landing',
    subtitle: 'High-Altitude Glide & Controlled Touchdown',
    kingdom: 'thornhelm',
    difficulty: 'Expert',
    examFocus: 'Controlled Landing',
    windCondition: 'Crisp Alpine Downdrafts',
    visibilityNote: 'Drifting snowflurries & vivid aurora curtains',
    startPos: { x: -24, z: -148 },
    ringPositions: [
      { x: -16, y: 42, z: -162 },
      { x: -4, y: 38, z: -176 },
      { x: -22, y: 32, z: -184 },
      { x: -42, y: 26, z: -172 },
      { x: -48, y: 20, z: -154 },
      { x: -34, y: 15, z: -144 },
    ],
    goldTimeSec: 35,
    silverTimeSec: 47,
    rewardXp: 460,
    rewardGold: 380,
    rewardBondXp: 170,
    accentHex: '#38bdf8',
  },
  {
    id: 'flight_celestial_tempest',
    name: 'Course XIII · Celestial Aerie Grand Examination',
    subtitle: 'Dynamic Wind Storm & High-Sky Mastery',
    kingdom: 'silverwyn',
    difficulty: 'Expert',
    examFocus: 'Dynamic Wind Storm',
    windCondition: 'Shifting Upper-Sky Jetstreams',
    visibilityNote: 'Starlit cloud-sea with luminous thermal gates',
    startPos: { x: -120, z: 74 },
    ringPositions: [
      { x: -136, y: 32, z: 86 },
      { x: -154, y: 40, z: 92 },
      { x: -166, y: 34, z: 74 },
      { x: -152, y: 26, z: 54 },
      { x: -132, y: 36, z: 44 },
      { x: -116, y: 44, z: 58 },
      { x: -118, y: 28, z: 72 },
    ],
    goldTimeSec: 38,
    silverTimeSec: 52,
    rewardXp: 520,
    rewardGold: 430,
    rewardBondXp: 195,
    accentHex: '#2dd4bf',
  },
];

export interface HiddenSkyLandmarkDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  pos: { x: number; y: number; z: number };
  description: string;
  aerialTreasureLabel: string;
  rewardXp: number;
  rewardGold: number;
  rewardRelicId?: string;
  accentHex: string;
}

export const HIDDEN_SKY_LANDMARKS: HiddenSkyLandmarkDef[] = [
  {
    id: 'skyland_golden_arch',
    name: 'Sovereign Sky-Arch of Aurevian',
    kingdom: 'aurevian',
    pos: { x: 88, y: 44, z: 112 },
    description: 'A suspended white-marble Covenant arch floating calmly above Sunspire Cliffs.',
    aerialTreasureLabel: 'Skyward Sun-Crest Cache',
    rewardXp: 240,
    rewardGold: 220,
    accentHex: '#f5b942',
  },
  {
    id: 'skyland_starlight_bell',
    name: 'Hanging Bell-Spire of Silverwyn',
    kingdom: 'silverwyn',
    pos: { x: -146, y: 42, z: 78 },
    description: 'An ancient wind-chime spire suspended by emerald crystals high above the Jade Labyrinth.',
    aerialTreasureLabel: 'Canopy Starlight Satchel',
    rewardXp: 250,
    rewardGold: 230,
    accentHex: '#2dd4bf',
  },
  {
    id: 'skyland_aurora_crown',
    name: 'Aurora Crown Pillar',
    kingdom: 'thornhelm',
    pos: { x: -20, y: 48, z: -170 },
    description: 'A floating glacial prism where northern auroras converge into a shimmering ring.',
    aerialTreasureLabel: 'Frost-Wind Relic Box',
    rewardXp: 265,
    rewardGold: 245,
    accentHex: '#38bdf8',
  },
  {
    id: 'skyland_first_roost',
    name: 'First-Flame Sky-Roost',
    kingdom: 'drakemoor',
    pos: { x: 102, y: 50, z: -142 },
    description: 'The highest ancient dragon roost in Eldoria, offering panoramic views of all five kingdoms.',
    aerialTreasureLabel: 'Elder Dragon Feather Chest',
    rewardXp: 290,
    rewardGold: 280,
    rewardRelicId: 'relic_elder_feather',
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 6. THE RELIC CODEX — 15 Ancient Artifacts in 5 Kingdom Sets (with 3D Models)
// ----------------------------------------------------------------------------

export type RelicShapeKind =
  | 'sun_seal'
  | 'chalice'
  | 'bell'
  | 'astrolabe'
  | 'compass'
  | 'emerald_seed'
  | 'lantern'
  | 'signet'
  | 'eclipse_mirror'
  | 'diadem'
  | 'runestone'
  | 'scepter'
  | 'anvil'
  | 'tablet'
  | 'heartstone'
  // Expansion XV — Ancient History 3D Artifact Shapes
  | 'crown_fragment'
  | 'dragon_crest'
  | 'royal_seal'
  | 'covenant_prism'
  | 'star_chronicle'
  | 'obsidian_key'
  | 'silver_lyre'
  | 'frost_banner'
  | 'ember_urn'
  | 'sovereign_orb';

export interface RelicCodexArtifactDef {
  id: string;
  name: string;
  kingdom: KingdomId;
  setId: string;
  shapeKind: RelicShapeKind;
  primaryHex: number;
  accentHex: number;
  discoverySource: string;
  worldPos?: Vec2;
  inscription: string;
  clueText: string;
  loreText: string;
  restorationActivityLabel: string;
  restorationPrompt: string;
  restorationCorrectChoice: number;
  restorationChoices: string[];
  accentCss: string;
}

export const RELIC_CODEX_ARTIFACTS: RelicCodexArtifactDef[] = [
  // Aurevian Set (3)
  {
    id: 'relic_suncrest_seal',
    name: 'Suncrest Seal of Briar Glen',
    kingdom: 'aurevian',
    setId: 'set_aurevian_dawn',
    shapeKind: 'sun_seal',
    primaryHex: 0xf5b942,
    accentHex: 0xfff3c4,
    discoverySource: 'Heirloom of Briar Glen (Unlocked at Start)',
    inscription: '“Flame held in open hands warms the whole valley.”',
    clueText: 'Passed down by Briar Glen elders since the signing of the First Covenant.',
    loreText: 'Stamped onto peace treaties between human towns and Elder Dragon messengers during Aurevian’s golden century.',
    restorationActivityLabel: 'Polish & Re-Align Suncrest Grooves',
    restorationPrompt: 'Which Covenant symbol completes the outer ring of the Suncrest Seal?',
    restorationCorrectChoice: 1,
    restorationChoices: ['Broken Crown of Ash', 'Five Interlocking Flame Petals', 'Crossed Iron Chains'],
    accentCss: '#f5b942',
  },
  {
    id: 'relic_covenant_chalice',
    name: 'Chalice of the Sunspire Oath',
    kingdom: 'aurevian',
    setId: 'set_aurevian_dawn',
    shapeKind: 'chalice',
    primaryHex: 0xeab308,
    accentHex: 0xfef08a,
    discoverySource: 'Sunspire Golden Cliffs Expedition',
    worldPos: { x: 126, z: 130 },
    inscription: '“Drink of courage, pour out mercy.”',
    clueText: 'Rests near the gilded lighthouse mirrors overlooking Aurevian’s eastern bay.',
    loreText: 'Raised during the inaugural Peace Banquet atop Sunspire Cliffs to celebrate safe sea-lanes.',
    restorationActivityLabel: 'Mend Gilded Chalice Stem',
    restorationPrompt: 'What metal was blended with gold so the chalice never dulled in sea salt?',
    restorationCorrectChoice: 0,
    restorationChoices: ['Silverwyn Starlight Silver', 'Dark Marsh Iron', 'Hollow Basalt Dust'],
    accentCss: '#f5b942',
  },
  {
    id: 'relic_briar_oath_bell',
    name: 'Briar Watch-Bell of Harmony',
    kingdom: 'aurevian',
    setId: 'set_aurevian_dawn',
    shapeKind: 'bell',
    primaryHex: 0xd97706,
    accentHex: 0xfde68a,
    discoverySource: 'Briar Glen World Event or Aurevian Exploration',
    worldPos: { x: 34, z: 106 },
    inscription: '“Ring once for shelter, twice for celebration.”',
    clueText: 'Cast in bronze when Briar Glen’s first watchtower was raised.',
    loreText: 'Its clear chord could be heard all the way to the Silver River bridge during harvest festivals.',
    restorationActivityLabel: 'Tune Bronze Bell Clapper',
    restorationPrompt: 'How many chimes signaled a friendly Elder Dragon arriving overhead?',
    restorationCorrectChoice: 2,
    restorationChoices: ['One short toll', 'Four frantic alarms', 'Three steady golden chimes'],
    accentCss: '#f5b942',
  },
  // Silverwyn Set (3)
  {
    id: 'relic_sylvan_astrolabe',
    name: 'Sylvan Starlight Astrolabe',
    kingdom: 'silverwyn',
    setId: 'set_silverwyn_canopy',
    shapeKind: 'astrolabe',
    primaryHex: 0x2dd4bf,
    accentHex: 0xccfbf1,
    discoverySource: 'Jade Root Labyrinth Expedition',
    worldPos: { x: -164, z: 90 },
    inscription: '“Roots remember the stars even beneath thick canopy.”',
    clueText: 'Hidden near the rotating silverwood dial inside the Jade Root Labyrinth.',
    loreText: 'Elven navigators used its dual rings to chart floating sky-chambers and seasonal dragon migrations.',
    restorationActivityLabel: 'Calibrate Starlight Meridian Rings',
    restorationPrompt: 'Which constellation anchors the astrolabe’s central axis?',
    restorationCorrectChoice: 1,
    restorationChoices: ['The Sunken Anchor', 'The Twin-Winged Flame', 'The Iron Serpent'],
    accentCss: '#2dd4bf',
  },
  {
    id: 'relic_skyborne_compass',
    name: 'Skyborne Leyline Compass',
    kingdom: 'silverwyn',
    setId: 'set_silverwyn_canopy',
    shapeKind: 'compass',
    primaryHex: 0x14b8a6,
    accentHex: 0x99f6e4,
    discoverySource: 'Skyborne Aether Rift World Event or Silverwyn Exploration',
    worldPos: { x: -52, z: 24 },
    inscription: '“True north is wherever the wind sings clearest.”',
    clueText: 'Resonates softly near unstable leyline shrines between Silverwyn and the Skyborne Ruins.',
    loreText: 'Points not to magnetic north, but toward active Sky Currents and serene Aether wells.',
    restorationActivityLabel: 'Re-Suspend Floating Crystal Needle',
    restorationPrompt: 'What keeps the compass needle floating inside its crystal ring?',
    restorationCorrectChoice: 0,
    restorationChoices: ['Harmonized Aether Resonance', 'Heavy Lead Ballast', 'Frozen Marsh Tar'],
    accentCss: '#2dd4bf',
  },
  {
    id: 'relic_emerald_seed',
    name: 'Crystallized Heart-Seed of Sylvarox',
    kingdom: 'silverwyn',
    setId: 'set_silverwyn_canopy',
    shapeKind: 'emerald_seed',
    primaryHex: 0x10b981,
    accentHex: 0xa7f3d0,
    discoverySource: 'Raid IV · Blight-Root Sovereign or Silverwyn Grove',
    worldPos: { x: -134, z: 58 },
    inscription: '“What heals one ancient root heals the whole wood.”',
    clueText: 'Left behind where purified emerald roots bloom beneath Silverwyn’s eldest trees.',
    loreText: 'Pulses with gentle bioluminescent light that keeps Adventurer’s Haven herbs evergreen year-round.',
    restorationActivityLabel: 'Awaken Bioluminescent Husk',
    restorationPrompt: 'Which water restores the dormant sheen of an Elder Heart-Seed?',
    restorationCorrectChoice: 2,
    restorationChoices: ['Boiling Caldera Brine', 'Stagnant Bog Water', 'Dew from Moonlit Lake'],
    accentCss: '#10b981',
  },
  // Ebonreach Set (3)
  {
    id: 'relic_ebon_lantern',
    name: 'First-Watch Violet Lantern',
    kingdom: 'ebonreach',
    setId: 'set_ebonreach_vigil',
    shapeKind: 'lantern',
    primaryHex: 0xa855f7,
    accentHex: 0xf3e8ff,
    discoverySource: 'Drowned Sanctum Expedition',
    worldPos: { x: -150, z: -104 },
    inscription: '“No mist is thicker than a promise kept.”',
    clueText: 'Resting beside the sunken bronze bell in Ebonreach’s Drowned Sanctum.',
    loreText: 'Carried by the original Lantern-Keepers who guided stranded families safely across the twilight marsh.',
    restorationActivityLabel: 'Replace Cut-Glass Violet Panes',
    restorationPrompt: 'Why were Ebonreach’s guide-lanterns tinted violet instead of crimson?',
    restorationCorrectChoice: 1,
    restorationChoices: ['To intimidate rival kingdoms', 'Violet glow pierces marsh fog without startling wildlife', 'Because red glass was illegal'],
    accentCss: '#c084fc',
  },
  {
    id: 'relic_marsh_signet',
    name: 'Signet of the Hollow Bastion',
    kingdom: 'ebonreach',
    setId: 'set_ebonreach_vigil',
    shapeKind: 'signet',
    primaryHex: 0x9333ea,
    accentHex: 0xe9d5ff,
    discoverySource: 'Ebonreach Sentinel Emergence Event or Hollow Bastion',
    worldPos: { x: -104, z: -60 },
    inscription: '“Open gates outlast tall walls.”',
    clueText: 'Engraved with a bridge and lantern motif along Ebonreach’s northern marsh road.',
    loreText: 'The garrison emblem of the Hollow Bastion defenders who turned their fortress into a refuge.',
    restorationActivityLabel: 'Clean Tarnished Silver Seal',
    restorationPrompt: 'What architectural symbol stands at the center of the Bastion Signet?',
    restorationCorrectChoice: 0,
    restorationChoices: ['An Open Archway & Lantern', 'A Closed Iron Portcullis', 'A Solitary Spear'],
    accentCss: '#c084fc',
  },
  {
    id: 'relic_eclipse_mirror',
    name: 'Mirror of Calm Twilight',
    kingdom: 'ebonreach',
    setId: 'set_ebonreach_vigil',
    shapeKind: 'eclipse_mirror',
    primaryHex: 0x7e22ce,
    accentHex: 0xd8b4fe,
    discoverySource: 'Raid II · Veil of the Dusk Matriarch or Marsh Reliquary',
    worldPos: { x: -114, z: -74 },
    inscription: '“See clearly, and shadow loses its terror.”',
    clueText: 'Polished obsidian-silver hand mirror recovered from the Sunken Lantern Amphitheater.',
    loreText: 'Reflects illusions back into harmless starlight motes, prized by scholars and photographers alike.',
    restorationActivityLabel: 'Silver-Back the Obsidian Glass',
    restorationPrompt: 'Which truth does the Mirror of Calm Twilight reveal?',
    restorationCorrectChoice: 2,
    restorationChoices: ['Only buried gold', 'Future weather storms', 'Hidden Covenant inscriptions concealed by illusion'],
    accentCss: '#c084fc',
  },
  // Thornhelm Set (3)
  {
    id: 'relic_frost_diadem',
    name: 'Diadem of the Frost-Treaty',
    kingdom: 'thornhelm',
    setId: 'set_thornhelm_hearth',
    shapeKind: 'diadem',
    primaryHex: 0x38bdf8,
    accentHex: 0xe0f2fe,
    discoverySource: 'Frostveil Glacial Catacombs Expedition',
    worldPos: { x: -14, z: -176 },
    inscription: '“Winter endures, yet the hearth endures longer.”',
    clueText: 'Preserved inside the aurora-lit Hall of the First Treaty beneath Thornhelm.',
    loreText: 'Worn jointly by giant chieftains and human envoys when Thornhelm opened its winter grain stores to Eldoria.',
    restorationActivityLabel: 'Set Glacial Sapphire Inlays',
    restorationPrompt: 'How many peaks are sculpted along the ridge of the Frost-Treaty Diadem?',
    restorationCorrectChoice: 1,
    restorationChoices: ['Three jagged blades', 'Five unified mountain peaks', 'One solitary tower'],
    accentCss: '#38bdf8',
  },
  {
    id: 'relic_glacier_runestone',
    name: 'Hearth-Rune Keystone of Kaelgor',
    kingdom: 'thornhelm',
    setId: 'set_thornhelm_hearth',
    shapeKind: 'runestone',
    primaryHex: 0x0284c7,
    accentHex: 0xbae6fd,
    discoverySource: 'Raid III · Wrath of the Glacial Monolith or Thornhelm Peaks',
    worldPos: { x: -44, z: -154 },
    inscription: '“Strength is measured by what you shelter.”',
    clueText: 'Carved from blue frost-granite that stays faintly warm to the touch.',
    loreText: 'Placed beneath Thornhelm’s mountain beacons to keep signal fires burning even in howling blizzards.',
    restorationActivityLabel: 'Re-Etch Warmth Sigils',
    restorationPrompt: 'Which element harmonizes with frost-granite to keep mountain beacons lit?',
    restorationCorrectChoice: 0,
    restorationChoices: ['Steady Ember-Core Warmth', 'Saltwater Mist', 'Shadow Ash'],
    accentCss: '#38bdf8',
  },
  {
    id: 'relic_storm_scepter',
    name: 'Scepter of the Golden Gale',
    kingdom: 'thornhelm',
    setId: 'set_thornhelm_hearth',
    shapeKind: 'scepter',
    primaryHex: 0x60a5fa,
    accentHex: 0xfef08a,
    discoverySource: 'Raid V · Tempest of the Sky Archon or Alpine Ridge',
    worldPos: { x: 106, z: 100 },
    inscription: '“Ride the wind rather than breaking against it.”',
    clueText: 'Balanced brass-and-sapphire staff carried by ancient sky-watchers.',
    loreText: 'Used atop high peaks to measure thermal drafts before Elder Dragon flight gatherings.',
    restorationActivityLabel: 'Balance Wind-Vane Finial',
    restorationPrompt: 'What is the scepter’s spinning crystal ring designed to read?',
    restorationCorrectChoice: 2,
    restorationChoices: ['Deep earth tremors', 'River tides', 'High-altitude sky currents'],
    accentCss: '#60a5fa',
  },
  // Drakemoor Set (3)
  {
    id: 'relic_obsidian_anvil',
    name: 'Miniature Anvil of the First Smith',
    kingdom: 'drakemoor',
    setId: 'set_drakemoor_ember',
    shapeKind: 'anvil',
    primaryHex: 0xf97316,
    accentHex: 0xffedd5,
    discoverySource: 'The Obsidian Chasm Expedition',
    worldPos: { x: 164, z: -86 },
    inscription: '“Temper steel with patience; temper heart with truth.”',
    clueText: 'Recovered from the Forgemaster’s Hidden Alcove above Drakemoor’s volcanic vents.',
    loreText: 'A ceremonial dragonsteel anvil symbolizing the first blades forged with willing dragonfire.',
    restorationActivityLabel: 'Re-Inlay Dragonsteel Runes',
    restorationPrompt: 'What distinguishes true Dragonsteel from ordinary forged iron?',
    restorationCorrectChoice: 1,
    restorationChoices: ['It weighs three times as much', 'It resonates harmlessly with living dragonflame', 'It shatters in cold air'],
    accentCss: '#f97316',
  },
  {
    id: 'relic_caldera_tablet',
    name: 'Twin-Flame Chronicle Tablet',
    kingdom: 'drakemoor',
    setId: 'set_drakemoor_ember',
    shapeKind: 'tablet',
    primaryHex: 0xea580c,
    accentHex: 0xfed7aa,
    discoverySource: 'Drakemoor Scholars World Event or Celestial Aerie',
    worldPos: { x: 114, z: -72 },
    inscription: '“Human hand and dragon wing: neither master, both guardian.”',
    clueText: 'Basalt tablet etched in luminous gold near Drakemoor’s thermal ridge.',
    loreText: 'Records the earliest partnership between a Briar Glen youth and an Elder Dragon centuries before Jacky and Fermix.',
    restorationActivityLabel: 'Transcribe Fractured Basalt Glyphs',
    restorationPrompt: 'How does the tablet describe the ideal bond between rider and dragon?',
    restorationCorrectChoice: 0,
    restorationChoices: ['Equal guardians bound by trust', 'Commander and weapon', 'Distant strangers'],
    accentCss: '#f97316',
  },
  {
    id: 'relic_ember_heartstone',
    name: 'Heartstone of the First Wing',
    kingdom: 'drakemoor',
    setId: 'set_drakemoor_ember',
    shapeKind: 'heartstone',
    primaryHex: 0xf59e0b,
    accentHex: 0xfef3c7,
    discoverySource: 'Raid I / Raid VI or Celestial Aerie Sky-Roost',
    worldPos: { x: 88, z: -148 },
    inscription: '“The Last Flame never dies while legends are shared.”',
    clueText: 'Warm crystalline prism humming softly at the peak of the Celestial Dragon Aerie.',
    loreText: 'Radiates a soft amber aura that calms nearby dragons and illuminates every trophy in Adventurer’s Haven.',
    restorationActivityLabel: 'Harmonize Heartstone Facets',
    restorationPrompt: 'How many kingdoms’ light is reflected inside a fully restored Heartstone?',
    restorationCorrectChoice: 2,
    restorationChoices: ['Only Drakemoor', 'Two coastal realms', 'All Five Kingdoms of Eldoria'],
    accentCss: '#fbbf24',
  },
];

export interface RelicSetRewardDef {
  setId: string;
  title: string;
  kingdom: KingdomId;
  artifactIds: string[];
  rewardCampDecorId: string;
  rewardCampDecorName: string;
  rewardTitle: string;
  rewardGold: number;
  rewardCosmeticHint: string;
  accentHex: string;
}

export const RELIC_SET_REWARDS: RelicSetRewardDef[] = [
  {
    setId: 'set_aurevian_dawn',
    title: 'Dawn of Aurevian Set',
    kingdom: 'aurevian',
    artifactIds: ['relic_suncrest_seal', 'relic_covenant_chalice', 'relic_briar_oath_bell'],
    rewardCampDecorId: 'decor_aurevian_reliquary',
    rewardCampDecorName: 'Aurevian Golden Reliquary Case',
    rewardTitle: 'Curator of the Golden Dawn',
    rewardGold: 450,
    rewardCosmeticHint: 'Unlocks Camp Reliquary Display & Aurevian Archive Chronicle',
    accentHex: '#f5b942',
  },
  {
    setId: 'set_silverwyn_canopy',
    title: 'Starlight Canopy Set',
    kingdom: 'silverwyn',
    artifactIds: ['relic_sylvan_astrolabe', 'relic_skyborne_compass', 'relic_emerald_seed'],
    rewardCampDecorId: 'decor_silverwyn_orrery',
    rewardCampDecorName: 'Mini Sylvan Starlight Orrery',
    rewardTitle: 'Keeper of the Emerald Stars',
    rewardGold: 480,
    rewardCosmeticHint: 'Unlocks Sylvan Camp Theme & Relic Inspection Photo Pose',
    accentHex: '#2dd4bf',
  },
  {
    setId: 'set_ebonreach_vigil',
    title: 'Vigil of Ebonreach Set',
    kingdom: 'ebonreach',
    artifactIds: ['relic_ebon_lantern', 'relic_marsh_signet', 'relic_eclipse_mirror'],
    rewardCampDecorId: 'decor_ebonreach_lanterns',
    rewardCampDecorName: 'Lantern-Keeper’s Twilight Arch',
    rewardTitle: 'Archivist of the Calm Veil',
    rewardGold: 500,
    rewardCosmeticHint: 'Unlocks Ebonreach Camp Theme & Twilight Chronicle Entry',
    accentHex: '#c084fc',
  },
  {
    setId: 'set_thornhelm_hearth',
    title: 'Hearth of Thornhelm Set',
    kingdom: 'thornhelm',
    artifactIds: ['relic_frost_diadem', 'relic_glacier_runestone', 'relic_storm_scepter'],
    rewardCampDecorId: 'decor_thornhelm_hearthstone',
    rewardCampDecorName: 'Warm Aurora Keystone Brazier',
    rewardTitle: 'Lorekeeper of the First Treaty',
    rewardGold: 520,
    rewardCosmeticHint: 'Unlocks Thornhelm Camp Theme & Aurora Brazier',
    accentHex: '#38bdf8',
  },
  {
    setId: 'set_drakemoor_ember',
    title: 'First Flame of Drakemoor Set',
    kingdom: 'drakemoor',
    artifactIds: ['relic_obsidian_anvil', 'relic_caldera_tablet', 'relic_ember_heartstone'],
    rewardCampDecorId: 'decor_drakemoor_heartstone',
    rewardCampDecorName: 'First-Wing Heartstone Pedestal',
    rewardTitle: 'Grand Archivist of Eldoria',
    rewardGold: 620,
    rewardCosmeticHint: 'Unlocks Skyborne Astral Camp Theme & Grand Archivist Mantle',
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 7. ADVENTURER'S HAVEN — THEMES, COOKING, LORE SCROLLS & VISITORS
// ----------------------------------------------------------------------------

export interface CampThemeDef {
  id: CampThemeId;
  name: string;
  inspiration: string;
  primaryHex: number;
  accentHex: number;
  accentCss: string;
  costGold: number;
  description: string;
}

export const CAMP_THEMES: CampThemeDef[] = [
  { id: 'default_haven', name: 'Briar Glen Hearth', inspiration: 'Classic Adventurer’s Haven', primaryHex: 0x7a4f2d, accentHex: 0xf5b942, accentCss: '#f5b942', costGold: 0, description: 'Warm timber, brass lanterns, and cozy Briar Glen wool canopies.' },
  { id: 'aurevian_gold', name: 'Aurevian Royal Pavilion', inspiration: 'Kingdom of Aurevian', primaryHex: 0x8b2e2e, accentHex: 0xfbbf24, accentCss: '#fbbf24', costGold: 0, description: 'Crimson banners, gilded suncrest trim, and sunlit white-stone flagstones.' },
  { id: 'silverwyn_glade', name: 'Silverwyn Bioluminescent Glade', inspiration: 'Kingdom of Silverwyn', primaryHex: 0x1e4d46, accentHex: 0x2dd4bf, accentCss: '#2dd4bf', costGold: 220, description: 'Woven silverwood beams, hanging moss lanterns, and emerald crystal chimes.' },
  { id: 'ebonreach_lantern', name: 'Ebonreach Twilight Sanctuary', inspiration: 'Kingdom of Ebonreach', primaryHex: 0x3b2452, accentHex: 0xc084fc, accentCss: '#c084fc', costGold: 240, description: 'Peaceful violet marsh-lanterns, slate pillars, and calm mist-braziers.' },
  { id: 'thornhelm_hearth', name: 'Thornhelm Aurora Timber', inspiration: 'Kingdom of Thornhelm', primaryHex: 0x243b53, accentHex: 0x38bdf8, accentCss: '#38bdf8', costGold: 250, description: 'Heavy alpine pine logs, aurora-glass sconces, and warm fur-lined seating.' },
  { id: 'drakemoor_ember', name: 'Drakemoor Ember-Stone Terrace', inspiration: 'Kingdom of Drakemoor', primaryHex: 0x3d2219, accentHex: 0xf97316, accentCss: '#f97316', costGold: 280, description: 'Sculpted basalt pillars, warm magma-stone grates, and Elder Dragon pennants.' },
  { id: 'skyborne_astral', name: 'Skyborne Astral Observatory', inspiration: 'Forgotten Realm · Skyborne Ruins', primaryHex: 0x252d4a, accentHex: 0xfde047, accentCss: '#fde047', costGold: 360, description: 'Floating marble sconces, rotating brass astrolabe rings, and starlight silk.' },
];

export interface CampMealRecipeDef {
  id: string;
  name: string;
  kingdomFlavor: string;
  description: string;
  benefitText: string;
  goldCost: number;
  hpRestore: number;
  magicRestore: number;
  staminaRestore: number;
  bondXpGain: number;
}

export const CAMP_MEAL_RECIPES: CampMealRecipeDef[] = [
  {
    id: 'meal_briar_stew',
    name: 'Briar Glen Hearth Stew',
    kingdomFlavor: 'Aurevian',
    description: 'Slow-simmered root vegetables, rosemary, and honeyed flatbread shared around the fire.',
    benefitText: 'Restores 100% Vitality & Stamina + grants +15 Dragon Bond XP.',
    goldCost: 25,
    hpRestore: 100,
    magicRestore: 40,
    staminaRestore: 100,
    bondXpGain: 15,
  },
  {
    id: 'meal_silver_tea',
    name: 'Silverwyn Starlight Blossom Tea',
    kingdomFlavor: 'Silverwyn',
    description: 'Steeped luminescent forest mint and wildflower honey brewed at the companion tea table.',
    benefitText: 'Restores 100% Aether Magic & Stamina + calms nearby wildlife.',
    goldCost: 30,
    hpRestore: 60,
    magicRestore: 100,
    staminaRestore: 100,
    bondXpGain: 20,
  },
  {
    id: 'meal_ember_roast',
    name: 'Fermix’s Spiced Ember-Apple Roast',
    kingdomFlavor: 'Drakemoor',
    description: 'Cinnamon orchard apples lightly caramelized by a gentle puff of Fermix’s ember breath.',
    benefitText: 'Full Vitality, Magic & Stamina + +35 Dragon Bond XP!',
    goldCost: 40,
    hpRestore: 100,
    magicRestore: 100,
    staminaRestore: 100,
    bondXpGain: 35,
  },
];

export interface CampVisitorDef {
  id: string;
  name: string;
  title: string;
  unlockRequirementText: string;
  checkUnlocked: (p: PlayerProgress) => boolean;
  campQuote: string;
  giftGold: number;
  accentHex: string;
}

export const CAMP_VISITORS: CampVisitorDef[] = [
  {
    id: 'visitor_kael',
    name: 'Kael of Briar Glen',
    title: 'Sworn Shield-Friend',
    unlockRequirementText: 'Always welcomes you at Adventurer’s Haven',
    checkUnlocked: () => true,
    campQuote: '“Hard to believe this started with two kids running past Briar Glen’s orchard fence. Look at this camp now, Jacky!”',
    giftGold: 45,
    accentHex: '#f5b942',
  },
  {
    id: 'visitor_lyra',
    name: 'Archivist Lyra',
    title: 'Relic Codex Scholar',
    unlockRequirementText: 'Discover 2+ Relic Codex Artifacts',
    checkUnlocked: (p) => Object.values(p.relicCodex ?? {}).filter((r) => r.discovered).length >= 2,
    campQuote: '“Every relic you bring back fills in another lost page of the Five Kingdoms. Let me inspect your latest find by the lantern!”',
    giftGold: 60,
    accentHex: '#2dd4bf',
  },
  {
    id: 'visitor_eryndor',
    name: 'Eryndor of Silverwyn',
    title: 'Starlight Ranger',
    unlockRequirementText: 'Complete 1+ Living Threat or Infinite Frontier discovery',
    checkUnlocked: (p) =>
      (p.discoveredInfiniteRegions?.length ?? 0) >= 1 ||
      Object.keys(p.livingThreatRecords ?? {}).length >= 1,
    campQuote: '“The forest speaks kindly of you, Jacky. Even the Silver-Antler stags linger closer to the valley trails.”',
    giftGold: 65,
    accentHex: '#10b981',
  },
  {
    id: 'visitor_gorthak',
    name: 'Gorthak of Thornhelm',
    title: 'Mountain Giant Craftsman',
    unlockRequirementText: 'Clear 1+ Legendary World Raid or Hall of Champions Trial',
    checkUnlocked: (p) =>
      Object.keys(p.worldRaidRecords ?? {}).length >= 1 ||
      Object.keys(p.hallOfChampionsRecords ?? {}).length >= 1,
    campQuote: '“Ha! Built you a tougher timber beam for the trophy rack. A raid-slayer needs stone and iron to hold those horns!”',
    giftGold: 80,
    accentHex: '#38bdf8',
  },
];

export const FERMIX_CAMP_MOMENTS: Array<{
  id: string;
  label: string;
  animationNote: string;
  bondXp: number;
}> = [
  {
    id: 'moment_wing_stretch',
    label: 'Warm Hearth Wing-Stretch',
    animationNote: 'Fermix spreads his golden-tipped wings over the campfire, exhaling a harmless shower of sparkling embers.',
    bondXp: 20,
  },
  {
    id: 'moment_nuzzle_salute',
    label: 'Covenant Forehead Nuzzle',
    animationNote: 'Fermix lowers his horned brow gently against Jacky’s shoulder, purring like distant rolling thunder.',
    bondXp: 25,
  },
  {
    id: 'moment_sky_call',
    label: 'Twilight Sky-Chime Song',
    animationNote: 'Fermix tilts his head skyward and answers distant Elder Dragons across the valley with a melodic hum.',
    bondXp: 30,
  },
];

// ----------------------------------------------------------------------------
// 8. COMPANION EXPEDITION STORYLINES — 6 Multi-Stage Journeys with Decisions
// ----------------------------------------------------------------------------

export interface CompanionStoryStage {
  stageIndex: number; // 0, 1, 2
  title: string;
  objectiveSummary: string;
  dialoguePrompt: string;
  choices: Array<{
    id: string;
    label: string;
    outcomeText: string;
    covenantTone: 'compassion' | 'strategy' | 'valor';
  }>;
}

export interface CompanionStorylineDef {
  id: string;
  companionId: string;
  companionName: string;
  companionTitle: string;
  storyTitle: string;
  kingdom: KingdomId;
  targetPos: Vec2;
  stages: CompanionStoryStage[];
  campfireEpilogue: string;
  rewardXp: number;
  rewardGold: number;
  rewardTitle: string;
  accentHex: string;
}

export const COMPANION_STORYLINES: CompanionStorylineDef[] = [
  {
    id: 'cstory_zevurika',
    companionId: 'zevurika',
    companionName: 'Zevurika',
    companionTitle: 'Keeper of the Living Covenant',
    storyTitle: 'Echoes of the First Sanctuary',
    kingdom: 'aurevian',
    targetPos: { x: 124, z: 126 },
    stages: [
      {
        stageIndex: 0,
        title: 'Stage I · The Sunspire Beacon',
        objectiveSummary: 'Examine the cracked coastal beacon above Sunspire Cliffs with Zevurika.',
        dialoguePrompt: '“Jacky, the ancient mirror inscription was scratched out during the war. How should we restore it?”',
        choices: [
          { id: 'zev_s1_restore', label: 'Restore the original peace verse word-for-word', outcomeText: 'The beacon glows with serene golden clarity, honoring Eldoria’s oldest elders.', covenantTone: 'compassion' },
          { id: 'zev_s1_new', label: 'Add a new verse naming all Five Kingdoms together', outcomeText: 'Zevurika smiles as twin golden arcs unite old history with today’s unity.', covenantTone: 'valor' },
        ],
      },
      {
        stageIndex: 1,
        title: 'Stage II · Trials of the Tide Vault',
        objectiveSummary: 'Clear the corrupted guardians inside the cliffside vault while Zevurika shields the relics.',
        dialoguePrompt: '“The vault ward is unstable—shall I anchor the barrier while you strike, or unleash radiant light together?”',
        choices: [
          { id: 'zev_s2_shield', label: 'Hold the radiant ward while I flank the guardian', outcomeText: 'A flawless defensive counter breaks the guardian cleanly with zero relic damage.', covenantTone: 'strategy' },
          { id: 'zev_s2_burst', label: 'Unite Aetherion and Zevurika’s Light in one surge', outcomeText: 'A dazzling golden shockwave purifies the vault in seconds.', covenantTone: 'valor' },
        ],
      },
      {
        stageIndex: 2,
        title: 'Stage III · The Living Promise',
        objectiveSummary: 'Return the recovered Sunspire Scroll to Aurevian’s archive.',
        dialoguePrompt: '“You’ve carried the Last Flame farther than anyone dreamed. Who should guard this coastal sanctuary now?”',
        choices: [
          { id: 'zev_s3_scholars', label: 'Entrust it to Briar Glen & Silverwyn scholars jointly', outcomeText: 'Both kingdoms celebrate a shared beacon of open learning.', covenantTone: 'compassion' },
          { id: 'zev_s3_rangers', label: 'Establish a joint Dragon-Rider & Ranger lookout', outcomeText: 'Watch-fires and dragon roosts guard the coast forevermore.', covenantTone: 'strategy' },
        ],
      },
    ],
    campfireEpilogue: 'By the hearth of Adventurer’s Haven, Zevurika quietly notes that the Last Flame was never meant to burn alone—it grows brighter every time friends share its warmth.',
    rewardXp: 540,
    rewardGold: 460,
    rewardTitle: 'Voice of the Living Covenant',
    accentHex: '#f5b942',
  },
  {
    id: 'cstory_eryndor',
    companionId: 'eryndor',
    companionName: 'Eryndor',
    companionTitle: 'Silverwyn Starlight Ranger',
    storyTitle: 'Paths of the Jade Root Labyrinth',
    kingdom: 'silverwyn',
    targetPos: { x: -162, z: 86 },
    stages: [
      {
        stageIndex: 0,
        title: 'Stage I · Listening to the Canopy',
        objectiveSummary: 'Track the shifting vine gates with Eryndor along Silverwyn’s western ridge.',
        dialoguePrompt: '“The labyrinth walls only open to harmony, not force. Which trail should we follow first?”',
        choices: [
          { id: 'ery_s1_river', label: 'Follow the underground stream beneath the mossy roots', outcomeText: 'You discover an untouched grove of Prism Stags and a hidden shortcut.', covenantTone: 'compassion' },
          { id: 'ery_s1_canopy', label: 'Climb the high root-arches to scout the entire maze', outcomeText: 'Eryndor charts every hidden chamber and ambush point from above.', covenantTone: 'strategy' },
        ],
      },
      {
        stageIndex: 1,
        title: 'Stage II · Purifying the Briar-Crown',
        objectiveSummary: 'Break the dark blight threatening the First Sapling without scorching the silverwoods.',
        dialoguePrompt: '“Watch the ancient bark—shall we lure the blighted sentinel into the stone clearing?”',
        choices: [
          { id: 'ery_s2_lure', label: 'Lure it onto the stone terrace to protect every tree', outcomeText: 'Not a single silverwood branch is harmed; Eryndor’s trust deepens.', covenantTone: 'compassion' },
          { id: 'ery_s2_volley', label: 'Pin it down with Eryndor’s starlight arrows & swift counters', outcomeText: 'Precision strikes shatter the blight before it spreads an inch.', covenantTone: 'valor' },
        ],
      },
      {
        stageIndex: 2,
        title: 'Stage III · Song of the First Sapling',
        objectiveSummary: 'Sound the silver chime at the heart of the labyrinth.',
        dialoguePrompt: '“Silverwyn remembers those who walk softly. What gift shall we leave at the First Sapling?”',
        choices: [
          { id: 'ery_s3_lantern', label: 'Hang a Briar Glen brass lantern beside the emerald vines', outcomeText: 'A warm symbol of friendship between human valleys and elven woods.', covenantTone: 'compassion' },
          { id: 'ery_s3_crest', label: 'Carve the Twin-Flame compass mark on the stone plinth', outcomeText: 'Future explorers will always find their way out of the labyrinth.', covenantTone: 'strategy' },
        ],
      },
    ],
    campfireEpilogue: 'Over Starlight Blossom Tea at camp, Eryndor laughs softly—admitting he never imagined an adventurer from Briar Glen would read forest trails as fluently as an elf.',
    rewardXp: 520,
    rewardGold: 440,
    rewardTitle: 'Pathfinder of the Silver Canopy',
    accentHex: '#10b981',
  },
  {
    id: 'cstory_gorthak',
    companionId: 'gorthak',
    companionName: 'Gorthak',
    companionTitle: 'Champion of Thornhelm’s Giants',
    storyTitle: 'Oath of the Frostveil Catacombs',
    kingdom: 'thornhelm',
    targetPos: { x: -12, z: -174 },
    stages: [
      {
        stageIndex: 0,
        title: 'Stage I · The Sealed Glacier Gate',
        objectiveSummary: 'Uncover the ancient giant treaty hall buried under Frostveil’s northern shelf.',
        dialoguePrompt: '“My ancestors locked this vault to wait for a worthy age. Shall we pry the ice slowly or crack it with thunder?”',
        choices: [
          { id: 'gor_s1_warm', label: 'Melt the seal gently with Fermix’s breath to save the murals', outcomeText: 'Every ancient giant carving survives intact, moving Gorthak deeply.', covenantTone: 'compassion' },
          { id: 'gor_s1_strike', label: 'Strike the counterweight together on the count of three!', outcomeText: 'The glacier booms like a war-drum as the massive stone doors swing wide!', covenantTone: 'valor' },
        ],
      },
      {
        stageIndex: 1,
        title: 'Stage II · Test of the Frozen Wardens',
        objectiveSummary: 'Stand shoulder-to-shoulder with Gorthak against the catacomb’s ancient trial guardians.',
        dialoguePrompt: '“Take the flank or hold the center with me, little champion?”',
        choices: [
          { id: 'gor_s2_center', label: 'Hold the center line side-by-side with Perfect Parries', outcomeText: 'Gorthak roars with pride as your combined defense breaks the titan charge.', covenantTone: 'valor' },
          { id: 'gor_s2_flank', label: 'Circle behind while Gorthak draws their shields', outcomeText: 'Tactical perfection—every guardian falls cleanly in half the time.', covenantTone: 'strategy' },
        ],
      },
      {
        stageIndex: 2,
        title: 'Stage III · Lighting the Treaty Hearth',
        objectiveSummary: 'Rekindle the great alpine hearthstone inside the Hall of the First Treaty.',
        dialoguePrompt: '“Giants and humans stood together once before. Tell me—what keeps peace alive after the battles end?”',
        choices: [
          { id: 'gor_s3_feast', label: 'Shared tables, open roads, and remembering each other’s names', outcomeText: 'Gorthak raises his fist: “Well spoken! Thornhelm’s doors stay open to Briar Glen!”', covenantTone: 'compassion' },
          { id: 'gor_s3_vigil', label: 'Training the next generation to defend the weak', outcomeText: 'Gorthak pledges giant mentors to your Hall of Champions.', covenantTone: 'strategy' },
        ],
      },
    ],
    campfireEpilogue: 'Sitting cross-legged beside your camp fire, Gorthak carves a tiny wooden dragon for your trophy shelf and vows that Thornhelm will never forget Jacky Gleeful.',
    rewardXp: 560,
    rewardGold: 480,
    rewardTitle: 'Hearth-Brother of Thornhelm',
    accentHex: '#38bdf8',
  },
  {
    id: 'cstory_kael',
    companionId: 'kael',
    companionName: 'Kael',
    companionTitle: 'Captain of Briar Glen’s Vanguard',
    storyTitle: 'Lanterns Across the Drowned Sanctum',
    kingdom: 'ebonreach',
    targetPos: { x: -148, z: -102 },
    stages: [
      {
        stageIndex: 0,
        title: 'Stage I · Following the Missing Patrol',
        objectiveSummary: 'Investigate quiet violet distress signals rising from Ebonreach’s Drowned Sanctum.',
        dialoguePrompt: '“The marsh mist is thick enough to chew. Should we light torches or follow the violet lantern reflections?”',
        choices: [
          { id: 'kae_s1_violet', label: 'Follow the violet reflections quietly', outcomeText: 'You bypass two marsh ambushes and locate the trapped scouts safely.', covenantTone: 'strategy' },
          { id: 'kae_s1_torch', label: 'Raise bright gold torches so the lost scouts see us immediately', outcomeText: 'The scouts rally quickly to your banner and fight beside you.', covenantTone: 'valor' },
        ],
      },
      {
        stageIndex: 1,
        title: 'Stage II · Raising the Sunken Bell',
        objectiveSummary: 'Defend Kael while he winches the ancient bronze marsh-bell above the waterline.',
        dialoguePrompt: '“Give me twenty seconds on this chain—keep those wraiths off my back!”',
        choices: [
          { id: 'kae_s2_fermix', label: 'Have Fermix ring the causeway with Aegis Flame Ward', outcomeText: 'Safe inside golden fire, Kael rings the bell and banishes the mist.', covenantTone: 'strategy' },
          { id: 'kae_s2_duel', label: 'Charge ahead and cut down the wraith vanguard yourself', outcomeText: 'Kael cheers as your blade dances across the lantern-lit stones.', covenantTone: 'valor' },
        ],
      },
      {
        stageIndex: 2,
        title: 'Stage III · Escort Back to Dry Ground',
        objectiveSummary: 'Guide the rescued patrol and recover the Lantern-Keeper’s chronicle.',
        dialoguePrompt: '“We make a pretty good team, huh? Ready to head back to Adventurer’s Haven for stew?”',
        choices: [
          { id: 'kae_s3_stay', label: 'First let’s check every lantern along the bridge for travelers', outcomeText: 'Ebonreach’s villagers praise Briar Glen’s kindness across the valley.', covenantTone: 'compassion' },
          { id: 'kae_s3_camp', label: 'Race you back to camp—loser stirs the stew pot!', outcomeText: 'Kael grins and sprints off laughing down the dry causeway.', covenantTone: 'valor' },
        ],
      },
    ],
    campfireEpilogue: 'Kael pokes the embers at Adventurer’s Haven and says no matter how legendary Jacky becomes, he’ll always have your flank like back in Briar Glen.',
    rewardXp: 510,
    rewardGold: 430,
    rewardTitle: 'Shield-Brother of Briar Glen',
    accentHex: '#c084fc',
  },
  {
    id: 'cstory_seraphina',
    companionId: 'seraphina',
    companionName: 'Seraphina',
    companionTitle: 'Royal Strategist of Aurevian',
    storyTitle: 'Secrets of the Obsidian Chasm',
    kingdom: 'drakemoor',
    targetPos: { x: 162, z: -84 },
    stages: [
      {
        stageIndex: 0,
        title: 'Stage I · Surveying the Caldera Rift',
        objectiveSummary: 'Chart the ancient volcanic forge-bridges with Seraphina.',
        dialoguePrompt: '“These obsidian conduits weren’t weapons—they were thermal stabilizers. Shall we inspect the upper rim or lower cavern first?”',
        choices: [
          { id: 'ser_s1_upper', label: 'Map the upper volcanic rim for safe trade-passages', outcomeText: 'Seraphina drafts a new mountain road linking Drakemoor and Aurevian.', covenantTone: 'strategy' },
          { id: 'ser_s1_lower', label: 'Descend into the glowing forge-cavern immediately', outcomeText: 'You uncover pristine dragonsteel blueprints ahead of rogue scavengers.', covenantTone: 'valor' },
        ],
      },
      {
        stageIndex: 1,
        title: 'Stage II · Stabilizing the Forge Conduit',
        objectiveSummary: 'Defeat the rogue Ashen Juggernaut and align the basalt bridge monolith.',
        dialoguePrompt: '“Its magma armor overheats after every third slam—watch for the amber flash!”',
        choices: [
          { id: 'ser_s2_counter', label: 'Wait for the overheat window and shatter its core cleanly', outcomeText: 'Seraphina applauds your tactical discipline as the conduit stabilizes.', covenantTone: 'strategy' },
          { id: 'ser_s2_dragon', label: 'Signal Fermix for a synchronized Twin-Flame dive', outcomeText: 'Spectacular dragonfire overwhelms the juggernaut in one sweeping clash.', covenantTone: 'valor' },
        ],
      },
      {
        stageIndex: 2,
        title: 'Stage III · The Forgemaster’s Ledger',
        objectiveSummary: 'Decide the fate of the rediscovered Obsidian Chasm forge.',
        dialoguePrompt: '“Should we share these horizontal forging techniques openly with every kingdom’s smiths?”',
        choices: [
          { id: 'ser_s3_open', label: 'Share them freely with all five kingdoms', outcomeText: 'Artisans across Eldoria celebrate a renaissance of craftsmanship.', covenantTone: 'compassion' },
          { id: 'ser_s3_guild', label: 'Form a sworn Covenant Forge Guild to safeguard the craft', outcomeText: 'Master smiths pledge rare cosmetic alloy finishes to your Forge.', covenantTone: 'strategy' },
        ],
      },
    ],
    campfireEpilogue: 'Seraphina closes her leather map-folio by the camp fire, remarking that strategy wins battles, but compassion wins an age of peace.',
    rewardXp: 550,
    rewardGold: 470,
    rewardTitle: 'Grand Strategist of Eldoria',
    accentHex: '#f97316',
  },
  {
    id: 'cstory_fermix',
    companionId: 'fermix',
    companionName: 'Fermix',
    companionTitle: 'The Eternal Dragon Companion',
    storyTitle: 'Flight to the Celestial Aerie',
    kingdom: 'drakemoor',
    targetPos: { x: 84, z: -146 },
    stages: [
      {
        stageIndex: 0,
        title: 'Stage I · Following the Ancestral Current',
        objectiveSummary: 'Ascend with Fermix above the northern cloud-sea toward the Celestial Aerie.',
        dialoguePrompt: 'Fermix banks gracefully into a shimmering golden updraft, glancing back with warm amber eyes to ask your pace.',
        choices: [
          { id: 'fer_s1_soar', label: 'Lean forward and dive full-speed through the golden current!', outcomeText: 'Fermix lets out a joyous roar, trailing ribbons of starlit embers across the sky!', covenantTone: 'valor' },
          { id: 'fer_s1_glide', label: 'Glide calmly beside the circling Cloud-Swallows', outcomeText: 'The flock escorts you in peaceful harmony all the way to the high spire.', covenantTone: 'compassion' },
        ],
      },
      {
        stageIndex: 1,
        title: 'Stage II · Aligning the Five-Flame Orrery',
        objectiveSummary: 'Work together on ground and wing to awaken the suspended celestial rings.',
        dialoguePrompt: 'Fermix hovers beside the highest ring—tap his horn-crest to choose your synchronized maneuver.',
        choices: [
          { id: 'fer_s2_breath', label: 'Channel Fermix’s flame into the golden lens together', outcomeText: 'All five dragon crests flare across the sky, visible from Briar Glen.', covenantTone: 'valor' },
          { id: 'fer_s2_chime', label: 'Hover gently to resonate the wind-bells in sequence', outcomeText: 'A haunting celestial chord echoes peacefully across every valley.', covenantTone: 'compassion' },
        ],
      },
      {
        stageIndex: 2,
        title: 'Stage III · Oath of Infinite Horizons',
        objectiveSummary: 'Rest together at the Nest of the First Wing overlooking all of Eldoria.',
        dialoguePrompt: 'From the highest roost in the world, all five kingdoms shine below. Fermix nudges your hand gently.',
        choices: [
          { id: 'fer_s3_promise', label: '“Wherever the next horizon leads, we fly it together, partner.”', outcomeText: 'Fermix wraps a warm wing beside you as golden dawn breaks over Eldoria.', covenantTone: 'compassion' },
          { id: 'fer_s3_roar', label: 'Answer the sunrise with a triumphant Twin-Flame salute!', outcomeText: 'Elder Dragons across the horizon reply in shimmering golden chorus.', covenantTone: 'valor' },
        ],
      },
    ],
    campfireEpilogue: 'Back at Adventurer’s Haven, Fermix curls beside the hearthstone with contented ember-sparks rising into the night sky—your eternal partner in every age to come.',
    rewardXp: 650,
    rewardGold: 520,
    rewardTitle: 'Wing-Bonded Legend of Eldoria',
    accentHex: '#fbbf24',
  },
];

// ----------------------------------------------------------------------------
// 9. KINGDOM REPUTATION — 10 HERO REQUESTS + 5 RECOGNITION CEREMONIES
// ----------------------------------------------------------------------------

export interface KingdomHeroRequestDef {
  id: string;
  kingdom: KingdomId;
  title: string;
  requesterName: string;
  kind: 'Regional Hero Request' | 'Settlement Recovery' | 'Kingdom Exploration';
  description: string;
  targetPos: Vec2;
  checkReady: (p: PlayerProgress) => boolean;
  requirementText: string;
  rewardGold: number;
  rewardXp: number;
  rewardTokens: number;
  npcAcknowledgement: string;
}

export const KINGDOM_HERO_REQUESTS: KingdomHeroRequestDef[] = [
  {
    id: 'hreq_aurevian_beacon',
    kingdom: 'aurevian',
    title: 'Relight the Sunspire Trade Beacons',
    requesterName: 'Mayor Aldric of Briar Glen',
    kind: 'Kingdom Exploration',
    description: 'Survey Sunspire Golden Cliffs or complete 1 Aurevian Living Threat to reopen safe coastal trade.',
    targetPos: { x: 124, z: 126 },
    checkReady: (p) =>
      (p.discoveredInfiniteRegions ?? []).includes('inf_sunspire_cliffs') ||
      Boolean(p.livingThreatRecords?.threat_briar_sky_raid) ||
      Boolean(p.livingThreatRecords?.threat_aurevian_patrol_ambush) ||
      (p.discoveredLandmarks?.length ?? 0) >= 6,
    requirementText: 'Discover Sunspire Cliffs, clear an Aurevian Threat, or chart 6+ Landmarks',
    rewardGold: 320,
    rewardXp: 350,
    rewardTokens: 3,
    npcAcknowledgement: '“The golden cliffs shine again—ships from Silverwyn can see Briar Glen from leagues away!”',
  },
  {
    id: 'hreq_aurevian_harvest',
    kingdom: 'aurevian',
    title: 'Restore the Valley Festival Banners',
    requesterName: 'Merchant Hanna',
    kind: 'Settlement Recovery',
    description: 'Upgrade Adventurer’s Haven or celebrate in the Grand Kingdom Celebration to inspire valley artisans.',
    targetPos: { x: 12, z: 118 },
    checkReady: (p) =>
      (p.campState?.unlockedUpgrades?.length ?? 0) >= 2 ||
      Object.keys(p.festivalMinigameRecords ?? {}).length >= 1,
    requirementText: 'Build 2+ Camp Facilities or play 1+ Grand Festival activity',
    rewardGold: 290,
    rewardXp: 310,
    rewardTokens: 3,
    npcAcknowledgement: '“Our market stalls are overflowing with woven banners thanks to you, Jacky!”',
  },
  {
    id: 'hreq_silverwyn_labyrinth',
    kingdom: 'silverwyn',
    title: 'Chart the Jade Root Pathways',
    requesterName: 'Elder Lyriel',
    kind: 'Kingdom Exploration',
    description: 'Explore the Jade Root Labyrinth or restore 1 Silverwyn Relic Codex artifact.',
    targetPos: { x: -162, z: 86 },
    checkReady: (p) =>
      (p.discoveredInfiniteRegions ?? []).includes('inf_jade_labyrinth') ||
      Boolean(p.relicCodex?.relic_sylvan_astrolabe?.discovered) ||
      (p.observedWildlife?.length ?? 0) >= 3,
    requirementText: 'Discover Jade Root Labyrinth, find a Silverwyn Relic, or observe 3+ wildlife',
    rewardGold: 340,
    rewardXp: 360,
    rewardTokens: 3,
    npcAcknowledgement: '“The forest remembers every careful step you take beneath its silver boughs.”',
  },
  {
    id: 'hreq_silverwyn_roads',
    kingdom: 'silverwyn',
    title: 'Secure the Moonlit Shore Caravans',
    requesterName: 'Caravan Master Orin',
    kind: 'Regional Hero Request',
    description: 'Defend Silverwyn trade routes or clear any Sky-Ring Flight Course to scout the shoreline.',
    targetPos: { x: -96, z: 68 },
    checkReady: (p) =>
      Boolean(p.livingThreatRecords?.threat_silver_caravan_escort) ||
      (p.completedFlightCourses?.length ?? 0) >= 2,
    requirementText: 'Protect a Silverwyn Caravan or clear 2+ Sky-Ring Flight Courses',
    rewardGold: 330,
    rewardXp: 345,
    rewardTokens: 3,
    npcAcknowledgement: '“Not a single crate lost! Every spice merchant in Silverwyn toasts your name.”',
  },
  {
    id: 'hreq_ebonreach_lanterns',
    kingdom: 'ebonreach',
    title: 'Illuminate the Drowned Causeways',
    requesterName: 'Lantern-Keeper Vesper',
    kind: 'Settlement Recovery',
    description: 'Explore the Drowned Sanctum or activate Frontier/Infinite mechanisms in Ebonreach.',
    targetPos: { x: -148, z: -102 },
    checkReady: (p) =>
      (p.discoveredInfiniteRegions ?? []).includes('inf_drowned_sanctum') ||
      (p.discoveredFrontierZones ?? []).includes('frontier_hollow_bastion') ||
      (p.activatedMechanisms?.length ?? 0) >= 2,
    requirementText: 'Discover Drowned Sanctum, Hollow Bastion, or activate 2+ mechanisms',
    rewardGold: 360,
    rewardXp: 380,
    rewardTokens: 3,
    npcAcknowledgement: '“Travelers now cross the marsh at dusk without fear—your lantern light guides them home.”',
  },
  {
    id: 'hreq_ebonreach_veil',
    kingdom: 'ebonreach',
    title: 'Calm the Marsh Monolith Echoes',
    requesterName: 'Scholar Maren',
    kind: 'Regional Hero Request',
    description: 'Clear an Ebonreach Living Threat, Hall of Champions Arcane trial, or Raid II.',
    targetPos: { x: -116, z: -78 },
    checkReady: (p) =>
      Boolean(p.livingThreatRecords?.threat_ebon_ruin_awakening) ||
      Boolean(p.worldRaidRecords?.raid_void_matriarch) ||
      Object.keys(p.hallOfChampionsRecords ?? {}).length >= 1,
    requirementText: 'Clear an Ebonreach Threat, Raid II, or 1+ Hall of Champions trial',
    rewardGold: 370,
    rewardXp: 390,
    rewardTokens: 4,
    npcAcknowledgement: '“The twilight echoes have turned from mournful wails into soft bell-chimes.”',
  },
  {
    id: 'hreq_thornhelm_catacombs',
    kingdom: 'thornhelm',
    title: 'Open the Frostveil Winter Vault',
    requesterName: 'Thane Borin',
    kind: 'Kingdom Exploration',
    description: 'Discover the Frostveil Glacial Catacombs or Shattered Pass to reconnect mountain villages.',
    targetPos: { x: -12, z: -174 },
    checkReady: (p) =>
      (p.discoveredInfiniteRegions ?? []).includes('inf_frostveil_catacombs') ||
      (p.discoveredFrontierZones ?? []).includes('frontier_shattered_pass') ||
      (p.awakenedFlames ?? []).includes('thornhelm'),
    requirementText: 'Discover Frostveil Catacombs, Shattered Pass, or awaken Thornhelm’s Flame',
    rewardGold: 380,
    rewardXp: 400,
    rewardTokens: 3,
    npcAcknowledgement: '“Our winter sledges roll freely again! Thornhelm’s smiths owe you an ale by the fire.”',
  },
  {
    id: 'hreq_thornhelm_shield',
    kingdom: 'thornhelm',
    title: 'Stand Watch Against the Glacier Threats',
    requesterName: 'Captain Hjalmar',
    kind: 'Regional Hero Request',
    description: 'Clear a Thornhelm Living Threat, Raid III, or forge a Horizontal Equipment Trait.',
    targetPos: { x: -46, z: -158 },
    checkReady: (p) =>
      Boolean(p.livingThreatRecords?.threat_thornhelm_blight_pack) ||
      Boolean(p.worldRaidRecords?.raid_frost_monolith) ||
      Object.keys(p.weaponHorizontalTraits ?? {}).length + Object.keys(p.armorHorizontalTraits ?? {}).length >= 1,
    requirementText: 'Clear a Thornhelm Threat, Raid III, or forge 1+ Horizontal Trait',
    rewardGold: 390,
    rewardXp: 410,
    rewardTokens: 4,
    npcAcknowledgement: '“Even the frost giants salute your shield-arm, Hero of Thornhelm!”',
  },
  {
    id: 'hreq_drakemoor_chasm',
    kingdom: 'drakemoor',
    title: 'Map the Obsidian Chasm & Celestial Aerie',
    requesterName: 'Flame-Watcher Torin',
    kind: 'Kingdom Exploration',
    description: 'Discover either the Obsidian Chasm or Celestial Dragon Aerie in Drakemoor.',
    targetPos: { x: 162, z: -84 },
    checkReady: (p) =>
      (p.discoveredInfiniteRegions ?? []).includes('inf_obsidian_chasm') ||
      (p.discoveredInfiniteRegions ?? []).includes('inf_celestial_aerie') ||
      (p.discoveredSkyLandmarks?.length ?? 0) >= 1,
    requirementText: 'Discover Obsidian Chasm, Celestial Aerie, or 1+ Hidden Sky Landmark',
    rewardGold: 410,
    rewardXp: 430,
    rewardTokens: 4,
    npcAcknowledgement: '“Elder Dragons circle Drakemoor’s spires in peace whenever your banner flies.”',
  },
  {
    id: 'hreq_drakemoor_apex',
    kingdom: 'drakemoor',
    title: 'Answer the Caldera Elder Threat',
    requesterName: 'Forgemaster Kaelen',
    kind: 'Regional Hero Request',
    description: 'Complete any Legendary World Raid or advance Fermix’s companion storyline.',
    targetPos: { x: 146, z: -58 },
    checkReady: (p) =>
      Object.keys(p.worldRaidRecords ?? {}).length >= 1 ||
      (p.companionStoryProgress?.cstory_fermix ?? 0) >= 1,
    requirementText: 'Clear 1+ Legendary World Raid or advance Fermix’s Storyline',
    rewardGold: 450,
    rewardXp: 480,
    rewardTokens: 5,
    npcAcknowledgement: '“The caldera itself sings when Jacky and Fermix take to the sky!”',
  },
];

export interface KingdomCeremonyDef {
  kingdom: KingdomId;
  ceremonyTitle: string;
  awardedTitle: string;
  ceremonySpeech: string;
  rewardGold: number;
  rewardTokens: number;
  rewardCosmeticId?: string;
}

export const KINGDOM_RECOGNITION_CEREMONIES: KingdomCeremonyDef[] = [
  {
    kingdom: 'aurevian',
    ceremonyTitle: 'Golden Suncrest Recognition Ceremony',
    awardedTitle: 'Beloved Hero of Aurevian',
    ceremonySpeech: 'Bells ring from Briar Glen to Aurevian Citadel as citizens present you the Suncrest Laurel for keeping every valley road safe and bright.',
    rewardGold: 500,
    rewardTokens: 5,
    rewardCosmeticId: 'outfit_infinite_aurevian',
  },
  {
    kingdom: 'silverwyn',
    ceremonyTitle: 'Starlight Canopy Honors',
    awardedTitle: 'Beloved Hero of Silverwyn',
    ceremonySpeech: 'Beneath glowing silverwoods beside Moonlit Lake, elven musicians weave your journey into the timeless Song of the Canopy.',
    rewardGold: 520,
    rewardTokens: 5,
    rewardCosmeticId: 'blade_emerald_tempest',
  },
  {
    kingdom: 'ebonreach',
    ceremonyTitle: 'Vigil of a Thousand Lanterns',
    awardedTitle: 'Beloved Hero of Ebonreach',
    ceremonySpeech: 'Hundreds of floating violet lanterns drift over the calm marsh pools in gratitude for the peace and clarity you brought to Ebonreach.',
    rewardGold: 540,
    rewardTokens: 5,
  },
  {
    kingdom: 'thornhelm',
    ceremonyTitle: 'Great Hearth-Horn Salute',
    awardedTitle: 'Beloved Hero of Thornhelm',
    ceremonySpeech: 'Humans and mountain giants strike their shields in unison beneath the northern aurora, hailing you as Thornhelm’s sworn defender.',
    rewardGold: 560,
    rewardTokens: 5,
    rewardCosmeticId: 'blade_glacial_prism',
  },
  {
    kingdom: 'drakemoor',
    ceremonyTitle: 'Twin-Flame Skyward Coronation',
    awardedTitle: 'Beloved Hero of Drakemoor',
    ceremonySpeech: 'Across Drakemoor’s obsidian spires, Elder Dragons answer Fermix’s golden roar, naming you Eternal Friend of Wing and Flame.',
    rewardGold: 620,
    rewardTokens: 6,
    rewardCosmeticId: 'outfit_infinite_legend',
  },
];

// ----------------------------------------------------------------------------
// 10. PHOTO CREATOR STORYTELLING — LIGHTING PRESETS, CATEGORIES & CHALLENGES
// ----------------------------------------------------------------------------

export const PHOTO_LIGHTING_PRESETS: Array<{
  id: PhotoLightingPresetId;
  label: string;
  exposure: number;
  contrast: number;
  warmth: number;
  note: string;
}> = [
  { id: 'natural', label: 'Natural Sky', exposure: 1.05, contrast: 1.0, warmth: 0, note: 'True-to-world Eldoria illumination' },
  { id: 'dawn_gold', label: 'Golden Dawn', exposure: 1.14, contrast: 1.06, warmth: 0.35, note: 'Soft sunlit sunrise glow' },
  { id: 'high_noon', label: 'Radiant Noon', exposure: 1.18, contrast: 1.1, warmth: 0.08, note: 'Crisp architectural clarity' },
  { id: 'amber_dusk', label: 'Amber Dusk', exposure: 0.98, contrast: 1.16, warmth: 0.45, note: 'Rich sunset drama & warm shadows' },
  { id: 'moonlit_silver', label: 'Moonlit Silver', exposure: 0.88, contrast: 1.18, warmth: -0.35, note: 'Cool starlit night cinema' },
  { id: 'storm_indigo', label: 'Storm Indigo', exposure: 0.92, contrast: 1.24, warmth: -0.25, note: 'High-contrast tempest atmosphere' },
];

export const PHOTO_ALBUM_CATEGORIES: Array<{ id: PhotoAlbumCategory; label: string }> = [
  { id: 'campaign', label: 'Campaign' },
  { id: 'companions', label: 'Companions' },
  { id: 'dragons', label: 'Dragons' },
  { id: 'kingdoms', label: 'Kingdoms' },
  { id: 'personal', label: 'Personal Adventures' },
];

export interface ExpansionXIVPhotoChallengeDef {
  id: string;
  title: string;
  category: PhotoAlbumCategory;
  prompt: string;
  requiredPose?: PhotoPoseId;
  rewardTokens: number;
  rewardGold: number;
}

export const EXPANSION_XIV_PHOTO_CHALLENGES: ExpansionXIVPhotoChallengeDef[] = [
  {
    id: 'pchal_raid_triumph',
    title: 'Elder Threat Triumph',
    category: 'campaign',
    prompt: 'Strike the Raid Victory pose in any kingdom or raid arena to commemorate Eldoria’s defenders.',
    requiredPose: 'raid_victory',
    rewardTokens: 3,
    rewardGold: 220,
  },
  {
    id: 'pchal_sky_salute',
    title: 'Above the Sky Currents',
    category: 'dragons',
    prompt: 'Capture a dramatic shot using the Flight Salute pose with Fermix in frame.',
    requiredPose: 'flight_salute',
    rewardTokens: 3,
    rewardGold: 230,
  },
  {
    id: 'pchal_relic_scholar',
    title: 'Curator of Ancient Lore',
    category: 'kingdoms',
    prompt: 'Use the Relic Inspection pose to photograph a historic landmark or expedition site.',
    requiredPose: 'relic_inspection',
    rewardTokens: 3,
    rewardGold: 220,
  },
  {
    id: 'pchal_companion_circle',
    title: 'Campfire Fellowship',
    category: 'companions',
    prompt: 'Frame a portrait using Companion Group or Campfire Rest pose under Amber Dusk lighting.',
    requiredPose: 'companion_group',
    rewardTokens: 3,
    rewardGold: 240,
  },
  {
    id: 'pchal_festival_lights',
    title: 'Lanterns of Celebration',
    category: 'personal',
    prompt: 'Take any festive portrait with Golden Dawn or Moonlit Silver lighting active.',
    rewardTokens: 2,
    rewardGold: 180,
  },
  {
    id: 'pchal_infinite_horizon',
    title: 'Infinite Horizon Panorama',
    category: 'kingdoms',
    prompt: 'Activate any Cinematic Camera Path and capture a panoramic memory of Eldoria.',
    rewardTokens: 3,
    rewardGold: 250,
  },
];

// ----------------------------------------------------------------------------
// 11. EXPANSION XIV COSMETICS, ACHIEVEMENTS & UNIFIED SUMMARY
// ----------------------------------------------------------------------------

export const EXPANSION_XIV_COSMETICS: CosmeticItemDef[] = [
  {
    id: 'outfit_infinite_legend',
    name: 'Regalia of the Infinite Legend',
    slot: 'outfit',
    description: 'Obsidian-and-gold ceremonial sovereign plate inlaid with shifting Five-Flames filigree.',
    unlockHint: 'Complete Raid VI · The Eclipse Conclave or Drakemoor Recognition Ceremony.',
    tunicColor: 0x161926,
    trimColor: 0xfbbf24,
  },
  {
    id: 'outfit_infinite_aurevian',
    name: 'Sunspire Sovereign Mantle',
    slot: 'outfit',
    description: 'Ivory and crimson royal adventuring coat woven for Aurevian’s cherished champion.',
    unlockHint: 'Complete the Aurevian Recognition Ceremony.',
    tunicColor: 0x7c1d24,
    trimColor: 0xfef08a,
  },
  {
    id: 'outfit_relic_archivist',
    name: 'Grand Archivist’s Starlight Coat',
    slot: 'outfit',
    description: 'Deep indigo scholar-ranger coat embroidered with glowing celestial astrolabe thread.',
    unlockHint: 'Restore 5+ Ancient Artifacts in the Relic Codex.',
    tunicColor: 0x1e2942,
    trimColor: 0x38bdf8,
  },
  {
    id: 'blade_emerald_tempest',
    name: 'Emerald Tempest Sabre',
    slot: 'blade_style',
    description: 'Silverwyn blade humming with bright bioluminescent wind-ribbons.',
    unlockHint: 'Complete Raid IV or Silverwyn Recognition Ceremony.',
    bladeColor: 0xd1fae5,
    glowColor: 0x10b981,
  },
  {
    id: 'blade_glacial_prism',
    name: 'Frostveil Glacial Prism Blade',
    slot: 'blade_style',
    description: 'Refracted aurora crystal edge forged beneath Thornhelm’s northern glacier.',
    unlockHint: 'Complete Raid III or Thornhelm Recognition Ceremony.',
    bladeColor: 0xe0f2fe,
    glowColor: 0x38bdf8,
  },
  {
    id: 'accessory_eclipse_mantle',
    name: 'Eclipse Corona Battle Cloak',
    slot: 'accessory',
    description: 'Star-speckled twilight cloak edged with golden dragon-crest clasps.',
    unlockHint: 'Earn 3+ Gold or Platinum Medals in the Hall of Champions.',
    cloakHex: '#3b1f5e',
  },
];

export const EXPANSION_XIV_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_infinite_pathfinder',
    title: 'Pathfinder of the Infinite Frontier',
    category: 'exploration',
    description: 'Discover at least 3 Infinite Frontier Expedition Regions across Eldoria.',
    rewardGold: 420,
  },
  {
    id: 'ach_infinite_all_regions',
    title: 'Cartographer of Infinite Legends',
    category: 'exploration',
    description: 'Discover all 6 Infinite Frontier Expedition Regions and solve 6+ expedition puzzles.',
    rewardGold: 750,
  },
  {
    id: 'ach_living_threat_defender',
    title: 'Guardian Against Living Threats',
    category: 'combat',
    description: 'Resolve 3+ Living Threat World Events across Eldoria’s kingdoms and realms.',
    rewardGold: 400,
  },
  {
    id: 'ach_raid_first_clear',
    title: 'Slayer of an Elder Threat',
    category: 'combat',
    description: 'Achieve victory in your first Legendary World Raid.',
    rewardGold: 520,
  },
  {
    id: 'ach_raid_conqueror',
    title: 'Conqueror of the Six Elder Threats',
    category: 'combat',
    description: 'Clear all 6 Legendary World Raids in single-player co-op with Fermix.',
    rewardGold: 1100,
    rewardCosmeticId: 'outfit_infinite_legend',
  },
  {
    id: 'ach_hall_champion_gold',
    title: 'Gold Medalist of the Hall of Champions',
    category: 'combat',
    description: 'Earn Gold or Platinum medals in 3+ Hall of Champions style mastery challenges.',
    rewardGold: 580,
    rewardCosmeticId: 'accessory_eclipse_mantle',
  },
  {
    id: 'ach_sky_grand_navigator',
    title: 'Beyond the Sky Currents',
    category: 'dragon',
    description: 'Complete 2+ Expansion XIV Sky-Ring Flight Courses or discover 2+ Hidden Sky Landmarks.',
    rewardGold: 460,
  },
  {
    id: 'ach_relic_codex_restorer',
    title: 'Restorer of Ancient Relics',
    category: 'exploration',
    description: 'Discover and restore 5+ Ancient Artifacts in the 3D Relic Codex.',
    rewardGold: 540,
    rewardCosmeticId: 'outfit_relic_archivist',
  },
  {
    id: 'ach_haven_homekeeper',
    title: 'Heart of Adventurer’s Haven',
    category: 'exploration',
    description: 'Cook a camp meal, apply a Kingdom Theme, and build the Training Ground or Expedition Board.',
    rewardGold: 360,
  },
  {
    id: 'ach_companion_chronicle',
    title: 'Bonds Across Eldoria',
    category: 'story',
    description: 'Complete a full 3-stage Companion Expedition Storyline with branching choices.',
    rewardGold: 480,
  },
  {
    id: 'ach_five_kingdoms_hero',
    title: 'Beloved Hero of the Five Kingdoms',
    category: 'story',
    description: 'Fulfill 5+ Kingdom Hero Requests or celebrate 2+ Kingdom Recognition Ceremonies.',
    rewardGold: 620,
  },
  {
    id: 'ach_cinematic_storyteller',
    title: 'Cinematic Storyteller of Eldoria',
    category: 'exploration',
    description: 'Complete 3+ Expansion XIV Photo Creator Storytelling Challenges.',
    rewardGold: 380,
  },
];

export function computeInfiniteLegendsSummary(progress: PlayerProgress): {
  regionsDone: number;
  regionsTotal: number;
  puzzlesDone: number;
  puzzlesTotal: number;
  secretCluesDone: number;
  secretCluesTotal: number;
  livingThreatsDone: number;
  livingThreatsTotal: number;
  raidsDone: number;
  raidsTotal: number;
  championTrialsDone: number;
  championTrialsTotal: number;
  newFlightCoursesDone: number;
  newFlightCoursesTotal: number;
  skyLandmarksDone: number;
  skyLandmarksTotal: number;
  relicsDiscovered: number;
  relicsRestored: number;
  relicsTotal: number;
  companionStoriesDone: number;
  companionStoriesTotal: number;
  heroRequestsDone: number;
  heroRequestsTotal: number;
  ceremoniesDone: number;
  ceremoniesTotal: number;
  overallPct: number;
} {
  const regionsDone = (progress.discoveredInfiniteRegions ?? []).length;
  const regionsTotal = INFINITE_EXPEDITION_REGIONS.length;
  const puzzlesDone = (progress.solvedInfinitePuzzles ?? []).length;
  const puzzlesTotal = INFINITE_EXPEDITION_REGIONS.reduce((acc, r) => acc + r.puzzles.length, 0);
  const secretCluesDone = (progress.discoveredSecretClueSites ?? []).length;
  const secretCluesTotal = INFINITE_EXPEDITION_REGIONS.length;
  const livingThreatsDone = Object.values(progress.livingThreatRecords ?? {}).filter(
    (r) => r.completions > 0
  ).length;
  const livingThreatsTotal = LIVING_THREAT_EVENTS.length;
  const raidsDone = Object.values(progress.worldRaidRecords ?? {}).filter((r) => r.clears > 0).length;
  const raidsTotal = LEGENDARY_WORLD_RAIDS.length;
  const championTrialsDone = Object.values(progress.hallOfChampionsRecords ?? {}).filter(
    (r) => r.clears > 0
  ).length;
  const championTrialsTotal = HALL_OF_CHAMPIONS_CHALLENGES.length;
  const newFlightCoursesDone = EXPANSION_XIV_FLIGHT_COURSES.filter((c) =>
    (progress.completedFlightCourses ?? []).includes(c.id)
  ).length;
  const newFlightCoursesTotal = EXPANSION_XIV_FLIGHT_COURSES.length;
  const skyLandmarksDone = (progress.discoveredSkyLandmarks ?? []).length;
  const skyLandmarksTotal = HIDDEN_SKY_LANDMARKS.length;
  const relicsDiscovered = Object.values(progress.relicCodex ?? {}).filter((r) => r.discovered).length;
  const relicsRestored = Object.values(progress.relicCodex ?? {}).filter((r) => r.restored).length;
  const relicsTotal = RELIC_CODEX_ARTIFACTS.length;
  const companionStoriesDone = COMPANION_STORYLINES.filter(
    (s) => (progress.companionStoryProgress?.[s.id] ?? 0) >= s.stages.length
  ).length;
  const companionStoriesTotal = COMPANION_STORYLINES.length;
  const heroRequestsDone = (progress.completedHeroRequests ?? []).length;
  const heroRequestsTotal = KINGDOM_HERO_REQUESTS.length;
  const ceremoniesDone = (progress.completedKingdomCeremonies ?? []).length;
  const ceremoniesTotal = KINGDOM_RECOGNITION_CEREMONIES.length;

  const earned =
    regionsDone +
    puzzlesDone +
    secretCluesDone +
    livingThreatsDone +
    raidsDone * 2 +
    championTrialsDone +
    newFlightCoursesDone +
    skyLandmarksDone +
    relicsRestored +
    companionStoriesDone * 2 +
    heroRequestsDone +
    ceremoniesDone;
  const total =
    regionsTotal +
    puzzlesTotal +
    secretCluesTotal +
    livingThreatsTotal +
    raidsTotal * 2 +
    championTrialsTotal +
    newFlightCoursesTotal +
    skyLandmarksTotal +
    relicsTotal +
    companionStoriesTotal * 2 +
    heroRequestsTotal +
    ceremoniesTotal;

  return {
    regionsDone,
    regionsTotal,
    puzzlesDone,
    puzzlesTotal,
    secretCluesDone,
    secretCluesTotal,
    livingThreatsDone,
    livingThreatsTotal,
    raidsDone,
    raidsTotal,
    championTrialsDone,
    championTrialsTotal,
    newFlightCoursesDone,
    newFlightCoursesTotal,
    skyLandmarksDone,
    skyLandmarksTotal,
    relicsDiscovered,
    relicsRestored,
    relicsTotal,
    companionStoriesDone,
    companionStoriesTotal,
    heroRequestsDone,
    heroRequestsTotal,
    ceremoniesDone,
    ceremoniesTotal,
    overallPct: total > 0 ? Math.min(100, Math.round((earned / total) * 100)) : 0,
  };
}
