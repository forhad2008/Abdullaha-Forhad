import React from 'react';
import { PHILOSOPHY_PILLARS } from '../data/typefacesData';

export const DesignPhilosophy: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="py-20 sm:py-28 border-b border-white/10 bg-[#05040c] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc] mb-3">
              04 · Design Philosophy
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.06] tracking-[-0.025em] text-white text-balance">
              Beyond Conventional Typography
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-[1.65] max-w-sm">
              Five core creative principles guiding every typeface developed under Abdullaha Forhad
              and Alphaxen Font Lab.
            </p>
          </div>

          {/* Right Column: Editorial Numbered Index */}
          <div className="lg:col-span-8 border-t border-white/12">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="group py-7 sm:py-8 px-3 -mx-3 rounded-xl border-b border-white/10 hover:bg-white/[0.02] transition-colors grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono text-sm text-[#93c5fd] tabular-nums shrink-0">
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#dbeafe] tracking-[-0.015em] transition-colors">
                    {pillar.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-sm sm:text-base text-slate-300 leading-[1.65]">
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
