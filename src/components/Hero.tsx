import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/typefacesData';
import { GlowCard } from './GlowCard';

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
      className="relative border-b border-white/10 overflow-hidden"
    >
      {/* Subtle Ambient Royal Blue & Purple Radial Glow */}
      <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-[#2563eb]/18 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/6 w-[440px] h-[440px] bg-[#7c3aed]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-24 pb-12 lg:pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Type Designer Identity */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-mono tracking-[0.06em] uppercase text-[#a5b4fc] mb-5">
                Independent Typeface Designer · {DESIGNER_PROFILE.foundryName}
              </p>

              <h1 className="font-display font-extrabold text-[clamp(1.85rem,3.6vw,4.1rem)] leading-[0.98] tracking-[-0.025em] text-white">
                <span className="text-gradient-accent block">{DESIGNER_PROFILE.displayHeadline}</span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl font-medium text-slate-100 leading-snug max-w-2xl">
                {DESIGNER_PROFILE.heroSubtitle}
              </p>

              <p className="mt-4 text-base text-slate-300 leading-[1.65] max-w-xl">
                {DESIGNER_PROFILE.heroSupporting}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreTypefaces}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm neu-3d-btn-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
              >
                <span>Explore My Typefaces</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onAboutFoundry}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold text-slate-100 neu-3d-btn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
              >
                <span>About the Foundry</span>
              </button>
            </div>
          </div>

          {/* Right Column: High-Tech Interactive Typographic Specimen Study */}
          <div className="lg:col-span-5 min-w-0 flex">
            <GlowCard intensity="high" rounded="rounded-3xl" className="w-full">
              <div className="w-full h-full bg-[#080712] liquid-glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-4 border-b border-white/10">
                  <span>Type Specimen Study</span>
                  <span className="tabular-nums text-[#a5b4fc]">
                    0{activeGlyphIdx + 1} / 0{SPECIMEN_GLYPHS.length}
                  </span>
                </div>

                {/* Anatomical Grid Specimen Canvas */}
                <div className="relative my-6 py-9 sm:py-11 pr-20 pl-6 flex items-center justify-center overflow-hidden select-none rounded-2xl neu-3d-inset">
                  {/* Typographic Metric Lines */}
                  <div className="absolute inset-x-0 top-[20%] border-t border-dashed border-[#60a5fa]/35 flex justify-end px-2.5">
                    <span className="text-[10px] font-mono text-[#93c5fd] -mt-4 bg-[#04050c] px-1.5">
                      Cap Height
                    </span>
                  </div>
                  <div className="absolute inset-x-0 top-[44%] border-t border-dashed border-[#8b5cf6]/55 flex justify-end px-2.5">
                    <span className="text-[10px] font-mono text-[#c4b5fd] -mt-4 bg-[#04050c] px-1.5">
                      x-Height
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-[22%] border-t border-white/20 flex justify-end px-2.5">
                    <span className="text-[10px] font-mono text-slate-400 mt-1 bg-[#04050c] px-1.5">
                      Baseline
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="font-display font-extrabold text-[clamp(4.5rem,7vw,6.75rem)] leading-none tracking-[-0.04em] text-white drop-shadow-[0_0_24px_rgba(59,130,246,0.45)] relative z-10"
                  >
                    {currentSpecimen.glyph}
                  </span>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div>
                    <p className="text-sm font-semibold text-white">{currentSpecimen.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{currentSpecimen.detail}</p>
                  </div>

                  {/* Specimen Switcher */}
                  <div className="flex items-center gap-2" role="group" aria-label="Switch glyph specimen">
                    {SPECIMEN_GLYPHS.map((item, idx) => (
                      <button
                        key={item.glyph}
                        type="button"
                        onClick={() => setActiveGlyphIdx(idx)}
                        className={`flex-1 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-150 cursor-pointer ${
                          activeGlyphIdx === idx
                            ? 'neu-3d-btn-primary text-white'
                            : 'neu-3d-raised-sm text-slate-300 hover:text-white'
                        }`}
                      >
                        {item.glyph}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </GlowCard>
          </div>
        </div>

        {/* Full-Width High-Tech Fact Strip Below Split */}
        <div className="mt-12 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div>
            <span className="block font-mono text-slate-400">Foundry</span>
            <a
              href={DESIGNER_PROFILE.foundryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 font-semibold text-white hover:text-[#93c5fd] transition-colors"
            >
              <span>Alphaxen Font Lab</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#93c5fd]" aria-hidden="true" />
            </a>
          </div>
          <div>
            <span className="block font-mono text-slate-400">Selected Showcase</span>
            <span className="mt-1 block font-semibold text-white tabular-nums">
              20 Original Typefaces
            </span>
          </div>
          <div>
            <span className="block font-mono text-slate-400">Current Focus</span>
            <span className="mt-1 block font-semibold text-white">
              Future Game Graphics, Smart Branding &amp; Unique Presentations
            </span>
          </div>
          <div>
            <span className="block font-mono text-slate-400">Official Distribution</span>
            <span className="mt-1 block font-semibold text-white">
              MyFonts Global Catalog
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
