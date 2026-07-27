import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, ExternalLink, CheckCircle2, Globe, Server, Code } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/sound';
import { handleCard3dTilt, handleCard3dReset } from '../utils/use3dTilt';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-28 px-6 relative z-10 border-b border-red-900/40">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 gsap-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300">
            <Briefcase className="w-3.5 h-3.5 text-red-400" />
            <span>[ 04 • COMMERCIAL & CLIENT EXPERIENCE ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            Proven Track Record
          </h2>
          <p className="text-rose-200/80 text-sm sm:text-base max-w-2xl mx-auto font-mono">
            // Full Stack Developer roles at Tech the Right Way, Property Negotiators & Freelance.
          </p>
        </div>

        {/* Experience Timeline Grid */}
        <div className="space-y-8 gsap-stagger-container">
          {EXPERIENCE_DATA.map((exp) => (
            <div
              key={exp.id}
              onMouseEnter={playHoverSound}
              onMouseMove={(e) => handleCard3dTilt(e, 8)}
              onMouseLeave={(e) => handleCard3dReset(e)}
              data-cursor="CAREER"
              className="gsap-stagger-item bg-[#0d0205]/90 border border-red-500/30 rounded-3xl p-6 sm:p-10 backdrop-blur-2xl relative overflow-hidden transition-all duration-300 hover:border-red-500/60 shadow-2xl shadow-red-950/50 space-y-6"
            >
              {/* Mont-Fort Corner Crosshairs */}
              <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
              <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>
              <span className="absolute bottom-3 left-3 text-red-500/60 font-mono text-xs">+</span>
              <span className="absolute bottom-3 right-3 text-red-500/60 font-mono text-xs">+</span>

              {/* Header Info */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-red-900/40 pb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-3 py-0.5 rounded-full bg-red-950/60 border border-red-500/40 text-[11px] font-mono text-rose-300">
                      [ {exp.company} ]
                    </span>
                    <span className="text-xs text-slate-400 font-mono">• {exp.location}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight font-serif">{exp.role}</h3>
                </div>

                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300 w-fit">
                  <Calendar className="w-4 h-4 text-red-400" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
                {exp.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-red-950/40 border border-red-500/20 text-xs text-rose-200 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Bullet Highlights */}
              <div className="space-y-2 pt-2 font-mono">
                <h4 className="text-xs uppercase tracking-wider text-rose-300 font-semibold mb-3">
                  Key Achievements & Responsibilities
                </h4>
                {exp.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Live Client Projects Grid */}
              {exp.notableProjects && exp.notableProjects.length > 0 && (
                <div className="pt-4 border-t border-red-900/40 space-y-3 font-mono">
                  <h4 className="text-xs uppercase tracking-wider text-red-400 font-semibold flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    <span>Deployed Client Sites & Key Applications</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {exp.notableProjects.map((proj, pIdx) => (
                      <a
                        key={pIdx}
                        href={proj.url || '#'}
                        target={proj.url ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        onClick={playClickSound}
                        onMouseEnter={playHoverSound}
                        data-cursor="CLIENT"
                        className={`p-3.5 rounded-xl border transition-all flex items-center justify-between group ${
                          proj.url
                            ? 'bg-red-950/30 border-red-500/30 hover:border-red-500 hover:bg-red-900/40'
                            : 'bg-red-950/20 border-red-500/20'
                        }`}
                      >
                        <div className="space-y-0.5 min-w-0 pr-2">
                          <p className="text-xs font-bold text-white truncate group-hover:text-rose-300 transition-colors">
                            {proj.name}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">{proj.description}</p>
                        </div>
                        {proj.url && (
                          <ExternalLink className="w-4 h-4 text-rose-400 shrink-0 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
