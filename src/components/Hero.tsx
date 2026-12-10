import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/typefacesData';

interface HeroProps {
  onExploreTypefaces: () => void;
  onAboutFoundry: () => void;
}

const SPECIMEN_GLYPHS = [
  {
    glyph: 'Aa',
    label: 'Proportions & Contrast',
    detail: 'Geometric symmetry meets expressive terminal tension',
  },
  {
    glyph: 'Gg',
    label: 'Aperture & Counterform',
    detail: 'Sculpted negative space engineered for display clarity',
  },
  {
    glyph: 'Rr',
    label: 'Kinetic Leg & Stroke',
    detail: 'Contemporary structural rhythm across weights',
  },
  {
    glyph: '&',
    label: 'Experimental Ligature',
    detail: 'Unconventional forms pushing beyond classic boundaries',
  },
];

export const Hero: React.FC<HeroProps> = ({ onExploreTypefaces, onAboutFoundry }) => {
  const [activeGlyphIdx, setActiveGlyphIdx] = useState(0);
  const currentSpecimen = SPECIMEN_GLYPHS[activeGlyphIdx];

  return (
    <section
      id="home"
      className="relative bg-[#FAF9F6] border-b border-[#111111]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-24 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Type Designer Identity */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-mono tracking-[0.06em] uppercase text-[#595959] mb-5">
                Independent Typeface Designer · {DESIGNER_PROFILE.foundryName}
              </p>

              <h1 className="font-display font-extrabold text-[clamp(2.5rem,5.6vw,5rem)] leading-[0.94] tracking-[-0.03em] text-[#111111] text-balance">
                {DESIGNER_PROFILE.displayHeadline}
              </h1>

              <p className="mt-6 text-lg sm:text-xl font-medium text-[#111111] leading-snug max-w-2xl">
                {DESIGNER_PROFILE.heroSubtitle}
              </p>

              <p className="mt-4 text-base text-[#595959] leading-[1.65] max-w-xl">
                {DESIGNER_PROFILE.heroSupporting}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#111111]/10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreTypefaces}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] bg-[#111111] hover:bg-[#C93B2B] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B2B]"
              >
                <span>Explore My Typefaces</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onAboutFoundry}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#111111] bg-transparent border border-[#111111]/25 hover:border-[#111111] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B2B]"
              >
                <span>About the Foundry</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Typographic Specimen Composition */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FFFFFF] border border-[#111111]/12 p-6 sm:p-8">
            <div className="flex items-center justify-between text-xs font-mono text-[#595959] pb-4 border-b border-[#111111]/10">
              <span>Type Specimen Study</span>
              <span className="tabular-nums">0{activeGlyphIdx + 1} / 0{SPECIMEN_GLYPHS.length}</span>
            </div>

            {/* Anatomical Grid Specimen Canvas */}
            <div className="relative my-6 py-8 sm:py-10 flex items-center justify-center overflow-hidden select-none">
              {/* Typographic Metric Lines */}
              <div className="absolute inset-x-0 top-[20%] border-t border-dashed border-[#111111]/15 flex justify-end">
                <span className="text-[10px] font-mono text-[#737373] -mt-4 bg-white px-1">Cap Height</span>
              </div>
              <div className="absolute inset-x-0 top-[42%] border-t border-dashed border-[#C93B2B]/35 flex justify-end">
                <span className="text-[10px] font-mono text-[#B32D1E] -mt-4 bg-white px-1">x-Height</span>
              </div>
              <div className="absolute inset-x-0 bottom-[22%] border-t border-[#111111]/25 flex justify-end">
                <span className="text-[10px] font-mono text-[#595959] mt-1 bg-white px-1">Baseline</span>
              </div>

              <span
                aria-hidden="true"
                className="font-display font-extrabold text-[clamp(6.5rem,11vw,9.5rem)] leading-none tracking-[-0.04em] text-[#111111] relative z-10 transition-opacity duration-200"
              >
                {currentSpecimen.glyph}
              </span>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#111111]/10">
              <div>
                <p className="text-sm font-semibold text-[#111111]">{currentSpecimen.label}</p>
                <p className="text-xs text-[#595959] mt-0.5">{currentSpecimen.detail}</p>
              </div>

              {/* Specimen Switcher */}
              <div className="flex items-center gap-2" role="group" aria-label="Switch glyph specimen">
                {SPECIMEN_GLYPHS.map((item, idx) => (
                  <button
                    key={item.glyph}
                    type="button"
                    onClick={() => setActiveGlyphIdx(idx)}
                    className={`flex-1 py-2 text-xs font-mono font-medium border transition-colors duration-150 cursor-pointer ${
                      activeGlyphIdx === idx
                        ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                        : 'bg-[#FAF9F6] text-[#595959] border-[#111111]/12 hover:border-[#111111]/40 hover:text-[#111111]'
                    }`}
                  >
                    {item.glyph}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Fact Strip Below Split */}
        <div className="mt-12 pt-6 border-t border-[#111111]/10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div>
            <span className="block font-mono text-[#595959]">Foundry</span>
            <a
              href={DESIGNER_PROFILE.foundryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 font-semibold text-[#111111] hover:text-[#C93B2B] transition-colors"
            >
              <span>Alphaxen Font Lab</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <div>
            <span className="block font-mono text-[#595959]">Selected Showcase</span>
            <span className="mt-1 block font-semibold text-[#111111] tabular-nums">
              20 Original Typefaces
            </span>
          </div>
          <div>
            <span className="block font-mono text-[#595959]">Current Focus</span>
            <span className="mt-1 block font-semibold text-[#111111]">
              Future Game Graphics, Smart Branding &amp; Unique Presentations
            </span>
          </div>
          <div>
            <span className="block font-mono text-[#595959]">Official Distribution</span>
            <span className="mt-1 block font-semibold text-[#111111]">
              MyFonts Global Catalog
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
