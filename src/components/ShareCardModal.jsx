import React, { useEffect, useState } from 'react';
import {
  X,
  DownloadSimple,
  Copy,
  Check,
  Sparkle,
} from './PhosphorIcons';
import { CardCornerOrnaments } from './ImperialIcons';
import { generateAchievementCardPNG } from '../utils/achievementCard';

export default function ShareCardModal({
  badge,
  profile,
  earnedDate,
  onClose,
  onCopyText,
}) {
  const [dataUrl, setDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!badge) return;
    let alive = true;
    setDataUrl('');
    generateAchievementCardPNG({ badge, profile, earnedDate }).then((url) => {
      if (alive) setDataUrl(url);
    });
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      alive = false;
      window.removeEventListener('keydown', onKey);
    };
  }, [badge, profile, earnedDate, onClose]);

  if (!badge) return null;

  const filename = `${badge.id}-imperial-achievement.png`;

  const handleCopy = () => {
    onCopyText?.(badge);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/82 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="imperial-library-card relative w-full max-w-[740px] rounded-2xl overflow-hidden p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <CardCornerOrnaments />

        <div className="relative z-10 flex items-center justify-between pb-3 mb-4 border-b border-[#d4a44c]/25">
          <div className="flex items-center gap-2">
            <Sparkle size={18} weight="fill" className="text-[#f4c65c]" />
            <h3 className="font-serif-display text-[20px] font-bold text-[#fff4de]">
              Imperial Achievement Share Card
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close share preview"
            className="p-1.5 rounded-lg text-[#bfa98a] hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* Rendered 1200x630 PNG Preview */}
        <div className="relative z-10 rounded-xl overflow-hidden border border-[#d4a44c]/40 bg-[#0b0706] aspect-[1200/630] flex items-center justify-center shadow-[0_14px_38px_rgba(0,0,0,0.85)]">
          {dataUrl ? (
            <img
              src={dataUrl}
              alt={`${badge.name} Imperial Achievement Card`}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="text-[13px] text-[#cbb48c] animate-pulse">
              Forging Imperial Achievement Card...
            </div>
          )}
        </div>

        {/* Download & Copy Controls */}
        <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] text-[#baa689]">
            1200 × 630 HD PNG ready for Discord, X, or your Dynasty profile.
          </p>
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCopy}
              className="imperial-seal-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[13px] font-semibold text-[#f2e2c8] hover:text-white cursor-pointer"
            >
              {copied ? (
                <Check size={16} weight="bold" className="text-[#5eead4]" />
              ) : (
                <Copy size={16} weight="duotone" className="text-[#f2c461]" />
              )}
              <span>{copied ? 'Decree Copied!' : 'Copy Decree Text'}</span>
            </button>

            {dataUrl && (
              <a
                href={dataUrl}
                download={filename}
                className="btn-gold-cta inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-[13px] font-bold cursor-pointer"
              >
                <DownloadSimple size={16} weight="bold" />
                <span>Download PNG Card</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
