import React from 'react';
import { APPLICATION_CATEGORIES } from '../data/typefacesData';
import { GlowCard } from './GlowCard';

export const ApplicationsSection: React.FC = () => {
  return (
    <section
      id="applications"
      className="py-20 sm:py-28 border-b border-white/10 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#a5b4fc] mb-3">
            06 · Creative Domains
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.025em] text-white text-balance">
            Typography in Creative Practice
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-[1.65]">
            Built to anchor visual systems across editorial, commercial, cultural, and digital
            environments.
          </p>
        </div>

        {/* High-Tech Typographic Specimen Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {APPLICATION_CATEGORIES.map((item) => (
            <GlowCard key={item.index} intensity="subtle" rounded="rounded-2xl" className="h-full">
              <div className="h-full p-6 bg-[#080712] liquid-glass-card rounded-2xl flex flex-col justify-between min-h-[210px]">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-[#93c5fd] tabular-nums">
                    {item.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display font-extrabold text-3xl sm:text-4xl leading-none text-gradient-accent tracking-tight select-none"
                  >
                    {item.specimen}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display font-bold text-lg text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.context}
                  </p>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
};
