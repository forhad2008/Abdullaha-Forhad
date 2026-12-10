import React from 'react';

export const AboutDesigner: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#111111]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Section Title & Monogram Anchor */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#B32D1E]">
              02 · Designer Profile
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.025em] text-[#111111] text-balance">
              About Abdullaha Forhad
            </h2>
            <div className="pt-4 border-t border-[#111111]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="block font-mono text-[#595959]">Role</span>
                <span className="mt-1 block font-semibold text-[#111111]">
                  Independent Type Designer
                </span>
              </div>
              <div>
                <span className="block font-mono text-[#595959]">Leadership</span>
                <span className="mt-1 block font-semibold text-[#111111]">
                  Founder, Alphaxen Font Lab
                </span>
              </div>
              <div className="sm:col-span-2 pt-3 border-t border-[#111111]/10">
                <span className="block font-mono text-[#595959]">Current Focus</span>
                <span className="mt-1 block font-semibold text-[#111111]">
                  Future Typography for Future Game Graphics · Smart Branding · Unique Presentations
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Official Biography Prose */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.72] text-[#262626] max-w-[65ch]">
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
            <p className="font-medium text-[#111111] pt-2 border-t border-[#111111]/10">
              Abdullaha Forhad is currently working on future typography for future game graphics,
              smart branding, and unique presentations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
