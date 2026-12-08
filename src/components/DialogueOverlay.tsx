import React, { useState } from 'react';
import { ChevronRight, SkipForward, X } from 'lucide-react';
import { computeDragonBondLevel } from '../game/legendData';
import { NPCS } from '../game/storyData';
import { DialogueChoice, GameSettings, PlayerProgress } from '../game/types';
import { KINGDOMS } from '../game/worldData';

interface DialogueOverlayProps {
  npcId: string;
  progress?: PlayerProgress;
  settings?: GameSettings;
  onSelectChoice: (npcId: string, choice: DialogueChoice) => void;
  onClose: () => void;
}

function getWorldReactionLine(npcId: string, progress?: PlayerProgress): string | null {
  if (!progress) return null;
  const npc = NPCS.find((n) => n.id === npcId);
  if (!npc) return null;

  const flames = progress.awakenedFlames.length;
  const kingdomAwakened = progress.awakenedFlames.includes(npc.kingdom);
  const bond = computeDragonBondLevel(progress.dragonBondXp ?? 0);
  const trialsDone = Object.values(progress.completedTrials ?? {}).filter((t) => t.completions > 0).length;
  const warsCleared = Object.values(progress.completedWarEncounters ?? {}).filter((w) => w.completions > 0).length;
  const commandersFallen = progress.combatRecords?.commandersDefeated ?? 0;

  if (warsCleared >= 5 && npcId !== 'vaelthar_npc') {
    return `All hail the Eternal Champion of Eldoria! Every kingdom flies your dragon-banners since you shattered the five war-fronts alongside Fermix.`;
  }
  if (progress.defeatedBosses.includes('boss_vaelthar') && npcId !== 'vaelthar_npc') {
    return `Word of Vaelthar’s fall has crossed every river—the bells of ${KINGDOMS[npc.kingdom].name} ring in your honor, Jacky.`;
  }
  if (warsCleared >= 1 && (npcId === 'kael' || npcId === 'zevurika' || npcId === 'guard_aldric' || npcId === 'gorthak')) {
    return `Songs of your victory across ${warsCleared} War of Dragons battlefront${warsCleared === 1 ? '' : 's'}—and ${commandersFallen} fallen enemy commander${commandersFallen === 1 ? '' : 's'}—echo through ${KINGDOMS[npc.kingdom].name}!`;
  }
  if (npcId === 'fermix_npc' && bond.level >= 3) {
    return `Fermix dips his great horned head in deep recognition—your Dragon Bond has grown to ${bond.title} (Lv ${bond.level}).`;
  }
  if (trialsDone >= 2 && (npcId === 'guard_aldric' || npcId === 'kael')) {
    return `The garrison still talks about your victory in the Legendary Trials (${trialsDone} cleared). Few warriors could stand against those guardians.`;
  }
  if (kingdomAwakened) {
    return `Since you rekindled ${KINGDOMS[npc.kingdom].flameName}, the people of ${KINGDOMS[npc.kingdom].name} walk without fear—lanterns burn bright across the settlements.`;
  }
  if (flames >= 2) {
    return `Travelers say ${flames} of the Five Ancient Flames now shine across Eldoria. Hope is stirring again.`;
  }
  return null;
}

export const DialogueOverlay: React.FC<DialogueOverlayProps> = ({
  npcId,
  progress,
  settings,
  onSelectChoice,
  onClose,
}) => {
  const npc = NPCS.find((n) => n.id === npcId);
  const [replyText, setReplyText] = useState<string | null>(null);
  const [pendingEnding, setPendingEnding] = useState<'covenant_restored' | 'last_flame_sacrifice' | null>(null);

  if (!npc) return null;
  const node = npc.dialogue[0];
  const worldReaction = getWorldReactionLine(npcId, progress);

  const subSize = settings?.subtitleSize ?? (settings?.textSize === 'large' ? 'large' : 'normal');
  const subBg = settings?.subtitleBg ?? 'solid';
  const showSpeakerNames = settings?.showSpeakerNames ?? true;
  const subOpacity =
    typeof settings?.subtitleBgOpacity === 'number'
      ? settings.subtitleBgOpacity
      : subBg === 'none'
      ? 0.7
      : subBg === 'translucent'
      ? 0.88
      : 0.98;

  const textSizeClass =
    subSize === 'large' ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]';

  const handleChoice = (choice: DialogueChoice) => {
    if (choice.openShop) {
      onSelectChoice(npcId, choice);
      return;
    }
    setReplyText(choice.responseText);
    if (choice.triggerEnding) {
      setPendingEnding(choice.triggerEnding);
    }
    onSelectChoice(npcId, choice);
  };

  return (
    <div className="fixed inset-0 z-30 flex flex-col justify-end p-4 sm:p-8 bg-black/45">
      <div
        style={{ backgroundColor: `rgba(14, 17, 25, ${subOpacity})` }}
        className="max-w-3xl w-full mx-auto rounded-md border border-[#D4A359]/40 p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
          {showSpeakerNames ? (
            <div>
              <h2 className="font-display text-xl font-bold text-[#F5EFE2]">
                {node.speaker}
              </h2>
              <p className="text-xs text-[#D4A359] mt-0.5">{node.speakerTitle}</p>
            </div>
          ) : (
            <div className="text-xs text-[#9E9785]">Dialogue</div>
          )}
          <button
            onClick={onClose}
            aria-label="Close dialogue"
            className="p-1.5 rounded text-[#A8A18F] hover:text-[#F5EFE2] hover:bg-white/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!replyText && worldReaction && (
          <p className="mt-3 px-3.5 py-2 rounded bg-[#161B28] border border-[#D4A359]/25 text-xs sm:text-sm text-[#F5D69B] italic leading-relaxed">
            “{worldReaction}”
          </p>
        )}

        <p className={`mt-4 ${textSizeClass} text-[#E6E0D3] leading-relaxed`}>
          {replyText ?? node.text}
        </p>

        <div className="mt-5 flex flex-col gap-2">
          {!replyText && node.choices ? (
            node.choices.map((ch, idx) => (
              <button
                key={idx}
                onClick={() => handleChoice(ch)}
                className="w-full text-left px-4 py-3 rounded bg-[#161B27] hover:bg-[#22293A] border border-white/10 hover:border-[#D4A359]/50 text-sm text-[#F4EFE4] flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <span>{ch.label}</span>
                <ChevronRight className="w-4 h-4 text-[#D4A359] shrink-0" />
              </button>
            ))
          ) : (
            <div className="flex justify-end">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {pendingEnding ? 'Witness the Last Flame' : 'Continue'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface CutsceneBannerProps {
  label: string;
  title: string;
  caption: string;
  settings?: GameSettings;
  onDismiss: () => void;
}

export const CutsceneBanner: React.FC<CutsceneBannerProps> = ({
  label,
  title,
  caption,
  settings,
  onDismiss,
}) => {
  const subSize = settings?.subtitleSize ?? (settings?.textSize === 'large' ? 'large' : 'normal');
  const subBg = settings?.subtitleBg ?? 'solid';

  const captionSizeClass =
    subSize === 'large' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg';

  const barBgClass =
    subBg === 'none'
      ? 'bg-[#08090D]/70'
      : subBg === 'translucent'
      ? 'bg-[#08090D]/88'
      : 'bg-[#08090D]';

  return (
    <div
      onClick={onDismiss}
      className="fixed inset-0 z-40 flex flex-col justify-between pointer-events-auto cursor-pointer"
    >
      {/* Cinematic top & bottom letterbox bars */}
      <div
        className={`h-16 sm:h-20 ${barBgClass} border-b border-[#D4A359]/25 flex items-center justify-between px-6`}
      >
        <div className="w-24 hidden sm:block" />
        <span className="text-xs tracking-[0.22em] text-[#D4A359] font-medium text-center">
          {label} · {title}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          className="px-3 py-1.5 rounded bg-[#161A25] hover:bg-[#242B3E] border border-white/15 text-xs text-[#DFD8C8] flex items-center gap-1.5 cursor-pointer"
        >
          <SkipForward className="w-3.5 h-3.5 text-[#D4A359]" />
          <span>Skip</span>
        </button>
      </div>

      <div className="flex-1" />

      <div
        className={`min-h-24 ${barBgClass} border-t border-[#D4A359]/25 px-6 py-5 flex flex-col items-center justify-center text-center gap-2`}
      >
        <p className={`font-display ${captionSizeClass} text-[#F5EFE2] max-w-2xl`}>
          {caption}
        </p>
        <span className="text-xs text-[#9E9785]">Click anywhere or press Space to continue</span>
      </div>
    </div>
  );
};
