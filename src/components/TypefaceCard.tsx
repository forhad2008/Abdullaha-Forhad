import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TypefaceEntry } from '../types';

interface TypefaceCardProps {
  font: TypefaceEntry;
}

export const TypefaceCard: React.FC<TypefaceCardProps> = ({ font }) => {
  const [imageError, setImageError] = useState(false);
  const rankFormatted = String(font.rank).padStart(2, '0');

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#111111]/12 hover:border-[#111111]/45 transition-colors duration-200">
      {/* Clickable Official MyFonts Preview Image */}
      <a
        href={font.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${font.name} on MyFonts`}
        className="relative block w-full aspect-[16/10] bg-[#F2F0EC] overflow-hidden border-b border-[#111111]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B2B]"
      >
        {!imageError ? (
          <img
            src={font.previewImage}
            alt={`${font.name} official typeface preview from Alphaxen Font Lab`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#F2F0EC] text-center">
            <span className="font-display font-bold text-xl text-[#111111] tracking-tight">
              {font.name}
            </span>
            <span className="mt-1 text-xs font-mono text-[#595959]">
              {font.classification}
            </span>
          </div>
        )}
      </a>

      {/* Typography-Focused Details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#595959] mb-2">
            <span className="truncate">
              {font.classification} · {font.styleLabel}
            </span>
            <span className="font-mono tabular-nums shrink-0 text-[#737373]">
              {rankFormatted}
            </span>
          </div>

          <h3 className="font-display font-bold text-lg leading-snug text-[#111111] group-hover:text-[#B32D1E] transition-colors duration-150">
            <a
              href={font.url}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B2B]"
            >
              {font.name}
            </a>
          </h3>
        </div>

        <div className="pt-3 border-t border-[#111111]/8 flex items-center justify-between">
          <a
            href={font.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#B32D1E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B2B]"
          >
            <span>View Typeface</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <span className="text-[11px] font-mono text-[#737373]">MyFonts</span>
        </div>
      </div>
    </article>
  );
};
