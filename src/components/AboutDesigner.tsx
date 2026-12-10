import React from 'react';
import { GlowCard } from './GlowCard';

export const AboutDesigner: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-white/10 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Section Title & Tactile Metadata Block */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#a5b4fc]">
              02 · Designer Profile
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.025em] text-white text-balance">
              About Abdullaha Forhad
            </h2>

            <GlowCard intensity="subtle" rounded="rounded-2xl">
              <div className="bg-[#080712] liquid-glass-card rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <span className="block font-mono text-slate-400">Role</span>
                  <span className="mt-1 block font-semibold text-white">
                    Independent Type Designer
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-slate-400">Leadership</span>
                  <span className="mt-1 block font-semibold text-white">
                    Founder, Alphaxen Font Lab
                  </span>
                </div>
                <div className="sm:col-span-2 pt-4 border-t border-white/10">
                  <span className="block font-mono text-[#93c5fd]">Current Focus</span>
                  <span className="mt-1 block font-semibold text-slate-100 leading-relaxed">
                    Future Typography for Future Game Graphics · Smart Branding · Unique Presentations
                  </span>
                </div>
              </div>
            </GlowCard>
          </div>

          {/* Right Column: Official Biography Prose */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.72] text-slate-300 max-w-[65ch]">
            <p>
              Abdullaha Forhad is an independent typeface designer, creative director, and founder of
              Alphaxen Font Lab. His work explores the relationship between typography, geometry,
              technology, nature, texture, and visual experimentation.
            </p>
            <p>
              With a passion for creating distinctive letterforms and unconventional typographic
              concepts, he develops typefaces that extend beyond traditional visual boundaries. His
              creative practice spans contemporary geometric typography, futuristic display faces,
              expressive lettering, dimensional typography, and experimental type design.
            </p>
            <p>
              Through Alphaxen Font Lab, he aims to explore new possibilities in typeface development
              and create original typographic tools for designers, artists, brands, and creative
              professionals worldwide.
            </p>
            <p className="font-medium text-white pt-4 border-t border-white/10">
              Abdullaha Forhad is currently working on future typography for future game graphics,
              smart branding, and unique presentations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
