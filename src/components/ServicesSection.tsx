import React from 'react';
import { SERVICES_DATA } from '../data/portfolioData';
import { Sparkles, Code2, Layers, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { playHoverSound, playClickSound } from '../utils/sound';
import { handleCard3dTilt, handleCard3dReset } from '../utils/use3dTilt';

interface ServicesSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigate }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Code2':
        return <Code2 className="w-6 h-6 text-red-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-rose-400" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-red-300" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-rose-300" />;
      default:
        return <Code2 className="w-6 h-6 text-red-400" />;
    }
  };

  const additionalServiceList = [
    'Full Stack Development',
    'Frontend Development',
    'Backend Development',
    'Responsive Web Apps',
    'Portfolio Websites',
    'Business Websites',
    'Enterprise ERP Systems',
    'REST API Architecture'
  ];

  return (
    <section id="services" className="py-28 px-6 relative z-10 border-b border-red-900/40">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 gsap-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>[ 07 • SERVICES OFFERED ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            High-Impact Engineering
          </h2>
          <p className="text-rose-200/80 text-sm sm:text-base max-w-2xl mx-auto font-mono">
            // Bespoke digital architectures designed for scalability, performance, and impact.
          </p>
        </div>

        {/* Major Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 gsap-stagger-container">
          {SERVICES_DATA.map((srv) => (
            <div
              key={srv.id}
              onMouseEnter={playHoverSound}
              onMouseMove={(e) => handleCard3dTilt(e, 10)}
              onMouseLeave={(e) => handleCard3dReset(e)}
              data-cursor="SERVICE"
              className="gsap-stagger-item bg-[#0d0205]/90 border border-red-500/30 hover:border-red-500/60 rounded-3xl p-8 backdrop-blur-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-red-950/60 space-y-6 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Mont-Fort Corner Crosshairs */}
              <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
              <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>
              <span className="absolute bottom-3 left-3 text-red-500/60 font-mono text-xs">+</span>
              <span className="absolute bottom-3 right-3 text-red-500/60 font-mono text-xs">+</span>

              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-red-950/50 border border-red-500/30 flex items-center justify-center">
                  {getIcon(srv.iconName)}
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight font-serif">{srv.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-normal">{srv.description}</p>
              </div>

              <div className="space-y-2 pt-4 border-t border-red-900/40 font-mono">
                {srv.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Concise Service Checklist */}
        <div className="bg-[#0d0205] border border-red-500/30 rounded-3xl p-8 backdrop-blur-2xl space-y-6 relative overflow-hidden gsap-reveal shadow-2xl shadow-red-950/50">
          <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
          <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>

          <h3 className="text-xl font-bold text-white font-serif text-center">
            Comprehensive Technical Deliverables
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
            {additionalServiceList.map((item) => (
              <div
                key={item}
                data-cursor="CHECK"
                className="p-3.5 rounded-xl bg-red-950/30 border border-red-500/20 text-center text-xs text-rose-200 hover:border-red-400/60 transition-colors"
              >
                [ {item} ]
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => {
                playClickSound();
                onNavigate('contact');
              }}
              onMouseEnter={playHoverSound}
              data-cursor="TALK"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-red-500 text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-xl shadow-red-600/40 hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2.5"
            >
              <span>Discuss Your Project Needs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
