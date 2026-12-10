import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TypefaceEntry } from '../types';
import { GlowCard } from './GlowCard';

interface TypefaceCardProps {
  font: TypefaceEntry;
}

export const TypefaceCard: React.FC<TypefaceCardProps> = ({ font }) => {
  const [imageError, setImageError] = useState(false);
  const rankFormatted = String(font.rank).padStart(2, '0');

  return (
    <GlowCard intensity="subtle" rounded="rounded-2xl" className="h-full">
      <article className="group h-full flex flex-col bg-[#080712] liquid-glass-card rounded-2xl overflow-hidden">
        {/* Clickable Official MyFonts Preview Image */}
        <a
          href={font.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${font.name} on MyFonts`}
          className="relative flex items-center justify-center w-full aspect-[2/1] bg-[#04050c] overflow-hidden border-b border-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
        >
          {!imageError ? (
            <img
              src={font.previewImage}
              alt={`${font.name} official typeface preview from Alphaxen Font Lab`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-contain object-center transition-[filter] duration-300 ease-out group-hover:brightness-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#070812] text-center">
              <span className="font-display font-bold text-xl text-white tracking-tight">
                {font.name}
              </span>
              <span className="mt-1 text-xs font-mono text-slate-400">
                {font.classification}
              </span>
            </div>
          )}
        </a>

        {/* Typography-Focused Details */}
        <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-3 text-xs sm:text-sm text-slate-400 mb-2.5">
              <span className="truncate">
                {font.classification} · {font.styleLabel}
              </span>
              <span className="font-mono tabular-nums shrink-0 text-[#a5b4fc]">
                {rankFormatted}
              </span>
            </div>

            <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug text-white group-hover:text-[#93c5fd] transition-colors duration-150">
              <a
                href={font.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
              >
                {font.name}
              </a>
            </h3>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <a
              href={font.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#93c5fd] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
            >
              <span>View Typeface</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <span className="text-xs font-mono text-slate-400">MyFonts</span>
          </div>
        </div>
      </article>
    </GlowCard>
  );
};
