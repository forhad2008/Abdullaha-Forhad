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
    <section id="typefaces" className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#111111]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#111111]/12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#B32D1E] mb-3">
              03 · Alphaxen Font Lab Catalog
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.025em] text-[#111111] text-balance">
              Selected Typefaces
            </h2>
            <p className="mt-4 text-base text-[#595959] leading-[1.65]">
              An evolving collection of original typefaces exploring different visual languages,
              creative directions, and typographic possibilities.
            </p>
          </div>

          <div className="text-xs font-mono text-[#595959] tabular-nums shrink-0">
            Showing {visibleTypefaces.length} of {SELECTED_TYPEFACES.length} Featured Releases
          </div>
        </div>

        {/* Interactive Classification Filter Bar */}
        <div
          className="mt-8 mb-10 flex flex-wrap items-center gap-2"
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
                className={`px-4 py-2 text-xs font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B2B] ${
                  isActive
                    ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                    : 'bg-[#FFFFFF] text-[#525252] border-[#111111]/15 hover:border-[#111111]/45 hover:text-[#111111]'
                }`}
              >
                {group} ({count})
              </button>
            );
          })}
        </div>

        {/* Responsive 20-Typeface Grid: 1 col mobile, 2 cols tablet, 3-4 cols desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleTypefaces.map((font) => (
            <TypefaceCard key={font.handle} font={font} />
          ))}
        </div>

        {/* Bottom Foundry Catalog CTA */}
        <div className="mt-14 pt-10 border-t border-[#111111]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-[#595959] max-w-xl">
            Every typeface card links directly to its official licensing and specimen page inside the
            Alphaxen Font Lab collection on MyFonts.
          </p>

          <a
            href={FOUNDRY_COLLECTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] bg-[#111111] hover:bg-[#C93B2B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B2B]"
          >
            <span>Explore All Typefaces on MyFonts</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
