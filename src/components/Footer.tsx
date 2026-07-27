import React from 'react';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickSound, playHoverSound } from '../utils/sound';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-red-900/40 bg-[#080204] py-12 px-6 font-mono">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <p className="text-sm font-semibold text-white font-serif">
            {PERSONAL_INFO.name} • DIGITAL CREATIVE STUDIO
          </p>
          <p className="text-xs text-rose-200/50">
            © {new Date().getFullYear()} All Rights Reserved. Engineered with React 19, Three.js & WebGL.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-xs text-rose-200/80 flex items-center gap-1.5">
            <span>[ CRAFTED WITH</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            <span>BY LOKESH JYOTISH ]</span>
          </p>

          <button
            onClick={scrollToTop}
            onMouseEnter={playHoverSound}
            data-cursor="TOP"
            className="p-3 rounded-full bg-red-950/40 hover:bg-red-600/40 border border-red-500/30 text-rose-200 hover:text-white transition-all shadow-lg"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
