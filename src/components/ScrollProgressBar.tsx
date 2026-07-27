import React, { useState, useEffect } from 'react';

export const ScrollProgressBar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-white/5 pointer-events-none">
      {/* Active Glowing Scroll Bar */}
      <div
        className="h-full bg-gradient-to-r from-red-600 via-rose-600 to-red-400 transition-all duration-150 ease-out shadow-[0_0_12px_rgba(255,23,68,0.9)] relative"
        style={{ width: `${scrollProgress}%` }}
      >
        {/* Leading Edge Glow Sparkle Dot */}
        {scrollProgress > 0 && (
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-rose-200 shadow-[0_0_12px_#ff1744] animate-pulse" />
        )}
      </div>
    </div>
  );
};
