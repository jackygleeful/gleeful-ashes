import { AchievementDef, CosmeticItemDef } from './legendData';
import {
  AncientCivRegionId,
  ArenaDivisionId,
  ChampionDifficultyTier,
  CompanionTacticMode,
  CrownfallChapterId,
  CrownTrialId,
  CrownTrialModifierId,
  DragonActionCommand,
  EnemyArchetype,
  EternalArenaFormatId,
  FermixLegacyTrialId,
  FermixMemoryId,
  FightingStyleId,
  ImprintVisualStyleId,
  KingdomId,
  PhotoAtmosphereId,
  PhotoCameraPathId,
  PhotoFilterId,
  PhotoFramingGuideId,
  PhotoLightingPresetId,
  PhotoPoseId,
  PhotoSceneTemplateId,
  PlayerProgress,
  RegionalProjectId,
  SiegeOperationId,
  Vec2,
} from './types';
import { RelicCodexArtifactDef, RelicSetRewardDef } from './infiniteLegendsData';

// ============================================================================
// ULTIMATE EXPANSION XV — THE ETERNAL CROWN: REIGN OF THE FORGOTTEN KINGDOMS
// 100% additive data registries & evaluators for:
// 1. The Forgotten Kingdoms (5 Ancient Civilization Regions)
// 2. The Crownfall Chronicles (5-Chapter Optional Post-Campaign Storyline)
// 3. The Crown Trials (5 Legendary Royal Examinations + 4 Modifiers)
// 4. World Threat Evolution (8 Kingdoms Under Siege Operations + Threat Tiers)
// 5. The Eternal Alliance (Companion Team System & 4 Tactical Modes)
// 6. Fermix — The Ancient Guardian's Legacy (5 Dragon Sanctuaries, 3 Trials, 6 Commands)
// 7. The Eternal Arena (8 Formats + 5-Division Championship Ladder)
// 8. Relic Codex Expansion (10 Ancient History 3D Relics + 4 Collections)
// 9. Kingdom Governance (10 Regional Development Projects + 5 Settlement Requests)
// 10. Adventurer's Haven Hall of Memories Milestones & Equipment Style Collections
// 11. Photo Studio Scene Templates & Framing Guides
// 12. Expansion XV Cosmetics, Achievements & Completion Summary
// ============================================================================

// ----------------------------------------------------------------------------
// 1. THE FORGOTTEN KINGDOMS — 5 Ancient Civilization Archaeological Regions
// ----------------------------------------------------------------------------

export interface AncientPuzzleStageDef {
  id: string;
  stageNumber: 1 | 2;
  label: string;
  pos: Vec2;
  clueHint: string;
  mechanismKind: 'sun_dial' | 'archive_prism' | 'eclipse_lock' | 'rune_counterweight' | 'flame_conduit';
  rewardXp: number;
  rewardGold: number;
}

export interface AncientInscriptionDef {
  id: string;
  title: string;
  pos: Vec2;
  excerpt: string;
  historicalContext: string;
}

export interface AncientCivRegionDef {
  id: AncientCivRegionId;
  name: string;
  civilizationName: string;
  eraLabel: string;
  kingdom: KingdomId;
  center: Vec2;
  radius: number;
  architectureStyle: string;
  musicalMotif: string;
  description: string;
  puzzles: AncientPuzzleStageDef[];
  inscriptions: AncientInscriptionDef[];
  guardianId: string;
  guardianName: string;
  guardianArchetype: EnemyArchetype;
  rewardRelicIds: string[];
  rewardCosmeticId?: string;
  accentHex: string;
}

export const ANCIENT_CIV_REGIONS: AncientCivRegionDef[] = [
  {
    id: 'civ_solari_citadel',
    name: 'Sunken Terrace of the Solari Crown',
    civilizationName: 'The First Solari Dynasty',
    eraLabel: 'Age of the First Hearth (~1,800 Years Ago)',
    kingdom: 'aurevian',
    center: { x: 84, z: 148 },
    radius: 30,
    architectureStyle: 'Fluted marble colonnades, gilded sundials, and sunken royal courtrooms',
    musicalMotif: 'Warm Golden Harp & Solemn Royal Brass',
    description:
      'Long before modern Aurevian was crowned, the Solari Sovereigns built a terraced court overlooking the southern hills where early kings and Elder Dragons drafted the first laws of shelter.',
    puzzles: [
      {
        id: 'apuz_solari_1',
        stageNumber: 1,
        label: 'Align the Meridian Royal Sundial',
        pos: { x: 79, z: 144 },
        clueHint: 'Rotate the bronze shadow-arm toward the dawn horizon to unlock the archive stair.',
        mechanismKind: 'sun_dial',
        rewardXp: 210,
        rewardGold: 185,
      },
      {
        id: 'apuz_solari_2',
        stageNumber: 2,
        label: 'Unseal the Crown Sovereign Chamber',
        pos: { x: 90, z: 153 },
        clueHint: 'Channel Covenant resonance into the twin marble pillars to reveal the royal reliquary.',
        mechanismKind: 'sun_dial',
        rewardXp: 245,
        rewardGold: 220,
      },
    ],
    inscriptions: [
      {
        id: 'ainsc_solari_1',
        title: 'Edict of the Open Hearth',
        pos: { x: 82, z: 151 },
        excerpt: '“A crown forged in pride shatters at the first frost; a crown forged in duty outlives stone.”',
        historicalContext: 'Carved into the Solari council plinth during the founding of the five valleys.',
      },
      {
        id: 'ainsc_solari_2',
        title: 'Lineage of Queen Aurelia I',
        pos: { x: 88, z: 145 },
        excerpt: '“When the First Flame rose, Aurelia laid down her scepter and stood beside the dragons as an equal.”',
        historicalContext: 'Explains why Aurevian monarchs historically bore an open olive-flame sigil rather than a war spear.',
      },
    ],
    guardianId: 'guard_solari_warden',
    guardianName: 'Solari Crown-Automaton',
    guardianArchetype: 'elite_covenant_sentinel',
    rewardRelicIds: ['relic_xv_solari_crown', 'relic_xv_royal_charter'],
    rewardCosmeticId: 'outfit_solari_archivist',
    accentHex: '#f5b942',
  },
  {
    id: 'civ_sylvan_archives',
    name: 'Root-Vaults of the Verdant Scholars',
    civilizationName: 'The Star-Canopy Concord',
    eraLabel: 'Age of Singing Boughs (~1,650 Years Ago)',
    kingdom: 'silverwyn',
    center: { x: -168, z: 122 },
    radius: 30,
    architectureStyle: 'Living white-stone root arches, crystal reading alcoves, and suspended prism galleries',
    musicalMotif: 'Luminous Silver Flute & Crystalline Chimes',
    description:
      'An ancient subterranean library cradled beneath Silverwyn’s oldest silverwood groves, preserving star-maps and treaties inked in bioluminescent sap.',
    puzzles: [
      {
        id: 'apuz_sylvan_1',
        stageNumber: 1,
        label: 'Refract the Canopy Archive Prism',
        pos: { x: -163, z: 118 },
        clueHint: 'Harmonize the emerald reading crystal to illuminate the sealed root-door.',
        mechanismKind: 'archive_prism',
        rewardXp: 215,
        rewardGold: 190,
      },
      {
        id: 'apuz_sylvan_2',
        stageNumber: 2,
        label: 'Restore the Star-Choir Rotunda',
        pos: { x: -174, z: 127 },
        clueHint: 'Resonate the second crystal plinth to open the high archivist’s reading vault.',
        mechanismKind: 'archive_prism',
        rewardXp: 250,
        rewardGold: 225,
      },
    ],
    inscriptions: [
      {
        id: 'ainsc_sylvan_1',
        title: 'Treatise on Skyborne Currents',
        pos: { x: -166, z: 125 },
        excerpt: '“Before stone roads crossed the hills, Elder Dragons mapped Eldoria in rivers of wind.”',
        historicalContext: 'Early elven scholars recorded wind corridors alongside dragon elders.',
      },
      {
        id: 'ainsc_sylvan_2',
        title: 'Song of the Five Roots',
        pos: { x: -172, z: 120 },
        excerpt: '“Five canopies, one soil; five kingdoms, one fragile dawn.”',
        historicalContext: 'Reveals how the ancient kingdoms shared seed vaults during severe winters.',
      },
    ],
    guardianId: 'guard_sylvan_keeper',
    guardianName: 'Archive Prism Sentinel',
    guardianArchetype: 'magical_guardian',
    rewardRelicIds: ['relic_xv_silver_lyre', 'relic_xv_star_chronicle'],
    accentHex: '#2dd4bf',
  },
  {
    id: 'civ_umbral_dynasty',
    name: 'Sunken Court of the Dusk-Keepers',
    civilizationName: 'The Vigilant Umbral Dynasty',
    eraLabel: 'Age of Twin Lanterns (~1,500 Years Ago)',
    kingdom: 'ebonreach',
    center: { x: -166, z: -138 },
    radius: 30,
    architectureStyle: 'Basalt lantern piers, vaulted twilight cloisters, and obsidian truth-mirrors',
    musicalMotif: 'Low Resonant Cello & Temple Bell Overtones',
    description:
      'Before corruption touched the marshes, Ebonreach’s ancient Dusk-Keepers built a serene sanctuary of lanterns and silent bridges to watch over forgotten borders.',
    puzzles: [
      {
        id: 'apuz_umbral_1',
        stageNumber: 1,
        label: 'Kindle the Twilight Mirror Lock',
        pos: { x: -160, z: -134 },
        clueHint: 'Align the violet lantern sconce so its beam reflects cleanly across the courtyard pool.',
        mechanismKind: 'eclipse_lock',
        rewardXp: 225,
        rewardGold: 200,
      },
      {
        id: 'apuz_umbral_2',
        stageNumber: 2,
        label: 'Unbind the Sealed Cloister Gate',
        pos: { x: -172, z: -143 },
        clueHint: 'Trigger the obsidian truth-dial to lower the protective marsh barrier.',
        mechanismKind: 'eclipse_lock',
        rewardXp: 260,
        rewardGold: 235,
      },
    ],
    inscriptions: [
      {
        id: 'ainsc_umbral_1',
        title: 'Oath of the Quiet Watch',
        pos: { x: -164, z: -141 },
        excerpt: '“Shadow is not our enemy; forgetting why we keep the lantern lit is.”',
        historicalContext: 'Demonstrates that ancient Ebonreach valued truth and vigilance long before darkness spread.',
      },
      {
        id: 'ainsc_umbral_2',
        title: 'Chronicle of the Sealed Key',
        pos: { x: -170, z: -135 },
        excerpt: '“We locked the Vault of Ambition beneath the reeds so no proud ruler could claim the Flame alone.”',
        historicalContext: 'Direct foreshadowing tied to the Crownfall Chronicles investigation.',
      },
    ],
    guardianId: 'guard_umbral_justicar',
    guardianName: 'Dusk-Dynasty Justicar',
    guardianArchetype: 'elite_void_stalker',
    rewardRelicIds: ['relic_xv_obsidian_key', 'relic_xv_covenant_prism'],
    accentHex: '#c084fc',
  },
  {
    id: 'civ_ironcrown_vaults',
    name: 'Granite Halls of the Ironcrown Kings',
    civilizationName: 'The High-Peak Ironcrown Realm',
    eraLabel: 'Age of the First Anvil (~1,720 Years Ago)',
    kingdom: 'thornhelm',
    center: { x: -114, z: -178 },
    radius: 30,
    architectureStyle: 'Monolithic frost-granite arches, giant-scaled counterweight doors, and aurora hearth halls',
    musicalMotif: 'Alpine Horn & Deep Granite Percussion',
    description:
      'Carved jointly by early giant masons and northern kings, the Ironcrown Vaults once housed Eldoria’s shared winter granaries and treaty halls.',
    puzzles: [
      {
        id: 'apuz_ironcrown_1',
        stageNumber: 1,
        label: 'Balance the Twin Granite Counterweights',
        pos: { x: -109, z: -174 },
        clueHint: 'Release the frozen stone winch to equalize the ancient doorway bridge.',
        mechanismKind: 'rune_counterweight',
        rewardXp: 230,
        rewardGold: 205,
      },
      {
        id: 'apuz_ironcrown_2',
        stageNumber: 2,
        label: 'Ignite the Sovereign Hearth-Arch',
        pos: { x: -120, z: -183 },
        clueHint: 'Awaken the northern rune-brazier to unseal the Ironcrown royal treasury.',
        mechanismKind: 'rune_counterweight',
        rewardXp: 265,
        rewardGold: 240,
      },
    ],
    inscriptions: [
      {
        id: 'ainsc_ironcrown_1',
        title: 'Pact of Stone and Hearth',
        pos: { x: -112, z: -181 },
        excerpt: '“Here giant and human broke bread beneath one roof, swearing no peak would starve its neighbor.”',
        historicalContext: 'Earliest physical record of the northern alliance Gorthak’s clan still honors.',
      },
      {
        id: 'ainsc_ironcrown_2',
        title: 'Lament of the Crownfall',
        pos: { x: -118, z: -175 },
        excerpt: '“When the Five Thrones argued over who held the Eternal Crown, the mountain hall closed its gates.”',
        historicalContext: 'Key testimony explaining why the ancient unified crown was deliberately divided into five flames.',
      },
    ],
    guardianId: 'guard_ironcrown_colossus',
    guardianName: 'Ironcrown Vault Guardian',
    guardianArchetype: 'elite_flamebreaker',
    rewardRelicIds: ['relic_xv_frost_banner', 'relic_xv_royal_seal'],
    accentHex: '#38bdf8',
  },
  {
    id: 'civ_draconic_sanctum',
    name: 'Ash-Spire Acropolis of the Flame-Bearers',
    civilizationName: 'The First Draconic Conclave',
    eraLabel: 'Dawn of the Eternal Covenant (~2,000 Years Ago)',
    kingdom: 'drakemoor',
    center: { x: 168, z: -146 },
    radius: 32,
    architectureStyle: 'Volcanic obsidian obelisks, dragon-scaled amphitheaters, and eternal brazier rings',
    musicalMotif: 'Epic Taiko Drums & Soaring Draconic Choir',
    description:
      'The oldest surviving monument in Eldoria—an obsidian acropolis built where mortals and Elder Dragons forged the very first Covenant of Fire and Mercy.',
    puzzles: [
      {
        id: 'apuz_draconic_1',
        stageNumber: 1,
        label: 'Awaken the Elder Flame Conduit',
        pos: { x: 163, z: -141 },
        clueHint: 'Channel fire or summon Fermix’s breath to ignite the obsidian ring.',
        mechanismKind: 'flame_conduit',
        rewardXp: 245,
        rewardGold: 220,
      },
      {
        id: 'apuz_draconic_2',
        stageNumber: 2,
        label: 'Unseal the Conclave Sovereign Dais',
        pos: { x: 174, z: -151 },
        clueHint: 'Complete the twin-flame resonance seal to open the ancient dragon-king chamber.',
        mechanismKind: 'flame_conduit',
        rewardXp: 280,
        rewardGold: 260,
      },
    ],
    inscriptions: [
      {
        id: 'ainsc_draconic_1',
        title: 'Testament of the Black-Flame Guardian',
        pos: { x: 166, z: -149 },
        excerpt: '“The truest guardian is not the dragon who commands fire, but the dragon who chooses whom to shelter.”',
        historicalContext: 'Speaks directly of the ancient lineage to which Fermix belongs.',
      },
      {
        id: 'ainsc_draconic_2',
        title: 'The True Meaning of the Eternal Crown',
        pos: { x: 172, z: -143 },
        excerpt: '“No single throne may hold the Eternal Crown; it lives wherever five peoples stand together.”',
        historicalContext: 'The founding creed hidden before the Age of Separation.',
      },
    ],
    guardianId: 'guard_draconic_champion',
    guardianName: 'First-Conclave Ember Sovereign',
    guardianArchetype: 'elite_dread_commander',
    rewardRelicIds: ['relic_xv_dragon_crest', 'relic_xv_sovereign_orb'],
    rewardCosmeticId: 'blade_eternal_sovereign',
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 2. THE CROWNFALL CHRONICLES — 5-Chapter Optional Post-Campaign Storyline
// ----------------------------------------------------------------------------

export interface CrownfallChoiceDef {
  id: string;
  label: string;
  outcomeSummary: string;
  worldImpactNote: string;
  bonusGold: number;
  bonusRelicId?: string;
}

export interface CrownfallChapterDef {
  id: CrownfallChapterId;
  chapterNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  kingdom: KingdomId;
  regionId: AncientCivRegionId;
  companionSpeaker: string;
  companionQuote: string;
  investigationSummary: string;
  storyText: string;
  requirementLabel: string;
  checkReady: (p: PlayerProgress) => boolean;
  choices: [CrownfallChoiceDef, CrownfallChoiceDef];
  rewardXp: number;
  rewardGold: number;
  rewardEssence: number;
  rewardTitle?: string;
  accentHex: string;
}

export const CROWNFALL_CHAPTERS: CrownfallChapterDef[] = [
  {
    id: 'crownfall_ch1',
    chapterNumber: 1,
    title: 'Chapter I · Tremors Beneath the Solari Terrace',
    subtitle: 'Disturbances Across the Five Kingdoms',
    kingdom: 'aurevian',
    regionId: 'civ_solari_citadel',
    companionSpeaker: 'Seraphina Vey',
    companionQuote:
      '“Jacky, the tremors beneath Aurevian aren’t dark magic returning—they’re ancient seal-vaults waking up for the first time in eighteen centuries.”',
    investigationSummary:
      'Explore the Sunken Terrace of the Solari Crown or read an ancient inscription to uncover why pre-kingdom seals are stirring.',
    storyText:
      'Following the restoration of peace, Aurevian surveyors uncover marble steps beneath the southern ridge. Within the Solari courtroom, golden dials point toward four sister vaults scattered across Eldoria—and warn of an ancient Crownfall schism.',
    requirementLabel: 'Discover any Ancient Civilization Region or read 1 Ancient Inscription (or open immediately as an optional post-campaign chronicle)',
    checkReady: () => true,
    choices: [
      {
        id: 'cf1_open_archive',
        label: 'Open the Solari Archives to all five kingdoms’ scholars',
        outcomeSummary: 'Scholars from Silverwyn and Aurevian begin translating the Solari edicts together, accelerating regional rebuilding.',
        worldImpactNote: 'Grants +180 bonus Gold and opens the Solari Charter Relic.',
        bonusGold: 180,
        bonusRelicId: 'relic_xv_royal_charter',
      },
      {
        id: 'cf1_seal_safely',
        label: 'Place a cautious Covenant watch around the vault first',
        outcomeSummary: 'Aurevian watchmen secure the terrace so curious travelers won’t trigger dormant guardian wards.',
        worldImpactNote: 'Reduces Aurevian regional threat and grants +150 bonus Gold.',
        bonusGold: 150,
        bonusRelicId: 'relic_xv_solari_crown',
      },
    ],
    rewardXp: 420,
    rewardGold: 340,
    rewardEssence: 1,
    accentHex: '#f5b942',
  },
  {
    id: 'crownfall_ch2',
    chapterNumber: 2,
    title: 'Chapter II · The Missing Lineages of Silverwyn',
    subtitle: 'Uncovering Forgotten Royal Records',
    kingdom: 'silverwyn',
    regionId: 'civ_sylvan_archives',
    companionSpeaker: 'Eryndor',
    companionQuote:
      '“Look at these sap-inked charts—the first five monarchs weren’t rivals at all. Someone erased their shared treaty to justify ancient wars.”',
    investigationSummary:
      'Cross-reference the Root-Vaults of the Verdant Scholars with Seraphina and Eryndor to piece together the forgotten royal lineages.',
    storyText:
      'Beneath Silverwyn’s bioluminescent roots, crystal prisms project star-maps depicting five interlocking thrones. The archives reveal that before the modern kingdoms separated, an alliance known as the Eternal Crown governed through rotation and shared counsel.',
    requirementLabel: 'Complete Crownfall Chapter I',
    checkReady: (p) => (p.crownfallChaptersCompleted ?? []).includes('crownfall_ch1'),
    choices: [
      {
        id: 'cf2_publish_lineage',
        label: 'Publish the true royal lineages at every kingdom festival',
        outcomeSummary: 'Bards weave the forgotten history of cooperation into new songs heard across Silverwyn and Briar Glen.',
        worldImpactNote: 'Unlocks the Silver Lyre of Concord Relic and +200 bonus Gold.',
        bonusGold: 200,
        bonusRelicId: 'relic_xv_silver_lyre',
      },
      {
        id: 'cf2_preserve_codex',
        label: 'Entrust the fragile scrolls directly to the Relic Codex',
        outcomeSummary: 'Careful archival preservation reveals hidden starlight footnotes about Elder Dragon migration routes.',
        worldImpactNote: 'Unlocks the Star-Canopy Chronicle Relic and +180 bonus Gold.',
        bonusGold: 180,
        bonusRelicId: 'relic_xv_star_chronicle',
      },
    ],
    rewardXp: 460,
    rewardGold: 380,
    rewardEssence: 1,
    accentHex: '#2dd4bf',
  },
  {
    id: 'crownfall_ch3',
    chapterNumber: 3,
    title: 'Chapter III · Lanterns of the Umbral Court',
    subtitle: 'Exploring Abandoned Fortresses & Truth-Mirrors',
    kingdom: 'ebonreach',
    regionId: 'civ_umbral_dynasty',
    companionSpeaker: 'Kael Draven',
    companionQuote:
      '“An entire dynasty chose to lock away a crown rather than let ambition burn the marshes. That takes a braver sword-arm than conquest ever did.”',
    investigationSummary:
      'Venture into Ebonreach’s Sunken Court of the Dusk-Keepers to inspect the obsidian truth-mirrors and confront the dormant sentinel.',
    storyText:
      'Inside the half-submerged lantern cloisters, Kael uncovers the Dusk-Keepers’ final ledger: when a proud regent attempted to claim sole rule over the Five Flames, the Dusk-Keepers hid the Obsidian Key and broke the ceremonial crown into protective seals.',
    requirementLabel: 'Complete Crownfall Chapter II',
    checkReady: (p) => (p.crownfallChaptersCompleted ?? []).includes('crownfall_ch2'),
    choices: [
      {
        id: 'cf3_honor_keepers',
        label: 'Dedicate a public memorial to the Dusk-Keepers in Ebonreach',
        outcomeSummary: 'Ebonreach’s marsh villages light extra violet lanterns in gratitude for ancestors long misunderstood.',
        worldImpactNote: 'Unlocks the Obsidian Vault Key Relic & reduces Ebonreach threat.',
        bonusGold: 220,
        bonusRelicId: 'relic_xv_obsidian_key',
      },
      {
        id: 'cf3_study_ward',
        label: 'Study the Dusk-Keepers’ defensive mirror wards for siege defense',
        outcomeSummary: 'Watchtowers across all five kingdoms adopt twilight-mirror warning signals against sudden incursions.',
        worldImpactNote: 'Unlocks the Covenant Prism Relic & +210 bonus Gold.',
        bonusGold: 210,
        bonusRelicId: 'relic_xv_covenant_prism',
      },
    ],
    rewardXp: 510,
    rewardGold: 420,
    rewardEssence: 2,
    accentHex: '#c084fc',
  },
  {
    id: 'crownfall_ch4',
    chapterNumber: 4,
    title: 'Chapter IV · The Closed Gates of Ironcrown',
    subtitle: 'Confronting the Ancient Vault Guardians',
    kingdom: 'thornhelm',
    regionId: 'civ_ironcrown_vaults',
    companionSpeaker: 'Gorthak',
    companionQuote:
      '“My grandfathers sang of the Ironcrown Hall! We thought it was only a bedtime tale—yet here stands the stone table where giants and humans first swore peace.”',
    investigationSummary:
      'Join Gorthak inside Thornhelm’s Granite Halls of the Ironcrown Kings to quiet the awakened Vault Guardian and recover the northern treaty.',
    storyText:
      'When the Ironcrown Vault awakens, its stone automaton mistakes modern visitors for the ancient faction that caused the Crownfall. Standing beside Gorthak, you prove that Eldoria’s kingdoms have already healed the rift—putting the guardian to peaceful rest.',
    requirementLabel: 'Complete Crownfall Chapter III',
    checkReady: (p) => (p.crownfallChaptersCompleted ?? []).includes('crownfall_ch3'),
    choices: [
      {
        id: 'cf4_reopen_granary',
        label: 'Reopen the Ironcrown Hall as a shared winter trade sanctuary',
        outcomeSummary: 'Northern giant clans and Thornhelm merchants restore the ancient highland road to full prosperity.',
        worldImpactNote: 'Unlocks the Frost-Treaty Banner Relic & +240 bonus Gold.',
        bonusGold: 240,
        bonusRelicId: 'relic_xv_frost_banner',
      },
      {
        id: 'cf4_forge_seal',
        label: 'Preserve the royal treaty seal in Adventurer’s Haven Hall of Memories',
        outcomeSummary: 'The untouched seal becomes a symbol of diplomacy admired by every companion who visits your camp.',
        worldImpactNote: 'Unlocks the Ironcrown Royal Seal Relic & +220 bonus Gold.',
        bonusGold: 220,
        bonusRelicId: 'relic_xv_royal_seal',
      },
    ],
    rewardXp: 560,
    rewardGold: 460,
    rewardEssence: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'crownfall_ch5',
    chapterNumber: 5,
    title: 'Chapter V · Reign of the Shared Flame',
    subtitle: 'Environmental Storytelling Conclusion at the Draconic Acropolis',
    kingdom: 'drakemoor',
    regionId: 'civ_draconic_sanctum',
    companionSpeaker: 'Zevurika Valerienne',
    companionQuote:
      '“Look at the obsidian inscription, Jacky. The Eternal Crown was never a jewel to wear—it was the promise we kept with Fermix and every kingdom.”',
    investigationSummary:
      'Assemble all four clues at Drakemoor’s Ash-Spire Acropolis to witness the final environmental memory of the First Conclave.',
    storyText:
      'At sunset atop the Ash-Spire Acropolis, five dormant braziers flare softly in gold, emerald, violet, glacier-blue, and ember-orange—echoing the original ending without altering a single sacrifice or chapter of your journey. Fermix spreads his wings beside Zevurika and your allies as the true legacy of the Eternal Crown is entrusted to Eldoria’s people.',
    requirementLabel: 'Complete Crownfall Chapter IV',
    checkReady: (p) => (p.crownfallChaptersCompleted ?? []).includes('crownfall_ch4'),
    choices: [
      {
        id: 'cf5_council_of_five',
        label: 'Leave the Eternal Crown symbol in the care of the Five Kingdoms’ people',
        outcomeSummary: 'Commemorative banners rise in every plaza, celebrating an era where no lone tyrant can ever divide the realm again.',
        worldImpactNote: 'Grants Sovereign Orb Relic, Title "Keeper of the Eternal Crown" & +350 Gold.',
        bonusGold: 350,
        bonusRelicId: 'relic_xv_sovereign_orb',
      },
      {
        id: 'cf5_dragon_covenant',
        label: 'Entrust the Acropolis memory to Fermix and the Elder Dragons',
        outcomeSummary: 'Elder Dragons renew their watchful flights across all five skies, inspiring new generations of Dragon Riders.',
        worldImpactNote: 'Grants First-Conclave Dragon Crest Relic, Title "Heir of the Ancient Covenant" & +350 Gold.',
        bonusGold: 350,
        bonusRelicId: 'relic_xv_dragon_crest',
      },
    ],
    rewardXp: 780,
    rewardGold: 640,
    rewardEssence: 3,
    rewardTitle: 'Keeper of the Eternal Crown',
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 3. THE CROWN TRIALS — 5 Legendary Royal Examinations (One Per Kingdom)
// ----------------------------------------------------------------------------

export interface CrownTrialModifierDef {
  id: CrownTrialModifierId;
  name: string;
  description: string;
  scoreMultiplier: number;
  accentHex: string;
}

export const CROWN_TRIAL_MODIFIERS: CrownTrialModifierDef[] = [
  {
    id: 'ctmod_iron_resolve',
    name: 'Oath of Iron Resolve',
    description: 'Guardians deal +20% damage; rewards +25% Examination Score.',
    scoreMultiplier: 1.25,
    accentHex: '#f59e0b',
  },
  {
    id: 'ctmod_swift_exam',
    name: 'Sundial Tempo',
    description: 'Par time tightened by 20%; rewards +20% Examination Score for swift clears.',
    scoreMultiplier: 1.2,
    accentHex: '#38bdf8',
  },
  {
    id: 'ctmod_parry_oath',
    name: 'Royal Parry Standard',
    description: 'Perfect Parries grant triple score bursts; reckless blocking drains extra stamina.',
    scoreMultiplier: 1.25,
    accentHex: '#2dd4bf',
  },
  {
    id: 'ctmod_arcane_surge',
    name: 'Volatile Aether Seals',
    description: 'Spell & Fermix transitions charge +20% faster while enemies resist repetitive light-spam.',
    scoreMultiplier: 1.15,
    accentHex: '#c084fc',
  },
];

export interface CrownTrialDef {
  id: CrownTrialId;
  kingdom: KingdomId;
  title: string;
  subtitle: string;
  disciplines: string[];
  arenaPos: Vec2;
  description: string;
  stages: string[];
  finalGuardianName: string;
  finalGuardianArchetype: EnemyArchetype;
  parTimeSec: number;
  platinumScore: number;
  goldScore: number;
  silverScore: number;
  rewardXp: number;
  rewardGold: number;
  rewardEssence: number;
  rewardCosmeticId?: string;
  rewardRelicId?: string;
  accentHex: string;
}

export const CROWN_TRIALS: CrownTrialDef[] = [
  {
    id: 'ctrial_aurevian',
    kingdom: 'aurevian',
    title: 'Crown Trial of Aurevian · The Golden Gauntlet',
    subtitle: 'Sword Mastery · Perfect Parries · Royal Formation Discipline',
    disciplines: ['Sword Mastery', 'Perfect Parries', 'Navigation'],
    arenaPos: { x: 84, z: 148 },
    description:
      'Undergo the ancient Solari royal examination: weave through synchronized shield-bearers, unlock the sun-pillar puzzle mid-fight, and best the Solari Champion.',
    stages: ['Stage I · Sun-Dial Formation', 'Stage II · Coordinated Phalanx', 'Stage III · Solari Crown Champion'],
    finalGuardianName: 'Solari Crown Champion',
    finalGuardianArchetype: 'elite_covenant_sentinel',
    parTimeSec: 115,
    platinumScore: 2200,
    goldScore: 1700,
    silverScore: 1250,
    rewardXp: 720,
    rewardGold: 540,
    rewardEssence: 2,
    rewardCosmeticId: 'outfit_crown_sovereign',
    rewardRelicId: 'relic_xv_solari_crown',
    accentHex: '#f5b942',
  },
  {
    id: 'ctrial_silverwyn',
    kingdom: 'silverwyn',
    title: 'Crown Trial of Silverwyn · The Starlight Labyrinth',
    subtitle: 'Spell Control · Environmental Puzzles · Agile Footwork',
    disciplines: ['Spell Control', 'Environmental Puzzles', 'Navigation'],
    arenaPos: { x: -168, z: 122 },
    description:
      'Weave arcane spells between sword strikes to shatter crystal wards, navigate shifting canopy echoes, and outmatch the Sylvan Arch-Warden.',
    stages: ['Stage I · Prism Ward Resonance', 'Stage II · Arcane Echo Duelists', 'Stage III · Sylvan Arch-Warden'],
    finalGuardianName: 'Sylvan Arch-Warden',
    finalGuardianArchetype: 'magical_guardian',
    parTimeSec: 120,
    platinumScore: 2250,
    goldScore: 1750,
    silverScore: 1280,
    rewardXp: 740,
    rewardGold: 560,
    rewardEssence: 2,
    rewardRelicId: 'relic_xv_star_chronicle',
    accentHex: '#2dd4bf',
  },
  {
    id: 'ctrial_ebonreach',
    kingdom: 'ebonreach',
    title: 'Crown Trial of Ebonreach · The Twilight Vigil',
    subtitle: 'Defensive Precision · Counter-Timing · Ambush Awareness',
    disciplines: ['Perfect Parries', 'Defense', 'Sword Mastery'],
    arenaPos: { x: -166, z: -138 },
    description:
      'Stand resolute amidst illusion mist and flanking stalkers, lighting the twilight ward lanterns while punishing openings with flawless ripostes.',
    stages: ['Stage I · Shadow Flankers', 'Stage II · Mirror-Veil Wardens', 'Stage III · Umbral Justicar Prime'],
    finalGuardianName: 'Umbral Justicar Prime',
    finalGuardianArchetype: 'elite_void_stalker',
    parTimeSec: 125,
    platinumScore: 2300,
    goldScore: 1800,
    silverScore: 1320,
    rewardXp: 760,
    rewardGold: 580,
    rewardEssence: 2,
    rewardRelicId: 'relic_xv_covenant_prism',
    accentHex: '#c084fc',
  },
  {
    id: 'ctrial_thornhelm',
    kingdom: 'thornhelm',
    title: 'Crown Trial of Thornhelm · The Ironcrown Crucible',
    subtitle: 'Guard Breaking · Heavy Impact · Unyielding Stamina Control',
    disciplines: ['Defense', 'Sword Mastery', 'Environmental Puzzles'],
    arenaPos: { x: -114, z: -178 },
    description:
      'Endure freezing granite arena hazards, shatter armored phalanx shields, and defeat the colossal Ironcrown Sovereign without yielding ground.',
    stages: ['Stage I · Frost-Shield Wall', 'Stage II · Counterweight Breaker', 'Stage III · Ironcrown Sovereign'],
    finalGuardianName: 'Ironcrown Sovereign',
    finalGuardianArchetype: 'elite_flamebreaker',
    parTimeSec: 130,
    platinumScore: 2350,
    goldScore: 1850,
    silverScore: 1350,
    rewardXp: 790,
    rewardGold: 610,
    rewardEssence: 3,
    rewardRelicId: 'relic_xv_frost_banner',
    accentHex: '#38bdf8',
  },
  {
    id: 'ctrial_drakemoor',
    kingdom: 'drakemoor',
    title: 'Crown Trial of Drakemoor · The Twin-Flame Ascension',
    subtitle: 'Dragon Cooperation · Combined Arms · Ultimate Royal Exam',
    disciplines: ['Dragon Cooperation', 'Sword Mastery', 'Spell Control'],
    arenaPos: { x: 168, z: -146 },
    description:
      'The pinnacle royal examination: coordinate Fermix’s tactical commands, aerial sweeps, and your blade against the elite guard of the First Draconic Conclave.',
    stages: ['Stage I · Sky-Reaver Vanguard', 'Stage II · Twin-Flame Synchronization', 'Stage III · Eternal Conclave Sovereign'],
    finalGuardianName: 'Eternal Conclave Sovereign',
    finalGuardianArchetype: 'elite_dread_commander',
    parTimeSec: 135,
    platinumScore: 2500,
    goldScore: 1950,
    silverScore: 1420,
    rewardXp: 860,
    rewardGold: 680,
    rewardEssence: 3,
    rewardCosmeticId: 'blade_eternal_sovereign',
    rewardRelicId: 'relic_xv_ember_urn',
    accentHex: '#f97316',
  },
];

export function evaluateCrownTrialGrade(
  trial: CrownTrialDef,
  score: number
): 'bronze' | 'silver' | 'gold' | 'platinum' {
  if (score >= trial.platinumScore) return 'platinum';
  if (score >= trial.goldScore) return 'gold';
  if (score >= trial.silverScore) return 'silver';
  return 'bronze';
}

// ----------------------------------------------------------------------------
// 4. WORLD THREAT EVOLUTION — 8 Kingdoms Under Siege Operations
// ----------------------------------------------------------------------------

export interface SiegeOperationDef {
  id: SiegeOperationId;
  title: string;
  category:
    | 'Settlement Defense'
    | 'Caravan Protection'
    | 'Fortress Incursion'
    | 'Ancient Awakening'
    | 'Royal Convoy Rescue'
    | 'Magical Disturbance'
    | 'Dragon Emergency'
    | 'Timed Evacuation';
  kingdom: KingdomId;
  pos: Vec2;
  stages: string[];
  timeLimitSec: number;
  threatReduction: number;
  failureConsequenceNote: string;
  chainedFollowUpId?: SiegeOperationId;
  chainedFollowUpLabel?: string;
  description: string;
  rewardXp: number;
  rewardGold: number;
  rewardEssence: number;
  accentHex: string;
}

export const SIEGE_OPERATIONS: SiegeOperationDef[] = [
  {
    id: 'siege_aurevian_caravan',
    title: 'Multi-Stage Supply Caravan Relief',
    category: 'Caravan Protection',
    kingdom: 'aurevian',
    pos: { x: 48, z: 92 },
    stages: ['Stage I · Clear Ambush Barricade', 'Stage II · Defend Wagon Axle & Escort'],
    timeLimitSec: 110,
    threatReduction: 18,
    failureConsequenceNote: 'Temporary trade delay along the southern road (+8 Regional Threat); campaign unaffected.',
    chainedFollowUpId: 'siege_citadel_defense',
    chainedFollowUpLabel: 'Follow-Up: Defend Aurevian Outer Gate',
    description: 'Raiders are attempting to sever Briar Glen’s grain supply route. Intercept flankers and guide the caravan safely home.',
    rewardXp: 440,
    rewardGold: 360,
    rewardEssence: 1,
    accentHex: '#f5b942',
  },
  {
    id: 'siege_silverwyn_evacuation',
    title: 'Moonlit Grove Timed Evacuation',
    category: 'Timed Evacuation',
    kingdom: 'silverwyn',
    pos: { x: -116, z: 68 },
    stages: ['Stage I · Shield Evacuating Scholars', 'Stage II · Seal Corrupted Vine Rift'],
    timeLimitSec: 95,
    threatReduction: 20,
    failureConsequenceNote: 'Lantern patrols tighten near Moonlit Lake (+8 Regional Threat) until relieved.',
    chainedFollowUpId: 'siege_arcane_rift',
    chainedFollowUpLabel: 'Follow-Up: Stabilize the Leyline Surge',
    description: 'Volatile spore-beasts threaten an outer herbalist camp. Keep civilians safe until everyone reaches the silverwood ferry.',
    rewardXp: 470,
    rewardGold: 380,
    rewardEssence: 1,
    accentHex: '#2dd4bf',
  },
  {
    id: 'siege_ebonreach_fortress',
    title: 'Corrupted Fortress Incursion',
    category: 'Fortress Incursion',
    kingdom: 'ebonreach',
    pos: { x: -126, z: -76 },
    stages: ['Stage I · Break Outer Siege Line', 'Stage II · Defeat Dread Incursion Captain'],
    timeLimitSec: 120,
    threatReduction: 24,
    failureConsequenceNote: 'Marsh mist thickens along northern lantern bridges (+10 Regional Threat) until cleared.',
    description: 'Remnant void raiders have occupied an outer Ebonreach watch-fort. Storm the ramparts and relight the violet watch-beacon.',
    rewardXp: 520,
    rewardGold: 420,
    rewardEssence: 2,
    accentHex: '#c084fc',
  },
  {
    id: 'siege_thornhelm_convoy',
    title: 'Highland Royal Convoy Rescue',
    category: 'Royal Convoy Rescue',
    kingdom: 'thornhelm',
    pos: { x: -64, z: -144 },
    stages: ['Stage I · Shatter Frost-Ambushers', 'Stage II · Escort Envoys to Beacon'],
    timeLimitSec: 105,
    threatReduction: 20,
    failureConsequenceNote: 'Winter couriers reroute through lower passes (+8 Regional Threat) until rescued.',
    description: 'Diplomatic envoys carrying northern treaty provisions are pinned down in a snowbound pass. Break the encirclement!',
    rewardXp: 510,
    rewardGold: 410,
    rewardEssence: 2,
    accentHex: '#38bdf8',
  },
  {
    id: 'siege_drakemoor_awakening',
    title: 'Ancient Caldera Creature Awakening',
    category: 'Ancient Awakening',
    kingdom: 'drakemoor',
    pos: { x: 132, z: -88 },
    stages: ['Stage I · Calm Volcanic Vent Swarms', 'Stage II · Subdue Awakened Magma Warden'],
    timeLimitSec: 125,
    threatReduction: 25,
    failureConsequenceNote: 'Ash plumes rise over Drakemoor’s eastern causeway (+10 Regional Threat) until quelled.',
    chainedFollowUpId: 'siege_dragon_emergency',
    chainedFollowUpLabel: 'Follow-Up: Aid Embattled Wild Drake',
    description: 'Deep seismic tremors have roused a dormant obsidian titan near the caldera road. Coordinate with Fermix to pacify it safely.',
    rewardXp: 580,
    rewardGold: 470,
    rewardEssence: 2,
    accentHex: '#f97316',
  },
  {
    id: 'siege_arcane_rift',
    title: 'Regional Aether Storm Containment',
    category: 'Magical Disturbance',
    kingdom: 'silverwyn',
    pos: { x: -82, z: 32 },
    stages: ['Stage I · Disrupt Leyline Disruptors', 'Stage II · Harmonize the Storm Anchor'],
    timeLimitSec: 100,
    threatReduction: 22,
    failureConsequenceNote: 'Arcane static hums across nearby shrines (+7 Regional Threat) until calmed.',
    description: 'Unstable magical echoes are drawing aggressive constructs toward the Silver River bridge. Quiet the surge before it spreads.',
    rewardXp: 500,
    rewardGold: 400,
    rewardEssence: 2,
    accentHex: '#10b981',
  },
  {
    id: 'siege_dragon_emergency',
    title: 'Sky-Ridge Dragon Emergency',
    category: 'Dragon Emergency',
    kingdom: 'drakemoor',
    pos: { x: 108, z: -116 },
    stages: ['Stage I · Intercept Sky-Reaver Hunters', 'Stage II · Protect the Injured Elder Drake'],
    timeLimitSec: 115,
    threatReduction: 24,
    failureConsequenceNote: 'Wild drakes fly higher out of caution (+8 Regional Threat) until the skies are cleared.',
    description: 'Sky-Reaver skirmishers have cornered a young valley drake near the high cliffs. Summon Fermix to drive them back!',
    rewardXp: 560,
    rewardGold: 450,
    rewardEssence: 2,
    accentHex: '#fb923c',
  },
  {
    id: 'siege_citadel_defense',
    title: 'Aurevian Settlement Bastion Defense',
    category: 'Settlement Defense',
    kingdom: 'aurevian',
    pos: { x: 18, z: 86 },
    stages: ['Stage I · Hold the Southern Arch', 'Stage II · Defeat the Siege Vanguard Commander'],
    timeLimitSec: 120,
    threatReduction: 24,
    failureConsequenceNote: 'Townsfolk shelter briefly behind the inner palisade (+9 Regional Threat) until the vanguard falls.',
    description: 'A coordinated vanguard marches toward Aurevian’s outer plaza. Hold the defensive line alongside the town watch and Fermix.',
    rewardXp: 550,
    rewardGold: 440,
    rewardEssence: 2,
    accentHex: '#fbbf24',
  },
];

export function getKingdomThreatBadge(threat: number): {
  label: 'Peaceful' | 'Vigilant' | 'Contested' | 'Under Siege';
  colorHex: string;
} {
  if (threat >= 60) return { label: 'Under Siege', colorHex: '#ef4444' };
  if (threat >= 35) return { label: 'Contested', colorHex: '#f97316' };
  if (threat >= 18) return { label: 'Vigilant', colorHex: '#f5b942' };
  return { label: 'Peaceful', colorHex: '#2dd4bf' };
}

// ----------------------------------------------------------------------------
// 5. THE ETERNAL ALLIANCE — Companion Team System & Tactical Preferences
// ----------------------------------------------------------------------------

export interface CompanionTacticDef {
  id: CompanionTacticMode;
  label: string;
  summary: string;
  combatEffect: string;
  accentHex: string;
}

export const COMPANION_TACTIC_MODES: CompanionTacticDef[] = [
  {
    id: 'aggressive',
    label: 'Aggressive Vanguard',
    summary: 'Prioritizes flanking strikes, stagger pressure, and rapid coordinated bursts.',
    combatEffect: '+20% Companion Assist frequency & bonus stagger damage on locked foes.',
    accentHex: '#f97316',
  },
  {
    id: 'defensive',
    label: 'Defensive Bulwark',
    summary: 'Protects your flank, intercepts sudden lunges, and bolsters Vitality & guard.',
    combatEffect: 'Periodic protective wards (+15% damage mitigation & emergency heal pulse).',
    accentHex: '#38bdf8',
  },
  {
    id: 'balanced',
    label: 'Balanced Covenant',
    summary: 'Adapts dynamically between offensive openings, defensive assists, and exploration cues.',
    combatEffect: 'Steady assist tempo (+10% synergy & balanced Magic/Vitality support).',
    accentHex: '#f5b942',
  },
  {
    id: 'utility',
    label: 'Utility & Mechanisms',
    summary: 'Focuses on ancient mechanisms, secret clues, elemental interrupts, and objective speed.',
    combatEffect: 'Automatically assists ancient switches & highlights nearby hidden inscriptions.',
    accentHex: '#2dd4bf',
  },
];

export interface CompanionAllianceProfile {
  companionId: 'zevurika' | 'fermix' | 'kael' | 'seraphina' | 'eryndor' | 'gorthak';
  name: string;
  role: string;
  preferredTactic: CompanionTacticMode;
  teamCoopSkill: string;
  mechanismSpecialty: string;
  optionalTeamObjective: string;
  havenConversation: string;
  postMissionLine: string;
  accentHex: string;
}

export const COMPANION_ALLIANCE_PROFILES: CompanionAllianceProfile[] = [
  {
    companionId: 'zevurika',
    name: 'Zevurika Valerienne',
    role: 'Radiant Light & Restoration Support',
    preferredTactic: 'defensive',
    teamCoopSkill: 'Dawnlight Aegis Synchronization — heals +22 Vitality and cleanses stagger on coordinated finisher.',
    mechanismSpecialty: 'Resonates with Solari sun-dials and Covenant seals from afar.',
    optionalTeamObjective: 'Complete an Ancient Region or Siege with > 75% Vitality intact.',
    havenConversation: '“Standing in the Hall of Memories feels like walking through every quiet triumph we earned together, Jacky.”',
    postMissionLine: '“We protected everyone who counted on us—let’s take a breath by the fire before the next road.”',
    accentHex: '#fbbf24',
  },
  {
    companionId: 'kael',
    name: 'Kael Draven',
    role: 'Flanking Swordsman & Counter Tactician',
    preferredTactic: 'aggressive',
    teamCoopSkill: 'Cross-Blade Riposte — immediately follows your Perfect Parry with a high-stagger flank strike.',
    mechanismSpecialty: 'Spots hidden ambush triggers and unjams fortress gate mechanisms.',
    optionalTeamObjective: 'Land 3+ coordinated flank strikes or Perfect Parries while teamed with Kael.',
    havenConversation: '“Your footwork in the Eternal Arena has the whole garrison trying to copy your parry stance!”',
    postMissionLine: '“Clean steel, sharp timing. Anytime a siege bell rings, you know I’ve got your left flank.”',
    accentHex: '#38bdf8',
  },
  {
    companionId: 'seraphina',
    name: 'Seraphina Vey',
    role: 'Arcane Archivist & Ancient Translator',
    preferredTactic: 'utility',
    teamCoopSkill: 'Aether Archive Pulse — strips enemy elemental wards and restores +26 Magic.',
    mechanismSpecialty: 'Deciphers ancient inscriptions and aligns Silverwyn & Ebonreach prism locks.',
    optionalTeamObjective: 'Inspect 2+ Ancient Inscriptions or restore a Relic while Seraphina accompanies you.',
    havenConversation: '“Every relic you restore in the Hall of Memories fills another missing page of Eldoria’s oldest history.”',
    postMissionLine: '“Wait until I transcribe what we found today—the academy in Aurevian won’t sleep for a week!”',
    accentHex: '#2dd4bf',
  },
  {
    companionId: 'eryndor',
    name: 'Eryndor',
    role: 'Starlight Scout & Precision Archer',
    preferredTactic: 'balanced',
    teamCoopSkill: 'Starfall Mark — illuminates enemy weak points for +18% critical damage for 8 seconds.',
    mechanismSpecialty: 'Tracks high-altitude shrines, wind chimes, and hidden clue caches.',
    optionalTeamObjective: 'Achieve 75%+ attack precision during a coordinated expedition.',
    havenConversation: '“From the Haven ridge you can trace all five ancient civilization alignments by starlight.”',
    postMissionLine: '“Even the forest owls followed our path back—signs of a good expedition.”',
    accentHex: '#a855f7',
  },
  {
    companionId: 'gorthak',
    name: 'Gorthak',
    role: 'Stone-Warden Vanguard & Shield Breaker',
    preferredTactic: 'defensive',
    teamCoopSkill: 'Ironcrown Earthshaker — shatters armored enemy shields and taunts heavy guardians.',
    mechanismSpecialty: 'Shifts colossal stone counterweights and stabilizes collapsed ruins.',
    optionalTeamObjective: 'Break 3+ guarded enemies or defeat an Ancient Guardian alongside Gorthak.',
    havenConversation: '“Hah! Put my Ironcrown plaque right beside the hearth, Jacky—a warrior should always remember good company!”',
    postMissionLine: '“Solid stone and steady friends—nothing in Eldoria can shake that!”',
    accentHex: '#60a5fa',
  },
  {
    companionId: 'fermix',
    name: 'Fermix',
    role: 'Eternal Black-Flame Dragon Partner',
    preferredTactic: 'balanced',
    teamCoopSkill: 'Twin-Flame Convergence — executes a synchronized aerial-to-ground flame strike with Jacky.',
    mechanismSpecialty: 'Ignites obsidian flame conduits and lifts you to inaccessible ancient ledges.',
    optionalTeamObjective: 'Issue 3+ Tactical Dragon Commands during an active encounter.',
    havenConversation: 'Fermix folds his wings gently beside the Haven Dragon Sanctuary, embers drifting like warm fireflies.',
    postMissionLine: 'Fermix lets out a proud, resonant chime that echoes warmly across the valley.',
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 6. FERMIX — THE ANCIENT GUARDIAN'S LEGACY (5 Sanctuaries, 3 Trials, 6 Commands)
// ----------------------------------------------------------------------------

export interface FermixAncientMemoryDef {
  id: FermixMemoryId;
  sanctuaryName: string;
  kingdom: KingdomId;
  pos: Vec2;
  eraTitle: string;
  memorySceneText: string;
  chronicleNote: string;
  rewardBondXp: number;
  rewardGold: number;
  rewardRelicId?: string;
  accentHex: string;
}

export const FERMIX_ANCIENT_MEMORIES: FermixAncientMemoryDef[] = [
  {
    id: 'fmem_first_flame',
    sanctuaryName: 'Sanctuary of the Dawn Wing',
    kingdom: 'aurevian',
    pos: { x: 58, z: 138 },
    eraTitle: 'Memory I · The Hatchling’s Vow',
    memorySceneText:
      'Golden light ripples over an ancient dragon roost. A shimmering echo shows a younger Fermix sheltering stranded Briar Glen farmers beneath his dark wings during an ash-storm long before your birth.',
    chronicleNote: 'Reveals why Fermix chose Briar Glen as his home—he remembered the kindness of its earliest hearth-keepers.',
    rewardBondXp: 140,
    rewardGold: 220,
    accentHex: '#f5b942',
  },
  {
    id: 'fmem_silver_oath',
    sanctuaryName: 'Sanctuary of the Canopy Choir',
    kingdom: 'silverwyn',
    pos: { x: -138, z: 108 },
    eraTitle: 'Memory II · The Wind-Song Lesson',
    memorySceneText:
      'Emerald chimes sound on their own as Fermix bows his head. A memory unfolds of Sylvawing and Fermix weaving updrafts together to lift silverwood seeds across barren cliffs.',
    chronicleNote: 'Documents how Elder Dragons acted as living stewards of Eldoria’s forests and skies.',
    rewardBondXp: 150,
    rewardGold: 240,
    accentHex: '#2dd4bf',
  },
  {
    id: 'fmem_shadow_vigil',
    sanctuaryName: 'Sanctuary of the Quiet Lantern',
    kingdom: 'ebonreach',
    pos: { x: -142, z: -122 },
    eraTitle: 'Memory III · The Vigil in the Mist',
    memorySceneText:
      'Violet embers drift around obsidian roost-pillars. Fermix’s memory recalls watching over the Dusk-Keepers’ sealed vault through centuries of quiet solitude, waiting for a compassionate partner.',
    chronicleNote: 'Explains Fermix’s instinctive calm around twilight magic and his fierce loyalty to truth.',
    rewardBondXp: 165,
    rewardGold: 260,
    accentHex: '#c084fc',
  },
  {
    id: 'fmem_northern_pact',
    sanctuaryName: 'Sanctuary of the Frost-Hearth',
    kingdom: 'thornhelm',
    pos: { x: -88, z: -168 },
    eraTitle: 'Memory IV · Fire Shared in Winter',
    memorySceneText:
      'Aurora light washes over glacier-carved dragon perches. In the echo, Glacieron and Fermix trade frost and ember breath to temper the first Ironcrown watch-beacons.',
    chronicleNote: 'Shows the deep brotherhood between the Frost Wyrm and the Black-Flame Guardian.',
    rewardBondXp: 175,
    rewardGold: 280,
    accentHex: '#38bdf8',
  },
  {
    id: 'fmem_eternal_sky',
    sanctuaryName: 'Sanctuary of the First Conclave',
    kingdom: 'drakemoor',
    pos: { x: 152, z: -136 },
    eraTitle: 'Memory V · The Partner Worth Waiting For',
    memorySceneText:
      'Five colored flame rings bloom above the obsidian spire. Fermix remembers the Elder Conclave’s final prophecy: “Wait until a mortal lifts the sword not to rule, but to heal.” He nudges your hand warmly.',
    chronicleNote: 'Completes the Dragon Chronicle—cementing Jacky and Fermix as the Eternal Covenant’s living bridge.',
    rewardBondXp: 240,
    rewardGold: 360,
    rewardRelicId: 'relic_xv_dragon_crest',
    accentHex: '#f97316',
  },
];

export interface FermixLegacyTrialDef {
  id: FermixLegacyTrialId;
  title: string;
  subtitle: string;
  kind: 'guardian_coop' | 'aerial_precision' | 'ancient_sync';
  kingdom: KingdomId;
  startPos: Vec2;
  description: string;
  sRankTimeSec: number;
  rewardXp: number;
  rewardGold: number;
  rewardBondXp: number;
  accentHex: string;
}

export const FERMIX_LEGACY_TRIALS: FermixLegacyTrialDef[] = [
  {
    id: 'fltrial_sanctuary_guard',
    title: 'Sanctuary Bastion Co-op Defense',
    subtitle: 'Defend Ancient Roost with Fermix Tactical Commands',
    kind: 'guardian_coop',
    kingdom: 'aurevian',
    startPos: { x: 58, z: 138 },
    description: 'Command Fermix to defend the Dawn Wing altar, distract elite flankers, and unleash a synchronized Co-op Strike.',
    sRankTimeSec: 75,
    rewardXp: 460,
    rewardGold: 360,
    rewardBondXp: 160,
    accentHex: '#f5b942',
  },
  {
    id: 'fltrial_sky_precision',
    title: 'Ancient Spire Precision Landing Test',
    subtitle: 'High-Speed Aerial Navigation & Controlled Perch',
    kind: 'aerial_precision',
    kingdom: 'silverwyn',
    startPos: { x: -138, z: 108 },
    description: 'Thread Fermix through 7 ancient sanctuary sky-rings and execute a controlled landing directly on the Canopy Choir plinth.',
    sRankTimeSec: 46,
    rewardXp: 480,
    rewardGold: 380,
    rewardBondXp: 175,
    accentHex: '#2dd4bf',
  },
  {
    id: 'fltrial_ancient_sync',
    title: 'First Conclave Twin-Flame Synchronization',
    subtitle: 'Ground-to-Air Combined Guardian Trial',
    kind: 'ancient_sync',
    kingdom: 'drakemoor',
    startPos: { x: 152, z: -136 },
    description: 'Alternate between Hold Aerial Position, Assist Objective, and Co-op Strike to overcome the First Conclave’s ancient guardian wave.',
    sRankTimeSec: 85,
    rewardXp: 540,
    rewardGold: 430,
    rewardBondXp: 210,
    accentHex: '#f97316',
  },
];

export interface FermixTacticalCommandDef {
  command: DragonActionCommand;
  shortLabel: string;
  title: string;
  description: string;
  accentHex: string;
}

export const FERMIX_TACTICAL_COMMANDS_XV: FermixTacticalCommandDef[] = [
  {
    command: 'defend_location',
    shortLabel: 'Defend Spot',
    title: 'Defend Location',
    description: 'Fermix anchors your current position, knocking back foes and raising an ember ward.',
    accentHex: '#38bdf8',
  },
  {
    command: 'distract_enemy',
    shortLabel: 'Distract',
    title: 'Distract Enemy',
    description: 'Fermix swoops behind your locked target to pull aggro and expose a flank opening.',
    accentHex: '#f59e0b',
  },
  {
    command: 'assist_objective',
    shortLabel: 'Assist Obj',
    title: 'Assist Objective',
    description: 'Fermix surges toward the active mechanism, siege beacon, or raid seal to speed completion.',
    accentHex: '#2dd4bf',
  },
  {
    command: 'hold_aerial',
    shortLabel: 'Hold Air',
    title: 'Hold Aerial Position',
    description: 'Fermix hovers overhead in overwatch, peppering priority threats with suppressing fire.',
    accentHex: '#c084fc',
  },
  {
    command: 'return',
    shortLabel: 'Return',
    title: 'Return to Player',
    description: 'Instantly recalls Fermix to your side for close-range guard or rapid mounting.',
    accentHex: '#94a3b8',
  },
  {
    command: 'coop_strike',
    shortLabel: 'Co-op Strike',
    title: 'Execute Co-op Strike',
    description: 'Triggers a devastating synchronized Twin-Flame slam with Jacky’s weapon.',
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 7. THE ETERNAL ARENA — 8 Championship Formats & 5-Division Ladder
// ----------------------------------------------------------------------------

export interface EternalArenaFormatDef {
  id: EternalArenaFormatId;
  title: string;
  subtitle: string;
  categoryLabel: string;
  waves: number;
  parTimeSec: number;
  optionalGoalLabel: string;
  description: string;
  rewardXp: number;
  rewardGold: number;
  rewardRatingBase: number;
  accentHex: string;
}

export const ETERNAL_ARENA_FORMATS: EternalArenaFormatDef[] = [
  {
    id: 'arena_survival',
    title: 'I · Sovereign Survival Waves',
    subtitle: 'Escalating Multi-Class Endurance',
    categoryLabel: 'Survival',
    waves: 4,
    parTimeSec: 120,
    optionalGoalLabel: 'Clear all 4 waves with 70%+ Damage Avoided',
    description: 'Weather four escalating waves of coordinated knights, shield-bearers, and elite flankers inside the Eternal Arena.',
    rewardXp: 520,
    rewardGold: 420,
    rewardRatingBase: 75,
    accentHex: '#f5b942',
  },
  {
    id: 'arena_elite_duel',
    title: 'II · Grandmaster Elite Duel',
    subtitle: 'One-on-One Adaptive Champion Bout',
    categoryLabel: 'Elite Duel',
    waves: 1,
    parTimeSec: 65,
    optionalGoalLabel: 'Land 3+ Perfect Parries during the duel',
    description: 'Face an adaptive Arena Champion who reads repeated combos and tests your riposte and spacing discipline.',
    rewardXp: 480,
    rewardGold: 390,
    rewardRatingBase: 85,
    accentHex: '#38bdf8',
  },
  {
    id: 'arena_boss_exam',
    title: 'III · Boss Technique Examination',
    subtitle: 'Telegraph Reading & Weakness Exploitation',
    categoryLabel: 'Boss Exam',
    waves: 2,
    parTimeSec: 110,
    optionalGoalLabel: 'Defeat the Echo Boss without using a Health Potion',
    description: 'Confront an empowered Echo Guardian designed to reward clean dodge-counters, spell interrupts, and stance breaks.',
    rewardXp: 620,
    rewardGold: 500,
    rewardRatingBase: 105,
    accentHex: '#ef4444',
  },
  {
    id: 'arena_timed_objective',
    title: 'IV · Sundial Blitz Objectives',
    subtitle: 'High-Tempo Precision & Route Mastery',
    categoryLabel: 'Timed Blitz',
    waves: 3,
    parTimeSec: 75,
    optionalGoalLabel: 'Finish with at least 20 seconds remaining under par',
    description: 'Defeat priority commanders rapidly while activating arena resonance plinths against a crisp championship clock.',
    rewardXp: 510,
    rewardGold: 410,
    rewardRatingBase: 80,
    accentHex: '#fbbf24',
  },
  {
    id: 'arena_defense_guard',
    title: 'V · Banner Bastion Protection',
    subtitle: 'Defensive Positioning & Crowd Control',
    categoryLabel: 'Defense',
    waves: 3,
    parTimeSec: 105,
    optionalGoalLabel: 'Keep the Royal Arena Banner above 80% integrity',
    description: 'Hold the center ring against encroaching waves attempting to topple the Five Kingdoms championship banner.',
    rewardXp: 540,
    rewardGold: 435,
    rewardRatingBase: 85,
    accentHex: '#2dd4bf',
  },
  {
    id: 'arena_style_tourney',
    title: 'VI · Four Styles Tournament',
    subtitle: 'Combo Variety & Fighting Style Mastery',
    categoryLabel: 'Style Tourney',
    waves: 3,
    parTimeSec: 100,
    optionalGoalLabel: 'Achieve 80%+ Combo Variety & trigger a Signature Move',
    description: 'Showcase your equipped Fighting Style across three judged rounds rewarding fluid transitions and zero repetitive spam.',
    rewardXp: 560,
    rewardGold: 450,
    rewardRatingBase: 90,
    accentHex: '#c084fc',
  },
  {
    id: 'arena_dragon_assist',
    title: 'VII · Twin-Flame Dragon Invitational',
    subtitle: 'Fermix Tactical Commands & Aerial Synergy',
    categoryLabel: 'Dragon Assist',
    waves: 3,
    parTimeSec: 95,
    optionalGoalLabel: 'Execute 2+ Fermix Tactical Commands or Co-op Strikes',
    description: 'Pair your blade with Fermix’s six tactical commands against heavy siege-armored champions.',
    rewardXp: 590,
    rewardGold: 475,
    rewardRatingBase: 95,
    accentHex: '#f97316',
  },
  {
    id: 'arena_random_tactical',
    title: 'VIII · Sovereign Randomized Encounter',
    subtitle: 'Unpredictable Enemy Mix & Dynamic Tactical Rules',
    categoryLabel: 'Randomized',
    waves: 3,
    parTimeSec: 105,
    optionalGoalLabel: 'Win with 75%+ Attack Accuracy on Master or Legendary',
    description: 'Every launch shuffles enemy archetypes, tactical modifiers, and arena opportunities for endless single-player replayability.',
    rewardXp: 640,
    rewardGold: 520,
    rewardRatingBase: 110,
    accentHex: '#fde047',
  },
];

export interface ArenaDivisionDef {
  id: ArenaDivisionId;
  name: string;
  minRating: number;
  rewardTitle: string;
  rewardGold: number;
  rewardCosmeticId?: string;
  rewardAuraId?: ImprintVisualStyleId;
  accentHex: string;
}

export const ARENA_DIVISIONS: ArenaDivisionDef[] = [
  { id: 'initiate', name: 'Initiate Contender', minRating: 1000, rewardTitle: 'Arena Contender', rewardGold: 200, accentHex: '#94a3b8' },
  { id: 'vanguard', name: 'Vanguard Duelist', minRating: 1180, rewardTitle: 'Vanguard of the Ring', rewardGold: 380, accentHex: '#38bdf8' },
  { id: 'grandmaster', name: 'Grandmaster Tactician', minRating: 1400, rewardTitle: 'Arena Grandmaster', rewardGold: 560, rewardAuraId: 'aura_ancient_constellation', accentHex: '#2dd4bf' },
  { id: 'sovereign', name: 'Sovereign Champion', minRating: 1680, rewardTitle: 'Sovereign of the Eternal Arena', rewardGold: 780, rewardCosmeticId: 'outfit_arena_sovereign', accentHex: '#c084fc' },
  { id: 'eternal_crown', name: 'Eternal Crown Legend', minRating: 2000, rewardTitle: 'Eternal Crown Champion', rewardGold: 1100, rewardAuraId: 'aura_sovereign_crown', accentHex: '#f5b942' },
];

export function computeArenaDivision(rating: number): ArenaDivisionId {
  let current: ArenaDivisionId = 'initiate';
  for (const d of ARENA_DIVISIONS) {
    if (rating >= d.minRating) current = d.id;
  }
  return current;
}

// ----------------------------------------------------------------------------
// 8. RELIC CODEX EXPANSION — 10 Ancient History 3D Artifacts & 4 New Sets
// ----------------------------------------------------------------------------

export const ANCIENT_RELIC_CODEX_ARTIFACTS: RelicCodexArtifactDef[] = [
  // Ancient Rulers Set (3)
  {
    id: 'relic_xv_solari_crown',
    name: 'Fragment of the First Solari Crown',
    kingdom: 'aurevian',
    setId: 'set_xv_ancient_rulers',
    shapeKind: 'crown_fragment',
    primaryHex: 0xf5b942,
    accentHex: 0xfef08a,
    discoverySource: 'Sunken Terrace of the Solari Crown or Crown Trial of Aurevian',
    worldPos: { x: 86, z: 149 },
    inscription: '“Five arches joined in open gold—none raised above the others.”',
    clueText: 'Its curved sun-crest slots cleanly into the Solari council plinth.',
    loreText: 'Cast during the First Dynasty not as a war-helm, but as a ceremonial diadem worn only during peace assemblies.',
    restorationActivityLabel: 'Match Crown-Arch Symbols & Re-Gild Filigree',
    restorationPrompt: 'Which structural detail proves the Solari Crown was meant to be shared?',
    restorationCorrectChoice: 1,
    restorationChoices: ['Iron war-spikes along the brow', 'Five equal flame-arches of identical height', 'A locked single-key clasp'],
    accentCss: '#f5b942',
  },
  {
    id: 'relic_xv_royal_seal',
    name: 'Ironcrown Sovereign Treaty Seal',
    kingdom: 'thornhelm',
    setId: 'set_xv_ancient_rulers',
    shapeKind: 'royal_seal',
    primaryHex: 0x38bdf8,
    accentHex: 0xe0f2fe,
    discoverySource: 'Granite Halls of the Ironcrown Kings or Crownfall Ch. IV',
    worldPos: { x: -115, z: -179 },
    inscription: '“Giant hand and human palm pressed in one enduring frost-stone.”',
    clueText: 'Twin concentric grooves line the rim for stamping mountain grain treaties.',
    loreText: 'Authenticated every winter convoy that crossed Thornhelm’s highland viaducts during the Age of the First Anvil.',
    restorationActivityLabel: 'Align Concentric Treaty Grooves',
    restorationPrompt: 'What two emblems interlock at the heart of the Ironcrown Seal?',
    restorationCorrectChoice: 0,
    restorationChoices: ['A Giant Hammer and a Hearth Flame', 'Two Crossed Siege Axes', 'A Lone Frozen Crown'],
    accentCss: '#38bdf8',
  },
  {
    id: 'relic_xv_sovereign_orb',
    name: 'Orb of the Five Shared Hearths',
    kingdom: 'drakemoor',
    setId: 'set_xv_ancient_rulers',
    shapeKind: 'sovereign_orb',
    primaryHex: 0xf97316,
    accentHex: 0xffedd5,
    discoverySource: 'Ash-Spire Acropolis or Crownfall Chapter V',
    worldPos: { x: 169, z: -147 },
    inscription: '“Turn the sphere; every kingdom stands at the center in its season.”',
    clueText: 'Five brass meridian bands glide smoothly once freed of volcanic ash.',
    loreText: 'An astronomical council sphere reminding rulers that stewardship rotated fairly among all five lands.',
    restorationActivityLabel: 'Balance the Five Meridian Rings',
    restorationPrompt: 'How did the Ancient Conclave decide where the annual peace council convened?',
    restorationCorrectChoice: 2,
    restorationChoices: ['Always in the largest fortress', 'By trial of combat alone', 'Rotating equally across all five kingdoms'],
    accentCss: '#f97316',
  },
  // Elder Dragons Set (2)
  {
    id: 'relic_xv_dragon_crest',
    name: 'First-Conclave Black-Flame Crest',
    kingdom: 'drakemoor',
    setId: 'set_xv_elder_dragons',
    shapeKind: 'dragon_crest',
    primaryHex: 0xea580c,
    accentHex: 0xfdba74,
    discoverySource: 'Fermix Sanctuary Memory V or Ash-Spire Acropolis',
    worldPos: { x: 154, z: -137 },
    inscription: '“Wings raised to shelter, never to cast a shadow of fear.”',
    clueText: 'Warm to the touch whenever Fermix is nearby.',
    loreText: 'Presented by the First Conclave to honor the Elder Dragon lineage that guarded Briar Glen and the Five Flames.',
    restorationActivityLabel: 'Harmonize Obsidian Scale Inlays',
    restorationPrompt: 'What quality defined the Black-Flame Guardian lineage in Conclave scripture?',
    restorationCorrectChoice: 1,
    restorationChoices: ['Unchecked fury in battle', 'Choosing whom to shelter with fire', 'Hoarding ancient gold'],
    accentCss: '#f97316',
  },
  {
    id: 'relic_xv_ember_urn',
    name: 'Ceremonial Ember-Watch Urn',
    kingdom: 'drakemoor',
    setId: 'set_xv_elder_dragons',
    shapeKind: 'ember_urn',
    primaryHex: 0xd97706,
    accentHex: 0xfef3c7,
    discoverySource: 'Crown Trial of Drakemoor or Sanctuary Roosts',
    worldPos: { x: 166, z: -144 },
    inscription: '“One spark carried from peak to valley outlasts any storm.”',
    clueText: 'Ventilation slits shaped like soaring dragon wings ring its obsidian lid.',
    loreText: 'Used by ancient dragon-riders to carry hearth-fire safely from Drakemoor’s peaks to storm-struck villages.',
    restorationActivityLabel: 'Clear Ash Vents & Restore Brazier Lid',
    restorationPrompt: 'Why were dragon-wing slits carved along the Ember-Watch Urn’s rim?',
    restorationCorrectChoice: 0,
    restorationChoices: ['To keep the hearth-ember breathing steadily during high flight', 'To pour molten lead', 'To seal out all oxygen'],
    accentCss: '#fb923c',
  },
  // Royal Lineages Set (3)
  {
    id: 'relic_xv_royal_charter',
    name: 'Illuminated Charter of Queen Aurelia',
    kingdom: 'aurevian',
    setId: 'set_xv_royal_lineages',
    shapeKind: 'star_chronicle',
    primaryHex: 0xeab308,
    accentHex: 0xfef9c3,
    discoverySource: 'Crownfall Chapter I or Solari Terrace Archive',
    worldPos: { x: 83, z: 147 },
    inscription: '“Let title follow service, and memory preserve humility.”',
    clueText: 'Gold-leaf margin illustrations show farmers, knights, and drakes dining together.',
    loreText: 'The oldest surviving genealogical roll tracing how Eldoria’s five founding houses grew out of community elders.',
    restorationActivityLabel: 'Unroll Scroll Spindles & Match Royal Crests',
    restorationPrompt: 'What emblem sits beside Queen Aurelia’s signature on the First Charter?',
    restorationCorrectChoice: 1,
    restorationChoices: ['A Broken Shield', 'An Open Olive-Flame', 'A Closed Iron Gate'],
    accentCss: '#f5b942',
  },
  {
    id: 'relic_xv_silver_lyre',
    name: 'Silverwood Lyre of the Concord',
    kingdom: 'silverwyn',
    setId: 'set_xv_royal_lineages',
    shapeKind: 'silver_lyre',
    primaryHex: 0x2dd4bf,
    accentHex: 0xccfbf1,
    discoverySource: 'Root-Vaults of Silverwyn or Crownfall Chapter II',
    worldPos: { x: -169, z: 123 },
    inscription: '“Five strings tuned apart make noise; tuned together, they heal.”',
    clueText: 'Five silver tuning pegs correspond to Eldoria’s five kingdoms.',
    loreText: 'Played at every ancient royal coronation to remind monarchs that harmony required listening to all five voices.',
    restorationActivityLabel: 'Restring & Tune the Five Silver Pegs',
    restorationPrompt: 'How many silver strings compose the Concord Lyre?',
    restorationCorrectChoice: 2,
    restorationChoices: ['Three war-chords', 'Seven solo strings', 'Five harmonic strings—one per kingdom'],
    accentCss: '#2dd4bf',
  },
  {
    id: 'relic_xv_frost_banner',
    name: 'Woven Standard of the Ironcrown Hearth',
    kingdom: 'thornhelm',
    setId: 'set_xv_royal_lineages',
    shapeKind: 'frost_banner',
    primaryHex: 0x0284c7,
    accentHex: 0xbae6fd,
    discoverySource: 'Crown Trial of Thornhelm or Crownfall Chapter IV',
    worldPos: { x: -116, z: -176 },
    inscription: '“Beneath winter’s wind, our loom weaves shelter for all.”',
    clueText: 'Blue alpine wool stitched with frost-resistant silver thread.',
    loreText: 'Hung across the Ironcrown banquet hall whenever emissaries arrived from Aurevian or Silverwyn.',
    restorationActivityLabel: 'Mend Silver-Thread Crest & Mount Finial',
    restorationPrompt: 'What motif borders the lower edge of the Ironcrown Hearth Standard?',
    restorationCorrectChoice: 0,
    restorationChoices: ['Interlocking mountain peaks and wheat sheaves', 'Barbed siege chains', 'Empty snowfields'],
    accentCss: '#38bdf8',
  },
  // Ancient Covenant Set (2)
  {
    id: 'relic_xv_obsidian_key',
    name: 'Obsidian Key of the Dusk-Keepers',
    kingdom: 'ebonreach',
    setId: 'set_xv_ancient_covenant',
    shapeKind: 'obsidian_key',
    primaryHex: 0xa855f7,
    accentHex: 0xf3e8ff,
    discoverySource: 'Sunken Court of the Dusk-Keepers or Crownfall Ch. III',
    worldPos: { x: -167, z: -139 },
    inscription: '“Some doors are locked to protect the future from yesterday’s pride.”',
    clueText: 'Cut from volcanic glass inlaid with a calm violet lantern sigil.',
    loreText: 'Sealed the ancient Vault of Ambition during the Crownfall so no lone conqueror could misuse the Five Flames.',
    restorationActivityLabel: 'Re-Set Violet Lantern Gem in Key Bow',
    restorationPrompt: 'Why did the Dusk-Keepers forge the Vault Key from obsidian glass?',
    restorationCorrectChoice: 1,
    restorationChoices: ['So it could double as a dagger', 'So forcing the lock in anger would shatter the key', 'Because iron didn’t exist'],
    accentCss: '#c084fc',
  },
  {
    id: 'relic_xv_covenant_prism',
    name: 'Five-Flames Covenant Refraction Prism',
    kingdom: 'ebonreach',
    setId: 'set_xv_ancient_covenant',
    shapeKind: 'covenant_prism',
    primaryHex: 0x9333ea,
    accentHex: 0xe9d5ff,
    discoverySource: 'Crown Trial of Ebonreach or Umbral Dynasty Vault',
    worldPos: { x: -165, z: -137 },
    inscription: '“One beam enters; five living promises emerge unbroken.”',
    clueText: 'Splits torchlight cleanly into gold, teal, violet, glacier-blue, and ember-orange.',
    loreText: 'Used during Covenant renewals to demonstrate that Eldoria’s strength comes from unity without erasing regional identity.',
    restorationActivityLabel: 'Polish Five-Facet Crystal & Align Base',
    restorationPrompt: 'What happens when pure daylight passes through the restored Covenant Prism?',
    restorationCorrectChoice: 2,
    restorationChoices: ['It vanishes into shadow', 'It burns a single crimson beam', 'It splits into the five distinct kingdom flame colors'],
    accentCss: '#c084fc',
  },
  {
    id: 'relic_xv_star_chronicle',
    name: 'Bioluminescent Star-Canopy Codex',
    kingdom: 'silverwyn',
    setId: 'set_xv_ancient_covenant',
    shapeKind: 'star_chronicle',
    primaryHex: 0x10b981,
    accentHex: 0xa7f3d0,
    discoverySource: 'Crown Trial of Silverwyn or Root-Vaults Archive',
    worldPos: { x: -170, z: 121 },
    inscription: '“Read in darkness, and the oldest stars will guide your steps.”',
    clueText: 'Pressed silverwood leaves bound in teal crystal clasps.',
    loreText: 'Records the earliest celestial alignments linking the Skyborne Ruins, Elder Dragon migrations, and the Five Flames.',
    restorationActivityLabel: 'Re-Bind Silverwood Folios & Clean Crystal Clasps',
    restorationPrompt: 'Which natural pigment keeps the Star-Canopy Codex legible in twilight?',
    restorationCorrectChoice: 0,
    restorationChoices: ['Bioluminescent Silverwyn grove sap', 'Crushed charcoal ash', 'Ordinary river clay'],
    accentCss: '#10b981',
  },
];

export const ANCIENT_RELIC_CODEX_SETS: RelicSetRewardDef[] = [
  {
    setId: 'set_xv_ancient_rulers',
    title: 'Ancient History · Ancient Rulers',
    kingdom: 'aurevian',
    artifactIds: ['relic_xv_solari_crown', 'relic_xv_royal_seal', 'relic_xv_sovereign_orb'],
    rewardCampDecorId: 'decor_xv_crown_pedestal',
    rewardCampDecorName: 'Sovereign Crown Display Pedestal',
    rewardTitle: 'Chronicler of the First Dynasties',
    rewardGold: 620,
    rewardCosmeticHint: 'Unlocks Sovereign Crown Pedestal for Hall of Memories',
    accentHex: '#f5b942',
  },
  {
    setId: 'set_xv_elder_dragons',
    title: 'Ancient History · Elder Dragons',
    kingdom: 'drakemoor',
    artifactIds: ['relic_xv_dragon_crest', 'relic_xv_ember_urn'],
    rewardCampDecorId: 'decor_xv_dragon_sanctuary_bell',
    rewardCampDecorName: 'First-Conclave Dragon Chime',
    rewardTitle: 'Voice of the Ancient Wings',
    rewardGold: 560,
    rewardCosmeticHint: 'Unlocks First-Conclave Dragon Chime for Fermix’s Sanctuary',
    accentHex: '#f97316',
  },
  {
    setId: 'set_xv_royal_lineages',
    title: 'Ancient History · Royal Lineages',
    kingdom: 'silverwyn',
    artifactIds: ['relic_xv_royal_charter', 'relic_xv_silver_lyre', 'relic_xv_frost_banner'],
    rewardCampDecorId: 'decor_xv_concord_tapestry',
    rewardCampDecorName: 'Tapestry of the Five Lineages',
    rewardTitle: 'Keeper of Forgotten Lineages',
    rewardGold: 600,
    rewardCosmeticHint: 'Unlocks Tapestry of the Five Lineages in Hall of Memories',
    accentHex: '#2dd4bf',
  },
  {
    setId: 'set_xv_ancient_covenant',
    title: 'Ancient History · Ancient Covenant',
    kingdom: 'ebonreach',
    artifactIds: ['relic_xv_obsidian_key', 'relic_xv_covenant_prism', 'relic_xv_star_chronicle'],
    rewardCampDecorId: 'decor_xv_covenant_orrery',
    rewardCampDecorName: 'Five-Flames Covenant Refraction Stand',
    rewardTitle: 'Grand Scholar of the Eternal Crown',
    rewardGold: 680,
    rewardCosmeticHint: 'Unlocks Sovereign Crown Aura & Refraction Stand',
    accentHex: '#c084fc',
  },
];

// ----------------------------------------------------------------------------
// 9. KINGDOM GOVERNANCE — 10 Regional Development Projects & Settlement Requests
// ----------------------------------------------------------------------------

export interface RegionalDevelopmentProjectDef {
  id: RegionalProjectId;
  kingdom: KingdomId;
  name: string;
  structureKind: 'road' | 'bridge' | 'watchtower' | 'plaza' | 'landmark';
  pos: Vec2;
  description: string;
  visibleWorldChange: string;
  unlockedServiceLabel: string;
  costGold: number;
  costShards: number;
  threatReduction: number;
  rewardXp: number;
  accentHex: string;
}

export const REGIONAL_DEVELOPMENT_PROJECTS: RegionalDevelopmentProjectDef[] = [
  {
    id: 'gov_aurevian_royal_road',
    kingdom: 'aurevian',
    name: 'Aurevian Golden Cobble Highway',
    structureKind: 'road',
    pos: { x: 26, z: 108 },
    description: 'Restore lantern-lined cobblestones and mile-markers linking Briar Glen to the Solari Terrace.',
    visibleWorldChange: 'Golden road lanterns & stone banner-arches rise along the Aurevian road.',
    unlockedServiceLabel: 'Traveling Apothecary refills +1 Health Potion at discount in Aurevian',
    costGold: 280,
    costShards: 1,
    threatReduction: 12,
    rewardXp: 320,
    accentHex: '#f5b942',
  },
  {
    id: 'gov_aurevian_sun_plaza',
    kingdom: 'aurevian',
    name: 'Suncrest Commemorative Plaza',
    structureKind: 'plaza',
    pos: { x: 14, z: 74 },
    description: 'Rebuild the central fountain courtyard with banners honoring the Five Kingdoms.',
    visibleWorldChange: 'Gilded marble fountain and royal pennants appear in Aurevian’s square.',
    unlockedServiceLabel: 'Royal Archivist Merchant opens rare cosmetic dyes & camp ornaments',
    costGold: 360,
    costShards: 2,
    threatReduction: 14,
    rewardXp: 380,
    accentHex: '#fbbf24',
  },
  {
    id: 'gov_silverwyn_canopy_bridge',
    kingdom: 'silverwyn',
    name: 'Silverwood Canopy Footbridge',
    structureKind: 'bridge',
    pos: { x: -96, z: 86 },
    description: 'Weave a luminous white-timber footbridge spanning Moonlit Lake’s western inlet.',
    visibleWorldChange: 'Arched silverwood bridge with glowing emerald lanterns spans the shoreline.',
    unlockedServiceLabel: 'Elven Herbalist Caravan visits Silverwyn with bonus Magic Elixirs',
    costGold: 300,
    costShards: 1,
    threatReduction: 12,
    rewardXp: 340,
    accentHex: '#2dd4bf',
  },
  {
    id: 'gov_silverwyn_archive_spire',
    kingdom: 'silverwyn',
    name: 'Verdant Scholar’s Reading Spire',
    structureKind: 'landmark',
    pos: { x: -132, z: 78 },
    description: 'Restore the damaged star-glass spire overlooking the Silverwyn sanctuary.',
    visibleWorldChange: 'Crystal-crowned white tower projects soft starlight beacons above the trees.',
    unlockedServiceLabel: 'Star-Chart Guide reveals nearby Ancient Inscriptions & Relic clues',
    costGold: 380,
    costShards: 2,
    threatReduction: 14,
    rewardXp: 400,
    accentHex: '#10b981',
  },
  {
    id: 'gov_ebonreach_lantern_watch',
    kingdom: 'ebonreach',
    name: 'Dusk-Keeper Lantern Watchtower',
    structureKind: 'watchtower',
    pos: { x: -118, z: -84 },
    description: 'Raise a tall stone beacon tower with twin violet fog-piercing braziers.',
    visibleWorldChange: 'Illuminated basalt watchtower clears marsh gloom along the northern causeway.',
    unlockedServiceLabel: 'Marsh Scout Patrol cuts Ebonreach regional threat buildup in half',
    costGold: 320,
    costShards: 1,
    threatReduction: 15,
    rewardXp: 360,
    accentHex: '#c084fc',
  },
  {
    id: 'gov_ebonreach_harbor_gate',
    kingdom: 'ebonreach',
    name: 'Twilight Refuge Harbor Plaza',
    structureKind: 'plaza',
    pos: { x: -134, z: -56 },
    description: 'Repair the stone landing piers and erect welcoming twilight lantern arches.',
    visibleWorldChange: 'Twin amethyst lantern-gates and market stalls brighten Ebonreach’s sanctuary.',
    unlockedServiceLabel: 'Twilight Reliquary Trader stocks rare Aether Shards & Stamina Tonics',
    costGold: 390,
    costShards: 2,
    threatReduction: 15,
    rewardXp: 410,
    accentHex: '#a855f7',
  },
  {
    id: 'gov_thornhelm_frost_viaduct',
    kingdom: 'thornhelm',
    name: 'Ironcrown Highland Viaduct Bridge',
    structureKind: 'bridge',
    pos: { x: -56, z: -128 },
    description: 'Reinforce the snow-swept mountain span with giant-carved granite arches.',
    visibleWorldChange: 'Monumental stone viaduct with warm alpine braziers links Thornhelm’s peaks.',
    unlockedServiceLabel: 'Giant-Clan Smith Caravan offers bonus Eternal Forging supply discounts',
    costGold: 340,
    costShards: 2,
    threatReduction: 14,
    rewardXp: 370,
    accentHex: '#38bdf8',
  },
  {
    id: 'gov_thornhelm_hall_beacon',
    kingdom: 'thornhelm',
    name: 'Aurora Signal Watchtower',
    structureKind: 'watchtower',
    pos: { x: -84, z: -154 },
    description: 'Restore the northernmost signal spire so winter caravans never lose their way.',
    visibleWorldChange: 'Frost-granite watchtower radiates a tall blue aurora beacon visible for miles.',
    unlockedServiceLabel: 'Northern Wayfinder Beacon boosts Dragon Bond & gliding stamina recovery',
    costGold: 410,
    costShards: 2,
    threatReduction: 16,
    rewardXp: 430,
    accentHex: '#60a5fa',
  },
  {
    id: 'gov_drakemoor_ember_causeway',
    kingdom: 'drakemoor',
    name: 'Obsidian Ember-Arch Causeway',
    structureKind: 'road',
    pos: { x: 118, z: -92 },
    description: 'Pave a heat-shielded volcanic road with glowing amber guide-pillars.',
    visibleWorldChange: 'Polished basalt arches and warm flame pillars line Drakemoor’s main ridge.',
    unlockedServiceLabel: 'Caldera Master-Forger stocks Dragonsteel & Ember Cores',
    costGold: 360,
    costShards: 2,
    threatReduction: 15,
    rewardXp: 390,
    accentHex: '#f97316',
  },
  {
    id: 'gov_drakemoor_dragon_forum',
    kingdom: 'drakemoor',
    name: 'Forum of the Eternal Covenant',
    structureKind: 'landmark',
    pos: { x: 138, z: -114 },
    description: 'Construct an open amphitheater where mortals and Elder Dragons gather in peace.',
    visibleWorldChange: 'Five-colored flame obelisks encircle a grand volcanic terrace.',
    unlockedServiceLabel: 'Elder Dragon Envoys bestow +20% Dragon Bond XP from all trials',
    costGold: 450,
    costShards: 3,
    threatReduction: 18,
    rewardXp: 480,
    accentHex: '#fb923c',
  },
];

export interface SettlementRequestXVDef {
  id: string;
  kingdom: KingdomId;
  requesterName: string;
  title: string;
  summary: string;
  requirementLabel: string;
  checkReady: (p: PlayerProgress) => boolean;
  rewardGold: number;
  rewardXp: number;
  threatReduction: number;
  accentHex: string;
}

export const SETTLEMENT_REQUESTS_XV: SettlementRequestXVDef[] = [
  {
    id: 'sreq_aurevian_lanterns',
    kingdom: 'aurevian',
    requesterName: 'Elder Rowan of Briar Glen',
    title: 'Light the Solari Way-Stones',
    summary: 'Complete an Aurevian Regional Development project or clear the Aurevian Caravan Siege to reassure southern farmers.',
    requirementLabel: 'Build 1 Aurevian Project OR clear Aurevian Siege',
    checkReady: (p) =>
      (p.completedRegionalProjects ?? []).some((id) => id.includes('aurevian')) ||
      (p.siegeOperationRecords?.siege_aurevian_caravan?.clears ?? 0) > 0,
    rewardGold: 260,
    rewardXp: 280,
    threatReduction: 10,
    accentHex: '#f5b942',
  },
  {
    id: 'sreq_silverwyn_archive',
    kingdom: 'silverwyn',
    requesterName: 'Archivist Liriel',
    title: 'Catalog the Verdant Root-Vaults',
    summary: 'Read 1+ Ancient Inscription or build a Silverwyn regional structure to preserve canopy history.',
    requirementLabel: 'Read 1 Ancient Inscription OR build 1 Silverwyn Project',
    checkReady: (p) =>
      (p.readAncientInscriptions ?? []).length >= 1 ||
      (p.completedRegionalProjects ?? []).some((id) => id.includes('silverwyn')),
    rewardGold: 270,
    rewardXp: 290,
    threatReduction: 10,
    accentHex: '#2dd4bf',
  },
  {
    id: 'sreq_ebonreach_watch',
    kingdom: 'ebonreach',
    requesterName: 'Warden Maren of Ebonreach',
    title: 'Secure the Marsh Watch-Lights',
    summary: 'Build an Ebonreach Watchtower/Plaza or repel the Corrupted Fortress Incursion.',
    requirementLabel: 'Build 1 Ebonreach Project OR clear Ebonreach Fortress Siege',
    checkReady: (p) =>
      (p.completedRegionalProjects ?? []).some((id) => id.includes('ebonreach')) ||
      (p.siegeOperationRecords?.siege_ebonreach_fortress?.clears ?? 0) > 0,
    rewardGold: 290,
    rewardXp: 310,
    threatReduction: 12,
    accentHex: '#c084fc',
  },
  {
    id: 'sreq_thornhelm_convoy',
    kingdom: 'thornhelm',
    requesterName: 'Steward Borin of Thornhelm',
    title: 'Reopen the Winter Grain Pass',
    summary: 'Build a Thornhelm Viaduct/Beacon or rescue the Highland Royal Convoy.',
    requirementLabel: 'Build 1 Thornhelm Project OR clear Thornhelm Convoy Siege',
    checkReady: (p) =>
      (p.completedRegionalProjects ?? []).some((id) => id.includes('thornhelm')) ||
      (p.siegeOperationRecords?.siege_thornhelm_convoy?.clears ?? 0) > 0,
    rewardGold: 300,
    rewardXp: 320,
    threatReduction: 12,
    accentHex: '#38bdf8',
  },
  {
    id: 'sreq_drakemoor_forum',
    kingdom: 'drakemoor',
    requesterName: 'Forgemaster Kaelen',
    title: 'Unite the Caldera Envoys',
    summary: 'Build a Drakemoor Development Project or witness any Fermix Ancient Memory Sanctuary.',
    requirementLabel: 'Build 1 Drakemoor Project OR discover 1 Fermix Ancient Memory',
    checkReady: (p) =>
      (p.completedRegionalProjects ?? []).some((id) => id.includes('drakemoor')) ||
      (p.discoveredFermixMemories ?? []).length >= 1,
    rewardGold: 330,
    rewardXp: 350,
    threatReduction: 14,
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 10. HALL OF MEMORIES MILESTONES & LEGENDARY STYLE COLLECTIONS
// ----------------------------------------------------------------------------

export interface HallMilestonePlaqueDef {
  id: string;
  title: string;
  era: string;
  description: string;
  isUnlocked: (p: PlayerProgress) => boolean;
  accentHex: string;
}

export const HALL_OF_MEMORIES_MILESTONES: HallMilestonePlaqueDef[] = [
  {
    id: 'milestone_briar_awakening',
    title: 'Departure from Briar Glen',
    era: 'Original Campaign',
    description: 'The morning Jacky first answered Fermix’s call and stepped onto the roads of Eldoria.',
    isUnlocked: () => true,
    accentHex: '#f5b942',
  },
  {
    id: 'milestone_five_flames',
    title: 'Awakening of the Five Flames',
    era: 'Original Campaign',
    description: 'All five kingdoms rekindled in courage, harmony, truth, endurance, and promise.',
    isUnlocked: (p) => p.awakenedFlames.length >= 3 || p.completedChapters.length >= 12,
    accentHex: '#fb923c',
  },
  {
    id: 'milestone_covenant_peace',
    title: 'Dawn of the Restored Covenant',
    era: 'Campaign Finale',
    description: 'Honors the enduring sacrifices and hard-won peace that concluded Eldoria’s great war.',
    isUnlocked: (p) => p.endingChoice !== null || p.defeatedBosses.includes('boss_vaelthar'),
    accentHex: '#fde047',
  },
  {
    id: 'milestone_elder_raids',
    title: 'Vanquisher of Elder Threats',
    era: 'Age of Infinite Legends',
    description: 'Commemorates victory in the Legendary World Raids defending Eldoria’s ancient seals.',
    isUnlocked: (p) => Object.values(p.worldRaidRecords ?? {}).some((r) => r.clears > 0),
    accentHex: '#ef4444',
  },
  {
    id: 'milestone_crownfall_truth',
    title: 'Truth of the Eternal Crown',
    era: 'The Eternal Crown',
    description: 'Uncovered the forgotten history of the five ancient civilizations in the Crownfall Chronicles.',
    isUnlocked: (p) => (p.crownfallChaptersCompleted ?? []).length >= 2,
    accentHex: '#2dd4bf',
  },
  {
    id: 'milestone_crown_trials',
    title: 'Laurel of the Royal Examinations',
    era: 'The Eternal Crown',
    description: 'Earned distinction in the legendary Crown Trials of the Five Kingdoms.',
    isUnlocked: (p) => Object.keys(p.crownTrialRecords ?? {}).length >= 1,
    accentHex: '#c084fc',
  },
  {
    id: 'milestone_fermix_sanctuary',
    title: 'Fermix’s Ancient Chronicle',
    era: 'Dragon Legacy',
    description: 'Walked through Fermix’s ancient sanctuary memories across the sky-roosts of Eldoria.',
    isUnlocked: (p) => (p.discoveredFermixMemories ?? []).length >= 2,
    accentHex: '#f97316',
  },
  {
    id: 'milestone_eternal_arena',
    title: 'Sovereign of the Eternal Arena',
    era: 'Championship Ladder',
    description: 'Proved mastery across the Eternal Arena’s tactical combat formats.',
    isUnlocked: (p) => (p.eternalArenaLadder?.totalWins ?? 0) >= 2,
    accentHex: '#38bdf8',
  },
];

export interface LegendaryStyleCollectionDef {
  id: string;
  styleId: FightingStyleId;
  name: string;
  themeLabel: string;
  outfitId: string;
  bladeId: string;
  auraId: ImprintVisualStyleId;
  cloakColor: string;
  requirementLabel: string;
  checkUnlocked: (p: PlayerProgress) => boolean;
  setBonusNote: string;
  accentHex: string;
}

export const LEGENDARY_STYLE_COLLECTIONS: LegendaryStyleCollectionDef[] = [
  {
    id: 'stylecol_swift_zephyr',
    styleId: 'swift_blade',
    name: 'Tempest Sovereign Regalia',
    themeLabel: 'Swift Blade Collection',
    outfitId: 'outfit_solari_archivist',
    bladeId: 'blade_default',
    auraId: 'aura_ancient_constellation',
    cloakColor: '#0ea5e9',
    requirementLabel: 'Clear 1 Crown Trial OR reach Swift Blade Rank 2',
    checkUnlocked: (p) =>
      Object.keys(p.crownTrialRecords ?? {}).length >= 1 ||
      (p.fightingStyleRanks?.swift_blade ?? 1) >= 2,
    setBonusNote: 'Pure cosmetic identity set — grants Constellation blade shimmer & Sovereign Zephyr title.',
    accentHex: '#38bdf8',
  },
  {
    id: 'stylecol_heavy_ironcrown',
    styleId: 'heavy_vanguard',
    name: 'Ironcrown Bastion Panoply',
    themeLabel: 'Heavy Vanguard Collection',
    outfitId: 'outfit_arena_sovereign',
    bladeId: 'blade_eternal_sovereign',
    auraId: 'aura_sovereign_crown',
    cloakColor: '#b45309',
    requirementLabel: 'Complete 1 Regional Project OR 1 Eternal Arena Win',
    checkUnlocked: (p) =>
      (p.completedRegionalProjects ?? []).length >= 1 ||
      (p.eternalArenaLadder?.totalWins ?? 0) >= 1,
    setBonusNote: 'Pure cosmetic identity set — gilded Ironcrown mantle with golden Sovereign aura.',
    accentHex: '#f59e0b',
  },
  {
    id: 'stylecol_arcane_concord',
    styleId: 'arcane_warrior',
    name: 'Verdant Concord Vestments',
    themeLabel: 'Arcane Warrior Collection',
    outfitId: 'outfit_crown_sovereign',
    bladeId: 'blade_default',
    auraId: 'aura_covenant_eclipse',
    cloakColor: '#0f766e',
    requirementLabel: 'Restore 2+ Relic Codex entries OR complete Crownfall Chapter I',
    checkUnlocked: (p) =>
      Object.values(p.relicCodex ?? {}).filter((r) => r.restored).length >= 2 ||
      (p.crownfallChaptersCompleted ?? []).length >= 1,
    setBonusNote: 'Pure cosmetic identity set — luminous starlight weave & Covenant Eclipse halo.',
    accentHex: '#2dd4bf',
  },
  {
    id: 'stylecol_dragon_conclave',
    styleId: 'dragon_guardian',
    name: 'First-Conclave Dragonlord Mantle',
    themeLabel: 'Dragon Guardian Collection',
    outfitId: 'outfit_crown_sovereign',
    bladeId: 'blade_eternal_sovereign',
    auraId: 'aura_sovereign_crown',
    cloakColor: '#9a3412',
    requirementLabel: 'Discover 1+ Fermix Ancient Memory OR clear 1 Siege Operation',
    checkUnlocked: (p) =>
      (p.discoveredFermixMemories ?? []).length >= 1 ||
      Object.values(p.siegeOperationRecords ?? {}).some((r) => r.clears > 0),
    setBonusNote: 'Pure cosmetic identity set — ember-trimmed Conclave armor matching Fermix’s ancient crest.',
    accentHex: '#f97316',
  },
];

// ----------------------------------------------------------------------------
// 11. PHOTO STUDIO — Cinematic Scene Templates & Framing Guides
// ----------------------------------------------------------------------------

export interface PhotoSceneTemplateDef {
  id: PhotoSceneTemplateId;
  name: string;
  subtitle: string;
  pose: PhotoPoseId;
  filter: PhotoFilterId;
  lighting: PhotoLightingPresetId;
  atmosphere: PhotoAtmosphereId;
  cameraPath: PhotoCameraPathId;
  framingGuide: PhotoFramingGuideId;
  fov: number;
  accentHex: string;
}

export const PHOTO_SCENE_TEMPLATES: PhotoSceneTemplateDef[] = [
  {
    id: 'ancient_throne',
    name: 'Ancient Throne Discovery',
    subtitle: 'Golden ruins, low heroic angle & sunlit dust motes',
    pose: 'crown_salute',
    filter: 'covenant_gold',
    lighting: 'ancient_vault',
    atmosphere: 'golden_dust',
    cameraPath: 'crown_pan',
    framingGuide: 'golden',
    fov: 48,
    accentHex: '#f5b942',
  },
  {
    id: 'siege_vanguard',
    name: 'Kingdoms Under Siege',
    subtitle: 'Dramatic combat silhouette with drifting battle embers',
    pose: 'blade_ready',
    filter: 'dramatic',
    lighting: 'amber_dusk',
    atmosphere: 'embers',
    cameraPath: 'hero_dolly',
    framingGuide: 'letterbox',
    fov: 44,
    accentHex: '#ef4444',
  },
  {
    id: 'dragon_sanctuary',
    name: 'Fermix Sanctuary Bond',
    subtitle: 'Intimate royal twilight portrait with starfall particles',
    pose: 'dragon_guardian_stance',
    filter: 'five_flames',
    lighting: 'royal_twilight',
    atmosphere: 'starfall',
    cameraPath: 'orbit_slow',
    framingGuide: 'thirds',
    fov: 52,
    accentHex: '#f97316',
  },
  {
    id: 'festival_lanterns',
    name: 'Grand Kingdom Festival',
    subtitle: 'Warm celebratory glow framed for souvenir portraits',
    pose: 'victory_stance',
    filter: 'golden_hour',
    lighting: 'dawn_gold',
    atmosphere: 'aether_sparks',
    cameraPath: 'none',
    framingGuide: 'thirds',
    fov: 55,
    accentHex: '#fbbf24',
  },
  {
    id: 'arena_championship',
    name: 'Eternal Arena Champion',
    subtitle: 'Focused spotlight framing for tournament victory shots',
    pose: 'arena_champion',
    filter: 'volcanic_hdr',
    lighting: 'arena_spotlight',
    atmosphere: 'embers',
    cameraPath: 'epic_pullback',
    framingGuide: 'letterbox',
    fov: 46,
    accentHex: '#38bdf8',
  },
  {
    id: 'haven_memories',
    name: 'Hall of Memories Reflection',
    subtitle: 'Quiet scholar framing amidst restored relics & lanterns',
    pose: 'ancient_scholar',
    filter: 'celestial_dawn',
    lighting: 'moonlit_silver',
    atmosphere: 'golden_dust',
    cameraPath: 'none',
    framingGuide: 'golden',
    fov: 50,
    accentHex: '#2dd4bf',
  },
];

// ----------------------------------------------------------------------------
// 12. EXPANSION XV COSMETICS, ACHIEVEMENTS & ETERNAL CROWN SUMMARY
// ----------------------------------------------------------------------------

export const ETERNAL_CROWN_COSMETICS: CosmeticItemDef[] = [
  {
    id: 'outfit_solari_archivist',
    name: 'Solari Royal Archivist Mantle',
    slot: 'outfit',
    description: 'Ivory-and-gold ancient scholar cloak recovered from the Sunken Solari Terrace.',
    unlockHint: 'Discover Solari Terrace or unlock via Character Wardrobe.',
    tunicColor: 0xeae2cf,
    trimColor: 0xf5b942,
    cloakHex: '#b45309',
  },
  {
    id: 'outfit_crown_sovereign',
    name: 'Sovereign Mantle of the Five Hearths',
    slot: 'outfit',
    description: 'Ceremonial tunic woven with five-kingdom trim honoring the Eternal Crown.',
    unlockHint: 'Clear any Crown Trial or unlock in Wardrobe.',
    tunicColor: 0x1e3a5f,
    trimColor: 0xf5b942,
    cloakHex: '#1e3a8a',
  },
  {
    id: 'outfit_arena_sovereign',
    name: 'Eternal Arena Champion Plate',
    slot: 'outfit',
    description: 'Burnished tournament breastplate awarded to top Eternal Arena contenders.',
    unlockHint: 'Reach Sovereign Division in the Eternal Arena or unlock in Wardrobe.',
    tunicColor: 0x312e81,
    trimColor: 0x38bdf8,
    cloakHex: '#4338ca',
  },
  {
    id: 'blade_eternal_sovereign',
    name: 'Blade Illusion · Sovereign Dawn-Edge',
    slot: 'blade_style',
    description: 'Radiant ancient filigree blade illusion forged in the style of the First Conclave.',
    unlockHint: 'Clear Crown Trial of Drakemoor or Ash-Spire Acropolis.',
    bladeColor: 0xfff3c4,
    glowColor: 0xf97316,
  },
];

export const ETERNAL_CROWN_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_xv_ancient_explorer',
    title: 'Archaeologist of the Forgotten Kingdoms',
    description: 'Discover 3+ Ancient Civilization regions or read 3+ Ancient Inscriptions.',
    category: 'exploration',
    rewardGold: 360,
    rewardCosmeticId: 'outfit_solari_archivist',
  },
  {
    id: 'ach_xv_crownfall_chronicler',
    title: 'Heir of the Crownfall Chronicles',
    description: 'Complete all 5 optional chapters of the Crownfall Chronicles.',
    category: 'story',
    rewardGold: 520,
    rewardCosmeticId: 'outfit_crown_sovereign',
  },
  {
    id: 'ach_xv_crown_trial_laurel',
    title: 'Royal Examiner of Eldoria',
    description: 'Earn a Gold or Platinum grade in any of the 5 Crown Trials.',
    category: 'trials',
    rewardGold: 460,
  },
  {
    id: 'ach_xv_siege_defender',
    title: 'Shield of the Five Kingdoms',
    description: 'Successfully repel 3+ Kingdoms Under Siege emergency operations.',
    category: 'combat',
    rewardGold: 420,
  },
  {
    id: 'ach_xv_fermix_chronicle',
    title: 'Keeper of the Ancient Guardian’s Legacy',
    description: 'Witness 3+ of Fermix’s Ancient Sanctuary Memories across Eldoria.',
    category: 'dragon',
    rewardGold: 440,
  },
  {
    id: 'ach_xv_eternal_arena_champion',
    title: 'Champion of the Eternal Arena',
    description: 'Achieve 3+ victories or reach Grandmaster Division in the Eternal Arena.',
    category: 'combat',
    rewardGold: 500,
    rewardCosmeticId: 'outfit_arena_sovereign',
  },
  {
    id: 'ach_xv_kingdom_architect',
    title: 'Architect of Reborn Kingdoms',
    description: 'Complete 4+ Kingdom Governance Regional Development projects.',
    category: 'exploration',
    rewardGold: 460,
  },
  {
    id: 'ach_xv_hall_of_memories',
    title: 'Curator of the Hall of Memories',
    description: 'Unlock the Hall of Memories and display 3+ restored relics or trophies at Haven.',
    category: 'exploration',
    rewardGold: 400,
    rewardCosmeticId: 'blade_eternal_sovereign',
  },
];

export function evaluateEternalCrownAchievements(p: PlayerProgress): string[] {
  const earned: string[] = [];
  if (
    (p.discoveredAncientRegions ?? []).length >= 3 ||
    (p.readAncientInscriptions ?? []).length >= 3
  ) {
    earned.push('ach_xv_ancient_explorer');
  }
  if ((p.crownfallChaptersCompleted ?? []).length >= 5) {
    earned.push('ach_xv_crownfall_chronicler');
  }
  if (
    Object.values(p.crownTrialRecords ?? {}).some(
      (r) => r.grade === 'gold' || r.grade === 'platinum'
    )
  ) {
    earned.push('ach_xv_crown_trial_laurel');
  }
  if (
    Object.values(p.siegeOperationRecords ?? {}).filter((r) => r.clears > 0).length >= 3
  ) {
    earned.push('ach_xv_siege_defender');
  }
  if ((p.discoveredFermixMemories ?? []).length >= 3) {
    earned.push('ach_xv_fermix_chronicle');
  }
  if (
    (p.eternalArenaLadder?.totalWins ?? 0) >= 3 ||
    (p.eternalArenaLadder?.rating ?? 1000) >= 1400
  ) {
    earned.push('ach_xv_eternal_arena_champion');
  }
  if ((p.completedRegionalProjects ?? []).length >= 4) {
    earned.push('ach_xv_kingdom_architect');
  }
  if (
    (p.campState?.unlockedUpgrades ?? []).includes('camp_hall_of_memories') &&
    (p.campState?.hallOfMemoriesRelics?.length ?? 0) +
      (p.campState?.displayedTrophies?.length ?? 0) >=
      3
  ) {
    earned.push('ach_xv_hall_of_memories');
  }
  return earned;
}

export interface EternalCrownSummary {
  ancientRegionsFound: number;
  ancientRegionsTotal: number;
  ancientPuzzlesSolved: number;
  ancientInscriptionsRead: number;
  crownfallDone: number;
  crownfallTotal: number;
  crownTrialsCleared: number;
  crownTrialsTotal: number;
  siegeOpsCleared: number;
  siegeOpsTotal: number;
  fermixMemoriesFound: number;
  fermixMemoriesTotal: number;
  arenaFormatsCleared: number;
  arenaFormatsTotal: number;
  arenaDivisionLabel: string;
  arenaRating: number;
  ancientRelicsRestored: number;
  ancientRelicsTotal: number;
  regionalProjectsBuilt: number;
  regionalProjectsTotal: number;
  styleCollectionsUnlocked: number;
  overallCompletionPct: number;
}

export function computeEternalCrownSummary(p: PlayerProgress): EternalCrownSummary {
  const ancientRegionsFound = (p.discoveredAncientRegions ?? []).length;
  const ancientRegionsTotal = ANCIENT_CIV_REGIONS.length;
  const ancientPuzzlesSolved = (p.solvedAncientPuzzles ?? []).length;
  const ancientInscriptionsRead = (p.readAncientInscriptions ?? []).length;
  const crownfallDone = (p.crownfallChaptersCompleted ?? []).length;
  const crownfallTotal = CROWNFALL_CHAPTERS.length;
  const crownTrialsCleared = Object.values(p.crownTrialRecords ?? {}).filter((r) => r.clears > 0).length;
  const crownTrialsTotal = CROWN_TRIALS.length;
  const siegeOpsCleared = Object.values(p.siegeOperationRecords ?? {}).filter((r) => r.clears > 0).length;
  const siegeOpsTotal = SIEGE_OPERATIONS.length;
  const fermixMemoriesFound = (p.discoveredFermixMemories ?? []).length;
  const fermixMemoriesTotal = FERMIX_ANCIENT_MEMORIES.length;
  const arenaFormatsCleared = Object.values(p.eternalArenaRecords ?? {}).filter((r) => r.clears > 0).length;
  const arenaFormatsTotal = ETERNAL_ARENA_FORMATS.length;
  const arenaRating = p.eternalArenaLadder?.rating ?? 1000;
  const divDef =
    ARENA_DIVISIONS.find((d) => d.id === (p.eternalArenaLadder?.division ?? 'initiate')) ??
    ARENA_DIVISIONS[0];
  const ancientRelicsTotal = ANCIENT_RELIC_CODEX_ARTIFACTS.length;
  const ancientRelicsRestored = ANCIENT_RELIC_CODEX_ARTIFACTS.filter(
    (a) => p.relicCodex?.[a.id]?.restored
  ).length;
  const regionalProjectsBuilt = (p.completedRegionalProjects ?? []).length;
  const regionalProjectsTotal = REGIONAL_DEVELOPMENT_PROJECTS.length;
  const styleCollectionsUnlocked = LEGENDARY_STYLE_COLLECTIONS.filter((c) => c.checkUnlocked(p)).length;

  const pctSum =
    ancientRegionsFound / ancientRegionsTotal +
    crownfallDone / crownfallTotal +
    crownTrialsCleared / crownTrialsTotal +
    siegeOpsCleared / siegeOpsTotal +
    fermixMemoriesFound / fermixMemoriesTotal +
    arenaFormatsCleared / arenaFormatsTotal +
    ancientRelicsRestored / ancientRelicsTotal +
    regionalProjectsBuilt / regionalProjectsTotal;

  return {
    ancientRegionsFound,
    ancientRegionsTotal,
    ancientPuzzlesSolved,
    ancientInscriptionsRead,
    crownfallDone,
    crownfallTotal,
    crownTrialsCleared,
    crownTrialsTotal,
    siegeOpsCleared,
    siegeOpsTotal,
    fermixMemoriesFound,
    fermixMemoriesTotal,
    arenaFormatsCleared,
    arenaFormatsTotal,
    arenaDivisionLabel: divDef.name,
    arenaRating,
    ancientRelicsRestored,
    ancientRelicsTotal,
    regionalProjectsBuilt,
    regionalProjectsTotal,
    styleCollectionsUnlocked,
    overallCompletionPct: Math.min(100, Math.round((pctSum / 8) * 100)),
  };
}
