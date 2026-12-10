import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DESIGNER_PROFILE, FOUNDRY_COLLECTION_URL } from '../data/typefacesData';

export const FoundryProfile: React.FC = () => {
  return (
    <section
      id="foundry"
      className="py-20 sm:py-28 bg-[#0D0D0D] text-[#FAF9F6] border-b border-[#262626]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Foundry Identity */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#E06A5C]">
              05 · Independent Type Foundry
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.03em] text-[#FAF9F6] text-balance">
              {DESIGNER_PROFILE.foundryName}
            </h2>
            <p className="text-sm text-[#A3A3A3] leading-relaxed">
              Founded &amp; Creatively Directed by {DESIGNER_PROFILE.fullName}
            </p>

            {/* Typographic Foundry Seal */}
            <div className="pt-8 border-t border-[#262626] grid grid-cols-2 gap-6 text-xs">
              <div>
                <span className="block font-mono text-[#A3A3A3]">Direction</span>
                <span className="mt-1 block font-semibold text-[#FAF9F6]">
                  Experimental &amp; Contemporary
                </span>
              </div>
              <div>
                <span className="block font-mono text-[#A3A3A3]">Catalog Host</span>
                <span className="mt-1 block font-semibold text-[#FAF9F6]">
                  MyFonts Foundry Collection
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Official Foundry Description + CTA */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.75] text-[#D4D4D4] max-w-[65ch]">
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

            <div className="pt-6">
              <a
                href={FOUNDRY_COLLECTION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0D0D0D] bg-[#FAF9F6] hover:bg-[#C93B2B] hover:text-[#FAF9F6] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
              >
                <span>Visit Alphaxen Font Lab</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
