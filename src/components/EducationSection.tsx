import React, { useState } from 'react';
import { GraduationCap, BookOpen, Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/sound';

export const EducationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(EDUCATION_DATA[0].id);

  return (
    <section id="education" className="py-28 px-6 relative z-10 border-b border-red-900/40">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 gsap-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300">
            <GraduationCap className="w-3.5 h-3.5 text-red-400" />
            <span>[ 03 • ACADEMIC FOUNDATION ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            Academics & Qualifications
          </h2>
          <p className="text-rose-200/80 text-sm sm:text-base max-w-2xl mx-auto font-mono">
            // Graduation Degree with Full Stack Web Engineering Mastery.
          </p>
        </div>

        {/* Animated Visual + Timeline Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center gsap-reveal">
          {/* Left Side 3D/Interactive Book & Cap Animation Box */}
          <div className="lg:col-span-5 bg-[#0d0205]/90 border border-red-500/30 rounded-3xl p-8 backdrop-blur-2xl relative overflow-hidden flex flex-col items-center justify-center text-center space-y-6 shadow-2xl shadow-red-950/50">
            {/* Mont-Fort Corner Crosshairs */}
            <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute bottom-3 left-3 text-red-500/60 font-mono text-xs">+</span>
            <span className="absolute bottom-3 right-3 text-red-500/60 font-mono text-xs">+</span>

            {/* Floating Cap Icon */}
            <div className="relative group">
              <div className="absolute inset-0 rounded-full bg-red-500/20 blur-2xl animate-pulse" />
              <div className="w-24 h-24 rounded-3xl bg-[#0d0205] border border-red-500/50 flex items-center justify-center shadow-2xl relative z-10 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-12 h-12 text-rose-400 animate-bounce" style={{ animationDuration: '3s' }} />
              </div>
            </div>

            <div className="space-y-2 relative z-10">
              <h3 className="text-2xl font-bold text-white font-serif">Graduated Scholar</h3>
              <p className="text-xs font-mono text-rose-300">[ G.J. COLLEGE & FULL STACK TRAINING ]</p>
              <p className="text-xs text-slate-400 font-mono">Aug 2016 – Present</p>
            </div>

            {/* Book Opening Visual */}
            <div className="w-full p-4 rounded-2xl bg-red-950/30 border border-red-500/20 text-left space-y-3 font-mono">
              <div className="flex items-center gap-2 text-xs text-rose-300 font-semibold">
                <BookOpen className="w-4 h-4 text-red-400" />
                <span>ACADEMIC MILESTONES</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Graduation Degree from G.J. College, combining discrete mathematics, logic, software engineering, and core full stack application development.
              </p>
            </div>
          </div>

          {/* Right Side Timeline */}
          <div className="lg:col-span-7 space-y-6">
            {EDUCATION_DATA.map((edu) => (
              <div
                key={edu.id}
                onMouseEnter={playHoverSound}
                onClick={() => {
                  playClickSound();
                  setActiveTab(edu.id);
                }}
                data-cursor="DEGREE"
                className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 backdrop-blur-xl cursor-pointer ${
                  activeTab === edu.id
                    ? 'bg-gradient-to-r from-red-950/60 via-rose-950/40 to-black/60 border-red-500/60 shadow-2xl shadow-red-950/50'
                    : 'bg-red-950/20 border-red-500/20 hover:border-red-500/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="text-[11px] font-mono text-rose-300 uppercase tracking-wider block mb-1">
                      [ {edu.degree} ]
                    </span>
                    <h4 className="text-xl font-bold text-white font-serif">{edu.institution}</h4>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300 w-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-4 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-red-400" />
                  <span>{edu.location}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 font-normal">
                  {edu.description}
                </p>

                <div className="space-y-2 pt-3 border-t border-red-900/40 font-mono">
                  {edu.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
