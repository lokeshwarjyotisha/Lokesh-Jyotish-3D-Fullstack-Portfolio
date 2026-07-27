import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Project } from '../types';
import { playClickSound } from '../utils/sound';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Lock body scroll while modal is active
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  // Listen for Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playClickSound();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          playClickSound();
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-3xl bg-[#0d0205] border border-red-500/50 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-red-950/80 space-y-6 my-8">
        {/* Top Glow Lines */}
        <div className="absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-red-900/40 pb-4">
          <div>
            <span className="px-3 py-1 rounded-full bg-red-950/60 border border-red-500/30 text-xs font-mono text-rose-300">
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2 font-serif">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                playClickSound();
                onClose();
              }}
              data-cursor="BACK"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-950/80 hover:bg-red-900 border border-red-500/40 text-xs font-mono text-rose-200 hover:text-white transition-all shadow-md"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-red-400" />
              <span className="hidden xs:inline">Back to Portfolio</span>
            </button>
            <button
              onClick={() => {
                playClickSound();
                onClose();
              }}
              data-cursor="CLOSE"
              className="p-2 rounded-full bg-red-950/60 hover:bg-red-900/60 border border-red-500/30 text-slate-300 hover:text-white transition-colors"
              title="Close Case Study (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Project Banner Image */}
        {project.image && (
          <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden border border-red-500/40 shadow-xl bg-black">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80';
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0205] via-transparent to-transparent opacity-90" />
          </div>
        )}

        {/* Content */}
        <div className="space-y-4 font-mono">
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {project.longDescription || project.description}
          </p>

          {/* Highlights */}
          {project.highlights && (
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-rose-300 font-semibold">
                Core Features & Technical Breakthroughs
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.highlights.map((h, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 bg-red-950/30 p-2.5 rounded-xl border border-red-500/20">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg bg-red-950/40 border border-red-500/20 text-xs font-mono text-rose-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-red-900/40 font-mono">
          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            data-cursor="BACK"
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-gradient-to-r from-red-950 via-rose-950 to-red-900 hover:from-red-900 hover:to-red-800 border border-red-500/50 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-950/80 group"
          >
            <ArrowLeft className="w-4 h-4 text-rose-400 group-hover:-translate-x-1 transition-transform" />
            <span>Return to Portfolio Site</span>
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                data-cursor="LIVE"
                className="flex-1 sm:flex-initial px-5 py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-500 text-white font-semibold text-xs text-center flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-red-600/30"
              >
                <span>Visit Live Website</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                data-cursor="GITHUB"
                className="px-4 py-3.5 rounded-xl bg-red-950/60 border border-red-500/30 hover:bg-red-900/60 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span className="hidden xs:inline">GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

