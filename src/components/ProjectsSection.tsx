import React, { useState } from 'react';
import { Layers, ExternalLink, Sparkles, Code2, Eye, Filter } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { playHoverSound, playClickSound } from '../utils/sound';
import { handleCard3dTilt, handleCard3dReset } from '../utils/use3dTilt';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'ERP', 'AI & Web Apps', 'Commercial & Client', 'PHP & Backend'];

  const filteredProjects = filter === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-28 px-6 relative z-10 border-b border-red-900/40">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 gsap-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300">
            <Layers className="w-3.5 h-3.5 text-red-400" />
            <span>[ 06 • FEATURED PROJECTS & WORK ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            Flagship Applications
          </h2>
          <p className="text-rose-200/80 text-sm sm:text-base max-w-2xl mx-auto font-mono">
            // Production ERP systems, AI resume engines, authentication platforms & live client portals.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 bg-[#0d0205]/80 border border-red-500/30 p-2 rounded-2xl max-w-2xl mx-auto backdrop-blur-2xl shadow-xl shadow-red-950/50 gsap-reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playClickSound();
                setFilter(cat);
              }}
              onMouseEnter={playHoverSound}
              data-cursor="FILTER"
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                filter === cat
                  ? 'bg-gradient-to-r from-red-600 via-rose-600 to-red-500 text-white shadow-lg shadow-red-600/40 font-semibold'
                  : 'text-slate-400 hover:text-white hover:bg-red-500/10'
              }`}
            >
              [ {cat} ]
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gsap-stagger-container">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                playClickSound();
                setSelectedProject(project);
              }}
              onMouseEnter={playHoverSound}
              onMouseMove={(e) => handleCard3dTilt(e, 10)}
              onMouseLeave={(e) => handleCard3dReset(e)}
              data-cursor="VIEW"
              className="gsap-stagger-item group relative bg-[#0d0205]/90 border border-red-500/30 hover:border-red-500/70 rounded-3xl p-7 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-950/70 flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              {/* Mont-Fort Corner Crosshairs */}
              <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
              <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>
              <span className="absolute bottom-3 left-3 text-red-500/60 font-mono text-xs">+</span>
              <span className="absolute bottom-3 right-3 text-red-500/60 font-mono text-xs">+</span>

              {/* Background Crimson Reflection */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-all pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Project Image Preview Container */}
                {project.image && (
                  <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-red-500/30 group-hover:border-red-500/70 transition-colors bg-black/60">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80';
                      }}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0205] via-[#0d0205]/40 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-black/80 border border-red-500/40 text-[10px] font-mono text-rose-200 backdrop-blur-md">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="flex items-center gap-1 text-[10px] font-mono text-rose-300 bg-red-950/80 border border-red-500/40 px-2 py-0.5 rounded-full backdrop-blur-md">
                          <Sparkles className="w-3 h-3 text-red-400" />
                          <span>FLAGSHIP</span>
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold text-white font-serif group-hover:text-rose-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-3 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2 font-mono">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-red-950/40 border border-red-500/20 text-[11px] text-rose-200"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-2 py-0.5 rounded-md bg-red-950/30 text-[11px] text-slate-400">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-6 mt-6 border-t border-red-900/40 flex items-center justify-between text-xs font-mono text-rose-300 group-hover:text-white transition-colors">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-red-400" />
                  <span>[ VIEW CASE STUDY ]</span>
                </span>
                {project.liveUrl && (
                  <ExternalLink className="w-4 h-4 text-rose-400" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
