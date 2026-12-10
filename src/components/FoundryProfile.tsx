import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DESIGNER_PROFILE, FOUNDRY_COLLECTION_URL } from '../data/typefacesData';
import { GlowCard } from './GlowCard';

export const FoundryProfile: React.FC = () => {
  return (
    <section
      id="foundry"
      className="py-20 sm:py-28 bg-[#060510] border-b border-white/10 relative overflow-hidden"
    >
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[540px] h-[540px] bg-[#7c3aed]/14 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <GlowCard intensity="subtle" rounded="rounded-3xl">
          <div className="bg-[#080712] liquid-glass-card rounded-3xl p-7 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Foundry Identity */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#a5b4fc]">
                05 · Independent Type Foundry
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.03em] text-white text-balance">
                <span className="text-gradient-accent">{DESIGNER_PROFILE.foundryName}</span>
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Founded &amp; Creatively Directed by {DESIGNER_PROFILE.fullName}
              </p>

              {/* Typographic Foundry Specs */}
              <div className="pt-8 border-t border-white/10 grid grid-cols-2 gap-6 text-xs">
                <div>
                  <span className="block font-mono text-slate-400">Direction</span>
                  <span className="mt-1 block font-semibold text-white">
                    Experimental &amp; Contemporary
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-slate-400">Catalog Host</span>
                  <span className="mt-1 block font-semibold text-white">
                    MyFonts Foundry Collection
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Official Foundry Description + CTA */}
            <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.75] text-slate-300 max-w-[65ch]">
              <p>
                Alphaxen Font Lab is an independent type foundry dedicated to exploring the future of
                typography. Through original typeface development, experimental letterforms,
                contemporary design principles, and unconventional visual concepts, the foundry
                creates distinctive typographic experiences for the global creative community.
              </p>
              <p>
                Its growing collection explores multiple design directions, from modern geometric and
                futuristic typefaces to expressive, decorative, dimensional, and experimental
                typography.
              </p>
              <p>
                Alphaxen Font Lab believes typography is more than communication. It is a powerful
                visual language capable of creating identity, emotion, atmosphere, and creative
                expression.
              </p>

              <div className="pt-4">
                <a
                  href={FOUNDRY_COLLECTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm neu-3d-btn-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
                >
                  <span>Visit Alphaxen Font Lab</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </GlowCard>
      </div>
    </section>
  );
};
