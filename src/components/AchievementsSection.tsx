import React, { useState } from 'react';
import { Award, Trophy, CheckCircle2, ShieldCheck, ExternalLink, Eye, X, Download, FileText, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS_DATA, CERTIFICATES_DATA } from '../data/portfolioData';
import { CertificateItem } from '../types';
import { playHoverSound, playClickSound } from '../utils/sound';

export const AchievementsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section id="achievements" className="py-28 px-6 relative z-10 border-b border-red-900/40">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 gsap-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-xs font-mono text-rose-300">
            <Trophy className="w-3.5 h-3.5 text-red-400" />
            <span>[ 08 • RECOGNITIONS & VERIFIED CERTIFICATIONS ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            Coding Ninjas Certifications & Record
          </h2>
          <p className="text-rose-200/80 text-sm sm:text-base max-w-2xl mx-auto font-mono">
            // Verified credentials from Coding Ninjas & academic milestones with direct official PDF links.
          </p>
        </div>

        {/* --- CODING NINJAS VERIFIED CERTIFICATES GRID --- */}
        <div className="space-y-8 gsap-reveal">
          <div className="flex items-center justify-between border-b border-red-900/40 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 via-rose-600 to-red-400 p-[1px] shadow-lg shadow-red-600/30">
                <div className="w-full h-full bg-[#0d0205] rounded-[11px] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-rose-400" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-serif">Coding Ninjas Official Certificates</h3>
                <p className="text-xs font-mono text-rose-300">Verified credentials with direct PDF credentials</p>
              </div>
            </div>
            <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-xs font-mono text-emerald-300 items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              100% Verified Credentials
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CERTIFICATES_DATA.map((cert) => (
              <div
                key={cert.id}
                onMouseEnter={playHoverSound}
                className="group bg-[#0d0205]/95 border border-red-500/30 hover:border-red-500/70 rounded-3xl p-6 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-red-950/80 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Crosshairs */}
                <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
                <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>

                <div className="space-y-4">
                  {/* Thumbnail Card with Overlay */}
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-red-500/30 bg-black group-hover:border-red-500/60 transition-colors">
                    <img
                      src={cert.thumbnailUrl}
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0205] via-[#0d0205]/40 to-transparent" />
                    
                    {/* Badge Overlay */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 border border-red-500/40 text-[10px] font-mono text-rose-200 backdrop-blur-md">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{cert.issuer}</span>
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-red-950/80 border border-red-500/40 text-[10px] font-mono text-rose-300 backdrop-blur-md">
                      {cert.issueDate}
                    </div>

                    {/* Quick Preview Hover Action */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-xs">
                      <button
                        onClick={() => {
                          playClickSound();
                          setSelectedCert(cert);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-red-600 text-white font-mono text-xs font-bold flex items-center gap-1.5 hover:bg-red-500 transition-colors shadow-lg shadow-red-600/50 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick Preview</span>
                      </button>
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playClickSound}
                        className="p-2 rounded-xl bg-black/80 border border-red-500/50 text-white hover:text-rose-300 transition-colors cursor-pointer"
                        title="Open Official PDF Certificate in New Tab"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h4 className="text-lg font-bold text-white font-serif leading-snug group-hover:text-rose-300 transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal mt-2">
                      {cert.description}
                    </p>
                  </div>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-red-950/60 border border-red-500/20 text-[10px] font-mono text-rose-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="pt-4 border-t border-red-900/40 mt-4 flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[10px] text-slate-400 truncate max-w-[120px]">
                    ID: {cert.certificateId}
                  </span>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClickSound}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold text-[11px] hover:opacity-90 transition-opacity shadow-md shadow-red-600/30 cursor-pointer"
                  >
                    <span>Official PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- GENERAL MILESTONES & ACHIEVEMENTS GRID --- */}
        <div className="space-y-6 gsap-reveal">
          <h3 className="text-xl font-bold text-white font-serif border-b border-red-900/40 pb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-400" />
            <span>Key Career Milestones</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACHIEVEMENTS_DATA.map((ach) => (
              <div
                key={ach.id}
                onMouseEnter={playHoverSound}
                data-cursor="AWARD"
                className="bg-[#0d0205]/90 border border-red-500/30 hover:border-red-500/60 rounded-3xl p-6 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-950/50 space-y-4 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Mont-Fort Corner Crosshairs */}
                <span className="absolute top-3 left-3 text-red-500/60 font-mono text-xs">+</span>
                <span className="absolute top-3 right-3 text-red-500/60 font-mono text-xs">+</span>

                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-red-950/60 border border-red-500/30 text-rose-400 flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-950/60 border border-red-500/30 text-[10px] font-mono text-rose-300">
                    [ {ach.badgeText} ]
                  </span>
                  <h4 className="text-lg font-bold text-white font-serif">{ach.title}</h4>
                  <p className="text-xs font-mono text-rose-300">{ach.organization}</p>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">{ach.description}</p>
                </div>

                <div className="pt-3 border-t border-red-900/40 text-[11px] font-mono text-slate-400">
                  <span>[ {ach.date} ]</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- QUICK CERTIFICATE PDF PREVIEW MODAL --- */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0d0205] border border-red-500/50 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl shadow-red-950/90 relative">
            {/* Modal Header */}
            <div className="p-4 sm:p-6 border-b border-red-900/40 flex items-center justify-between gap-4 bg-red-950/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-900/50 border border-red-500/40 flex items-center justify-center text-rose-400 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-rose-300 uppercase block">
                    Official Coding Ninjas Certificate
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white font-serif">{selectedCert.title}</h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-red-600 text-white font-mono text-xs font-bold flex items-center gap-1.5 hover:bg-red-500 transition-colors"
                >
                  <span>Open PDF</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => {
                    playClickSound();
                    setSelectedCert(null);
                  }}
                  className="p-2 rounded-xl bg-red-950/60 border border-red-500/30 text-slate-300 hover:text-white hover:bg-red-900/60 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal PDF Viewer / Embed Body */}
            <div className="flex-1 min-h-[450px] bg-black p-2 relative overflow-hidden">
              <iframe
                src={`${selectedCert.credentialUrl}#toolbar=0`}
                title={selectedCert.title}
                className="w-full h-full min-h-[450px] rounded-2xl border border-red-500/20"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-red-900/40 bg-red-950/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified by Coding Ninjas S3 Repository</span>
              </div>
              <a
                href={selectedCert.credentialUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-300 hover:text-white underline flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Direct Certificate PDF Link</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

