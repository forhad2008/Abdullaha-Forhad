import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/typefacesData';
import { Hero3DScene } from './Hero3DScene';

interface HeroProps {
  onExploreTypefaces: () => void;
  onAboutFoundry: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreTypefaces,
  onAboutFoundry,
}) => {
  const [sceneReady, setSceneReady] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] supports-[height:100dvh]:min-h-[calc(100dvh-4rem)] flex flex-col justify-between overflow-hidden border-b border-white/10 bg-[#04030a]"
    >
      {/* Layer 1 & 2/3: Real-Time 3D Floating Typography Scene */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
          sceneReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Hero3DScene onSceneReady={() => setSceneReady(true)} />
      </div>

      {/* Subtle Ambient Royal Blue & Deep Violet Atmosphere + Readability Scrim (no backdrop-blur over WebGL) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(4,3,10,0.62)_0%,rgba(4,3,10,0.22)_54%,rgba(4,3,10,0.84)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none bg-gradient-to-t from-[#04030a] via-[#04030a]/65 to-transparent"
      />

      {/* Centered Cinematic Typography Foreground */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-12">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <p className="hero-stage-eyebrow text-[11px] sm:text-xs font-mono tracking-[0.2em] uppercase text-[#a5b4fc] mb-5">
            {DESIGNER_PROFILE.foundryName} · Independent Type Foundry
          </p>

          <h1 className="hero-stage-heading font-display font-extrabold text-[clamp(2.25rem,6.2vw,5.25rem)] leading-[0.98] tracking-[-0.03em] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.9)]">
            <span className="block text-white">{DESIGNER_PROFILE.displayHeadline}</span>
          </h1>

          <p className="hero-stage-title mt-5 sm:mt-6 text-base sm:text-xl md:text-2xl font-semibold tracking-[-0.015em] text-[#dbeafe] max-w-2xl drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            Independent Type Designer &amp; Founder of Alphaxen Font Lab
          </p>

          <p className="hero-stage-desc mt-4 text-sm sm:text-base text-slate-300 leading-[1.7] max-w-xl drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]">
            Exploring the future of typography through original typefaces,
            experimental letterforms, geometric structures, and distinctive visual
            identities.
          </p>

          <div className="hero-stage-ctas mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onExploreTypefaces}
              className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-2xl text-sm neu-3d-btn-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
            >
              <span>Explore Typefaces</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onAboutFoundry}
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-2xl text-sm font-semibold text-slate-100 neu-3d-btn whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
            >
              <span>Discover Alphaxen Font Lab</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Foundry Strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
        <div className="pt-5 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-xs">
          <div>
            <span className="block font-mono text-slate-400">Foundry</span>
            <a
              href={DESIGNER_PROFILE.foundryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 font-semibold text-white hover:text-[#93c5fd] transition-colors"
            >
              <span>Alphaxen Font Lab</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#93c5fd]" aria-hidden="true" />
            </a>
          </div>
          <div>
            <span className="block font-mono text-slate-400">Selected Showcase</span>
            <span className="mt-1 block font-semibold text-white tabular-nums">
              20 Original Typefaces
            </span>
          </div>
          <div className="hidden sm:block">
            <span className="block font-mono text-slate-400">Core Craft</span>
            <span className="mt-1 block font-semibold text-white">
              Original Letterforms &amp; Variable Systems
            </span>
          </div>
          <div className="hidden lg:block">
            <span className="block font-mono text-slate-400">Official Distribution</span>
            <span className="mt-1 block font-semibold text-white">
              MyFonts Global Catalog
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
