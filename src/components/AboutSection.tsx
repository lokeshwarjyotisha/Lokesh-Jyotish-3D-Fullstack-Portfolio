import React from 'react';
import { User, Code, Server, Database, Globe, Zap, Cpu, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playHoverSound } from '../utils/sound';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-28 px-6 relative z-10 border-b border-red-900/40">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 gsap-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300">
            <User className="w-3.5 h-3.5 text-red-400" />
            <span>[ 02 • PHILOSOPHY & CRAFT ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            Crafting Digital Excellence
          </h2>
          <p className="text-rose-200/80 text-sm sm:text-base max-w-2xl mx-auto font-mono">
            // Combining backend scalability with frontend polish & WebGL immersion.
          </p>
        </div>

        {/* Bio Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch gsap-reveal">
          {/* Main Bio Glass Card */}
          <div className="lg:col-span-7 bg-[#0d0205]/85 border border-red-500/30 rounded-3xl p-8 sm:p-10 backdrop-blur-2xl relative overflow-hidden flex flex-col justify-between space-y-6 shadow-2xl shadow-red-950/50">
            {/* Mont-Fort Corner Crosshairs */}
            <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute bottom-3 left-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute bottom-3 right-3 text-red-500/60 font-mono text-xs">+</span>

            <div className="space-y-6 relative z-10">
              {/* Profile Image & Header Banner */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 border-b border-red-900/40 pb-6">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-red-500/50 shadow-xl shadow-red-950/80 shrink-0 group">
                  <img
                    src="https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?auto=format&fit=crop&w=400&q=80"
                    alt="Developer Workspace"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 via-transparent to-transparent pointer-events-none" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight font-serif">Full Stack Software Developer</h3>
                  <p className="text-xs font-mono text-rose-300 mt-1">[ {PERSONAL_INFO.location} ] • 100% Remote / On-Site</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-[10px] font-mono text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      <span>Available for Hire</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed font-mono">
                <p>
                  Hello, I'm <strong className="text-white font-semibold">{PERSONAL_INFO.name}</strong>, a passionate Full Stack Developer focused on creating bespoke, high-performance web applications.
                </p>
                <p>
                  I specialize in architecting scalable backend systems in PHP/Laravel & MySQL, alongside fluid, interactive frontends using React 19, TypeScript, Tailwind CSS, and Three.js 3D WebGL scenes.
                </p>
                <p>
                  With commercial experience across international clients, I deliver enterprise ERPs, client portals, and bespoke web platforms engineered for speed, security, and elegance.
                </p>
              </div>
            </div>

            {/* Quick Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-red-900/40 text-xs font-mono">
              <div data-cursor="PHP" className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/20 hover:border-red-400/60 transition-colors">
                <span className="text-rose-400/70 block text-[10px] uppercase">Core Backend</span>
                <span className="text-white font-semibold">PHP / Laravel / MySQL</span>
              </div>
              <div data-cursor="REACT" className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/20 hover:border-rose-400/60 transition-colors">
                <span className="text-rose-400/70 block text-[10px] uppercase">Core Frontend</span>
                <span className="text-rose-300 font-semibold">React / Tailwind / TS</span>
              </div>
              <div data-cursor="WEBGL" className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/20 hover:border-rose-400/60 transition-colors col-span-2 sm:col-span-1">
                <span className="text-rose-400/70 block text-[10px] uppercase">3D & Motion</span>
                <span className="text-red-300 font-semibold">Three.js / GSAP</span>
              </div>
            </div>
          </div>

          {/* Key Engineering Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <div
              onMouseEnter={playHoverSound}
              data-cursor="BACKEND"
              className="p-6 rounded-2xl bg-red-950/20 border border-red-500/20 hover:border-red-500/60 transition-all duration-300 backdrop-blur-xl group relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-red-500/10 text-red-400 group-hover:scale-110 transition-transform">
                  <Server className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1 font-serif">Backend Architecture</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-mono">
                    Designing secure REST APIs, role-based access control (RBAC), cURL integrations, and database optimizations in PHP & MySQL.
                  </p>
                </div>
              </div>
            </div>

            <div
              onMouseEnter={playHoverSound}
              data-cursor="FRONTEND"
              className="p-6 rounded-2xl bg-red-950/20 border border-red-500/20 hover:border-rose-500/60 transition-all duration-300 backdrop-blur-xl group relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 group-hover:scale-110 transition-transform">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1 font-serif">Interactive Frontend</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-mono">
                    Building fluid user interfaces with React 19, Tailwind CSS, Motion, and dynamic state management.
                  </p>
                </div>
              </div>
            </div>

            <div
              onMouseEnter={playHoverSound}
              data-cursor="DELIVERY"
              className="p-6 rounded-2xl bg-red-950/20 border border-red-500/20 hover:border-red-400/60 transition-all duration-300 backdrop-blur-xl group relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-red-500/10 text-red-300 group-hover:scale-110 transition-transform">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1 font-serif">Commercial Delivery</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-mono">
                    Over 15+ live international client websites, enterprise ERPs, and shipping platforms deployed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
