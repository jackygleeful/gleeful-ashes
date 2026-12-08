import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 rounded-md border border-[#D4A359]/45 bg-[#191E2B] hover:bg-[#242B3D] text-[#F5E6C8] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-5 py-3 text-sm'
        }`}
      >
        {isIOS ? (
          <Smartphone className="w-4 h-4 text-[#D4A359]" />
        ) : (
          <Download className="w-4 h-4 text-[#D4A359]" />
        )}
        <span>{isIOS ? 'Install on iOS' : 'Install Mobile App'}</span>
      </button>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-sm rounded-md bg-[#0E1119] border border-[#D4A359]/40 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F5EFE2]">
                  {isIOS ? 'Install on iPhone & iPad' : 'Install Gleeful Ashes'}
                </h3>
                <p className="text-xs text-[#D4A359] mt-0.5">
                  Full-screen offline mobile play
                </p>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="p-1 text-[#A8A18F] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-[#D8D2C5] list-decimal list-inside">
                <li>
                  Tap the <strong className="text-[#F5EFE2]">Share</strong> icon in Safari’s toolbar.
                </li>
                <li>
                  Scroll down and choose{' '}
                  <strong className="text-[#F5EFE2]">Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong className="text-[#F5EFE2]">Add</strong> to launch Eldoria full-screen,
                  even offline.
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-sm text-[#D8D2C5] list-decimal list-inside">
                <li>
                  Open your browser menu (Chrome, Edge, or Samsung Internet).
                </li>
                <li>
                  Tap <strong className="text-[#F5EFE2]">Install App</strong> or{' '}
                  <strong className="text-[#F5EFE2]">Add to Home screen</strong>.
                </li>
                <li>
                  Launch directly from your home screen for full-screen mobile controls and offline
                  saves.
                </li>
              </ol>
            )}

            <button
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full py-2.5 rounded bg-[#D4A359] hover:bg-[#E4B872] text-[#0B0D12] text-sm font-semibold cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 rounded-md bg-[#1C1612] border border-[#D4A359]/60 px-3.5 py-1.5 text-xs font-medium text-[#F5D69B] flex items-center gap-2 shadow-lg">
      <WifiOff className="w-3.5 h-3.5 text-[#D4A359]" />
      <span>Offline Mode · Local saves active</span>
    </div>
  );
};
