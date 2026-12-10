import React from 'react';

export const AboutDesigner: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-white/10 bg-[#04030a] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Section Title & Clean Hairline Metadata Table */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc] mb-3">
                02 · Designer Profile
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.025em] text-white text-balance">
                About Abdullaha Forhad
              </h2>
            </div>

            <dl className="border-t border-white/10 divide-y divide-white/10 text-xs sm:text-sm">
              <div className="py-4 grid grid-cols-3 gap-4 items-baseline">
                <dt className="font-mono text-slate-400">Role</dt>
                <dd className="col-span-2 font-semibold text-white">
                  Independent Type Designer
                </dd>
              </div>
              <div className="py-4 grid grid-cols-3 gap-4 items-baseline">
                <dt className="font-mono text-slate-400">Foundry</dt>
                <dd className="col-span-2 font-semibold text-white">
                  Founder, Alphaxen Font Lab
                </dd>
              </div>
              <div className="py-4 grid grid-cols-3 gap-4 items-baseline">
                <dt className="font-mono text-slate-400">Current Focus</dt>
                <dd className="col-span-2 font-medium text-[#dbeafe] leading-relaxed">
                  Future Typography for Future Game Graphics · Smart Branding · Unique Presentations
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Official Biography Prose */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.75] text-slate-300 max-w-[65ch]">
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
            <p className="font-medium text-white pt-6 border-t border-white/10">
              Abdullaha Forhad is currently working on future typography for future game graphics,
              smart branding, and unique presentations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
