import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SELECTED_TYPEFACES, FOUNDRY_COLLECTION_URL } from '../data/typefacesData';
import { TypefaceFilterGroup } from '../types';
import { TypefaceCard } from './TypefaceCard';

const FILTER_OPTIONS: TypefaceFilterGroup[] = [
  'All',
  'Sans & Variable',
  'Display & Experimental',
  'Blackletter & Gothic',
  'Editorial Serif',
];

export const FeaturedTypefaces: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<TypefaceFilterGroup>('All');

  const visibleTypefaces =
    activeFilter === 'All'
      ? SELECTED_TYPEFACES
      : SELECTED_TYPEFACES.filter((font) => font.filterGroup === activeFilter);

  return (
    <section id="typefaces" className="py-20 sm:py-28 border-b border-white/10 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] bg-[#2563eb]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#a5b4fc] mb-3">
              03 · Alphaxen Font Lab Catalog
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.025em] text-white text-balance">
              Selected Typefaces
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-[1.65]">
              An evolving collection of original typefaces exploring different visual languages,
              creative directions, and typographic possibilities.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
            Showing {visibleTypefaces.length} of {SELECTED_TYPEFACES.length} Featured Releases
          </div>
        </div>

        {/* Interactive Classification Filter Bar */}
        <div
          className="mt-8 mb-10 flex flex-wrap items-center gap-2.5"
          role="group"
          aria-label="Filter typefaces by classification"
        >
          {FILTER_OPTIONS.map((group) => {
            const count =
              group === 'All'
                ? SELECTED_TYPEFACES.length
                : SELECTED_TYPEFACES.filter((f) => f.filterGroup === group).length;
            const isActive = activeFilter === group;

            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveFilter(group)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd] ${
                  isActive
                    ? 'neu-3d-btn-primary text-white'
                    : 'neu-3d-raised-sm text-slate-300 hover:text-white'
                }`}
              >
                {group} ({count})
              </button>
            );
          })}
        </div>

        {/* Responsive 20-Typeface Grid: large showcase boxes (1 col mobile/tablet, 2 cols desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {visibleTypefaces.map((font) => (
            <TypefaceCard key={font.handle} font={font} />
          ))}
        </div>

        {/* Bottom Foundry Catalog CTA */}
        <div className="mt-14 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-300 max-w-xl">
            Every typeface card links directly to its official licensing and specimen page inside the
            Alphaxen Font Lab collection on MyFonts.
          </p>

          <a
            href={FOUNDRY_COLLECTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm neu-3d-btn-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
          >
            <span>Explore All Typefaces on MyFonts</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
