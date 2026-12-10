import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { DESIGNER_PROFILE, FOUNDRY_COLLECTION_URL } from '../data/typefacesData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0D0D0D] text-[#FAF9F6] pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#262626]">
          {/* Identity Lockup */}
          <div className="md:col-span-6 space-y-4">
            <div>
              <p className="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.02em] text-[#FAF9F6]">
                {DESIGNER_PROFILE.displayHeadline}
              </p>
              <p className="mt-1 text-sm text-[#A3A3A3]">
                {DESIGNER_PROFILE.title}
              </p>
            </div>

            <div className="pt-2">
              <p className="font-display font-bold text-sm tracking-[0.06em] uppercase text-[#FAF9F6]">
                ALPHAXEN FONT LAB
              </p>
              <p className="mt-2 text-sm sm:text-base text-[#D4D4D4] italic max-w-md leading-relaxed">
                &ldquo;{DESIGNER_PROFILE.footerTagline}&rdquo;
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <span className="block text-xs font-mono uppercase tracking-[0.08em] text-[#A3A3A3]">
              Index
            </span>
            <ul className="space-y-2 text-sm text-[#D4D4D4]">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'typefaces', label: 'Typefaces' },
                { id: 'philosophy', label: 'Philosophy' },
                { id: 'foundry', label: 'Foundry' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Foundry & Verified Direct Channels */}
          <div className="md:col-span-3 space-y-3">
            <span className="block text-xs font-mono uppercase tracking-[0.08em] text-[#A3A3A3]">
              Official Links
            </span>
            <ul className="space-y-2.5 text-sm text-[#D4D4D4]">
              <li>
                <a
                  href={FOUNDRY_COLLECTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FAF9F6] transition-colors"
                >
                  <span>MyFonts Foundry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${DESIGNER_PROFILE.email}`}
                  className="hover:text-[#FAF9F6] transition-colors break-all"
                >
                  {DESIGNER_PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={DESIGNER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF9F6] transition-colors tabular-nums"
                >
                  WhatsApp: {DESIGNER_PROFILE.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {DESIGNER_PROFILE.fullName} · {DESIGNER_PROFILE.foundryName}.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-3 py-2 border border-[#262626] hover:border-[#FAF9F6]/40 text-[#D4D4D4] hover:text-[#FAF9F6] transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
