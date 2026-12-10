import React from 'react';
import { PHILOSOPHY_PILLARS } from '../data/typefacesData';

export const DesignPhilosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#111111]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#B32D1E] mb-3">
              04 · Design Philosophy
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.06] tracking-[-0.025em] text-[#111111] text-balance">
              Beyond Conventional Typography
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#595959] leading-[1.65] max-w-sm">
              Five core creative principles guiding every typeface developed under Abdullaha Forhad
              and Alphaxen Font Lab.
            </p>
          </div>

          {/* Right Column: Editorial Numbered Index */}
          <div className="lg:col-span-8 border-t border-[#111111]/15">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="py-7 sm:py-8 border-b border-[#111111]/12 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono text-sm text-[#B32D1E] tabular-nums shrink-0">
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111111] tracking-[-0.015em]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-sm sm:text-base text-[#525252] leading-[1.65]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
