import React, { useEffect } from 'react';
import {
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
} from 'lucide-react';
import { TypefaceEntry } from '../types';

interface TypefaceSpecimenModalProps {
  font: TypefaceEntry | null;
  specimenTheme: 'dark' | 'light';
  onToggleTheme: () => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const TypefaceSpecimenModal: React.FC<TypefaceSpecimenModalProps> = ({
  font,
  specimenTheme,
  onToggleTheme,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (!font) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [font, onClose, onPrev, onNext]);

  if (!font) return null;

  const rankFormatted = String(font.rank).padStart(2, '0');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="specimen-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#07060f] border border-white/15 rounded-2xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-5 sm:px-8 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs text-[#93c5fd] tabular-nums">
              {rankFormatted}
            </span>
            <span className="text-white/20">/</span>
            <span className="text-xs font-mono uppercase tracking-[0.08em] text-slate-400 truncate">
              {font.filterGroup}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch specimen canvas to ${
                specimenTheme === 'dark' ? 'light' : 'dark'
              } background`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/12 bg-white/[0.03] hover:border-[#3b82f6]/60 text-xs font-mono text-slate-200 transition-colors cursor-pointer"
            >
              {specimenTheme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#93c5fd]" aria-hidden="true" />
                  <span>Light Canvas</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#a5b4fc]" aria-hidden="true" />
                  <span>Dark Canvas</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close specimen preview"
              className="p-2 rounded-lg border border-white/12 bg-white/[0.03] hover:border-white/30 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Full Uncropped 2:1 Specimen Preview */}
        <div
          className={`w-full aspect-[2/1] flex items-center justify-center border-b border-white/10 transition-colors duration-200 ${
            specimenTheme === 'light' ? 'bg-[#f4f6fa]' : 'bg-[#040309]'
          }`}
        >
          <img
            src={font.previewImage}
            alt={`${font.name} full specimen preview`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain object-center"
          />
        </div>

        {/* Specimen Details & Actions */}
        <div className="px-5 sm:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3
              id="specimen-modal-title"
              className="font-display font-bold text-2xl sm:text-3xl text-white tracking-[-0.02em]"
            >
              {font.name}
            </h3>
            <p className="text-sm text-slate-300">
              {font.classification} ·{' '}
              <span className="font-mono text-[#a5b4fc]">{font.styleLabel}</span> ·
              Alphaxen Font Lab
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center border border-white/12 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous typeface"
                className="px-3.5 py-2.5 text-slate-300 hover:text-white hover:bg-white/[0.05] border-r border-white/12 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next typeface"
                className="px-3.5 py-2.5 text-slate-300 hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <a
              href={font.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm neu-3d-btn-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
            >
              <span>License on MyFonts</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
