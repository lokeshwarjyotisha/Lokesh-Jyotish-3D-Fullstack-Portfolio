import React, { useEffect, useState } from 'react';
import { Sparkles, Terminal, Code2, Cpu } from 'lucide-react';
import { playClickSound, playSuccessFanfare } from '../utils/sound';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing 3D WebGL Shader Engine...');

  useEffect(() => {
    const texts = [
      'Initializing 3D WebGL Shader Engine...',
      'Compiling Crimson Lighting & Materials...',
      'Assembling Virtual Developer Workstation...',
      'Loading Interactive Experience Engine...',
      'Ready for Cinematic Launch!'
    ];

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 3;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        playSuccessFanfare();
        setTimeout(() => {
          onComplete();
        }, 500);
      }
      setProgress(current);

      const textIndex = Math.min(Math.floor((current / 100) * texts.length), texts.length - 1);
      setLoadingText(texts[textIndex]);
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#050203] flex flex-col items-center justify-center p-6 select-none overflow-hidden">
      {/* Background Crimson Grid Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-950/40 via-[#050203] to-[#050203]" />

      <div className="relative z-10 max-w-md w-full space-y-8 text-center">
        {/* Animated Cyber Core Icon */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-red-600 via-rose-600 to-red-500 opacity-40 blur-xl animate-pulse" />
          <div className="relative w-20 h-20 rounded-2xl bg-[#0d0205] border border-red-500/50 flex items-center justify-center shadow-2xl shadow-red-950/80">
            <Cpu className="w-10 h-10 text-rose-400 animate-spin" style={{ animationDuration: '6s' }} />
            <Sparkles className="absolute top-2 right-2 w-4 h-4 text-red-400 animate-bounce" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-white font-serif">
            LOKESH JYOTISH
          </h1>
          <p className="text-xs font-mono text-rose-300 uppercase tracking-widest">
            3D Portfolio • Full Stack Developer
          </p>
        </div>

        {/* Loading Progress Bar */}
        <div className="space-y-3 font-mono">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="flex items-center gap-1.5 text-rose-300">
              <Terminal className="w-3.5 h-3.5 text-red-400" />
              <span>{loadingText}</span>
            </span>
            <span className="font-bold text-white text-sm">{progress}%</span>
          </div>

          <div className="w-full h-2.5 bg-red-950/60 rounded-full overflow-hidden p-0.5 border border-red-500/30">
            <div
              className="h-full bg-gradient-to-r from-red-600 via-rose-600 to-red-500 rounded-full transition-all duration-150 shadow-lg shadow-red-600/50"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Holographic Footer */}
        <div className="text-[11px] font-mono text-rose-200/50 flex items-center justify-center gap-2 pt-4">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>PORT 3000 • CRIMSON WebGL BUILD</span>
        </div>
      </div>
    </div>
  );
};
