import React from 'react';
import { APPLICATION_CATEGORIES } from '../data/typefacesData';

export const ApplicationsSection: React.FC = () => {
  return (
    <section
      id="applications"
      className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-[#111111]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#B32D1E] mb-3">
            06 · Creative Domains
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.025em] text-[#111111] text-balance">
            Typography in Creative Practice
          </h2>
          <p className="mt-4 text-base text-[#595959] leading-[1.65]">
            Built to anchor visual systems across editorial, commercial, cultural, and digital
            environments.
          </p>
        </div>

        {/* Typographic Specimen Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#111111]/12">
          {APPLICATION_CATEGORIES.map((item) => (
            <div
              key={item.index}
              className="p-6 sm:p-7 bg-[#FFFFFF] border-r border-b border-[#111111]/12 flex flex-col justify-between min-h-[210px] hover:bg-[#F5F3EE] transition-colors duration-150"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-[#737373] tabular-nums">
                  {item.index}
                </span>
                <span
                  aria-hidden="true"
                  className="font-display font-extrabold text-3xl sm:text-4xl leading-none text-[#111111]/85 tracking-tight select-none"
                >
                  {item.specimen}
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-display font-bold text-lg text-[#111111] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#595959] leading-relaxed">
                  {item.context}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
