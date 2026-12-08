import React, { useState } from 'react';
import { BookOpen, Compass, Crown, Flame, Play, RotateCcw, Settings, Shield } from 'lucide-react';
import { SaveSlotMeta } from '../game/types';
import { PWAInstallButton } from './PWAInstallButton';

interface MainMenuProps {
  recentSave: SaveSlotMeta | null;
  hasNgPlusEligible?: boolean;
  onStartNewGamePlus?: () => void;
  onNewGame: () => void;
  onContinue: () => void;
  onOpenLoad: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
}

const HERO_ART = '/src/assets/images/eldoria_title_hero_1796615008725.jpg';

export const MainMenu: React.FC<MainMenuProps> = ({
  recentSave,
  hasNgPlusEligible,
  onStartNewGamePlus,
  onNewGame,
  onContinue,
  onOpenLoad,
  onOpenSettings,
  onOpenCredits,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0B0D12] select-none flex flex-col justify-between">
      {/* Full-bleed painted Eldoria key art backdrop with measured contrast scrim */}
      {!imgError ? (
        <img
          src={HERO_ART}
          alt="The five kingdoms of Eldoria beneath the wings of Fermix"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1b1612] via-[#101622] to-[#090b10]" />
      )}

      {/* Measured cinematic vignette scrims for WCAG AA legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090b10]/95 via-[#090b10]/65 to-[#090b10]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-transparent to-[#090b10]/65" />

      {/* Quiet editorial top studio bar */}
      <header className="relative z-10 flex items-center justify-between px-8 md:px-14 pt-8 text-xs text-[#C6BFA8]">
        <span className="tracking-[0.2em] font-medium whitespace-nowrap">
          Gleeful Studios Presents
        </span>
        <span className="text-[#9E9785] whitespace-nowrap">
          Based on the Fantasy Novel by Jacky Gleeful
        </span>
      </header>

      {/* Main focal anchor: Title lockup + clean vertical menu stack */}
      <main className="relative z-10 px-8 md:px-14 max-w-2xl my-auto py-8">
        <p className="text-sm text-[#D4A359] tracking-[0.18em] mb-3 font-medium">
          Five Kingdoms · Five Flames · One Destiny
        </p>

        <h1
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#F5EFE2] tracking-wide leading-[1.08]"
          style={{ textWrap: 'balance' }}
        >
          Gleeful Ashes
        </h1>
        <p className="font-display text-lg sm:text-xl text-[#D8C7A2] tracking-[0.14em] mt-2">
          The Last Flame of Eldoria
        </p>

        <p className="mt-5 text-sm sm:text-[15px] text-[#C8C3B6] leading-relaxed max-w-lg">
          Step into the boots of Jacky Gleeful. Journey from Briar Glen across Aurevian,
          Silverwyn, Ebonreach, Thornhelm, and Drakemoor—wield the ancient sword Aetherion,
          fight beside Zevurika Valerienne, and soar above the realms upon Fermix.
        </p>

        {/* Primary & secondary menu actions */}
        <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          {recentSave && (
            <button
              onClick={onContinue}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-[#D4A359] text-[#0B0D12] font-semibold text-sm hover:bg-[#E4B872] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D393]"
            >
              <Play className="w-4 h-4 fill-current" />
              Continue Journey
            </button>
          )}

          {hasNgPlusEligible && onStartNewGamePlus && (
            <button
              onClick={onStartNewGamePlus}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#21182E] text-[#E9D5FF] border border-[#C084FC]/50 font-semibold text-sm hover:bg-[#2F2142] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Crown className="w-4 h-4 text-[#F5B942]" />
              New Game+
            </button>
          )}

          <button
            onClick={onNewGame}
            className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359] ${
              recentSave
                ? 'bg-[#171B26] text-[#F2ECE0] border border-[#D4A359]/40 hover:bg-[#222838]'
                : 'bg-[#D4A359] text-[#0B0D12] hover:bg-[#E4B872]'
            }`}
          >
            <Flame className="w-4 h-4" />
            New Journey
          </button>

          <button
            onClick={onOpenLoad}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#121620]/90 text-[#DFD8C8] border border-white/12 text-sm font-medium hover:bg-[#1D2332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4 text-[#D4A359]" />
            Load Game
          </button>

          <PWAInstallButton />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-6 text-sm text-[#BDB6A4]">
          <button
            onClick={onOpenSettings}
            className="inline-flex items-center gap-2 hover:text-[#F5EFE2] transition-colors cursor-pointer whitespace-nowrap py-1.5"
          >
            <Settings className="w-4 h-4 text-[#D4A359]" />
            Settings
          </button>
          <button
            onClick={onOpenCredits}
            className="inline-flex items-center gap-2 hover:text-[#F5EFE2] transition-colors cursor-pointer whitespace-nowrap py-1.5"
          >
            <BookOpen className="w-4 h-4 text-[#D4A359]" />
            Credits
          </button>
        </div>

        {recentSave && (
          <div className="mt-6 pt-4 border-t border-white/10 text-xs text-[#9E9785] flex flex-wrap items-center gap-2">
            <span>Last Chronicle</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#DFD8C8]">
              {recentSave.chapterLabel}: {recentSave.chapterTitle}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">Level {recentSave.level}</span>
            <span aria-hidden="true">·</span>
            <span>{recentSave.kingdomName}</span>
          </div>
        )}
      </main>

      {/* Quiet bottom gameplay controls summary */}
      <footer className="relative z-10 px-8 md:px-14 pb-7 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8E8878]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#D4A359]" />
            WASD Move · LMB/RMB Attack · Q Block · Tab Lock-On · C Camera
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-[#D4A359]" />
            1–5 Five-Flame Magic · E/F Ride Fermix · Space/Ctrl Fly · N Dragons
          </span>
        </div>
        <span>© Gleeful Studios · Created by Jacky Gleeful</span>
      </footer>
    </div>
  );
};
