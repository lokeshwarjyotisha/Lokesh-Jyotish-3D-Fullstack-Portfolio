import React, { useState, useEffect } from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import { playClickSound, playHoverSound } from '../utils/sound';
import { getCurrentRegionDetails, subscribeRegionChange } from '../utils/localization';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [regionDetails, setRegionDetails] = useState(getCurrentRegionDetails());

  useEffect(() => {
    return subscribeRegionChange((newRegion, details) => {
      setRegionDetails({ region: newRegion, ...details });
    });
  }, []);

  const region = regionDetails.region;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      
      if (scrollTop > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      if (scrollHeight > 0) {
        const progress = Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  // SVG circular progress dimensions
  const size = 52;
  const strokeWidth = 3;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <div className="fixed bottom-6 left-6 z-50 font-mono select-none">
      <button
        onClick={scrollToTop}
        onMouseEnter={playHoverSound}
        className="relative group flex items-center justify-center p-3 rounded-full bg-[#0d0205]/90 hover:bg-[#1f040b] border border-red-500/40 text-rose-200 hover:text-white backdrop-blur-xl shadow-2xl shadow-red-950/80 hover:shadow-red-600/50 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
        title={region === 'IN' ? 'ऊपर जाएं (Scroll To Top)' : 'Scroll To Top'}
        aria-label="Scroll to top of page"
      >
        {/* SVG Scroll Progress Ring */}
        <svg
          width={size}
          height={size}
          className="absolute inset-0 pointer-events-none transform -rotate-90 p-0.5"
        >
          {/* Background Ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-red-950/60"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Active Progress Ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-red-500 transition-all duration-150"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Pulse Glow Effect */}
        <div className="absolute inset-0 rounded-full bg-red-600/20 blur-md group-hover:bg-red-500/40 transition-colors pointer-events-none" />

        {/* Icon & Scroll Percent */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <ArrowUp className="w-5 h-5 text-red-400 group-hover:text-white group-hover:-translate-y-0.5 transition-transform duration-300" />
        </div>

        {/* Tooltip on Hover */}
        <div className="absolute left-full ml-3 px-3 py-1.5 bg-[#0d0205]/95 border border-red-500/50 rounded-xl text-xs text-rose-100 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 shadow-xl shadow-black/80 flex items-center gap-1.5 font-bold">
          <Sparkles className="w-3 h-3 text-red-400" />
          <span>{region === 'IN' ? 'ऊपर जाएं (Top)' : 'Scroll To Top'}</span>
          <span className="text-[10px] text-red-400 font-mono ml-1">({Math.round(scrollProgress)}%)</span>
        </div>
      </button>
    </div>
  );
};
