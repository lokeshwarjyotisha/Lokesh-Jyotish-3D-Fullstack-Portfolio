import React, { useState, useEffect } from 'react';
import { Sparkles, Code2, Volume2, VolumeX, Music, Menu, X, ArrowUpRight, Send, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { toggleSound, isSoundEnabled, playClickSound, playHoverSound } from '../utils/sound';
import { toggleAmbientSoundtrack, isAmbientPlaying } from '../utils/ambientSoundtrack';
import { getCurrentRegionDetails, setUserRegion, subscribeRegionChange } from '../utils/localization';

interface NavbarProps {
  currentSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundActive, setSoundActive] = useState(true);
  const [ambientActive, setAmbientActive] = useState(false);
  const [regionDetails, setRegionDetails] = useState(getCurrentRegionDetails());

  useEffect(() => {
    return subscribeRegionChange((newRegion, details) => {
      setRegionDetails({ region: newRegion, ...details });
    });
  }, []);

  const region = regionDetails.region;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: string) => {
    playClickSound();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const handleSoundToggle = () => {
    const state = toggleSound();
    setSoundActive(state);
  };

  const handleAmbientToggle = () => {
    playClickSound();
    const active = toggleAmbientSoundtrack();
    setAmbientActive(active);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070204]/90 backdrop-blur-2xl border-b border-red-900/40 py-3 shadow-2xl shadow-red-950/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('hero')}
          onMouseEnter={playHoverSound}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 via-rose-600 to-red-400 p-[1px] shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0204] rounded-[11px] flex items-center justify-center">
              <span className="font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-300 to-red-500 text-base">
                LJ
              </span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-white tracking-tight text-sm group-hover:text-rose-300 transition-colors font-serif">
                LOKESH JYOTISH
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            </div>
            <p className="text-[11px] font-mono text-slate-400">Full Stack Developer</p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-red-950/20 border border-red-500/20 backdrop-blur-md px-4 py-1.5 rounded-full shadow-inner">
          {navItems.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={playHoverSound}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-red-500/10'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 bg-gradient-to-r from-red-600 via-rose-600 to-red-500 rounded-full -z-10 shadow-lg shadow-red-600/40 animate-pulse" />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Region Voice & Content Language Toggle */}
          <button
            onClick={() => {
              playClickSound();
              setUserRegion(region === 'IN' ? 'GLOBAL' : 'IN');
            }}
            onMouseEnter={playHoverSound}
            className="px-2.5 py-1.5 rounded-full bg-red-950/40 hover:bg-red-900/40 border border-red-500/30 text-rose-200 transition-all text-xs flex items-center gap-1 font-mono font-semibold"
            title={region === 'IN' ? "Switch to Global English Voice" : "Switch to India Hinglish Voice"}
          >
            <Globe className="w-3.5 h-3.5 text-red-400" />
            <span className="text-[11px]">{region === 'IN' ? '🇮🇳 Hinglish' : '🌐 English'}</span>
          </button>

          {/* Ambient Music Soundtrack Toggle */}
          <button
            onClick={handleAmbientToggle}
            onMouseEnter={playHoverSound}
            className={`p-2 px-3 rounded-full border transition-all text-xs flex items-center gap-1.5 ${
              ambientActive
                ? 'bg-red-600/30 border-red-400/60 text-rose-200 shadow-lg shadow-red-500/20'
                : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-rose-300'
            }`}
            title={ambientActive ? 'Ambient Soundtrack Playing' : 'Start Ambient Soundtrack'}
          >
            <Music className={`w-4 h-4 ${ambientActive ? 'text-rose-400 animate-spin' : 'text-slate-400'}`} />
            <span className="hidden sm:inline font-mono text-[10px]">
              {ambientActive ? 'MUSIC ON' : 'MUSIC OFF'}
            </span>
          </button>

          {/* Audio Synthesizer Sound Toggle */}
          <button
            onClick={handleSoundToggle}
            onMouseEnter={playHoverSound}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-rose-400 transition-all text-xs flex items-center gap-1.5"
            title={soundActive ? 'Audio FX Enabled' : 'Audio FX Muted'}
          >
            {soundActive ? (
              <>
                <Volume2 className="w-4 h-4 text-rose-400" />
                <span className="hidden sm:inline font-mono text-[10px] text-rose-300">SFX ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-500" />
                <span className="hidden sm:inline font-mono text-[10px] text-slate-500">MUTED</span>
              </>
            )}
          </button>

          {/* Contact Button */}
          <button
            onClick={() => handleNavClick('contact')}
            onMouseEnter={playHoverSound}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-500 hover:from-red-500 hover:to-rose-500 text-white text-xs font-medium shadow-lg shadow-red-600/30 transition-all hover:scale-105 active:scale-95"
          >
            <span>Let's Talk</span>
            <Send className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0204]/95 backdrop-blur-2xl border-b border-red-900/40 px-6 py-6 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2.5 rounded-xl text-left text-xs font-medium transition-colors ${
                  currentSection === item.id
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-white/10">
            <a
              href={`https://wa.me/${PERSONAL_INFO.whatsapp}?text=Hi%20Lokesh,%20I%20visited%20your%203D%20portfolio!`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-2"
            >
              <span>Connect on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
