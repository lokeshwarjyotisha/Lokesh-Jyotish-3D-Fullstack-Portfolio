import React from 'react';
import { ArrowDown, Code2, Download, Send, Sparkles, Terminal, ShieldCheck, Crosshair } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { DeveloperAvatar3D } from './DeveloperAvatar3D';
import { playClickSound, playHoverSound } from '../utils/sound';

interface HeroSectionProps {
  currentSection: string;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentSection, onNavigate }) => {
  const handleViewProjects = () => {
    playClickSound();
    onNavigate('projects');
  };

  const handleContactMe = () => {
    playClickSound();
    onNavigate('contact');
  };

  const handleDownloadResume = () => {
    playClickSound();
    const text = `LOKESH JYOTISH - FULL STACK DEVELOPER RESUME\nEmail: ${PERSONAL_INFO.email}\nLocation: ${PERSONAL_INFO.location}\nExperience: Property Negotiators (2016-2020), Freelance (2020-Present)\nKey Skills: React, Core PHP, Laravel, MySQL, Three.js, GSAP, Tailwind CSS.`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Lokesh_Jyotish_FullStack_Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center px-6 border-b border-red-900/40">
      {/* Mont-Fort Grid Line Accents */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ff174410_1px,transparent_1px),linear-gradient(to_bottom,#ff174410_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side Content */}
        <div className="lg:col-span-7 space-y-8 text-left gsap-reveal">
          {/* Mont-Fort Style Branded Header Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-red-950/40 border border-red-500/30 backdrop-blur-xl text-xs font-mono text-rose-300 shadow-2xl shadow-red-950/50">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="tracking-widest">[ 01 • FULL STACK ARCHITECT & ENGINEER ]</span>
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <p className="text-sm font-mono tracking-widest text-red-400 uppercase font-semibold">
              // CRIMSON LUXURY DIGITAL STUDIO PORTFOLIO
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight font-serif">
              Hi, I am <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-red-400 font-sans">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-mono text-rose-200 tracking-wide">
              [ {PERSONAL_INFO.title} ]
            </h2>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed pt-1">
              {PERSONAL_INFO.tagline}
            </p>
          </div>

          {/* Key Tech Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {['React 19', 'Core PHP & Laravel', 'MySQL', 'Three.js & WebGL', 'GSAP', 'Tailwind CSS'].map((tech) => (
              <span
                key={tech}
                data-cursor="STACK"
                className="px-3 py-1 rounded-md bg-red-950/30 border border-red-500/20 text-xs text-rose-200 font-mono hover:border-red-400/60 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={handleViewProjects}
              onMouseEnter={playHoverSound}
              data-cursor="WORK"
              className="px-7 py-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-red-500 text-white font-semibold text-xs tracking-wider uppercase shadow-xl shadow-red-600/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5"
            >
              <Code2 className="w-4 h-4" />
              <span>Explore Projects</span>
            </button>

            <button
              onClick={handleDownloadResume}
              onMouseEnter={playHoverSound}
              data-cursor="CV"
              className="px-7 py-4 rounded-2xl bg-red-950/40 hover:bg-red-900/40 border border-red-500/40 text-white font-semibold text-xs tracking-wider uppercase shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5"
            >
              <Download className="w-4 h-4 text-rose-400" />
              <span>Download CV</span>
            </button>

            <button
              onClick={handleContactMe}
              onMouseEnter={playHoverSound}
              data-cursor="TALK"
              className="px-7 py-4 rounded-2xl bg-[#0d0205] border border-red-500/30 text-slate-200 hover:text-white font-semibold text-xs tracking-wider uppercase hover:border-rose-400 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5"
            >
              <Send className="w-4 h-4 text-red-400" />
              <span>Get In Touch</span>
            </button>
          </div>

          {/* Mont-Fort Style Corner Accent Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-red-900/40 max-w-lg relative">
            <span className="absolute -top-2.5 left-0 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute -top-2.5 right-0 text-red-500/60 font-mono text-xs">+</span>

            <div className="space-y-1">
              <p className="text-2xl font-bold font-mono text-white">4+ Yrs</p>
              <p className="text-[11px] font-mono uppercase text-slate-400">Experience</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold font-mono text-rose-400">15+</p>
              <p className="text-[11px] font-mono uppercase text-slate-400">Client Sites</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold font-mono text-red-400">G.J. College</p>
              <p className="text-[11px] font-mono uppercase text-slate-400">Graduation Degree</p>
            </div>
          </div>
        </div>

        {/* Right Side 3D Developer Workstation */}
        <div className="lg:col-span-5 relative z-10 gsap-reveal">
          <DeveloperAvatar3D currentSection={currentSection} />
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        onClick={() => onNavigate('about')}
        onMouseEnter={playHoverSound}
        data-cursor="SCROLL"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 animate-bounce cursor-pointer group"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 group-hover:text-rose-300 transition-colors">
          [ SCROLL TO CONTINUE ]
        </span>
        <ArrowDown className="w-4 h-4 text-red-400 group-hover:text-rose-400 transition-colors" />
      </div>
    </section>
  );
};
